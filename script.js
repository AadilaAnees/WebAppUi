document.addEventListener('DOMContentLoaded', function() {
    const languageDropdown = document.getElementById('language-dropdown');
    const nextButton = document.querySelector('.next-button');

    // Add event listener to the dropdown
    languageDropdown.addEventListener('change', function() {
        const selectedValue = this.value;
        if (selectedValue) {
            // A language is selected, enable the button
            nextButton.disabled = false;
            nextButton.style.backgroundColor = '#4A68FF';
        } else {
            // No language selected, disable the button
            nextButton.disabled = true;
            nextButton.style.backgroundColor = '#9CA3AF';
        }
    });

    // Handle "Next" button click
    nextButton.addEventListener('click', function() {
        const selectedValue = languageDropdown.value;

        if (selectedValue) {
            // Check the selected language and navigate
            console.log('Language selected: ' + selectedValue);
            
            // Navigate to the next page
            window.location.href = 'page2/page2.html';
        } else {
            // Show prompt if no language is selected (though the button should be disabled)
            alert('Please select a language to proceed.');
        }
    });

    // Initial state: disable the button
    nextButton.disabled = true;
    nextButton.style.backgroundColor = '#9CA3AF';
});