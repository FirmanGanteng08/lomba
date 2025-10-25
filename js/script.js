// Sample book data (in a real application, this would come from a backend/API)
const books = [
    {
        id: 1,
        title: "The Great Adventure",
        author: "John Doe",
        category: "fiction",
        cover: "https://via.placeholder.com/150x200",
        rating: 4.5,
        description: "An epic journey through unknown lands...",
        preview: "Chapter 1: The Beginning...",
    },
    {
        id: 2,
        title: "Understanding Science",
        author: "Jane Smith",
        category: "science",
        cover: "https://via.placeholder.com/150x200",
        rating: 4.8,
        description: "A comprehensive guide to basic scientific principles...",
        preview: "Introduction to Scientific Method...",
    },
    {
        id: 3,
        title: "Digital Revolution",
        author: "Mike Johnson",
        category: "technology",
        cover: "https://via.placeholder.com/150x200",
        rating: 4.6,
        description: "Exploring the impact of technology on modern society...",
        preview: "The Dawn of Computing...",
    },
    // Add more books as needed
];

// DOM Elements
const searchInput = document.getElementById('searchInput');
const bookSlider = document.querySelector('.book-slider');
const categoryCards = document.querySelectorAll('.category-card');
const modal = document.getElementById('bookModal');
const closeModal = document.querySelector('.close-modal');
const newsletterForm = document.getElementById('newsletterForm');

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    displayBooks(books);
    setupEventListeners();
});

// Display books in the slider
function displayBooks(booksToShow) {
    bookSlider.innerHTML = booksToShow.map(book => `
        <div class="book-card" data-id="${book.id}">
            <div class="book-cover">
                <img src="${book.cover}" alt="${book.title}">
            </div>
            <div class="book-info">
                <h3>${book.title}</h3>
                <p>Author: ${book.author}</p>
                <div class="rating">
                    ${generateRatingStars(book.rating)}
                </div>
                <button class="read-button" onclick="openBookModal(${book.id})">Read Now</button>
            </div>
        </div>
    `).join('');
}

// Generate rating stars
function generateRatingStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';

    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }

    return stars;
}

// Search functionality
function searchBooks(query) {
    const filteredBooks = books.filter(book => 
        book.title.toLowerCase().includes(query.toLowerCase()) ||
        book.author.toLowerCase().includes(query.toLowerCase())
    );
    displayBooks(filteredBooks);
}

// Filter books by category
function filterByCategory(category) {
    const filteredBooks = category === 'all' 
        ? books 
        : books.filter(book => book.category === category);
    displayBooks(filteredBooks);
}

// Open book modal
function openBookModal(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;

    const modalContent = document.querySelector('.book-details');
    modalContent.innerHTML = `
        <div class="modal-book">
            <img src="${book.cover}" alt="${book.title}">
            <div class="modal-book-info">
                <h2>${book.title}</h2>
                <p class="author">By ${book.author}</p>
                <div class="rating">${generateRatingStars(book.rating)}</div>
                <h3>Description:</h3>
                <p>${book.description}</p>
                <h3>Preview:</h3>
                <p>${book.preview}</p>
            </div>
        </div>
    `;

    modal.style.display = 'block';
}

// Set up event listeners
function setupEventListeners() {
    // Search input
    searchInput.addEventListener('input', (e) => {
        searchBooks(e.target.value);
    });

    // Category filtering
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            filterByCategory(category);
            
            // Update active state
            categoryCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
        });
    });

    // Modal close button
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Newsletter form
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        alert(`Thank you for subscribing with: ${email}`);
        e.target.reset();
    });
}

// Smooth scroll for navigation links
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