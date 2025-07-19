// Initialize AOS animations
AOS.init({
    duration: 1000,
    once: true
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animate progress bars when they come into view
const progressBars = document.querySelectorAll('.progress-bar');
const animateProgressBars = () => {
    progressBars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const width = bar.getAttribute('data-width');
            bar.style.width = width + '%';
        }
    });
};

window.addEventListener('scroll', animateProgressBars);
window.addEventListener('load', animateProgressBars);

// Parallax effect for hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.style.backgroundPositionY = `${rate}px`;
    }
});

// Card hover effects
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in-out';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // Add loaded class to trigger animations
    document.querySelectorAll('.loading').forEach(el => {
        el.classList.add('loaded');
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationDelay = '0s';
            entry.target.style.animationFillMode = 'forwards';
            
            // Add custom animations for specific elements
            if (entry.target.classList.contains('skill-item')) {
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.opacity = '1';
            }
        }
    });
}, observerOptions);

// Observe all animated elements
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });
});

// Add bounce effect to buttons
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Don't prevent default for form submissions
            if (this.type !== 'submit') {
                e.preventDefault();
            }
            
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // If it's an anchor with href, navigate after animation
            if (this.tagName === 'A' && this.getAttribute('href') && this.type !== 'submit') {
                const href = this.getAttribute('href');
                if (href.startsWith('#')) {
                    setTimeout(() => {
                        const target = document.querySelector(href);
                        if (target) {
                            target.scrollIntoView({ behavior: 'smooth' });
                        }
                    }, 200);
                }
            }
        });
    });
});

// Skills animation on scroll
function animateSkills() {
    const skillsSection = document.getElementById('skills');
    const rect = skillsSection.getBoundingClientRect();
    
    if (rect.top < window.innerHeight && rect.bottom > 0) {
        document.querySelectorAll('.skill-item').forEach((item, index) => {
            setTimeout(() => {
                item.style.transform = 'translateY(0)';
                item.style.opacity = '1';
            }, index * 200);
        });
    }
}

window.addEventListener('scroll', animateSkills);

// Portfolio filter functionality (if needed for future expansion)
function filterPortfolio(category) {
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    portfolioItems.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
            item.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
            item.style.display = 'none';
        }
    });
}

// Add custom cursor effect (optional)
document.addEventListener('mousemove', function(e) {
    const cursor = document.querySelector('.custom-cursor');
    if (cursor) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    }
});

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply throttling to scroll events
const throttledScrollHandler = throttle(() => {
    animateProgressBars();
    animateSkills();
}, 100);

window.addEventListener('scroll', throttledScrollHandler);

// Lazy loading for images (if you add real images later)
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('loading');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading when DOM is ready
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Gallery state
let currentGallery = null;
let currentImageIndex = 0;

// Enhanced Gallery Functions
async function openGallery(galleryId) {
    const lightbox = document.getElementById('lightbox');
    const title = document.getElementById('gallery-title');
    const galleryImagesContainer = document.querySelector('.gallery-images');
    
    try {
        // Read the JSON file directly
        const response = await fetch(`./${galleryId}.json`);
        if (!response.ok) {
            throw new Error(`Gallery ${galleryId} not found`);
        }
        
        const gallery = await response.json();
        
        // Set current gallery and reset index
        currentGallery = gallery;
        currentImageIndex = 0;
        
        // Set title
        title.textContent = gallery.title;
        
        // Clear and populate images with click handlers
        galleryImagesContainer.innerHTML = '';
        gallery.images.forEach((image, index) => {
            const imgContainer = document.createElement('div');
            imgContainer.className = 'gallery-image-container';
            imgContainer.dataset.index = index;
            
            const img = document.createElement('img');
            img.src = image.src;
            img.alt = image.alt;
            img.className = 'gallery-image';
            img.loading = 'lazy';
            img.addEventListener('click', () => expandImageInGallery(index));
            
            // Add image counter
            const counter = document.createElement('div');
            counter.className = 'image-counter';
            counter.textContent = `${index + 1}/${gallery.images.length}`;
            
            imgContainer.appendChild(img);
            imgContainer.appendChild(counter);
            galleryImagesContainer.appendChild(imgContainer);
        });
        
        // Add fade-in animation
        lightbox.style.display = 'flex';
        lightbox.classList.add('lightbox-fade-in');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
    } catch (error) {
        console.error('Error loading gallery:', error);
        title.textContent = 'Gallery Not Available';
        galleryImagesContainer.innerHTML = '<div class="error-message"><i class="bi bi-exclamation-triangle"></i><p>This gallery could not be loaded. Make sure you\'re running from a web server.</p></div>';
        lightbox.style.display = 'flex';
        lightbox.classList.add('lightbox-fade-in');
        document.body.style.overflow = 'hidden';
    }
}

// Gallery state tracking
let isExpanded = false;

// Expand image within gallery container
function expandImageInGallery(imageIndex) {
    if (!currentGallery || isExpanded) return;
    
    currentImageIndex = imageIndex;
    isExpanded = true;
    
    const galleryImagesContainer = document.querySelector('.gallery-images');
    const imageContainers = galleryImagesContainer.querySelectorAll('.gallery-image-container');
    const selectedContainer = imageContainers[imageIndex];
    
    // Clone the selected container and make it fullscreen
    const expandedContainer = selectedContainer.cloneNode(true);
    expandedContainer.classList.add('expanded');
    expandedContainer.id = 'expanded-image-container';
    
    // Add navigation overlay
    const navOverlay = document.createElement('div');
    navOverlay.className = 'image-nav-overlay';
    navOverlay.innerHTML = `
        <button class="nav-btn prev-btn" onclick="navigateExpanded(-1)" ${currentImageIndex === 0 ? 'style="display:none"' : ''}>
            <i class="bi bi-chevron-left"></i>
        </button>
        <button class="nav-btn next-btn" onclick="navigateExpanded(1)" ${currentImageIndex === currentGallery.images.length - 1 ? 'style="display:none"' : ''}>
            <i class="bi bi-chevron-right"></i>
        </button>
        <button class="close-expanded-btn" onclick="collapseImage()">
            <i class="bi bi-x-lg"></i>
        </button>
        <div class="image-info">
            <span>${currentImageIndex + 1} / ${currentGallery.images.length}</span>
            <p>${currentGallery.images[currentImageIndex].alt}</p>
        </div>
    `;
    
    expandedContainer.appendChild(navOverlay);
    
    // Append to body to break out of lightbox constraints
    document.body.appendChild(expandedContainer);
}

// Navigate between images in expanded view
function navigateExpanded(direction) {
    if (!currentGallery || !isExpanded) return;
    
    const newIndex = currentImageIndex + direction;
    if (newIndex < 0 || newIndex >= currentGallery.images.length) return;
    
    const expandedContainer = document.getElementById('expanded-image-container');
    if (expandedContainer) {
        const img = expandedContainer.querySelector('.gallery-image');
        const imageInfo = expandedContainer.querySelector('.image-info');
        const prevBtn = expandedContainer.querySelector('.prev-btn');
        const nextBtn = expandedContainer.querySelector('.next-btn');
        
        // Update the current image and info immediately
        currentImageIndex = newIndex;
        
        // Update image
        img.src = currentGallery.images[currentImageIndex].src;
        img.alt = currentGallery.images[currentImageIndex].alt;
        
        // Update info
        imageInfo.querySelector('span').textContent = `${currentImageIndex + 1} / ${currentGallery.images.length}`;
        imageInfo.querySelector('p').textContent = currentGallery.images[currentImageIndex].alt;
        
        // Update navigation buttons
        prevBtn.style.display = currentImageIndex === 0 ? 'none' : 'flex';
        nextBtn.style.display = currentImageIndex === currentGallery.images.length - 1 ? 'none' : 'flex';
    }
}

// Collapse expanded image
function collapseImage() {
    if (!isExpanded) return;
    
    const expandedContainer = document.getElementById('expanded-image-container');
    if (expandedContainer) {
        expandedContainer.remove();
    }
    
    isExpanded = false;
}

function closeLightbox(event) {
    // Only close if clicked on the overlay background, not on the content
    if (event && event.target !== event.currentTarget) {
        return;
    }
    
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('lightbox-fade-in');
    lightbox.classList.add('lightbox-fade-out');
    
    setTimeout(() => {
        lightbox.style.display = 'none';
        lightbox.classList.remove('lightbox-fade-out');
        document.body.style.overflow = 'auto'; // Restore scrolling
    }, 300);
}

// Enhanced keyboard support for gallery and expanded view
document.addEventListener('keydown', function(event) {
    const lightbox = document.getElementById('lightbox');
    
    if (event.key === 'Escape') {
        if (isExpanded) {
            collapseImage();
        } else if (lightbox && lightbox.style.display === 'flex') {
            closeLightbox();
        }
    } else if (isExpanded) {
        if (event.key === 'ArrowRight') {
            event.preventDefault();
            navigateExpanded(1);
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            navigateExpanded(-1);
        }
    }
});
