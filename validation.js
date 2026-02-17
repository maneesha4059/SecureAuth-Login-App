/* ========================================
   VALIDATION OBJECT & UTILITIES
   ======================================== */

// Object containing all validation logic and utilities
const ValidationManager = {
    // Email regex pattern for validation
    emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    
    // Password regex - at least 8 chars, 1 uppercase, 1 number, 1 special char
    passwordRegex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    
    // Phone regex - basic validation for phone numbers
    phoneRegex: /^[0-9\s\-\+\(\)]{7,}$/,
    
    // Name regex - only letters, spaces, and hyphens
    nameRegex: /^[a-zA-Z\s'-]{2,50}$/,

    // ========================================
    // EMAIL VALIDATION
    // ========================================
    /**
     * Validates email format
     * @param {string} email - Email address to validate
     * @returns {object} - {isValid: boolean, message: string}
     */
    validateEmail: function(email) {
        email = email.trim();
        
        if (!email) {
            return { isValid: false, message: 'Email is required' };
        }
        
        if (!this.emailRegex.test(email)) {
            return { isValid: false, message: 'Please enter a valid email address' };
        }
        
        if (email.length > 100) {
            return { isValid: false, message: 'Email must be less than 100 characters' };
        }
        
        return { isValid: true, message: '' };
    },

    // ========================================
    // PASSWORD VALIDATION
    // ========================================
    /**
     * Validates password strength
     * @param {string} password - Password to validate
     * @returns {object} - {isValid: boolean, message: string, strength: string}
     */
    validatePassword: function(password) {
        if (!password) {
            return { isValid: false, message: 'Password is required', strength: 'weak' };
        }
        
        if (password.length < 8) {
            return { isValid: false, message: 'Password must be at least 8 characters long', strength: 'weak' };
        }
        
        if (password.length > 50) {
            return { isValid: false, message: 'Password must be less than 50 characters', strength: 'weak' };
        }
        
        // Check password strength
        let strength = this.checkPasswordStrength(password);
        
        if (!this.passwordRegex.test(password)) {
            return { 
                isValid: false, 
                message: 'Password must contain uppercase, lowercase, number, and special character (@$!%*?&)',
                strength: strength 
            };
        }
        
        return { isValid: true, message: '', strength: strength };
    },

    /**
     * Calculates password strength level
     * @param {string} password - Password to check
     * @returns {string} - Strength level: 'weak', 'medium', 'strong'
     */
    checkPasswordStrength: function(password) {
        let strength = 0;
        
        // Check length
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        
        // Check character types
        if (/[a-z]/.test(password)) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[@$!%*?&]/.test(password)) strength++;
        
        if (strength <= 2) return 'weak';
        if (strength <= 4) return 'medium';
        return 'strong';
    },

    // ========================================
    // NAME VALIDATION
    // ========================================
    /**
     * Validates full name
     * @param {string} name - Full name to validate
     * @returns {object} - {isValid: boolean, message: string}
     */
    validateName: function(name) {
        name = name.trim();
        
        if (!name) {
            return { isValid: false, message: 'Full name is required' };
        }
        
        if (name.length < 2) {
            return { isValid: false, message: 'Name must be at least 2 characters long' };
        }
        
        if (!this.nameRegex.test(name)) {
            return { isValid: false, message: 'Name can only contain letters, spaces, hyphens, and apostrophes' };
        }
        
        return { isValid: true, message: '' };
    },

    // ========================================
    // PHONE VALIDATION
    // ========================================
    /**
     * Validates phone number (optional field)
     * @param {string} phone - Phone number to validate
     * @returns {object} - {isValid: boolean, message: string}
     */
    validatePhone: function(phone) {
        phone = phone.trim();
        
        // Phone is optional, so empty is valid
        if (!phone) {
            return { isValid: true, message: '' };
        }
        
        if (phone.length < 7) {
            return { isValid: false, message: 'Please enter a valid phone number' };
        }
        
        if (!this.phoneRegex.test(phone)) {
            return { isValid: false, message: 'Phone number can only contain digits, spaces, hyphens, +, ( )' };
        }
        
        return { isValid: true, message: '' };
    },

    // ========================================
    // PASSWORD MATCH VALIDATION
    // ========================================
    /**
     * Validates that two passwords match
     * @param {string} password - First password
     * @param {string} confirmPassword - Second password to compare
     * @returns {object} - {isValid: boolean, message: string}
     */
    validatePasswordMatch: function(password, confirmPassword) {
        if (!confirmPassword) {
            return { isValid: false, message: 'Please confirm your password' };
        }
        
        if (password !== confirmPassword) {
            return { isValid: false, message: 'Passwords do not match' };
        }
        
        return { isValid: true, message: '' };
    },

    // ========================================
    // CHECKBOX VALIDATION
    // ========================================
    /**
     * Validates that checkbox is checked
     * @param {boolean} isChecked - Checkbox state
     * @returns {object} - {isValid: boolean, message: string}
     */
    validateCheckbox: function(isChecked) {
        if (!isChecked) {
            return { isValid: false, message: 'You must agree to the terms' };
        }
        
        return { isValid: true, message: '' };
    }
};

/* ========================================
   DOM UTILITY FUNCTIONS
   ======================================== */

/**
 * Show error message in the DOM
 * @param {string} elementId - ID of error element
 * @param {string} message - Error message text
 */
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

/**
 * Hide error message in the DOM
 * @param {string} elementId - ID of error element
 */
function hideError(elementId) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
}

/**
 * Show success message
 * @param {string} elementId - ID of success message element
 * @param {string} message - Success message text
 */
function showSuccess(elementId, message) {
    const successElement = document.getElementById(elementId);
    if (successElement) {
        successElement.textContent = message;
        successElement.style.display = 'block';
    }
}

/**
 * Hide success message
 * @param {string} elementId - ID of success message element
 */
function hideSuccess(elementId) {
    const successElement = document.getElementById(elementId);
    if (successElement) {
        successElement.textContent = '';
        successElement.style.display = 'none';
    }
}

/**
 * Mark input field as valid
 * @param {HTMLElement} inputElement - Input element to mark valid
 */
function markInputValid(inputElement) {
    inputElement.classList.remove('error');
    inputElement.classList.add('success');
}

/**
 * Mark input field as invalid
 * @param {HTMLElement} inputElement - Input element to mark invalid
 */
function markInputInvalid(inputElement) {
    inputElement.classList.remove('success');
    inputElement.classList.add('error');
}

/**
 * Clear input field styling
 * @param {HTMLElement} inputElement - Input element to clear
 */
function clearInputStyling(inputElement) {
    inputElement.classList.remove('error', 'success');
}

/* ========================================
   PASSWORD VISIBILITY TOGGLE
   ======================================== */

/**
 * Initialize password visibility toggles
 */
function initPasswordToggles() {
    const toggleButtons = document.querySelectorAll('.toggle-password');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Find the associated input field
            const inputField = this.parentElement.querySelector('input');
            
            if (inputField) {
                if (inputField.type === 'password') {
                    inputField.type = 'text';
                    this.textContent = '👁️‍🗨️';
                } else {
                    inputField.type = 'password';
                    this.textContent = '👁️';
                }
            }
        });
    });
}

/* ========================================
   PASSWORD STRENGTH METER
   ======================================== */

/**
 * Update password strength meter display
 * @param {string} password - Password to evaluate
 */
function updatePasswordStrength(password) {
    const strengthMeter = document.getElementById('strengthMeter');
    const strengthText = document.getElementById('strengthText');
    
    if (!strengthMeter || !strengthText) return;
    
    const strength = ValidationManager.checkPasswordStrength(password);
    let percentage = 0;
    let color = '';
    let label = '';
    
    switch(strength) {
        case 'weak':
            percentage = 33;
            color = '#ef4444'; // red
            label = 'Weak';
            break;
        case 'medium':
            percentage = 66;
            color = '#f59e0b'; // orange
            label = 'Medium';
            break;
        case 'strong':
            percentage = 100;
            color = '#10b981'; // green
            label = 'Strong';
            break;
    }
    
    strengthMeter.style.width = percentage + '%';
    strengthMeter.style.background = color;
    strengthText.textContent = `Password strength: ${label}`;
    strengthText.style.color = color;
}

/* ========================================
   LOGIN FORM HANDLING
   ======================================== */

/**
 * Initialize login form event listeners and submission
 */
function initLoginForm() {
    const loginForm = document.getElementById('loginForm');
    
    if (!loginForm) return;
    
    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword');
    
    // Real-time validation on blur
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            const result = ValidationManager.validateEmail(this.value);
            if (result.isValid) {
                clearInputStyling(this);
                hideError('loginEmailError');
            } else {
                markInputInvalid(this);
                showError('loginEmailError', result.message);
            }
        });
        
        // Clear error on focus
        emailInput.addEventListener('focus', function() {
            hideError('loginEmailError');
            clearInputStyling(this);
        });
    }
    
    if (passwordInput) {
        passwordInput.addEventListener('blur', function() {
            if (this.value) {
                clearInputStyling(this);
                hideError('loginPasswordError');
            }
        });
        
        passwordInput.addEventListener('focus', function() {
            hideError('loginPasswordError');
            clearInputStyling(this);
        });
    }
    
    // Form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const email = emailInput.value;
        const password = passwordInput.value;
        let isValid = true;
        
        // Validate email
        let emailResult = ValidationManager.validateEmail(email);
        if (!emailResult.isValid) {
            markInputInvalid(emailInput);
            showError('loginEmailError', emailResult.message);
            isValid = false;
        } else {
            clearInputStyling(emailInput);
            hideError('loginEmailError');
        }
        
        // Validate password
        if (!password) {
            markInputInvalid(passwordInput);
            showError('loginPasswordError', 'Password is required');
            isValid = false;
        } else {
            clearInputStyling(passwordInput);
            hideError('loginPasswordError');
        }
        
        // If valid, proceed with login
        if (isValid) {
            // Simulate successful login
            showSuccess('loginSuccess', '✓ Login successful! Redirecting...');
            
            // Save login data to localStorage (for demo purposes)
            const rememberMe = document.getElementById('rememberMe').checked;
            if (rememberMe) {
                localStorage.setItem('rememberedEmail', email);
            }
            
            // Disable form during submission
            loginForm.classList.add('loading');
            loginForm.querySelectorAll('input, button').forEach(el => el.disabled = true);
            
            // Simulate API call with delay
            setTimeout(() => {
                // In a real app, this would be an API call
                console.log('Login attempt:', { email, password });
                
                // Reset form
                loginForm.reset();
                loginForm.classList.remove('loading');
                loginForm.querySelectorAll('input, button').forEach(el => el.disabled = false);
                
                // Redirect or update UI
                setTimeout(() => {
                    hideSuccess('loginSuccess');
                    // alert('Login successful! Welcome back, ' + email);
                }, 2000);
            }, 1500);
        }
    });
    
    // Pre-fill remembered email if available
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail && emailInput) {
        emailInput.value = rememberedEmail;
        document.getElementById('rememberMe').checked = true;
    }
}

/* ========================================
   SIGNUP FORM HANDLING
   ======================================== */

/**
 * Initialize signup form event listeners and submission
 */
function initSignupForm() {
    const signupForm = document.getElementById('signupForm');
    
    if (!signupForm) return;
    
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('signupEmail');
    const phoneInput = document.getElementById('phoneNumber');
    const passwordInput = document.getElementById('signupPassword');
    const confirmInput = document.getElementById('confirmPassword');
    const termsInput = document.getElementById('termsAgree');
    
    // ========================================
    // FULL NAME VALIDATION
    // ========================================
    if (fullNameInput) {
        fullNameInput.addEventListener('blur', function() {
            const result = ValidationManager.validateName(this.value);
            if (result.isValid) {
                clearInputStyling(this);
                hideError('nameError');
            } else {
                markInputInvalid(this);
                showError('nameError', result.message);
            }
        });
        
        fullNameInput.addEventListener('focus', function() {
            hideError('nameError');
            clearInputStyling(this);
        });
    }
    
    // ========================================
    // EMAIL VALIDATION
    // ========================================
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            const result = ValidationManager.validateEmail(this.value);
            if (result.isValid) {
                // In a real app, you would check if email already exists
                clearInputStyling(this);
                hideError('signupEmailError');
            } else {
                markInputInvalid(this);
                showError('signupEmailError', result.message);
            }
        });
        
        emailInput.addEventListener('focus', function() {
            hideError('signupEmailError');
            clearInputStyling(this);
        });
    }
    
    // ========================================
    // PHONE VALIDATION
    // ========================================
    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            const result = ValidationManager.validatePhone(this.value);
            if (result.isValid) {
                clearInputStyling(this);
                hideError('phoneError');
            } else {
                markInputInvalid(this);
                showError('phoneError', result.message);
            }
        });
        
        phoneInput.addEventListener('focus', function() {
            hideError('phoneError');
            clearInputStyling(this);
        });
    }
    
    // ========================================
    // PASSWORD VALIDATION WITH STRENGTH METER
    // ========================================
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            // Update password strength meter in real-time
            updatePasswordStrength(this.value);
        });
        
        passwordInput.addEventListener('blur', function() {
            const result = ValidationManager.validatePassword(this.value);
            if (result.isValid) {
                clearInputStyling(this);
                hideError('signupPasswordError');
            } else {
                markInputInvalid(this);
                showError('signupPasswordError', result.message);
            }
        });
        
        passwordInput.addEventListener('focus', function() {
            hideError('signupPasswordError');
            clearInputStyling(this);
        });
    }
    
    // ========================================
    // CONFIRM PASSWORD VALIDATION
    // ========================================
    if (confirmInput) {
        confirmInput.addEventListener('blur', function() {
            if (passwordInput) {
                const result = ValidationManager.validatePasswordMatch(passwordInput.value, this.value);
                if (result.isValid) {
                    clearInputStyling(this);
                    hideError('confirmPasswordError');
                } else {
                    markInputInvalid(this);
                    showError('confirmPasswordError', result.message);
                }
            }
        });
        
        confirmInput.addEventListener('focus', function() {
            hideError('confirmPasswordError');
            clearInputStyling(this);
        });
    }
    
    // ========================================
    // TERMS CHECKBOX VALIDATION
    // ========================================
    if (termsInput) {
        termsInput.addEventListener('change', function() {
            const result = ValidationManager.validateCheckbox(this.checked);
            if (result.isValid) {
                hideError('termsError');
            } else {
                showError('termsError', result.message);
            }
        });
    }
    
    // ========================================
    // FORM SUBMISSION
    // ========================================
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const fullName = fullNameInput.value;
        const email = emailInput.value;
        const phone = phoneInput.value;
        const password = passwordInput.value;
        const confirmPassword = confirmInput.value;
        const termsAgreed = termsInput.checked;
        
        let isValid = true;
        
        // Validate full name
        let nameResult = ValidationManager.validateName(fullName);
        if (!nameResult.isValid) {
            markInputInvalid(fullNameInput);
            showError('nameError', nameResult.message);
            isValid = false;
        } else {
            clearInputStyling(fullNameInput);
            hideError('nameError');
        }
        
        // Validate email
        let emailResult = ValidationManager.validateEmail(email);
        if (!emailResult.isValid) {
            markInputInvalid(emailInput);
            showError('signupEmailError', emailResult.message);
            isValid = false;
        } else {
            clearInputStyling(emailInput);
            hideError('signupEmailError');
        }
        
        // Validate phone (optional)
        let phoneResult = ValidationManager.validatePhone(phone);
        if (!phoneResult.isValid) {
            markInputInvalid(phoneInput);
            showError('phoneError', phoneResult.message);
            isValid = false;
        } else {
            clearInputStyling(phoneInput);
            hideError('phoneError');
        }
        
        // Validate password
        let passwordResult = ValidationManager.validatePassword(password);
        if (!passwordResult.isValid) {
            markInputInvalid(passwordInput);
            showError('signupPasswordError', passwordResult.message);
            isValid = false;
        } else {
            clearInputStyling(passwordInput);
            hideError('signupPasswordError');
        }
        
        // Validate password match
        let matchResult = ValidationManager.validatePasswordMatch(password, confirmPassword);
        if (!matchResult.isValid) {
            markInputInvalid(confirmInput);
            showError('confirmPasswordError', matchResult.message);
            isValid = false;
        } else {
            clearInputStyling(confirmInput);
            hideError('confirmPasswordError');
        }
        
        // Validate terms agreement
        let termsResult = ValidationManager.validateCheckbox(termsAgreed);
        if (!termsResult.isValid) {
            showError('termsError', termsResult.message);
            isValid = false;
        } else {
            hideError('termsError');
        }
        
        // If all valid, proceed with signup
        if (isValid) {
            showSuccess('signupSuccess', '✓ Account created successfully! Redirecting to login...');
            
            // Prepare user data
            const userData = {
                fullName: fullName,
                email: email,
                phone: phone,
                newsletter: document.getElementById('newsletter').checked,
                createdAt: new Date().toISOString()
            };
            
            // Save user data to localStorage (for demo purposes)
            let users = JSON.parse(localStorage.getItem('users')) || [];
            users.push(userData);
            localStorage.setItem('users', JSON.stringify(users));
            
            // Disable form during submission
            signupForm.classList.add('loading');
            signupForm.querySelectorAll('input, button').forEach(el => el.disabled = true);
            
            // Simulate API call with delay
            setTimeout(() => {
                // In a real app, this would be an API call
                console.log('Signup successful:', userData);
                
                // Reset form
                signupForm.reset();
                signupForm.classList.remove('loading');
                signupForm.querySelectorAll('input, button').forEach(el => el.disabled = false);
                
                // Redirect after delay
                setTimeout(() => {
                    hideSuccess('signupSuccess');
                    window.location.href = 'index.html';
                }, 2000);
            }, 1500);
        }
    });
}

/* ========================================
   DOCUMENT READY / INITIALIZATION
   ======================================== */

// Initialize when DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize password visibility toggles for all pages
    initPasswordToggles();
    
    // Initialize login form if on login page
    initLoginForm();
    
    // Initialize signup form if on signup page
    initSignupForm();
    
    // Console log for demonstration
    console.log('%c✓ Authentication App Loaded Successfully', 'color: #10b981; font-size: 14px; font-weight: bold;');
    console.log('%cFor demo purposes:', 'color: #6366f1; font-weight: bold;');
    console.log('%cPassword requirements: Min 8 chars, 1 uppercase, 1 number, 1 special char (@$!%*?&)', 'color: #64748b;');
});
