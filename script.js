// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const logoLink = document.querySelector('.logo-link');
    const homeSection = document.querySelector('main');
    const workSection = document.getElementById('work-section');
    const aboutSection = document.getElementById('about-section');

    // Function to handle page navigation
    function navigateToPage(page, clickedElement) {
        // Remove active class from all nav links
        navLinks.forEach(l => {
            l.classList.remove('text-blue-600', 'font-medium');
            l.classList.add('text-gray-800');
        });

        // Show/hide sections
        if (page === 'home') {
            homeSection.style.display = 'block';
            workSection.classList.add('hidden');
            aboutSection.classList.add('hidden');
            // Activate Home nav link
            navLinks[0].classList.add('text-blue-600', 'font-medium');
            navLinks[0].classList.remove('text-gray-800');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (page === 'work') {
            homeSection.style.display = 'none';
            workSection.classList.remove('hidden');
            aboutSection.classList.add('hidden');
            // Activate Work nav link
            navLinks[1].classList.add('text-blue-600', 'font-medium');
            navLinks[1].classList.remove('text-gray-800');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (page === 'about') {
            homeSection.style.display = 'none';
            workSection.classList.add('hidden');
            aboutSection.classList.remove('hidden');
            // Activate About nav link
            navLinks[2].classList.add('text-blue-600', 'font-medium');
            navLinks[2].classList.remove('text-gray-800');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    // Handle navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            navigateToPage(page, this);
        });
    });

    // Handle logo click
    if (logoLink) {
        logoLink.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            navigateToPage(page, this);
        });
    }

    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe work items
    const workItems = document.querySelectorAll('#work-section > div > div > div');
    workItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });

    // Smooth reveal for about section
    if (aboutSection) {
        aboutSection.style.opacity = '0';
        aboutSection.style.transform = 'translateY(20px)';
        aboutSection.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        const aboutObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        aboutObserver.observe(aboutSection);
    }
});

// Add parallax effect to background shapes
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.fixed > div');
    
    shapes.forEach((shape, index) => {
        const speed = 0.5 + (index * 0.1);
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Interactive mouse effects for geometric shapes
document.addEventListener('DOMContentLoaded', function() {
    const shapesContainer = document.querySelector('.shapes-container');
    const shapes = document.querySelectorAll('.shape');
    
    if (shapesContainer) {
        // Mouse move effect - shapes react to cursor position
        shapesContainer.addEventListener('mousemove', function(e) {
            const rect = shapesContainer.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const moveX = (x - centerX) / 20;
            const moveY = (y - centerY) / 20;
            
            shapes.forEach((shape, index) => {
                const intensity = (index + 1) * 0.3;
                const rotateX = (y - centerY) / 30;
                const rotateY = (centerX - x) / 30;
                
                shape.style.transform += ` translate(${moveX * intensity}px, ${moveY * intensity}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });
        });
        
        // Reset on mouse leave
        shapesContainer.addEventListener('mouseleave', function() {
            shapes.forEach(shape => {
                shape.style.transform = '';
            });
        });
        
        // Click effect - create ripple
        shapes.forEach(shape => {
            shape.addEventListener('click', function(e) {
                // Create ripple effect
                const ripple = document.createElement('div');
                ripple.style.position = 'absolute';
                ripple.style.width = '200px';
                ripple.style.height = '200px';
                ripple.style.borderRadius = '50%';
                ripple.style.background = 'rgba(255, 255, 255, 0.5)';
                ripple.style.pointerEvents = 'none';
                ripple.style.left = (e.offsetX - 100) + 'px';
                ripple.style.top = (e.offsetY - 100) + 'px';
                ripple.style.animation = 'ripple 0.6s ease-out';
                ripple.style.zIndex = '1000';
                
                this.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
                
                // Bounce effect
                this.style.animation = 'none';
                setTimeout(() => {
                    this.style.animation = '';
                }, 10);
            });
        });
    }
});

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        100% {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);


