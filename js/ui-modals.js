const settingsModalEl = document.getElementById('settingsModal');
const settingsModalTitleEl = document.getElementById('settingsModalTitle');
const settingsCloseBtn = document.getElementById('settingsCloseBtn');
const exportBtnTitleEl = document.getElementById('exportBtnTitle');
const exportBtnDescEl = document.getElementById('exportBtnDesc');

const qaListModalEl = document.getElementById('qaListModal');
const qaListModalTitleEl = document.getElementById('qaListModalTitle');
const qaListCloseBtn = document.getElementById('qaListCloseBtn');
const qaListCountBadgeEl = document.getElementById('qaListCountBadge');
const qaFilterTabsEl = document.getElementById('qaFilterTabs');
const qaFilterAnsweredBtn = document.getElementById('qaFilterAnswered');
const qaFilterDayBtn = document.getElementById('qaFilterDay');
const qaFilterAllBtn = document.getElementById('qaFilterAll');
const qaSearchInputEl = document.getElementById('qaSearchInput');
const qaSearchClearEl = document.getElementById('qaSearchClear');
const qaListBodyEl = document.getElementById('qaListBody');

const favListModalEl = document.getElementById('favListModal');
const favListModalTitleEl = document.getElementById('favListModalTitle');
const favListCloseBtn = document.getElementById('favListCloseBtn');
const favListCountBadgeEl = document.getElementById('favListCountBadge');
const favSearchInputEl = document.getElementById('favSearchInput');
const favSearchClearEl = document.getElementById('favSearchClear');
const favListBodyEl = document.getElementById('favListBody');
const toastEl = document.getElementById('toast');

let qaModalFilter = 'answered';

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.remove('show'), 2500);
}

function isAnyModalOpen() {
  return settingsModalEl.classList.contains('open')
    || qaListModalEl.classList.contains('open')
    || favListModalEl.classList.contains('open');
}

function openSettingsModal() {
  hideSettingsBtn();
  const cfg = catCfg();
  settingsModalTitleEl.textContent = `설정 · ${cfg.label} (${cfg.fullTitle})`;
  storageLabelEl.textContent = `저장된 ${cfg.unit} 데이터`;
  readLabelEl.textContent = `읽은 ${cfg.unit}`;
  favLabelEl.textContent = `즐겨찾기 ${cfg.unit}`;
  exportBtnTitleEl.textContent = `${cfg.label} 탭 백업 (JSON 저장하기)`;
  exportBtnDescEl.textContent = `${cfg.label} 본문, 읽음·즐겨찾기 기록, 질문 답변을 JSON 파일로 내보냅니다.`;

  storagePillEl.textContent = `${countSavedTotal()} / 364`;
  readCountPillEl.textContent = `${countReadTotal()} / 364`;
  favCountPillEl.textContent = `${countFavTotal()}개`;
  answerCountPillEl.textContent = `${countAnswersTotal()}개`;
  settingsModalEl.classList.add('open');
}

function closeSettingsModal() {
  settingsModalEl.classList.remove('open');
}

function renderQaListModal() {
  const cfg = catCfg();
  const st = catState();
  const answeredTotal = countAnswersTotal();
  const curDayMeta = getDayMeta(st.currentDayKey);
  qaFilterAnsweredBtn.textContent = `답변한 ${cfg.unit} (${answeredTotal})`;
  qaFilterDayBtn.textContent = `${curDayMeta.name} (${cfg.vocabList[st.currentDayKey].length})`;
  qaFilterAllBtn.textContent = `전체 (364)`;

  qaFilterTabsEl.querySelectorAll('.qa-filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === qaModalFilter);
  });

  const kw = qaSearchInputEl.value.trim().toLowerCase();
  const rows = [];

  const daysToScan = qaModalFilter === 'day'
    ? [curDayMeta]
    : cfg.daysMeta;

  daysToScan.forEach((dayMeta, dayOrder) => {
    const list = cfg.vocabList[dayMeta.key] || [];
    list.forEach(([word, orig], idx) => {
      const key = getWordKey(dayMeta.key, idx);
      const answered = hasAnswer(key);
      if (qaModalFilter === 'answered' && !answered) return;

      const entry = getEntry(key);
      const origin = entry?.origin || '';
      const questions = Array.isArray(entry?.questions) ? entry.questions.filter(Boolean) : [];
      const ansItems = getAnswerItems(key, Math.max(1, questions.length));
      const updatedAt = getAnswerUpdatedAt(key);
      const read = isWordRead(key);

      if (kw) {
        const hay = [
          dayMeta.name, pad2(idx + 1), word, orig, origin,
          questions.join(' '), ansItems.join(' ')
        ].join(' ').toLowerCase();
        if (!hay.includes(kw)) return;
      }

      rows.push({
        dayKey: dayMeta.key,
        dayName: dayMeta.name,
        dayOrder,
        idx,
        key,
        word,
        orig,
        origin,
        questions,
        ansItems,
        answered,
        updatedAt,
        read
      });
    });
  });

  if (qaModalFilter === 'answered') {
    rows.sort((a, b) => {
      if (a.updatedAt && b.updatedAt && a.updatedAt !== b.updatedAt) {
        return b.updatedAt.localeCompare(a.updatedAt);
      }
      if (a.updatedAt && !b.updatedAt) return -1;
      if (!a.updatedAt && b.updatedAt) return 1;
      if (a.dayOrder !== b.dayOrder) return a.dayOrder - b.dayOrder;
      return a.idx - b.idx;
    });
  }

  qaListCountBadgeEl.textContent = `${rows.length}개`;

  if (!rows.length) {
    if (qaModalFilter === 'answered' && !kw) {
      qaListBodyEl.innerHTML = `
        <div class="qa-empty-state">
          아직 작성된 질문 답변이 없습니다.<br />
          상단의 <strong>${escapeHtml(curDayMeta.name)}</strong> 또는 <strong>전체</strong> 탭을 누르면 모든 ${escapeHtml(cfg.itemLabel)}의 설명과 질문을 한눈에 볼 수 있습니다.
        </div>
      `;
    } else {
      qaListBodyEl.innerHTML = `<div class="qa-empty-state">조건에 맞는 ${escapeHtml(cfg.itemLabel)}가 없습니다.</div>`;
    }
    return;
  }

  const cardsHtml = rows.map(r => {
    const qaPairsHtml = r.questions.length
      ? r.questions.map((q, qIdx) => {
          const ansText = (r.ansItems[qIdx] || '').trim();
          return `
            <div class="qa-pair">
              <p class="qa-question">${escapeHtml(q)}</p>
              <p class="qa-answer${ansText ? '' : ' is-empty'}">${ansText ? escapeHtml(ansText) : '답변 미작성'}</p>
            </div>
          `;
        }).join('')
      : (() => {
          const ansText = (r.ansItems[0] || '').trim();
          return `
            <div class="qa-pair">
              <p class="qa-answer${ansText ? '' : ' is-empty'}">${ansText ? escapeHtml(ansText) : '답변 미작성'}</p>
            </div>
          `;
        })();

    return `
      <div class="qa-card">
        <div class="qa-card-head">
          <div class="qa-card-title-group">
            <div class="qa-card-meta-row">
              <span class="qa-day-badge${r.read ? ' is-read' : ''}">${escapeHtml(r.dayName)} · ${pad2(r.idx + 1)}</span>
              ${r.updatedAt ? `<span class="qa-updated-at">답변 ${escapeHtml(r.updatedAt)}</span>` : ''}
            </div>
            <div class="qa-word-row">
              <span class="qa-word-kr">${escapeHtml(r.word)}</span>
              <span class="qa-word-orig">${escapeHtml(r.orig)}</span>
            </div>
          </div>
          <button type="button" class="qa-jump-btn" data-day="${r.dayKey}" data-idx="${r.idx}">이동</button>
        </div>
        ${r.origin ? `<p class="qa-origin-box">${escapeHtml(r.origin)}</p>` : ''}
        <div class="qa-items">${qaPairsHtml}</div>
      </div>
    `;
  }).join('');

  qaListBodyEl.innerHTML = cardsHtml;
}

function openQaListModal() {
  qaModalFilter = countAnswersTotal() > 0 ? 'answered' : 'day';
  qaSearchInputEl.value = '';
  qaSearchClearEl.style.display = 'none';
  renderQaListModal();
  qaListModalEl.classList.add('open');
  qaListBodyEl.scrollTop = 0;
}

function closeQaListModal() {
  qaListModalEl.classList.remove('open');
}

function renderFavListModal() {
  const cfg = catCfg();
  const kw = favSearchInputEl.value.trim().toLowerCase();
  const rows = [];

  cfg.daysMeta.forEach((dayMeta, dayOrder) => {
    const list = cfg.vocabList[dayMeta.key] || [];
    list.forEach(([word, orig], idx) => {
      const key = getWordKey(dayMeta.key, idx);
      if (!isWordFav(key)) return;

      const entry = getEntry(key);
      const origin = entry?.origin || '';
      const read = isWordRead(key);
      const favAt = getWordFavAt(key);

      if (kw) {
        const hay = `${dayMeta.name} ${pad2(idx + 1)} ${word} ${orig} ${origin}`.toLowerCase();
        if (!hay.includes(kw)) return;
      }

      rows.push({
        dayKey: dayMeta.key,
        dayName: dayMeta.name,
        dayOrder,
        idx,
        key,
        word,
        orig,
        origin,
        read,
        favAt
      });
    });
  });

  rows.sort((a, b) => {
    if (b.favAt !== a.favAt) return b.favAt - a.favAt;
    if (a.dayOrder !== b.dayOrder) return a.dayOrder - b.dayOrder;
    return a.idx - b.idx;
  });

  favListCountBadgeEl.textContent = `${rows.length}개`;

  if (!rows.length) {
    favListBodyEl.innerHTML = kw
      ? `<div class="qa-empty-state">검색 결과가 없습니다.</div>`
      : `<div class="qa-empty-state">아직 즐겨찾기한 ${escapeHtml(cfg.itemLabel)}가 없습니다.<br />제목 우측의 <strong>하트(♡)</strong> 아이콘을 눌러 마음에 남는 ${escapeHtml(cfg.itemLabel)}를 모아 보세요.</div>`;
    return;
  }

  favListBodyEl.innerHTML = rows.map(r => `
    <div class="fav-item-card" role="button" tabindex="0" data-day="${r.dayKey}" data-idx="${r.idx}">
      <div class="fav-item-main">
        <div class="fav-item-meta">
          <span class="qa-day-badge${r.read ? ' is-read' : ''}">${escapeHtml(r.dayName)} · ${pad2(r.idx + 1)}</span>
        </div>
        <div class="fav-item-word-row">
          <span class="fav-item-word">${escapeHtml(r.word)}</span>
          <span class="fav-item-orig">${escapeHtml(r.orig)}</span>
        </div>
        ${r.origin ? `<p class="fav-item-origin">${escapeHtml(r.origin)}</p>` : ''}
      </div>
      <button type="button" class="fav-remove-btn" data-remove-day="${r.dayKey}" data-remove-idx="${r.idx}" title="즐겨찾기 해제" aria-label="즐겨찾기 해제">${getHeartSvg(true, 15)}</button>
    </div>
  `).join('');
}

function openFavListModal() {
  favSearchInputEl.value = '';
  favSearchClearEl.style.display = 'none';
  renderFavListModal();
  favListModalEl.classList.add('open');
  favListBodyEl.scrollTop = 0;
}

function closeFavListModal() {
  favListModalEl.classList.remove('open');
}

function bindModalEvents() {
  settingsCloseBtn.addEventListener('click', closeSettingsModal);
  settingsModalEl.addEventListener('click', (e) => {
    if (e.target === settingsModalEl) closeSettingsModal();
  });

  qaListBtn.addEventListener('click', openQaListModal);
  qaListCloseBtn.addEventListener('click', closeQaListModal);
  qaListModalEl.addEventListener('click', (e) => {
    if (e.target === qaListModalEl) closeQaListModal();
  });
  qaFilterTabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.qa-filter-btn');
    if (!btn) return;
    qaModalFilter = btn.dataset.filter || 'answered';
    renderQaListModal();
    qaListBodyEl.scrollTop = 0;
  });
  qaSearchInputEl.addEventListener('input', () => {
    qaSearchClearEl.style.display = qaSearchInputEl.value ? 'block' : 'none';
    renderQaListModal();
  });
  qaSearchClearEl.addEventListener('click', () => {
    qaSearchInputEl.value = '';
    qaSearchClearEl.style.display = 'none';
    renderQaListModal();
    qaSearchInputEl.focus();
  });
  qaListBodyEl.addEventListener('click', (e) => {
    const jumpBtn = e.target.closest('.qa-jump-btn');
    if (!jumpBtn) return;
    const targetDay = jumpBtn.dataset.day;
    const targetIdx = Number(jumpBtn.dataset.idx);
    if (!targetDay || Number.isNaN(targetIdx)) return;
    const st = catState();
    const slideDir = computeWordTransitionDirection(st.currentDayKey, st.currentIndex, targetDay, targetIdx);
    st.currentDayKey = targetDay;
    st.currentIndex = targetIdx;
    isEditMode = false;
    searchInputEl.value = '';
    searchClearEl.style.display = 'none';
    closeQaListModal();
    renderAll(slideDir);
    scrollActiveDayTabIntoView();
    scrollActiveWordIntoView();
    mainContentEl.scrollTo({ top: 0, behavior: 'smooth' });
  });

  favListBtn.addEventListener('click', openFavListModal);
  favListCloseBtn.addEventListener('click', closeFavListModal);
  favListModalEl.addEventListener('click', (e) => {
    if (e.target === favListModalEl) closeFavListModal();
  });
  favSearchInputEl.addEventListener('input', () => {
    favSearchClearEl.style.display = favSearchInputEl.value ? 'block' : 'none';
    renderFavListModal();
  });
  favSearchClearEl.addEventListener('click', () => {
    favSearchInputEl.value = '';
    favSearchClearEl.style.display = 'none';
    renderFavListModal();
    favSearchInputEl.focus();
  });

  const navigateFromFavCard = (card) => {
    const targetDay = card.dataset.day;
    const targetIdx = Number(card.dataset.idx);
    if (!targetDay || Number.isNaN(targetIdx)) return;
    const st = catState();
    const slideDir = computeWordTransitionDirection(st.currentDayKey, st.currentIndex, targetDay, targetIdx);
    st.currentDayKey = targetDay;
    st.currentIndex = targetIdx;
    isEditMode = false;
    searchInputEl.value = '';
    searchClearEl.style.display = 'none';
    closeFavListModal();
    renderAll(slideDir);
    scrollActiveDayTabIntoView();
    scrollActiveWordIntoView();
    mainContentEl.scrollTo({ top: 0, behavior: 'smooth' });
  };

  favListBodyEl.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('.fav-remove-btn');
    if (removeBtn) {
      e.stopPropagation();
      const rDay = removeBtn.dataset.removeDay;
      const rIdx = Number(removeBtn.dataset.removeIdx);
      if (rDay && !Number.isNaN(rIdx)) {
        toggleWordFav(rDay, rIdx);
        renderFavListModal();
      }
      return;
    }
    const card = e.target.closest('.fav-item-card');
    if (card) navigateFromFavCard(card);
  });

  favListBodyEl.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (e.target.closest('.fav-remove-btn')) return;
    const card = e.target.closest('.fav-item-card');
    if (card) {
      e.preventDefault();
      navigateFromFavCard(card);
    }
  });
}
