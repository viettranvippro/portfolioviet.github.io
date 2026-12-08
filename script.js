/* ==========================================================================
   Portfolio Kỹ Thuật Số — Trần Hoàng Việt (VNU-USSH | VNU_QHX16)
   Navigation + Built-in Vector PDF.js Reader + Real PDF Blob Download/Open
   (100% self-contained: works from 1 single HTML file or full folder,
    zero third-party links, razor-sharp Retina vector rendering at any zoom)
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Page Navigation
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
     2. 6 Real PDF Files + Built-in HiDPI Vector PDF.js Reader + Blob Downloads
     ------------------------------------------------------------------------ */
  const pdfFiles = {
    1: {
      code: 'Bài 1 – Bài tập 1 của mục 1.4',
      title: 'Thao tác cơ bản với tệp tin và thư mục',
      filename: 'Bài 1- Bài Tập 1 của mục 1.4 Thao tác cơ bản với tệp tin và thư mục.pdf',
      downloadName: 'Bai_1_Muc_1.4_Tran_Hoang_Viet.pdf',
      localPath: 'pdfs/bai1.pdf',
      pageCount: 10
    },
    2: {
      code: 'Bài 2 – Bài tập 2 của mục 2.4',
      title: 'Tìm kiếm và đánh giá thông tin học thuật',
      filename: 'Bài 2- Bài Tập 2 của mục 2.4 Tìm kiếm và đánh giá thông tin học thuật.pdf',
      downloadName: 'Bai_2_Muc_2.4_Tran_Hoang_Viet.pdf',
      localPath: 'pdfs/bai2.pdf',
      pageCount: 4
    },
    3: {
      code: 'Bài 3 – Bài tập 2 của mục 3.4',
      title: 'Viết Prompt hiệu quả cho các tác vụ học tập',
      filename: 'Bài 3- Bài Tập 2 của mục 3.4 Viết Prompt hiệu quả cho các tác vụ học tập.pdf',
      downloadName: 'Bai_3_Muc_3.4_Tran_Hoang_Viet.pdf',
      localPath: 'pdfs/bai3.pdf',
      pageCount: 46
    },
    4: {
      code: 'Bài 4 – Bài tập 3 của mục 4.4',
      title: 'Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
      filename: 'Bài 4- Bài Tập 3 của mục 4.4 Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm.pdf',
      downloadName: 'Bai_4_Muc_4.4_Tran_Hoang_Viet.pdf',
      localPath: 'pdfs/bai4.pdf',
      pageCount: 13
    },
    5: {
      code: 'Bài 5 – Bài tập 2 của mục 5.4',
      title: 'Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
      filename: 'Bài 5- Bài tập 2 của mục 5.4 Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung.pdf',
      downloadName: 'Bai_5_Muc_5.4_Tran_Hoang_Viet.pdf',
      localPath: 'pdfs/bai5.pdf',
      pageCount: 20
    },
    6: {
      code: 'Bài 6 – Bài tập 4 của mục 6.4',
      title: 'Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
      filename: 'Bài 6- Bài tập 4 của mục 6.4 Sử dụng AI có trách nhiệm trong học tập và nghiên cứu.pdf',
      downloadName: 'Bai_6_Muc_6.4_Tran_Hoang_Viet.pdf',
      localPath: 'pdfs/bai6.pdf',
      pageCount: 10
    }
  };

  // Cache decoded Uint8Array + Blob URL per assignment (decoded lazily on first click)
  const pdfCache = {};

  function base64ToUint8Array(b64) {
    const bin = atob(b64);
    const len = bin.length;
    const out = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      out[i] = bin.charCodeAt(i);
    }
    return out;
  }

  async function loadPdfAsset(num) {
    const key = String(num);
    if (pdfCache[key]) return pdfCache[key];

    const item = pdfFiles[key];
    if (!item) throw new Error('Không tìm thấy bài tập PDF #' + key);

    let bytes = null;
    if (window.__EMBEDDED_PDF_B64__ && window.__EMBEDDED_PDF_B64__[key]) {
      bytes = base64ToUint8Array(window.__EMBEDDED_PDF_B64__[key]);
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
    } catch (err) {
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
    } catch (err) {
      window.open(item.localPath, '_blank', 'noopener');
    }
  }

  // Modal Elements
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
  let activeRenderToken = 0;
  let pageObserver = null;
  let zoomLevel = 1;
  let zoomRerenderTimer = null;

  function applyZoomCss() {
    if (pdfPagesList) pdfPagesList.style.setProperty('--pdf-zoom', String(zoomLevel));
    if (pdfZoomVal) pdfZoomVal.textContent = `${Math.round(zoomLevel * 100)}%`;
  }

  function cleanupActivePdfRender() {
    activeRenderToken++;
    if (pageObserver) {
      pageObserver.disconnect();
      pageObserver = null;
    }
    if (zoomRerenderTimer) {
      clearTimeout(zoomRerenderTimer);
      zoomRerenderTimer = null;
    }
    if (activePdfDoc) {
      try { activePdfDoc.destroy(); } catch (_) {}
      activePdfDoc = null;
    }
  }

  async function renderSingleCanvasPage(pdfDoc, pageNum, sheetEl, token) {
    if (token !== activeRenderToken) return;
    if (sheetEl.dataset.renderedZoom === String(zoomLevel)) return;
    if (sheetEl.dataset.rendering === '1') return;
    sheetEl.dataset.rendering = '1';

    try {
      const page = await pdfDoc.getPage(pageNum);
      if (token !== activeRenderToken) return;

      const scrollW = (pdfPagesScroll && pdfPagesScroll.clientWidth > 120)
        ? pdfPagesScroll.clientWidth - 40
        : 840;
      const targetCssWidth = Math.min(scrollW, 840) * zoomLevel;
      const baseVp = page.getViewport({ scale: 1 });
      const cssScale = Math.max(0.5, targetCssWidth / baseVp.width);
      // Supersample at least 2x (up to 3x on Retina) for razor-sharp vector text
      const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 2), 3);
      const renderVp = page.getViewport({ scale: cssScale * dpr });

      let canvas = sheetEl.querySelector('canvas.pdf-page-canvas');
      if (!canvas) {
        canvas = document.createElement('canvas');
        canvas.className = 'pdf-page-canvas';
        const loader = sheetEl.querySelector('.pdf-page-loading');
        if (loader) loader.remove();
        sheetEl.insertBefore(canvas, sheetEl.firstChild);
      }

      canvas.width = Math.max(1, Math.floor(renderVp.width));
      canvas.height = Math.max(1, Math.floor(renderVp.height));
      const ctx = canvas.getContext('2d', { alpha: false });
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      await page.render({ canvasContext: ctx, viewport: renderVp }).promise;
      if (token !== activeRenderToken) return;

      sheetEl.style.aspectRatio = '';
      sheetEl.style.minHeight = '0';
      sheetEl.dataset.renderedZoom = String(zoomLevel);
    } catch (err) {
      const loader = sheetEl.querySelector('.pdf-page-loading');
      if (loader) loader.textContent = `Không thể vẽ trang ${pageNum}`;
    } finally {
      sheetEl.dataset.rendering = '0';
    }
  }

  async function renderPdfPagesVector(num, item, asset) {
    if (!pdfPagesList) return;
    cleanupActivePdfRender();
    const token = activeRenderToken;

    pdfPagesList.innerHTML = '<div class="pdf-viewer-status">Đang tải tài liệu PDF độ nét cao…</div>';
    if (pdfPagesScroll) pdfPagesScroll.scrollTop = 0;

    if (!window.pdfjsLib) {
      // Fallback to native PDF iframe if pdf.js wasn't loaded
      setPdfMode('native');
      return;
    }

    try {
      const loadingTask = window.pdfjsLib.getDocument({
        data: asset.bytes.slice(0),
        verbosity: 0
      });
      const pdfDoc = await loadingTask.promise;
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

      pdfPagesList.innerHTML = '';
      const sheets = [];

      for (let p = 1; p <= total; p++) {
        const sheet = document.createElement('div');
        sheet.className = 'pdf-page-sheet';
        sheet.dataset.pageNum = String(p);
        sheet.style.aspectRatio = aspect;

        const loader = document.createElement('div');
        loader.className = 'pdf-page-loading';
        loader.textContent = `Đang hiển thị trang ${p} / ${total}…`;

        const badge = document.createElement('span');
        badge.className = 'pdf-page-badge';
        badge.textContent = `Trang ${p} / ${total}`;

        sheet.appendChild(loader);
        sheet.appendChild(badge);
        pdfPagesList.appendChild(sheet);
        sheets.push(sheet);
      }

      // Render first 2 pages right away for instant crisp feedback
      for (let i = 0; i < Math.min(2, sheets.length); i++) {
        await renderSingleCanvasPage(pdfDoc, i + 1, sheets[i], token);
      }

      // Progressively render remaining pages as user scrolls
      if ('IntersectionObserver' in window) {
        pageObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const sheet = entry.target;
              const pNum = Number(sheet.dataset.pageNum);
              renderSingleCanvasPage(pdfDoc, pNum, sheet, token);
            }
          });
        }, {
          root: pdfPagesScroll || null,
          rootMargin: '900px 0px'
        });
        sheets.forEach((s) => pageObserver.observe(s));
      } else {
        for (let i = 2; i < sheets.length; i++) {
          await renderSingleCanvasPage(pdfDoc, i + 1, sheets[i], token);
        }
      }
    } catch (err) {
      if (token !== activeRenderToken) return;
      pdfPagesList.innerHTML = '<div class="pdf-viewer-status">Không thể khởi tạo trình đọc vector. Đang chuyển sang trình xem PDF gốc…</div>';
      setPdfMode('native');
    }
  }

  function rerenderVisiblePagesAtCurrentZoom() {
    if (!activePdfDoc || !pdfPagesList || !pdfPagesScroll) return;
    const token = activeRenderToken;
    const containerRect = pdfPagesScroll.getBoundingClientRect();
    const sheets = pdfPagesList.querySelectorAll('.pdf-page-sheet');
    sheets.forEach((sheet) => {
      const rect = sheet.getBoundingClientRect();
      const nearViewport = rect.bottom >= containerRect.top - 900 && rect.top <= containerRect.bottom + 900;
      if (nearViewport) {
        renderSingleCanvasPage(activePdfDoc, Number(sheet.dataset.pageNum), sheet, token);
      }
    });
  }

  async function setPdfMode(mode) {
    pdfModeBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.pdfMode === mode));
    const item = activePdfNum ? pdfFiles[String(activePdfNum)] : null;

    if (mode === 'native') {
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
    }
  }

  async function openPdfModal(num) {
    const item = pdfFiles[String(num)];
    if (!item || !pdfModalOverlay) return;

    activePdfNum = String(num);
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

    try {
      const asset = await loadPdfAsset(num);
      if (pdfDownloadLink) {
        pdfDownloadLink.setAttribute('href', asset.blobUrl);
        pdfDownloadLink.setAttribute('download', item.downloadName);
      }
      if (pdfOpenLink) pdfOpenLink.setAttribute('href', asset.blobUrl);
      if (pdfFooterFallback) pdfFooterFallback.setAttribute('href', asset.blobUrl);

      await renderPdfPagesVector(num, item, asset);
    } catch (err) {
      if (pdfPagesList) {
        pdfPagesList.innerHTML = `<div class="pdf-viewer-status">Không thể nạp tệp PDF (${err.message}).</div>`;
      }
    }
  }

  function closePdfModal() {
    if (!pdfModalOverlay) return;
    cleanupActivePdfRender();
    pdfModalOverlay.classList.remove('is-open');
    pdfModalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (pdfLiveIframe) pdfLiveIframe.setAttribute('src', 'about:blank');
  }

  pdfModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => setPdfMode(btn.dataset.pdfMode));
  });

  function scheduleZoomRerender() {
    applyZoomCss();
    if (zoomRerenderTimer) clearTimeout(zoomRerenderTimer);
    zoomRerenderTimer = setTimeout(rerenderVisiblePagesAtCurrentZoom, 180);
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

  // Real Blob PDF download handlers (works standalone even without pdfs/ folder!)
  document.querySelectorAll('[data-download-pdf]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      triggerPdfDownload(link.dataset.downloadPdf);
    });
  });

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
