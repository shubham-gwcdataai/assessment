document.addEventListener('DOMContentLoaded', () => {
    
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            const isActive = hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', isActive);
        });

        document.querySelectorAll('.nav__link, .nav__cta').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                hamburger.setAttribute('aria-expanded', false);
            });
        });
    }
    


    const form = document.getElementById('signup-form');
    
    const patterns = {
        name: /^[a-zA-Z\s]{2,30}$/,
        email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 
        password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        phone: /^\d{10}$/ 
    };

    const setError = (input, message) => {
        const errorSpan = document.getElementById(`${input.id}-error`);
        input.classList.add('invalid');
        input.classList.remove('valid');
        if (errorSpan) errorSpan.textContent = message;
        input.setAttribute('aria-invalid', 'true');
    };

    const setSuccess = (input) => {
        const errorSpan = document.getElementById(`${input.id}-error`);
        input.classList.remove('invalid');
        input.classList.add('valid');
        if (errorSpan) errorSpan.textContent = '';
        input.setAttribute('aria-invalid', 'false');
    };

    const validateField = (input) => {
        const value = input.value.trim();
        if (value === '') {
            setError(input, 'This field is required');
            return false;
        }
        if (patterns[input.id] && !patterns[input.id].test(value)) {
            if (input.id === 'name') setError(input, 'Name must be 2-30 letters');
            if (input.id === 'email') setError(input, 'Enter a valid email address');
            if (input.id === 'password') setError(input, 'Requirement not met (see helper text)');
            if (input.id === 'phone') setError(input, 'Phone number must be exactly 10 digits');
            return false;
        }
        if (input.id === 'email' && value.toLowerCase().includes('@gmal.')) {
            setError(input, 'Did you mean @gmail.com?');
            return false;
        }
        if (input.id === 'confirm_password') {
            const pass = document.getElementById('password');
            if (value !== pass.value) {
                setError(input, 'Passwords do not match');
                return false;
            }
        }

        setSuccess(input);
        return true;
    };
    if (form) {
        form.querySelectorAll('input').forEach(input => {
            input.addEventListener('input', () => {
                if (input.classList.contains('invalid') || input.classList.contains('valid')) {
                    validateField(input);
                }
            });

            input.addEventListener('blur', () => validateField(input));
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isFormValid = true;
            
            form.querySelectorAll('input').forEach(input => {
                if (!validateField(input)) isFormValid = false;
            });

            if (isFormValid) {
                alert('Form submitted successfully!');
                form.reset();
                form.querySelectorAll('input').forEach(i => i.classList.remove('valid'));
            }
        });
    }
});