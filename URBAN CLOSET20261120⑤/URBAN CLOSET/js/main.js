// URBAN CLOSET - メインスクリプト

/* ===================================================
   0. サイトオープン・リロード時の先頭スタート制御
   =================================================== */
(function initTopScrollBehavior() {
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  const navEntries = typeof performance !== 'undefined' && performance.getEntriesByType
    ? performance.getEntriesByType('navigation')
    : [];
  const isReload = navEntries.length > 0 && navEntries[0].type === 'reload';

  function forceScrollTop() {
    const htmlEl = document.documentElement;
    const prevBehavior = htmlEl.style.scrollBehavior;
    htmlEl.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    htmlEl.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
    requestAnimationFrame(() => {
      htmlEl.style.scrollBehavior = prevBehavior;
    });
  }

  // リロード時はハッシュをクリアして必ず先頭から開始
  if (isReload && window.location.hash) {
    try {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch (_) {
      // file:// 環境等で制限される場合は無視
    }
  }

  // ハッシュ指定のない通常アクセス、またはリロード時は確実に先頭へ
  if (!window.location.hash || isReload) {
    forceScrollTop();
    window.addEventListener('DOMContentLoaded', forceScrollTop, { once: true });
    window.addEventListener('load', () => {
      forceScrollTop();
      setTimeout(forceScrollTop, 50);
    }, { once: true });
    window.addEventListener('pageshow', (e) => {
      if (e.persisted || !window.location.hash || isReload) {
        forceScrollTop();
      }
    });
  }

  window.addEventListener('beforeunload', () => {
    window.scrollTo(0, 0);
  });
})();

/* ===================================================
   画像読み込み失敗時のフォールバック保護
   =================================================== */
const FALLBACK_IMAGE_SVG =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">' +
      '<rect width="800" height="1000" fill="#F4F4F5"/>' +
      '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#6B7280" font-family="sans-serif" font-size="22" letter-spacing="6">URBAN CLOSET</text>' +
    '</svg>'
  );

window.addEventListener('error', (e) => {
  const target = e.target;
  if (target && target.tagName === 'IMG' && !target.dataset.fallbackApplied) {
    target.dataset.fallbackApplied = 'true';
    target.src = FALLBACK_IMAGE_SVG;
  }
}, true);

document.addEventListener('DOMContentLoaded', () => {
  /* ===================================================
     ストレージヘルパー（安全に localStorage を利用）
     =================================================== */
  const CART_STORAGE_KEY = 'urban_closet_cart';
  const SEARCH_HISTORY_KEY = 'urban_closet_search_history';
  const SOCIAL_FOLLOW_KEY = 'urban_closet_social_follows';

  function safeStorageGet(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeStorageSet(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // プライベートブラウジング等で保存不可の場合はメモリ上のみで動作
    }
  }

  // カートの状態管理（永続化）
  const defaultCart = [
    { id: 1, size: 'M', color: 'Black', quantity: 1 }
  ];
  let cart = safeStorageGet(CART_STORAGE_KEY, defaultCart);
  if (!Array.isArray(cart)) cart = [...defaultCart];

  function saveCart() {
    safeStorageSet(CART_STORAGE_KEY, cart);
  }

  /* ===================================================
     1. 全ページ共通UIコンポーネント管理
     =================================================== */
  // ヘッダースクロール監視
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // トースト通知機能
  const toastNotice = document.getElementById('toastNotice');
  let toastTimer = null;
  window.showToast = function (message) {
    if (!toastNotice) return;
    toastNotice.textContent = message;
    toastNotice.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastNotice.classList.remove('is-show');
    }, 2600);
  };

  /* ===================================================
     共通インタラクティブモーダル（架空コンテンツ表示用）
     =================================================== */
  const ucModalBackdrop = document.createElement('div');
  ucModalBackdrop.className = 'uc-modal-backdrop';
  ucModalBackdrop.id = 'ucModalBackdrop';
  ucModalBackdrop.innerHTML = `
    <div class="uc-modal" role="dialog" aria-modal="true" aria-labelledby="ucModalTitle">
      <div class="uc-modal-header">
        <div class="uc-modal-title-wrap">
          <span class="uc-modal-label" id="ucModalLabel">URBAN CLOSET</span>
          <h3 class="uc-modal-title" id="ucModalTitle">INFORMATION</h3>
        </div>
        <button type="button" class="icon-btn" id="ucModalCloseBtn" aria-label="閉じる">
          <svg viewBox="0 0 24 24" fill="none" style="width:20px;height:20px;">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
      <div class="uc-modal-body" id="ucModalBody"></div>
    </div>
  `;
  document.body.appendChild(ucModalBackdrop);

  const ucModalLabel = document.getElementById('ucModalLabel');
  const ucModalTitle = document.getElementById('ucModalTitle');
  const ucModalBody = document.getElementById('ucModalBody');
  const ucModalCloseBtn = document.getElementById('ucModalCloseBtn');
  let activeFilmTimer = null;

  function openUcModal({ label, title, bodyHtml, onMount }) {
    stopFilmPlayback();
    ucModalLabel.textContent = label || 'URBAN CLOSET';
    ucModalTitle.textContent = title || 'INFORMATION';
    ucModalBody.innerHTML = bodyHtml || '';
    ucModalBackdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (typeof onMount === 'function') {
      onMount(ucModalBody);
    }
  }

  function closeUcModal() {
    stopFilmPlayback();
    ucModalBackdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function stopFilmPlayback() {
    if (activeFilmTimer) {
      clearInterval(activeFilmTimer);
      activeFilmTimer = null;
    }
  }

  if (ucModalCloseBtn) ucModalCloseBtn.addEventListener('click', closeUcModal);
  ucModalBackdrop.addEventListener('click', (e) => {
    if (e.target === ucModalBackdrop) closeUcModal();
  });

  // フルスクリーンメニュー
  const navToggleBtn = document.getElementById('navToggleBtn');
  const navCloseBtn = document.getElementById('navCloseBtn');
  const fullscreenNav = document.getElementById('fullscreenNav');

  function openNav() {
    if (fullscreenNav) {
      fullscreenNav.classList.add('is-open');
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    }
  }

  function closeNav() {
    if (fullscreenNav) {
      fullscreenNav.classList.remove('is-open');
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
  }

  if (navToggleBtn) navToggleBtn.addEventListener('click', openNav);
  if (navCloseBtn) navCloseBtn.addEventListener('click', closeNav);

  /* ===================================================
     検索モーダル & 検索履歴（保存・個別削除・全削除）
     =================================================== */
  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const searchCloseBtn = document.getElementById('searchCloseBtn');
  const searchModal = document.getElementById('searchModal');
  const searchInput = document.getElementById('searchInput');
  const searchSubmitBtn = document.getElementById('searchSubmitBtn');
  const searchResultsList = document.getElementById('searchResultsList');
  const searchHistoryList = document.getElementById('searchHistoryList');
  const searchHistoryClearBtn = document.getElementById('searchHistoryClearBtn');

  let searchHistory = safeStorageGet(SEARCH_HISTORY_KEY, ['Tシャツ', 'コート', 'スラックス']);
  if (!Array.isArray(searchHistory)) searchHistory = [];

  function saveSearchHistory() {
    safeStorageSet(SEARCH_HISTORY_KEY, searchHistory);
  }

  function addSearchHistory(term) {
    const cleaned = (term || '').trim();
    if (!cleaned) return;
    searchHistory = [cleaned, ...searchHistory.filter(item => item.toLowerCase() !== cleaned.toLowerCase())].slice(0, 8);
    saveSearchHistory();
    renderSearchHistory();
  }

  function removeSearchHistoryItem(term) {
    searchHistory = searchHistory.filter(item => item !== term);
    saveSearchHistory();
    renderSearchHistory();
  }

  function clearAllSearchHistory() {
    searchHistory = [];
    saveSearchHistory();
    renderSearchHistory();
    showToast('検索履歴をすべて削除しました');
  }

  function renderSearchHistory() {
    if (!searchHistoryList) return;
    if (searchHistory.length === 0) {
      searchHistoryList.innerHTML = '<span class="search-history-empty">検索履歴はありません</span>';
      if (searchHistoryClearBtn) searchHistoryClearBtn.style.display = 'none';
      return;
    }

    if (searchHistoryClearBtn) searchHistoryClearBtn.style.display = 'inline-block';
    searchHistoryList.innerHTML = searchHistory.map((term) => `
      <span class="search-history-chip">
        <button type="button" class="search-history-keyword" data-keyword="${escapeHtml(term)}">${escapeHtml(term)}</button>
        <button type="button" class="search-history-remove" data-remove="${escapeHtml(term)}" aria-label="${escapeHtml(term)}を履歴から削除">&times;</button>
      </span>
    `).join('');

    searchHistoryList.querySelectorAll('.search-history-keyword').forEach((btn) => {
      btn.addEventListener('click', () => {
        const kw = btn.getAttribute('data-keyword');
        if (searchInput) {
          searchInput.value = kw;
          runProductSearch(kw);
          addSearchHistory(kw);
        }
      });
    });

    searchHistoryList.querySelectorAll('.search-history-remove').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const kw = btn.getAttribute('data-remove');
        removeSearchHistoryItem(kw);
      });
    });
  }

  function runProductSearch(rawKeyword) {
    if (!searchResultsList || typeof PRODUCTS_DATA === 'undefined') return;
    const keyword = (rawKeyword || '').trim().toLowerCase();
    if (!keyword) {
      searchResultsList.innerHTML = '';
      return;
    }

    const matched = PRODUCTS_DATA.filter((p) =>
      p.name.toLowerCase().includes(keyword) ||
      p.enName.toLowerCase().includes(keyword) ||
      p.category.toLowerCase().includes(keyword) ||
      p.description.toLowerCase().includes(keyword)
    );

    if (matched.length === 0) {
      searchResultsList.innerHTML = `<p style="font-size: 0.85rem; color: var(--color-text-muted); padding: 12px 0;">「${escapeHtml(rawKeyword.trim())}」に一致する商品が見つかりませんでした。</p>`;
      return;
    }

    searchResultsList.innerHTML = matched.map((item) => `
      <a href="product.html?id=${item.id}" class="search-result-item" data-search-term="${escapeHtml(rawKeyword.trim())}">
        <img src="${item.images.main}" alt="${escapeHtml(item.name)}" class="search-result-img">
        <div class="search-result-info">
          <h4>${escapeHtml(item.name)}</h4>
          <p>¥${item.price.toLocaleString()} / ${escapeHtml(item.category)}</p>
        </div>
      </a>
    `).join('');

    searchResultsList.querySelectorAll('.search-result-item').forEach((link) => {
      link.addEventListener('click', () => {
        const term = link.getAttribute('data-search-term');
        if (term) addSearchHistory(term);
      });
    });
  }

  function openSearch() {
    if (searchModal) {
      renderSearchHistory();
      searchModal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      setTimeout(() => {
        if (searchInput) searchInput.focus();
      }, 100);
    }
  }

  function closeSearch() {
    if (searchModal) {
      searchModal.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  }

  if (searchToggleBtn) searchToggleBtn.addEventListener('click', openSearch);
  if (searchCloseBtn) searchCloseBtn.addEventListener('click', closeSearch);
  if (searchHistoryClearBtn) searchHistoryClearBtn.addEventListener('click', clearAllSearchHistory);

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      runProductSearch(e.target.value);
    });

    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const term = searchInput.value.trim();
        if (term) {
          addSearchHistory(term);
          runProductSearch(term);
        }
      }
    });
  }

  if (searchSubmitBtn && searchInput) {
    searchSubmitBtn.addEventListener('click', () => {
      const term = searchInput.value.trim();
      if (term) {
        addSearchHistory(term);
        runProductSearch(term);
      } else {
        showToast('キーワードを入力してください');
      }
    });
  }

  // 人気キーワードタグクリック
  document.querySelectorAll('.search-tag-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = btn.textContent.trim();
      if (searchInput) {
        searchInput.value = text;
        addSearchHistory(text);
        runProductSearch(text);
      }
    });
  });

  renderSearchHistory();

  /* ===================================================
     カートドロワー & 架空チェックアウトモーダル
     =================================================== */
  const cartToggleBtn = document.getElementById('cartToggleBtn');
  const cartCloseBtn = document.getElementById('cartCloseBtn');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartCountBadge = document.getElementById('cartCountBadge');
  const cartDrawerItems = document.getElementById('cartDrawerItems');
  const cartSubtotalPrice = document.getElementById('cartSubtotalPrice');
  const checkoutOpenBtn = document.getElementById('checkoutOpenBtn');

  function openCart() {
    if (cartDrawer && cartBackdrop) {
      updateCartDrawer();
      cartDrawer.classList.add('is-open');
      cartBackdrop.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeCart() {
    if (cartDrawer && cartBackdrop) {
      cartDrawer.classList.remove('is-open');
      cartBackdrop.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  }

  if (cartToggleBtn) cartToggleBtn.addEventListener('click', openCart);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
  if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);

  function updateCartBadge() {
    if (!cartCountBadge) return;
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountBadge.textContent = totalCount;
  }

  function calculateCartSummary() {
    let subtotal = 0;
    const detailedItems = [];
    if (typeof PRODUCTS_DATA !== 'undefined') {
      cart.forEach((item) => {
        const prod = PRODUCTS_DATA.find((p) => p.id === item.id);
        if (!prod) return;
        const lineTotal = prod.price * item.quantity;
        subtotal += lineTotal;
        detailedItems.push({ ...item, prod, lineTotal });
      });
    }
    const shipping = subtotal === 0 ? 0 : (subtotal >= 15000 ? 0 : 660);
    return { detailedItems, subtotal, shipping, total: subtotal + shipping };
  }

  function updateCartDrawer() {
    if (!cartDrawerItems || typeof PRODUCTS_DATA === 'undefined') return;

    if (cart.length === 0) {
      cartDrawerItems.innerHTML = `
        <div style="text-align: center; margin: auto; color: var(--color-text-muted); font-size: 0.88rem;">
          <p>ショッピングバッグに商品が入っていません</p>
        </div>
      `;
      if (cartSubtotalPrice) cartSubtotalPrice.textContent = '¥0';
      return;
    }

    const { detailedItems, subtotal } = calculateCartSummary();
    cartDrawerItems.innerHTML = detailedItems.map((entry, idx) => `
      <div class="cart-item">
        <img src="${entry.prod.images.main}" alt="${escapeHtml(entry.prod.name)}" class="cart-item-img">
        <div>
          <h4 class="cart-item-title">${escapeHtml(entry.prod.name)}</h4>
          <div class="cart-item-meta">COLOR: ${escapeHtml(entry.color)} / SIZE: ${escapeHtml(entry.size)}</div>
          <div class="cart-item-meta">QTY: ${entry.quantity}</div>
          <div class="cart-item-price">¥${entry.lineTotal.toLocaleString()}</div>
        </div>
        <button type="button" class="cart-item-remove" data-cart-index="${idx}">削除</button>
      </div>
    `).join('');

    if (cartSubtotalPrice) {
      cartSubtotalPrice.textContent = `¥${subtotal.toLocaleString()}`;
    }

    cartDrawerItems.querySelectorAll('.cart-item-remove').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const index = parseInt(e.target.getAttribute('data-cart-index'), 10);
        cart.splice(index, 1);
        saveCart();
        updateCartBadge();
        updateCartDrawer();
        showToast('カートから削除しました');
      });
    });
  }

  // チェックアウトボタン（架空の注文手続きモーダルを開く）
  if (checkoutOpenBtn) {
    checkoutOpenBtn.addEventListener('click', () => {
      closeCart();
      const { detailedItems, subtotal, shipping, total } = calculateCartSummary();
      if (detailedItems.length === 0) {
        openUcModal({
          label: 'CHECKOUT',
          title: 'SHOPPING BAG IS EMPTY',
          bodyHtml: `
            <p>現在ショッピングバッグに商品が入っていません。コレクションページからお好みのアイテムをお選びください。</p>
            <div style="margin-top: 20px; text-align: center;">
              <a href="products.html" class="btn-primary">VIEW COLLECTION</a>
            </div>
          `
        });
        return;
      }

      const itemsHtml = detailedItems.map((entry) => `
        <div class="uc-checkout-item">
          <div>
            <div>${escapeHtml(entry.prod.name)}</div>
            <div style="font-size:0.74rem; color: var(--color-text-muted);">${escapeHtml(entry.color)} / ${escapeHtml(entry.size)} × ${entry.quantity}</div>
          </div>
          <div>¥${entry.lineTotal.toLocaleString()}</div>
        </div>
      `).join('');

      openUcModal({
        label: 'FICTIONAL CHECKOUT',
        title: 'ORDER CONFIRMATION',
        bodyHtml: `
          <div class="uc-modal-section-title">ご注文内容</div>
          <div class="uc-checkout-items">${itemsHtml}</div>
          <div class="uc-checkout-summary">
            <div class="uc-checkout-row"><span>小計（税込）</span><span>¥${subtotal.toLocaleString()}</span></div>
            <div class="uc-checkout-row"><span>配送料</span><span>${shipping === 0 ? '無料（¥15,000以上）' : '¥' + shipping.toLocaleString()}</span></div>
            <div class="uc-checkout-row is-total"><span>お支払い合計</span><span>¥${total.toLocaleString()}</span></div>
          </div>
          <form id="fictionalCheckoutForm">
            <div class="uc-modal-section-title">お届け先情報（架空サンプル）</div>
            <div class="contact-form-group" style="margin-bottom:14px;">
              <label class="contact-label" for="coName">お名前</label>
              <input type="text" id="coName" class="input-minimal" value="青山 蓮" required>
            </div>
            <div class="contact-form-group" style="margin-bottom:14px;">
              <label class="contact-label" for="coAddress">ご住所</label>
              <input type="text" id="coAddress" class="input-minimal" value="〒107-0062 東京都港区南青山 5-10-2 URBAN BLDG 302" required>
            </div>
            <div class="uc-modal-section-title">お支払い方法</div>
            <div class="uc-payment-options">
              <label class="uc-payment-option"><input type="radio" name="payment" value="クレジットカード" checked> クレジットカード</label>
              <label class="uc-payment-option"><input type="radio" name="payment" value="Apple Pay"> Apple Pay</label>
              <label class="uc-payment-option"><input type="radio" name="payment" value="代金引換"> 代金引換</label>
            </div>
            <button type="submit" class="btn-primary" style="width:100%;">PLACE ORDER（架空注文を確定）</button>
          </form>
        `,
        onMount: (bodyEl) => {
          const form = bodyEl.querySelector('#fictionalCheckoutForm');
          if (!form) return;
          form.addEventListener('submit', (e) => {
            e.preventDefault();
            const orderId = 'UC-2025-' + Math.floor(1000 + Math.random() * 9000);
            const buyerName = bodyEl.querySelector('#coName').value.trim() || 'お客様';
            const payment = form.querySelector('input[name="payment"]:checked')?.value || 'クレジットカード';
            cart = [];
            saveCart();
            updateCartBadge();
            updateCartDrawer();
            bodyEl.innerHTML = `
              <div class="uc-order-complete">
                <div class="uc-order-badge">ORDER NO. ${orderId}</div>
                <h4 style="font-size:1.05rem; font-weight:400; color:var(--color-text-main); margin-bottom:14px;">ご注文ありがとうございます</h4>
                <p>${escapeHtml(buyerName)}様のご注文を承りました（架空のテスト注文です）。発送準備が整い次第、ご登録メールアドレスへ伝票番号をご案内いたします。</p>
                <div class="uc-checkout-summary" style="text-align:left; margin-top:18px;">
                  <div class="uc-checkout-row"><span>お支払い方法</span><span>${escapeHtml(payment)}</span></div>
                  <div class="uc-checkout-row"><span>発送予定</span><span>1〜2営業日以内（ヤマト運輸）</span></div>
                  <div class="uc-checkout-row is-total"><span>合計金額</span><span>¥${total.toLocaleString()}</span></div>
                </div>
                <button type="button" class="btn-outline" id="orderDoneCloseBtn" style="margin-top:8px;">ショッピングを続ける</button>
              </div>
            `;
            const doneBtn = bodyEl.querySelector('#orderDoneCloseBtn');
            if (doneBtn) doneBtn.addEventListener('click', closeUcModal);
          });
        }
      });
    });
  }

  // カートへの商品追加（外部から呼出可能）
  window.addToCart = function (productId, size, color) {
    const existing = cart.find((item) => item.id === productId && item.size === size && item.color === color);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id: productId,
        size: size,
        color: color,
        quantity: 1
      });
    }
    saveCart();
    updateCartBadge();
    showToast('カートに追加しました');
    setTimeout(openCart, 280);
  };

  /* ===================================================
     架空ポリシーモーダル（Shipping & Returns / Privacy Policy）
     =================================================== */
  const INFO_MODAL_CONTENT = {
    shipping: {
      label: 'HELP & INFORMATION',
      title: 'SHIPPING & RETURNS',
      bodyHtml: `
        <div class="uc-modal-section-title">配送・送料について</div>
        <p>全国一律 ¥660（税込）にてヤマト運輸でお届けいたします。1回のご注文金額が ¥15,000（税込）以上の場合は送料無料となります。ご注文確定日の翌営業日から2営業日以内に南青山ディストリビューションセンターより発送いたします。</p>
        <div class="uc-modal-section-title">お届け日数の目安</div>
        <p>本州・四国エリアは発送日の翌日、北海道・九州・沖縄および離島エリアは発送日の翌々日以降のお届けが目安です。天候や交通事情により前後する場合がございます。</p>
        <div class="uc-modal-section-title">返品・サイズ交換について</div>
        <p>商品到着後7日以内で、室内試着のみの未使用品（下げ札・付属品がすべて揃った状態）に限りサイズ交換または返品を承ります。お問い合わせフォームより注文番号をご連絡ください。</p>
      `
    },
    privacy: {
      label: 'LEGAL INFORMATION',
      title: 'PRIVACY POLICY',
      bodyHtml: `
        <div class="uc-modal-section-title">運営事業者情報（架空）</div>
        <p>株式会社アーバンクローゼット（〒107-0062 東京都港区南青山 5-10-2 URBAN BLDG 3F）は、お客様の個人情報を適切に保護し、安全に管理することを重要な責務と認識しております。</p>
        <div class="uc-modal-section-title">個人情報の利用目的</div>
        <p>お預かりした氏名・住所・メールアドレス等の情報は、商品の発送、お問い合わせへのご回答、新作コレクションおよび展示会のご案内にのみ利用いたします。法令に基づく場合を除き、第三者への提供は行いません。</p>
        <div class="uc-modal-section-title">検索履歴・ローカル保存について</div>
        <p>当サイトでは利便性向上のため、検索履歴およびカート内容をお使いのブラウザ内に保存しています。検索履歴は検索画面内の削除ボタンからいつでも個別削除・一括削除が可能です。</p>
      `
    }
  };

  document.querySelectorAll('[data-info-modal]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const type = link.getAttribute('data-info-modal');
      const data = INFO_MODAL_CONTENT[type];
      if (data) {
        closeNav();
        openUcModal(data);
      }
    });
  });

  /* ===================================================
     架空SNSアカウントプレビューモーダル
     =================================================== */
  const SOCIAL_PROFILES = {
    instagram: {
      name: 'INSTAGRAM',
      handle: '@urbancloset_tokyo',
      stats: '48.2K FOLLOWERS  /  312 POSTS',
      bio: '東京・南青山発のミニマル＆ジェンダーレスウェア。日々のスタイリングアーカイブと2025年春夏ルックを公開しています。'
    },
    x: {
      name: 'X (TWITTER)',
      handle: '@urbancloset_jp',
      stats: '19.6K FOLLOWERS  /  1,040 POSTS',
      bio: '新作の発売スケジュール、再入荷速報、南青山ショールームの予約空き状況などをリアルタイムでお届けしています。'
    },
    pinterest: {
      name: 'PINTEREST',
      handle: 'urbancloset_archive',
      stats: '31.4K MONTHLY VIEWS  /  18 BOARDS',
      bio: '建築・静寂・モノクロームをテーマにしたシーズンムードボードと、歴代ルックブックの高解像度ビジュアル集。'
    },
    youtube: {
      name: 'YOUTUBE',
      handle: 'URBAN CLOSET OFFICIAL',
      stats: '12.8K SUBSCRIBERS  /  24 VIDEOS',
      bio: 'キャンペーンフィルム「URBAN SILENCE」本編や、日本のテキスタイル産地を訪ねるドキュメンタリー映像を配信中。'
    }
  };

  let followedSocials = safeStorageGet(SOCIAL_FOLLOW_KEY, {});
  if (!followedSocials || typeof followedSocials !== 'object') followedSocials = {};

  document.querySelectorAll('[data-social-modal]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const key = link.getAttribute('data-social-modal');
      const profile = SOCIAL_PROFILES[key];
      if (!profile) return;
      closeNav();

      const previewImages = typeof LOOKBOOK_DATA !== 'undefined'
        ? LOOKBOOK_DATA.slice(0, 3)
        : [];
      const isFollowing = Boolean(followedSocials[key]);

      openUcModal({
        label: 'OFFICIAL ARCHIVE (FICTIONAL)',
        title: profile.name,
        bodyHtml: `
          <div class="uc-social-profile">
            <div>
              <div class="uc-social-handle">${escapeHtml(profile.handle)}</div>
              <div class="uc-social-stats">${escapeHtml(profile.stats)}</div>
            </div>
            <button type="button" class="${isFollowing ? 'btn-outline' : 'btn-primary'}" id="ucSocialFollowBtn" style="padding: 10px 22px; min-height: 40px;">
              ${isFollowing ? 'FOLLOWING' : 'FOLLOW'}
            </button>
          </div>
          <p>${escapeHtml(profile.bio)}</p>
          <div class="uc-modal-section-title">LATEST VISUAL POSTS</div>
          <div class="uc-social-grid">
            ${previewImages.map((img, i) => `
              <a href="lookbook.html?look=${i + 1}" class="uc-social-post">
                <img src="${img.src}" alt="${escapeHtml(img.title)}">
              </a>
            `).join('')}
          </div>
        `,
        onMount: (bodyEl) => {
          const followBtn = bodyEl.querySelector('#ucSocialFollowBtn');
          if (!followBtn) return;
          followBtn.addEventListener('click', () => {
            followedSocials[key] = !followedSocials[key];
            safeStorageSet(SOCIAL_FOLLOW_KEY, followedSocials);
            const active = Boolean(followedSocials[key]);
            followBtn.textContent = active ? 'FOLLOWING' : 'FOLLOW';
            followBtn.className = active ? 'btn-outline' : 'btn-primary';
            showToast(active ? `${profile.handle} をフォローしました` : `${profile.handle} のフォローを解除しました`);
          });
        }
      });
    });
  });

  // Escキーでモーダル・ドロワーを閉じる
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeNav();
      closeSearch();
      closeCart();
      closeUcModal();
      if (typeof window.closeLightbox === 'function') window.closeLightbox();
    }
  });

  // ニュースレター登録フィードバック（架空クーポンモーダル付き）
  document.querySelectorAll('.newsletter-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const email = input ? input.value.trim() : '';
      if (!email) return;
      input.value = '';
      openUcModal({
        label: 'NEWSLETTER SUBSCRIBED',
        title: 'WELCOME TO URBAN CLOSET',
        bodyHtml: `
          <div class="uc-order-complete">
            <div class="uc-order-badge">COUPON CODE: URBAN10</div>
            <p>${escapeHtml(email)} 宛にニュースレター登録完了メール（架空）をお送りしました。初回オンラインストアのお買い物でご利用いただける10%OFFクーポンコードをぜひご活用ください。</p>
            <button type="button" class="btn-primary" id="nlCloseBtn" style="margin-top:8px;">CLOSE</button>
          </div>
        `,
        onMount: (bodyEl) => {
          const btn = bodyEl.querySelector('#nlCloseBtn');
          if (btn) btn.addEventListener('click', closeUcModal);
        }
      });
    });
  });

  // 初期化バッジ更新
  updateCartBadge();

  /* ===================================================
     2. トップページ (`index.html`) の初期化
     =================================================== */
  const homeNewArrivals = document.getElementById('homeNewArrivals');
  if (homeNewArrivals && typeof PRODUCTS_DATA !== 'undefined') {
    const newItems = PRODUCTS_DATA.slice(0, 4);
    homeNewArrivals.innerHTML = newItems.map(renderProductCard).join('');
  }

  /* ===================================================
     3. 商品一覧ページ (`products.html`) の初期化
     =================================================== */
  const productCatalogGrid = document.getElementById('productCatalogGrid');
  const catalogCountEl = document.getElementById('catalogCount');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const sortSelect = document.getElementById('sortSelect');

  if (productCatalogGrid && typeof PRODUCTS_DATA !== 'undefined') {
    const urlParams = new URLSearchParams(window.location.search);
    const initialCat = (urlParams.get('cat') || 'ALL').toUpperCase();
    const validCategories = ['ALL', 'TOPS', 'BOTTOMS', 'OUTERWEAR', 'ACCESSORIES'];
    let currentCategory = validCategories.includes(initialCat) ? initialCat : 'ALL';
    let currentSort = 'featured';

    // 初期アクティブボタン同期
    filterBtns.forEach((btn) => {
      const cat = btn.getAttribute('data-category');
      btn.classList.toggle('is-active', cat === currentCategory);
    });

    function renderCatalog() {
      let filtered = [...PRODUCTS_DATA];

      if (currentCategory !== 'ALL') {
        filtered = filtered.filter((item) => item.category === currentCategory);
      }

      if (currentSort === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (currentSort === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
      } else if (currentSort === 'new') {
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      }

      productCatalogGrid.innerHTML = filtered.map(renderProductCard).join('');
      if (catalogCountEl) {
        catalogCountEl.textContent = `${filtered.length} ITEMS`;
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        currentCategory = btn.getAttribute('data-category');
        renderCatalog();
      });
    });

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderCatalog();
      });
    }

    renderCatalog();
  }

  /* ===================================================
     4. 商品詳細ページ (`product.html`) の初期化
     =================================================== */
  const productDetailSection = document.getElementById('productDetailSection');
  if (productDetailSection && typeof PRODUCTS_DATA !== 'undefined') {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'), 10) || 1;
    const currentProduct = PRODUCTS_DATA.find((p) => p.id === productId) || PRODUCTS_DATA[0];

    document.title = `${currentProduct.name} - URBAN CLOSET`;

    // ギャラリー生成
    const mainImgEl = document.getElementById('detailMainImage');
    const thumbContainer = document.getElementById('detailThumbnails');
    if (mainImgEl && thumbContainer) {
      mainImgEl.src = currentProduct.images.gallery[0];
      mainImgEl.alt = currentProduct.name;

      thumbContainer.innerHTML = currentProduct.images.gallery.map((imgUrl, i) => `
        <button type="button" class="thumbnail-item ${i === 0 ? 'is-active' : ''}" data-index="${i}" aria-label="画像 ${i + 1} を表示">
          <img src="${imgUrl}" alt="${escapeHtml(currentProduct.name)}">
        </button>
      `).join('');

      thumbContainer.querySelectorAll('.thumbnail-item').forEach((item) => {
        item.addEventListener('click', () => {
          thumbContainer.querySelectorAll('.thumbnail-item').forEach((el) => el.classList.remove('is-active'));
          item.classList.add('is-active');
          const idx = parseInt(item.getAttribute('data-index'), 10);
          mainImgEl.src = currentProduct.images.gallery[idx];
        });
      });
    }

    // 基本情報表示
    const titleEl = document.getElementById('detailTitle');
    const priceEl = document.getElementById('detailPrice');
    const descEl = document.getElementById('detailDescription');
    const featuresEl = document.getElementById('detailFeatures');

    if (titleEl) titleEl.textContent = currentProduct.name;
    if (priceEl) priceEl.textContent = `¥${currentProduct.price.toLocaleString()}`;
    if (descEl) descEl.textContent = currentProduct.description;
    if (featuresEl && currentProduct.details) {
      featuresEl.innerHTML = currentProduct.details.map((d) => `<li>・${escapeHtml(d)}</li>`).join('');
    }

    // カラースウォッチ
    const swatchContainer = document.getElementById('detailColorSwatches');
    const colorLabel = document.getElementById('detailSelectedColorLabel');
    let selectedColor = currentProduct.colors[0].name;
    if (colorLabel) colorLabel.textContent = selectedColor;
    if (swatchContainer) {
      swatchContainer.innerHTML = currentProduct.colors.map((c, i) => `
        <button type="button" class="color-swatch-btn ${i === 0 ? 'is-active' : ''}" data-color="${escapeHtml(c.name)}" title="${escapeHtml(c.name)}" aria-label="カラー: ${escapeHtml(c.name)}">
          <span class="color-circle" style="background-color: ${c.hex};"></span>
        </button>
      `).join('');

      swatchContainer.querySelectorAll('.color-swatch-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          swatchContainer.querySelectorAll('.color-swatch-btn').forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          selectedColor = btn.getAttribute('data-color');
          if (colorLabel) colorLabel.textContent = selectedColor;
        });
      });
    }

    // サイズセレクタ
    const sizeContainer = document.getElementById('detailSizeSelector');
    let selectedSize = currentProduct.sizes[0];
    if (sizeContainer) {
      sizeContainer.innerHTML = currentProduct.sizes.map((s, i) => `
        <button type="button" class="size-btn ${i === 0 ? 'is-active' : ''}" data-size="${escapeHtml(s)}">${escapeHtml(s)}</button>
      `).join('');

      sizeContainer.querySelectorAll('.size-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          sizeContainer.querySelectorAll('.size-btn').forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          selectedSize = btn.getAttribute('data-size');
        });
      });
    }

    // ADD TO CART ボタン
    const addToCartBtn = document.getElementById('detailAddToCartBtn');
    if (addToCartBtn) {
      addToCartBtn.addEventListener('click', () => {
        window.addToCart(currentProduct.id, selectedSize, selectedColor);
      });
    }

    // サイズガイド表（カテゴリに応じた正確なヘッダーを表示）
    const sizeTableHead = document.getElementById('detailSizeTableHead');
    if (sizeTableHead) {
      let headers = ['SIZE', '着丈', '身幅', '肩幅', '袖丈'];
      if (currentProduct.category === 'BOTTOMS') {
        headers = ['SIZE', '総丈', 'ウエスト', '股上', '裾幅'];
      } else if (currentProduct.category === 'ACCESSORIES') {
        headers = ['SIZE', '高さ', '幅/つば', 'マチ/頭周', 'ストラップ'];
      }
      sizeTableHead.innerHTML = `<tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr>`;
    }

    const sizeTableBody = document.getElementById('detailSizeTableBody');
    if (sizeTableBody && currentProduct.sizeGuide) {
      sizeTableBody.innerHTML = currentProduct.sizeGuide.map((row) => `
        <tr>
          <td>${escapeHtml(row.size)}</td>
          <td>${escapeHtml(row.length)}</td>
          <td>${escapeHtml(row.width)}</td>
          <td>${escapeHtml(row.shoulder)}</td>
          <td>${escapeHtml(row.sleeve)}</td>
        </tr>
      `).join('');
    }

    // 関連商品4点
    const relatedGrid = document.getElementById('detailRelatedGrid');
    if (relatedGrid) {
      const related = PRODUCTS_DATA.filter((p) => p.id !== currentProduct.id).slice(0, 4);
      relatedGrid.innerHTML = related.map(renderProductCard).join('');
    }
  }

  /* ===================================================
     5. ルックブック (`lookbook.html`) の初期化
     =================================================== */
  const lookbookGrid = document.getElementById('lookbookGrid');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentLightboxIndex = 0;

  if (lookbookGrid && typeof LOOKBOOK_DATA !== 'undefined') {
    lookbookGrid.innerHTML = LOOKBOOK_DATA.map((look, i) => `
      <div class="lookbook-card" data-index="${i}" role="button" tabindex="0" aria-label="${escapeHtml(look.title)}を拡大表示">
        <img src="${look.src}" alt="${escapeHtml(look.title)}" loading="lazy">
        <div class="lookbook-card-header">
          <div class="lookbook-card-title">${escapeHtml(look.title)}</div>
        </div>
        <div class="lookbook-card-caption">
          <div class="lookbook-card-sub">${escapeHtml(look.subtitle)}</div>
        </div>
      </div>
    `).join('');

    lookbookGrid.querySelectorAll('.lookbook-card').forEach((card) => {
      const triggerOpen = () => {
        const idx = parseInt(card.getAttribute('data-index'), 10);
        openLightbox(idx);
      };
      card.addEventListener('click', triggerOpen);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerOpen();
        }
      });
    });

    // URLパラメータ ?look=1..9 で対象ルックを直接開く
    const lookParam = parseInt(new URLSearchParams(window.location.search).get('look'), 10);
    if (!Number.isNaN(lookParam) && lookParam >= 1 && lookParam <= LOOKBOOK_DATA.length) {
      openLightbox(lookParam - 1);
    }
  }

  function openLightbox(index) {
    if (!lightboxModal || typeof LOOKBOOK_DATA === 'undefined') return;
    currentLightboxIndex = index;
    updateLightboxContent();
    lightboxModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  window.closeLightbox = function () {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  function updateLightboxContent() {
    const item = LOOKBOOK_DATA[currentLightboxIndex];
    if (lightboxImg) lightboxImg.src = item.src;
    if (lightboxCaption) {
      lightboxCaption.innerHTML = `<strong>${escapeHtml(item.title)}</strong><br><span style="font-size:0.75rem;opacity:0.75">${escapeHtml(item.subtitle)}</span>`;
    }
  }

  if (lightboxClose) lightboxClose.addEventListener('click', window.closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) window.closeLightbox();
    });
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      currentLightboxIndex = (currentLightboxIndex - 1 + LOOKBOOK_DATA.length) % LOOKBOOK_DATA.length;
      updateLightboxContent();
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
      e.stopPropagation();
      currentLightboxIndex = (currentLightboxIndex + 1) % LOOKBOOK_DATA.length;
      updateLightboxContent();
    });
  }

  /* ===================================================
     6. お問い合わせ (`contact.html`) の初期化
     =================================================== */
  const faqItems = document.querySelectorAll('.faq-accordion-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        const isActive = item.classList.contains('is-active');
        faqItems.forEach((i) => i.classList.remove('is-active'));
        if (!isActive) {
          item.classList.add('is-active');
        }
      });
    }
  });

  // ショールーム来店予約ボタン -> フォームへ自動入力して移動
  const storeReserveBtn = document.getElementById('storeReserveBtn');
  if (storeReserveBtn) {
    storeReserveBtn.addEventListener('click', () => {
      const categoryEl = document.getElementById('contactCategory');
      const messageEl = document.getElementById('contactMessage');
      const nameEl = document.getElementById('contactName');
      if (categoryEl) categoryEl.value = 'other';
      if (messageEl) {
        messageEl.value = '【南青山プライベートショールーム来店予約】\nご希望日時：\nご試着希望アイテム：';
      }
      const formEl = document.getElementById('contactForm');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (nameEl) setTimeout(() => nameEl.focus(), 450);
      showToast('来店予約テンプレートをフォームに入力しました');
    });
  }

  // お問い合わせフォーム送信（架空受付番号モーダル表示）
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName')?.value.trim() || 'お客様';
      const email = document.getElementById('contactEmail')?.value.trim() || '';
      const inquiryId = 'INQ-2025-' + Math.floor(1000 + Math.random() * 9000);
      contactForm.reset();

      openUcModal({
        label: 'INQUIRY RECEIVED',
        title: 'MESSAGE SENT',
        bodyHtml: `
          <div class="uc-order-complete">
            <div class="uc-order-badge">TICKET NO. ${inquiryId}</div>
            <p>${escapeHtml(name)}様、お問い合わせありがとうございます。ご入力いただいたメールアドレス（${escapeHtml(email)}）宛に受付控え（架空）を送信いたしました。通常1〜2営業日以内に専任スタッフよりご返信いたします。</p>
            <button type="button" class="btn-primary" id="inqCloseBtn" style="margin-top:8px;">CLOSE</button>
          </div>
        `,
        onMount: (bodyEl) => {
          const btn = bodyEl.querySelector('#inqCloseBtn');
          if (btn) btn.addEventListener('click', closeUcModal);
        }
      });
    });
  }

  /* ===================================================
     7. ブランドムービー再生モーダル (`about.html`)
     =================================================== */
  const moviePlayBtn = document.getElementById('moviePlayBtn');
  if (moviePlayBtn) {
    const FILM_CHAPTERS = [
      {
        code: '00:00 — CHAPTER 01',
        title: 'SILENCE IN MORNING LIGHT',
        desc: '夜明けの東京。静寂のコンクリートに溶け込むバルマカーンコートのドレープ。',
        img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1400&q=85'
      },
      {
        code: '00:28 — CHAPTER 02',
        title: 'BREATHING TEXTILE',
        desc: '超長綿とフレンチリネンが描く、空気を纏うような軽やかな動き。',
        img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=85'
      },
      {
        code: '00:56 — CHAPTER 03',
        title: 'GENDERLESS PROPORTION',
        desc: '性別や枠組みを超え、着る人本来の輪郭を美しく引き立てる立体裁断。',
        img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85'
      },
      {
        code: '01:22 — CHAPTER 04',
        title: 'URBAN CLOSET 2025 SPRING',
        desc: '都市で生きるすべての人のための、新しいワードローブ。',
        img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=85'
      }
    ];

    moviePlayBtn.addEventListener('click', () => {
      let currentIdx = 0;
      let progress = 0;
      let isPlaying = true;

      openUcModal({
        label: 'CAMPAIGN FILM (01:45)',
        title: 'URBAN SILENCE — 2025',
        bodyHtml: `
          <div class="uc-film-stage is-playing" id="ucFilmStage">
            <img src="${FILM_CHAPTERS[0].img}" alt="${FILM_CHAPTERS[0].title}" id="ucFilmImg">
            <div class="uc-film-overlay">
              <div class="uc-film-chapter-title" id="ucFilmCode">${FILM_CHAPTERS[0].code}</div>
              <div class="uc-film-chapter-sub" id="ucFilmSub">${FILM_CHAPTERS[0].title}</div>
            </div>
          </div>
          <div class="uc-film-progress-bar">
            <div class="uc-film-progress-fill" id="ucFilmProgress"></div>
          </div>
          <div class="uc-film-controls">
            <button type="button" class="btn-outline" id="ucFilmToggleBtn" style="padding: 8px 18px; min-height: 36px;">PAUSE</button>
            <div class="uc-film-chapters" id="ucFilmChapters">
              ${FILM_CHAPTERS.map((_, i) => `
                <button type="button" class="uc-film-chapter-btn ${i === 0 ? 'is-active' : ''}" data-chapter="${i}">CH 0${i + 1}</button>
              `).join('')}
            </div>
          </div>
          <p id="ucFilmDesc">${FILM_CHAPTERS[0].desc}</p>
          <div style="font-size:0.74rem; color:var(--color-text-light); letter-spacing:0.12em;">
            DIRECTED BY KENJI TAKAHASHI / MUSIC BY STUDIO NŌRU / FILMED IN MINAMI-AOYAMA, TOKYO
          </div>
        `,
        onMount: (bodyEl) => {
          const stage = bodyEl.querySelector('#ucFilmStage');
          const img = bodyEl.querySelector('#ucFilmImg');
          const code = bodyEl.querySelector('#ucFilmCode');
          const sub = bodyEl.querySelector('#ucFilmSub');
          const desc = bodyEl.querySelector('#ucFilmDesc');
          const bar = bodyEl.querySelector('#ucFilmProgress');
          const toggleBtn = bodyEl.querySelector('#ucFilmToggleBtn');
          const chapterBtns = bodyEl.querySelectorAll('.uc-film-chapter-btn');

          function setChapter(idx) {
            currentIdx = idx;
            const ch = FILM_CHAPTERS[idx];
            img.src = ch.img;
            img.alt = ch.title;
            code.textContent = ch.code;
            sub.textContent = ch.title;
            desc.textContent = ch.desc;
            chapterBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
          }

          chapterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
              const idx = parseInt(btn.getAttribute('data-chapter'), 10);
              progress = idx * 25;
              bar.style.width = `${progress}%`;
              setChapter(idx);
            });
          });

          toggleBtn.addEventListener('click', () => {
            isPlaying = !isPlaying;
            toggleBtn.textContent = isPlaying ? 'PAUSE' : 'PLAY';
            stage.classList.toggle('is-playing', isPlaying);
          });

          activeFilmTimer = setInterval(() => {
            if (!isPlaying) return;
            progress += 1.25;
            if (progress >= 100) {
              progress = 0;
            }
            bar.style.width = `${progress}%`;
            const nextIdx = Math.min(FILM_CHAPTERS.length - 1, Math.floor(progress / 25));
            if (nextIdx !== currentIdx) {
              setChapter(nextIdx);
            }
          }, 250);
        }
      });
    });
  }
});

/* ===================================================
   ヘルパー関数：HTMLエスケープ & 商品カードHTML生成
   =================================================== */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderProductCard(item) {
  return `
    <article class="product-card">
      <a href="product.html?id=${item.id}" class="product-media-wrapper">
        ${item.isNew ? '<span class="product-badge-new">NEW</span>' : ''}
        <img src="${item.images.main}" alt="${escapeHtml(item.name)}" class="product-img product-img-main" loading="lazy">
        <img src="${item.images.hover}" alt="${escapeHtml(item.name)} - alternative angle" class="product-img product-img-hover" loading="lazy">
      </a>
      <div class="product-info">
        <span class="product-brand">URBAN CLOSET</span>
        <h3 class="product-name">
          <a href="product.html?id=${item.id}">${escapeHtml(item.name)}</a>
        </h3>
        <span class="product-price">¥${item.price.toLocaleString()}</span>
      </div>
    </article>
  `;
}
