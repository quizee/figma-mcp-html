// Common Editor Functionality
document.addEventListener('DOMContentLoaded', function() {
    const saveButton = document.getElementById('saveButton');
    const imageUpload = document.getElementById('imageUpload');
    let currentImageElement = null;

    /**
     * Generates dotted letter elements inside a container.
     * @param {HTMLElement} container - The container for the dotted text.
     * @param {string} text - The text to generate.
     * @param {string} textClass - The CSS class for the letter element.
     */
    function generateDottedText(container, text, textClass) {
        container.innerHTML = ''; // Clear previous content
        const words = text.split(' ');

        words.forEach((word, index) => {
            if (word.length === 0) return;

            const group = document.createElement('div');
            group.className = 'keyword-group';

            for (const char of word) {
                const dotLetter = document.createElement('div');
                dotLetter.className = 'dot-letter';

                const dots = document.createElement('div');
                dots.className = 'dots-secondary';

                const letter = document.createElement('div');
                letter.className = textClass;
                
                // For letter-text-pretendard, wrap in p tag
                if (textClass === 'letter-text-pretendard') {
                    const pTag = document.createElement('p');
                    pTag.textContent = char;
                    letter.appendChild(pTag);
                } else {
                    letter.textContent = char;
                }

                dotLetter.appendChild(dots);
                dotLetter.appendChild(letter);
                group.appendChild(dotLetter);
            }
            container.appendChild(group);
        });
    }

    /**
     * Initializes all dynamic keyword elements on the page.
     */
    function initDynamicKeywords() {
        document.querySelectorAll('.keyword').forEach(container => {
            // Get initial text from existing elements
            const letters = container.querySelectorAll('.letter-text, .letter-text-pretendard');
            const initialText = Array.from(letters).map(letter => {
                return letter.textContent || letter.querySelector('p')?.textContent || '';
            }).join('');
            
            // Determine text class
            const existingLetter = container.querySelector('.letter-text, .letter-text-pretendard');
            const textClass = existingLetter ? existingLetter.className : 'letter-text';
            
            // Store initial data
            container.dataset.text = initialText;
            container.dataset.textClass = textClass;
            container.classList.add('dynamic-keyword');
            
            // Generate initial dotted text
            generateDottedText(container, initialText, textClass);

            // Add click event for editing
            container.addEventListener('click', () => editDynamicKeyword(container));
        });
    }

    /**
     * Switches a dynamic keyword container to an input field for editing.
     * @param {HTMLElement} container - The dynamic keyword container to edit.
     */
    function editDynamicKeyword(container) {
        if (container.querySelector('input')) return; // Already in edit mode

        const currentText = container.dataset.text;
        const textClass = container.dataset.textClass;
        
        const input = document.createElement('input');
        input.type = 'text';
        input.value = currentText;
        input.className = 'dynamic-keyword-input';
        
        // Apply similar font style for better user experience
        const letterStyle = window.getComputedStyle(document.querySelector(`.${textClass}`) || document.body);
        input.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.95);
            border: 2px dashed var(--color-accent);
            padding: 10px;
            font-family: ${letterStyle.fontFamily};
            font-size: ${parseInt(letterStyle.fontSize) * 0.3}px;
            font-weight: ${letterStyle.fontWeight};
            color: ${letterStyle.color};
            text-align: center;
            z-index: 1000;
            border-radius: 5px;
        `;
        
        container.style.position = 'relative';
        container.appendChild(input);
        input.focus();
        input.select();

        const saveChanges = () => {
            const newText = input.value.trim();
            container.dataset.text = newText;
            generateDottedText(container, newText, textClass);
            // Remove event listeners to prevent memory leaks
            input.removeEventListener('blur', saveChanges);
            input.removeEventListener('keydown', handleKeydown);
        };

        const handleKeydown = (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                saveChanges();
            } else if (e.key === 'Escape') {
                // Revert to original text
                generateDottedText(container, currentText, textClass);
                input.removeEventListener('blur', saveChanges);
                input.removeEventListener('keydown', handleKeydown);
            }
        };

        input.addEventListener('blur', saveChanges);
        input.addEventListener('keydown', handleKeydown);
    }

    // --- Image Editing ---
    document.querySelectorAll('.editable-image').forEach(img => {
        img.addEventListener('click', function() {
            currentImageElement = this;
            imageUpload.click();
        });
    });

    imageUpload.addEventListener('change', function(event) {
        if (event.target.files && event.target.files[0] && currentImageElement) {
            const reader = new FileReader();
            reader.onload = function(e) {
                currentImageElement.src = e.target.result;
            };
            reader.readAsDataURL(event.target.files[0]);
        }
    });

    // --- Save Functionality ---
    saveButton.addEventListener('click', function() {
        const savedData = {};
        
        document.querySelectorAll('[data-id]').forEach(el => {
            const id = el.getAttribute('data-id');
            let content;

            if (el.classList.contains('editable-image')) {
                content = el.src;
            } else if (el.classList.contains('dynamic-keyword')) {
                content = el.dataset.text; // Get text from data attribute for dynamic keywords
            } else {
                content = el.innerText;
            }
            
            savedData[id] = content;
        });

        console.log("저장된 데이터:", JSON.stringify(savedData, null, 2));
        alert('변경 내용이 브라우저의 개발자 콘솔에 저장(출력)되었습니다. (F12를 눌러 확인)');
    });

    // Initialize the page
    initDynamicKeywords();
});
