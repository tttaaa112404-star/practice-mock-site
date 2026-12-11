/**
 * 長岡 こどもとあそぶ日和 - メインスクリプト
 * 
 * 主な機能:
 * 1. スクロールに応じたヘッダースタイル制御
 * 2. モバイル用ハンバーガーメニューの開閉処理
 * 3. スムーススクロール制御
 * 4. ページトップへ戻るボタン
 * 5. 各セクションのスクロールフェードインアニメーション
 * 6. お問い合わせフォームのリアルタイムバリデーション & 送信完了処理
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. スクロールに応じたヘッダースタイル & 戻るボタン制御
     ========================================================================== */
  const header = document.getElementById('header');
  const backToTopBtn = document.getElementById('backToTop');

  const handleScroll = () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;

    // ヘッダーに影を付与
    if (scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // ページトップへ戻るボタンの表示/非表示
    if (scrollY > 400) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  // ページトップへ戻るボタンのクリック処理
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });


  /* ==========================================================================
     2. モバイル用ハンバーガーメニュー開閉
     ========================================================================== */
  const menuToggle = document.getElementById('menuToggle');
  const siteNav = document.getElementById('siteNav');
  const navLinks = document.querySelectorAll('.nav-list a');

  const toggleMenu = () => {
    const isOpen = siteNav.classList.toggle('open');
    menuToggle.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  };

  menuToggle.addEventListener('click', toggleMenu);

  // メニュー内のリンクをクリックした際に自動で閉じる
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (siteNav.classList.contains('open')) {
        siteNav.classList.remove('open');
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });


  /* ==========================================================================
     3. 各セクションのフェードインアニメーション（Intersection Observer）
     ========================================================================== */
  // アニメーションを適用するターゲット要素を指定
  const animatedElements = document.querySelectorAll(
    '.concept-card, .feature-item, .facility-card, .info-table-card, .sns-box, .form-wrapper'
  );

  animatedElements.forEach(el => {
    el.classList.add('fade-in-up');
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target); // 一度表示されたら監視を終了
        }
      });
    }, {
      root: null,
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));
  } else {
    // 未対応ブラウザ向けのフォールバック
    animatedElements.forEach(el => el.classList.add('is-visible'));
  }


  /* ==========================================================================
     4. お問い合わせフォームのバリデーション & 送信処理
     ========================================================================== */
  const contactForm = document.getElementById('contactForm');
  const formSuccessMessage = document.getElementById('formSuccessMessage');
  const resetFormBtn = document.getElementById('resetFormBtn');

  // 入力フィールド
  const nameInput = document.getElementById('userName');
  const emailInput = document.getElementById('userEmail');
  const messageInput = document.getElementById('userMessage');

  // エラーフィードバック要素
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');

  // メールアドレスの簡易正規表現チェック
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // 入力項目の個別検証
  const validateField = (input, errorEl, condition) => {
    if (condition) {
      input.classList.remove('is-invalid');
      errorEl.classList.remove('show');
      return true;
    } else {
      input.classList.add('is-invalid');
      errorEl.classList.add('show');
      return false;
    }
  };

  // リアルタイムバリデーション（入力時に入力状態をリセット）
  nameInput.addEventListener('input', () => {
    if (nameInput.value.trim() !== '') {
      validateField(nameInput, nameError, true);
    }
  });

  emailInput.addEventListener('input', () => {
    if (isValidEmail(emailInput.value.trim())) {
      validateField(emailInput, emailError, true);
    }
  });

  messageInput.addEventListener('input', () => {
    if (messageInput.value.trim() !== '') {
      validateField(messageInput, messageError, true);
    }
  });

  // フォーム送信イベント処理
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // 各フィールドの検証
    const isNameValid = validateField(nameInput, nameError, nameInput.value.trim() !== '');
    const isEmailValid = validateField(emailInput, emailError, isValidEmail(emailInput.value.trim()));
    const isMessageValid = validateField(messageInput, messageError, messageInput.value.trim() !== '');

    // すべて有効な場合のみ送信完了画面へ
    if (isNameValid && isEmailValid && isMessageValid) {
      const submitBtn = document.getElementById('submitBtn');
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>送信中...</span>';

      // 擬似的な送信遅延（0.6秒）
      setTimeout(() => {
        contactForm.style.display = 'none';
        formSuccessMessage.style.display = 'block';

        // フォームのリセット
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = `
          <span>送信する</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="submit-arrow">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        `;

        // 完了メッセージ位置へスムーズにスクロール
        formSuccessMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 600);
    } else {
      // 最初の無効フィールドにフォーカスを移動
      if (!isNameValid) {
        nameInput.focus();
      } else if (!isEmailValid) {
        emailInput.focus();
      } else if (!isMessageValid) {
        messageInput.focus();
      }
    }
  });

  // 「もう一度送信する」ボタンの処理
  if (resetFormBtn) {
    resetFormBtn.addEventListener('click', () => {
      formSuccessMessage.style.display = 'none';
      contactForm.style.display = 'block';
      nameInput.focus();
    });
  }

});
