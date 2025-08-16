document.addEventListener('DOMContentLoaded', function() {
    // Get form elements
    const phoneInput = document.querySelector('.phone-input');
    const nextButton = document.querySelector('.next-button');
    const backButton = document.querySelector('.back-button');

    // Phone number validation
    function validatePhoneNumber(phoneNumber) {
        const cleanNumber = phoneNumber.replace(/\D/g, '');
        return cleanNumber.length >= 10;
    }

    // Format phone number as user types
    function formatPhoneNumber(value) {
        const phoneNumber = value.replace(/\D/g, '');
        if (phoneNumber.length <= 10) {
            return phoneNumber;
        }
        return phoneNumber.slice(0, 10);
    }

    // A new function to generate and display the OTP
    function generateAndShowOTP() {
        // Generate a random 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        
        // Store the OTP in localStorage for the next page to verify
        localStorage.setItem('generatedOTP', otp);

        // Display the OTP to the user. This is for demonstration purposes.
        alert(`Your OTP for verification is: ${otp}`);
    }

    // Handle next button click
    function handleNext() {
        const phoneNumber = phoneInput.value.trim();

        if (!validatePhoneNumber(phoneNumber)) {
            alert('Please enter a valid phone number');
            phoneInput.focus();
            return;
        }

        // Store the phone number in localStorage
        localStorage.setItem('phoneNumber', phoneNumber);

        // Add a loading state to the button
        nextButton.innerHTML = 'Loading...';
        nextButton.disabled = true;
        nextButton.style.opacity = '0.7';

        // Call the function to generate and display the OTP
        generateAndShowOTP();

        // Simulate API call delay and then navigate
        setTimeout(() => {
            // Correct path: go up one directory, then into the otp-verification folder
            window.location.href = 'otp-verification/otp-verification.html';
        }, 1500);
    }

    // Handle back button click
    backButton.addEventListener('click', function() {
        if (confirm('Are you sure you want to go back?')) {
            window.history.back();
        }
    });

    // Handle Enter key press in input
    phoneInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleNext();
        }
    });
    
    // Initial validation check
    if (phoneInput.value.trim()) {
        const isValid = validatePhoneNumber(phoneInput.value);
        nextButton.disabled = !isValid;
        nextButton.style.opacity = isValid ? '1' : '0.6';
    } else {
        nextButton.disabled = true;
        nextButton.style.opacity = '0.6';
    }

    // Listen for input changes to enable/disable the button
    phoneInput.addEventListener('input', function(e) {
        const formattedNumber = formatPhoneNumber(e.target.value);
        e.target.value = formattedNumber;
        const isValid = validatePhoneNumber(formattedNumber);
        nextButton.disabled = !isValid;
        nextButton.style.opacity = isValid ? '1' : '0.6';
    });

    // Attach the handleNext function to the next button's click event
    nextButton.addEventListener('click', handleNext);
});