// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 10px 40px rgba(0,0,0,0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 10px 40px rgba(0,0,0,0.1)';
    }
});

// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Active navigation link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Search Form Handler
const searchBtn = document.querySelector('.btn-search');
if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        const selects = document.querySelectorAll('.filter-item select');
        const make = selects[0].value;
        const bodyType = selects[1].value;
        const price = selects[2].value;
        const year = selects[3].value;
        
        alert(`🔍 Searching for vehicles...\n\nMake: ${make}\nBody Type: ${bodyType}\nPrice Range: ${price}\nYear: ${year}\n\nThis is a demo. In a real application, this would filter the inventory.`);
    });
}

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        let isValid = true;
        
        inputs.forEach(input => {
            if (input.hasAttribute('required') && !input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#e63946';
            } else {
                input.style.borderColor = '#e0e0e0';
            }
        });
        
        if (isValid) {
            alert('🚗 Thank you for contacting S.O Autoways!\n\nOur team will get back to you within 24 hours to discuss your vehicle needs.');
            contactForm.reset();
        } else {
            alert('Please fill in all required fields.');
        }
    });
}

// Newsletter Form Handler
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input').value;
        
        if (email) {
            alert(`✅ Thank you for subscribing!\n\nYou'll receive exclusive deals and new inventory alerts at: ${email}`);
            newsletterForm.reset();
        } else {
            alert('Please enter your email address.');
        }
    });
}

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Animate car cards
const carCards = document.querySelectorAll('.car-card');
carCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
});

// Animate service cards
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
    observer.observe(card);
});

// Animate testimonial cards
const testimonialCards = document.querySelectorAll('.testimonial-card');
testimonialCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.5s ease ${index * 0.15}s, transform 0.5s ease ${index * 0.15}s`;
    observer.observe(card);
});

// Animate hero stats
const heroStats = document.querySelectorAll('.hero-stat');
heroStats.forEach((stat, index) => {
    stat.style.opacity = '0';
    stat.style.transform = 'translateY(20px)';
    stat.style.transition = `opacity 0.5s ease ${0.5 + index * 0.2}s, transform 0.5s ease ${0.5 + index * 0.2}s`;
    observer.observe(stat);
});

// Counter Animation for Hero Stats
function animateValue(element, start, end, duration, suffix = '') {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        element.textContent = current + suffix;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Trigger counter animation when hero section is visible
const heroSection = document.querySelector('.hero');
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statElements = document.querySelectorAll('.hero-stat h4');
            if (statElements[0]) animateValue(statElements[0], 0, 500, 2000, '+');
            if (statElements[1]) animateValue(statElements[1], 0, 15, 1500, '+');
            if (statElements[2]) animateValue(statElements[2], 0, 98, 2000, '%');
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

if (heroSection) {
    heroObserver.observe(heroSection);
}

// Animate offers section
const offersSection = document.querySelector('.offers-content');
if (offersSection) {
    offersSection.style.opacity = '0';
    offersSection.style.transform = 'translateY(30px)';
    offersSection.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(offersSection);
}

// Add hover sound effect simulation (visual feedback)
const allButtons = document.querySelectorAll('.btn');
allButtons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateY(-3px)';
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translateY(0)';
    });
});

// Inquire Now button handlers
const inquireButtons = document.querySelectorAll('.btn-card, .btn-view');
inquireButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const carCard = btn.closest('.car-card');
        if (carCard) {
            const carName = carCard.querySelector('h3').textContent;
            const carPrice = carCard.querySelector('.car-price').textContent.split(' ')[0];
            
            alert(`🚗 Great choice!\n\nYou're interested in: ${carName}\nPrice: ${carPrice}\n\nScrolling to contact form...`);
            
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                const offsetTop = contactSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

console.log('🚗 S.O Autoways - Premium Cars, Exceptional Service!');
console.log('Website loaded successfully!');