.hdr-btn {
  border: none; border-radius: 9px; padding: 9px 14px;
  font-size: 13.5px; font-weight: 600; font-family: inherit;
  color: #ffffff; cursor: pointer; transition: filter 0.14s ease;
}
.hdr-btn:hover { filter: brightness(1.08); }
.hdr-btn.btn-green { background: var(--accent-green); }
.hdr-btn.btn-indigo { background: var(--accent-indigo); }
.hdr-btn.btn-teal { background: var(--book-teal); }

.word-item {
  width: 100%; text-align: left; display: flex; align-items: center; gap: 10px;
  padding: 9px 10px; margin-bottom: 4px; border-radius: var(--radius-md);
  border: 1px solid transparent; background: transparent;
  cursor: pointer; font-family: inherit; transition: all 0.16s ease;
}
.word-item:hover { background: #ffffff; border-color: #e2e8f0; }
.word-item.is-read {
  background: #f0fdf4; border-color: #bbf7d0;
}
.word-item.is-read:hover {
  background: #dcfce7; border-color: #86efac;
}
.word-item.active {
  background: #fef2f2; border-color: #fecaca;
  box-shadow: 0 1px 4px rgba(220, 38, 38, 0.08);
}
.word-item.active.is-read {
  background: #dcfce7; border-color: #4ade80;
  box-shadow: 0 1px 5px rgba(22, 163, 74, 0.16);
}
.word-item.active.is-read .word-item-title { color: #166534; font-weight: 700; }

.item-num {
  flex-shrink: 0; width: 30px; height: 26px; border-radius: 7px;
  border: 1px solid transparent; padding: 0;
  background: #e2e8f0; color: var(--text-secondary);
  font-size: 11.5px; font-weight: 700; font-family: inherit;
  display: inline-flex; align-items: center; justify-content: center;
  cursor: pointer; transition: all 0.14s ease;
}
.item-num:hover {
  filter: brightness(0.95);
  transform: scale(1.06);
}
.word-item.active .item-num { background: var(--accent-red); color: #ffffff; }
.word-item.is-read .item-num,
.word-item.active.is-read .item-num {
  background: var(--accent-green); color: #ffffff;
  border-color: #15803d;
  box-shadow: 0 1px 4px rgba(22, 163, 74, 0.28);
}

.word-item-text { flex: 1; min-width: 0; }
.word-item-title {
  font-size: 14px; font-weight: 600; color: var(--text-primary);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.word-item.active .word-item-title { color: #991b1b; font-weight: 700; }
.word-item-sub {
  font-size: 11.5px; color: var(--text-muted); margin-top: 1px;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}

.status-dots { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
.ready-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: var(--book-teal);
}
.answer-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: var(--accent-amber);
}
.fav-dot-icon {
  display: inline-flex; align-items: center; justify-content: center;
  color: #e11d48; line-height: 1;
}

/* 어휘·원어 + 우측 즐겨찾기(하트) 상단 고정 + 좌측에서 우측까지 꽉 채우는 얇은 하단 줄 */
.book-title-wrap {
  position: -webkit-sticky;
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  margin: 0 calc(var(--page-pad-x) * -1) 24px;
  padding: 16px var(--page-pad-x) 14px;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  border-bottom: 1px solid var(--book-teal-line);
  transition: box-shadow 0.2s ease, border-color 0.24s var(--slide-ease);
}
.book-title-wrap.is-stuck {
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);
}
.book-title-main {
  display: flex; align-items: baseline; flex-wrap: wrap; gap: 10px;
  flex: 1; min-width: 0;
}
.book-word-kr {
  display: inline-block; margin: 0; font-size: 30px; font-weight: 800;
  color: var(--book-teal); letter-spacing: -0.025em; line-height: 1.25;
  transition: color 0.24s var(--slide-ease);
}
.book-word-orig { font-size: 16px; font-weight: 500; color: var(--book-orig); }
.title-fav-btn {
  flex-shrink: 0;
  width: 38px; height: 36px;
  border-radius: 9px;
  border: 1px solid #e2e8f0;
  padding: 0;
  background: #f8fafc;
  color: #94a3b8;
  display: inline-flex; align-items: center; justify-content: center;
  cursor: pointer;
  transition: all 0.16s ease;
}
.title-fav-btn:hover {
  background: #fff1f2;
  border-color: #fecdd3;
  color: #f43f5e;
  transform: scale(1.05);
}
.title-fav-btn.is-fav {
  background: #fff1f2;
  border-color: #fda4af;
  color: #e11d48;
  box-shadow: 0 2px 6px rgba(225, 29, 72, 0.18);
}
.title-fav-btn.is-fav svg {
  animation: heartPop 0.24s cubic-bezier(0.34, 1.56, 0.64, 1);
}
@keyframes heartPop {
  0% { transform: scale(0.65); }
  70% { transform: scale(1.18); }
  100% { transform: scale(1); }
}

.book-origin {
  margin: 0; font-size: 14.8px; line-height: 1.85;
  color: var(--book-teal-soft); word-break: keep-all;
}

.book-quote-block { margin: 34px 0 32px; padding: 4px 0; }
.book-quote-text {
  margin: 0; font-size: 16px; font-weight: 500; line-height: 1.75;
  color: var(--book-quote); word-break: keep-all;
}
.book-quote-author { margin: 7px 0 0; font-size: 13.5px; font-weight: 500; color: var(--book-author); }

.book-essay {
  color: var(--text-body); font-size: 16px; line-height: 1.98;
  letter-spacing: -0.01em;
  word-break: break-all;
  text-align: justify;
}
.book-essay p { margin: 0 0 18px; text-indent: 0.85em; }
.book-essay p:last-child { margin-bottom: 0; }

/* 오늘의 질문 + 각 질문별 자동 확장 답변 입력창 */
.book-questions { margin-top: 40px; }
.book-q-header { display: flex; align-items: center; gap: 12px; margin-bottom: 18px; }
.book-q-title { margin: 0; font-size: 15.5px; font-weight: 700; color: var(--book-teal); white-space: nowrap; }
.book-q-line { flex: 1; height: 1px; background: var(--book-teal-line); }
.answer-save-status {
  font-size: 11.5px; font-weight: 500; color: var(--text-muted); white-space: nowrap;
}

.book-q-list {
  list-style: none; margin: 0; padding: 0;
  display: flex; flex-direction: column; gap: 20px;
}
.book-q-block {
  display: flex; flex-direction: column; gap: 8px;
}
.book-q-item {
  position: relative; margin: 0; padding-left: 16px; font-size: 15px;
  line-height: 1.75; color: #334155; font-weight: 500; word-break: keep-all;
}
.book-q-item::before {
  content: "·"; position: absolute; left: 2px; top: 0;
  font-weight: 800; color: var(--book-teal);
}

.answer-input-wrap {
  padding-left: 14px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.answer-input-wrap.no-indent {
  padding-left: 0;
}
.answer-textarea {
  display: block;
  flex: 1 1 auto;
  min-width: 0;
  width: 100%;
  min-height: 46px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #d7e2df;
  background: #f8fafc;
  color: #15803d;
  font-weight: 500;
  font-size: 16px;
  font-family: inherit;
  line-height: 1.65;
  resize: none;
  overflow: hidden;
  scrollbar-width: none;
  -ms-overflow-style: none;
  white-space: pre-wrap;
  word-wrap: break-word;
  overflow-wrap: anywhere;
  word-break: break-word;
  outline: none;
  transition: border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;
}
.answer-textarea.has-value {
  background: #f0fdf4;
  border-color: #bbf7d0;
}
.answer-textarea::-webkit-scrollbar { display: none; }
.answer-textarea::placeholder { color: #94a3b8; font-weight: 400; }
.answer-textarea:focus {
  background: #ffffff;
  border-color: var(--accent-green);
  box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.14);
}

/* 답변 작성 시 우측 좋아요 아이콘 */
.answer-like-badge {
  display: none;
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--accent-blue);
  color: #ffffff;
  align-items: center;
  justify-content: center;
  box-shadow: 0 3px 10px rgba(37, 99, 235, 0.28);
  user-select: none;
}
.answer-like-badge.show {
  display: inline-flex;
  animation: likePop 0.26s cubic-bezier(0.34, 1.56, 0.64, 1);
}
@keyframes likePop {
  0% { transform: scale(0.55); opacity: 0; }
  70% { transform: scale(1.14); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
}

.answer-box-footer {
  display: flex; align-items: center; justify-content: flex-end;
  gap: 8px; margin-top: 16px;
}
.answer-clear-btn {
  padding: 7px 12px; border-radius: 8px;
  border: 1px solid var(--border-light); background: #ffffff;
  color: var(--text-secondary); font-size: 12.5px; font-weight: 600;
  font-family: inherit; cursor: pointer;
}
.answer-clear-btn:hover { background: #f1f5f9; }
.answer-save-btn {
  padding: 7px 14px; border-radius: 8px;
  border: none; background: var(--book-teal);
  color: #ffffff; font-size: 12.5px; font-weight: 600;
  font-family: inherit; cursor: pointer;
}
.answer-save-btn:hover { filter: brightness(1.06); }

/* 질문 3개 모두 답변 시 하단 명언·좋은 말 점선 라운드 상자 */
.encouragement-box {
  margin-top: 22px;
  padding: 18px 20px;
  border: 1.5px dashed #16a34a;
  border-radius: 14px;
  background: #f0fdf4;
  text-align: center;
  animation: encourageFadeIn 0.26s var(--slide-ease);
}

.encouragement-text {
  margin: 0;
  color: #15803d;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.65;
  text-align: center;
  word-break: keep-all;
}

@keyframes encourageFadeIn {
  0% {
    opacity: 0;
    transform: translateY(6px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 데이터 없음 상태 */
.pending-box {
  margin-top: 16px; padding: 28px 20px; border-radius: var(--radius-md);
  border: 1px dashed #cbd5e1; background: #f8fafc; text-align: center;
  color: var(--text-muted); font-size: 14.5px; line-height: 1.8; word-break: keep-all;
}
.pending-actions { margin-top: 16px; display: flex; justify-content: center; gap: 8px; flex-wrap: wrap; }

/* 편집 폼 */
.edit-form { display: flex; flex-direction: column; gap: 14px; margin-top: 6px; }
.edit-field { display: flex; flex-direction: column; gap: 6px; }
.edit-label { font-size: 12.5px; font-weight: 700; color: var(--book-teal); }
.edit-input, .edit-textarea {
  width: 100%; padding: 10px 12px; border-radius: 9px;
  border: 1px solid #cbd5e1; background: #ffffff; color: var(--text-primary);
  font-size: 16px; font-family: inherit; line-height: 1.65; outline: none;
}
.edit-input:focus, .edit-textarea:focus { border-color: var(--book-teal); }
.edit-textarea { min-height: 110px; resize: vertical; }
.edit-textarea.essay-area { min-height: 220px; }
.edit-footer { display: flex; justify-content: flex-end; gap: 8px; margin-top: 6px; }

/* 설정 모달 */
.modal-backdrop {
  display: none; position: fixed; inset: 0;
  background: rgba(15, 23, 42, 0.52);
  z-index: 50; align-items: center; justify-content: center; padding: 16px;
}
.modal-backdrop.open { display: flex; }

.modal-card {
  width: 100%; max-width: 390px; background: #ffffff;
  border-radius: 16px; padding: 20px;
  box-shadow: 0 20px 44px rgba(15, 23, 42, 0.25);
  border: 1px solid var(--border-light);
}
.modal-header {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 14px;
}
.modal-title { margin: 0; font-size: 16px; font-weight: 800; color: var(--text-primary); }
.modal-close {
  border: none; background: #f1f5f9; color: var(--text-secondary);
  width: 30px; height: 30px; border-radius: 8px;
  font-size: 18px; line-height: 1; cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center;
}
.modal-close:hover { background: #e2e8f0; color: var(--text-primary); }

.modal-status-group {
  display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px;
}
.modal-status {
  display: flex; align-items: center; justify-content: space-between;
  padding: 9px 12px; border-radius: 10px;
  background: #f8fafc; border: 1px solid var(--border-light);
  font-size: 13px; color: var(--text-secondary);
}
.modal-status strong { color: var(--text-primary); font-weight: 700; }

.modal-actions { display: flex; flex-direction: column; gap: 9px; }
.modal-action-btn {
  width: 100%; display: flex; flex-direction: column; align-items: flex-start; gap: 2px;
  padding: 12px 14px; border-radius: 11px; border: none;
  color: #ffffff; font-family: inherit; cursor: pointer; text-align: left;
  transition: filter 0.14s ease;
}
.modal-action-btn:hover { filter: brightness(1.07); }
.modal-action-btn.btn-backup { background: var(--accent-indigo); }
.modal-action-btn.btn-backup-all { background: #334155; }
.modal-action-btn.btn-import { background: var(--accent-green); }
.modal-action-title { font-size: 14px; font-weight: 700; }
.modal-action-desc { font-size: 11.5px; opacity: 0.9; font-weight: 400; }

/* 어휘 · 질문 · 답변 목록 모달 */
.qa-modal-card {
  width: 100%;
  max-width: 740px;
  max-height: 86dvh;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 22px 48px rgba(15, 23, 42, 0.28);
  border: 1px solid var(--border-light);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.qa-modal-top {
  padding: 18px 20px 14px;
  border-bottom: 1px solid var(--border-light);
  background: #ffffff;
  flex-shrink: 0;
}
.qa-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}
.qa-modal-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.qa-modal-count {
  font-size: 11.5px;
  font-weight: 700;
  padding: 2px 9px;
  border-radius: 999px;
  background: #f0fdf4;
  color: #15803d;
  border: 1px solid #bbf7d0;
  white-space: nowrap;
}
.qa-modal-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.qa-filter-tabs {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.qa-filter-btn {
  padding: 6px 11px;
  border-radius: 999px;
  border: 1px solid var(--border-light);
  background: #f8fafc;
  color: var(--text-secondary);
  font-size: 12.5px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.14s ease;
}
.qa-filter-btn:hover { background: #f1f5f9; border-color: #cbd5e1; }
.qa-filter-btn.active {
  background: #15803d;
  border-color: #15803d;
  color: #ffffff;
}
.qa-search-wrap {
  position: relative;
  flex: 1 1 180px;
  min-width: 160px;
}
.qa-search-input {
  width: 100%;
  padding: 7px 28px 7px 12px;
  border-radius: 9px;
  border: 1px solid var(--border-light);
  background: #f8fafc;
  color: var(--text-primary);
  font-size: 16px;
  font-family: inherit;
  outline: none;
}
.qa-search-input:focus { border-color: var(--accent-green); background: #ffffff; }
.qa-search-clear {
  position: absolute;
  right: 6px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-size: 16px;
  cursor: pointer;
  display: none;
  padding: 4px;
}
.qa-modal-body {
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px 22px;
  background: #f8fafc;
  -webkit-overflow-scrolling: touch;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.qa-card {
  background: #ffffff;
  border: 1px solid var(--border-light);
  border-radius: 13px;
  padding: 16px 18px;
  box-shadow: var(--shadow-sm);
}
.qa-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 10px;
  margin-bottom: 11px;
  border-bottom: 1px solid #edf2f7;
}
.qa-card-title-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.qa-card-meta-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.qa-day-badge {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--toolbar-pill-bg);
  color: #ffffff;
}
.qa-day-badge.is-read {
  background: var(--accent-green);
}
.qa-updated-at {
  font-size: 11.5px;
  color: var(--text-muted);
  font-weight: 500;
}
.qa-word-row {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px;
}
.qa-word-kr {
  font-size: 18px;
  font-weight: 800;
  color: var(--book-teal);
  letter-spacing: -0.02em;
}
.qa-word-orig {
  font-size: 13px;
  font-weight: 500;
  color: var(--book-orig);
}
.qa-jump-btn {
  flex-shrink: 0;
  padding: 5px 10px;
  border-radius: 8px;
  border: 1px solid var(--book-teal-line);
  background: #f8fafc;
  color: var(--book-teal);
  font-size: 12px;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
}
.qa-jump-btn:hover { background: #f1f5f9; border-color: var(--book-teal); }

.qa-origin-box {
  margin: 0 0 13px;
  padding: 10px 12px;
  border-radius: 9px;
  background: #f8fafc;
  border-left: 3px solid var(--book-teal-line);
  font-size: 13.5px;
  line-height: 1.72;
  color: var(--book-teal-soft);
  word-break: break-all;
}
.qa-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.qa-pair {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.qa-question {
  position: relative;
  margin: 0;
  padding-left: 13px;
  font-size: 13.8px;
  font-weight: 600;
  line-height: 1.62;
  color: #334155;
  word-break: keep-all;
}
.qa-question::before {
  content: "Q.";
  position: absolute;
  left: 0;
  top: 0;
  font-size: 12px;
  font-weight: 800;
  color: var(--book-teal);
}
.qa-answer {
  margin: 0 0 0 12px;
  padding: 9px 12px;
  border-radius: 9px;
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  color: #15803d;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.68;
  white-space: pre-wrap;
  word-break: break-word;
}
.qa-answer.is-empty {
  background: #f8fafc;
  border-color: #e2e8f0;
  color: #94a3b8;
  font-size: 12.8px;
  font-weight: 400;
  padding: 6px 10px;
}
.qa-empty-state {
  padding: 40px 20px;
  text-align: center;
  color: var(--text-muted);
  font-size: 14px;
  line-height: 1.8;
  background: #ffffff;
  border-radius: 12px;
  border: 1px dashed #cbd5e1;
}

/* 즐겨찾기 모달 */
.fav-modal-card {
  width: 100%;
  max-width: 560px;
  max-height: 84dvh;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 22px 48px rgba(15, 23, 42, 0.28);
  border: 1px solid var(--border-light);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.fav-modal-top {
  padding: 18px 20px 14px;
  border-bottom: 1px solid var(--border-light);
  background: #ffffff;
  flex-shrink: 0;
}
.fav-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 11px;
}
.fav-modal-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}
.fav-modal-title-icon {
  display: inline-flex;
  align-items: center;
  color: #e11d48;
}
.fav-modal-count {
  font-size: 11.5px;
  font-weight: 700;
  padding: 2px 9px;
  border-radius: 999px;
  background: #fff1f2;
  color: #e11d48;
  border: 1px solid #fecdd3;
  white-space: nowrap;
}
.fav-modal-body {
  flex: 1;
  overflow-y: auto;
  padding: 14px 18px 20px;
  background: #f8fafc;
  -webkit-overflow-scrolling: touch;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.fav-item-card {
  width: 100%;
  text-align: left;
  background: #ffffff;
  border: 1px solid var(--border-light);
  border-radius: 12px;
  padding: 13px 15px;
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  transition: border-color 0.14s ease, box-shadow 0.14s ease, background-color 0.14s ease;
}
.fav-item-card:hover {
  border-color: #fda4af;
  background: #fffcfd;
  box-shadow: 0 3px 10px rgba(225, 29, 72, 0.08);
}
.fav-item-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.fav-item-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.fav-item-word-row {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 7px;
}
.fav-item-word {
  font-size: 16.5px;
  font-weight: 800;
  color: var(--book-teal);
  letter-spacing: -0.02em;
}
.fav-item-orig {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--book-orig);
}
.fav-item-origin {
  margin: 2px 0 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--text-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-all;
}
.fav-remove-btn {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid #fecdd3;
  background: #fff1f2;
  color: #e11d48;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.14s ease;
}
.fav-remove-btn:hover {
  background: #ffe4e6;
  border-color: #fb7185;
  transform: scale(1.06);
}

/* 토스트 */
.toast {
  position: fixed; bottom: 22px; left: 50%; transform: translateX(-50%) translateY(20px);
  background: #0f172a; color: #ffffff; padding: 10px 18px; border-radius: 999px;
  font-size: 13.5px; font-weight: 600; opacity: 0; pointer-events: none;
  transition: all 0.24s var(--slide-ease); z-index: 60; box-shadow: 0 8px 20px rgba(15, 23, 42, 0.28);
}
.toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

