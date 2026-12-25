(() => {
  const form = document.getElementById('footer-newsletter-form');
  const email = document.getElementById('footer-newsletter-email');
  const status = document.getElementById('footer-newsletter-status');

  if (!form || !email || !status) return;

  const messages = {
    ar: {
      idle: 'الاشتراك البريدي غير مفعّل بعد؛ لن يتم إرسال بريدك حاليًا.',
      invalid: 'اكتب بريدًا إلكترونيًا صحيحًا للمتابعة.',
      unavailable: 'البريد صحيح، لكن خدمة الاشتراك غير متصلة بعد؛ لم يتم إرسال شيء.'
    },
    en: {
      idle: 'Newsletter signup is not connected yet; your email will not be sent.',
      invalid: 'Enter a valid email address to continue.',
      unavailable: 'Your email is valid, but newsletter signup is not configured. Nothing was sent.'
    }
  };

  const currentMessages = () => messages[document.documentElement.lang === 'en' ? 'en' : 'ar'];
  const setStatus = (state, message) => {
    status.dataset.state = state;
    status.textContent = message;
  };

  form.addEventListener('submit', event => {
    event.preventDefault();
    email.value = email.value.trim();

    if (!email.checkValidity()) {
      email.setAttribute('aria-invalid', 'true');
      setStatus('invalid', currentMessages().invalid);
      email.focus();
      email.reportValidity();
      return;
    }

    email.removeAttribute('aria-invalid');
    setStatus('notice', currentMessages().unavailable);
  });

  email.addEventListener('input', () => {
    email.removeAttribute('aria-invalid');
    if (status.dataset.state === 'invalid') {
      setStatus('idle', currentMessages().idle);
    }
  });
})();
