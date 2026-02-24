document.addEventListener('DOMContentLoaded', () => {
    // Select DOM Elements
    const form = document.getElementById('login-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('toggle-password');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const loader = submitBtn.querySelector('.loader');

    // 1. Password Visibility Toggle Functionality
    if (togglePasswordBtn) {
        togglePasswordBtn.addEventListener('click', function () {
            // Get current input type
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);

            // Toggle FontAwesome Icon class
            const toggleIcon = this.querySelector('i');
            if (type === 'text') {
                toggleIcon.classList.remove('fa-eye');
                toggleIcon.classList.add('fa-eye-slash');
            } else {
                toggleIcon.classList.remove('fa-eye-slash');
                toggleIcon.classList.add('fa-eye');
            }
        });
    }

    // 2. Real-time Validation / Removing Error states on user input
    [emailInput, passwordInput].forEach(input => {
        if (!input) return;

        input.addEventListener('input', () => {
            // Remove error class from parent container
            input.parentElement.classList.remove('error');
        });

        // Enhance Floating Labels edge case (when auto-filled by browser)
        // Checking value on animation start handles chrome autofill smoothly
        input.addEventListener('animationstart', (e) => {
            if (e.animationName === 'onAutoFillStart') {
                input.parentElement.classList.add('is-autofilled');
            }
        });
    });

    // 3. Form Validation and Submit Handling
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload

            let isValid = true;

            // Validate Email Using Regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
                emailInput.parentElement.classList.add('error');
                isValid = false;
            } else {
                emailInput.parentElement.classList.remove('error');
            }

            // Validate Password (min 8 characters for this example)
            if (!passwordInput.value || passwordInput.value.length < 8) {
                passwordInput.parentElement.classList.add('error');
                isValid = false;
            } else {
                passwordInput.parentElement.classList.remove('error');
            }

            // Process submission if form is valid
            if (isValid) {
                // UI Loading state
                btnText.classList.add('hidden');
                loader.classList.remove('hidden');
                submitBtn.disabled = true;

                // Simulate an API network request (1.5 seconds)
                setTimeout(() => {
                    btnText.classList.remove('hidden');
                    loader.classList.add('hidden');

                    // Show success state
                    btnText.innerHTML = '<i class="fa-solid fa-check"></i> Success';
                    btnText.classList.remove('hidden'); // ensure it pops back in
                    submitBtn.style.background = 'linear-gradient(135deg, var(--success-color), #059669)';

                    // Redirect to dashboard after showing success
                    setTimeout(() => {
                        sessionStorage.setItem('isLoggedIn', 'true');
                        sessionStorage.setItem('userEmail', emailInput.value.trim());
                        window.location.href = 'dashboard.html';
                    }, 1000);

                }, 1500);
            } else {
                // Add a gentle shake animation to the form if validation failed (optional enhancement)
                form.classList.add('shake');
                setTimeout(() => form.classList.remove('shake'), 400); // Remove class after animation
            }
        });
    }
});
