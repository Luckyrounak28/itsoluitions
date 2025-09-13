// Contact form functionality and validation

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    const formMessages = document.getElementById('form-messages');
    const successMessage = document.getElementById('success-message');
    const errorMessage = document.getElementById('error-message');

    // Form validation rules
    const validationRules = {
        name: {
            required: true,
            minLength: 2,
            pattern: /^[a-zA-Z\s]+$/
        },
        email: {
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        },
        phone: {
            required: false,
            pattern: /^[\+]?[1-9][\d]{0,15}$/
        },
        message: {
            required: true,
            minLength: 10,
            maxLength: 1000
        }
    };

    // Initialize form validation
    function initFormValidation() {
        if (!contactForm) return;

        // Real-time validation
        Object.keys(validationRules).forEach(fieldName => {
            const field = contactForm.querySelector(`[name="${fieldName}"]`);
            if (field) {
                field.addEventListener('blur', () => validateField(field, fieldName));
                field.addEventListener('input', () => clearFieldError(field));
            }
        });

        // Form submission
        contactForm.addEventListener('submit', handleFormSubmission);
    }

    function validateField(field, fieldName) {
        const rules = validationRules[fieldName];
        const value = field.value.trim();
        let isValid = true;
        let errorMsg = '';

        // Required validation
        if (rules.required && !value) {
            isValid = false;
            errorMsg = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
        }

        // Pattern validation
        if (value && rules.pattern && !rules.pattern.test(value)) {
            isValid = false;
            switch (fieldName) {
                case 'name':
                    errorMsg = 'Please enter a valid name (letters only)';
                    break;
                case 'email':
                    errorMsg = 'Please enter a valid email address';
                    break;
                case 'phone':
                    errorMsg = 'Please enter a valid phone number';
                    break;
            }
        }

        // Length validation
        if (value && rules.minLength && value.length < rules.minLength) {
            isValid = false;
            errorMsg = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be at least ${rules.minLength} characters`;
        }

        if (value && rules.maxLength && value.length > rules.maxLength) {
            isValid = false;
            errorMsg = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be less than ${rules.maxLength} characters`;
        }

        // Apply styling and show error
        if (isValid) {
            field.classList.remove('form-error');
            field.classList.add('form-success');
            removeFieldError(field);
        } else {
            field.classList.remove('form-success');
            field.classList.add('form-error');
            showFieldError(field, errorMsg);
        }

        return isValid;
    }

    function clearFieldError(field) {
        field.classList.remove('form-error');
        removeFieldError(field);
    }

    function showFieldError(field, message) {
        removeFieldError(field); // Remove existing error first
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error text-red-500 text-sm mt-1';
        errorDiv.textContent = message;
        
        field.parentNode.appendChild(errorDiv);
    }

    function removeFieldError(field) {
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
    }

    function validateForm() {
        let isFormValid = true;
        
        Object.keys(validationRules).forEach(fieldName => {
            const field = contactForm.querySelector(`[name="${fieldName}"]`);
            if (field && !validateField(field, fieldName)) {
                isFormValid = false;
            }
        });

        // Validate terms checkbox
        const termsCheckbox = contactForm.querySelector('[name="terms"]');
        if (termsCheckbox && !termsCheckbox.checked) {
            isFormValid = false;
            showFormMessage('Please accept the terms and conditions', 'error');
        }

        return isFormValid;
    }

    async function handleFormSubmission(e) {
        e.preventDefault();
        
        // Validate form
        if (!validateForm()) {
            return;
        }

        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="loading"></span> Sending...';
        submitBtn.disabled = true;

        // Collect form data
        const formData = new FormData(contactForm);
        
        try {
            // Send form data to PHP backend
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                showFormMessage('Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours.', 'success');
                contactForm.reset();
                clearAllFieldErrors();
            } else {
                showFormMessage(result.message || 'Sorry, there was an error sending your message. Please try again or call us directly.', 'error');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            showFormMessage('Sorry, there was an error sending your message. Please try again or call us directly.', 'error');
        } finally {
            // Reset button state
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        }
    }

    function showFormMessage(message, type) {
        if (!formMessages) return;

        formMessages.classList.remove('hidden');
        successMessage.classList.add('hidden');
        errorMessage.classList.add('hidden');

        if (type === 'success') {
            successMessage.querySelector('p').textContent = message;
            successMessage.classList.remove('hidden');
        } else {
            errorMessage.querySelector('p').textContent = message;
            errorMessage.classList.remove('hidden');
        }

        // Auto-hide message after 5 seconds
        setTimeout(() => {
            formMessages.classList.add('hidden');
        }, 5000);

        // Scroll to message
        formMessages.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function clearAllFieldErrors() {
        contactForm.querySelectorAll('.field-error').forEach(error => error.remove());
        contactForm.querySelectorAll('.form-error, .form-success').forEach(field => {
            field.classList.remove('form-error', 'form-success');
        });
    }

    // Auto-save form data to localStorage
    function initAutoSave() {
        const STORAGE_KEY = 'contact_form_data';

        // Load saved data
        function loadSavedData() {
            const savedData = localStorage.getItem(STORAGE_KEY);
            if (savedData) {
                const data = JSON.parse(savedData);
                Object.keys(data).forEach(key => {
                    const field = contactForm.querySelector(`[name="${key}"]`);
                    if (field && field.type !== 'checkbox') {
                        field.value = data[key];
                    }
                });
            }
        }

        // Save data on input
        function saveData() {
            const formData = new FormData(contactForm);
            const data = {};
            
            for (const [key, value] of formData.entries()) {
                if (key !== 'terms') { // Don't save checkbox state
                    data[key] = value;
                }
            }
            
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        }

        // Clear saved data
        function clearSavedData() {
            localStorage.removeItem(STORAGE_KEY);
        }

        // Load data on page load
        loadSavedData();

        // Save data on input
        contactForm.addEventListener('input', utils.debounce(saveData, 1000));

        // Clear data on successful submission
        contactForm.addEventListener('submit', () => {
            setTimeout(clearSavedData, 2000); // Clear after successful submission
        });
    }

    // Phone number formatting
    function initPhoneFormatting() {
        const phoneField = contactForm.querySelector('[name="phone"]');
        if (phoneField) {
            phoneField.addEventListener('input', function() {
                let value = this.value.replace(/\D/g, ''); // Remove non-digits
                
                // Format Indian phone number
                if (value.startsWith('91')) {
                    value = '+91-' + value.slice(2);
                } else if (value.length <= 10) {
                    value = value.replace(/(\d{5})(\d{5})/, '$1-$2');
                }
                
                this.value = value;
            });
        }
    }

    // Character counter for message field
    function initCharacterCounter() {
        const messageField = contactForm.querySelector('[name="message"]');
        if (messageField) {
            const maxLength = validationRules.message.maxLength || 1000;
            
            // Create counter element
            const counter = document.createElement('div');
            counter.className = 'text-sm text-gray-500 mt-1 text-right';
            counter.textContent = `0/${maxLength} characters`;
            
            messageField.parentNode.appendChild(counter);
            
            // Update counter on input
            messageField.addEventListener('input', function() {
                const length = this.value.length;
                counter.textContent = `${length}/${maxLength} characters`;
                
                if (length > maxLength * 0.9) {
                    counter.classList.add('text-orange-500');
                } else {
                    counter.classList.remove('text-orange-500');
                }
                
                if (length > maxLength) {
                    counter.classList.add('text-red-500');
                } else {
                    counter.classList.remove('text-red-500');
                }
            });
        }
    }

    // Service-specific form customization
    function initServiceCustomization() {
        const serviceField = contactForm.querySelector('[name="service"]');
        const messageField = contactForm.querySelector('[name="message"]');
        
        if (serviceField && messageField) {
            serviceField.addEventListener('change', function() {
                const service = this.value;
                const placeholders = {
                    'mobile-app': 'Please describe your mobile app requirements, target platforms (iOS/Android), key features, and any specific design preferences...',
                    'web-development': 'Please describe your website requirements, pages needed, functionality, design preferences, and any specific features...',
                    'digital-marketing': 'Please describe your marketing goals, target audience, current digital presence, and which services you\'re most interested in...',
                    'blockchain': 'Please describe your blockchain project requirements, use case, platform preferences, and technical specifications...',
                    'ui-ux': 'Please describe your design project, target users, brand guidelines, and any specific design requirements...',
                    'custom-software': 'Please describe your software requirements, business processes, integration needs, and technical specifications...',
                    'cloud-solutions': 'Please describe your cloud migration or setup needs, current infrastructure, scalability requirements, and budget considerations...',
                    'ai-ml': 'Please describe your AI/ML project requirements, data sources, expected outcomes, and technical specifications...'
                };
                
                if (placeholders[service]) {
                    messageField.placeholder = placeholders[service];
                }
            });
        }
    }

    // Initialize all contact form functionality
    initFormValidation();
    initAutoSave();
    initPhoneFormatting();
    initCharacterCounter();
    initServiceCustomization();

    // FAQ toggle functionality
    window.toggleFAQ = function(faqId) {
        const faq = document.getElementById(faqId);
        const icon = document.getElementById(faqId + '-icon');
        
        if (faq && icon) {
            if (faq.classList.contains('hidden')) {
                // Close all other FAQs
                document.querySelectorAll('[id^="faq"]:not([id$="-icon"])').forEach(otherFaq => {
                    if (otherFaq !== faq) {
                        otherFaq.classList.add('hidden');
                        const otherIcon = document.getElementById(otherFaq.id + '-icon');
                        if (otherIcon) {
                            otherIcon.style.transform = 'rotate(0deg)';
                        }
                    }
                });
                
                // Open current FAQ
                faq.classList.remove('hidden');
                icon.style.transform = 'rotate(180deg)';
            } else {
                faq.classList.add('hidden');
                icon.style.transform = 'rotate(0deg)';
            }
        }
    };

    // Contact form analytics (if needed)
    function trackFormInteraction(action, field = '') {
        // Add analytics tracking here
        console.log(`Form interaction: ${action}${field ? ' - ' + field : ''}`);
    }

    // Track form field interactions
    contactForm.addEventListener('focus', (e) => {
        if (e.target.name) {
            trackFormInteraction('field_focus', e.target.name);
        }
    }, true);

    contactForm.addEventListener('blur', (e) => {
        if (e.target.name) {
            trackFormInteraction('field_blur', e.target.name);
        }
    }, true);
});