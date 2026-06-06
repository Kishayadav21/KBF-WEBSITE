// KBF - Kalyankar's Brand Factory
// Simplified Premium Brand Script Controller

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Sticky Header scroll trigger ---
    const header = document.getElementById('main-header');
    
    function checkScroll() {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Check once on initial load

    // --- 2. Mobile Hamburger Menu Toggle ---
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-item a');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when a navigation item is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // --- 3. Add to Cart Feedback Handler ---
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    
    addToCartBtns.forEach(button => {
        button.addEventListener('click', () => {
            const productName = button.getAttribute('data-product-name') || 'Item';
            // Show a professional luxury alert feedback
            alert(`"${productName}" has been successfully added to your cart.`);
        });
    });

    // --- 4. Newsletter Form Verification ---
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('.newsletter-input');
            const emailValue = emailInput.value.trim();

            if (emailValue && validateEmail(emailValue)) {
                alert(`Thank you for subscribing. We will notify you at ${emailValue} on our upcoming collections.`);
                emailInput.value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }

    // Email Helper Validator
    function validateEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

});