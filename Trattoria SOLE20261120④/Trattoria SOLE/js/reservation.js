/**
 * Trattoria SOLE - Reservation Form Validation & Modal Handler
 */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('reservationForm');
  if (!form) return;

  const dateInput = document.getElementById('reserveDate');
  const timeSelect = document.getElementById('reserveTime');
  const guestsSelect = document.getElementById('reserveGuests');
  const courseSelect = document.getElementById('reserveCourse');
  const nameInput = document.getElementById('reserveName');
  const telInput = document.getElementById('reserveTel');
  const emailInput = document.getElementById('reserveEmail');
  const requestsInput = document.getElementById('reserveRequests');

  // Set minimum date to tomorrow
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDateStr = tomorrow.toISOString().split('T')[0];
  if (dateInput) {
    dateInput.min = minDateStr;
  }

  // Modal elements
  const modal = document.getElementById('confirmModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const submitFinalBtn = document.getElementById('submitFinalBtn');
  const modalContentBox = document.getElementById('modalContentBox');

  // Validation functions
  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validateTel = (tel) => {
    // Allows 10-11 digits with optional hyphens
    const cleaned = tel.replace(/[-\s]/g, '');
    return /^(0\d{9,10})$/.test(cleaned);
  };

  const showError = (input, message) => {
    input.classList.add('is-invalid');
    const errorEl = document.getElementById(`${input.id}-error`);
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('visible');
    }
  };

  const clearError = (input) => {
    input.classList.remove('is-invalid');
    const errorEl = document.getElementById(`${input.id}-error`);
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.remove('visible');
    }
  };

  // Realtime clear on input
  [dateInput, timeSelect, guestsSelect, courseSelect, nameInput, telInput, emailInput].forEach(input => {
    if (input) {
      input.addEventListener('input', () => clearError(input));
      input.addEventListener('change', () => clearError(input));
    }
  });

  // Handle Form Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Validate Date
    if (!dateInput.value) {
      showError(dateInput, 'ご希望日を選択してください。');
      isValid = false;
    } else {
      clearError(dateInput);
    }

    // Validate Time
    if (!timeSelect.value) {
      showError(timeSelect, 'ご希望の時間帯を選択してください。');
      isValid = false;
    } else {
      clearError(timeSelect);
    }

    // Validate Guests
    if (!guestsSelect.value) {
      showError(guestsSelect, 'ご来店人数を選択してください。');
      isValid = false;
    } else {
      clearError(guestsSelect);
    }

    // Validate Course
    if (!courseSelect.value) {
      showError(courseSelect, 'ご希望のコース・お料理を選択してください。');
      isValid = false;
    } else {
      clearError(courseSelect);
    }

    // Validate Name
    if (!nameInput.value.trim()) {
      showError(nameInput, 'お名前を入力してください。');
      isValid = false;
    } else {
      clearError(nameInput);
    }

    // Validate Tel
    if (!telInput.value.trim()) {
      showError(telInput, 'お電話番号を入力してください。');
      isValid = false;
    } else if (!validateTel(telInput.value.trim())) {
      showError(telInput, '正しい電話番号形式（10〜11桁の数字）で入力してください。');
      isValid = false;
    } else {
      clearError(telInput);
    }

    // Validate Email
    if (!emailInput.value.trim()) {
      showError(emailInput, 'メールアドレスを入力してください。');
      isValid = false;
    } else if (!validateEmail(emailInput.value.trim())) {
      showError(emailInput, '有効なメールアドレス形式で入力してください。');
      isValid = false;
    } else {
      clearError(emailInput);
    }

    if (!isValid) {
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) {
        firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // Show Confirmation Modal
    document.getElementById('summaryDate').textContent = dateInput.value;
    document.getElementById('summaryTime').textContent = timeSelect.options[timeSelect.selectedIndex].text;
    document.getElementById('summaryGuests').textContent = guestsSelect.options[guestsSelect.selectedIndex].text;
    document.getElementById('summaryCourse').textContent = courseSelect.options[courseSelect.selectedIndex].text;
    document.getElementById('summaryName').textContent = nameInput.value.trim() + ' 様';
    document.getElementById('summaryTel').textContent = telInput.value.trim();
    document.getElementById('summaryEmail').textContent = emailInput.value.trim();
    document.getElementById('summaryRequests').textContent = requestsInput.value.trim() || 'なし';

    modal.classList.add('active');
  });

  // Modal interactions
  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  // Click outside modal dialog to close
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  }

  // Final submit handler
  if (submitFinalBtn) {
    submitFinalBtn.addEventListener('click', () => {
      // Simulate submission loading & complete view
      submitFinalBtn.disabled = true;
      submitFinalBtn.textContent = '送信中...';

      setTimeout(() => {
        modalContentBox.innerHTML = `
          <div class="modal-success-box">
            <div class="modal-success-icon">
              <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
            </div>
            <div class="modal-title-it">Grazie mille!</div>
            <div class="modal-title-jp" style="font-size:1.3rem; margin:10px 0 16px;">ご予約リクエストを承りました</div>
            <p style="font-size:0.9rem; color:var(--color-text-sub); line-height:2; margin-bottom:24px;">
              Trattoria SOLE へのご予約リクエストありがとうございます。<br>
              ご入力いただいたメールアドレス宛に控えの確認メールをお送りいたしました。<br>
              記念日やご要望に関する事前確認が必要な場合は、店舗（03-XXXX-XXXX）よりご連絡差し上げる場合がございます。
            </p>
            <a href="index.html" class="btn-primary" style="display:inline-block;">トップページへ戻る</a>
          </div>
        `;
        form.reset();
      }, 1000);
    });
  }
});
