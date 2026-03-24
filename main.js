// Simple interaction for the tea website
document.addEventListener('DOMContentLoaded', () => {
    const shopBtn = document.querySelector('.btn-shop');
    const productCards = document.querySelectorAll('.product-card');

    shopBtn.addEventListener('click', () => {
        alert('Welcome to Leaf & Steep! Our online store is launching soon.');
    });

    productCards.forEach(card => {
        card.addEventListener('click', () => {
            const productName = card.querySelector('h3').innerText;
            alert(`You selected: ${productName}. This blend is hand-picked for perfection.`);
        });
    });

    // Smooth scroll for nav links
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Contact form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = contactForm.querySelector('input').value;
            alert(`Thank you! We've added ${email} to our brewing list.`);
            contactForm.reset();
        });
    }
});
