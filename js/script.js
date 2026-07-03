// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;

        e.preventDefault();
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });

        const navLinks = document.querySelector('.nav-links');
        const menuToggle = document.querySelector('.menu-toggle');
        navLinks?.classList.remove('active');
        menuToggle?.setAttribute('aria-expanded', 'false');
    });
});

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle?.addEventListener('click', function() {
    if (!navLinks) return;

    const isOpen = navLinks.classList.toggle('active');
    this.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

// Form submission handler
document.querySelector('.contact-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('¡Gracias por tu interés! Por ahora, comunícate al teléfono indicado para recibir más información.');
    this.reset();
});

// Header background change on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255,255,255,0.98)';
    } else {
        header.style.background = '#fff';
    }
});
