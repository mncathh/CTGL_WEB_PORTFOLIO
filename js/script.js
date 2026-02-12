// ==============================================
// GLOBAL SCRIPT - WEBSITE WIDE FUNCTIONALITIES
// ==============================================

// ==============================================
// DARK MODE TOGGLE - ALL PAGES
// ==============================================

const darkModeToggle = document.getElementById('darkModeToggle');
const darkModeSlider = document.querySelector('.dark-mode-slider');
const body = document.body;

// Check for saved theme preference
const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'dark') {
    body.classList.add('dark-mode');
    darkModeSlider.innerHTML = '<i class="fas fa-moon"></i>';
} else {
    darkModeSlider.innerHTML = '<i class="fas fa-sun"></i>';
}

// Toggle dark mode
darkModeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    // Update icon
    if (body.classList.contains('dark-mode')) {
        darkModeSlider.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', 'dark');
    } else {
        darkModeSlider.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('theme', 'light');
    }
});


// ==============================================
// MOBILE NAVIGATION - ALL PAGES
// ==============================================

const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileNav = document.getElementById('mobileNav');
const mobileBackdrop = document.getElementById('mobileBackdrop');
const mobileCloseBtn = document.getElementById('mobileCloseBtn');

function openMobileNav() {
    mobileNav.classList.add('active');
    mobileBackdrop.classList.add('active');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    mobileNav.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeMobileNav() {
    mobileNav.classList.remove('active');
    mobileBackdrop.classList.remove('active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

// Event Listeners for mobile nav
if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', openMobileNav);
}

if (mobileCloseBtn) {
    mobileCloseBtn.addEventListener('click', closeMobileNav);
}

if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', closeMobileNav);
}

// Close mobile nav when a link is clicked
const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileNav);
});

// Close on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeMobileNav();
    }
});

// Auto-close mobile nav on tablet/desktop
window.addEventListener('resize', () => {
    if (window.innerWidth > 767 && mobileNav && mobileNav.classList.contains('active')) {
        closeMobileNav();
    }
});


// ==============================================
// ACTIVE LINK HIGHLIGHTING - ALL PAGES
// ==============================================

const currentPage = window.location.pathname.split('/').pop();
const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a, .footer-links a');

function setActiveLink(links, page) {
    links.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === page || (page === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

setActiveLink(navLinks, currentPage);


// ==============================================
// INDEX / HOME PAGE SPECIFIC
// ==============================================

// Floating icons animation enhancement
const floatingIcons = document.querySelectorAll('.floating-icon');
floatingIcons.forEach(icon => {
    // Add random animation delay for more natural movement
    const randomDelay = Math.random() * 2;
    icon.style.animationDelay = `${randomDelay}s`;
});

// Button click tracking for debugging (Home page)
document.addEventListener('DOMContentLoaded', function() {
    const hireMeBtn = document.querySelector('.btn-primary');
    const viewProjectsBtn = document.querySelector('.btn-secondary');
    const emailLink = document.querySelector('.social-icon[href^="https://mail.google.com"]');
    
    if (hireMeBtn) {
        console.log('Hire Me button found:', hireMeBtn.href);
    }
    
    if (viewProjectsBtn) {
        console.log('View Projects button found:', viewProjectsBtn.href);
    }
    
    if (emailLink) {
        console.log('Email link found:', emailLink.href);
    }
});


// ==============================================
// ABOUT PAGE SPECIFIC
// ==============================================

// Skills Toggle Functionality (Technical vs Soft Skills)
const technicalBtn = document.getElementById('technicalBtn');
const softBtn = document.getElementById('softBtn');
const skillsContainer = document.getElementById('skillsContainer');

if (technicalBtn && softBtn && skillsContainer) {
    technicalBtn.addEventListener('click', () => {
        technicalBtn.classList.add('active');
        softBtn.classList.remove('active');
        skillsContainer.classList.remove('soft-active');
    });
    
    softBtn.addEventListener('click', () => {
        softBtn.classList.add('active');
        technicalBtn.classList.remove('active');
        skillsContainer.classList.add('soft-active');
    });
}

// Resume Download Functionality (About Page)
const downloadResumeBtn = document.getElementById('downloadResumeBtn');
const downloadToast = document.getElementById('downloadToast');

if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener('click', async function() {
        const resumeUrl = 'CTGL_RESUME.pdf';
        const resumeFileName = 'Catherine-Tyra-Laguda-Resume.pdf';
        
        // Save original button state
        const originalHTML = this.innerHTML;
        const originalText = this.textContent;
        
        // Show loading state
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Downloading...';
        this.disabled = true;
        
        try {
            // Method 1: Use fetch to force download
            const response = await fetch(resumeUrl);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const blob = await response.blob();
            const blobUrl = window.URL.createObjectURL(blob);
            
            // Create temporary link
            const link = document.createElement('a');
            link.href = blobUrl;
            link.download = resumeFileName;
            
            // Set link to be invisible
            link.style.display = 'none';
            document.body.appendChild(link);
            
            // Trigger download
            link.click();
            
            // Cleanup
            setTimeout(() => {
                document.body.removeChild(link);
                window.URL.revokeObjectURL(blobUrl);
            }, 100);
            
            // Show success toast
            showDownloadToast('success', 'Resume download started!');
            
        } catch (error) {
            console.log('Fetch method failed, trying alternative:', error);
            
            // Method 2: Alternative approach
            try {
                const link = document.createElement('a');
                link.href = resumeUrl;
                link.download = resumeFileName;
                
                // Add timestamp to prevent caching
                link.href += '?forceDownload=true&t=' + Date.now();
                
                link.style.display = 'none';
                document.body.appendChild(link);
                link.click();
                
                setTimeout(() => {
                    document.body.removeChild(link);
                }, 100);
                
                showDownloadToast('success', 'Resume download initiated!');
                
            } catch (innerError) {
                console.error('All download methods failed:', innerError);
                
                // Final fallback: Open in new tab with instructions
                showDownloadToast('info', 'Opening PDF. Please use "Save As" from your browser menu.');
                window.open(resumeUrl, '_blank');
            }
        } finally {
            // Reset button after a short delay
            setTimeout(() => {
                this.innerHTML = originalHTML;
                this.disabled = false;
                this.textContent = originalText;
            }, 1500);
        }
    });
}

// Toast notification function for downloads
function showDownloadToast(type, message) {
    const downloadToast = document.getElementById('downloadToast');
    if (!downloadToast) return;
    
    // Set toast content and style
    downloadToast.textContent = message;
    downloadToast.className = '';
    downloadToast.classList.add(`toast-${type}`);
    
    // Add icon
    const icon = document.createElement('i');
    icon.className = type === 'success' ? 'fas fa-check-circle' : 
                    type === 'error' ? 'fas fa-exclamation-circle' : 
                    'fas fa-info-circle';
    icon.style.marginRight = '8px';
    
    downloadToast.prepend(icon);
    downloadToast.style.display = 'block';
    
    // Remove toast after 3 seconds
    setTimeout(() => {
        downloadToast.style.display = 'none';
        downloadToast.textContent = '';
    }, 3000);
}


// ==============================================
// PROJECTS PAGE SPECIFIC
// ==============================================

// Project Data
const projectsData = {
    dental: {
        title: "Buencamino Dental Clinic Website",
        subtitle: "Responsive Dental Services Website",
        description: "A fully responsive website for Buencamino Dental Clinic, designed to showcase their services, provide information to patients, and improve online presence.",
        features: [
            "Fully responsive design for all devices",
            "Online appointment scheduling system",
            "Google Maps integration for location",
            "Contact form with email notifications"
        ],
        tech: ["HTML5", "CSS", "JavaScript"],
        images: [
            { src: "images/BDS_HOME.png", alt: "Dental Clinic Homepage", caption: "Homepage Design" },
            { src: "images/BDS_ABOUT.png", alt: "About Page", caption: "About Section" },
            { src: "images/BDS_SERVICES.png", alt: "Services Page", caption: "Services Section" },
        ],
        liveUrl: "https://mncathh.github.io/Buencamino-Dental-Specialist/index.html",
        codeUrl: "https://github.com/mncathh/Buencamino-Dental-Specialist.git"
    },
    printing: {
        title: "LML Art n Sign - Printing Shop Website",
        subtitle: "WordPress E-commerce Printing Shop",
        description: "A complete WordPress website for a local printing business, featuring product catalog, custom quote calculator, blog, and contact management system.",
        features: [
            "WordPress CMS for easy content management",
            "Custom product catalog with categories",
            "SEO optimized structure"
        ],
        tech: ["WordPress"],
        images: [
            { src: "images/LML_HOME.png", alt: "Printing Shop Homepage", caption: "Homepage" },
            { src: "images/LML_ABOUT.png", alt: "About Page", caption: "About Section" },
            { src: "images/LML_BLOG.png", alt: "Blog Page", caption: "Blog Section" },
        ],
        liveUrl: "https://lmlartsnsign.com/",
        codeUrl: null
    },
    coffee: {
        title: "Singku Cafe - Coffee Shop Website",
        subtitle: "Responsive Cafe & Coffee Shop Website",
        description: "A modern, responsive website for a coffee shop featuring menu display, online ordering system, and cafe location information with interactive features.",
        features: [
            "Interactive menu with categories",
            "Online ordering with cart functionality",
            "Location map with directions",
            "Image gallery with lightbox",
            "Contact form with validation"
        ],
        tech: ["HTML5", "CSS3", "JavaScript"],
        images: [
            { src: "images/SINGKU_HOME.png", alt: "Coffee Shop Homepage", caption: "Homepage" },
            { src: "images/SINGKU_ABOUT.png", alt: "About Page", caption: "About Section" },
            { src: "images/SINGKU_SERVICES.png", alt: "Menu Page", caption: "Menu Section" },
        ],
        liveUrl: "https://mncathh.github.io/Singku-Cafe-/index.html",
        codeUrl: "https://github.com/mncathh/Singku-Cafe-.git"
    },
    glamtips: {
        title: "GlamTips - Nail & Lashes Salon Website",
        subtitle: "Vue.js Beauty Salon Management System",
        description: "A comprehensive web application for managing beauty salon appointments, staff schedules, services, and customer relationships.",
        features: [
            "Real-time appointment booking system",
            "Service catalog with pricing",
            "Admin dashboard for management"
        ],
        tech: ["Vue.js", "JavaScript", "CSS", "Node.js", "Express.js", "MongoDB"],
        images: [
            { src: "images/GLAMTIPS_HOME.png", alt: "Salon Homepage", caption: "Homepage" },
            { src: "images/GLAMTIPS_ABOUT.png", alt: "About Page", caption: "About Section" },
            { src: "images/GLAMTIPS_SERVICES.png", alt: "Services Page", caption: "Services Catalog" }
        ],
        liveUrl: null,
        codeUrl: "https://github.com/mncathh/6WCSERVER-WD-20X-GlamTips.git"
    },
    jeepneygo: {
        title: "JeepneyGo - Route Guide Application",
        subtitle: "Flutter-based Commuter Navigation App",
        description: "A mobile application that helps commuters in Angeles City navigate jeepney routes using landmarks and provides offline access to route information.",
        features: [
            "Offline route navigation",
            "Landmark-based directions",
            "Route saving for frequent trips"
        ],
        tech: ["Flutter", "Dart", "Firebase"],
        images: [
            { src: "images/JeepneyGo_WELCOME.png", alt: "App Homepage", caption: "Home Screen" },
            { src: "images/JeepneyGo_HOME.png", alt: "App Home", caption: "Home Page" },
            { src: "images/JeepneyGo_ADD.png", alt: "Add Route", caption: "Add Route" },
            { src: "images/JeepneyGo_VIEW.png", alt: "View Offline Routes", caption: "Offline Mode" }
        ],
        liveUrl: null,
        codeUrl: "https://github.com/mncathh/JeepneyGo.git"
    },
    watchflix: {
        title: "Watchflix - Subscription Application",
        subtitle: "Java Console Subscription Management System",
        description: "A comprehensive Java console application for managing streaming service subscriptions with history tracking, status monitoring, and error handling.",
        features: [
            "User account management",
            "Multiple subscription tiers",
            "Subscription history logs",
            "Error handling and validation",
        ],
        tech: ["Java"],
        images: [
            { src: "images/watchflix_HOME.png", alt: "Main Menu", caption: "Main Menu" },
            { src: "images/watchflix_SUB.png", alt: "Subscription Management", caption: "Subscription Management" },
            { src: "images/watchflix_EDIT.png", alt: "Edit Subscription", caption: "Edit Subscription" },
            { src: "images/watchflix_CANCEL.png", alt: "Cancel Subscription", caption: "Cancel Subscription" }
        ],
        liveUrl: null,
        codeUrl: "https://github.com/mncathh/WATCHFLIX-SUBSCRIPTION-APPLICATION.git"
    }
};

// Modal Elements
const modal = document.getElementById('projectModal');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');

// Function to open modal with project data
function openProjectModal(projectId) {
    const project = projectsData[projectId];
    if (!project) return;
    
    // Generate gallery HTML
    let galleryHTML = '';
    if (project.images && project.images.length > 0) {
        galleryHTML = `
            <div class="modal-gallery">
                <div class="main-gallery-image">
                    <img src="${project.images[0].src}" alt="${project.images[0].alt}" id="mainImage">
                </div>
                <div class="gallery-thumbnails" id="galleryThumbnails">
                    ${project.images.map((img, index) => `
                        <div class="thumbnail-item ${index === 0 ? 'active' : ''}" data-index="${index}">
                            <img src="${img.src}" alt="${img.alt}">
                            <div class="thumbnail-number">${index + 1}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    // Generate tech tags HTML
    const techTagsHTML = project.tech.map(tech => 
        `<span class="tech-tag">${tech}</span>`
    ).join('');
    
    // Generate links HTML
    let linksHTML = '';
    if (project.liveUrl || project.codeUrl) {
        linksHTML = `
            <div class="modal-links">
                <h4>Project Links</h4>
                <div class="modal-actions">
                    ${project.liveUrl ? `
                        <a href="${project.liveUrl}" target="_blank" class="btn btn-primary">
                            <i class="fas fa-external-link-alt"></i>
                            View Live Website
                        </a>
                    ` : ''}
                    
                    ${project.codeUrl ? `
                        <a href="${project.codeUrl}" target="_blank" class="btn btn-secondary">
                            <i class="fab fa-github"></i>
                            View Source Code
                        </a>
                    ` : ''}
                </div>
            </div>
        `;
    }
    
    // Generate full modal HTML
    const modalHTML = `
        <div class="modal-header">
            <h2 class="modal-title">${project.title}</h2>
            <p class="modal-subtitle">${project.subtitle}</p>
        </div>
        
        ${galleryHTML}
        
        <div class="modal-details">
            <div class="modal-main">
                <h3>Project Overview</h3>
                <p class="modal-description">${project.description}</p>
                
                <div class="modal-features">
                    <h4>Key Features</h4>
                    <ul>
                        ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
            </div>
            
            <div class="modal-sidebar">
                <div class="modal-tech-stack">
                    <h4>Technologies Used</h4>
                    <div class="modal-tech-tags">
                        ${techTagsHTML}
                    </div>
                </div>
                
                ${linksHTML}
            </div>
        </div>
    `;
    
    // Insert content and show modal
    modalContent.innerHTML = modalHTML;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Initialize thumbnail click events
    initializeGallery();
}

// Initialize gallery functionality
function initializeGallery() {
    const thumbnails = document.querySelectorAll('.thumbnail-item');
    const mainImage = document.getElementById('mainImage');
    
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            const index = this.getAttribute('data-index');
            const projectId = getCurrentProjectId();
            
            if (projectId && projectsData[projectId].images[index]) {
                // Update main image
                mainImage.src = projectsData[projectId].images[index].src;
                mainImage.alt = projectsData[projectId].images[index].alt;
                
                // Update active thumbnail
                thumbnails.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
}

// Get current project ID from modal title
function getCurrentProjectId() {
    const modalTitle = document.querySelector('.modal-title');
    if (!modalTitle) return null;
    
    const title = modalTitle.textContent;
    return Object.keys(projectsData).find(key => 
        projectsData[key].title === title
    );
}

// Close modal
function closeModal() {
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Event Listeners for modal
if (modalClose) {
    modalClose.addEventListener('click', closeModal);
}

if (modal) {
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
}

// Close on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
        closeModal();
    }
});

// Make project cards clickable (Projects page only)
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', function(e) {
        // Don't open modal if clicking on links inside the card
        if (e.target.tagName === 'A' || e.target.closest('a')) {
            return;
        }
        
        const projectId = this.getAttribute('data-project');
        if (projectId) {
            openProjectModal(projectId);
        }
    });
});

// Add hover effect to project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.cursor = 'pointer';
    });
});


// ==============================================
// RESUME PAGE SPECIFIC
// ==============================================

// Resume download from Resume page
const resumeDownloadBtn = document.getElementById('resumeDownloadBtn');

if (resumeDownloadBtn) {
    resumeDownloadBtn.addEventListener('click', async function() {
        const resumeUrl = 'CTGL_RESUME.pdf';
        const resumeFileName = 'Catherine-Tyra-Laguda-Resume.pdf';
        
        // Save original button state
        const originalHTML = this.innerHTML;
        const originalText = this.textContent;
        
        // Show loading state
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Downloading...';
        this.disabled = true;
        
        try {
            // Create a temporary link element
            const link = document.createElement('a');
            link.href = resumeUrl;
            link.download = resumeFileName;
            
            // Append to body, click, and remove
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Show success toast
            showResumeToast('success', 'Resume downloaded successfully!');
            
        } catch (error) {
            // Show error toast
            showResumeToast('error', 'Failed to download resume. Please try again.');
            console.error('Download error:', error);
        } finally {
            // Reset button after a short delay
            setTimeout(() => {
                this.innerHTML = originalHTML;
                this.disabled = false;
                this.textContent = originalText;
            }, 1000);
        }
    });
}

// Toast notification for Resume page
function showResumeToast(type, message) {
    // Remove existing toasts
    const existingToasts = document.querySelectorAll('.resume-toast');
    existingToasts.forEach(toast => toast.remove());
    
    // Create new toast
    const toast = document.createElement('div');
    toast.className = `resume-toast ${type === 'success' ? 'toast-success' : 'toast-error'}`;
    toast.textContent = message;
    
    // Add icon based on type
    const icon = document.createElement('i');
    icon.className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
    icon.style.marginRight = '8px';
    
    toast.prepend(icon);
    document.body.appendChild(toast);
    
    // Remove toast after 3 seconds
    setTimeout(() => {
        if (toast.parentNode) {
            toast.remove();
        }
    }, 3000);
}


// ==============================================
// CONTACT PAGE SPECIFIC
// ==============================================

// Formspree Form Handling
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form values
        const name = this.querySelector('input[name="name"]').value.trim();
        const email = this.querySelector('input[name="email"]').value.trim();
        const message = this.querySelector('textarea[name="message"]').value.trim();
        
        // Validate form
        if (!name || !email || !message) {
            showFormStatus('Please fill in all fields.', 'error');
            return;
        }
        
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFormStatus('Please enter a valid email address.', 'error');
            return;
        }
        
        // Show loading state
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        formStatus.textContent = '';
        formStatus.className = '';
        
        try {
            // Send to Formspree
            const response = await fetch(this.action, {
                method: 'POST',
                body: new FormData(this),
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                // Success
                showFormStatus('Message sent successfully! I\'ll get back to you soon.', 'success');
                contactForm.reset();
                
                // Clear success message after 5 seconds
                setTimeout(() => {
                    formStatus.textContent = '';
                    formStatus.className = '';
                }, 5000);
            } else {
                // Formspree error
                const errorData = await response.json();
                showFormStatus('Failed to send message. Please try again.', 'error');
                console.error('Formspree error:', errorData);
            }
        } catch (error) {
            // Network error
            showFormStatus('Network error. Please check your connection and try again.', 'error');
            console.error('Network error:', error);
        } finally {
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}

function showFormStatus(message, type) {
    if (formStatus) {
        formStatus.textContent = message;
        formStatus.className = `form-status ${type}`;
    }
}


// ==============================================
// DOCUMENT READY INITIALIZATIONS
// ==============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded - script initialized');
    console.log('Current page:', currentPage);
    
    // Additional initializations can go here
});