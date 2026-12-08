/* ==========================================================================
   Portfolio Kỹ Thuật Số — Trần Hoàng Việt (VNU-USSH | VNU_QHX16)
   Navigation, 6 Inline Open PDF Viewers & Fullscreen PDF Modal
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Page Navigation & Quick Jump to PDF Frames
     ------------------------------------------------------------------------ */
  const navBtns = document.querySelectorAll('[data-view-target]');
  const pageViews = document.querySelectorAll('.page-view');
  const mainNav = document.getElementById('main-nav');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const viewAllBtn = document.getElementById('btn-toggle-all');
  const printBtn = document.getElementById('btn-export-pdf');
  const projectPills = document.querySelectorAll('.proj-pill');

  let isShowingAll = false;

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
      if (!isShowingAll) setActiveView('gioi-thieu');
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  /* ------------------------------------------------------------------------
     2. 6 Direct Local PDF Files (pdfs/bai1.pdf .. pdfs/bai6.pdf)
        + Crisp Built-in Page-by-Page PDF Reader (103 real pages, never blank)
     ------------------------------------------------------------------------ */
  const pdfFiles = {
    1: {
      code: 'Bài 1 – Bài tập 1 của mục 1.4',
      title: 'Thao tác cơ bản với tệp tin và thư mục',
      filename: 'Bài 1- Bài Tập 1 của mục 1.4 Thao tác cơ bản với tệp tin và thư mục.pdf',
      downloadName: 'Bai_1_Muc_1.4_Tran_Hoang_Viet.pdf',
      localPath: 'pdfs/bai1.pdf',
      pagesDir: 'pdfs/pages/bai1',
      pageCount: 10
    },
    2: {
      code: 'Bài 2 – Bài tập 2 của mục 2.4',
      title: 'Tìm kiếm và đánh giá thông tin học thuật',
      filename: 'Bài 2- Bài Tập 2 của mục 2.4 Tìm kiếm và đánh giá thông tin học thuật.pdf',
      downloadName: 'Bai_2_Muc_2.4_Tran_Hoang_Viet.pdf',
      localPath: 'pdfs/bai2.pdf',
      pagesDir: 'pdfs/pages/bai2',
      pageCount: 4
    },
    3: {
      code: 'Bài 3 – Bài tập 2 của mục 3.4',
      title: 'Viết Prompt hiệu quả cho các tác vụ học tập',
      filename: 'Bài 3- Bài Tập 2 của mục 3.4 Viết Prompt hiệu quả cho các tác vụ học tập.pdf',
      downloadName: 'Bai_3_Muc_3.4_Tran_Hoang_Viet.pdf',
      localPath: 'pdfs/bai3.pdf',
      pagesDir: 'pdfs/pages/bai3',
      pageCount: 46
    },
    4: {
      code: 'Bài 4 – Bài tập 3 của mục 4.4',
      title: 'Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
      filename: 'Bài 4- Bài Tập 3 của mục 4.4 Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm.pdf',
      downloadName: 'Bai_4_Muc_4.4_Tran_Hoang_Viet.pdf',
      localPath: 'pdfs/bai4.pdf',
      pagesDir: 'pdfs/pages/bai4',
      pageCount: 13
    },
    5: {
      code: 'Bài 5 – Bài tập 2 của mục 5.4',
      title: 'Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
      filename: 'Bài 5- Bài tập 2 của mục 5.4 Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung.pdf',
      downloadName: 'Bai_5_Muc_5.4_Tran_Hoang_Viet.pdf',
      localPath: 'pdfs/bai5.pdf',
      pagesDir: 'pdfs/pages/bai5',
      pageCount: 20
    },
    6: {
      code: 'Bài 6 – Bài tập 4 của mục 6.4',
      title: 'Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
      filename: 'Bài 6- Bài tập 4 của mục 6.4 Sử dụng AI có trách nhiệm trong học tập và nghiên cứu.pdf',
      downloadName: 'Bai_6_Muc_6.4_Tran_Hoang_Viet.pdf',
      localPath: 'pdfs/bai6.pdf',
      pagesDir: 'pdfs/pages/bai6',
      pageCount: 10
    }
  };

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
  let activeMode = 'pages';
  let zoomLevel = 1;

  function applyZoom() {
    if (pdfPagesList) pdfPagesList.style.setProperty('--pdf-zoom', String(zoomLevel));
    if (pdfZoomVal) pdfZoomVal.textContent = `${Math.round(zoomLevel * 100)}%`;
  }

  function renderPdfPages(num, item) {
    if (!pdfPagesList) return;
    pdfPagesList.innerHTML = '';
    const embedded = window.__EMBEDDED_PDF_PAGES__ && window.__EMBEDDED_PDF_PAGES__[num];
    const total = embedded ? embedded.length : item.pageCount;

    for (let p = 1; p <= total; p++) {
      const sheet = document.createElement('div');
      sheet.className = 'pdf-page-sheet';

      const img = document.createElement('img');
      img.className = 'pdf-page-img';
      img.alt = `${item.code} — Trang ${p}/${total}`;
      img.loading = p <= 2 ? 'eager' : 'lazy';
      img.decoding = 'async';
      img.src = embedded
        ? `data:image/webp;base64,${embedded[p - 1]}`
        : `${item.pagesDir}/p-${String(p).padStart(2, '0')}.webp`;

      const badge = document.createElement('span');
      badge.className = 'pdf-page-badge';
      badge.textContent = `Trang ${p} / ${total}`;

      sheet.appendChild(img);
      sheet.appendChild(badge);
      pdfPagesList.appendChild(sheet);
    }
    if (pdfPagesScroll) pdfPagesScroll.scrollTop = 0;
  }

  function setPdfMode(mode) {
    activeMode = mode;
    pdfModeBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.pdfMode === mode));
    const item = activePdfNum ? pdfFiles[activePdfNum] : null;

    if (mode === 'native') {
      if (pdfPagesScroll) pdfPagesScroll.classList.add('is-hidden');
      if (pdfZoomGroup) pdfZoomGroup.style.display = 'none';
      if (pdfLiveIframe) {
        pdfLiveIframe.classList.remove('is-hidden');
        if (item) {
          pdfLiveIframe.setAttribute('title', item.filename);
          pdfLiveIframe.setAttribute('src', `${item.localPath}#view=FitH`);
        }
      }
    } else {
      if (pdfLiveIframe) {
        pdfLiveIframe.classList.add('is-hidden');
        pdfLiveIframe.setAttribute('src', 'about:blank');
      }
      if (pdfPagesScroll) pdfPagesScroll.classList.remove('is-hidden');
      if (pdfZoomGroup) pdfZoomGroup.style.display = 'inline-flex';
    }
  }

  function openPdfModal(num) {
    const item = pdfFiles[num];
    if (!item || !pdfModalOverlay) return;
    activePdfNum = num;
    zoomLevel = 1;
    applyZoom();

    if (pdfModalKicker) pdfModalKicker.textContent = `${item.code} · ${item.pageCount} trang`;
    if (pdfModalTitle) pdfModalTitle.textContent = item.title;
    if (pdfFooterName) pdfFooterName.textContent = `${item.filename} (${item.pageCount} trang)`;

    if (pdfDownloadLink) {
      pdfDownloadLink.setAttribute('href', item.localPath);
      pdfDownloadLink.setAttribute('download', item.downloadName);
    }
    if (pdfOpenLink) pdfOpenLink.setAttribute('href', item.localPath);
    if (pdfFooterFallback) pdfFooterFallback.setAttribute('href', item.localPath);

    renderPdfPages(num, item);
    setPdfMode('pages');

    pdfModalOverlay.classList.add('is-open');
    pdfModalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closePdfModal() {
    if (!pdfModalOverlay) return;
    pdfModalOverlay.classList.remove('is-open');
    pdfModalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (pdfLiveIframe) pdfLiveIframe.setAttribute('src', 'about:blank');
  }

  pdfModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => setPdfMode(btn.dataset.pdfMode));
  });

  if (pdfZoomOut) {
    pdfZoomOut.addEventListener('click', () => {
      zoomLevel = Math.max(0.65, Number((zoomLevel - 0.15).toFixed(2)));
      applyZoom();
    });
  }
  if (pdfZoomIn) {
    pdfZoomIn.addEventListener('click', () => {
      zoomLevel = Math.min(1.6, Number((zoomLevel + 0.15).toFixed(2)));
      applyZoom();
    });
  }

  document.querySelectorAll('[data-open-pdf]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      openPdfModal(trigger.dataset.openPdf);
    });
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPdfModal(trigger.dataset.openPdf);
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
})();
