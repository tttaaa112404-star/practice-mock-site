/**
 * Hair Salon RICHE - Main Script
 * スライドショー、ヘッダー追従、ドロワーメニュー、フェードアニメーション、自社予約モーダル制御
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. ヘッダーのスクロール検知
  const header = document.querySelector('.header');
  const handleScroll = () => {
    if (window.scrollY > 40) {
      header?.classList.add('is-scrolled');
    } else {
      header?.classList.remove('is-scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 2. スマホ用ハンバーガーメニュー開閉
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav__link');

  const toggleMobileNav = () => {
    const isOpen = hamburger?.classList.toggle('is-active');
    mobileNav?.classList.toggle('is-open');
    document.body.classList.toggle('is-locked', isOpen);
  };

  const closeMobileNav = () => {
    hamburger?.classList.remove('is-active');
    mobileNav?.classList.remove('is-open');
    document.body.classList.remove('is-locked');
  };

  hamburger?.addEventListener('click', toggleMobileNav);
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  // 3. ヒーロースライドショー (index.html用)
  const slides = document.querySelectorAll('.hero__slide');
  if (slides.length > 1) {
    let currentSlide = 0;
    const intervalTime = 6000; // 6秒ごとに優雅にクロスフェード

    setInterval(() => {
      slides[currentSlide].classList.remove('is-active');
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].classList.add('is-active');
    }, intervalTime);
  }

  // 4. スクロール監視フェードインアニメーション
  const fadeElements = document.querySelectorAll('.fade-in');
  if ('IntersectionObserver' in window && fadeElements.length > 0) {
    const fadeObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.15,
      }
    );

    fadeElements.forEach(el => fadeObserver.observe(el));
  } else {
    // 未対応ブラウザ用フォールバック
    fadeElements.forEach(el => el.classList.add('is-visible'));
  }

  // 5. 自社WEB予約モーダルの制御
  const modalOverlay = document.getElementById('webReservationModal');
  const openModalBtns = document.querySelectorAll('[data-open-modal="reservation"]');
  const closeModalBtn = document.querySelector('.modal-close');
  const stylistSelect = document.getElementById('reserveStylist');

  const openModal = (stylistName = '') => {
    if (modalOverlay) {
      if (stylistName && stylistSelect) {
        stylistSelect.value = stylistName;
      }
      modalOverlay.classList.add('is-active');
      document.body.classList.add('is-locked');
    }
  };

  const closeModal = () => {
    if (modalOverlay) {
      modalOverlay.classList.remove('is-active');
      document.body.classList.remove('is-locked');
    }
  };

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetStylist = btn.getAttribute('data-stylist') || '';
      openModal(targetStylist);
    });
  });

  closeModalBtn?.addEventListener('click', closeModal);

  // 背景クリックで閉じる
  modalOverlay?.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  // Escキーで閉じる
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay?.classList.contains('is-active')) {
      closeModal();
    }
  });

  // フォーム送信時の擬似フィードバック
  const reserveForm = document.getElementById('reservationForm');
  reserveForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = reserveForm.querySelector('.form-submit-btn');
    if (submitBtn) {
      submitBtn.textContent = '予約送信中...';
      submitBtn.setAttribute('disabled', 'true');
    }

    setTimeout(() => {
      alert('ご予約リクエストありがとうございます。\n店舗スタッフより確認のお電話またはメールをお送りいたします。\n※これはデモ画面です。');
      if (submitBtn) {
        submitBtn.textContent = '上記内容で予約をリクエストする';
        submitBtn.removeAttribute('disabled');
      }
      reserveForm.reset();
      closeModal();
    }, 900);
  });
});
