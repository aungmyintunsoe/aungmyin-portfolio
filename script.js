

// 1. Make "Say hi" button work
const contactBtn = document.getElementById('contact-btn-1');
const contactMessage = document.getElementById('contact-message');

contactBtn.addEventListener('click', function() {
    const greetings = [
        "Hello! Thanks for visiting my site! 👋",
        "Hey there! Hope you like my portfolio! 😊",
        "Hi! I'm learning web development! 🚀",
        "Greetings! This button works with JavaScript! 💻"
    ];
    
    // Pick random greeting
    const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
    contactMessage.textContent = randomGreeting;
    
    // Bonus: Change button color temporarily
    contactBtn.style.backgroundColor = '#f07306';
    setTimeout(() => {
        contactBtn.style.backgroundColor = '#333333';
    }, 300);
});

// 2. Make project dropdowns work
const projectButtons = document.querySelectorAll('.project-btn');

projectButtons.forEach(button => {
    button.addEventListener('click', function() {
        const description = this.nextElementSibling;
        
        // Toggle CSS class instead of inline styles
        if (description.classList.contains('open')) {
            description.classList.remove('open');
            this.textContent = this.textContent.replace('-', '+');
        } else {
            description.classList.add('open');
            this.textContent = this.textContent.replace('+', '-');
        }
    });
});