:root {
  --cat-strip-bg: #e8edf3;
  --header-bg: #101828;
  --header-border: #1e293b;
  --day-tab-bg: #182234;
  --day-tab-border: #293548;
  --day-tab-hover: #233047;
  --day-tab-text: #cbd5e1;
  --day-tab-active-bg: #dc2626;
  --day-tab-active-border: #dc2626;
  --day-tab-active-text: #ffffff;
  --day-tab-active-shadow: rgba(220, 38, 38, 0.35);
  --util-btn-bg: #1d2939;
  --util-btn-border: #334155;
  --util-btn-hover: #29384e;
  --util-btn-active: #2b3b52;
  --toolbar-pill-bg: #101828;

  --accent-red: #dc2626;
  --accent-green: #16a34a;
  --accent-indigo: #4f46e5;
  --accent-amber: #d97706;
  --accent-blue: #2563eb;

  --book-teal: #4c867d;
  --book-teal-soft: #567d77;
  --book-teal-line: #b5cfc9;
  --book-quote: #3f6f68;
  --book-author: #6b918b;
  --book-orig: #82a39e;

  --bg-canvas: #ffffff;
  --bg-sidebar: #f8fafc;
  --border-light: #e2e8f0;
  --text-primary: #0f172a;
  --text-body: #1f2937;
  --text-secondary: #475569;
  --text-muted: #64748b;
  --radius-lg: 14px;
  --radius-md: 10px;
  --shadow-sm: 0 1px 3px rgba(15, 23, 42, 0.06);
  --sidebar-width: 60vw;
  --slide-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

/* 카테고리별 테마 (탭색 = 타이틀/헤더 배경색 동일 + 본문 타이틀 색 조화) */
body[data-category="word"] {
  --header-bg: #101828;
  --header-border: #1e293b;
  --day-tab-bg: #182234;
  --day-tab-border: #293548;
  --day-tab-hover: #233047;
  --day-tab-text: #cbd5e1;
  --day-tab-active-bg: #dc2626;
  --day-tab-active-border: #dc2626;
  --day-tab-active-text: #ffffff;
  --day-tab-active-shadow: rgba(220, 38, 38, 0.35);
  --util-btn-bg: #1d2939;
  --util-btn-border: #334155;
  --util-btn-hover: #29384e;
  --util-btn-active: #2b3b52;
  --toolbar-pill-bg: #101828;
  --book-teal: #4c867d;
  --book-teal-soft: #567d77;
  --book-teal-line: #b5cfc9;
  --book-quote: #3f6f68;
  --book-author: #6b918b;
  --book-orig: #82a39e;
}

body[data-category="emotion"] {
  --header-bg: #15803d;
  --header-border: #166534;
  --day-tab-bg: rgba(255, 255, 255, 0.13);
  --day-tab-border: rgba(255, 255, 255, 0.25);
  --day-tab-hover: rgba(255, 255, 255, 0.22);
  --day-tab-text: #ecfdf5;
  --day-tab-active-bg: #ffffff;
  --day-tab-active-border: #ffffff;
  --day-tab-active-text: #14532d;
  --day-tab-active-shadow: rgba(5, 46, 22, 0.26);
  --util-btn-bg: rgba(255, 255, 255, 0.15);
  --util-btn-border: rgba(255, 255, 255, 0.28);
  --util-btn-hover: rgba(255, 255, 255, 0.24);
  --util-btn-active: rgba(255, 255, 255, 0.30);
  --toolbar-pill-bg: #15803d;
  --book-teal: #15803d;
  --book-teal-soft: #2e6b46;
  --book-teal-line: #bbf7d0;
  --book-quote: #166534;
  --book-author: #4a7c5d;
  --book-orig: #5e9472;
}

body[data-category="needs"] {
  --header-bg: #1d4ed8;
  --header-border: #1e40af;
  --day-tab-bg: rgba(255, 255, 255, 0.13);
  --day-tab-border: rgba(255, 255, 255, 0.25);
  --day-tab-hover: rgba(255, 255, 255, 0.22);
  --day-tab-text: #eff6ff;
  --day-tab-active-bg: #ffffff;
  --day-tab-active-border: #ffffff;
  --day-tab-active-text: #1e3a8a;
  --day-tab-active-shadow: rgba(23, 37, 84, 0.26);
  --util-btn-bg: rgba(255, 255, 255, 0.15);
  --util-btn-border: rgba(255, 255, 255, 0.28);
  --util-btn-hover: rgba(255, 255, 255, 0.24);
  --util-btn-active: rgba(255, 255, 255, 0.30);
  --toolbar-pill-bg: #1d4ed8;
  --book-teal: #1d4ed8;
  --book-teal-soft: #3b5fa8;
  --book-teal-line: #bfdbfe;
  --book-quote: #1e40af;
  --book-author: #5a7bb5;
  --book-orig: #6f8fc7;
}

body[data-category="judge"] {
  --header-bg: #cf4e0a;
  --header-border: #b44308;
  --day-tab-bg: rgba(255, 255, 255, 0.14);
  --day-tab-border: rgba(255, 255, 255, 0.27);
  --day-tab-hover: rgba(255, 255, 255, 0.23);
  --day-tab-text: #fff7ed;
  --day-tab-active-bg: #ffffff;
  --day-tab-active-border: #ffffff;
  --day-tab-active-text: #9a3412;
  --day-tab-active-shadow: rgba(124, 45, 18, 0.26);
  --util-btn-bg: rgba(255, 255, 255, 0.16);
  --util-btn-border: rgba(255, 255, 255, 0.30);
  --util-btn-hover: rgba(255, 255, 255, 0.25);
  --util-btn-active: rgba(255, 255, 255, 0.31);
  --toolbar-pill-bg: #cf4e0a;
  --book-teal: #cf4e0a;
  --book-teal-soft: #9a4a24;
  --book-teal-line: #fed7aa;
  --book-quote: #b44308;
  --book-author: #b06742;
  --book-orig: #c47a54;
}

* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }

html, body {
  margin: 0; padding: 0; height: 100%;
  font-family: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', sans-serif;
  background-color: var(--bg-canvas);
  color: var(--text-primary);
  overflow: hidden;
}

/* 중소형 태블릿 세로 화면 보정 (741px ~ 920px) */
@media (max-width: 920px) and (min-width: 741px) {
  :root { --sidebar-width: 60vw; }
  .page-toolbar { padding: 12px 20px 10px; }
  .book-page { --page-pad-x: 24px; padding: 0 var(--page-pad-x) 40px; }
  .book-title-wrap { padding: 16px var(--page-pad-x) 13px; }
  .book-word-kr { font-size: 27px; }
  .book-word-orig { font-size: 15px; }
}

/* 모바일 전용 반응형 (<= 740px): 좌측 드로어 사이드바(화면 60%) */
@media (max-width: 740px) {
  :root { --sidebar-width: 60vw; }
  .cat-tabs-strip { padding: 6px 12px 0 12px; gap: 5px; }
  .cat-tab {
    flex: 1 1 0;
    min-width: 0;
    padding: 8px 6px 7px;
    font-size: 13.5px;
    border-radius: 10px 10px 0 0;
  }
  .cat-tab.active {
    padding-top: 9px;
    padding-bottom: 9px;
  }
  .cat-tab.active::before,
  .cat-tab.active::after {
    width: 9px;
    height: 9px;
  }
  .cat-tab.active::before {
    left: -9px;
    background: radial-gradient(circle at 0 0, transparent 8.6px, var(--tab-bg) 9px);
  }
  .cat-tab.active::after {
    right: -9px;
    background: radial-gradient(circle at 100% 0, transparent 8.6px, var(--tab-bg) 9px);
  }

  .top-header { padding: 9px 10px; }
  .header-util-fixed.is-revealed { max-width: 62px; margin-right: 5px; padding-right: 5px; }
  .day-tab { flex: 0 0 auto; min-width: 58px; padding: 7px 9px; }
  .tab-util-btn { min-width: 46px; padding: 6px 8px; }

  .sidebar {
    position: fixed; top: 0; left: 0; bottom: 0;
    width: 60vw;
    margin-left: 0 !important;
    transform: translate3d(-100%, 0, 0);
    box-shadow: 8px 0 28px rgba(15, 23, 42, 0.22);
    z-index: 40;
  }
  .sidebar.open { transform: translate3d(0, 0, 0); }
  .sidebar-backdrop.open { display: block; opacity: 1; }
  .sidebar-close-btn { display: inline-flex; }

  .main-content { padding: 0 0 42px; }
  .page-toolbar { gap: 10px; padding: 11px 16px 10px; }
  .nav-prev-next { gap: 4px; flex-wrap: wrap; }
  .nav-btn { padding: 6px 9px; font-size: 12px; }
  .nav-order-btn { padding: 5px 7px; font-size: 11.5px; margin-right: 0; }
  .qa-modal-card { max-height: 90dvh; }
  .qa-modal-top { padding: 14px 14px 12px; }
  .qa-modal-body { padding: 12px 12px 18px; }
  .qa-card { padding: 13px 14px; }
  .qa-word-kr { font-size: 16.5px; }
  .book-page { --page-pad-x: 18px; padding: 0 var(--page-pad-x) 36px; }
  .nav-btn.fav-list-btn { padding: 6px 8px; }
  .book-title-wrap { padding: 14px var(--page-pad-x) 12px; margin-bottom: 20px; gap: 10px; }
  .book-word-kr { font-size: 25px; }
  .book-word-orig { font-size: 14px; }
  .title-fav-btn { width: 34px; height: 32px; border-radius: 8px; }
  .title-fav-btn svg { width: 17px; height: 17px; }
  .fav-modal-card { max-height: 88dvh; }
  .fav-modal-top { padding: 14px 14px 12px; }
  .fav-modal-body { padding: 12px 12px 18px; }
  .answer-input-wrap { padding-left: 8px; gap: 8px; }
  .answer-like-badge { width: 32px; height: 32px; }
}

@media (prefers-reduced-motion: reduce) {
  .book-page, .book-page-ghost, .sidebar, .sidebar-backdrop, .cat-tab, .day-tab {
    transition: none !important;
  }
}
