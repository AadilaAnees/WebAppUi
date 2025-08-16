// Registration form functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize form functionality
    initializeForm();
});

function initializeForm() {
    // Add input validation and formatting
    const inputs = document.querySelectorAll('.form-input');
    
    inputs.forEach(input => {
        // Add focus/blur effects
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.01)';
            this.parentElement.style.transition = 'transform 0.2s ease';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
        
        // Handle specific input types
        if (input.placeholder === 'DD | MM | YYYY') {
            formatDateInput(input);
        }
        
        if (input.placeholder === 'Enter your phone number') {
            formatNICInput(input);
        }
        
        if (input.placeholder === 'Choose Location on Map') {
            handleAddressInput(input);
        }
    });
}

function formatDateInput(input) {
    input.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, ''); // Remove non-digits
        
        if (value.length >= 2) {
            value = value.substring(0, 2) + ' | ' + value.substring(2);
        }
        if (value.length >= 7) {
            value = value.substring(0, 7) + ' | ' + value.substring(7, 11);
        }
        
        e.target.value = value;
    });
    
    input.addEventListener('keydown', function(e) {
        // Allow backspace, delete, tab, escape, enter
        if ([8, 9, 27, 13, 46].indexOf(e.keyCode) !== -1 ||
            // Allow Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
            (e.keyCode === 65 && e.ctrlKey === true) ||
            (e.keyCode === 67 && e.ctrlKey === true) ||
            (e.keyCode === 86 && e.ctrlKey === true) ||
            (e.keyCode === 88 && e.ctrlKey === true)) {
            return;
        }
        // Ensure that it is a number and stop the keypress
        if ((e.shiftKey || (e.keyCode < 48 || e.keyCode > 57)) && (e.keyCode < 96 || e.keyCode > 105)) {
            e.preventDefault();
        }
    });
}

function formatNICInput(input) {
    input.addEventListener('input', function(e) {
        let value = e.target.value.replace(/[^0-9Vv]/g, ''); // Allow only numbers and V/v
        
        // Format old NIC (9 digits + V) or new NIC (12 digits)
        if (value.length <= 12) {
            e.target.value = value.toUpperCase();
        } else {
            e.target.value = value.substring(0, 12);
        }
    });
}

function handleAddressInput(input) {
    // Add click handler for location selection
    input.addEventListener('click', function() {
        // In a real app, this would open a map picker
        showLocationPicker();
    });
    
    // Make the location icon clickable
    const locationIcon = input.parentElement.querySelector('.location-icon');
    if (locationIcon) {
        locationIcon.addEventListener('click', function() {
            showLocationPicker();
        });
        locationIcon.style.cursor = 'pointer';
    }
}

function showLocationPicker() {
    // Simulate location picker - in real app this would open a map
    alert('Location picker would open here. This would typically integrate with Google Maps or similar service.');
}

function goBack() {
    // Handle back button click
    if (window.history.length > 1) {
        window.history.back();
    } else {
        // If no history, you might want to redirect to a specific page
        window.location.href = '/';
    }
}

function registerUser() {
    // Get form values
    const fullName = document.querySelector('input[placeholder="Enter your name"]').value.trim();
    const nicNumber = document.querySelector('input[placeholder="Enter your phone number"]').value.trim();
    const address = document.querySelector('input[placeholder="Choose Location on Map"]').value.trim();
    const dateOfBirth = document.querySelector('input[placeholder="DD | MM | YYYY"]').value.trim();
    
    // Basic validation
    const errors = [];
    
    if (!fullName) {
        errors.push('Full Name is required');
    }
    
    if (!nicNumber) {
        errors.push('NIC Number is required');
    } else if (!validateNIC(nicNumber)) {
        errors.push('Please enter a valid NIC number');
    }
    
    if (!address) {
        errors.push('Address is required');
    }
    
    if (!dateOfBirth) {
        errors.push('Date of Birth is required');
    } else if (!validateDate(dateOfBirth)) {
        errors.push('Please enter a valid date in DD | MM | YYYY format');
    }
    
    if (errors.length > 0) {
        alert('Please fix the following errors:\n\n' + errors.join('\n'));
        return;
    }
    
    // Show loading state
    const button = document.querySelector('.register-button');
    const originalText = button.textContent;
    button.textContent = 'Registering...';
    button.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
        
        // In a real app, this would make an API call
        alert('Registration successful! Welcome to Pradeshiya Sabha services.');
        
        // Reset form or redirect
        // resetForm();
    }, 2000);
}

function validateNIC(nic) {
    // Basic NIC validation for Sri Lankan format
    const oldNICPattern = /^[0-9]{9}[Vv]$/;
    const newNICPattern = /^[0-9]{12}$/;
    
    return oldNICPattern.test(nic) || newNICPattern.test(nic);
}

function validateDate(dateStr) {
    // Validate DD | MM | YYYY format
    const parts = dateStr.split(' | ');
    if (parts.length !== 3) return false;
    
    const day = parseInt(parts[0]);
    const month = parseInt(parts[1]);
    const year = parseInt(parts[2]);
    
    if (day < 1 || day > 31) return false;
    if (month < 1 || month > 12) return false;
    if (year < 1900 || year > new Date().getFullYear()) return false;
    
    // Create date object and check if it's valid
    const date = new Date(year, month - 1, day);
    return date.getDate() === day && 
           date.getMonth() === month - 1 && 
           date.getFullYear() === year;
}

function resetForm() {
    const inputs = document.querySelectorAll('.form-input');
    inputs.forEach(input => {
        input.value = '';
    });
}

// Add smooth animations
function addSmoothAnimations() {
    const formGroups = document.querySelectorAll('.form-group');
    
    formGroups.forEach((group, index) => {
        group.style.opacity = '0';
        group.style.transform = 'translateY(20px)';
        group.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        setTimeout(() => {
            group.style.opacity = '1';
            group.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Initialize animations when page loads
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(addSmoothAnimations, 100);
});