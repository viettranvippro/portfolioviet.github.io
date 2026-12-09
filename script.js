/* ==========================================================================
   Portfolio Kỹ Thuật Số — Trần Hoàng Việt (VNU-USSH | VNU_QHX16)
   Navigation, Roadmap Accordion, Ripple UX, Synchronized Interactive Radar
   & Bars Chart, Scroll Reveal, and 60 FPS Web Worker PDF.js Reader
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Page Navigation & Scroll Reveal
     ------------------------------------------------------------------------ */
  const navBtns = document.querySelectorAll('[data-view-target]');
  const pageViews = document.querySelectorAll('.page-view');
  const mainNav = document.getElementById('main-nav');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const viewAllBtn = document.getElementById('btn-toggle-all');
  const printBtn = document.getElementById('btn-export-pdf');
  const projectPills = document.querySelectorAll('.proj-pill');

  let isShowingAll = false;

  // Scroll reveal observer
  const revealItems = document.querySelectorAll('.reveal-item');
  let revealObserver = null;

  function revealVisibleNow() {
    const vh = window.innerHeight || 900;
    revealItems.forEach((el) => {
      if (el.classList.contains('is-revealed')) return;
      const section = el.closest('.page-view');
      if (section && !section.classList.contains('is-visible') && !document.body.classList.contains('show-all-views')) {
        return;
      }
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96 && rect.bottom > 0) {
        el.classList.add('is-revealed');
      }
    });
  }

  function initScrollReveal() {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    revealObserver = new IntersectionObserver((entries) => {
      let staggerIdx = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target;
        const delay = Math.min(staggerIdx * 55, 220);
        staggerIdx++;
        if (delay > 0) {
          setTimeout(() => target.classList.add('is-revealed'), delay);
        } else {
          target.classList.add('is-revealed');
        }
        revealObserver.unobserve(target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    revealItems.forEach((el) => revealObserver.observe(el));
    requestAnimationFrame(revealVisibleNow);
  }

  function updateActivePill(targetId) {
    projectPills.forEach((pill) => {
      pill.classList.toggle('is-active', pill.dataset.projectTarget === targetId);
    });
  }

  function setActiveView(viewId, scrollToId) {
    isShowingAll = false;
    document.body.classList.remove('show-all-views');
    if (viewAllBtn) {
      viewAllBtn.setAttribute('aria-pressed', 'false');
      viewAllBtn.textContent = 'Xem toàn bộ';
    }

    pageViews.forEach((section) => {
      section.classList.toggle('is-visible', section.id === 'view-' + viewId);
    });

    navBtns.forEach((btn) => {
      if (btn.classList.contains('nav-btn')) {
        btn.classList.toggle('is-active', btn.dataset.viewTarget === viewId);
      }
    });

    if (mainNav) mainNav.classList.remove('is-open');

    if (scrollToId) {
      updateActivePill(scrollToId);
      requestAnimationFrame(() => {
        const target = document.getElementById(scrollToId);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    requestAnimationFrame(() => {
      revealVisibleNow();
      checkCompetencyChartInView();
    });
  }

  navBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (btn.tagName === 'A') e.preventDefault();
      setActiveView(btn.dataset.viewTarget, btn.dataset.scrollTo || null);
    });
  });

  projectPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const targetId = pill.dataset.projectTarget;
      updateActivePill(targetId);
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  if (mobileToggle && mainNav) {
    mobileToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', String(open));
    });
  }

  if (viewAllBtn) {
    viewAllBtn.addEventListener('click', () => {
      isShowingAll = !isShowingAll;
      document.body.classList.toggle('show-all-views', isShowingAll);
      viewAllBtn.setAttribute('aria-pressed', String(isShowingAll));
      viewAllBtn.textContent = isShowingAll ? 'Chế độ từng trang' : 'Xem toàn bộ';
      if (!isShowingAll) {
        setActiveView('gioi-thieu');
      } else {
        requestAnimationFrame(() => {
          revealVisibleNow();
          checkCompetencyChartInView();
        });
      }
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  /* ------------------------------------------------------------------------
     2. Home Roadmap Accordion (Hover + Click Expandable, Summary-only)
     ------------------------------------------------------------------------ */
  const accordionContainer = document.getElementById('roadmap-accordion');
  if (accordionContainer) {
    const accItems = Array.from(accordionContainer.querySelectorAll('.roadmap-acc-item'));
    const canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let pinnedItem = null;
    let hoverTimer = null;

    function setAccOpen(targetItem, open) {
      targetItem.classList.toggle('is-open', open);
      const btn = targetItem.querySelector('.roadmap-acc-trigger');
      if (btn) btn.setAttribute('aria-expanded', String(open));
    }

    function openSingleAcc(targetItem) {
      accItems.forEach((item) => setAccOpen(item, item === targetItem));
    }

    accItems.forEach((item) => {
      const trigger = item.querySelector('.roadmap-acc-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', () => {
        if (hoverTimer) { clearTimeout(hoverTimer); hoverTimer = null; }
        const wasPinned = pinnedItem === item;
        if (wasPinned) {
          pinnedItem = null;
          setAccOpen(item, false);
        } else {
          pinnedItem = item;
          openSingleAcc(item);
        }
      });

      if (canHover) {
        item.addEventListener('mouseenter', () => {
          if (hoverTimer) clearTimeout(hoverTimer);
          hoverTimer = setTimeout(() => {
            openSingleAcc(item);
          }, 55);
        });
      }
    });

    if (canHover) {
      accordionContainer.addEventListener('mouseleave', () => {
        if (hoverTimer) { clearTimeout(hoverTimer); hoverTimer = null; }
        if (pinnedItem) {
          openSingleAcc(pinnedItem);
        } else {
          accItems.forEach((item) => setAccOpen(item, false));
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Ripple Effect for "Xem tài liệu" Buttons
     ------------------------------------------------------------------------ */
  function spawnRipple(btn, clientX, clientY) {
    if (!btn || prefersReducedMotion) return;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 0.85;
    const x = (typeof clientX === 'number' ? clientX - rect.left : rect.width / 2) - size / 2;
    const y = (typeof clientY === 'number' ? clientY - rect.top : rect.height / 2) - size / 2;

    const span = document.createElement('span');
    span.className = 'btn-ripple';
    span.style.width = `${size}px`;
    span.style.height = `${size}px`;
    span.style.left = `${x}px`;
    span.style.top = `${y}px`;
    btn.appendChild(span);
    setTimeout(() => span.remove(), 560);
  }

  document.querySelectorAll('.ripple-btn').forEach((btn) => {
    btn.addEventListener('pointerdown', (e) => {
      spawnRipple(btn, e.clientX, e.clientY);
    });
  });

  /* ------------------------------------------------------------------------
     4. Interactive Synchronized Competency Radar Chart + 6 Progress Bars
     ------------------------------------------------------------------------ */
  const competencyData = [
    { short: '1. Tổ chức dữ liệu', full: '1. Quản trị tệp & tổ chức tri thức số', before: 45, after: 92 },
    { short: '2. Tìm kiếm', full: '2. Tìm kiếm học thuật & thẩm định CRAAP', before: 40, after: 90 },
    { short: '3. Prompt AI', full: '3. Kỹ thuật Prompt Engineering & hiểu cơ chế LLM', before: 30, after: 93 },
    { short: '4. Hợp tác nhóm', full: '4. Điều phối dự án nhóm trực tuyến (Kanban/RACI)', before: 50, after: 88 },
    { short: '5. Sáng tạo số', full: '5. Sáng tạo nội dung đa phương tiện có AI hỗ trợ', before: 35, after: 90 },
    { short: '6. Đạo đức AI', full: '6. Liêm chính học thuật & Đạo đức AI có trách nhiệm', before: 42, after: 96 }
  ];

  const RADAR_CX = 200;
  const RADAR_CY = 170;
  const RADAR_R = 115;

  const chartCard = document.getElementById('competency-chart-card');
  const radarSvg = document.getElementById('competency-radar-svg');
  const polyBefore = document.getElementById('radar-poly-before');
  const polyAfter = document.getElementById('radar-poly-after');
  const dotsBefore = document.querySelectorAll('.radar-dot-before');
  const dotsAfter = document.querySelectorAll('.radar-dot-after');
  const radarHits = document.querySelectorAll('.radar-hit');
  const radarLabels = document.querySelectorAll('.radar-label');
  const radarAxes = document.querySelectorAll('.radar-axis');
  const activeRing = document.getElementById('radar-active-ring');
  const radarTooltip = document.getElementById('radar-tooltip');
  const ttTitle = document.getElementById('radar-tt-title');
  const ttBefore = document.getElementById('radar-tt-before');
  const ttAfter = document.getElementById('radar-tt-after');
  const ttDelta = document.getElementById('radar-tt-delta');
  const layerBeforeEl = document.getElementById('radar-layer-before');
  const layerAfterEl = document.getElementById('radar-layer-after');
  const toggleBtns = document.querySelectorAll('[data-radar-layer]');
  const barsContainer = document.getElementById('competency-bars');
  const barItems = document.querySelectorAll('.comp-bar-item');

  const layerState = { before: true, after: true };
  let chartHasAnimated = false;
  let chartAnimRaf = null;
  let pinnedPillar = null;
  let hoveredPillar = null;

  function polarPoint(idx, valuePct) {
    const angleRad = ((-90 + idx * 60) * Math.PI) / 180;
    const r = (RADAR_R * valuePct) / 100;
    return {
      x: RADAR_CX + r * Math.cos(angleRad),
      y: RADAR_CY + r * Math.sin(angleRad)
    };
  }

  function applyRadarValues(beforeArr, afterArr) {
    if (!polyBefore || !polyAfter) return;
    const ptsBefore = [];
    const ptsAfter = [];

    for (let i = 0; i < 6; i++) {
      const pb = polarPoint(i, beforeArr[i]);
      const pa = polarPoint(i, afterArr[i]);
      ptsBefore.push(`${pb.x.toFixed(1)},${pb.y.toFixed(1)}`);
      ptsAfter.push(`${pa.x.toFixed(1)},${pa.y.toFixed(1)}`);

      if (dotsBefore[i]) {
        dotsBefore[i].setAttribute('cx', pb.x.toFixed(1));
        dotsBefore[i].setAttribute('cy', pb.y.toFixed(1));
      }
      if (dotsAfter[i]) {
        dotsAfter[i].setAttribute('cx', pa.x.toFixed(1));
        dotsAfter[i].setAttribute('cy', pa.y.toFixed(1));
      }
    }

    polyBefore.setAttribute('points', ptsBefore.join(' '));
    polyAfter.setAttribute('points', ptsAfter.join(' '));
  }

  function setFinalBarsState() {
    barItems.forEach((item, i) => {
      const d = competencyData[i];
      const fillB = item.querySelector('.bar-fill-before');
      const fillA = item.querySelector('.bar-fill-after');
      if (fillB) fillB.style.width = `${d.before}%`;
      if (fillA) fillA.style.width = `${d.after}%`;
    });
  }

  function runCompetencyEntrance() {
    if (chartHasAnimated || !chartCard) return;
    chartHasAnimated = true;

    if (prefersReducedMotion) {
      applyRadarValues(
        competencyData.map((d) => d.before),
        competencyData.map((d) => d.after)
      );
      setFinalBarsState();
      return;
    }

    // Start bars at 0 -> before, then smoothly expand after from before -> after
    barItems.forEach((item, i) => {
      const d = competencyData[i];
      const fillB = item.querySelector('.bar-fill-before');
      const fillA = item.querySelector('.bar-fill-after');
      if (fillB) fillB.style.width = `${d.before}%`;
      if (fillA) fillA.style.width = `${d.before}%`;
    });

    setTimeout(() => {
      barItems.forEach((item, i) => {
        const d = competencyData[i];
        const fillA = item.querySelector('.bar-fill-after');
        if (fillA) fillA.style.width = `${d.after}%`;
      });
    }, 180);

    // Smooth SVG polygon bloom animation (cubic ease-out)
    const duration = 920;
    const tStart = performance.now();

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function step(now) {
      const elapsed = now - tStart;
      const pBefore = easeOutCubic(Math.min(1, elapsed / 520));
      const pAfter = easeOutCubic(Math.min(1, Math.max(0, (elapsed - 130) / (duration - 130))));

      const curBefore = competencyData.map((d) => d.before * pBefore);
      const curAfter = competencyData.map((d, i) => curBefore[i] + (d.after - d.before) * pAfter);
      applyRadarValues(curBefore, curAfter);

      if (elapsed < duration) {
        chartAnimRaf = requestAnimationFrame(step);
      } else {
        applyRadarValues(
          competencyData.map((d) => d.before),
          competencyData.map((d) => d.after)
        );
        chartAnimRaf = null;
      }
    }

    if (chartAnimRaf) cancelAnimationFrame(chartAnimRaf);
    chartAnimRaf = requestAnimationFrame(step);
  }

  function checkCompetencyChartInView() {
    if (chartHasAnimated || !chartCard) return;
    const section = chartCard.closest('.page-view');
    if (section && !section.classList.contains('is-visible') && !document.body.classList.contains('show-all-views')) {
      return;
    }
    const rect = chartCard.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    if (rect.top < vh * 0.88 && rect.bottom > 40) {
      runCompetencyEntrance();
    }
  }

  function renderPillarHighlight() {
    const activeIdx = hoveredPillar !== null ? hoveredPillar : pinnedPillar;

    radarAxes.forEach((el, i) => el.classList.toggle('is-active', i === activeIdx));
    radarLabels.forEach((el, i) => el.classList.toggle('is-active', i === activeIdx));
    dotsAfter.forEach((el, i) => {
      el.classList.toggle('is-active', i === activeIdx);
      el.setAttribute('r', i === activeIdx ? '6.5' : '4.5');
    });
    dotsBefore.forEach((el, i) => {
      el.setAttribute('r', i === activeIdx ? '5.2' : '3.5');
    });
    barItems.forEach((el, i) => {
      el.classList.toggle('is-highlighted', i === activeIdx);
      el.classList.toggle('is-pinned', i === pinnedPillar);
    });

    if (activeIdx === null || !radarTooltip || !radarSvg) {
      if (activeRing) activeRing.setAttribute('opacity', '0');
      if (radarTooltip) {
        radarTooltip.classList.remove('is-visible');
        radarTooltip.setAttribute('aria-hidden', 'true');
      }
      return;
    }

    const d = competencyData[activeIdx];
    const delta = d.after - d.before;
    const targetVal = layerState.after ? d.after : (layerState.before ? d.before : d.after);
    const pt = polarPoint(activeIdx, targetVal);

    if (activeRing) {
      activeRing.setAttribute('cx', pt.x.toFixed(1));
      activeRing.setAttribute('cy', pt.y.toFixed(1));
      activeRing.setAttribute('opacity', (layerState.before || layerState.after) ? '1' : '0');
    }

    if (ttTitle) ttTitle.textContent = d.full;
    if (ttBefore) ttBefore.textContent = `${d.before}%`;
    if (ttAfter) ttAfter.textContent = `${d.after}%`;
    if (ttDelta) ttDelta.textContent = `+${delta}%`;

    // Position tooltip neatly in percentage coordinates relative to radar-svg-box
    const xPct = Math.max(24, Math.min(76, (pt.x / 400) * 100));
    const yPct = (pt.y / 340) * 100;
    radarTooltip.style.left = `${xPct}%`;
    radarTooltip.style.top = `${yPct}%`;
    radarTooltip.classList.toggle('is-below', pt.y < 125);
    radarTooltip.classList.add('is-visible');
    radarTooltip.setAttribute('aria-hidden', 'false');
  }

  function bindPillarElement(el, idx) {
    el.addEventListener('mouseenter', () => {
      hoveredPillar = idx;
      renderPillarHighlight();
    });
    el.addEventListener('mouseleave', () => {
      if (hoveredPillar === idx) hoveredPillar = null;
      renderPillarHighlight();
    });
    el.addEventListener('focus', () => {
      hoveredPillar = idx;
      renderPillarHighlight();
    });
    el.addEventListener('blur', () => {
      if (hoveredPillar === idx) hoveredPillar = null;
      renderPillarHighlight();
    });
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      pinnedPillar = pinnedPillar === idx ? null : idx;
      renderPillarHighlight();
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        pinnedPillar = pinnedPillar === idx ? null : idx;
        renderPillarHighlight();
      }
    });
  }

  if (chartCard) {
    // Initialize hit targets, labels, and bars with synchronized events
    radarHits.forEach((el) => bindPillarElement(el, Number(el.dataset.pillar)));
    radarLabels.forEach((el) => bindPillarElement(el, Number(el.dataset.pillar)));
    barItems.forEach((el) => bindPillarElement(el, Number(el.dataset.pillar)));

    // Unpin when clicking blank area inside the chart card
    chartCard.addEventListener('click', () => {
      if (pinnedPillar !== null) {
        pinnedPillar = null;
        renderPillarHighlight();
      }
    });

    // Layer toggle buttons ("Trước học phần" / "Sau học phần")
    toggleBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const layer = btn.dataset.radarLayer;
        layerState[layer] = !layerState[layer];
        btn.classList.toggle('is-on', layerState[layer]);
        btn.setAttribute('aria-pressed', String(layerState[layer]));

        if (layer === 'before') {
          if (layerBeforeEl) layerBeforeEl.classList.toggle('is-hidden', !layerState.before);
          if (barsContainer) barsContainer.classList.toggle('hide-before', !layerState.before);
        } else if (layer === 'after') {
          if (layerAfterEl) layerAfterEl.classList.toggle('is-hidden', !layerState.after);
          if (barsContainer) barsContainer.classList.toggle('hide-after', !layerState.after);
        }
        renderPillarHighlight();
      });
    });

    // Trigger smooth animation when scrolling to the chart
    if ('IntersectionObserver' in window) {
      const chartObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCompetencyEntrance();
            chartObserver.disconnect();
          }
        });
      }, { threshold: 0.22 });
      chartObserver.observe(chartCard);
    } else {
      runCompetencyEntrance();
    }
  }

  /* ------------------------------------------------------------------------
     5. 6 Real PDF Files + 60 FPS Background Web Worker PDF.js Reader
     ------------------------------------------------------------------------ */
  const pdfFiles = {
    1: {
      code: 'BÀI 01 · Mục 1.4',
      title: 'Thao tác cơ bản với tệp tin và thư mục',
      filename: 'Bài 1 – Thao tác cơ bản với tệp tin và thư mục',
      downloadName: 'Bai_1_Muc_1.4_Tran_Hoang_Viet.pdf',
      localPath: 'pdfs/bai1.pdf',
      pageCount: 10
    },
    2: {
      code: 'BÀI 02 · Mục 2.4',
      title: 'Tìm kiếm và đánh giá thông tin học thuật',
      filename: 'Bài 2 – Tìm kiếm và đánh giá thông tin học thuật',
      downloadName: 'Bai_2_Muc_2.4_Tran_Hoang_Viet.pdf',
      localPath: 'pdfs/bai2.pdf',
      pageCount: 4
    },
    3: {
      code: 'BÀI 03 · Mục 3.4',
      title: 'Viết Prompt hiệu quả cho các tác vụ học tập',
      filename: 'Bài 3 – Viết Prompt hiệu quả cho các tác vụ học tập',
      downloadName: 'Bai_3_Muc_3.4_Tran_Hoang_Viet.pdf',
      localPath: 'pdfs/bai3.pdf',
      pageCount: 46
    },
    4: {
      code: 'BÀI 04 · Mục 4.4',
      title: 'Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
      filename: 'Bài 4 – Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
      downloadName: 'Bai_4_Muc_4.4_Tran_Hoang_Viet.pdf',
      localPath: 'pdfs/bai4.pdf',
      pageCount: 13
    },
    5: {
      code: 'BÀI 05 · Mục 5.4',
      title: 'Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
      filename: 'Bài 5 – Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
      downloadName: 'Bai_5_Muc_5.4_Tran_Hoang_Viet.pdf',
      localPath: 'pdfs/bai5.pdf',
      pageCount: 20
    },
    6: {
      code: 'BÀI 06 · Mục 6.4',
      title: 'Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
      filename: 'Bài 6 – Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
      downloadName: 'Bai_6_Muc_6.4_Tran_Hoang_Viet.pdf',
      localPath: 'pdfs/bai6.pdf',
      pageCount: 10
    }
  };

  let pdfWorkerReadyPromise = null;

  function loadFallbackMainThreadWorker() {
    if (window.pdfjsLib) {
      window.pdfjsLib.GlobalWorkerOptions.workerPort = null;
    }
    if (window.pdfjsWorker && window.pdfjsWorker.WorkerMessageHandler) return true;
    const workerSrcEl = document.getElementById('pdfjs-worker-src');
    if (!workerSrcEl || !workerSrcEl.textContent) return false;
    try {
      const sc = document.createElement('script');
      sc.textContent = workerSrcEl.textContent;
      document.head.appendChild(sc);
      sc.remove();
      return Boolean(window.pdfjsWorker && window.pdfjsWorker.WorkerMessageHandler);
    } catch (_) {
      return false;
    }
  }

  function probeBlobWorkerSupport() {
    return new Promise((resolve) => {
      if (typeof Worker === 'undefined' || typeof Blob === 'undefined' || typeof URL === 'undefined') {
        resolve(false);
        return;
      }
      let settled = false;
      let probeUrl = null;
      let probe = null;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        if (probe) { try { probe.terminate(); } catch (_) {} }
        if (probeUrl) { try { URL.revokeObjectURL(probeUrl); } catch (_) {} }
        resolve(ok);
      };
      const timer = setTimeout(() => done(false), 220);
      try {
        probeUrl = URL.createObjectURL(
          new Blob(['self.postMessage("ok");'], { type: 'application/javascript' })
        );
        probe = new Worker(probeUrl);
        probe.onmessage = (e) => {
          clearTimeout(timer);
          done(e && e.data === 'ok');
        };
        probe.onerror = () => {
          clearTimeout(timer);
          done(false);
        };
      } catch (_) {
        clearTimeout(timer);
        done(false);
      }
    });
  }

  function ensurePdfWorker() {
    if (pdfWorkerReadyPromise) return pdfWorkerReadyPromise;
    pdfWorkerReadyPromise = (async () => {
      if (!window.pdfjsLib) return;
      const workerSrcEl = document.getElementById('pdfjs-worker-src');
      if (!workerSrcEl) return;

      const canUseBgWorker = await probeBlobWorkerSupport();
      if (canUseBgWorker) {
        try {
          const blob = new Blob([workerSrcEl.textContent], { type: 'application/javascript' });
          const workerUrl = URL.createObjectURL(blob);
          const bgWorker = new Worker(workerUrl);
          bgWorker.addEventListener('error', () => {
            loadFallbackMainThreadWorker();
          });
          window.pdfjsLib.GlobalWorkerOptions.workerPort = bgWorker;
          return;
        } catch (_) {}
      }

      // CSP / sandboxed iframe / restricted origin -> instant clean main-thread fallback
      loadFallbackMainThreadWorker();
    })();
    return pdfWorkerReadyPromise;
  }

  const pdfCache = {};

  async function base64ToUint8ArrayFast(b64) {
    try {
      const res = await fetch('data:application/pdf;base64,' + b64);
      return new Uint8Array(await res.arrayBuffer());
    } catch (_) {
      const bin = atob(b64);
      const len = bin.length;
      const out = new Uint8Array(len);
      for (let i = 0; i < len; i++) out[i] = bin.charCodeAt(i);
      return out;
    }
  }

  async function loadPdfAsset(num) {
    const key = String(num);
    if (pdfCache[key]) return pdfCache[key];

    const item = pdfFiles[key];
    if (!item) throw new Error('Không tìm thấy tài liệu #' + key);

    let bytes = null;
    const b64El = document.getElementById('pdf-b64-' + key);
    if (b64El && b64El.textContent) {
      bytes = await base64ToUint8ArrayFast(b64El.textContent.trim());
    } else if (window.__EMBEDDED_PDF_B64__ && window.__EMBEDDED_PDF_B64__[key]) {
      bytes = await base64ToUint8ArrayFast(window.__EMBEDDED_PDF_B64__[key]);
    } else {
      const res = await fetch(item.localPath);
      if (!res.ok) throw new Error('Không thể tải tệp ' + item.localPath);
      bytes = new Uint8Array(await res.arrayBuffer());
    }

    const blob = new Blob([bytes], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(blob);
    pdfCache[key] = { bytes, blobUrl };
    return pdfCache[key];
  }

  async function triggerPdfDownload(num) {
    const item = pdfFiles[String(num)];
    if (!item) return;
    try {
      const asset = await loadPdfAsset(num);
      const a = document.createElement('a');
      a.href = asset.blobUrl;
      a.download = item.downloadName;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => a.remove(), 250);
    } catch (_) {
      window.open(item.localPath, '_blank', 'noopener');
    }
  }

  async function openPdfInNewTab(num) {
    const item = pdfFiles[String(num)];
    if (!item) return;
    try {
      const asset = await loadPdfAsset(num);
      const win = window.open(asset.blobUrl, '_blank', 'noopener');
      if (!win) {
        const a = document.createElement('a');
        a.href = asset.blobUrl;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        document.body.appendChild(a);
        a.click();
        setTimeout(() => a.remove(), 250);
      }
    } catch (_) {
      window.open(item.localPath, '_blank', 'noopener');
    }
  }

  const pdfModalOverlay = document.getElementById('pdf-modal-overlay');
  const pdfModal = document.getElementById('pdf-modal');
  const pdfModalKicker = document.getElementById('pdf-modal-kicker');
  const pdfModalTitle = document.getElementById('pdf-modal-title');
  const pdfDownloadLink = document.getElementById('pdf-modal-download');
  const pdfOpenLink = document.getElementById('pdf-modal-open');
  const pdfCloseBtn = document.getElementById('pdf-modal-close');
  const pdfPagesScroll = document.getElementById('pdf-pages-scroll');
  const pdfPagesList = document.getElementById('pdf-pages-list');
  const pdfLiveIframe = document.getElementById('pdf-live-iframe');
  const pdfFooterName = document.getElementById('pdf-viewer-filename');
  const pdfFooterFallback = document.getElementById('pdf-viewer-fallback-link');
  const pdfZoomGroup = document.getElementById('pdf-zoom-group');
  const pdfZoomOut = document.getElementById('pdf-zoom-out');
  const pdfZoomIn = document.getElementById('pdf-zoom-in');
  const pdfZoomVal = document.getElementById('pdf-zoom-val');
  const pdfModeBtns = document.querySelectorAll('[data-pdf-mode]');

  let activePdfNum = null;
  let activePdfDoc = null;
  let activeSheets = [];
  let activeRenderToken = 0;
  let activeMode = 'pages';
  let zoomLevel = 1;

  let isRenderLoopRunning = false;
  let renderPending = false;
  let currentRenderTask = null;
  let scrollSettleTimer = null;
  let zoomRerenderTimer = null;
  let closeCleanupTimer = null;
  let isUserScrolling = false;

  const KEEP_CANVAS_RADIUS = 5;
  const RENDER_WINDOW_RADIUS = 2;

  function applyZoomCss() {
    if (pdfPagesList) pdfPagesList.style.setProperty('--pdf-zoom', String(zoomLevel));
    if (pdfZoomVal) pdfZoomVal.textContent = `${Math.round(zoomLevel * 100)}%`;
  }

  function nextFrame() {
    return new Promise((resolve) => requestAnimationFrame(resolve));
  }

  function cancelInFlightTask() {
    if (currentRenderTask) {
      try { currentRenderTask.cancel(); } catch (_) {}
      currentRenderTask = null;
    }
  }

  function releaseSheetCanvas(sheet) {
    const canvas = sheet.querySelector('canvas.pdf-page-canvas');
    if (canvas) {
      canvas.width = 0;
      canvas.height = 0;
      canvas.remove();
    }
    if (!sheet.querySelector('.pdf-page-loading')) {
      const loader = document.createElement('div');
      loader.className = 'pdf-page-loading';
      loader.textContent = `Trang ${sheet.dataset.pageNum} / ${activeSheets.length}`;
      sheet.insertBefore(loader, sheet.firstChild);
    }
    sheet.dataset.renderedZoom = '';
  }

  function cleanupActivePdfRender() {
    activeRenderToken++;
    cancelInFlightTask();
    if (scrollSettleTimer) { clearTimeout(scrollSettleTimer); scrollSettleTimer = null; }
    if (zoomRerenderTimer) { clearTimeout(zoomRerenderTimer); zoomRerenderTimer = null; }
    isUserScrolling = false;
    activeSheets.forEach((s) => {
      const c = s.querySelector('canvas.pdf-page-canvas');
      if (c) { c.width = 0; c.height = 0; }
    });
    activeSheets = [];
    if (activePdfDoc) {
      try { activePdfDoc.destroy(); } catch (_) {}
      activePdfDoc = null;
    }
  }

  function getCenterPageIndex() {
    if (!pdfPagesScroll || !activeSheets.length) return 0;
    const scrollMid = pdfPagesScroll.scrollTop + pdfPagesScroll.clientHeight * 0.45;
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < activeSheets.length; i++) {
      const el = activeSheets[i];
      const mid = el.offsetTop + el.offsetHeight * 0.5;
      const dist = Math.abs(mid - scrollMid);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      } else if (el.offsetTop > scrollMid + pdfPagesScroll.clientHeight) {
        break;
      }
    }
    return bestIdx;
  }

  function recycleFarCanvases(centerIdx) {
    for (let i = 0; i < activeSheets.length; i++) {
      if (Math.abs(i - centerIdx) > KEEP_CANVAS_RADIUS && activeSheets[i].dataset.renderedZoom) {
        releaseSheetCanvas(activeSheets[i]);
      }
    }
  }

  function pickNextPageToRender(centerIdx) {
    const zoomStr = String(zoomLevel);
    const offsets = [0];
    for (let d = 1; d <= RENDER_WINDOW_RADIUS; d++) {
      offsets.push(d, -d);
    }
    for (let k = 0; k < offsets.length; k++) {
      const idx = centerIdx + offsets[k];
      if (idx >= 0 && idx < activeSheets.length) {
        if (activeSheets[idx].dataset.renderedZoom !== zoomStr) {
          return idx;
        }
      }
    }
    return -1;
  }

  async function renderSingleCanvasPage(pdfDoc, pageIdx, token) {
    const sheetEl = activeSheets[pageIdx];
    if (!sheetEl || token !== activeRenderToken) return;

    const targetZoom = zoomLevel;
    const targetZoomStr = String(targetZoom);
    if (sheetEl.dataset.renderedZoom === targetZoomStr) return;

    const pageNum = pageIdx + 1;
    try {
      const page = await pdfDoc.getPage(pageNum);
      if (token !== activeRenderToken) return;

      const scrollW = (pdfPagesScroll && pdfPagesScroll.clientWidth > 120)
        ? pdfPagesScroll.clientWidth - 40
        : 840;
      const targetCssWidth = Math.min(scrollW, 840) * targetZoom;
      const baseVp = page.getViewport({ scale: 1 });
      const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2);
      const maxPixelWidth = Math.round(1600 * Math.max(1, targetZoom));
      const desiredPixelWidth = Math.min(targetCssWidth * dpr, maxPixelWidth);
      const renderScale = Math.max(0.5, desiredPixelWidth / baseVp.width);
      const renderVp = page.getViewport({ scale: renderScale });

      const offCanvas = document.createElement('canvas');
      offCanvas.className = 'pdf-page-canvas';
      offCanvas.width = Math.max(1, Math.floor(renderVp.width));
      offCanvas.height = Math.max(1, Math.floor(renderVp.height));

      const ctx = offCanvas.getContext('2d', { alpha: false });
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, offCanvas.width, offCanvas.height);

      const task = page.render({ canvasContext: ctx, viewport: renderVp });
      currentRenderTask = task;
      await task.promise;
      if (currentRenderTask === task) currentRenderTask = null;

      if (token !== activeRenderToken || zoomLevel !== targetZoom) {
        offCanvas.width = 0;
        offCanvas.height = 0;
        return;
      }

      const oldCanvas = sheetEl.querySelector('canvas.pdf-page-canvas');
      if (oldCanvas) {
        oldCanvas.width = 0;
        oldCanvas.height = 0;
        oldCanvas.remove();
      }
      const loader = sheetEl.querySelector('.pdf-page-loading');
      if (loader) loader.remove();

      sheetEl.insertBefore(offCanvas, sheetEl.firstChild);
      sheetEl.style.aspectRatio = `${baseVp.width} / ${baseVp.height}`;
      sheetEl.dataset.renderedZoom = targetZoomStr;
    } catch (err) {
      if (err && err.name === 'RenderingCancelledException') return;
      const loader = sheetEl.querySelector('.pdf-page-loading');
      if (loader) loader.textContent = `Không thể vẽ trang ${pageNum}`;
    }
  }

  async function pumpRenderQueue(token) {
    if (isRenderLoopRunning) {
      renderPending = true;
      return;
    }
    isRenderLoopRunning = true;

    try {
      while (token === activeRenderToken && activePdfDoc && activeMode === 'pages') {
        renderPending = false;
        if (isUserScrolling) break;

        const centerIdx = getCenterPageIndex();
        recycleFarCanvases(centerIdx);

        const nextIdx = pickNextPageToRender(centerIdx);
        if (nextIdx === -1) break;

        await renderSingleCanvasPage(activePdfDoc, nextIdx, token);
        await nextFrame();

        if (token !== activeRenderToken) break;
      }
    } finally {
      isRenderLoopRunning = false;
      if (renderPending && token === activeRenderToken && !isUserScrolling) {
        renderPending = false;
        pumpRenderQueue(token);
      }
    }
  }

  if (pdfPagesScroll) {
    pdfPagesScroll.addEventListener('scroll', () => {
      if (!activePdfDoc || activeMode !== 'pages') return;
      isUserScrolling = true;
      if (scrollSettleTimer) clearTimeout(scrollSettleTimer);
      scrollSettleTimer = setTimeout(() => {
        isUserScrolling = false;
        pumpRenderQueue(activeRenderToken);
      }, 75);
    }, { passive: true });
  }

  async function openPdfDocumentWithFallback(bytes) {
    await ensurePdfWorker();

    async function tryGetDoc(timeoutMs) {
      const loadingTask = window.pdfjsLib.getDocument({
        data: bytes.slice(0),
        verbosity: 0
      });
      if (!timeoutMs) return loadingTask.promise;
      return Promise.race([
        loadingTask.promise,
        new Promise((_, reject) => setTimeout(() => reject(new Error('WORKER_TIMEOUT')), timeoutMs))
      ]);
    }

    const usedBgWorker = Boolean(window.pdfjsLib.GlobalWorkerOptions.workerPort);
    try {
      return await tryGetDoc(usedBgWorker ? 4000 : 0);
    } catch (err) {
      if (usedBgWorker) {
        // Worker stalled or blocked -> switch seamlessly to main-thread worker and retry once
        loadFallbackMainThreadWorker();
        return await tryGetDoc(0);
      }
      throw err;
    }
  }

  async function renderPdfPagesVector(num, item, asset) {
    if (!pdfPagesList) return;
    cleanupActivePdfRender();
    const token = activeRenderToken;

    pdfPagesList.innerHTML = '<div class="pdf-viewer-status">Đang mở tài liệu…</div>';
    if (pdfPagesScroll) pdfPagesScroll.scrollTop = 0;

    if (!window.pdfjsLib) {
      setPdfMode('native');
      return;
    }

    try {
      const pdfDoc = await openPdfDocumentWithFallback(asset.bytes);
      if (token !== activeRenderToken) {
        try { pdfDoc.destroy(); } catch (_) {}
        return;
      }
      activePdfDoc = pdfDoc;

      const total = pdfDoc.numPages;
      if (pdfModalKicker) pdfModalKicker.textContent = `${item.code} · ${total} trang`;
      if (pdfFooterName) pdfFooterName.textContent = `${item.filename} (${total} trang)`;

      const firstPage = await pdfDoc.getPage(1);
      const firstVp = firstPage.getViewport({ scale: 1 });
      const aspect = `${firstVp.width} / ${firstVp.height}`;

      const frag = document.createDocumentFragment();
      const sheets = [];

      for (let p = 1; p <= total; p++) {
        const sheet = document.createElement('div');
        sheet.className = 'pdf-page-sheet';
        sheet.dataset.pageNum = String(p);
        sheet.style.aspectRatio = aspect;

        const loader = document.createElement('div');
        loader.className = 'pdf-page-loading';
        loader.textContent = `Trang ${p} / ${total}`;

        const badge = document.createElement('span');
        badge.className = 'pdf-page-badge';
        badge.textContent = `Trang ${p} / ${total}`;

        sheet.appendChild(loader);
        sheet.appendChild(badge);
        frag.appendChild(sheet);
        sheets.push(sheet);
      }

      pdfPagesList.innerHTML = '';
      pdfPagesList.appendChild(frag);
      activeSheets = sheets;

      pumpRenderQueue(token);
    } catch (_) {
      if (token !== activeRenderToken) return;
      pdfPagesList.innerHTML = '<div class="pdf-viewer-status">Đang chuyển sang trình xem PDF gốc…</div>';
      setPdfMode('native');
    }
  }

  async function setPdfMode(mode) {
    activeMode = mode;
    pdfModeBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.pdfMode === mode));
    const item = activePdfNum ? pdfFiles[String(activePdfNum)] : null;

    if (mode === 'native') {
      cancelInFlightTask();
      if (pdfPagesScroll) pdfPagesScroll.classList.add('is-hidden');
      if (pdfZoomGroup) pdfZoomGroup.style.display = 'none';
      if (pdfLiveIframe) {
        pdfLiveIframe.classList.remove('is-hidden');
        if (item) {
          try {
            const asset = await loadPdfAsset(activePdfNum);
            pdfLiveIframe.setAttribute('title', item.filename);
            pdfLiveIframe.setAttribute('src', `${asset.blobUrl}#view=FitH`);
          } catch (_) {
            pdfLiveIframe.setAttribute('src', `${item.localPath}#view=FitH`);
          }
        }
      }
    } else {
      if (pdfLiveIframe) {
        pdfLiveIframe.classList.add('is-hidden');
        pdfLiveIframe.setAttribute('src', 'about:blank');
      }
      if (pdfPagesScroll) pdfPagesScroll.classList.remove('is-hidden');
      if (pdfZoomGroup) pdfZoomGroup.style.display = 'inline-flex';
      if (activePdfDoc) pumpRenderQueue(activeRenderToken);
    }
  }

  async function openPdfModal(num) {
    const item = pdfFiles[String(num)];
    if (!item || !pdfModalOverlay) return;

    if (closeCleanupTimer) {
      clearTimeout(closeCleanupTimer);
      closeCleanupTimer = null;
    }

    activePdfNum = String(num);
    activeMode = 'pages';
    zoomLevel = 1;
    applyZoomCss();

    if (pdfModalKicker) pdfModalKicker.textContent = `${item.code} · ${item.pageCount} trang`;
    if (pdfModalTitle) pdfModalTitle.textContent = item.title;
    if (pdfFooterName) pdfFooterName.textContent = `${item.filename} (${item.pageCount} trang)`;

    pdfModalOverlay.classList.add('is-open');
    pdfModalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (pdfPagesScroll) pdfPagesScroll.classList.remove('is-hidden');
    if (pdfLiveIframe) {
      pdfLiveIframe.classList.add('is-hidden');
      pdfLiveIframe.setAttribute('src', 'about:blank');
    }
    if (pdfZoomGroup) pdfZoomGroup.style.display = 'inline-flex';
    pdfModeBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.pdfMode === 'pages'));

    await nextFrame();

    try {
      const asset = await loadPdfAsset(num);
      if (activePdfNum !== String(num)) return;

      if (pdfDownloadLink) {
        pdfDownloadLink.setAttribute('href', asset.blobUrl);
        pdfDownloadLink.setAttribute('download', item.downloadName);
      }
      if (pdfOpenLink) pdfOpenLink.setAttribute('href', asset.blobUrl);
      if (pdfFooterFallback) pdfFooterFallback.setAttribute('href', asset.blobUrl);

      await renderPdfPagesVector(num, item, asset);
    } catch (err) {
      if (pdfPagesList) {
        pdfPagesList.innerHTML = `<div class="pdf-viewer-status">Không thể nạp tài liệu (${err.message}).</div>`;
      }
    }
  }

  function closePdfModal() {
    if (!pdfModalOverlay) return;
    activePdfNum = null;
    pdfModalOverlay.classList.remove('is-open');
    pdfModalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    // Let smooth fade-out transition complete before tearing down canvases
    closeCleanupTimer = setTimeout(() => {
      cleanupActivePdfRender();
      if (pdfLiveIframe) pdfLiveIframe.setAttribute('src', 'about:blank');
      closeCleanupTimer = null;
    }, 240);
  }

  pdfModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => setPdfMode(btn.dataset.pdfMode));
  });

  function scheduleZoomRerender() {
    applyZoomCss();
    cancelInFlightTask();
    if (zoomRerenderTimer) clearTimeout(zoomRerenderTimer);
    zoomRerenderTimer = setTimeout(() => {
      pumpRenderQueue(activeRenderToken);
    }, 160);
  }

  if (pdfZoomOut) {
    pdfZoomOut.addEventListener('click', () => {
      zoomLevel = Math.max(0.7, Number((zoomLevel - 0.15).toFixed(2)));
      scheduleZoomRerender();
    });
  }
  if (pdfZoomIn) {
    pdfZoomIn.addEventListener('click', () => {
      zoomLevel = Math.min(1.85, Number((zoomLevel + 0.15).toFixed(2)));
      scheduleZoomRerender();
    });
  }

  if (pdfDownloadLink) {
    pdfDownloadLink.addEventListener('click', (e) => {
      if (!activePdfNum) return;
      e.preventDefault();
      triggerPdfDownload(activePdfNum);
    });
  }

  if (pdfOpenLink) {
    pdfOpenLink.addEventListener('click', (e) => {
      if (!activePdfNum) return;
      e.preventDefault();
      openPdfInNewTab(activePdfNum);
    });
  }

  if (pdfFooterFallback) {
    pdfFooterFallback.addEventListener('click', (e) => {
      if (!activePdfNum) return;
      e.preventDefault();
      openPdfInNewTab(activePdfNum);
    });
  }

  // Open modal from Project Cards or their "Xem tài liệu" button (single clean trigger + ripple)
  document.querySelectorAll('.pdf-card[data-open-pdf]').forEach((card) => {
    const num = card.dataset.openPdf;
    const btn = card.querySelector('.pdf-btn-view');

    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      if (btn && !e.target.closest('.pdf-btn-view')) {
        spawnRipple(btn);
      }
      openPdfModal(num);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (btn) spawnRipple(btn);
        openPdfModal(num);
      }
    });
  });

  if (pdfCloseBtn) pdfCloseBtn.addEventListener('click', closePdfModal);
  if (pdfModalOverlay) {
    pdfModalOverlay.addEventListener('click', (e) => {
      if (e.target === pdfModalOverlay) closePdfModal();
    });
  }
  if (pdfModal) {
    pdfModal.addEventListener('click', (e) => e.stopPropagation());
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && pdfModalOverlay && pdfModalOverlay.classList.contains('is-open')) {
      closePdfModal();
    }
  });

  // Boot scroll reveal on initial paint
  initScrollReveal();
})();
