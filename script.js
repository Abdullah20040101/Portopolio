// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initSmoothScrolling();
    initSkillBars();
    initProjectFilter();
    initContactForm();
    initBackToTop();
    initAnimations();
    initTypingAnimation(); // Memanggil fungsi animasi mengetik
});

// Navigation functionality
function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle mobile menu
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            
            // Update active link
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Add scroll event to change navbar style
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        // Note: This part is for a light theme. In a dark theme, you might not need this,
        // or you might want to adjust the background color differently.
        // For now, we'll keep the logic as it was.
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)'; // Darker background on scroll
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.2)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.85)'; // Default dark transparent
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Animate skill bars when in viewport
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width;
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => {
        bar.style.width = '0';
        observer.observe(bar);
    });
}

// Project filtering functionality
function initProjectFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter value
            const filterValue = this.getAttribute('data-filter');
            
            // Filter projects
            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === cardCategory) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Contact form functionality using Formspree
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const form = e.target;
            const data = new FormData(form);
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            submitBtn.textContent = 'Mengirim...';
            submitBtn.disabled = true;

            fetch(form.action, {
                method: form.method,
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            }).then(response => {
                if (response.ok) {
                    showNotification('Pesan berhasil dikirim! Terima kasih.', 'success');
                    form.reset();
                } else {
                    response.json().then(data => {
                        if (Object.hasOwn(data, 'errors')) {
                            const errorMsg = data["errors"].map(error => error["message"]).join(", ");
                            showNotification(`Gagal: ${errorMsg}`, 'error');
                        } else {
                            showNotification('Gagal mengirim pesan. Silakan coba lagi.', 'error');
                        }
                    })
                }
            }).catch(error => {
                showNotification('Terjadi kesalahan jaringan. Coba lagi nanti.', 'error');
            }).finally(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
        });
    }
}


// Show notification
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <p>${message}</p>
        <span class="close-notification">&times;</span>
    `;
    
    // Add styles
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '15px 20px';
    notification.style.borderRadius = '5px';
    notification.style.color = 'white';
    notification.style.zIndex = '10000';
    notification.style.minWidth = '300px';
    notification.style.display = 'flex';
    notification.style.justifyContent = 'space-between';
    notification.style.alignItems = 'center';
    notification.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    notification.style.transform = 'translateX(100%)';
    notification.style.transition = 'transform 0.3s ease';
    
    if (type === 'success') {
        notification.style.background = 'linear-gradient(45deg, #4a6cf7, #6f42c1)';
    } else {
        notification.style.background = '#ff4757';
    }
    
    // Close button
    const closeBtn = notification.querySelector('.close-notification');
    closeBtn.style.cursor = 'pointer';
    closeBtn.style.fontSize = '1.2rem';
    
    closeBtn.addEventListener('click', function() {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });
    
    // Add to body
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
}

// Back to top button functionality
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
}

// Animations on scroll
function initAnimations() {
    const animatedElements = document.querySelectorAll('.hero-content, .hero-image, .about-text, .about-image, .skill-category, .project-card, .contact-info, .contact-form, .certificate-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Add typing animation to hero subtitle
function initTypingAnimation() {
    const subtitleElement = document.querySelector('.hero-subtitle');
    const roles = ["Web Developer", "AI Agent", "Problem Solver"]; // Anda bisa menambah/mengubah daftar peran di sini
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 100; // Kecepatan mengetik (ms per karakter)
    const deletingSpeed = 50; // Kecepatan menghapus (ms per karakter)
    const pauseBeforeDeleting = 1500; // Jeda sebelum menghapus (ms)
    const pauseBeforeTyping = 700; // Jeda sebelum mengetik peran baru (ms)

    function typeWriter() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            // Menghapus karakter
            subtitleElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Mengetik karakter
            subtitleElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? deletingSpeed : typingSpeed;

        if (!isDeleting && charIndex === currentRole.length) {
            // Jika selesai mengetik, jeda lalu mulai menghapus
            speed = pauseBeforeDeleting;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Jika selesai menghapus, ganti peran dan mulai mengetik lagi
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = pauseBeforeTyping;
        }

        setTimeout(typeWriter, speed);
    }

    // Pastikan subtitle ada sebelum menjalankan animasi
    if (subtitleElement) {
        subtitleElement.textContent = ''; 
        typeWriter(); // Mulai animasi
    }
}