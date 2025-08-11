// Common JavaScript functions for the website

// Utility function to ensure all elements maintain their size
function maintainElementSizes() {
    const frameElements = document.querySelectorAll('.frame > *');
    frameElements.forEach(element => {
        element.style.flexShrink = '0';
    });
}

// Function to handle dynamic content loading
function loadDynamicContent() {
    // Placeholder for dynamic content loading
    console.log('Dynamic content loaded');
}

// Function to handle responsive behavior
function handleResponsive() {
    const frame = document.querySelector('.frame');
    if (frame) {
        // Ensure frame stays centered
        frame.style.margin = '0 auto';
    }
}

// Initialize common functionality
document.addEventListener('DOMContentLoaded', function() {
    maintainElementSizes();
    loadDynamicContent();
    handleResponsive();
});

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        maintainElementSizes,
        loadDynamicContent,
        handleResponsive
    };
}

