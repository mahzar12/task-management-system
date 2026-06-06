// ============================================
// Authentication Module
// ============================================

const API_URL = 'http://localhost:5000/api';

// Dark Mode Setup
const themeToggle = document.getElementById('themeToggle');
const darkMode = localStorage.getItem('darkMode') === 'true';

if (darkMode) {
    document.body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
    themeToggle.textContent = isDark ? '☀️' : '🌙';
});

// ============================================
// Form Toggle Functions
// ============================================

function toggleForm(e) {
    e.preventDefault();
    const loginBox = document.getElementById('loginBox');
    const registerBox = document.getElementById('registerBox');
    const forgotBox = document.getElementById('forgotPasswordBox');

    loginBox.classList.toggle('hidden');
    registerBox.classList.toggle('hidden');
    forgotBox.classList.add('hidden');
}

document.getElementById('forgotLink').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('loginBox').classList.add('hidden');
    document.getElementById('forgotPasswordBox').classList.remove('hidden');
});

// ============================================
// Password Toggle Functions
// ============================================

function setupPasswordToggle(toggleBtn, inputId) {
    toggleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const input = document.getElementById(inputId);
        const type = input.type === 'password' ? 'text' : 'password';
        input.type = type;
        toggleBtn.textContent = type === 'password' ? '👁️' : '👁️‍🗨️';
    });
}

setupPasswordToggle(document.getElementById('loginPasswordToggle'), 'loginPassword');
setupPasswordToggle(document.getElementById('registerPasswordToggle'), 'registerPassword');
setupPasswordToggle(document.getElementById('registerConfirmPasswordToggle'), 'registerConfirmPassword');

// ============================================
// Toast Notification
// ============================================

function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ============================================
// Login Form Validation & Submission
// ============================================

const loginForm = document.getElementById('loginForm');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const loginBtn = document.getElementById('loginBtn');
const rememberMe = document.getElementById('rememberMe');

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$|^[a-zA-Z0-9_]{3,}$/;
    return emailRegex.test(email);
}

function clearLoginErrors() {
    loginEmail.classList.remove('error');
    loginPassword.classList.remove('error');
    document.getElementById('loginEmailError').classList.remove('show');
    document.getElementById('loginPasswordError').classList.remove('show');
}

loginEmail.addEventListener('input', clearLoginErrors);
loginPassword.addEventListener('input', clearLoginErrors);

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearLoginErrors();

    const email = loginEmail.value.trim();
    const password = loginPassword.value;
    let isValid = true;

    if (!email) {
        document.getElementById('loginEmailError').textContent = 'Email is required';
        document.getElementById('loginEmailError').classList.add('show');
        loginEmail.classList.add('error');
        isValid = false;
    } else if (!validateEmail(email)) {
        document.getElementById('loginEmailError').textContent = 'Invalid email format';
        document.getElementById('loginEmailError').classList.add('show');
        loginEmail.classList.add('error');
        isValid = false;
    }

    if (!password) {
        document.getElementById('loginPasswordError').textContent = 'Password is required';
        document.getElementById('loginPasswordError').classList.add('show');
        loginPassword.classList.add('error');
        isValid = false;
    } else if (password.length < 6) {
        document.getElementById('loginPasswordError').textContent = 'Password must be at least 6 characters';
        document.getElementById('loginPasswordError').classList.add('show');
        loginPassword.classList.add('error');
        isValid = false;
    }

    if (!isValid) return;

    try {
        loginBtn.classList.add('loading');
        loginBtn.innerHTML = '<span class="spinner-inline"></span> Signing in...';

        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Login failed');
        }

        // Store token
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        if (rememberMe.checked) {
            localStorage.setItem('rememberEmail', email);
        }

        showToast('Login successful!', 'success');
        
        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        loginBtn.classList.remove('loading');
        loginBtn.innerHTML = 'Sign In';
    }
});

// Load remembered email
const rememberedEmail = localStorage.getItem('rememberEmail');
if (rememberedEmail) {
    loginEmail.value = rememberedEmail;
    rememberMe.checked = true;
}

// ============================================
// Register Form Validation & Submission
// ============================================

const registerForm = document.getElementById('registerForm');
const registerName = document.getElementById('registerName');
const registerEmail = document.getElementById('registerEmail');
const registerPassword = document.getElementById('registerPassword');
const registerConfirmPassword = document.getElementById('registerConfirmPassword');
const registerBtn = document.getElementById('registerBtn');
const passwordStrength = document.getElementById('passwordStrength');
const termsAgreement = document.getElementById('termsAgreement');

// Password strength indicator
registerPassword.addEventListener('input', () => {
    const password = registerPassword.value;

    if (password.length === 0) {
        passwordStrength.style.display = 'none';
        return;
    }

    passwordStrength.style.display = 'block';
    let strength = 0;

    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;

    const strengthLevel = document.getElementById('strengthLevel');
    const strengthText = strength <= 2 ? 'Weak' : strength <= 3 ? 'Medium' : 'Strong';
    strengthLevel.textContent = strengthText;

    passwordStrength.className = `password-strength ${strength <= 2 ? 'weak' : strength <= 3 ? 'medium' : 'strong'}`;
});

function clearRegisterErrors() {
    registerName.classList.remove('error');
    registerEmail.classList.remove('error');
    registerPassword.classList.remove('error');
    registerConfirmPassword.classList.remove('error');
    document.getElementById('registerNameError').classList.remove('show');
    document.getElementById('registerEmailError').classList.remove('show');
    document.getElementById('registerPasswordError').classList.remove('show');
    document.getElementById('registerConfirmPasswordError').classList.remove('show');
}

registerName.addEventListener('input', clearRegisterErrors);
registerEmail.addEventListener('input', clearRegisterErrors);
registerPassword.addEventListener('input', clearRegisterErrors);
registerConfirmPassword.addEventListener('input', clearRegisterErrors);

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearRegisterErrors();

    const name = registerName.value.trim();
    const email = registerEmail.value.trim();
    const password = registerPassword.value;
    const confirmPassword = registerConfirmPassword.value;
    let isValid = true;

    if (!name) {
        document.getElementById('registerNameError').textContent = 'Name is required';
        document.getElementById('registerNameError').classList.add('show');
        registerName.classList.add('error');
        isValid = false;
    } else if (name.length < 2) {
        document.getElementById('registerNameError').textContent = 'Name must be at least 2 characters';
        document.getElementById('registerNameError').classList.add('show');
        registerName.classList.add('error');
        isValid = false;
    }

    if (!email) {
        document.getElementById('registerEmailError').textContent = 'Email is required';
        document.getElementById('registerEmailError').classList.add('show');
        registerEmail.classList.add('error');
        isValid = false;
    } else if (!validateEmail(email)) {
        document.getElementById('registerEmailError').textContent = 'Invalid email format';
        document.getElementById('registerEmailError').classList.add('show');
        registerEmail.classList.add('error');
        isValid = false;
    }

    if (!password) {
        document.getElementById('registerPasswordError').textContent = 'Password is required';
        document.getElementById('registerPasswordError').classList.add('show');
        registerPassword.classList.add('error');
        isValid = false;
    } else if (password.length < 6) {
        document.getElementById('registerPasswordError').textContent = 'Password must be at least 6 characters';
        document.getElementById('registerPasswordError').classList.add('show');
        registerPassword.classList.add('error');
        isValid = false;
    }

    if (password !== confirmPassword) {
        document.getElementById('registerConfirmPasswordError').textContent = 'Passwords do not match';
        document.getElementById('registerConfirmPasswordError').classList.add('show');
        registerConfirmPassword.classList.add('error');
        isValid = false;
    }

    if (!termsAgreement.checked) {
        showToast('Please agree to the Terms & Conditions', 'error');
        isValid = false;
    }

    if (!isValid) return;

    try {
        registerBtn.classList.add('loading');
        registerBtn.innerHTML = '<span class="spinner-inline"></span> Creating account...';

        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password, confirmPassword })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Registration failed');
        }

        showToast('Account created successfully! Please sign in.', 'success');
        registerForm.reset();
        passwordStrength.style.display = 'none';

        // Switch to login form after 2 seconds
        setTimeout(() => {
            document.getElementById('registerBox').classList.add('hidden');
            document.getElementById('loginBox').classList.remove('hidden');
        }, 1500);
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        registerBtn.classList.remove('loading');
        registerBtn.innerHTML = 'Create Account';
    }
});

// ============================================
// Forgot Password Form
// ============================================

const forgotPasswordForm = document.getElementById('forgotPasswordForm');
const forgotEmail = document.getElementById('forgotEmail');
const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');

forgotPasswordForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = forgotEmail.value.trim();

    if (!email) {
        document.getElementById('forgotEmailError').textContent = 'Email is required';
        document.getElementById('forgotEmailError').classList.add('show');
        return;
    }

    try {
        forgotPasswordBtn.classList.add('loading');
        forgotPasswordBtn.innerHTML = '<span class="spinner-inline"></span> Sending...';

        const response = await fetch(`${API_URL}/auth/forgot-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to process forgot password');
        }

        showToast('Password reset link sent to your email!', 'success');
        forgotPasswordForm.reset();

        setTimeout(() => {
            document.getElementById('forgotPasswordBox').classList.add('hidden');
            document.getElementById('loginBox').classList.remove('hidden');
        }, 2000);
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        forgotPasswordBtn.classList.remove('loading');
        forgotPasswordBtn.innerHTML = 'Send Reset Link';
    }
});

// Check if user is already logged in
const token = localStorage.getItem('token');
if (token && window.location.pathname.endsWith('index.html')) {
    window.location.href = 'dashboard.html';
}
