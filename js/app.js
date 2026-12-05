let currentCatKey = 'word';
let isEditMode = false;
let lastCheckedDateStr = '';

// DOM 참조
const categoryTabsEl = document.getElementById('categoryTabs');
const topHeaderEl = document.getElementById('topHeader');
const headerUtilFixedEl = document.getElementById('headerUtilFixed');
const dayTabsEl = document.getElementById('dayTabs');
const settingsBtnEl = document.getElementById('settingsBtn');
const workspaceEl = document.getElementById('workspace');
const sidebarEl = document.getElementById('sidebar');
const sidebarBackdropEl = document.getElementById('sidebarBackdrop');
const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
const sidebarDayLabelEl = document.getElementById('sidebarDayLabel');
const sidebarCountPillEl = document.getElementById('sidebarCountPill');
const storageLabelEl = document.getElementById('storageLabel');
const storagePillEl = document.getElementById('storagePill');
const readLabelEl = document.getElementById('readLabel');
const readCountPillEl = document.getElementById('readCountPill');
const favLabelEl = document.getElementById('favLabel');
const favCountPillEl = document.getElementById('favCountPill');
const answerCountPillEl = document.getElementById('answerCountPill');
const searchInputEl = document.getElementById('searchInput');
const searchClearEl = document.getElementById('searchClear');
const wordListEl = document.getElementById('wordList');
const mainContentEl = document.getElementById('mainContent');

const toolbarDayPillEl = document.getElementById('toolbarDayPill');
const toolbarThemeEl = document.getElementById('toolbarTheme');
const navOrderEl = document.getElementById('navOrder');
const editToggleBtn = document.getElementById('editToggleBtn');
const prevWordBtn = document.getElementById('prevWordBtn');
const todayWordBtn = document.getElementById('todayWordBtn');
const nextWordBtn = document.getElementById('nextWordBtn');
const qaListBtn = document.getElementById('qaListBtn');
const favListBtn = document.getElementById('favListBtn');
const bookPageViewportEl = document.getElementById('bookPageViewport');
const bookPageEl = document.getElementById('bookPage');
const jsonFileInput = document.getElementById('jsonFileInput');

// 부드러운 페이지 슬라이딩 엔진 (고스트 레이어 + 하드웨어 가속 translate3d)
const SLIDE_DURATION_MS = 320;
const SLIDE_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';
let activeSlideCleanupTimer = null;
let activeGhostEl = null;

function isMobileViewport() { return window.innerWidth <= MOBILE_BREAKPOINT; }
function pad2(n) { return String(n).padStart(2, '0'); }
function getLocalDateStr() {
  const d = new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function formatDateFromTimestamp(ts) {
  if (!ts || typeof ts !== 'number' || !Number.isFinite(ts) || ts <= 0) return '';
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function formatNow24() {
  const d = new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function prefersReducedMotion() {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function clearPageSlideAnimation() {
  if (activeSlideCleanupTimer) {
    clearTimeout(activeSlideCleanupTimer);
    activeSlideCleanupTimer = null;
  }
  if (activeGhostEl && activeGhostEl.parentNode) {
    activeGhostEl.parentNode.removeChild(activeGhostEl);
  }
  activeGhostEl = null;
  bookPageEl.style.transition = '';
  bookPageEl.style.transform = 'translate3d(0, 0, 0)';
  bookPageEl.style.opacity = '1';
}

function animateBookPageTransition(direction, renderFn, initialOffsetPx = 0) {
  clearPageSlideAnimation();

  if (!direction || prefersReducedMotion() || !bookPageViewportEl || !bookPageEl.innerHTML.trim()) {
    renderFn();
    return;
  }

  const viewportWidth = Math.max(240, bookPageViewportEl.clientWidth || window.innerWidth);
  const travelDistance = Math.min(viewportWidth * 0.42, 320);

  const ghost = bookPageEl.cloneNode(true);
  ghost.removeAttribute('id');
  ghost.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
  ghost.classList.add('book-page-ghost');
  ghost.style.transform = `translate3d(${initialOffsetPx}px, 0, 0)`;
  ghost.style.opacity = '1';
  bookPageViewportEl.appendChild(ghost);
  activeGhostEl = ghost;

  renderFn();

  const startX = direction > 0
    ? Math.max(48, travelDistance + initialOffsetPx)
    : Math.min(-48, -travelDistance + initialOffsetPx);

  bookPageEl.style.transition = 'none';
  bookPageEl.style.transform = `translate3d(${startX}px, 0, 0)`;
  bookPageEl.style.opacity = '0.28';

  void bookPageEl.offsetWidth;

  requestAnimationFrame(() => {
    const exitX = direction > 0 ? -travelDistance * 0.55 : travelDistance * 0.55;

    ghost.style.transition = `transform ${SLIDE_DURATION_MS}ms ${SLIDE_EASING}, opacity ${Math.round(SLIDE_DURATION_MS * 0.78)}ms ease`;
    ghost.style.transform = `translate3d(${exitX}px, 0, 0)`;
    ghost.style.opacity = '0';

    bookPageEl.style.transition = `transform ${SLIDE_DURATION_MS}ms ${SLIDE_EASING}, opacity ${Math.round(SLIDE_DURATION_MS * 0.85)}ms ease`;
    bookPageEl.style.transform = 'translate3d(0, 0, 0)';
    bookPageEl.style.opacity = '1';
  });

  activeSlideCleanupTimer = setTimeout(() => {
    clearPageSlideAnimation();
    resizeAllAnswerTextareas();
  }, SLIDE_DURATION_MS + 30);
}

function computeWordTransitionDirection(prevDayKey, prevIdx, nextDayKey, nextIdx) {
  if (prevDayKey === nextDayKey) {
    if (nextIdx > prevIdx) return 1;
    if (nextIdx < prevIdx) return -1;
    return 0;
  }
  const prevDayOrder = DAY_KEYS.indexOf(prevDayKey);
  const nextDayOrder = DAY_KEYS.indexOf(nextDayKey);
  if (nextDayOrder > prevDayOrder) return 1;
  if (nextDayOrder < prevDayOrder) return -1;
  return 0;
}

function getHeartSvg(filled, size = 19) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
    </svg>
  `;
}

function syncCurrentReadIndicators() {
  const st = catState();
  const key = getWordKey(st.currentDayKey, st.currentIndex);
  const isCurrentRead = isWordRead(key);
  const readDate = isCurrentRead ? getWordReadDate(key) : '';
  navOrderEl.classList.toggle('is-read', isCurrentRead);
  navOrderEl.setAttribute('aria-pressed', isCurrentRead ? 'true' : 'false');
  navOrderEl.title = isCurrentRead
    ? (readDate ? `읽음 (${readDate}) · 클릭하여 해제` : '읽음 · 클릭하여 해제')
    : '클릭하여 읽음 표시 전환';
}

function toggleWordRead(dayKey, idx) {
  const cfg = catCfg();
  const st = catState();
  const key = getWordKey(dayKey, idx);
  const list = cfg.vocabList[dayKey] || [];
  const wordTitle = list[idx] ? list[idx][0] : '';

  if (isWordRead(key)) {
    delete st.storedRead[key];
    saveCategoryStorage(currentCatKey, 'read');
    renderSidebar();
    syncCurrentReadIndicators();
    showToast(`${pad2(idx + 1)}번 '${wordTitle}' 읽음 표시를 해제했습니다.`);
  } else {
    const todayDateStr = getLocalDateStr();
    st.storedRead[key] = { read: true, readAt: Date.now(), readDate: todayDateStr };
    saveCategoryStorage(currentCatKey, 'read');
    renderSidebar();
    syncCurrentReadIndicators();
    showToast(`${pad2(idx + 1)}번 '${wordTitle}'을(를) 읽은 ${cfg.unit}(으)로 저장했습니다. (${todayDateStr})`);
  }
}

function syncFavIndicators() {
  const cfg = catCfg();
  const st = catState();
  const key = getWordKey(st.currentDayKey, st.currentIndex);
  const isCurrentFav = isWordFav(key);
  const titleFavBtn = document.getElementById('titleFavBtn');
  if (titleFavBtn) {
    titleFavBtn.classList.toggle('is-fav', isCurrentFav);
    titleFavBtn.setAttribute('aria-pressed', isCurrentFav ? 'true' : 'false');
    titleFavBtn.innerHTML = getHeartSvg(isCurrentFav, 19);
  }
  const totalFav = countFavTotal();
  favListBtn.title = `즐겨찾기한 ${cfg.itemLabel} 보기 (${totalFav}개)`;
  favListBtn.innerHTML = `${getHeartSvg(totalFav > 0, 15)}${totalFav > 0 ? `<span class="fav-btn-count">${totalFav}</span>` : ''}`;
}

function toggleWordFav(dayKey, idx) {
  const cfg = catCfg();
  const st = catState();
  const key = getWordKey(dayKey, idx);
  const list = cfg.vocabList[dayKey] || [];
  const wordTitle = list[idx] ? list[idx][0] : '';

  if (isWordFav(key)) {
    delete st.storedFavorites[key];
    saveCategoryStorage(currentCatKey, 'favorites');
    renderSidebar();
    syncFavIndicators();
    showToast(`'${wordTitle}'의 즐겨찾기를 해제했습니다.`);
  } else {
    st.storedFavorites[key] = { fav: true, favAt: Date.now() };
    saveCategoryStorage(currentCatKey, 'favorites');
    renderSidebar();
    syncFavIndicators();
    showToast(`'${wordTitle}'을(를) 즐겨찾기에 추가했습니다.`);
  }
}

function autoResizeTextarea(el) {
  if (!el) return;
  const prevScrollTop = mainContentEl.scrollTop;
  el.style.height = '0px';
  const borderY = el.offsetHeight - el.clientHeight;
  const nextHeight = Math.max(46, el.scrollHeight + borderY);
  el.style.height = nextHeight + 'px';
  if (mainContentEl.scrollTop !== prevScrollTop) {
    mainContentEl.scrollTop = prevScrollTop;
  }
}

function resizeAllAnswerTextareas() {
  bookPageEl.querySelectorAll('.answer-textarea').forEach(autoResizeTextarea);
}

// 마음·성장·자기계발·심리학 명언/좋은 말 풀 (오늘의 어휘와 연관성 우선 매칭)
const MIND_GROWTH_QUOTES = [
  {
    text: "생각은 우리를 돕는 훌륭한 도구이지만, 주인을 잠 못 들게 할 때는 이미 도구가 아니라 족쇄다.",
    author: "수전 놀렌-혹세마",
    tags: ["생각", "과잉", "밤", "독심술", "추측", "판단", "불안", "자기비난", "파국화"]
  },
  {
    text: "평가하지 않고 관찰하는 능력은 인간 지성의 가장 높은 형태다.",
    author: "지두 크리슈나무르티",
    tags: ["관찰", "평가", "판단", "사실", "분별", "독심술", "비교", "낙인"]
  },
  {
    text: "우리가 관계에서 겪는 고통의 절반 이상은 상대가 실제로 한 말이 아니라, 내가 지레짐작으로 써 내려간 독심술 대본에서 온다.",
    author: "아론 벡",
    tags: ["독심술", "추측", "관계", "오해", "불안", "단정", "의심"]
  },
  {
    text: "완벽주의는 자기 계발이 아니라, 비난과 수치심을 피하기 위해 짊어지고 다니는 20톤짜리 방패다.",
    author: "브레네 브라운",
    tags: ["완벽", "실수", "수치심", "부끄럼", "자책", "기준", "자기비난"]
  },
  {
    text: "성급한 확신은 불안을 잠시 잠재워 주지만, 때로는 가장 좋은 가능성을 닫아 버린다.",
    author: "아리에 크루글란스키",
    tags: ["불확실", "확신", "불안", "결론", "조급", "판단", "가능성"]
  },
  {
    text: "건강한 경계선은 상대를 밀어내는 차가운 벽이 아니라, 내가 상대를 계속 사랑할 수 있게 돕는 문이다.",
    author: "네드라 글로버 타왑",
    tags: ["경계", "관계", "거절", "연결", "존중", "자율", "착한"]
  },
  {
    text: "충분히 슬퍼할 시간을 허락받은 상실만이, 마침내 따뜻한 기억으로 남아 다시 삶을 걷게 한다.",
    author: "엘리자베스 퀴블러 로스",
    tags: ["슬픔", "애도", "상실", "이별", "회복", "치유", "위로"]
  },
  {
    text: "강한 대나무는 바람에 부러지지 않기 위해 버티는 것이 아니라, 휘어졌다가 다시 일어서는 탄력을 품고 있다.",
    author: "앤 마스텐",
    tags: ["회복탄력성", "탄력", "일어섬", "용기", "시련", "성장", "다짐"]
  },
  {
    text: "행복은 거대한 사건의 횟수가 아니라, 지금 눈앞의 작은 기쁨을 얼마나 깊이 맛보느냐로 결정된다.",
    author: "프레드 브라이언트",
    tags: ["기쁨", "세이보링", "감사", "놀이", "행복", "일상", "평온"]
  },
  {
    text: "왜 살아야 하는지 아는 사람은 거의 어떤 '어떻게'도 견뎌 낼 수 있다.",
    author: "빅터 프랭클",
    tags: ["의미", "목적", "소명", "가치", "성장", "비전", "희망"]
  },
  {
    text: "인간이 가장 생기 있게 살아 숨 쉬는 순간은 '해야 해서'가 아니라 '내가 선택해서' 움직일 때다.",
    author: "에드워드 데시",
    tags: ["자율", "선택", "주도", "자유", "의지", "자기결정"]
  },
  {
    text: "마음이 안전하다고 느낄 때 비로소 사람은 방어를 내리고 배움과 사랑으로 나아갈 수 있다.",
    author: "스티븐 포지스",
    tags: ["안전", "안정", "휴식", "돌봄", "평온", "이완", "회복"]
  },
  {
    text: "평화는 바깥 세상의 소음이 완전히 멈출 때가 아니라, 내 안의 싸움을 멈출 때 시작된다.",
    author: "틱낫한",
    tags: ["평화", "평온", "조화", "균형", "고요", "내려놓음"]
  },
  {
    text: "비교는 기쁨의 도둑이다. 남의 시계에 내 하루를 맞추는 순간, 지금 내가 걸어온 귀한 길마저 초라해진다.",
    author: "시어도어 루스벨트",
    tags: ["비교", "서열", "속도", "자존", "나만의", "성장"]
  },
  {
    text: "모든 아침은 어제의 실수를 덮고 새 문장을 쓰기에 충분한 백지다.",
    author: "랄프 왈도 에머슨",
    tags: ["시작", "용기", "내일", "희망", "새로움", "재도약"]
  }
];

function selectMindGrowthQuote(catKey, dayKey, wordTitle, origText, entry) {
  const safeWord = String(wordTitle || '').trim();
  const safeOrig = String(origText || '').trim();
  const originText = String(entry?.origin || '').trim();
  const essayText = String(entry?.essay || '').trim();
  const dayMeta = getDayMeta(dayKey, catKey);
  const themeText = String(dayMeta?.theme || '').trim();

  // 오늘의 어휘 본문에 이미 명언이 있다면 우선 활용하되 중복 문장이면 풀에서 선택
  const entryQuote = String(entry?.quote || '').replace(/^[“"]|[”"]$/g, '').trim();
  const corpus = `${safeWord} ${safeOrig} ${themeText} ${originText} ${essayText}`.toLowerCase();

  let bestItem = null;
  let bestScore = -1;

  MIND_GROWTH_QUOTES.forEach((qItem, idx) => {
    let score = 0;
    (qItem.tags || []).forEach(tag => {
      const t = String(tag).toLowerCase();
      if (!t) return;
      if (safeWord.toLowerCase().includes(t) || t.includes(safeWord.toLowerCase())) score += 5;
      if (themeText.toLowerCase().includes(t)) score += 3;
      if (originText.toLowerCase().includes(t)) score += 2;
      if (essayText.toLowerCase().includes(t)) score += 1;
    });

    // 카테고리 성향 가중치
    if (catKey === 'emotion' && (qItem.tags.includes('불안') || qItem.tags.includes('슬픔') || qItem.tags.includes('기쁨') || qItem.tags.includes('평온'))) {
      score += 1;
    } else if (catKey === 'needs' && (qItem.tags.includes('의미') || qItem.tags.includes('자율') || qItem.tags.includes('안전') || qItem.tags.includes('평화'))) {
      score += 1;
    } else if (catKey === 'judge' && (qItem.tags.includes('관찰') || qItem.tags.includes('평가') || qItem.tags.includes('판단') || qItem.tags.includes('독심술') || qItem.tags.includes('비교'))) {
      score += 1;
    }

    const tieBreaker = ((safeWord.charCodeAt(0) || 0) + idx) % 3 * 0.1;
    const totalScore = score + tieBreaker;
    if (totalScore > bestScore) {
      bestScore = totalScore;
      bestItem = qItem;
    }
  });

  if (entryQuote && bestScore < 3 && !corpus.includes(entryQuote.slice(0, 8).toLowerCase())) {
    return entry.author ? `"${entryQuote}" — ${entry.author}` : `"${entryQuote}"`;
  }

  const chosen = bestItem || MIND_GROWTH_QUOTES[0];
  return `"${chosen.text}" — ${chosen.author}`;
}

function areAllThreeQuestionsAnswered(items, questionsArr) {
  const listQs = Array.isArray(questionsArr) ? questionsArr.filter(Boolean) : [];
  const targetCount = listQs.length >= 3 ? 3 : listQs.length;
  if (targetCount === 0) return false;
  for (let i = 0; i < targetCount; i++) {
    if (!String(items[i] || '').trim()) return false;
  }
  return true;
}

function syncEncouragementBox(key, questionsArr) {
  const boxEl = document.getElementById('encouragementBox');
  if (!boxEl) return;
  const textareas = Array.from(bookPageEl.querySelectorAll('.answer-textarea'));
  const items = textareas.map(ta => ta.value);
  const st = catState();
  const list = catCfg().vocabList[st.currentDayKey] || [];
  const [wordTitle, origText] = list[st.currentIndex] || ['', ''];
  const entry = getEntry(key);

  if (areAllThreeQuestionsAnswered(items, questionsArr)) {
    const quoteLine = selectMindGrowthQuote(currentCatKey, st.currentDayKey, wordTitle, origText, entry);
    boxEl.innerHTML = `<p class="encouragement-text">${escapeHtml(quoteLine)}</p>`;
    boxEl.style.display = 'block';
  } else {
    boxEl.innerHTML = '';
    boxEl.style.display = 'none';
  }
}

function renderCategoryTabs() {
  document.body.setAttribute('data-category', currentCatKey);
  const cfg = catCfg();
  document.title = `${cfg.fullTitle} · 마음의 52주`;

  categoryTabsEl.querySelectorAll('.cat-tab').forEach(btn => {
    const active = btn.dataset.cat === currentCatKey;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  searchInputEl.placeholder = `현재 요일 ${cfg.itemLabel} 검색...`;
  todayWordBtn.title = `오늘 요일 및 오늘 ${cfg.itemLabel}로 이동`;
  qaListBtn.title = `${cfg.itemLabel}·설명·질문·답변 목록 보기`;
  qaListModalTitleEl.textContent = `${cfg.itemLabel} · 질문 · 답변 목록`;
  qaSearchInputEl.placeholder = `${cfg.itemLabel}·질문·답변 검색...`;
  favListModalTitleEl.textContent = `즐겨찾기 ${cfg.itemLabel}`;
  favSearchInputEl.placeholder = `즐겨찾기 ${cfg.itemLabel} 검색...`;
}

function switchCategory(newCatKey, initialOffsetPx = 0) {
  if (!CATEGORIES[newCatKey]) return;
  const prevIdx = CATEGORY_ORDER.indexOf(currentCatKey);
  const nextIdx = CATEGORY_ORDER.indexOf(newCatKey);
  const slideDir = nextIdx > prevIdx ? 1 : (nextIdx < prevIdx ? -1 : 0);

  currentCatKey = newCatKey;
  try { localStorage.setItem(ACTIVE_CAT_STORAGE_KEY, currentCatKey); } catch (_) {}

  const st = catState();
  const todayKey = getTodayDayKey();
  lastCheckedDateStr = getLocalDateStr();
  st.currentDayKey = todayKey;
  st.currentIndex = getTargetWordIndexForDay(todayKey, currentCatKey);
  st.initializedPos = true;

  hideSettingsBtn();
  isEditMode = false;
  searchInputEl.value = '';
  searchClearEl.style.display = 'none';
  renderAll(slideDir, initialOffsetPx);
  scrollActiveDayTabIntoView();
  scrollActiveWordIntoView();
  mainContentEl.scrollTop = 0;
}

function renderDayTabs() {
  const cfg = catCfg();
  const st = catState();
  const prevScrollLeft = dayTabsEl.scrollLeft;
  dayTabsEl.innerHTML = '';

  cfg.daysMeta.forEach(day => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'day-tab' + (day.key === st.currentDayKey ? ' active' : '');
    btn.innerHTML = `<span class="day-tab-name">${day.short}요일</span><span class="day-tab-sub">${day.sub}</span>`;
    btn.addEventListener('click', () => {
      const prevDay = st.currentDayKey;
      const prevIndex = st.currentIndex;
      const targetIdx = getTargetWordIndexForDay(day.key);
      const slideDir = computeWordTransitionDirection(prevDay, prevIndex, day.key, targetIdx);

      st.currentDayKey = day.key;
      st.currentIndex = targetIdx;
      isEditMode = false;
      searchInputEl.value = '';
      searchClearEl.style.display = 'none';
      hideSettingsBtn();
      renderAll(slideDir);
      scrollActiveDayTabIntoView();
      scrollActiveWordIntoView();
      mainContentEl.scrollTo({ top: 0, behavior: 'smooth' });
    });
    dayTabsEl.appendChild(btn);
  });

  dayTabsEl.scrollLeft = prevScrollLeft;
  syncSidebarToggleButtonState();
}

function renderSidebar() {
  const cfg = catCfg();
  const st = catState();
  const meta = getDayMeta(st.currentDayKey);
  const list = cfg.vocabList[st.currentDayKey];
  const keyword = searchInputEl.value.trim().toLowerCase();

  sidebarDayLabelEl.textContent = `${meta.name} ${cfg.itemLabel}`;
  storageLabelEl.textContent = `저장된 ${cfg.unit} 데이터`;
  readLabelEl.textContent = `읽은 ${cfg.unit}`;
  favLabelEl.textContent = `즐겨찾기 ${cfg.unit}`;
  storagePillEl.textContent = `${countSavedTotal()} / 364`;
  readCountPillEl.textContent = `${countReadTotal()} / 364`;
  favCountPillEl.textContent = `${countFavTotal()}개`;
  answerCountPillEl.textContent = `${countAnswersTotal()}개`;
  wordListEl.innerHTML = '';

  let visibleCount = 0;
  list.forEach((item, idx) => {
    const [title, orig] = item;
    const key = getWordKey(st.currentDayKey, idx);
    const ready = hasContent(getEntry(key));
    const answered = hasAnswer(key);
    const read = isWordRead(key);
    const readDate = read ? getWordReadDate(key) : '';
    const fav = isWordFav(key);

    if (keyword) {
      const hay = `${pad2(idx + 1)} ${title} ${orig}`.toLowerCase();
      if (!hay.includes(keyword)) return;
    }
    visibleCount++;

    const row = document.createElement('div');
    row.className = 'word-item'
      + (idx === st.currentIndex ? ' active' : '')
      + (read ? ' is-read' : '');
    row.setAttribute('role', 'button');
    row.tabIndex = 0;
    row.innerHTML = `
      <button type="button" class="item-num" title="${read ? (readDate ? `읽음 (${readDate}) · 클릭하여 해제` : '읽음 · 클릭하여 해제') : '번호를 눌러 읽음 표시 전환'}" aria-pressed="${read ? 'true' : 'false'}">${pad2(idx + 1)}</button>
      <div class="word-item-text">
        <div class="word-item-title">${escapeHtml(title)}</div>
        <div class="word-item-sub">${escapeHtml(orig)}</div>
      </div>
      <div class="status-dots">
        ${fav ? `<span class="fav-dot-icon" title="즐겨찾기됨">${getHeartSvg(true, 12)}</span>` : ''}
        ${ready ? '<span class="ready-dot" title="본문 저장됨"></span>' : ''}
        ${answered ? '<span class="answer-dot" title="답변 작성됨"></span>' : ''}
      </div>
    `;

    const numBtn = row.querySelector('.item-num');
    numBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWordRead(st.currentDayKey, idx);
    });

    const selectWord = () => {
      const slideDir = idx > st.currentIndex ? 1 : (idx < st.currentIndex ? -1 : 0);
      st.currentIndex = idx;
      isEditMode = false;
      renderSidebar();
      renderDetail(slideDir);
      if (isMobileViewport()) closeMobileSidebar();
      mainContentEl.scrollTo({ top: 0, behavior: 'smooth' });
    };
    row.addEventListener('click', selectWord);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectWord();
      }
    });

    wordListEl.appendChild(row);
  });

  const readDay = countReadInDay(st.currentDayKey);
  sidebarCountPillEl.textContent = keyword ? `검색 ${visibleCount}개` : `읽음 ${readDay} / ${list.length}`;

  if (visibleCount === 0) {
    const empty = document.createElement('div');
    empty.style.cssText = 'padding: 28px 12px; text-align: center; color: #94a3b8; font-size: 13.5px;';
    empty.textContent = '검색 결과가 없습니다.';
    wordListEl.appendChild(empty);
  }
}

function bindAnswerBoxEvents(key, questionsArr = []) {
  const st = catState();
  const textareas = Array.from(bookPageEl.querySelectorAll('.answer-textarea'));
  const statusEl = document.getElementById('answerSaveStatus');
  const saveBtn = document.getElementById('answerSaveBtn');
  const clearBtn = document.getElementById('answerClearBtn');
  if (!textareas.length) return;

  resizeAllAnswerTextareas();
  requestAnimationFrame(resizeAllAnswerTextareas);
  syncEncouragementBox(key, questionsArr);

  const persistAnswers = (showNotice) => {
    const items = textareas.map(ta => ta.value);
    const hasAny = items.some(v => v.trim().length > 0);
    if (hasAny) {
      const nowStr = formatNow24();
      st.storedAnswers[key] = { items, updatedAt: nowStr };
      if (statusEl) statusEl.textContent = `저장됨 · ${nowStr}`;
    } else {
      delete st.storedAnswers[key];
      if (statusEl) statusEl.textContent = '미작성';
    }
    saveCategoryStorage(currentCatKey, 'answers');
    syncEncouragementBox(key, questionsArr);
    renderSidebar();
    if (showNotice) showToast('답변이 저장되었습니다.');
  };

  const syncLikeBadge = (ta) => {
    const hasVal = ta.value.trim().length > 0;
    ta.classList.toggle('has-value', hasVal);
    const badge = ta.parentElement ? ta.parentElement.querySelector('.answer-like-badge') : null;
    if (!badge) return;
    const wasShown = badge.classList.contains('show');
    if (hasVal !== wasShown) {
      badge.classList.toggle('show', hasVal);
    }
  };

  let saveTimer = null;
  textareas.forEach(ta => {
    syncLikeBadge(ta);
    ta.addEventListener('input', () => {
      syncLikeBadge(ta);
      autoResizeTextarea(ta);
      syncEncouragementBox(key, questionsArr);
      if (statusEl) statusEl.textContent = '입력 중...';
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => persistAnswers(false), 500);
    });

    ta.addEventListener('blur', () => {
      syncLikeBadge(ta);
      clearTimeout(saveTimer);
      persistAnswers(false);
    });
  });

  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      clearTimeout(saveTimer);
      persistAnswers(true);
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      const hasAny = textareas.some(ta => ta.value.trim().length > 0);
      if (!hasAny) return;
      if (!confirm('작성한 답변을 모두 지울까요?')) return;
      textareas.forEach(ta => {
        ta.value = '';
        syncLikeBadge(ta);
        autoResizeTextarea(ta);
      });
      clearTimeout(saveTimer);
      persistAnswers(false);
      showToast('답변을 지웠습니다.');
    });
  }
}

function renderDetailContentImmediate() {
  const cfg = catCfg();
  const st = catState();
  const meta = getDayMeta(st.currentDayKey);
  const list = cfg.vocabList[st.currentDayKey];
  const [title, orig] = list[st.currentIndex];
  const key = getWordKey(st.currentDayKey, st.currentIndex);
  const entry = getEntry(key);

  toolbarDayPillEl.textContent = meta.name;
  toolbarThemeEl.textContent = meta.theme;
  navOrderEl.textContent = `${pad2(st.currentIndex + 1)} / ${list.length}`;
  syncCurrentReadIndicators();
  syncFavIndicators();
  prevWordBtn.disabled = st.currentIndex === 0;
  nextWordBtn.disabled = st.currentIndex === list.length - 1;
  editToggleBtn.textContent = isEditMode ? '보기' : '편집';

  const isCurrentFav = isWordFav(key);
  const titleWrapHtml = `
    <div class="book-title-wrap">
      <div class="book-title-main">
        <h1 class="book-word-kr">${escapeHtml(title)}</h1>
        <span class="book-word-orig">${escapeHtml(orig)}</span>
      </div>
      <button type="button" class="title-fav-btn${isCurrentFav ? ' is-fav' : ''}" id="titleFavBtn" title="클릭하여 즐겨찾기 전환" aria-label="즐겨찾기" aria-pressed="${isCurrentFav ? 'true' : 'false'}">${getHeartSvg(isCurrentFav, 19)}</button>
    </div>
  `;

  if (isEditMode) {
    const qText = entry && Array.isArray(entry.questions) ? entry.questions.join('\n') : '';
    bookPageEl.innerHTML = `
      ${titleWrapHtml}
      <div class="edit-form">
        <div class="edit-field">
          <label class="edit-label">어원 및 개념 설명</label>
          <textarea class="edit-textarea" id="edOrigin" placeholder="${escapeHtml(cfg.originPlaceholder)}">${escapeHtml(entry?.origin || '')}</textarea>
        </div>
        <div class="edit-field">
          <label class="edit-label">관련 명언</label>
          <input type="text" class="edit-input" id="edQuote" placeholder="“명언 문구를 입력하세요.”" value="${escapeHtml(entry?.quote || '')}" />
        </div>
        <div class="edit-field">
          <label class="edit-label">명언 출처 / 인물</label>
          <input type="text" class="edit-input" id="edAuthor" placeholder="인물 이름" value="${escapeHtml(entry?.author || '')}" />
        </div>
        <div class="edit-field">
          <label class="edit-label">상세 설명 (에세이 · 문단 구분은 빈 줄)</label>
          <textarea class="edit-textarea essay-area" id="edEssay" placeholder="상세 설명과 에세이를 입력하세요.">${escapeHtml(entry?.essay || '')}</textarea>
        </div>
        <div class="edit-field">
          <label class="edit-label">오늘의 질문 (한 줄에 하나씩 입력)</label>
          <textarea class="edit-textarea" id="edQuestions" placeholder="질문 1&#10;질문 2&#10;질문 3">${escapeHtml(qText)}</textarea>
        </div>
        <div class="edit-footer">
          <button type="button" class="nav-btn" id="edCancelBtn">취소</button>
          <button type="button" class="hdr-btn btn-green" id="edSaveBtn">로컬스토리지에 저장</button>
        </div>
      </div>
    `;
    document.getElementById('edCancelBtn').addEventListener('click', () => {
      isEditMode = false;
      renderDetail(0);
    });
    document.getElementById('edSaveBtn').addEventListener('click', () => {
      const updated = {
        origin: document.getElementById('edOrigin').value.trim(),
        quote: document.getElementById('edQuote').value.trim(),
        author: document.getElementById('edAuthor').value.trim(),
        essay: document.getElementById('edEssay').value.trim(),
        questions: document.getElementById('edQuestions').value
          .split('\n').map(s => s.trim()).filter(Boolean)
      };
      if (hasContent(updated)) {
        st.storedEntries[key] = updated;
      } else {
        delete st.storedEntries[key];
      }
      saveCategoryStorage(currentCatKey, 'essays');
      isEditMode = false;
      renderSidebar();
      renderDetail(0);
      showToast('내용이 로컬스토리지에 저장되었습니다.');
    });
    return;
  }

  const buildQuestionsSectionHtml = (questionsArr) => {
    const listQs = Array.isArray(questionsArr) ? questionsArr.filter(Boolean) : [];
    const answerCount = Math.max(1, listQs.length);
    const ansItems = getAnswerItems(key, answerCount);
    const updatedAt = getAnswerUpdatedAt(key);
    const statusText = hasAnswer(key)
      ? (updatedAt ? `저장됨 · ${escapeHtml(updatedAt)}` : '저장됨')
      : '미작성';

    const likeIconSvg = `
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M2 20h2c.55 0 1-.45 1-1v-9c0-.55-.45-1-1-1H2v11zm19.83-7.12c.11-.25.17-.52.17-.8V11c0-1.1-.9-2-2-2h-5.5l.92-4.65c.05-.22.02-.46-.08-.66-.23-.45-.52-.86-.88-1.22L14 2 7.59 8.41C7.21 8.79 7 9.3 7 9.83v7.84C7 18.95 8.05 20 9.34 20h8.11c.7 0 1.36-.37 1.72-.97l2.66-6.15z"/>
      </svg>
    `;

    const blocksHtml = listQs.length
      ? listQs.map((q, idx) => {
          const val = ansItems[idx] || '';
          const hasVal = val.trim().length > 0;
          return `
            <li class="book-q-block">
              <p class="book-q-item">${escapeHtml(q)}</p>
              <div class="answer-input-wrap">
                <textarea class="answer-textarea" data-q-index="${idx}" rows="1" wrap="soft" placeholder="나의 답변을 적어보세요...">${escapeHtml(val)}</textarea>
                <span class="answer-like-badge${hasVal ? ' show' : ''}" role="img" aria-label="좋아요" title="답변을 작성했어요!">${likeIconSvg}</span>
              </div>
            </li>
          `;
        }).join('')
      : (() => {
          const val = ansItems[0] || '';
          const hasVal = val.trim().length > 0;
          return `
            <li class="book-q-block">
              <div class="answer-input-wrap no-indent">
                <textarea class="answer-textarea" data-q-index="0" rows="1" wrap="soft" placeholder="오늘의 질문에 대한 나의 생각과 답변을 자유롭게 적어보세요...">${escapeHtml(val)}</textarea>
                <span class="answer-like-badge${hasVal ? ' show' : ''}" role="img" aria-label="좋아요" title="답변을 작성했어요!">${likeIconSvg}</span>
              </div>
            </li>
          `;
        })();

    return `
      <section class="book-questions">
        <div class="book-q-header">
          <h2 class="book-q-title">오늘의 질문</h2>
          <div class="book-q-line"></div>
          <span class="answer-save-status" id="answerSaveStatus">${statusText}</span>
        </div>
        <ul class="book-q-list">
          ${blocksHtml}
        </ul>
        <div class="answer-box-footer">
          <button type="button" class="answer-clear-btn" id="answerClearBtn">지우기</button>
          <button type="button" class="answer-save-btn" id="answerSaveBtn">답변 저장</button>
        </div>
        <div class="encouragement-box" id="encouragementBox" style="display:none;" aria-live="polite"></div>
      </section>
    `;
  };

  if (!hasContent(entry)) {
    bookPageEl.innerHTML = `
      ${titleWrapHtml}
      <div class="pending-box">
        <strong>${escapeHtml(title)}</strong> (<code>${key}</code>)의 ${escapeHtml(cfg.unit)} 에세이 데이터가 아직 등록되지 않았습니다.<br />
        <code>${escapeHtml(cfg.dataDir)}/</code> 폴더의 요일별 JS 파일(<code>sun.js</code>~<code>sat.js</code>)이 같은 폴더에 있으면 자동으로 불러와지며, 상단 요일 영역을 오른쪽으로 스와이프해 나오는 <strong>[설정]</strong> 버튼에서 JSON 파일을 직접 불러올 수도 있습니다.
        <div class="pending-actions">
          <button type="button" class="hdr-btn btn-green" id="inlineImportBtn">JSON 파일 불러오기</button>
          <button type="button" class="nav-btn edit-btn" id="inlineEditBtn">직접 작성하기</button>
        </div>
      </div>
      ${buildQuestionsSectionHtml([])}
    `;
    document.getElementById('inlineImportBtn').addEventListener('click', () => {
      jsonFileInput.value = '';
      jsonFileInput.click();
    });
    document.getElementById('inlineEditBtn').addEventListener('click', () => {
      isEditMode = true;
      renderDetail(0);
    });
    bindAnswerBoxEvents(key, []);
    return;
  }

  const paragraphsHtml = String(entry.essay || '')
    .split(/\n\s*\n/)
    .filter(Boolean)
    .map(p => `<p>${escapeHtml(p.trim())}</p>`)
    .join('');

  const quoteHtml = entry.quote ? `
    <blockquote class="book-quote-block">
      <p class="book-quote-text">${escapeHtml(entry.quote)}</p>
      ${entry.author ? `<p class="book-quote-author">_${escapeHtml(entry.author)}</p>` : ''}
    </blockquote>
  ` : '';

  const questionsSectionHtml = buildQuestionsSectionHtml(entry.questions);

  bookPageEl.innerHTML = `
    ${titleWrapHtml}
    ${entry.origin ? `<p class="book-origin">${escapeHtml(entry.origin)}</p>` : ''}
    ${quoteHtml}
    <div class="book-essay">${paragraphsHtml}</div>
    ${questionsSectionHtml}
  `;

  bindAnswerBoxEvents(key, entry.questions || []);
  updateStickyTitleShadow();
}

function renderDetail(slideDirection = 0, initialOffsetPx = 0) {
  animateBookPageTransition(slideDirection, renderDetailContentImmediate, initialOffsetPx);
}

function renderAll(slideDirection = 0, initialOffsetPx = 0) {
  renderCategoryTabs();
  renderDayTabs();
  renderSidebar();
  renderDetail(slideDirection, initialOffsetPx);
}

function scrollActiveWordIntoView() {
  const activeEl = wordListEl.querySelector('.word-item.active');
  if (activeEl) activeEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function scrollActiveDayTabIntoView() {
  const activeTab = dayTabsEl.querySelector('.day-tab.active');
  if (!activeTab) return;
  const targetLeft = activeTab.offsetLeft - (dayTabsEl.clientWidth - activeTab.offsetWidth) / 2;
  dayTabsEl.scrollTo({
    left: Math.max(0, targetLeft),
    behavior: 'smooth'
  });
}

function syncToTodayAndNextWord(showNotice, slideDirection = 0) {
  const todayDateStr = getLocalDateStr();
  const todayKey = getTodayDayKey();
  const cfg = catCfg();
  const st = catState();
  lastCheckedDateStr = todayDateStr;
  st.currentDayKey = todayKey;
  st.currentIndex = getTargetWordIndexForDay(todayKey);
  st.initializedPos = true;
  isEditMode = false;
  searchInputEl.value = '';
  searchClearEl.style.display = 'none';
  renderAll(slideDirection);
  scrollActiveDayTabIntoView();
  scrollActiveWordIntoView();
  mainContentEl.scrollTop = 0;

  if (showNotice) {
    const meta = getDayMeta(todayKey);
    const word = cfg.vocabList[todayKey][st.currentIndex][0];
    showToast(`${meta.name}이 되어 다음 ${cfg.unit}(${pad2(st.currentIndex + 1)}번 ${word})(으)로 이동했습니다.`);
  }
}

function checkDayRollover() {
  const todayDateStr = getLocalDateStr();
  if (lastCheckedDateStr && todayDateStr !== lastCheckedDateStr) {
    CATEGORY_ORDER.forEach(ck => { stateByCat[ck].initializedPos = false; });
    syncToTodayAndNextWord(true, 1);
  }
}

function updateStickyTitleShadow() {
  const titleWrap = bookPageEl.querySelector('.book-title-wrap');
  if (!titleWrap) return;
  const toolbarEl = mainContentEl.querySelector('.page-toolbar');
  const threshold = toolbarEl ? toolbarEl.offsetHeight : 10;
  titleWrap.classList.toggle('is-stuck', mainContentEl.scrollTop > threshold);
}

function bindAppEvents() {
  categoryTabsEl.addEventListener('click', (e) => {
    const tab = e.target.closest('.cat-tab');
    if (!tab) return;
    const ck = tab.dataset.cat;
    if (ck) {
      switchCategory(ck);
    }
  });

  if (settingsBtnEl) settingsBtnEl.addEventListener('click', openSettingsModal);
  sidebarBackdropEl.addEventListener('click', closeMobileSidebar);
  sidebarCloseBtn.addEventListener('click', closeMobileSidebar);

  bookPageEl.addEventListener('click', (e) => {
    if (e.target.closest('#titleFavBtn')) {
      const st = catState();
      toggleWordFav(st.currentDayKey, st.currentIndex);
    }
  });

  window.addEventListener('resize', () => {
    if (!isMobileViewport()) {
      sidebarEl.classList.remove('open');
      sidebarBackdropEl.classList.remove('open');
    }
    syncSidebarToggleButtonState();
    resizeAllAnswerTextareas();
  });

  mainContentEl.addEventListener('scroll', updateStickyTitleShadow, { passive: true });

  sidebarEl.addEventListener('transitionend', (e) => {
    if (e.propertyName === 'margin-left') {
      resizeAllAnswerTextareas();
    }
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => resizeAllAnswerTextareas());
  }

  if (typeof ResizeObserver !== 'undefined') {
    let lastBookPageWidth = 0;
    const pageResizeObserver = new ResizeObserver(() => {
      const w = Math.round(bookPageEl.getBoundingClientRect().width);
      if (w > 0 && w !== lastBookPageWidth) {
        lastBookPageWidth = w;
        resizeAllAnswerTextareas();
      }
    });
    pageResizeObserver.observe(bookPageEl);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hideSettingsBtn();
      closeSettingsModal();
      closeQaListModal();
      closeFavListModal();
      if (isMobileViewport()) closeMobileSidebar();
    }
  });

  searchInputEl.addEventListener('input', () => {
    searchClearEl.style.display = searchInputEl.value ? 'block' : 'none';
    renderSidebar();
  });

  searchClearEl.addEventListener('click', () => {
    searchInputEl.value = '';
    searchClearEl.style.display = 'none';
    renderSidebar();
    searchInputEl.focus();
  });

  navOrderEl.addEventListener('click', () => {
    const st = catState();
    toggleWordRead(st.currentDayKey, st.currentIndex);
  });

  editToggleBtn.addEventListener('click', () => {
    isEditMode = !isEditMode;
    renderDetail(0);
  });

  prevWordBtn.addEventListener('click', () => {
    const st = catState();
    if (st.currentIndex > 0) {
      st.currentIndex--;
      isEditMode = false;
      renderSidebar();
      renderDetail(-1);
      scrollActiveWordIntoView();
      mainContentEl.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  todayWordBtn.addEventListener('click', () => {
    const cfg = catCfg();
    const st = catState();
    const todayDateStr = getLocalDateStr();
    const todayKey = getTodayDayKey();
    const todayMeta = getDayMeta(todayKey);
    const readTodayIdx = getReadIndexOnDate(todayKey, todayDateStr);
    const targetIdx = readTodayIdx !== -1 ? readTodayIdx : getNextWordIndexForDay(todayKey);
    const targetWord = cfg.vocabList[todayKey][targetIdx][0];
    const slideDir = computeWordTransitionDirection(st.currentDayKey, st.currentIndex, todayKey, targetIdx);

    lastCheckedDateStr = todayDateStr;
    st.currentDayKey = todayKey;
    st.currentIndex = targetIdx;
    isEditMode = false;
    searchInputEl.value = '';
    searchClearEl.style.display = 'none';
    renderAll(slideDir);
    scrollActiveDayTabIntoView();
    scrollActiveWordIntoView();
    mainContentEl.scrollTo({ top: 0, behavior: 'smooth' });
    if (readTodayIdx !== -1) {
      showToast(`오늘(${todayMeta.name} · ${todayDateStr}) 읽은 ${pad2(targetIdx + 1)}번 '${targetWord}'(으)로 이동했습니다.`);
    } else {
      showToast(`오늘(${todayMeta.name}) · ${pad2(targetIdx + 1)}번 '${targetWord}'(으)로 이동했습니다.`);
    }
  });

  nextWordBtn.addEventListener('click', () => {
    const st = catState();
    if (st.currentIndex < catCfg().vocabList[st.currentDayKey].length - 1) {
      st.currentIndex++;
      isEditMode = false;
      renderSidebar();
      renderDetail(1);
      scrollActiveWordIntoView();
      mainContentEl.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // 저장하기: JSON 불러오기 (단일 탭 JSON 및 4개 탭 통합 백업 JSON 모두 자동 인식)
  document.getElementById('importBtn').addEventListener('click', () => {
    jsonFileInput.value = '';
    jsonFileInput.click();
  });

  jsonFileInput.addEventListener('change', async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    let totalLoaded = 0;
    let totalAnswersLoaded = 0;
    let totalReadLoaded = 0;
    let totalFavLoaded = 0;
    let errorCount = 0;
    const touchedCats = new Set();

    for (const file of files) {
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        if (parsed && typeof parsed === 'object' && parsed._unifiedCategories && typeof parsed._unifiedCategories === 'object') {
          CATEGORY_ORDER.forEach(ck => {
            if (parsed._unifiedCategories[ck]) {
              const res = mergeJsonPayloadForCategory(parsed._unifiedCategories[ck], ck);
              totalLoaded += res.added;
              totalAnswersLoaded += res.answersAdded;
              totalReadLoaded += res.readAdded;
              totalFavLoaded += res.favAdded;
              touchedCats.add(ck);
            }
          });
        } else {
          const res = mergeJsonPayloadForCategory(parsed, currentCatKey);
          totalLoaded += res.added;
          totalAnswersLoaded += res.answersAdded;
          totalReadLoaded += res.readAdded;
          totalFavLoaded += res.favAdded;
          touchedCats.add(currentCatKey);
        }
      } catch (err) {
        console.error(file.name, err);
        errorCount++;
      }
    }

    touchedCats.forEach(ck => {
      saveCategoryStorage(ck);
      if (totalReadLoaded > 0) {
        const st = catState(ck);
        st.currentIndex = getTargetWordIndexForDay(st.currentDayKey, ck);
      }
    });

    renderAll(0);
    scrollActiveWordIntoView();
    closeSettingsModal();

    const extraParts = [];
    if (totalReadLoaded > 0) extraParts.push(`읽음 ${totalReadLoaded}개`);
    if (totalFavLoaded > 0) extraParts.push(`즐겨찾기 ${totalFavLoaded}개`);
    if (totalAnswersLoaded > 0) extraParts.push(`답변 ${totalAnswersLoaded}개`);
    const extraMsg = extraParts.length ? `, ${extraParts.join(', ')}` : '';
    if (errorCount > 0) {
      showToast(`본문 ${totalLoaded}개${extraMsg} 저장 (오류 ${errorCount}개)`);
    } else {
      showToast(`본문 ${totalLoaded}개${extraMsg} 불러와 저장했습니다.`);
    }
  });

  // 현재 탭 백업
  document.getElementById('exportBtn').addEventListener('click', () => {
    const cfg = catCfg();
    const ordered = buildCategoryExportObject(currentCatKey);
    const count = Object.keys(ordered).length;
    if (count === 0) {
      cfg.daysMeta.forEach(d => {
        cfg.vocabList[d.key].forEach(([word, orig], idx) => {
          ordered[getWordKey(d.key, idx)] = {
            word, orig, origin: '', quote: '', author: '', essay: '', questions: []
          };
        });
      });
    }
    const filename = count === 364 ? cfg.jsonFilename : `${cfg.backupPrefix}${count}.json`;
    triggerDownloadJson(ordered, filename);
    closeSettingsModal();
    showToast(`${cfg.label} 탭 JSON 파일을 백업했습니다.`);
  });

  // 전체 4개 탭 통합 백업
  document.getElementById('exportAllBtn').addEventListener('click', () => {
    const unified = {
      _exportedAt: formatNow24(),
      _unifiedCategories: {}
    };
    CATEGORY_ORDER.forEach(ck => {
      unified._unifiedCategories[ck] = buildCategoryExportObject(ck);
    });
    triggerDownloadJson(unified, `vocab-52-all-backup-${getLocalDateStr()}.json`);
    closeSettingsModal();
    showToast('어휘·감정·욕구·판단 4개 탭 전체를 통합 백업했습니다.');
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') checkDayRollover();
  });
  window.addEventListener('focus', checkDayRollover);
  setInterval(checkDayRollover, 30000);
}

// 초기화
function initApp() {
  CATEGORY_ORDER.forEach(ck => {
    loadDefaultDataForCategory(ck);
    loadCategoryStorage(ck);
  });

  try {
    const savedCat = localStorage.getItem(ACTIVE_CAT_STORAGE_KEY);
    if (savedCat && CATEGORIES[savedCat]) currentCatKey = savedCat;
  } catch (_) {}

  bindModalEvents();
  setupDayHeaderSettingsSwipe();
  setupWorkspaceSwipeGesture();
  bindAppEvents();

  syncToTodayAndNextWord(false, 0);
  loadAllCategoryDayScripts();
}

initApp();
