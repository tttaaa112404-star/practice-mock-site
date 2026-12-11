/**
 * 株式会社NextBridge（ネクストブリッジ） コーポレートサイト
 * メインスクリプト (script.js)
 * ==========================================================================
 * 実装機能:
 * 1. ヘッダースクロール監視 (背景・シャドウ制御)
 * 2. スマホ用ハンバーガーメニュー開閉
 * 3. グローバルナビのアクティブ判定
 * 4. スクロールフェードインアニメーション (Intersection Observer)
 * 5. 実績数値のカウントアップ演出
 * 6. FAQアコーディオン開閉 (service.html)
 * 7. 募集職種アコーディオン開閉 (recruit.html)
 * 8. お問い合わせフォーム送信バリデーション & 完了メッセージ表示 (contact.html)
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------
   * 1. ヘッダー：スクロール時にシャドウを追加
   * ------------------------------------------------------------------ */
  const header = document.querySelector('.header');
  if (header) {
    const handleScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  /* ------------------------------------------------------------------
   * 2. ハンバーガーメニュー（SP対応）
   * ------------------------------------------------------------------ */
  const navToggle = document.querySelector('.nav-toggle');
  const headerNav = document.querySelector('.header-nav');

  if (navToggle && headerNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.classList.toggle('is-open');
      headerNav.classList.toggle('is-open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
      navToggle.setAttribute('aria-expanded', isOpen.toString());
    });

    // リンククリック時に自動で閉じる
    headerNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('is-open');
        headerNav.classList.remove('is-open');
        document.body.style.overflow = '';
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // メニュー外クリックで閉じる
    document.addEventListener('click', (e) => {
      if (header && !header.contains(e.target) && headerNav.classList.contains('is-open')) {
        navToggle.classList.remove('is-open');
        headerNav.classList.remove('is-open');
        document.body.style.overflow = '';
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ------------------------------------------------------------------
   * 3. グローバルナビゲーションのアクティブクラス判定
   * ------------------------------------------------------------------ */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-item a').forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    const linkFile = href.split('/').pop();
    const isCurrent = (linkFile === currentPath) ||
      (currentPath === '' && linkFile === 'index.html') ||
      (currentPath === 'index.html' && linkFile === 'index.html');
    link.classList.toggle('active', isCurrent);
  });

  /* ------------------------------------------------------------------
   * 4. スクロールフェードイン (Intersection Observer)
   * ------------------------------------------------------------------ */
  const fadeElements = document.querySelectorAll('.fade-in');
  if (fadeElements.length > 0) {
    const fadeObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    fadeElements.forEach(el => fadeObserver.observe(el));
  }

  /* ------------------------------------------------------------------
   * 5. 実績数値のカウントアップ演出
   * ------------------------------------------------------------------ */
  const counterElements = document.querySelectorAll('[data-counter]');
  if (counterElements.length > 0) {
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const animateCount = (el, target, duration = 1800, isDecimal = false, decimals = 1) => {
      const startTime = performance.now();
      const startVal = 0;

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = startVal + (target - startVal) * easeOutCubic(progress);

        if (isDecimal) {
          el.textContent = current.toFixed(decimals);
        } else {
          el.textContent = Math.floor(current).toLocaleString('ja-JP');
        }

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = isDecimal ? target.toFixed(decimals) : target.toLocaleString('ja-JP');
        }
      };

      requestAnimationFrame(step);
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.counted) {
          entry.target.dataset.counted = 'true';
          const el = entry.target;
          const valStr = el.dataset.counter;
          const isDecimal = valStr.includes('.');
          const target = parseFloat(valStr);
          const decimals = isDecimal ? (valStr.split('.')[1] || '').length : 0;
          animateCount(el, target, 1800, isDecimal, decimals);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.3 });

    counterElements.forEach(el => counterObserver.observe(el));
  }

  /* ------------------------------------------------------------------
   * 6. FAQアコーディオン開閉 (service.html)
   * ------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (questionBtn && answer) {
      questionBtn.addEventListener('click', () => {
        const isOpen = item.classList.toggle('is-open');
        if (isOpen) {
          answer.style.maxHeight = answer.scrollHeight + 'px';
          questionBtn.setAttribute('aria-expanded', 'true');
        } else {
          answer.style.maxHeight = '0px';
          questionBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
  });

  /* ------------------------------------------------------------------
   * 7. 募集職種アコーディオン開閉 (recruit.html)
   * ------------------------------------------------------------------ */
  const jobItems = document.querySelectorAll('.job-item');
  jobItems.forEach((item, index) => {
    const headerBtn = item.querySelector('.job-header');
    const body = item.querySelector('.job-body');

    if (headerBtn && body) {
      // 最初の1件はデフォルトで開いておく
      if (index === 0) {
        item.classList.add('is-open');
        body.style.maxHeight = body.scrollHeight + 'px';
        headerBtn.setAttribute('aria-expanded', 'true');
      }

      headerBtn.addEventListener('click', () => {
        const isOpen = item.classList.toggle('is-open');
        if (isOpen) {
          body.style.maxHeight = body.scrollHeight + 'px';
          headerBtn.setAttribute('aria-expanded', 'true');
        } else {
          body.style.maxHeight = '0px';
          headerBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
  });

  /* ------------------------------------------------------------------
   * 8. お問い合わせフォーム送信バリデーション & 完了メッセージ表示 (contact.html)
   * ------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;
      const requiredInputs = contactForm.querySelectorAll('[required]');

      requiredInputs.forEach(input => {
        const value = input.value.trim();
        if (input.type === 'checkbox') {
          if (!input.checked) {
            isValid = false;
            const parentLabel = input.closest('.form-check-label');
            if (parentLabel) parentLabel.style.color = '#EF4444';
          } else {
            const parentLabel = input.closest('.form-check-label');
            if (parentLabel) parentLabel.style.color = '';
          }
        } else if (input.type === 'email') {
          // 簡単なメール正規表現チェック
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(value)) {
            isValid = false;
            input.style.borderColor = '#EF4444';
            input.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.15)';
          } else {
            input.style.borderColor = '';
            input.style.boxShadow = '';
          }
        } else {
          if (!value) {
            isValid = false;
            input.style.borderColor = '#EF4444';
            input.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.15)';
          } else {
            input.style.borderColor = '';
            input.style.boxShadow = '';
          }
        }
      });

      const alertSuccess = document.getElementById('formAlertSuccess');
      const alertError = document.getElementById('formAlertError');

      if (!isValid) {
        if (alertError) {
          alertError.style.display = 'block';
          alertError.textContent = '必須項目を正しくご入力いただき、プライバシーポリシーへの同意をご確認ください。';
          alertError.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        if (alertSuccess) alertSuccess.style.display = 'none';
        return;
      }

      // バリデーション成功時の処理（送信ローディング＆完了メッセージ表示）
      if (alertError) alertError.style.display = 'none';

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>送信中...</span>`;

      // 送信完了のダミー演出（1.2秒後に成功表示）
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        contactForm.reset();

        if (alertSuccess) {
          alertSuccess.style.display = 'block';
          alertSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 1200);
    });

    // 入力時にエラースタイルをリセット
    contactForm.querySelectorAll('input, select, textarea').forEach(el => {
      el.addEventListener('input', () => {
        el.style.borderColor = '';
        el.style.boxShadow = '';
        const parentLabel = el.closest('.form-check-label');
        if (parentLabel) parentLabel.style.color = '';
      });
    });
  }

});
