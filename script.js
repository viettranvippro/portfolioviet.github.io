/* ==========================================================================
   Portfolio Kỹ Thuật Số — Trần Hoàng Việt (VNU-USSH | VNU_QHX16)
   Navigation & Google Drive PDF Viewer Modal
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

  let isShowingAll = false;

  function setActiveView(viewId) {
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (btn.tagName === 'A') e.preventDefault();
      setActiveView(btn.dataset.viewTarget);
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
     2. Real Google Drive PDF Viewer Modal (6 PDF Assignments)
     ------------------------------------------------------------------------ */
  const pdfFiles = {
    1: {
      code: 'Bài 1 – Bài tập 1 của mục 1.4',
      title: 'Thao tác cơ bản với tệp tin và thư mục',
      filename: 'Bài 1- Bài Tập 1 của mục 1.4 Thao tác cơ bản với tệp tin và thư mục.pdf',
      fileId: '1S2RtiQlp1TX3tKbp8Qrkpl7mdcJR2KCO'
    },
    2: {
      code: 'Bài 2 – Bài tập 2 của mục 2.4',
      title: 'Tìm kiếm và đánh giá thông tin học thuật',
      filename: 'Bài 2- Bài Tập 2 của mục 2.4 Tìm kiếm và đánh giá thông tin học thuật.pdf',
      fileId: '1MIAxcQHZ35QdmY9UyAQmr2b0I45RSZ_X'
    },
    3: {
      code: 'Bài 3 – Bài tập 2 của mục 3.4',
      title: 'Viết Prompt hiệu quả cho các tác vụ học tập',
      filename: 'Bài 3- Bài Tập 2 của mục 3.4 Viết Prompt hiệu quả cho các tác vụ học tập.pdf',
      fileId: '10LB2qevRoXWZuaiZgvgACxU84yxBmkmm'
    },
    4: {
      code: 'Bài 4 – Bài tập 3 của mục 4.4',
      title: 'Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
      filename: 'Bài 4- Bài Tập 3 của mục 4.4 Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm.pdf',
      fileId: '13lqm9X8jfX2xoJVo4jdAWpRW_HZH3azS'
    },
    5: {
      code: 'Bài 5 – Bài tập 2 của mục 5.4',
      title: 'Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
      filename: 'Bài 5- Bài tập 2 của mục 5.4 Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung.pdf',
      fileId: '1I4M6eTyPQbQQYQlVLYLg4-Y1Z6pGV00F'
    },
    6: {
      code: 'Bài 6 – Bài tập 4 của mục 6.4',
      title: 'Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
      filename: 'Bài 6- Bài tập 4 của mục 6.4 Sử dụng AI có trách nhiệm trong học tập và nghiên cứu.pdf',
      fileId: '1ZZNZl0EJ5WwlenZuMPuljArqvFeCk1Tt'
    }
  };

  const pdfModalOverlay = document.getElementById('pdf-modal-overlay');
  const pdfModal = document.getElementById('pdf-modal');
  const pdfModalKicker = document.getElementById('pdf-modal-kicker');
  const pdfModalTitle = document.getElementById('pdf-modal-title');
  const pdfDownloadLink = document.getElementById('pdf-modal-download');
  const pdfOpenLink = document.getElementById('pdf-modal-open');
  const pdfCloseBtn = document.getElementById('pdf-modal-close');
  const pdfLiveIframe = document.getElementById('pdf-live-iframe');
  const pdfFooterName = document.getElementById('pdf-viewer-filename');
  const pdfFooterFallback = document.getElementById('pdf-viewer-fallback-link');

  function openPdfModal(num) {
    const item = pdfFiles[num];
    if (!item || !pdfModalOverlay) return;

    const previewUrl = `https://drive.google.com/file/d/${item.fileId}/preview`;
    const viewUrl = `https://drive.google.com/file/d/${item.fileId}/view?usp=sharing`;
    const downloadUrl = `https://drive.google.com/uc?export=download&id=${item.fileId}`;

    if (pdfModalKicker) pdfModalKicker.textContent = item.code;
    if (pdfModalTitle) pdfModalTitle.textContent = item.title;
    if (pdfDownloadLink) pdfDownloadLink.setAttribute('href', downloadUrl);
    if (pdfOpenLink) pdfOpenLink.setAttribute('href', viewUrl);
    if (pdfFooterName) pdfFooterName.textContent = item.filename;
    if (pdfFooterFallback) pdfFooterFallback.setAttribute('href', viewUrl);
    if (pdfLiveIframe) {
      pdfLiveIframe.setAttribute('title', item.filename);
      pdfLiveIframe.setAttribute('src', previewUrl);
    }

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
