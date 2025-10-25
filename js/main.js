// Main page JavaScript
document.addEventListener('DOMContentLoaded', () => {
    const newsletterForm = document.getElementById('newsletterForm');
    const searchInput = document.getElementById('searchInput');

    // Handle newsletter form submission
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        alert(`Thank you for subscribing with: ${email}`);
        e.target.reset();
    });

    // Search functionality
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        // In a real application, you would implement search functionality here
        // For now, we'll just redirect to the categories page with the search term
        if (e.key === 'Enter' && searchTerm) {
            window.location.href = `pages/categories.html?search=${encodeURIComponent(searchTerm)}`;
        }
    });

    // Add smooth scroll animation for the hero CTA button
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.addEventListener('click', (e) => {
        e.preventDefault();
        const href = ctaButton.getAttribute('href');
        window.location.href = href;
    });

    // Add hover animations for quick link cards
    const quickLinkCards = document.querySelectorAll('.quick-link-card');
    quickLinkCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
});