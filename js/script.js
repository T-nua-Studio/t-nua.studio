// Mobile navigation
const navToggle = document.querySelector('.hamburger');
const navMenu = navToggle && document.getElementById(navToggle.getAttribute('aria-controls'));

if (navToggle && navMenu) {
    const narrowNav = window.matchMedia('(max-width: 768px)');
    const supportsPopover = 'popoverTargetElement' in HTMLButtonElement.prototype;

    function setExpanded(expanded) {
        navToggle.setAttribute('aria-expanded', String(expanded));
    }

    function closeMenu() {
        if (!narrowNav.matches) return;
        if (supportsPopover) {
            if (navMenu.matches(':popover-open')) navMenu.hidePopover();
        } else {
            navMenu.hidden = true;
            setExpanded(false);
        }
    }

    function updateNavigation() {
        if (supportsPopover && narrowNav.matches) {
            navMenu.setAttribute('popover', 'auto');
            navToggle.setAttribute('popovertarget', navMenu.id);
        } else if (supportsPopover) {
            navMenu.removeAttribute('popover');
            navToggle.removeAttribute('popovertarget');
        } else {
            navMenu.hidden = narrowNav.matches;
        }
        setExpanded(false);
    }

    if (supportsPopover) {
        navMenu.addEventListener('beforetoggle', (event) => {
            setExpanded(event.newState === 'open');
        });
    } else {
        navToggle.addEventListener('click', () => {
            navMenu.hidden = !navMenu.hidden;
            setExpanded(!navMenu.hidden);
        });
        navToggle.closest('nav').addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && narrowNav.matches && !navMenu.hidden) {
                closeMenu();
                navToggle.focus();
            }
        });
    }

    navMenu.addEventListener('click', (event) => {
        if (event.target.closest('a[href]') && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
            closeMenu();
        }
    });

    updateNavigation();
    navToggle.closest('.nav-container').classList.add('nav-enhanced');
    narrowNav.addEventListener('change', updateNavigation);
}

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        }
    }
});

// Intersection Observer for animations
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

// Animate elements on scroll
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.service-card, .project-card, .gallery-item, .client-logo');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// HubSpot contact form. The form itself owns validation and submission;
// this code only loads the official embed once and manages the modal.
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.querySelector('#contact-dialog');
    const openButton = document.querySelector('[data-open-contact-form]');
    const target = document.querySelector('#hubspot-contact-form');
    if (!modal || !openButton || !target) return;

    const loading = modal.querySelector('[data-contact-loading]');
    const error = modal.querySelector('[data-contact-error]');
    const HUBSPOT_FORM_ID = '10e6f99d-19ac-4544-900b-5d2edc31ce70';
    const HUBSPOT_SCRIPT_SRC = 'https://js-eu1.hsforms.net/forms/embed/146755814.js';
    let loadingTimeout;

    function showFallback() {
        loading.hidden = true;
        error.hidden = false;
    }

    window.addEventListener('hs-form-event:on-ready', (event) => {
        if (event.detail?.formId !== HUBSPOT_FORM_ID) return;

        const iframe = target.querySelector('iframe');
        if (!iframe || !target.inert) return;

        const observer = new ResizeObserver(() => {
            if (!iframe.offsetHeight) return;
            observer.disconnect();
            iframe.title = 'Contact form';
            clearTimeout(loadingTimeout);
            loading.hidden = true;
            error.hidden = true;
            target.inert = false;
        });
        observer.observe(iframe);
    });

    openButton.addEventListener('click', () => {
        modal.showModal();
        if (target.firstChild) return;

        loading.hidden = false;
        error.hidden = true;

        const container = document.createElement('div');
        container.className = 'hs-form-frame';
        container.dataset.region = 'eu1';
        container.dataset.formId = HUBSPOT_FORM_ID;
        container.dataset.portalId = '146755814';
        target.appendChild(container);

        const script = document.createElement('script');
        script.src = HUBSPOT_SCRIPT_SRC;
        script.addEventListener('error', () => {
            clearTimeout(loadingTimeout);
            script.remove();
            container.remove();
            showFallback();
        }, { once: true });
        loadingTimeout = setTimeout(showFallback, 15000);
        document.head.appendChild(script);
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
        let pressedOutside = false;
        function isOutside(event) {
            const bounds = modal.getBoundingClientRect();
            return event.clientX < bounds.left || event.clientX > bounds.right ||
                event.clientY < bounds.top || event.clientY > bounds.bottom;
        }

        modal.addEventListener('pointerdown', (event) => { pressedOutside = isOutside(event); });
        modal.addEventListener('pointerup', (event) => {
            if (pressedOutside && isOutside(event)) modal.close();
            pressedOutside = false;
        });
        modal.addEventListener('pointercancel', () => { pressedOutside = false; });
    }
});

// Parallax effect for hero elements
window.addEventListener('scroll', () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-cube, .floating-sphere, .floating-pyramid');
    
    if (parallaxElements.length > 0) {
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }
});

// Typing animation for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Initialize typing animation for hero title only if it contains the default demo text
// This prevents overwriting the actual page name like 'Cockaigne'
document.addEventListener('DOMContentLoaded', () => {
    const titleLines = document.querySelectorAll('.title-line');
    // Only run typing animation if the text is the demo placeholder
    const demoTexts = ['WORD', 'OF', 'FUTURE'];
    titleLines.forEach((line, index) => {
        if (demoTexts.includes(line.textContent.trim())) {
            setTimeout(() => {
                typeWriter(line, demoTexts[index], 150);
            }, index * 500);
        }
    });
});

// Video play button functionality
const playButton = document.querySelector('.play-button');
if (playButton) {
    playButton.addEventListener('click', () => {
        // This would integrate with your actual video player
        alert('Video player would open here');
    });
}

// Client logo hover effects
const clientLogos = document.querySelectorAll('.client-logo');
clientLogos.forEach(logo => {
    logo.addEventListener('mouseenter', () => {
        logo.style.transform = 'translateY(-10px) scale(1.05)';
    });
    
    logo.addEventListener('mouseleave', () => {
        logo.style.transform = 'translateY(0) scale(1)';
    });
});

// Project card interactions
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
        card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = 'none';
    });
});

// Add loading animation
window.addEventListener('load', () => {
    const loading = document.querySelector('.loading');
    if (loading) {
        setTimeout(() => {
            loading.classList.add('fade-out');
            setTimeout(() => {
                loading.style.display = 'none';
            }, 500);
        }, 1000);
    }
});

// Scroll progress indicator
const scrollProgress = document.querySelector('.scroll-progress');
if (scrollProgress) {
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        scrollProgress.style.width = scrollPercent + '%';
    });
}

function setupBackgroundVideos() {
    const videos = Array.from(document.querySelectorAll('video[data-motion]'));
    if (!videos.length) return;

    const motionKey = 'tnua-motion-paused';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hover = window.matchMedia('(hover: hover)');
    const visible = new Set();
    const heroVideo = document.querySelector('video[data-motion="hero"]');
    const heroSection = heroVideo?.closest('.hero');
    let heroHovered = false;
    let paused = false;

    try {
        paused = localStorage.getItem(motionKey) === 'true';
    } catch {
        // Keep the control usable when browser storage is blocked.
    }

    function syncVideo(video) {
        const waitingForHover = video === heroVideo && hover.matches && !heroHovered;
        if (paused || reducedMotion.matches || document.hidden || !visible.has(video) || waitingForHover) {
            video.pause();
            return;
        }

        if (!video.hasAttribute('src')) video.src = video.dataset.src;
        if (video.paused) video.play().catch(() => {});
    }

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'consent-button motion-toggle';

    function syncMotion() {
        button.textContent = paused ? 'Play animations' : 'Pause animations';
        button.hidden = reducedMotion.matches;
        videos.forEach(syncVideo);
    }

    button.addEventListener('click', () => {
        paused = !paused;
        try {
            localStorage.setItem(motionKey, String(paused));
        } catch {
            // The choice still applies to this page.
        }
        syncMotion();
    });
    document.body.appendChild(button);

    if (heroSection) {
        heroSection.addEventListener('pointerenter', (event) => {
            if (event.pointerType === 'touch') return;
            heroHovered = true;
            syncVideo(heroVideo);
        });
        heroSection.addEventListener('pointerleave', () => {
            heroHovered = false;
            syncVideo(heroVideo);
        });
        heroVideo.addEventListener('playing', () => heroVideo.classList.add('playing'));
        heroVideo.addEventListener('pause', () => heroVideo.classList.remove('playing'));
        hover.addEventListener('change', () => syncVideo(heroVideo));
    }

    const visibilityObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.1) visible.add(entry.target);
            else visible.delete(entry.target);
            syncVideo(entry.target);
        }
    }, { threshold: 0.1 });
    videos.forEach((video) => visibilityObserver.observe(video));
    document.addEventListener('visibilitychange', syncMotion);
    reducedMotion.addEventListener('change', syncMotion);
    syncMotion();
}

document.addEventListener('DOMContentLoaded', function() {
    setupBackgroundVideos();

    // ========= PROJECT FILTER FUNCTIONALITY =========
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const selectedFilter = this.getAttribute('data-filter');
                
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filter projects
                projectCards.forEach(card => {
                    const tags = card.getAttribute('data-tags') || '';
                    
                    if (selectedFilter === 'all' || tags.includes(selectedFilter)) {
                        card.removeAttribute('data-hidden');
                        card.style.animation = 'fadeIn 0.4s ease';
                    } else {
                        card.setAttribute('data-hidden', 'true');
                    }
                });
            });
        });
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
const throttledScroll = throttle(() => {
    // Your scroll-based animations here
}, 16); // ~60fps

window.addEventListener('scroll', throttledScroll);
