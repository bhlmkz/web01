// Simple animation on scroll or button click
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'scale(1.05)';
        button.style.transition = '0.3s';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'scale(1)';
    });
});

// Momkin t-zid hna logic dyal shopping cart ila bghiti
console.log("Cafena Template Loaded!");