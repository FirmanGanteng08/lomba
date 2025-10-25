// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 800,
    once: true
});

// Handle newsletter form submission
const newsletterForm = document.getElementById('newsletterForm');
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        name: e.target.querySelector('input[type="text"]').value,
        email: e.target.querySelector('input[type="email"]').value,
        genre: e.target.querySelector('select').value
    };

    // In a real application, you would send this data to a server
    // For now, we'll just show a success message
    alert(`Thank you ${formData.name}! You've successfully subscribed to our newsletter.`);
    e.target.reset();
});

// Search functionality
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const searchTerm = e.target.value;
        // Redirect to categories page with search term
        window.location.href = `pages/categories.html?search=${encodeURIComponent(searchTerm)}`;
    }
});

// Animate stats numbers
const stats = document.querySelectorAll('.stat-number');
stats.forEach(stat => {
    const target = parseInt(stat.textContent);
    let current = 0;
    const increment = target / 50; // Adjust speed of counting
    const updateCount = () => {
        if (current < target) {
            current += increment;
            stat.textContent = Math.ceil(current).toLocaleString() + '+';
            requestAnimationFrame(updateCount);
        } else {
            stat.textContent = target.toLocaleString() + '+';
        }
    };
    
    // Start animation when element comes into view
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            updateCount();
        }
    });
    
    observer.observe(stat);
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;
    hero.style.backgroundPositionY = `${scrolled * 0.5}px`;
});

// Add smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});