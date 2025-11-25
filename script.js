document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('signupForm');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    const email = document.getElementById('email');
    const togglePasswordBtn = document.getElementById('togglePassword');


    // Helper: simple password strength test (letters + numbers)
    function isPasswordStrong(pw) {
        if (!pw) return false;
        const minLength = pw.length >= 8;
        const hasLetter = /[A-Za-z]/.test(pw);
        const hasNumber = /[0-9]/.test(pw);
        return minLength && hasLetter && hasNumber;
    }

    // Toggle show/hide password
    togglePasswordBtn.addEventListener('click', function () {
        const isHidden = password.type === 'password';
        password.type = isHidden ? 'text' : 'password';
        confirmPassword.type = isHidden ? 'text' : 'password';
        this.textContent = isHidden ? 'Hide' : 'Show';
    });


    // Real-time password validation
    password.addEventListener('input', function () {
        if (isPasswordStrong(password.value)) {
            password.setCustomValidity('');
            password.classList.add('is-valid');
        } else {
            password.setCustomValidity('Password must be at least 8 characters and include letters and numbers');
            password.classList.remove('is-valid');
            password.classList.add('is-invalid');
        }


        // also check confirm password live
        checkPasswordsMatch();
    });


    confirmPassword.addEventListener('input', checkPasswordsMatch);


    function checkPasswordsMatch() {
        if (confirmPassword.value === '') {
            confirmPassword.setCustomValidity('Confirm password is required');
            confirmPassword.classList.remove('is-valid');
            confirmPassword.classList.add('is-invalid');
            return;
        }


        if (password.value !== confirmPassword.value) {
            confirmPassword.setCustomValidity('Passwords do not match');
            confirmPassword.classList.remove('is-valid');
            confirmPassword.classList.add('is-invalid');
        } else {
            confirmPassword.setCustomValidity('');
            confirmPassword.classList.remove('is-invalid');
            confirmPassword.classList.add('is-valid');
        }
    }


    // Basic email pattern check (HTML type=email already helps, but we can add a gentle custom check)
    email.addEventListener('blur', function () {
        if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
            email.setCustomValidity('Please enter a valid email address');
            email.classList.add('is-invalid');
        } else {
            email.setCustomValidity('');
            email.classList.remove('is-invalid');
            if (email.value) email.classList.add('is-valid');
        }
    });
    // Form submission handler
    form.addEventListener('submit', function (event) {
        // Trigger built-in validation visuals
        form.classList.remove('was-validated');


        // Re-check custom rules
        if (!isPasswordStrong(password.value)) {
            password.setCustomValidity('Password must be at least 8 characters and include letters and numbers');
        } else {
            password.setCustomValidity('');
        }


        if (password.value !== confirmPassword.value) {
            confirmPassword.setCustomValidity('Passwords do not match');
        } else {
            confirmPassword.setCustomValidity('');
        }


        // If the form is invalid, prevent submission
        if (!form.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
        } else {
            // Form is valid — in a real app you would send data to the server here.
            // For this assignment we prevent actual submission and show a success message.
            event.preventDefault();
            showSuccessToast();
            form.rese
            // remove validation classes after reset
            Array.from(form.querySelectorAll('.is-valid')).forEach(el => el.classList.remove('is-valid'));
        }


        form.classList.add('was-validated');
    }, false);


    // Simple Bootstrap toast using JS (creates ephemeral success feedback)
    function showSuccessToast() {
        // create toast container if not present
        let toastContainer = document.getElementById('toastContainer');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.id = 'toastContainer';
            toastContainer.className = 'position-fixed top-0 end-0 p-3';
            toastContainer.style.zIndex = 1080;
            document.body.appendChild(toastContainer);
        }


        const toastHtml = `
<div class="toast align-items-center text-bg-success border-0" role="alert" aria-live="assertive" aria-atomic="true">
<div class="d-flex">
<div class="toast-body">Account created successfully (demo).</div>
<button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
</div>
</div>
`;


        toastContainer.insertAdjacentHTML('beforeend', toastHtml);
        const toastEl = toastContainer.lastElementChild;
        const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
        toast.show();


        // remove toast element after it hides
        toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());
    }


});



