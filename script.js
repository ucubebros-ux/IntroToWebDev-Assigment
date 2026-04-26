// ===========================
// Mobile Menu Toggle
// ===========================
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');

hamburgerBtn.addEventListener('click', toggleMenu);

function toggleMenu() {
    hamburgerBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Update aria-expanded attribute for accessibility
    const isExpanded = hamburgerBtn.classList.contains('active');
    hamburgerBtn.setAttribute('aria-expanded', isExpanded);
}

// Close menu when a link is clicked
const navLinks = navMenu.querySelectorAll('a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
    });
});

// ===========================
// Project Filtering
// ===========================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        // Filter projects
        projectCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.classList.remove('hidden');
                // Trigger animation
                setTimeout(() => {
                    card.style.opacity = '1';
                }, 10);
            } else {
                card.style.opacity = '0';
                setTimeout(() => {
                    card.classList.add('hidden');
                }, 300);
            }
        });
    });
});

// ===========================
// Modal for Project Details
// ===========================
const modal = document.getElementById('projectModal');
const closeBtn = document.getElementById('closeModal');
const viewBtns = document.querySelectorAll('.view-btn');

const projectDetails = {
    1: {
        title: 'E-commerce Website',
        image: 'https://via.placeholder.com/500x300?text=E-commerce+Website',
        description: 'A fully functional e-commerce platform built with HTML, CSS, and JavaScript. This project features:\n\n• Product filtering and search functionality\n• Dynamic shopping cart with add/remove items\n• Quantity management and price calculations\n• Smooth checkout process\n• Responsive design for all devices\n• Accessible forms and navigation\n\nTechnologies: HTML5, CSS3, Vanilla JavaScript'
    },
    2: {
        title: 'Portfolio Website Design',
        image: 'https://via.placeholder.com/500x300?text=Portfolio+Design',
        description: 'A modern portfolio website with a clean, minimalist design approach. Features include:\n\n• Smooth scrolling navigation\n• Responsive grid layout\n• Project showcase section\n• Skills and experience display\n• Contact form integration\n• Mobile-first responsive design\n• WCAG 2.1 accessibility compliance\n\nTechnologies: HTML5, CSS3, JavaScript'
    },
    3: {
        title: 'Weather Application',
        image: 'https://via.placeholder.com/500x300?text=Weather+App',
        description: 'A responsive weather application with real-time data. Key features:\n\n• Real-time weather data integration\n• 5-day forecast display\n• Search by city functionality\n• Current location detection\n• Temperature unit conversion (C/F)\n• Beautiful data visualization\n• Works offline with caching\n\nTechnologies: HTML5, CSS3, JavaScript, Weather API'
    },
    4: {
        title: 'Blog Website',
        image: 'https://via.placeholder.com/500x300?text=Blog+Website',
        description: 'A beautiful blog platform with an engaging user experience. Includes:\n\n• Article listing and categorization\n• Advanced search functionality\n• Reading time estimates\n• Comment system\n• Dark mode toggle\n• Social sharing buttons\n• Optimized reading interface\n• SEO-friendly structure\n\nTechnologies: HTML5, CSS3, JavaScript'
    }
};

viewBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const projectId = e.target.getAttribute('data-project');
        const project = projectDetails[projectId];
        
        if (project) {
            document.getElementById('modalImage').src = project.image;
            document.getElementById('modalImage').alt = project.title;
            document.getElementById('modalTitle').textContent = project.title;
            document.getElementById('modalDescription').textContent = project.description;
            
            modal.classList.add('show');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }
    });
});

closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

function closeModal() {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'auto';
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
        closeModal();
    }
});

// ===========================
// Form Validation
// ===========================
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const formMessage = document.getElementById('formMessage');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field) {
    const errorSpan = document.getElementById(field.id + 'Error');
    
    if (field.value.trim() === '') {
        field.classList.add('error');
        errorSpan.textContent = `${field.name.charAt(0).toUpperCase() + field.name.slice(1)} is required.`;
        return false;
    }
    
    if (field.id === 'email' && !emailRegex.test(field.value)) {
        field.classList.add('error');
        errorSpan.textContent = 'Please enter a valid email address.';
        return false;
    }
    
    if (field.id === 'message' && field.value.trim().length < 10) {
        field.classList.add('error');
        errorSpan.textContent = 'Message must be at least 10 characters long.';
        return false;
    }
    
    field.classList.remove('error');
    errorSpan.textContent = '';
    return true;
}

// Real-time validation on input
nameInput.addEventListener('blur', () => validateField(nameInput));
emailInput.addEventListener('blur', () => validateField(emailInput));
messageInput.addEventListener('blur', () => validateField(messageInput));

// Clear error message on focus
nameInput.addEventListener('focus', () => {
    nameInput.classList.remove('error');
    document.getElementById('nameError').textContent = '';
});

emailInput.addEventListener('focus', () => {
    emailInput.classList.remove('error');
    document.getElementById('emailError').textContent = '';
});

messageInput.addEventListener('focus', () => {
    messageInput.classList.remove('error');
    document.getElementById('messageError').textContent = '';
});

// Form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate all fields
    const isNameValid = validateField(nameInput);
    const isEmailValid = validateField(emailInput);
    const isMessageValid = validateField(messageInput);
    
    if (isNameValid && isEmailValid && isMessageValid) {
        // Show success message
        formMessage.textContent = '✓ Thank you for your message! I will get back to you soon.';
        formMessage.classList.add('success');
        formMessage.classList.remove('error');
        
        // Reset form
        contactForm.reset();
        
        // Clear success message after 5 seconds
        setTimeout(() => {
            formMessage.textContent = '';
            formMessage.classList.remove('success');
        }, 5000);
        
        // Here you would typically send the form data to a server
        console.log('Form submitted:', {
            name: nameInput.value,
            email: emailInput.value,
            message: messageInput.value
        });
    } else {
        // Show error message
        formMessage.textContent = '✗ Please fix the errors above before submitting.';
        formMessage.classList.add('error');
        formMessage.classList.remove('success');
    }
});

// ===========================
// Smooth Scrolling Enhancement
// ===========================
// Already handled by html { scroll-behavior: smooth; } in CSS
// This enhances the experience by adjusting scroll position for fixed header

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const targetElement = document.querySelector(href);
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===========================
// Accessibility Enhancements
// ===========================
// Skip to main content functionality
const skipLink = document.createElement('a');
skipLink.href = '#projects';
skipLink.textContent = 'Skip to main content';
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 0;
    background: #2563eb;
    color: white;
    padding: 8px 16px;
    text-decoration: none;
    z-index: 100;
    border-radius: 0 0 4px 0;
`;

skipLink.addEventListener('focus', () => {
    skipLink.style.top = '0';
});

skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
});

document.body.insertBefore(skipLink, document.body.firstChild);

// ===========================
// Performance Optimization
// ===========================
// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===========================
// Console Messages (for developers)
// ===========================
console.log('%c🎉 Welcome to My Portfolio!', 'font-size: 20px; color: #2563eb; font-weight: bold;');
console.log('%cFeel free to explore the code and reach out if you have any opportunities.', 'font-size: 14px; color: #6b7280;');
