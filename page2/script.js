// Online Pradeshiya Sabha Welcome Screen JavaScript

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initializeApp();
});

// Initialize application
function initializeApp() {
    // Add smooth animations
    addAnimations();

    // Add interactive elements
    addInteractivity();

    // Add accessibility features
    addAccessibility();

    console.log('Online Pradeshiya Sabha app initialized successfully!');
}

// Add smooth entrance animations
function addAnimations() {
    const bottomSheet = document.querySelector('.bottom-sheet');
    const notificationBell = document.querySelector('.notification-bell');
    const titleDesc = document.querySelector('.title-desc');
    const getStartedBtn = document.querySelector('.get-started-btn');

    // Initial states
    bottomSheet.style.transform = 'translateY(100%)';
    bottomSheet.style.opacity = '0';

    notificationBell.style.transform = 'scale(0)';
    notificationBell.style.opacity = '0';

    titleDesc.style.transform = 'translateY(20px)';
    titleDesc.style.opacity = '0';

    getStartedBtn.style.transform = 'translateY(20px)';
    getStartedBtn.style.opacity = '0';

    // Animate entrance
    setTimeout(() => {
        bottomSheet.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        bottomSheet.style.transform = 'translateY(0)';
        bottomSheet.style.opacity = '1';
    }, 100);

    setTimeout(() => {
        notificationBell.style.transition = 'all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        notificationBell.style.transform = 'scale(1)';
        notificationBell.style.opacity = '1';
    }, 400);

    setTimeout(() => {
        titleDesc.style.transition = 'all 0.5s ease-out';
        titleDesc.style.transform = 'translateY(0)';
        titleDesc.style.opacity = '1';
    }, 600);

    setTimeout(() => {
        getStartedBtn.style.transition = 'all 0.5s ease-out';
        getStartedBtn.style.transform = 'translateY(0)';
        getStartedBtn.style.opacity = '1';
    }, 800);
}

// Add interactive functionality
function addInteractivity() {
    const pradeshiyaSabhaDropdown = document.getElementById('pradeshiya-sabha-dropdown');
    const getStartedBtn = document.querySelector('.get-started-btn');
    
    // Dropdown change handler
    if (pradeshiyaSabhaDropdown) {
        pradeshiyaSabhaDropdown.addEventListener('change', function() {
            const selectedValue = this.value;
            if (selectedValue) {
                getStartedBtn.disabled = false;
                getStartedBtn.style.backgroundColor = '#4A68FF';
                getStartedBtn.style.cursor = 'pointer';
            } else {
                getStartedBtn.disabled = true;
                getStartedBtn.style.backgroundColor = '#9CA3AF';
                getStartedBtn.style.cursor = 'not-allowed';
            }
        });
    }

    // Get Started button interaction
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', function() {
            handleGetStarted();
        });

        // Add ripple effect
        getStartedBtn.addEventListener('mousedown', function(e) {
            if (!this.disabled) {
                createRipple(e, this);
            }
        });
    }
}

// Handle Get Started button click
function handleGetStarted() {
    const getStartedBtn = document.querySelector('.get-started-btn');
    const pradeshiyaSabhaDropdown = document.getElementById('pradeshiya-sabha-dropdown');
    const selectedDivision = pradeshiyaSabhaDropdown.value;

    if (selectedDivision) {
        // Add loading state
        getStartedBtn.style.background = '#3A58EF';
        getStartedBtn.innerHTML = '<span style="display: inline-block; animation: spin 1s linear infinite;">⟳</span> Loading...';
        getStartedBtn.disabled = true;

        // Simulate navigation after 2 seconds
        setTimeout(() => {
            // Navigate to the dashboard page
            window.location.href = '../page3/page3.html';
        }, 2000);
    } else {
        alert('Please select a Pradeshiya Sabha Division.');
    }
}

// Create ripple effect for button
function createRipple(event, button) {
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');

    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
        ripple.remove();
    }

    button.appendChild(circle);

    // Add ripple styles
    circle.style.position = 'absolute';
    circle.style.borderRadius = '50%';
    circle.style.transform = 'scale(0)';
    circle.style.animation = 'ripple-animation 0.6s linear';
    circle.style.backgroundColor = 'rgba(255, 255, 255, 0.3)';

    setTimeout(() => {
        circle.remove();
    }, 600);
}

// Add accessibility features
function addAccessibility() {
    const pradeshiyaSabhaDropdown = document.getElementById('pradeshiya-sabha-dropdown');
    const getStartedBtn = document.querySelector('.get-started-btn');
    
    // Add ARIA labels
    if (pradeshiyaSabhaDropdown) {
        pradeshiyaSabhaDropdown.setAttribute('aria-label', 'Select your Pradeshiya Sabha Division');
    }

    if (getStartedBtn) {
        getStartedBtn.setAttribute('aria-label', 'Get started with Online Pradeshiya Sabha services');
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes fadeInOut {
        0%, 100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
        10%, 90% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    }
`;
document.head.appendChild(style);

// Initial state: disable the button
document.addEventListener('DOMContentLoaded', () => {
    const getStartedBtn = document.querySelector('.get-started-btn');
    getStartedBtn.disabled = true;
    getStartedBtn.style.backgroundColor = '#9CA3AF';
    getStartedBtn.style.cursor = 'not-allowed';
});