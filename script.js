// Sticky Navbar on Scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '15px 8%';
        navbar.style.background = 'rgba(11, 11, 11, 0.95)';
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.padding = '25px 8%';
        navbar.style.background = 'rgba(11, 11, 11, 0.8)';
        navbar.style.boxShadow = 'none';
    }
});
// Mobile Hamburger Navigation & Auto-Close Mechanics
const hamburger = document.getElementById('hamburger-menu');
const navLinks = document.querySelector('.nav-links');

// Open/Close toggle via icon
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('toggle-active');
});

// 🔥 FIX: Menu automatically closes when clicking Home, Properties, Services, or Contact
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('toggle-active');
    });
});
