function isSettingsBtnRevealed() {
  return !!(headerUtilFixedEl && headerUtilFixedEl.classList.contains('is-revealed'));
}

function showSettingsBtn() {
  if (!headerUtilFixedEl) return;
  headerUtilFixedEl.classList.add('is-revealed');
  headerUtilFixedEl.setAttribute('aria-hidden', 'false');
  if (settingsBtnEl) settingsBtnEl.tabIndex = 0;
}

function hideSettingsBtn() {
  if (!headerUtilFixedEl) return;
  headerUtilFixedEl.classList.remove('is-revealed');
  headerUtilFixedEl.setAttribute('aria-hidden', 'true');
  if (settingsBtnEl) settingsBtnEl.tabIndex = -1;
}

function syncSidebarToggleButtonState() {
  // 스와이프로 사이드바 제어
}

function isSidebarOpen() {
  return isMobileViewport()
    ? sidebarEl.classList.contains('open')
    : !sidebarEl.classList.contains('collapsed');
}

function openSidebar() {
  sidebarEl.classList.remove('is-dragging');
  sidebarEl.style.transform = '';
  sidebarBackdropEl.classList.remove('is-dragging');
  sidebarBackdropEl.style.opacity = '';
  if (isMobileViewport()) {
    sidebarEl.classList.add('open');
    sidebarBackdropEl.classList.add('open');
    scrollActiveWordIntoView();
  } else {
    if (!sidebarEl.classList.contains('collapsed')) return;
    sidebarEl.classList.remove('collapsed');
    scrollActiveWordIntoView();
  }
  syncSidebarToggleButtonState();
}

function closeSidebar() {
  sidebarEl.classList.remove('is-dragging');
  sidebarEl.style.transform = '';
  sidebarBackdropEl.classList.remove('is-dragging');
  sidebarBackdropEl.style.opacity = '';
  if (isMobileViewport()) {
    closeMobileSidebar();
  } else {
    if (sidebarEl.classList.contains('collapsed')) return;
    sidebarEl.classList.add('collapsed');
    syncSidebarToggleButtonState();
  }
}

function closeMobileSidebar() {
  sidebarEl.classList.remove('is-dragging');
  sidebarEl.style.transform = '';
  sidebarBackdropEl.classList.remove('is-dragging');
  sidebarBackdropEl.style.opacity = '';
  sidebarEl.classList.remove('open');
  sidebarBackdropEl.classList.remove('open');
  syncSidebarToggleButtonState();
}

// 요일 영역(상단 헤더) 스와이프: 좌→우 스와이프 시 설정 버튼 표시, 우→좌 스와이프 시 숨김
function setupDayHeaderSettingsSwipe() {
  if (!topHeaderEl || !dayTabsEl) return;
  let tracking = false;
  let startX = 0;
  let startY = 0;
  let lastX = 0;
  let lastY = 0;
  let startTime = 0;
  let isMouse = false;
  let suppressClick = false;

  const reset = () => {
    tracking = false;
    isMouse = false;
  };

  const finishSwipe = () => {
    if (!tracking) return;
    const dx = lastX - startX;
    const dy = lastY - startY;
    const dt = Date.now() - startTime;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);

    if (absX >= 38 && absX > absY * 1.25 && dt <= 900) {
      if (dx > 0) {
        showSettingsBtn();
        if (isMouse) suppressClick = true;
      } else if (dx < 0 && isSettingsBtnRevealed()) {
        hideSettingsBtn();
        if (isMouse) suppressClick = true;
      }
    }
    reset();
  };

  topHeaderEl.addEventListener('touchstart', (e) => {
    if (!e.touches || e.touches.length !== 1 || isAnyModalOpen()) {
      reset();
      return;
    }
    const touch = e.touches[0];
    tracking = true;
    isMouse = false;
    startX = lastX = touch.clientX;
    startY = lastY = touch.clientY;
    startTime = Date.now();
  }, { passive: true });

  topHeaderEl.addEventListener('touchmove', (e) => {
    if (!tracking || isMouse || !e.touches || e.touches.length !== 1) return;
    const touch = e.touches[0];
    lastX = touch.clientX;
    lastY = touch.clientY;
  }, { passive: true });

  topHeaderEl.addEventListener('touchend', finishSwipe, { passive: true });
  topHeaderEl.addEventListener('touchcancel', reset, { passive: true });

  topHeaderEl.addEventListener('mousedown', (e) => {
    if (e.button !== 0 || isAnyModalOpen()) return;
    if (e.target && e.target.closest && e.target.closest('#settingsBtn')) return;
    tracking = true;
    isMouse = true;
    suppressClick = false;
    startX = lastX = e.clientX;
    startY = lastY = e.clientY;
    startTime = Date.now();
  });

  window.addEventListener('mousemove', (e) => {
    if (!tracking || !isMouse) return;
    lastX = e.clientX;
    lastY = e.clientY;
  });

  window.addEventListener('mouseup', () => {
    if (!tracking || !isMouse) return;
    finishSwipe();
  });

  topHeaderEl.addEventListener('click', (e) => {
    if (suppressClick) {
      e.preventDefault();
      e.stopPropagation();
      suppressClick = false;
    }
  }, true);

  document.addEventListener('pointerdown', (e) => {
    if (!isSettingsBtnRevealed()) return;
    if (e.target && e.target.closest && e.target.closest('#topHeader')) return;
    hideSettingsBtn();
  }, { passive: true });
}

// 화면 영역별 실시간 손가락 추적 스와이프 제스처:
// - 중앙·상단 (상위 65%): 좌→우 스와이프로 사이드바 열기 / 우→좌로 닫기 (실시간 드로어 추적)
// - 하단 (하위 35%): 좌→우 = 왼쪽 탭, 우→좌 = 오른쪽 탭 (실시간 페이지 추적 + 부드러운 슬라이딩 전환)
function setupWorkspaceSwipeGesture() {
  if (!workspaceEl) return;
  const BOTTOM_ZONE_START_RATIO = 0.65;
  let tracking = false;
  let startX = 0;
  let startY = 0;
  let lastX = 0;
  let lastY = 0;
  let startTime = 0;
  let lockedAxis = null; // 'x' | 'y' | null
  let startedInSidebar = false;
  let startedInBottomZone = false;
  let dragMode = null; // 'sidebar-open' | 'sidebar-close' | 'category' | null

  const getSidebarDragWidth = () => sidebarEl.offsetWidth || Math.round(window.innerWidth * 0.6);

  const cleanupDragVisuals = () => {
    if (dragMode === 'sidebar-open' || dragMode === 'sidebar-close') {
      sidebarEl.classList.remove('is-dragging');
      sidebarEl.style.transform = '';
      sidebarBackdropEl.classList.remove('is-dragging');
      sidebarBackdropEl.style.opacity = '';
      if (!sidebarEl.classList.contains('open')) {
        sidebarBackdropEl.style.display = '';
      }
    } else if (dragMode === 'category') {
      workspaceEl.classList.remove('is-cat-dragging');
      bookPageEl.style.transition = '';
      bookPageEl.style.transform = 'translate3d(0, 0, 0)';
      bookPageEl.style.opacity = '1';
    }
  };

  const reset = () => {
    cleanupDragVisuals();
    tracking = false;
    lockedAxis = null;
    startedInSidebar = false;
    startedInBottomZone = false;
    dragMode = null;
  };

  const switchCategoryByOffset = (delta, initialOffsetPx = 0) => {
    const curIdx = CATEGORY_ORDER.indexOf(currentCatKey);
    if (curIdx === -1) return false;
    const nextIdx = curIdx + delta;
    if (nextIdx < 0) {
      showToast(`첫 번째 탭(${catCfg(CATEGORY_ORDER[0]).label})입니다.`);
      return false;
    }
    if (nextIdx >= CATEGORY_ORDER.length) {
      showToast(`마지막 탭(${catCfg(CATEGORY_ORDER[CATEGORY_ORDER.length - 1]).label})입니다.`);
      return false;
    }
    switchCategory(CATEGORY_ORDER[nextIdx], initialOffsetPx);
    return true;
  };

  workspaceEl.addEventListener('touchstart', (e) => {
    if (!e.touches || e.touches.length !== 1 || isAnyModalOpen()) {
      reset();
      return;
    }
    const target = e.target;
    if (target && target.closest && target.closest('input, textarea, select, [contenteditable="true"]')) {
      reset();
      return;
    }
    const touch = e.touches[0];
    const rect = workspaceEl.getBoundingClientRect();
    const relY = rect.height > 0 ? (touch.clientY - rect.top) / rect.height : 0;

    tracking = true;
    startX = lastX = touch.clientX;
    startY = lastY = touch.clientY;
    startTime = Date.now();
    lockedAxis = null;
    dragMode = null;
    startedInSidebar = !!(target && target.closest && target.closest('#sidebar'));
    startedInBottomZone = relY >= BOTTOM_ZONE_START_RATIO;
  }, { passive: true });

  workspaceEl.addEventListener('touchmove', (e) => {
    if (!tracking || !e.touches || e.touches.length !== 1) {
      reset();
      return;
    }
    const touch = e.touches[0];
    lastX = touch.clientX;
    lastY = touch.clientY;
    const dx = lastX - startX;
    const dy = lastY - startY;

    if (!lockedAxis && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
      if (Math.abs(dx) > Math.abs(dy) * 1.35) {
        lockedAxis = 'x';
        if ((isMobileViewport() && isSidebarOpen()) || startedInSidebar) {
          if (isMobileViewport() && isSidebarOpen()) {
            dragMode = 'sidebar-close';
            sidebarEl.classList.add('is-dragging');
            sidebarBackdropEl.classList.add('is-dragging');
          }
        } else if (startedInBottomZone) {
          dragMode = 'category';
          clearPageSlideAnimation();
          workspaceEl.classList.add('is-cat-dragging');
          bookPageEl.style.transition = 'none';
        } else if (isMobileViewport() && !isSidebarOpen() && dx > 0) {
          dragMode = 'sidebar-open';
          sidebarEl.classList.add('is-dragging');
          sidebarBackdropEl.style.display = 'block';
          sidebarBackdropEl.classList.add('is-dragging');
        }
      } else {
        lockedAxis = 'y';
        tracking = false;
        return;
      }
    }

    if (lockedAxis !== 'x') return;

    if (dragMode === 'sidebar-open') {
      const sidebarW = getSidebarDragWidth();
      const clampedDx = Math.max(0, Math.min(sidebarW, dx));
      const progress = clampedDx / sidebarW;
      sidebarEl.style.transform = `translate3d(${clampedDx - sidebarW}px, 0, 0)`;
      sidebarBackdropEl.style.opacity = String(progress.toFixed(3));
    } else if (dragMode === 'sidebar-close') {
      const sidebarW = getSidebarDragWidth();
      const clampedDx = Math.min(0, Math.max(-sidebarW, dx));
      const progress = 1 + clampedDx / sidebarW;
      sidebarEl.style.transform = `translate3d(${clampedDx}px, 0, 0)`;
      sidebarBackdropEl.style.opacity = String(Math.max(0, progress).toFixed(3));
    } else if (dragMode === 'category') {
      const curIdx = CATEGORY_ORDER.indexOf(currentCatKey);
      const atStart = curIdx <= 0 && dx > 0;
      const atEnd = curIdx >= CATEGORY_ORDER.length - 1 && dx < 0;
      const resistedDx = (atStart || atEnd) ? dx * 0.28 : dx * 0.65;
      const fade = Math.max(0.55, 1 - Math.abs(resistedDx) / 560);
      bookPageEl.style.transform = `translate3d(${resistedDx}px, 0, 0)`;
      bookPageEl.style.opacity = String(fade.toFixed(3));
    }
  }, { passive: true });

  workspaceEl.addEventListener('touchend', () => {
    if (!tracking || lockedAxis !== 'x') {
      reset();
      return;
    }
    const dx = lastX - startX;
    const dy = lastY - startY;
    const dt = Math.max(1, Date.now() - startTime);
    const velocity = Math.abs(dx) / dt;
    const isQuickFlick = velocity > 0.45 && Math.abs(dx) >= 34;
    const isValidSwipe = (Math.abs(dx) >= 52 || isQuickFlick)
      && Math.abs(dx) > Math.abs(dy) * 1.35;

    const currentDragMode = dragMode;

    if (currentDragMode === 'sidebar-open') {
      const sidebarW = getSidebarDragWidth();
      cleanupDragVisuals();
      if (dx > sidebarW * 0.32 || isQuickFlick) {
        openSidebar();
      } else {
        closeMobileSidebar();
      }
      tracking = false;
      lockedAxis = null;
      dragMode = null;
      return;
    }

    if (currentDragMode === 'sidebar-close') {
      const sidebarW = getSidebarDragWidth();
      cleanupDragVisuals();
      if (dx < -sidebarW * 0.28 || (dx < 0 && isQuickFlick)) {
        closeMobileSidebar();
      } else {
        openSidebar();
      }
      tracking = false;
      lockedAxis = null;
      dragMode = null;
      return;
    }

    if (currentDragMode === 'category') {
      const curIdx = CATEGORY_ORDER.indexOf(currentCatKey);
      const atStart = curIdx <= 0 && dx > 0;
      const atEnd = curIdx >= CATEGORY_ORDER.length - 1 && dx < 0;
      const currentOffset = (atStart || atEnd) ? dx * 0.28 : dx * 0.65;
      workspaceEl.classList.remove('is-cat-dragging');

      if (isValidSwipe) {
        const moved = dx > 0
          ? switchCategoryByOffset(-1, currentOffset)
          : switchCategoryByOffset(1, currentOffset);
        if (!moved) {
          bookPageEl.style.transition = `transform 260ms ${SLIDE_EASING}, opacity 220ms ease`;
          bookPageEl.style.transform = 'translate3d(0, 0, 0)';
          bookPageEl.style.opacity = '1';
          setTimeout(() => {
            bookPageEl.style.transition = '';
          }, 270);
        }
      } else {
        bookPageEl.style.transition = `transform 260ms ${SLIDE_EASING}, opacity 220ms ease`;
        bookPageEl.style.transform = 'translate3d(0, 0, 0)';
        bookPageEl.style.opacity = '1';
        setTimeout(() => {
          bookPageEl.style.transition = '';
        }, 270);
      }

      tracking = false;
      lockedAxis = null;
      dragMode = null;
      return;
    }

    if (isValidSwipe) {
      if ((isMobileViewport() && isSidebarOpen()) || startedInSidebar) {
        if (dx < 0 && isSidebarOpen()) {
          closeSidebar();
        }
      } else if (startedInBottomZone) {
        if (dx > 0) {
          switchCategoryByOffset(-1);
        } else {
          switchCategoryByOffset(1);
        }
      } else {
        if (dx > 0 && !isSidebarOpen()) {
          openSidebar();
        } else if (dx < 0 && isSidebarOpen() && Math.abs(dx) >= 75) {
          closeSidebar();
        }
      }
    }
    reset();
  }, { passive: true });

  workspaceEl.addEventListener('touchcancel', reset, { passive: true });
}
