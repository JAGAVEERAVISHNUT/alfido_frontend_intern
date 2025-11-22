// Function to generate a random color
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Function to change background color
function changeBackgroundColor() {
    const randomColor = getRandomColor();
    document.body.style.backgroundColor = randomColor;
    
    // Update color code display
    document.getElementById('colorCode').textContent = randomColor;
    
    // Enable copy button
    document.getElementById('copyButton').disabled = false;
}

// Function to copy color code to clipboard
function copyColorCode() {
    const colorCode = document.getElementById('colorCode').textContent;
    
    navigator.clipboard.writeText(colorCode).then(() => {
        const copyButton = document.getElementById('copyButton');
        const originalText = copyButton.textContent;
        
        // Change button text temporarily
        copyButton.textContent = 'Copied!';
        setTimeout(() => {
            copyButton.textContent = originalText;
        }, 2000);
    }).catch(() => {
        alert('Failed to copy color code');
    });
}

// Event listener for color change button
document.getElementById('colorButton').addEventListener('click', changeBackgroundColor);

// Event listener for copy button
document.getElementById('copyButton').addEventListener('click', copyColorCode);

// Initialize with a random color on page load
window.addEventListener('load', () => {
    changeBackgroundColor();
});
