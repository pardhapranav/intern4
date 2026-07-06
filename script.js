// Grab the elements from the HTML
const inputArea = document.getElementById('inputArea');
const terminalStream = document.getElementById('terminalStream');

// Listen for keys pressed inside the text area
inputArea.addEventListener('keydown', (event) => {
    let keyProcessed = event.key;

    // Clean up the formatting for visual display in the mock terminal
    if (keyProcessed === 'Enter') {
        keyProcessed = '\n';
    } else if (keyProcessed === 'Spacebar' || keyProcessed === ' ') {
        keyProcessed = ' ';
    } else if (keyProcessed.length > 1) {
        // Wrap special keys like 'Shift' or 'Backspace' in brackets
        keyProcessed = ` [${keyProcessed.toUpperCase()}] `;
    }

    // Instantly append the text to the visual terminal box
    terminalStream.innerText += keyProcessed;
    
    // Auto-scroll downward so the newest text is always visible
    terminalStream.scrollTop = terminalStream.scrollHeight; 
});