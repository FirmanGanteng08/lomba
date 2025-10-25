// Initialize AOS
AOS.init({
    duration: 800,
    once: true
});

// PDF.js initialization
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.11.338/pdf.worker.min.js';

// DOM Elements
const booksGrid = document.getElementById('booksGrid');
const featuredBooks = document.getElementById('featuredBooks');
const bookCount = document.getElementById('bookCount');
const sortSelect = document.getElementById('sortBooks');
const searchInput = document.getElementById('searchInput');
const subcategoryList = document.querySelector('.subcategory-list');
const filterInputs = document.querySelectorAll('.filter-section input');

// Sample non-fiction book data
const books = [
    {
        id: 1,
        title: 'Atomic Habits',
        author: 'James Clear',
        cover: '../../images/non-fiction/self-help/atomic-habits.png',
        rating: 4.8,
        subcategory: 'selfhelp',
        pdfUrl: '../../books/non-fiction//self-help/atomic-habits.pdf',
        language: 'indonesia',
        year: 2018,
        length: 320
    },
    {
        id: 2,
        title: 'Filosofi Teras',
        author: 'Henry Manampiring',
        cover: '../../images/non-fiction/philosophy/filosofi-teras.png',
        rating: 4.7,
        subcategory: 'philosophy',
        pdfUrl: '../../books/non-fiction/philosophy/filosofi-teras.pdf',
        language: 'indonesia',
        year: 2018,
        length: 200
    },
    {
        id: 3,
        title: 'The Principles of Power',
        author: 'Robert Greene',
        cover: '../../images/non-fiction/philosophy/the-principles-of-power.png',
        rating: 4.6,
        subcategory: 'philosophy',
        pdfUrl: '../../books/non-fiction/philosophy/the-principles-of-power.pdf',
        language: 'english',
        year: 2010,
        length: 350
    },
    {
        id: 4,
        title: 'Dark Psychology',
        author: 'Michael Pace',
        cover: '../../images/non-fiction/psychology/dark-psychology.png',
        rating: 4.5,
        subcategory: 'psychology',
        pdfUrl: '../../books/non-fiction/psychology/dark-psychology.pdf',
        language: 'english',
        year: 2019,
        length: 280
    },
    {
        id: 5,
        title: 'Mindset: Mengubah Pola Berpikir Untuk Perubahan Besar Dalam Hidup Anda',
        author: 'Carol Dweck',
        cover: '../../images/non-fiction/philosophy/mindset.png',
        rating: 4.8,
        subcategory: 'philosophy',
        pdfUrl: '../../books/non-fiction/philosophy/mindset.pdf',
        language: 'indonesia',
        year: 2006,
        length: 320
    },
    {
        id: 6,
        title: 'Sapiens: Riwayat Singkat Umat Manusia',
        author: 'Yuval Noah Harari',
        cover: '../../images/non-fiction/history/sapiens.png',
        rating: 4.9,
        subcategory: 'history',
        pdfUrl: '../../books/non-fiction/history/sapiens.pdf',
        language: 'indonesia',
        year: 2011,
        length: 450
    },
    {
        id: 7,
        title: 'Thinking, Fast and Slow',
        author: 'Daniel Kahneman',
        cover: '../../images/non-fiction/psychology/thinking-fast-and-slow.png',
        rating: 4.7,
        subcategory: 'psychology',
        pdfUrl: '../../books/non-fiction/psychology/thinking-fast-and-slow.pdf',
        language: 'english',
        year: 2012,
        length: 400
    },
    {
        id: 8,
        title: 'Negeri 5 Menara',
        author: 'A. Fuadi',
        cover: '../../images/non-fiction/education/negeri-5-menara.png',
        rating: 4.6,
        subcategory: 'education',
        pdfUrl: '../../books/non-fiction/education/negeri-5-menara.pdf',
        language: 'indonesia',
        year: 2009,
        length: 280
    },
    {
        id: 9,
        title: 'Filosofi Kopi',
        author: 'Dee Lestari',
        cover: '../../images/non-fiction/motivational/filosofi-kopi.png',
        rating: 4.5,
        subcategory: 'motivational',
        pdfUrl: '../../books/non-fiction/motivational/filosofi-kopi.pdf',
        language: 'indonesia',
        year: 2011,
        length: 220
    },
    {
        id: 10,
        title: 'The Subtle Art of Not Giving a F*ck',
        author: 'Mark Manson',
        cover: '../../images/non-fiction/self-help/the-subtle-art.png',
        rating: 4.7,
        subcategory: 'selfhelp',
        pdfUrl: '../../books/non-fiction/self-help/the-subtle-art.pdf',
        language: 'english',
        year: 2016,
        length: 280
    },
    {
        id: 11,
        title: 'Educated: Memoar Seorang Gadis',
        author: 'Tara Westover',
        cover: '../../images/non-fiction/biography/educated.png',
        rating: 4.8,
        subcategory: 'biography',
        pdfUrl: '../../books/non-fiction/biography/educated.pdf',
        language: 'english',
        year: 2018,
        length: 350
    },
    {
        id: 12,
        title: 'Membaca Identitas',
        author: 'Edy Suhardono',
        cover: '../../images/non-fiction/education/membaca-identitas.png',
        rating: 4.5,
        subcategory: 'psychology',
        pdfUrl: '../../books/non-fiction/education/membaca-identitas.pdf',
        language: 'indonesia',
        year: 2015,
        length: 300
    },
    {
        id: 13,
        title: '101 Trik Jadi Pemimpin Hebat',
        author: 'A. Yogaswara',
        cover: '../../images/non-fiction/motivational/101-trik-jadi-pemimpin-hebat.png',
        rating: 4.6,
        subcategory: 'motivational',
        pdfUrl: '../../books/non-fiction/motivational/101-trik-jadi-pemimpin-hebat.pdf',
        language: 'indonesia',
        year: 2010,
        length: 400
    },
    {
        id: 14,
        title: 'parenting-your-adult-childern',
        author: 'Ferlita Sari',
        cover: '../../images/non-fiction/education/parenting-your-adult-childern.png',
        rating: 4.5,
        subcategory: 'education',
        pdfUrl: '../../books/non-fiction/education/parenting-your-adult-childern.pdf',
        language: 'english',
        year: 2014,
        length: 250
    },
    {
        id: 15,
        title: 'Alam Semesta Sebelum Adam',
        author: 'Prof. Dr. Ali Muhammad Ash-Shallabi',
        cover: '../../images/non-fiction/science/alam-semesta-sebelum-adam.png',
        rating: 4.6,
        subcategory: 'science',
        pdfUrl: '../../books/non-fiction/science/alam-semesta-sebelum-adam.pdf',
        language: 'indonesia',
        year: 2019,
        length: 280
    },
];

// Current state
let currentSubcategory = 'all';
let currentPage = 1;
let itemsPerPage = 12;
let filteredBooks = [...books];

// Filter and display books
function filterAndDisplayBooks() {
    filteredBooks = books.filter(book => {
        // Subcategory filter
        const matchesSubcategory = currentSubcategory === 'all' || book.subcategory === currentSubcategory;

        // Search filter
        const matchesSearch =
            book.title.toLowerCase().includes(searchInput.value.toLowerCase()) ||
            book.author.toLowerCase().includes(searchInput.value.toLowerCase());

        // Rating filter
        const selectedRatings = Array.from(document.querySelectorAll('.filter-group input[id^="rating"]:checked'))
            .map(input => parseInt(input.value));
        const matchesRating = selectedRatings.length === 0 || selectedRatings.some(r => book.rating >= r);

        // Language filter
        const selectedLanguages = Array.from(document.querySelectorAll('.filter-group input[type="checkbox"][id="english"], .filter-group input[type="checkbox"][id="indonesia"]'))
            .filter(input => input.checked)
            .map(input => input.id);
        const matchesLanguage = selectedLanguages.length === 0 || selectedLanguages.includes(book.language);

        // Year filter
        const selectedYears = Array.from(document.querySelectorAll('.filter-group input[id^="before"], .filter-group input[id^="201"]'))
            .filter(input => input.checked)
            .map(input => input.id);
        const matchesYear = selectedYears.length === 0 ||
            (selectedYears.includes('2020-2025') && book.year >= 2020 && book.year <= 2025) ||
            (selectedYears.includes('2015-2019') && book.year >= 2015 && book.year <= 2019) ||
            (selectedYears.includes('before-2015') && book.year < 2015);

        // Length filter
        const selectedLengths = Array.from(document.querySelectorAll('.filter-group input[id="short"], .filter-group input[id="medium"], .filter-group input[id="long"]'))
            .filter(input => input.checked)
            .map(input => input.id);
        const matchesLength = selectedLengths.length === 0 ||
            (selectedLengths.includes('short') && book.length < 200) ||
            (selectedLengths.includes('medium') && book.length >= 200 && book.length <= 400) ||
            (selectedLengths.includes('long') && book.length > 400);

        return matchesSubcategory && matchesSearch && matchesRating && matchesLanguage && matchesYear && matchesLength;
    });

    // Update book count
    bookCount.textContent = filteredBooks.length;

    // Sort books
    const sortValue = sortSelect.value;
    switch(sortValue) {
        case 'title':
            filteredBooks.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'rating':
            filteredBooks.sort((a, b) => b.rating - a.rating);
            break;
        // Add more sort options
    }

    displayBooks();
    updatePagination();
}

// Display books
function displayBooks() {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const booksToShow = filteredBooks.slice(startIndex, endIndex);

    booksGrid.innerHTML = booksToShow.map(book => `
        <div class="book-card" data-aos="fade-up">
            <img src="${book.cover}" alt="${book.title}" class="book-cover">
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author"><i class="fas fa-user"></i> ${book.author}</p>
                <p class="book-year"><i class="fas fa-calendar-alt"></i> Tahun Terbit: ${book.year}</p>
                <p class="book-genre"><i class="fas fa-tags"></i> Genre: ${book.subcategory}</p>
                <p class="book-length"><i class="fas fa-book-open"></i> ${book.length} halaman</p>
                
                <div class="book-rating">
                    ${getRatingStars(book.rating)} <span class="rating-value">${book.rating.toFixed(1)}</span>
                </div>

                <div class="book-actions">
                    <button class="read-btn" onclick="openPdfReader('${book.pdfUrl}', '${book.title}')">
                        <i class="fas fa-book-reader"></i> Baca
                    </button>
                    <a href="${book.pdfUrl}" class="download-btn" download>
                        <i class="fas fa-download"></i>
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}


// Generate rating stars
function getRatingStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === fullStars && hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    
    return stars;
}

// Update pagination
function updatePagination() {
    const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);
    const pagination = document.getElementById('pagination');
    
    let paginationHTML = '';
    
    if (currentPage > 1) {
        paginationHTML += `<button onclick="changePage(${currentPage - 1})">
            <i class="fas fa-chevron-left"></i>
        </button>`;
    }
    
    for (let i = 1; i <= totalPages; i++) {
        if (
            i === 1 ||
            i === totalPages ||
            (i >= currentPage - 2 && i <= currentPage + 2)
        ) {
            paginationHTML += `
                <button class="${i === currentPage ? 'active' : ''}"
                        onclick="changePage(${i})">${i}</button>
            `;
        } else if (
            i === currentPage - 3 ||
            i === currentPage + 3
        ) {
            paginationHTML += '<button>...</button>';
        }
    }
    
    if (currentPage < totalPages) {
        paginationHTML += `<button onclick="changePage(${currentPage + 1})">
            <i class="fas fa-chevron-right"></i>
        </button>`;
    }
    
    pagination.innerHTML = paginationHTML;
}

// Change page
function changePage(page) {
    currentPage = page;
    displayBooks();
    updatePagination();
    window.scrollTo({
        top: booksGrid.offsetTop - 100,
        behavior: 'smooth'
    });
}

// PDF Reader functionality
let pdfDoc = null;
let pageNum = 1;
let pageRendering = false;
let pageNumPending = null;
let scale = 1.5;
let originalPageWidth = 0;
let lastViewportWidth = 0;

function openPdfReader(pdfUrl, title) {
    const modal = document.getElementById('pdfModal');
    const pdfTitle = document.getElementById('pdfTitle');
    const downloadBtn = document.getElementById('downloadPdf');
    const loadingDiv = document.querySelector('.pdf-loading');
    
    modal.style.display = 'block';
    setTimeout(() => modal.classList.add('visible'), 50);
    pdfTitle.textContent = title;
    downloadBtn.href = pdfUrl;
    loadingDiv.style.display = 'block';
    
    // Load the PDF
    pdfjsLib.getDocument(pdfUrl).promise.then(function(pdf) {
        pdfDoc = pdf;
        document.getElementById('pageCount').textContent = pdf.numPages;
        
        // Get the first page to determine original page width
        pdf.getPage(1).then(page => {
            const viewport = page.getViewport({ scale: 1.0 });
            originalPageWidth = viewport.width;
            fitToWidth(); // Start with fit to width
            loadingDiv.style.display = 'none';
        });
    }).catch(function(error) {
        loadingDiv.innerHTML = `
            <i class="fas fa-exclamation-circle" style="font-size: 2rem; color: #dc3545; margin-bottom: 1rem;"></i>
            <p>Error loading PDF: ${error.message}</p>
        `;
    });
}

function fitToWidth() {
    if (!pdfDoc) return;
    
    const viewer = document.getElementById('pdfViewer');
    const viewerWidth = viewer.clientWidth - 40; // Account for padding
    scale = viewerWidth / originalPageWidth;
    lastViewportWidth = viewerWidth;
    renderPage(pageNum);
}

function fitToPage() {
    if (!pdfDoc) return;
    
    const viewer = document.getElementById('pdfViewer');
    const viewerHeight = viewer.clientHeight - 40;
    
    pdfDoc.getPage(pageNum).then(function(page) {
        const viewport = page.getViewport({ scale: 1.0 });
        const heightScale = viewerHeight / viewport.height;
        const widthScale = lastViewportWidth / viewport.width;
        scale = Math.min(heightScale, widthScale);
        renderPage(pageNum);
    });
}

function renderPage(num) {
    pageRendering = true;
    pdfDoc.getPage(num).then(function(page) {
        const canvas = document.getElementById('pdfCanvas');
        const ctx = canvas.getContext('2d');
        const viewport = page.getViewport({scale: scale});
        
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        
        const renderContext = {
            canvasContext: ctx,
            viewport: viewport
        };
        
        page.render(renderContext).promise.then(function() {
            pageRendering = false;
            if (pageNumPending !== null) {
                renderPage(pageNumPending);
                pageNumPending = null;
            }
        });
        
        document.getElementById('pageNum').textContent = num;
    });
}

function queueRenderPage(num) {
    if (pageRendering) {
        pageNumPending = num;
    } else {
        renderPage(num);
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {

    const englishCheckbox = document.getElementById('english');
    const indonesiaCheckbox = document.getElementById('indonesia');
    if (englishCheckbox) englishCheckbox.checked = false;
    if (indonesiaCheckbox) indonesiaCheckbox.checked = false;

    filterAndDisplayBooks();
    
    // Subcategory selection
    subcategoryList.addEventListener('click', (e) => {
        if (e.target.tagName === 'LI') {
            document.querySelector('.subcategory-list li.active').classList.remove('active');
            e.target.classList.add('active');
            currentSubcategory = e.target.dataset.subcategory;
            currentPage = 1;
            filterAndDisplayBooks();
        }
    });
    
    // Search input
    searchInput.addEventListener('input', () => {
        currentPage = 1;
        filterAndDisplayBooks();
    });
    
    // Sort selection
    sortSelect.addEventListener('change', filterAndDisplayBooks);
    
    // Filter inputs
    filterInputs.forEach(input => {
        input.addEventListener('change', () => {
            currentPage = 1;
            filterAndDisplayBooks();
        });
    });
    
    // PDF controls
    document.getElementById('previousPage').addEventListener('click', () => {
        if (!pdfDoc || pageNum <= 1) return;
        pageNum--;
        queueRenderPage(pageNum);
        updateNavigationButtons();
    });
    
    document.getElementById('nextPage').addEventListener('click', () => {
        if (!pdfDoc || pageNum >= pdfDoc.numPages) return;
        pageNum++;
        queueRenderPage(pageNum);
        updateNavigationButtons();
    });
    
    document.getElementById('zoomIn').addEventListener('click', () => {
        if (!pdfDoc) return;
        scale *= 1.2;
        renderPage(pageNum);
    });
    
    document.getElementById('zoomOut').addEventListener('click', () => {
        if (!pdfDoc) return;
        scale *= 0.8;
        renderPage(pageNum);
    });

    document.getElementById('fitWidth').addEventListener('click', fitToWidth);
    document.getElementById('fitPage').addEventListener('click', fitToPage);
    
    document.querySelector('.close-modal').addEventListener('click', () => {
        const modal = document.getElementById('pdfModal');
        modal.classList.remove('visible');
        setTimeout(() => {
            modal.style.display = 'none';
            pdfDoc = null;
            pageNum = 1;
            scale = 1.5;
        }, 300);
    });

    // Handle keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!pdfDoc) return;
        
        switch(e.key) {
            case 'ArrowLeft':
                if (pageNum > 1) {
                    pageNum--;
                    queueRenderPage(pageNum);
                    updateNavigationButtons();
                }
                break;
            case 'ArrowRight':
                if (pageNum < pdfDoc.numPages) {
                    pageNum++;
                    queueRenderPage(pageNum);
                    updateNavigationButtons();
                }
                break;
            case 'Escape':
                document.querySelector('.close-modal').click();
                break;
        }
    });

    // Handle window resize for responsive viewer
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            if (pdfDoc && document.getElementById('pdfModal').style.display === 'block') {
                fitToWidth();
            }
        }, 200);
    });

    function updateNavigationButtons() {
        const prevButton = document.getElementById('previousPage');
        const nextButton = document.getElementById('nextPage');
        
        prevButton.disabled = pageNum <= 1;
        nextButton.disabled = pageNum >= pdfDoc.numPages;
    }
});