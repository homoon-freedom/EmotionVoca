function getAnswerItems(key, minCount = 1, ck = currentCatKey) {
  const ans = catState(ck).storedAnswers[key];
  let arr = [];
  if (ans && Array.isArray(ans.items)) {
    arr = ans.items.map(v => String(v || ''));
  } else if (ans && typeof ans.text === 'string' && ans.text.length > 0) {
    arr = [ans.text];
  } else if (typeof ans === 'string' && ans.length > 0) {
    arr = [ans];
  }
  while (arr.length < minCount) arr.push('');
  return arr;
}

function getAnswerUpdatedAt(key, ck = currentCatKey) {
  const ans = catState(ck).storedAnswers[key];
  return (ans && typeof ans === 'object' && ans.updatedAt) ? String(ans.updatedAt) : '';
}

function hasAnswer(key, ck = currentCatKey) {
  const ans = catState(ck).storedAnswers[key];
  if (!ans) return false;
  if (Array.isArray(ans.items)) {
    return ans.items.some(v => String(v || '').trim().length > 0);
  }
  if (typeof ans === 'string') return ans.trim().length > 0;
  return !!(ans.text && String(ans.text).trim().length > 0);
}

function isWordRead(key, ck = currentCatKey) {
  const rec = catState(ck).storedRead[key];
  return !!(rec && (rec === true || rec.read === true));
}

function getWordReadAt(key, ck = currentCatKey) {
  const rec = catState(ck).storedRead[key];
  if (!rec) return 0;
  if (typeof rec === 'object' && typeof rec.readAt === 'number') return rec.readAt;
  return 0;
}

function getWordReadDate(key, ck = currentCatKey) {
  const rec = catState(ck).storedRead[key];
  if (!rec || typeof rec !== 'object') return '';
  if (typeof rec.readDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(rec.readDate.trim())) {
    return rec.readDate.trim();
  }
  if (typeof rec.readAt === 'number' && rec.readAt > 0) {
    return formatDateFromTimestamp(rec.readAt);
  }
  return '';
}

function isWordFav(key, ck = currentCatKey) {
  const rec = catState(ck).storedFavorites[key];
  return !!(rec && (rec === true || rec.fav === true));
}

function getWordFavAt(key, ck = currentCatKey) {
  const rec = catState(ck).storedFavorites[key];
  if (!rec) return 0;
  if (typeof rec === 'object' && typeof rec.favAt === 'number') return rec.favAt;
  return 0;
}

function getReadIndexOnDate(dayKey, dateStr, ck = currentCatKey) {
  const list = catCfg(ck).vocabList[dayKey] || [];
  if (!list.length || !dateStr) return -1;
  let matchedIdx = -1;
  let latestReadAt = -1;
  list.forEach((_, idx) => {
    const key = getWordKey(dayKey, idx);
    if (isWordRead(key, ck) && getWordReadDate(key, ck) === dateStr) {
      const ts = getWordReadAt(key, ck);
      if (ts > latestReadAt || (ts === latestReadAt && idx > matchedIdx)) {
        latestReadAt = ts;
        matchedIdx = idx;
      }
    }
  });
  return matchedIdx;
}

function getNextWordIndexForDay(dayKey, ck = currentCatKey) {
  const list = catCfg(ck).vocabList[dayKey] || [];
  if (!list.length) return 0;
  let lastReadIdx = -1;
  let latestReadAt = -1;
  list.forEach((_, idx) => {
    const key = getWordKey(dayKey, idx);
    if (isWordRead(key, ck)) {
      const ts = getWordReadAt(key, ck);
      if (ts > latestReadAt || (ts === latestReadAt && idx > lastReadIdx)) {
        latestReadAt = ts;
        lastReadIdx = idx;
      }
    }
  });
  if (lastReadIdx === -1) return 0;
  for (let i = lastReadIdx + 1; i < list.length; i++) {
    if (!isWordRead(getWordKey(dayKey, i), ck)) return i;
  }
  for (let i = 0; i < lastReadIdx; i++) {
    if (!isWordRead(getWordKey(dayKey, i), ck)) return i;
  }
  return 0;
}

function getTargetWordIndexForDay(dayKey, ck = currentCatKey) {
  if (dayKey === getTodayDayKey()) {
    const readTodayIdx = getReadIndexOnDate(dayKey, getLocalDateStr(), ck);
    if (readTodayIdx !== -1) return readTodayIdx;
  }
  return getNextWordIndexForDay(dayKey, ck);
}

// localStorage 입출력 (카테고리별 기존 키 100% 호환)
function loadCategoryStorage(ck) {
  const keys = catCfg(ck).storageKeys;
  const st = catState(ck);
  const readJson = (storageKey) => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (e) { console.error(storageKey, e); }
    return {};
  };
  st.storedEntries = readJson(keys.essays);
  st.storedAnswers = readJson(keys.answers);
  st.storedRead = readJson(keys.read);
  st.storedFavorites = readJson(keys.favorites);
}

function saveCategoryStorage(ck, part) {
  const keys = catCfg(ck).storageKeys;
  const st = catState(ck);
  const map = {
    essays: [keys.essays, st.storedEntries],
    answers: [keys.answers, st.storedAnswers],
    read: [keys.read, st.storedRead],
    favorites: [keys.favorites, st.storedFavorites]
  };
  const targets = part ? [map[part]] : Object.values(map);
  targets.forEach(([k, val]) => {
    try {
      localStorage.setItem(k, JSON.stringify(val));
    } catch (e) {
      alert('브라우저 저장 공간(localStorage) 저장에 실패했습니다.');
    }
  });
}

// JSON 파싱 및 병합 (단일 카테고리 또는 4개 탭 통합 백업 모두 지원)
function mergeJsonPayloadForCategory(payload, ck) {
  const cfg = catCfg(ck);
  const st = catState(ck);
  let added = 0;
  let answersAdded = 0;
  let readAdded = 0;
  let favAdded = 0;

  if (payload && typeof payload === 'object' && payload._userAnswers && typeof payload._userAnswers === 'object') {
    Object.keys(payload._userAnswers).forEach(k => {
      const a = payload._userAnswers[k];
      if (a && typeof a === 'object' && Array.isArray(a.items) && a.items.some(v => String(v || '').trim())) {
        st.storedAnswers[k] = { items: a.items.map(v => String(v || '')), updatedAt: String(a.updatedAt || '') };
        answersAdded++;
      } else if (Array.isArray(a) && a.some(v => String(v || '').trim())) {
        st.storedAnswers[k] = { items: a.map(v => String(v || '')), updatedAt: '' };
        answersAdded++;
      } else if (a && typeof a === 'object' && String(a.text || '').trim()) {
        st.storedAnswers[k] = { items: [String(a.text)], updatedAt: String(a.updatedAt || '') };
        answersAdded++;
      } else if (typeof a === 'string' && a.trim()) {
        st.storedAnswers[k] = { items: [a], updatedAt: '' };
        answersAdded++;
      }
    });
  }

  if (payload && typeof payload === 'object' && payload._readRecords && typeof payload._readRecords === 'object') {
    Object.keys(payload._readRecords).forEach(k => {
      const r = payload._readRecords[k];
      if (r === true) {
        st.storedRead[k] = { read: true, readAt: 0, readDate: '' };
        readAdded++;
      } else if (r && typeof r === 'object' && r.read) {
        const ts = Number(r.readAt) || 0;
        const rd = (typeof r.readDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(r.readDate.trim()))
          ? r.readDate.trim()
          : formatDateFromTimestamp(ts);
        st.storedRead[k] = { read: true, readAt: ts, readDate: rd };
        readAdded++;
      }
    });
  }

  if (payload && typeof payload === 'object' && payload._favoriteRecords && typeof payload._favoriteRecords === 'object') {
    Object.keys(payload._favoriteRecords).forEach(k => {
      const fv = payload._favoriteRecords[k];
      if (fv === true) {
        st.storedFavorites[k] = { fav: true, favAt: 0 };
        favAdded++;
      } else if (fv && typeof fv === 'object' && fv.fav) {
        st.storedFavorites[k] = { fav: true, favAt: Number(fv.favAt) || 0 };
        favAdded++;
      }
    });
  }

  const source = (payload && typeof payload === 'object')
    ? (payload.entries || payload.data || payload)
    : null;

  if (!source || typeof source !== 'object') return { added, answersAdded, readAdded, favAdded };

  Object.keys(source).forEach(k => {
    const val = source[k];
    if (/^(sun|mon|tue|wed|thu|fri|sat)-\d{2}$/.test(k) && val && typeof val === 'object') {
      const entryObj = {
        origin: String(val.origin || '').trim(),
        quote: String(val.quote || '').trim(),
        author: String(val.author || '').trim(),
        essay: String(val.essay || '').trim(),
        questions: Array.isArray(val.questions) ? val.questions.map(q => String(q).trim()).filter(Boolean) : []
      };
      if (hasContent(entryObj)) {
        st.storedEntries[k] = entryObj;
        added++;
      }
      if (Array.isArray(val.userAnswers) && val.userAnswers.some(v => String(v || '').trim())) {
        st.storedAnswers[k] = {
          items: val.userAnswers.map(v => String(v || '')),
          updatedAt: String(val.userAnswerUpdatedAt || '')
        };
        answersAdded++;
      } else if (typeof val.userAnswer === 'string' && val.userAnswer.trim()) {
        st.storedAnswers[k] = {
          items: [val.userAnswer],
          updatedAt: String(val.userAnswerUpdatedAt || '')
        };
        answersAdded++;
      }
      if (val.isRead === true) {
        const ts = Number(val.readAt) || 0;
        const rd = (typeof val.readDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(val.readDate.trim()))
          ? val.readDate.trim()
          : formatDateFromTimestamp(ts);
        st.storedRead[k] = { read: true, readAt: ts, readDate: rd };
        readAdded++;
      }
      if (val.isFavorite === true) {
        st.storedFavorites[k] = { fav: true, favAt: Number(val.favAt) || 0 };
        favAdded++;
      }
    } else if (cfg.vocabList[k] && Array.isArray(val)) {
      val.forEach((item, idx) => {
        const key = getWordKey(k, idx);
        if (Array.isArray(item)) {
          const entryObj = {
            origin: String(item[2] || '').trim(),
            quote: String(item[3] || '').trim(),
            author: String(item[4] || '').trim(),
            essay: String(item[5] || '').trim(),
            questions: Array.isArray(item[6]) ? item[6] : []
          };
          if (hasContent(entryObj)) {
            st.storedEntries[key] = entryObj;
            added++;
          }
        } else if (item && typeof item === 'object') {
          const entryObj = {
            origin: String(item.origin || '').trim(),
            quote: String(item.quote || '').trim(),
            author: String(item.author || '').trim(),
            essay: String(item.essay || '').trim(),
            questions: Array.isArray(item.questions) ? item.questions : []
          };
          if (hasContent(entryObj)) {
            st.storedEntries[key] = entryObj;
            added++;
          }
          if (Array.isArray(item.userAnswers) && item.userAnswers.some(v => String(v || '').trim())) {
            st.storedAnswers[key] = {
              items: item.userAnswers.map(v => String(v || '')),
              updatedAt: String(item.userAnswerUpdatedAt || '')
            };
            answersAdded++;
          } else if (typeof item.userAnswer === 'string' && item.userAnswer.trim()) {
            st.storedAnswers[key] = {
              items: [item.userAnswer],
              updatedAt: String(item.userAnswerUpdatedAt || '')
            };
            answersAdded++;
          }
          if (item.isRead === true) {
            const ts = Number(item.readAt) || 0;
            const rd = (typeof item.readDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item.readDate.trim()))
              ? item.readDate.trim()
              : formatDateFromTimestamp(ts);
            st.storedRead[key] = { read: true, readAt: ts, readDate: rd };
            readAdded++;
          }
          if (item.isFavorite === true) {
            st.storedFavorites[key] = { fav: true, favAt: Number(item.favAt) || 0 };
            favAdded++;
          }
        }
      });
    }
  });

  return { added, answersAdded, readAdded, favAdded };
}

function countSavedTotal(ck = currentCatKey) {
  let total = 0;
  const cfg = catCfg(ck);
  cfg.daysMeta.forEach(d => {
    cfg.vocabList[d.key].forEach((_, idx) => {
      if (hasContent(getEntry(getWordKey(d.key, idx), ck))) total++;
    });
  });
  return total;
}

function countAnswersTotal(ck = currentCatKey) {
  let total = 0;
  const cfg = catCfg(ck);
  cfg.daysMeta.forEach(d => {
    cfg.vocabList[d.key].forEach((_, idx) => {
      if (hasAnswer(getWordKey(d.key, idx), ck)) total++;
    });
  });
  return total;
}

function countReadTotal(ck = currentCatKey) {
  let total = 0;
  const cfg = catCfg(ck);
  cfg.daysMeta.forEach(d => {
    cfg.vocabList[d.key].forEach((_, idx) => {
      if (isWordRead(getWordKey(d.key, idx), ck)) total++;
    });
  });
  return total;
}

function countReadInDay(dayKey, ck = currentCatKey) {
  let cnt = 0;
  catCfg(ck).vocabList[dayKey].forEach((_, idx) => {
    if (isWordRead(getWordKey(dayKey, idx), ck)) cnt++;
  });
  return cnt;
}

function countFavTotal(ck = currentCatKey) {
  let total = 0;
  const cfg = catCfg(ck);
  cfg.daysMeta.forEach(d => {
    cfg.vocabList[d.key].forEach((_, idx) => {
      if (isWordFav(getWordKey(d.key, idx), ck)) total++;
    });
  });
  return total;
}

// 백업 데이터 빌더 (카테고리 1개)
function buildCategoryExportObject(ck) {
  const cfg = catCfg(ck);
  const ordered = {};
  cfg.daysMeta.forEach(d => {
    cfg.vocabList[d.key].forEach(([word, orig], idx) => {
      const key = getWordKey(d.key, idx);
      const item = getEntry(key, ck);
      const answered = hasAnswer(key, ck);
      const read = isWordRead(key, ck);
      const fav = isWordFav(key, ck);
      if (hasContent(item) || answered || read || fav) {
        const qCount = Array.isArray(item?.questions) ? item.questions.length : 1;
        ordered[key] = {
          word,
          orig,
          origin: item?.origin || '',
          quote: item?.quote || '',
          author: item?.author || '',
          essay: item?.essay || '',
          questions: Array.isArray(item?.questions) ? item.questions : [],
          ...(read ? {
            isRead: true,
            readAt: getWordReadAt(key, ck),
            readDate: getWordReadDate(key, ck)
          } : {}),
          ...(fav ? {
            isFavorite: true,
            favAt: getWordFavAt(key, ck)
          } : {}),
          ...(answered ? {
            userAnswers: getAnswerItems(key, qCount, ck),
            userAnswerUpdatedAt: getAnswerUpdatedAt(key, ck)
          } : {})
        };
      }
    });
  });
  return ordered;
}

function triggerDownloadJson(obj, filename) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
