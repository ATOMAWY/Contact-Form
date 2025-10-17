(() => {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const fieldIds = ['fullName', 'email', 'subject', 'message'];
    const fields = fieldIds.reduce((acc, id) => {
        acc[id] = document.getElementById(id);
        return acc;
    }, {});

    const statusEl = document.getElementById('form-status');

    const setError = (id, message) => {
        const input = fields[id];
        const errorEl = document.getElementById(`error-${id}`);
        if (!input || !errorEl) return;
        input.setAttribute('aria-invalid', 'true');
        errorEl.textContent = message;
    };

    const clearError = (id) => {
        const input = fields[id];
        const errorEl = document.getElementById(`error-${id}`);
        if (!input || !errorEl) return;
        input.setAttribute('aria-invalid', 'false');
        errorEl.textContent = '';
    };

    const isEmailValid = (value) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
        return re.test(String(value).trim());
    };

    const validators = {
        fullName: (value) => value.trim().length >= 2 || 'Please enter your full name.',
        email: (value) => isEmailValid(value) || 'Enter a valid email address.',
        subject: (value) => value.trim().length >= 3 || 'Subject must be at least 3 characters.',
        message: (value) => value.trim().length >= 10 || 'Message must be at least 10 characters.'
    };

    const validateField = (id) => {
        const input = fields[id];
        if (!input) return true;
        const rule = validators[id];
        const value = input.value;
        const result = rule ? rule(value) : true;
        if (result === true) {
            clearError(id);
            return true;
        }
        setError(id, result);
        return false;
    };

    fieldIds.forEach((id) => {
        const el = fields[id];
        if (!el) return;
        el.addEventListener('blur', () => validateField(id));
        el.addEventListener('input', () => {
            if (el.getAttribute('aria-invalid') === 'true') validateField(id);
        });
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (statusEl) {
            statusEl.classList.remove('visually-hidden');
            statusEl.textContent = '';
        }

        const allValid = fieldIds.map(validateField).every(Boolean);
        if (!allValid) {
            if (statusEl) statusEl.textContent = 'Please correct the highlighted fields.';
            return;
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;
        if (statusEl) statusEl.textContent = 'Sending…';

        await new Promise((resolve) => setTimeout(resolve, 900));

        if (submitBtn) submitBtn.disabled = false;
        if (statusEl) statusEl.textContent = 'Thanks! Your message has been sent.';
        form.reset();
        fieldIds.forEach(clearError);
    });
})();


