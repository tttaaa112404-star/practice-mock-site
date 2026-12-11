/**
 * Café Lumière（カフェ ルミエール）
 * メインスクリプト（外部ライブラリ不使用・Vanilla JS）
 * 
 * 主な機能：
 * 1. ヘッダーのスクロール監視（スクロール時のスタイル切り替え）
 * 2. モバイル用ハンバーガーメニューの開閉制御
 * 3. ページ内リンクのスムーススクロール制御
 * 4. スクロール連動の要素フェードイン表示（Intersection Observer）
 * 5. お問い合わせフォームの入力バリデーションおよび送信処理
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. ヘッダーのスクロール監視
     一定以上スクロールした際にヘッダーにクラスを付与し、背景や影を調整
     ========================================================================== */
  const header = document.getElementById('header');

  const handleHeaderScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll(); // 初回実行


  /* ==========================================================================
     2. モバイル用ハンバーガーメニューの開閉制御
     スマートフォンのナビゲーション表示・非表示を切り替え
     ========================================================================== */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  // メニューを開閉する関数
  const toggleMobileMenu = () => {
    const isOpen = hamburgerBtn.classList.toggle('active');
    mobileNav.classList.toggle('open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    hamburgerBtn.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
  };

  // メニューを閉じる関数
  const closeMobileMenu = () => {
    hamburgerBtn.classList.remove('active');
    mobileNav.classList.remove('open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    hamburgerBtn.setAttribute('aria-label', 'メニューを開く');
  };

  // ボタンクリック時のイベント
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', toggleMobileMenu);
  }

  // モバイルメニュー内のリンクをクリックした際に自動で閉じる
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });


  /* ==========================================================================
     3. ページ内リンクのスムーススクロール制御
     ヘッダー固定分のオフセットを考慮して目的位置へ移動
     ========================================================================== */
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(link => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        event.preventDefault();

        const headerHeight = header ? header.offsetHeight : 0;
        const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });


  /* ==========================================================================
     4. スクロール連動の要素フェードイン表示
     Intersection Observer を使用して画面に入った要素を上品に表示
     ========================================================================== */
  const fadeElements = document.querySelectorAll('.fade-in-up');

  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px', // 少し手前で発火
      threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // 一度表示されたら監視を終了
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    fadeElements.forEach(el => revealObserver.observe(el));
  } else {
    // ブラウザが IntersectionObserver 未対応の場合のフォールバック
    fadeElements.forEach(el => el.classList.add('is-visible'));
  }


  /* ==========================================================================
     5. お問い合わせフォームの入力バリデーションおよび送信処理
     要件項目：名前・メールアドレス・本文の3項目
     ========================================================================== */
  const contactForm = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const submitBtn = document.getElementById('submitBtn');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');

  const successBox = document.getElementById('formSuccessMessage');
  const resetBtn = document.getElementById('formResetBtn');

  // メールアドレスの簡易形式チェック正規表現
  const isValidEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };

  // 各フィールドのエラー状態をリセットする関数
  const clearFieldError = (input, errorElement) => {
    input.classList.remove('input-error');
    errorElement.textContent = '';
  };

  // フィールドにエラーを設定する関数
  const setFieldError = (input, errorElement, message) => {
    input.classList.add('input-error');
    errorElement.textContent = message;
  };

  // リアルタイム入力時のエラークリア
  nameInput.addEventListener('input', () => clearFieldError(nameInput, nameError));
  emailInput.addEventListener('input', () => clearFieldError(emailInput, emailError));
  messageInput.addEventListener('input', () => clearFieldError(messageInput, messageError));

  // フォーム送信時の処理
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      let isValid = true;

      // 1. お名前の検証（必須チェック）
      const nameValue = nameInput.value.trim();
      if (!nameValue) {
        setFieldError(nameInput, nameError, 'お名前を入力してください。');
        isValid = false;
      } else {
        clearFieldError(nameInput, nameError);
      }

      // 2. メールアドレスの検証（必須 & 形式チェック）
      const emailValue = emailInput.value.trim();
      if (!emailValue) {
        setFieldError(emailInput, emailError, 'メールアドレスを入力してください。');
        isValid = false;
      } else if (!isValidEmail(emailValue)) {
        setFieldError(emailInput, emailError, '正しいメールアドレスの形式で入力してください。');
        isValid = false;
      } else {
        clearFieldError(emailInput, emailError);
      }

      // 3. 本文の検証（必須チェック）
      const messageValue = messageInput.value.trim();
      if (!messageValue) {
        setFieldError(messageInput, messageError, 'お問い合わせ内容（本文）を入力してください。');
        isValid = false;
      } else if (messageValue.length < 5) {
        setFieldError(messageInput, messageError, '本文は5文字以上で入力してください。');
        isValid = false;
      } else {
        clearFieldError(messageInput, messageError);
      }

      // 入力エラーがある場合は送信中断
      if (!isValid) {
        // 最初のエラー要素にフォーカス
        const firstError = contactForm.querySelector('.input-error');
        if (firstError) firstError.focus();
        return;
      }

      // 送信中のUIフィードバック
      submitBtn.disabled = true;
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>送信中...</span>';

      // 擬似的な送信待機演出（0.6秒後に完了表示）
      setTimeout(() => {
        // フォームを非表示にし、完了メッセージを表示
        contactForm.style.display = 'none';
        successBox.style.display = 'block';

        // ボタンとフォームをリセット
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        contactForm.reset();
      }, 600);
    });
  }

  // 完了メッセージ内の「新しいメッセージを送る」ボタン
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      successBox.style.display = 'none';
      contactForm.style.display = 'flex';
      nameInput.focus();
    });
  }

});
