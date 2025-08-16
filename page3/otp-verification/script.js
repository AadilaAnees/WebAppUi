// Timer functionality
let timeLeft = 21; // 21 seconds
let timerInterval;

function startTimer() {
    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const timerElement = document.querySelector('.timer');
    if (timerElement) {
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
}

// OTP Input functionality
function setupOTPInputs() {
    const inputs = document.querySelectorAll('.otp-input');
    const verifyButton = document.querySelector('.verify-button');

    inputs.forEach((input, index) => {
        if (index === 0) {
            input.focus();
        }
        
        input.addEventListener('input', (e) => {
            const value = e.target.value;
            if (!/^\d$/.test(value)) {
                e.target.value = '';
                return;
            }
            if (value && index < inputs.length - 1) {
                inputs[index + 1].focus();
            }
            checkAllInputsFilled();
        });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !input.value && index > 0) {
                inputs[index - 1].focus();
            }
        });

        input.addEventListener('paste', (e) => {
            e.preventDefault();
            const pastedData = e.clipboardData.getData('text');
            const digits = pastedData.replace(/\D/g, '').slice(0, 6);
            digits.split('').forEach((digit, i) => {
                if (inputs[i]) {
                    inputs[i].value = digit;
                }
            });
            const nextFocusIndex = digits.length < inputs.length ? digits.length : inputs.length - 1;
            inputs[nextFocusIndex].focus();
            checkAllInputsFilled();
        });
    });
    checkAllInputsFilled();
}

// Function to check if all inputs are filled
function checkAllInputsFilled() {
    const inputs = document.querySelectorAll('.otp-input');
    const verifyButton = document.querySelector('.verify-button');
    const allFilled = Array.from(inputs).every(input => input.value.length === 1);
    verifyButton.disabled = !allFilled;
    verifyButton.style.opacity = allFilled ? '1' : '0.6';
}

// Verify OTP function
function verifyOTP() {
    const inputs = document.querySelectorAll('.otp-input');
    const enteredOTP = Array.from(inputs).map(input => input.value).join('');
    const storedOTP = localStorage.getItem('generatedOTP');

    if (enteredOTP !== storedOTP) {
        alert('Incorrect OTP. Please try again.');
        return;
    }

    const button = document.querySelector('.verify-button');
    const originalText = button.textContent;
    button.textContent = 'Verifying...';
    button.disabled = true;

    setTimeout(() => {
        window.location.href = 'otp-success.html';
        button.textContent = originalText;
        button.disabled = false;
    }, 1500);
}

// Function to display the phone number from localStorage
function displayPhoneNumber() {
    const phoneNumber = localStorage.getItem('phoneNumber');
    const displayElement = document.getElementById('phone-number-display');
    if (displayElement) {
        displayElement.textContent = phoneNumber ? phoneNumber : 'your number';
    }
}

// Function for the 'Login Now' button on the success page
function loginNow() {
    console.log('Redirecting to login...');
    window.location.href = 'register/index.html'; 
}

// Function to initialize the page
function initializePage() {
    if (window.location.pathname.includes('otp-verification.html')) {
        startTimer();
        setupOTPInputs();
        displayPhoneNumber();
        const verifyButton = document.querySelector('.verify-button');
        verifyButton.addEventListener('click', verifyOTP);
    }
    
    if (window.location.pathname.includes('otp-success.html')) {
        setTimeout(() => {
            showSuccessModal();
            displaySuccessNumber();
        }, 500);
    }
}

function displaySuccessNumber() {
    const phoneNumber = localStorage.getItem('phoneNumber');
    const successDescription = document.querySelector('.success-description');
    if (successDescription && phoneNumber) {
        successDescription.textContent = `Congratulations! your account has been verified. The verified number is ${phoneNumber}. We hope you enjoy it!"`;
    }
}

// Show success modal
function showSuccessModal() {
    const overlay = document.querySelector('.overlay');
    const bottomSheet = document.querySelector('.bottom-sheet');
    if (overlay && bottomSheet) {
        overlay.classList.add('animate');
        bottomSheet.classList.add('animate');
        overlay.style.display = 'block';
        bottomSheet.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

// Hide success modal
function hideSuccessModal() {
    const overlay = document.querySelector('.overlay');
    const bottomSheet = document.querySelector('.bottom-sheet');
    if (overlay && bottomSheet) {
        overlay.style.display = 'none';
        bottomSheet.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

document.addEventListener('DOMContentLoaded', initializePage);

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        clearInterval(timerInterval);
    } else {
        if (timeLeft > 0) {
            startTimer();
        }
    }
});

window.addEventListener('beforeunload', () => {
    clearInterval(timerInterval);
});