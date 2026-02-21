document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    // Form validation rules
    const validationRules = {
        name: {
            required: true,
            minLength: 2,
            pattern: /^[a-zA-Z\s]+$/,
            message: 'Please enter a valid name (letters and spaces only)'
        },
        email: {
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Please enter a valid email address'
        },
        phone: {
            pattern: /^[\d\s\-\+\(\)]+$/,
            message: 'Please enter a valid phone number'
        },
        subject: {
            required: true,
            message: 'Please select a subject'
        },
        message: {
            required: true,
            minLength: 10,
            message: 'Message must be at least 10 characters long'
        },
        privacy: {
            required: true,
            message: 'You must agree to the privacy policy'
        }
    };

    // Validate individual field
    function validateField(fieldName, value, isCheckbox = false) {
        const rules = validationRules[fieldName];
        if (!rules) return true;

        // Check required
        if (rules.required) {
            if (isCheckbox) {
                if (!value) return { valid: false, message: rules.message };
            } else {
                if (!value.trim()) return { valid: false, message: rules.message };
            }
        }

        // Skip further validation if field is optional and empty
        if (!value && !rules.required) return { valid: true };

        // Check minimum length
        if (rules.minLength && value.length < rules.minLength) {
            return { valid: false, message: rules.message };
        }

        // Check pattern
        if (rules.pattern && !rules.pattern.test(value)) {
            return { valid: false, message: rules.message };
        }

        return { valid: true };
    }

    // Show error message
    function showError(fieldName, message) {
        const errorElement = document.getElementById(`${fieldName}Error`);
        const inputElement = document.getElementById(fieldName);

        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.add('show');
        }

        if (inputElement) {
            inputElement.classList.add('error');
        }
    }

    // Clear error message
    function clearError(fieldName) {
        const errorElement = document.getElementById(`${fieldName}Error`);
        const inputElement = document.getElementById(fieldName);

        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.remove('show');
        }

        if (inputElement) {
            inputElement.classList.remove('error');
        }
    }

    // Real-time validation on input
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            const fieldName = this.name;
            const isCheckbox = this.type === 'checkbox';
            const value = isCheckbox ? this.checked : this.value;

            const validation = validateField(fieldName, value, isCheckbox);
            if (!validation.valid) {
                showError(fieldName, validation.message);
            } else {
                clearError(fieldName);
            }
        });

        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                const fieldName = this.name;
                const isCheckbox = this.type === 'checkbox';
                const value = isCheckbox ? this.checked : this.value;

                const validation = validateField(fieldName, value, isCheckbox);
                if (validation.valid) {
                    clearError(fieldName);
                }
            }
        });
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        let isValid = true;

        // Validate all fields
        inputs.forEach(input => {
            const fieldName = input.name;
            const isCheckbox = input.type === 'checkbox';
            const value = isCheckbox ? input.checked : input.value;

            const validation = validateField(fieldName, value, isCheckbox);
            if (!validation.valid) {
                showError(fieldName, validation.message);
                isValid = false;
            } else {
                clearError(fieldName);
            }
        });

        if (isValid) {
            // Get form data
            const formData = new FormData(form);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                company: formData.get('company'),
                subject: formData.get('subject'),
                message: formData.get('message'),
                timestamp: new Date().toISOString()
            };

            console.log('Form submitted with data:', data);

            // Here you would typically send the data to a backend server
            // Example: 
            // fetch('/api/contact', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(data)
            // })

            // Show success message
            form.style.display = 'none';
            successMessage.style.display = 'block';

            // Reset form
            form.reset();

            // Optionally reset the success message after 5 seconds
            setTimeout(() => {
                form.style.display = 'flex';
                successMessage.style.display = 'none';
            }, 5000);
        }
    });
});
