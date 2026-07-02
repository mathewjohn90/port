/* ==========================================================================
   MATHEW JOHN - CLIENT-SIDE PORTFOLIO SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Theme Configuration & LocalStorage Toggle
    // ==========================================
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check saved theme or use system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light-theme');
    } else {
        body.classList.remove('light-theme');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-theme');
            if (body.classList.contains('light-theme')) {
                localStorage.setItem('theme', 'light');
            } else {
                localStorage.setItem('theme', 'dark');
            }
            // Trigger particles restart to adapt colors
            if (window.pJSDom && window.pJSDom.length > 0) {
                initParticles();
            }
        });
    }

    // ==========================================
    // 2. Custom Neon Cursor Lag & Scale
    // ==========================================
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');

    if (cursorDot && cursorOutline) {
        let mouseX = 0;
        let mouseY = 0;
        let outlineX = 0;
        let outlineY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Instantly place the inner dot
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        });

        // Lerp loop for the outline circle cursor for smooth lag effect
        const animateCursor = () => {
            const ease = 0.15; // Delay rate
            outlineX += (mouseX - outlineX) * ease;
            outlineY += (mouseY - outlineY) * ease;

            cursorOutline.style.left = `${outlineX}px`;
            cursorOutline.style.top = `${outlineY}px`;

            requestAnimationFrame(animateCursor);
        };
        animateCursor();

        // Hover expansions
        const interactiveElements = document.querySelectorAll('a, button, input, textarea, .skill-card, .project-card, .cert-card, .skills-filter-btn, .filter-btn');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.classList.add('hovered');
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.classList.remove('hovered');
            });
        });
    }

    // ==========================================
    // 3. Preloader Terminal & Screen Boot Loader
    // ==========================================
    const preloader = document.getElementById('preloader');
    const terminalLines = document.querySelectorAll('.preloader-terminal-lines .terminal-line');

    if (preloader) {
        // Sequential reveal of preloader lines
        terminalLines.forEach((line, index) => {
            setTimeout(() => {
                line.style.opacity = '1';
                line.style.display = 'block';
            }, index * 250);
        });

        // Fade out preloader screen after a fixed timeframe
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('fade-out');
                // Initialize scroll animations once loaded
                if (typeof AOS !== 'undefined') {
                    AOS.init({
                        duration: 1000,
                        once: true,
                        offset: 100,
                        easing: 'ease-out-cubic'
                    });
                }
            }, 1400);
        });

        // Fallback safety if window load takes too long
        setTimeout(() => {
            if (!preloader.classList.contains('fade-out')) {
                preloader.classList.add('fade-out');
                if (typeof AOS !== 'undefined') {
                    AOS.init({ duration: 1000, once: true });
                }
            }
        }, 3500);
    }

    // ==========================================
    // 4. Sticky Header Navigation & Active Links
    // ==========================================
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const handleNavbarScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }

        // Highlight active link depending on scroll coordinates
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleNavbarScroll);

    // ==========================================
    // 5. Scroll Progress Bar
    // ==========================================
    const scrollProgress = document.getElementById('scroll-progress');

    const handleScrollProgress = () => {
        const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalScrollHeight > 0) {
            const progressPercentage = (window.scrollY / totalScrollHeight) * 100;
            scrollProgress.style.width = `${progressPercentage}%`;
        }
    };

    window.addEventListener('scroll', handleScrollProgress);

    // ==========================================
    // 6. Mobile Side Navigation Drawer Control
    // ==========================================
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    if (mobileNavToggle && mobileNavDrawer) {
        mobileNavToggle.addEventListener('click', () => {
            mobileNavToggle.classList.toggle('open');
            mobileNavDrawer.classList.toggle('open');
        });

        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNavToggle.classList.remove('open');
                mobileNavDrawer.classList.remove('open');
            });
        });
    }

    // ==========================================
    // 7. Typed.js Subtitle Text Typing Setup
    // ==========================================
    if (document.getElementById('typed-text') && typeof Typed !== 'undefined') {
        new Typed('#typed-text', {
            strings: [
                'DevOps Engineer',
                'Cloud Enthusiast',
                'AWS Learner',
                'Automation Engineer'
            ],
            typeSpeed: 60,
            backSpeed: 40,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }

    // ==========================================
    // 8. Stat Counter Increment Animation
    // ==========================================
    const statCards = document.querySelectorAll('.stat-card');
    
    if (statCards.length > 0) {
        const animateCounters = (card) => {
            const numberEl = card.querySelector('.stat-number');
            const targetVal = parseInt(card.getAttribute('data-counter-target'), 10);
            const duration = 2000; // 2 seconds total count cycle
            const startVal = 0;
            let startTimestamp = null;

            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                const currentVal = Math.floor(progress * (targetVal - startVal) + startVal);
                numberEl.textContent = currentVal;
                
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                } else {
                    numberEl.textContent = targetVal;
                }
            };

            window.requestAnimationFrame(step);
        };

        // Trigger animation only when section scrolls into viewport
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        };

        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters(entry.target);
                    observer.unobserve(entry.target); // Trigger only once
                }
            });
        }, observerOptions);

        statCards.forEach(card => {
            counterObserver.observe(card);
        });
    }

    // ==========================================
    // 9. Technical Skill Cards Tag Filter
    // ==========================================
    const skillFilters = document.querySelectorAll('.skills-filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    if (skillFilters.length > 0 && skillCards.length > 0) {
        skillFilters.forEach(btn => {
            btn.addEventListener('click', () => {
                // Toggle active filters state
                skillFilters.forEach(f => f.classList.remove('active'));
                btn.classList.add('active');

                const targetCategory = btn.getAttribute('data-filter');

                skillCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    if (targetCategory === 'all' || cardCategory === targetCategory) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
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

    // ==========================================
    // 10. Project Cards Category Filter
    // ==========================================
    const projectFilters = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (projectFilters.length > 0 && projectCards.length > 0) {
        projectFilters.forEach(btn => {
            btn.addEventListener('click', () => {
                projectFilters.forEach(f => f.classList.remove('active'));
                btn.classList.add('active');

                const targetCategory = btn.getAttribute('data-filter');

                projectCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    if (targetCategory === 'all' || cardCategory === targetCategory) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // ==========================================
    // 11. Contact Form Simulated Transmission
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const formResponse = document.getElementById('form-response');

    if (contactForm && formResponse) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Fetch input strings
            const name = document.getElementById('form-name').value;
            const email = document.getElementById('form-email').value;
            const message = document.getElementById('form-message').value;

            // Simple validation check
            if (!name || !email || !message) {
                formResponse.className = 'form-response-msg error';
                formResponse.textContent = 'DATA TRANSMISSION INCOMPLETE. ALL CORE NODES REQUIRE INPUTS.';
                return;
            }

            // Show automated processing status
            formResponse.className = 'form-response-msg';
            formResponse.style.color = 'var(--neon-blue)';
            formResponse.textContent = 'CONNECTING TO SEND-SMTP PIPELINE... RESOLVING NODES...';

            setTimeout(() => {
                formResponse.className = 'form-response-msg success';
                formResponse.textContent = `TRANSMISSION SUCCESSFUL! INCOMING MESSAGE RECEIVED FROM ${name.toUpperCase()}.`;
                
                // Clear fields
                contactForm.reset();

                // Clear status notification after brief period
                setTimeout(() => {
                    formResponse.textContent = '';
                }, 5000);

            }, 1800);
        });
    }

    // ==========================================
    // 12. Floating Back to Top Button Control
    // ==========================================
    const backToTopBtn = document.getElementById('back-to-top');

    const handleBackToTopVisibility = () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    };

    window.addEventListener('scroll', handleBackToTopVisibility);

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ==========================================
    // 13. Particles.js Configuration & Theme Sync
    // ==========================================
    const initParticles = () => {
        const isLightTheme = body.classList.contains('light-theme');
        
        // Define color states based on theme
        const particleColor = isLightTheme ? '#0066cc' : '#00f0ff';
        const lineColor = isLightTheme ? '#0066cc' : '#00f0ff';
        const bgDotOpacity = isLightTheme ? 0.15 : 0.25;

        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 55,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": particleColor
                },
                "shape": {
                    "type": "circle",
                    "stroke": {
                        "width": 0,
                        "color": "#000000"
                    }
                },
                "opacity": {
                    "value": bgDotOpacity,
                    "random": false,
                    "anim": {
                        "enable": true,
                        "speed": 0.5,
                        "opacity_min": 0.1,
                        "sync": false
                    }
                },
                "size": {
                    "value": 2.5,
                    "random": true,
                    "anim": {
                        "enable": true,
                        "speed": 2,
                        "size_min": 0.8,
                        "sync": false
                    }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 160,
                    "color": lineColor,
                    "opacity": bgDotOpacity * 0.9,
                    "width": 1.2
                },
                "move": {
                    "enable": true,
                    "speed": 1.5,
                    "direction": "none",
                    "random": true,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": {
                        "enable": false,
                        "rotateX": 600,
                        "rotateY": 1200
                    }
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "grab"
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push"
                    },
                    "resize": true
                },
                "modes": {
                    "grab": {
                        "distance": 180,
                        "line_linked": {
                            "opacity": 0.5
                        }
                    },
                    "push": {
                        "particles_nb": 4
                    }
                }
            },
            "retina_detect": true
        });
    };

    // Initialize particles for the first time
    if (typeof particlesJS !== 'undefined' && document.getElementById('particles-js')) {
        initParticles();
    }
});
