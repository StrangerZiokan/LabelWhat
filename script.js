/**
 * LabelWhat - Fashion Brand Website
 * JavaScript functionality for interactive elements
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileNav();
    initFaqAccordion();
    initProductFilters();
    initPriceSlider();
    initNewsletterForm();
    initSearchFunctionality();
});

/**
 * Mobile Navigation Toggle
 */
function initMobileNav() {
    const mobileToggle = document.querySelector('.mobile-nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (!mobileToggle || !navLinks) return;
    
    mobileToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        
        // Toggle icon between bars and times
        const icon = this.querySelector('i');
        if (icon.classList.contains('fa-bars')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    // Close mobile nav when clicking outside
    document.addEventListener('click', function(event) {
        if (!navLinks.contains(event.target) && !mobileToggle.contains(event.target) && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

/**
 * FAQ Accordion Functionality
 */
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    const categoryBtns = document.querySelectorAll('.category-btn');
    const faqSearchInput = document.getElementById('faq-search-input');
    
    if (faqItems.length === 0) return;
    
    // Toggle FAQ answers
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close other open items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    const icon = otherItem.querySelector('.toggle-icon i');
                    icon.className = 'fas fa-plus';
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
            const icon = item.querySelector('.toggle-icon i');
            
            if (item.classList.contains('active')) {
                icon.className = 'fas fa-minus';
            } else {
                icon.className = 'fas fa-plus';
            }
        });
    });
    
    // Filter FAQs by category
    if (categoryBtns.length > 0) {
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                categoryBtns.forEach(otherBtn => {
                    otherBtn.classList.remove('active');
                });
                
                // Add active class to clicked button
                btn.classList.add('active');
                
                const category = btn.getAttribute('data-category');
                
                // Show/hide FAQ items based on category
                faqItems.forEach(item => {
                    if (category === 'all' || item.getAttribute('data-category') === category) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // Search functionality for FAQs
    if (faqSearchInput) {
        faqSearchInput.addEventListener('input', () => {
            const searchTerm = faqSearchInput.value.toLowerCase();
            
            faqItems.forEach(item => {
                const questionText = item.querySelector('.faq-question h3').textContent.toLowerCase();
                const answerText = item.querySelector('.faq-answer').textContent.toLowerCase();
                
                if (questionText.includes(searchTerm) || answerText.includes(searchTerm)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }
}

/**
 * Product Filters and Sorting
 */
function initProductFilters() {
    const filterCheckboxes = document.querySelectorAll('.filter-checkbox');
    const sortSelect = document.getElementById('sort-select');
    const clearFiltersBtn = document.getElementById('clear-filters');
    const productCards = document.querySelectorAll('.product-card');
    
    if (productCards.length === 0) return;
    
    // Filter products by category
    if (filterCheckboxes.length > 0) {
        filterCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', updateProductDisplay);
        });
    }
    
    // Sort products
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            const sortValue = sortSelect.value;
            const productsGrid = document.querySelector('.products-grid');
            
            if (!productsGrid) return;
            
            const productsArray = Array.from(productCards);
            
            // Sort products based on selected option
            productsArray.sort((a, b) => {
                const aPrice = parseFloat(a.querySelector('.product-price').textContent.replace('$', ''));
                const bPrice = parseFloat(b.querySelector('.product-price').textContent.replace('$', ''));
                const aName = a.querySelector('h3').textContent;
                const bName = b.querySelector('h3').textContent;
                
                switch (sortValue) {
                    case 'price-low':
                        return aPrice - bPrice;
                    case 'price-high':
                        return bPrice - aPrice;
                    case 'name-asc':
                        return aName.localeCompare(bName);
                    case 'name-desc':
                        return bName.localeCompare(aName);
                    default:
                        return 0;
                }
            });
            
            // Re-append sorted products
            productsArray.forEach(product => {
                productsGrid.appendChild(product);
            });
        });
    }
    
    // Clear all filters
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', () => {
            filterCheckboxes.forEach(checkbox => {
                checkbox.checked = false;
            });
            
            if (sortSelect) {
                sortSelect.value = 'newest';
            }
            
            const priceSlider = document.getElementById('price-slider');
            if (priceSlider) {
                priceSlider.value = priceSlider.max / 2;
                updatePriceValue(priceSlider.value);
            }
            
            updateProductDisplay();
        });
    }
    
    // Helper function to update product display based on filters
    function updateProductDisplay() {
        const selectedCategories = Array.from(filterCheckboxes)
            .filter(checkbox => checkbox.checked)
            .map(checkbox => checkbox.id.replace('category-', ''));
        
        const selectedCollections = Array.from(filterCheckboxes)
            .filter(checkbox => checkbox.checked && checkbox.id.includes('collection-'))
            .map(checkbox => checkbox.id.replace('collection-', ''));
        
        const priceSlider = document.getElementById('price-slider');
        const maxPrice = priceSlider ? parseFloat(priceSlider.value) : 500;
        
        productCards.forEach(card => {
            const category = card.querySelector('.product-category').textContent.toLowerCase();
            const price = parseFloat(card.querySelector('.product-price').textContent.replace('$', ''));
            
            // Check if product matches all filters
            const matchesCategory = selectedCategories.length === 0 || selectedCategories.some(cat => category.includes(cat));
            const matchesPrice = price <= maxPrice;
            // For collections, we would need additional data attributes on the product cards
            
            if (matchesCategory && matchesPrice) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
        
        // Update product count
        const visibleProducts = Array.from(productCards).filter(card => card.style.display !== 'none');
        const productCount = document.getElementById('product-count');
        
        if (productCount) {
            productCount.textContent = visibleProducts.length;
        }
    }
}

/**
 * Price Slider Functionality
 */
function initPriceSlider() {
    const priceSlider = document.getElementById('price-slider');
    const priceValue = document.getElementById('price-value');
    
    if (!priceSlider || !priceValue) return;
    
    // Update price value display
    priceSlider.addEventListener('input', () => {
        updatePriceValue(priceSlider.value);
    });
    
    // Update product display when slider is released
    priceSlider.addEventListener('change', () => {
        const event = new Event('change');
        document.querySelector('.filter-checkbox').dispatchEvent(event);
    });
    
    // Helper function to update price display
    function updatePriceValue(value) {
        priceValue.textContent = `$${value}`;
    }
}

/**
 * Newsletter Form Submission
 */
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (!newsletterForm) return;
    
    newsletterForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        
        if (validateEmail(email)) {
            // In a real implementation, this would send the data to a server
            // For now, we'll just show a success message
            
            // Create success message
            const successMessage = document.createElement('p');
            successMessage.textContent = 'Thank you for subscribing to our newsletter!';
            successMessage.style.color = 'var(--primary-color)';
            successMessage.style.marginTop = 'var(--spacing-sm)';
            
            // Replace form with success message
            newsletterForm.innerHTML = '';
            newsletterForm.appendChild(successMessage);
        } else {
            // Show error for invalid email
            alert('Please enter a valid email address.');
        }
    });
    
    // Email validation helper
    function validateEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(email);
    }
}

/**
 * Search Functionality
 */
function initSearchFunctionality() {
    const productSearch = document.getElementById('product-search');
    const productCards = document.querySelectorAll('.product-card');
    
    if (!productSearch || productCards.length === 0) return;
    
    productSearch.addEventListener('input', () => {
        const searchTerm = productSearch.value.toLowerCase();
        
        productCards.forEach(card => {
            const productName = card.querySelector('h3').textContent.toLowerCase();
            const productCategory = card.querySelector('.product-category').textContent.toLowerCase();
            
            if (productName.includes(searchTerm) || productCategory.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
        
        // Update product count
        const visibleProducts = Array.from(productCards).filter(card => card.style.display !== 'none');
        const productCount = document.getElementById('product-count');
        
        if (productCount) {
            productCount.textContent = visibleProducts.length;
        }
    });
}

/**
 * Contact Form Submission
 */
function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Get form values
        const name = this.querySelector('#name').value.trim();
        const email = this.querySelector('#email').value.trim();
        const subject = this.querySelector('#subject').value.trim();
        const message = this.querySelector('#message').value.trim();
        
        // Validate form
        if (name === '' || email === '' || subject === '' || message === '') {
            alert('Please fill in all fields.');
            return;
        }
        
        if (!validateEmail(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // In a real implementation, this would send the data to a server
        // For now, we'll just show a success message
        
        // Create success message
        const successMessage = document.createElement('div');
        successMessage.innerHTML = `
            <h3>Thank you for your message!</h3>
            <p>We'll get back to you as soon as possible.</p>
        `;
        successMessage.style.textAlign = 'center';
        successMessage.style.padding = 'var(--spacing-md)';
        
        // Replace form with success message
        contactForm.innerHTML = '';
        contactForm.appendChild(successMessage);
    });
    
    // Email validation helper
    function validateEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(email);
    }
}

// Call contact form initialization
document.addEventListener('DOMContentLoaded', function() {
    initContactForm();
});
