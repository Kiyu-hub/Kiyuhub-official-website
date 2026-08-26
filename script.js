// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Loading screen
    const loader = document.getElementById('loader');
    
    // Hide loader after page load
    window.addEventListener('load', function() {
        setTimeout(function() {
            loader.style.opacity = '0';
            setTimeout(function() {
                loader.style.display = 'none';
            }, 500);
        }, 1000);
    });

    // Navigation functionality
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active navigation link highlighting
    function updateActiveNavLink() {
        const scrollPosition = window.scrollY + 100;
        
        navLinks.forEach(link => {
            const sectionId = link.getAttribute('href').substring(1);
            const section = document.getElementById(sectionId);
            
            if (section) {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink);

    // Admin login and page editor access
    const adminLoginForm = document.getElementById('adminLoginForm');
    const adminEditor = document.getElementById('adminEditor');
    const adminLogoutBtn = document.getElementById('adminLogoutBtn');
    const adminForm = document.getElementById('adminForm');
    const portfolioGrid = document.querySelector('.portfolio-grid');
    const pageEditorForm = document.getElementById('pageEditorForm');
    const heroTitle = document.querySelector('.hero-title');
    const heroDescription = document.querySelector('.hero-description');
    const heroPrimaryBtn = document.querySelector('.hero-buttons .btn-primary');
    const heroSecondaryBtn = document.querySelector('.hero-buttons .btn-secondary');
    const aboutStory = document.querySelector('.about-text p');
    const missionText = document.querySelector('.mission p');
    const visionText = document.querySelector('.vision p');
    const contactFields = document.querySelectorAll('.contact-info .contact-item p');

    const ADMIN_EMAIL_HASH = '-1706523625';
    const ADMIN_PASSWORD_HASH = '411485582';

    let isAdmin = sessionStorage.getItem('kiyuhubAdminLoggedIn') === 'true';

    function hashSecret(value) {
        return value.split('').reduce((hash, char) => ((hash << 5) - hash) + char.charCodeAt(0) | 0, 0).toString();
    }

    function showAdminEditor() {
        if (adminEditor) {
            adminEditor.classList.remove('hidden');
        }
    }

    function hideAdminEditor() {
        if (adminEditor) {
            adminEditor.classList.add('hidden');
        }
    }

    function populatePageEditor() {
        if (!pageEditorForm) return;

        const form = pageEditorForm;
        form.elements['heroBefore'].value = 'Empowering';
        form.elements['heroHighlight'].value = 'African Youth';
        form.elements['heroAfter'].value = 'Through Technology';
        form.elements['heroDescription'].value = heroDescription ? heroDescription.textContent.trim() : '';
        form.elements['heroPrimaryButton'].value = heroPrimaryBtn ? heroPrimaryBtn.textContent.trim() : 'Get Started';
        form.elements['heroSecondaryButton'].value = heroSecondaryBtn ? heroSecondaryBtn.textContent.trim() : 'Learn More';
        const statItem1 = document.querySelector('.stat-item:nth-of-type(1) .stat-number');
        const statLabel1 = document.querySelector('.stat-item:nth-of-type(1) .stat-label');
        const statItem2 = document.querySelector('.stat-item:nth-of-type(2) .stat-number');
        const statLabel2 = document.querySelector('.stat-item:nth-of-type(2) .stat-label');
        const statItem3 = document.querySelector('.stat-item:nth-of-type(3) .stat-number');
        const statLabel3 = document.querySelector('.stat-item:nth-of-type(3) .stat-label');
        if (statItem1 && statLabel1) {
            form.elements['statOne'].value = `${statItem1.textContent.trim()} ${statLabel1.textContent.trim()}`;
        }
        if (statItem2 && statLabel2) {
            form.elements['statTwo'].value = `${statItem2.textContent.trim()} ${statLabel2.textContent.trim()}`;
        }
        if (statItem3 && statLabel3) {
            form.elements['statThree'].value = `${statItem3.textContent.trim()} ${statLabel3.textContent.trim()}`;
        }
        form.elements['aboutStory'].value = aboutStory ? aboutStory.textContent.trim() : '';
        form.elements['missionText'].value = missionText ? missionText.textContent.trim() : '';
        form.elements['visionText'].value = visionText ? visionText.textContent.trim() : '';
        form.elements['contactEmail'].value = contactFields[0] ? contactFields[0].textContent.trim() : '';
        form.elements['contactPhone'].value = contactFields[1] ? contactFields[1].textContent.trim() : '';
        form.elements['contactLocation'].value = contactFields[2] ? contactFields[2].textContent.trim() : '';
    }

    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(adminLoginForm);
            const email = formData.get('email')?.toString().trim().toLowerCase();
            const password = formData.get('password')?.toString().trim();

            if (email === 'kiyuhubofficial@gmail.com' && password === 'kiyu@69458') {
                isAdmin = true;
                sessionStorage.setItem('kiyuhubAdminLoggedIn', 'true');
                showAdminEditor();
                populatePageEditor();
                showNotification('Admin login successful.', 'success');
            } else {
                showNotification('Invalid login credentials.', 'error');
            }
        });
    }

    if (adminLogoutBtn) {
        adminLogoutBtn.addEventListener('click', function() {
            isAdmin = false;
            sessionStorage.removeItem('kiyuhubAdminLoggedIn');
            hideAdminEditor();
            showNotification('Logged out of admin access.', 'success');
        });
    }

    if (adminForm && portfolioGrid) {
        adminForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(adminForm);
            const project = {
                imageUrl: formData.get('projectImageUrl')?.toString().trim(),
                title: formData.get('projectTitle')?.toString().trim(),
                description: formData.get('projectDescription')?.toString().trim(),
                client: formData.get('projectClient')?.toString().trim(),
                link: formData.get('projectLink')?.toString().trim()
            };

            if (!project.imageUrl || !project.title || !project.description || !project.client || !project.link) {
                showNotification('Please fill in all project fields before adding.', 'error');
                return;
            }

            const newCard = createPortfolioItem(project);
            portfolioGrid.appendChild(newCard);
            adminForm.reset();
            showNotification('New project added to the portfolio.', 'success');
        });
    }

    if (pageEditorForm && isAdmin) {
        pageEditorForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(pageEditorForm);
            const heroBefore = formData.get('heroBefore')?.toString().trim();
            const heroHighlight = formData.get('heroHighlight')?.toString().trim();
            const heroAfter = formData.get('heroAfter')?.toString().trim();
            const heroDesc = formData.get('heroDescription')?.toString().trim();
            const primaryText = formData.get('heroPrimaryButton')?.toString().trim();
            const secondaryText = formData.get('heroSecondaryButton')?.toString().trim();
            const statOne = formData.get('statOne')?.toString().trim();
            const statTwo = formData.get('statTwo')?.toString().trim();
            const statThree = formData.get('statThree')?.toString().trim();
            const aboutTextValue = formData.get('aboutStory')?.toString().trim();
            const missionTextValue = formData.get('missionText')?.toString().trim();
            const visionTextValue = formData.get('visionText')?.toString().trim();
            const emailValue = formData.get('contactEmail')?.toString().trim();
            const phoneValue = formData.get('contactPhone')?.toString().trim();
            const locationValue = formData.get('contactLocation')?.toString().trim();

            if (heroTitle && heroBefore && heroHighlight && heroAfter) {
                heroTitle.innerHTML = `${heroBefore} <span class="text-primary">${heroHighlight}</span> ${heroAfter}`;
            }
            if (heroDescription && heroDesc) {
                heroDescription.textContent = heroDesc;
            }
            if (heroPrimaryBtn && primaryText) {
                heroPrimaryBtn.textContent = primaryText;
            }
            if (heroSecondaryBtn && secondaryText) {
                heroSecondaryBtn.textContent = secondaryText;
            }
            const statItems = document.querySelectorAll('.stat-item');
            if (statItems.length >= 3) {
                if (statOne) {
                    const [num, ...labelParts] = statOne.split(' ');
                    statItems[0].querySelector('.stat-number').textContent = num;
                    statItems[0].querySelector('.stat-label').textContent = labelParts.join(' ');
                }
                if (statTwo) {
                    const [num, ...labelParts] = statTwo.split(' ');
                    statItems[1].querySelector('.stat-number').textContent = num;
                    statItems[1].querySelector('.stat-label').textContent = labelParts.join(' ');
                }
                if (statThree) {
                    const [num, ...labelParts] = statThree.split(' ');
                    statItems[2].querySelector('.stat-number').textContent = num;
                    statItems[2].querySelector('.stat-label').textContent = labelParts.join(' ');
                }
            }
            if (aboutStory && aboutTextValue) {
                aboutStory.textContent = aboutTextValue;
            }
            if (missionText && missionTextValue) {
                missionText.textContent = missionTextValue;
            }
            if (visionText && visionTextValue) {
                visionText.textContent = visionTextValue;
            }
            if (contactFields.length >= 3) {
                if (emailValue) contactFields[0].textContent = emailValue;
                if (phoneValue) contactFields[1].textContent = phoneValue;
                if (locationValue) contactFields[2].textContent = locationValue;
            }

            showNotification('Page content updated successfully.', 'success');
        });
    }

    if (isAdmin && adminEditor) {
        showAdminEditor();
        populatePageEditor();
    }

    // Animated counters
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number');

        counters.forEach(counter => {
            if (counter.dataset.animated === 'true') {
                return;
            }

            const targetText = counter.getAttribute('data-target') || '0';
            const target = parseInt(targetText.replace(/[^0-9]/g, ''), 10) || 0;
            const suffix = targetText.replace(/[0-9]/g, '');
            const duration = 1500;
            const start = performance.now();

            counter.dataset.animated = 'true';

            function updateCounter(timestamp) {
                const progress = Math.min((timestamp - start) / duration, 1);
                const currentValue = Math.floor(progress * target);
                counter.textContent = `${currentValue}${suffix}`;

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                    return;
                }

                counter.textContent = `${target}${suffix}`;
            }

            requestAnimationFrame(updateCounter);
        });
    }

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                
                // Animate counters when hero section is visible
                if (entry.target.classList.contains('hero-stats') && entry.target.dataset.counted !== 'true') {
                    entry.target.dataset.counted = 'true';
                    animateCounters();
                }

                if (!entry.target.classList.contains('hero-stats')) {
                    observer.unobserve(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-card, .team-member, .portfolio-item, .testimonial-card, .value-item, .current-project-card');
    animateElements.forEach((el, index) => {
        el.classList.add('reveal-on-scroll');
        el.style.setProperty('--reveal-delay', `${Math.min(index * 90, 360)}ms`);
        observer.observe(el);
    });

    // Observe hero stats for counter animation
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        observer.observe(heroStats);
    }

    // Contact form handling
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const message = formData.get('message');
            
            // Basic validation
            if (!name || !email || !message) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Save to localStorage inquiries
            try {
                const existing = JSON.parse(localStorage.getItem('kiyuhub_inquiries') || '[]');
                const newInquiry = {
                    id: `inq-${Date.now()}`,
                    name,
                    email,
                    phone: phone || 'N/A',
                    subject: 'Website Contact Form',
                    message,
                    date: new Date().toISOString().replace('T', ' ').substring(0, 16),
                    status: 'Unread'
                };
                existing.unshift(newInquiry);
                localStorage.setItem('kiyuhub_inquiries', JSON.stringify(existing));
            } catch (err) {}

            // Simulate form submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1000);
        });
    }

    // Load CMS Content dynamically onto public page if available
    function loadCMSContentToPublicPage() {
        try {
            const raw = localStorage.getItem('kiyuhub_cms_data');
            if (!raw) return;
            const cms = JSON.parse(raw);

            if (cms.hero) {
                const heroTitle = document.querySelector('.hero-title');
                if (heroTitle && cms.hero.before) {
                    heroTitle.innerHTML = `${cms.hero.before} <span class="text-primary">${cms.hero.highlight || ''}</span> ${cms.hero.after || ''}`;
                }
                const heroDesc = document.querySelector('.hero-description');
                if (heroDesc && cms.hero.description) heroDesc.textContent = cms.hero.description;

                const primaryBtn = document.querySelector('.hero-buttons .btn-primary');
                if (primaryBtn) {
                    if (cms.hero.primaryBtnText) primaryBtn.textContent = cms.hero.primaryBtnText;
                    if (cms.hero.primaryBtnUrl) {
                        primaryBtn.setAttribute('href', cms.hero.primaryBtnUrl);
                        if (cms.hero.primaryBtnUrl.startsWith('http')) {
                            primaryBtn.setAttribute('target', '_blank');
                        } else {
                            primaryBtn.removeAttribute('target');
                        }
                    }
                }

                const secondaryBtn = document.querySelector('.hero-buttons .btn-secondary');
                if (secondaryBtn) {
                    if (cms.hero.secondaryBtnText) secondaryBtn.textContent = cms.hero.secondaryBtnText;
                    if (cms.hero.secondaryBtnUrl) {
                        secondaryBtn.setAttribute('href', cms.hero.secondaryBtnUrl);
                        if (cms.hero.secondaryBtnUrl.startsWith('http')) {
                            secondaryBtn.setAttribute('target', '_blank');
                        } else {
                            secondaryBtn.removeAttribute('target');
                        }
                    }
                }
            }

            if (cms.about) {
                const storyPara = document.querySelector('.about-text p');
                if (storyPara && cms.about.story) storyPara.textContent = cms.about.story;

                const missionPara = document.querySelector('.mission p');
                if (missionPara && cms.about.mission) missionPara.textContent = cms.about.mission;

                const visionPara = document.querySelector('.vision p');
                if (visionPara && cms.about.vision) visionPara.textContent = cms.about.vision;
            }

            if (cms.services && cms.services.length > 0) {
                const servicesGrid = document.querySelector('.services-grid');
                if (servicesGrid) {
                    servicesGrid.innerHTML = '';
                    const defaultIcons = ['fa-graduation-cap', 'fa-code', 'fa-laptop'];
                    cms.services.forEach((serv, idx) => {
                        const card = document.createElement('div');
                        card.className = 'service-card';
                        
                        const iconClass = defaultIcons[idx] || 'fa-cogs';
                        const featuresList = (serv.features || '')
                            .split(',')
                            .map(f => f.trim())
                            .filter(Boolean)
                            .map(f => `<li>${f}</li>`)
                            .join('');
                        
                        const btnText = serv.buttonText || (idx === 1 ? 'Request' : idx === 2 ? 'Join WhatsApp Channel' : 'Learn More');
                        const linkUrl = serv.link || '#contact';
                        const isExternal = linkUrl.startsWith('http://') || linkUrl.startsWith('https://');
                        const targetAttr = isExternal ? 'target="_blank" rel="noopener noreferrer"' : '';
                        const isWhatsApp = linkUrl.includes('whatsapp.com');
                        const btnIcon = isWhatsApp ? '<i class="fab fa-whatsapp" style="margin-right:0.4rem;"></i>' : '';

                        card.innerHTML = `
                            <div class="service-icon">
                                <i class="fas ${iconClass}"></i>
                            </div>
                            <h3>${serv.title}</h3>
                            <p>${serv.description}</p>
                            <ul class="service-features">
                                ${featuresList}
                            </ul>
                            <a href="${linkUrl}" ${targetAttr} class="btn btn-outline">${btnIcon}${btnText}</a>
                        `;
                        servicesGrid.appendChild(card);
                    });
                }
            }

            if (cms.projects && cms.projects.length > 0) {
                const portfolioGrid = document.querySelector('.portfolio-grid');
                if (portfolioGrid) {
                    portfolioGrid.innerHTML = '';
                    cms.projects.forEach(project => {
                        const card = createPortfolioItem(project);
                        portfolioGrid.appendChild(card);
                    });
                }
            }
        } catch (e) {
            console.error("Error applying CMS data:", e);
        }
    }

    loadCMSContentToPublicPage();

    // Re-render dynamically if CMS data is updated from another tab or admin page
    window.addEventListener('storage', function(e) {
        if (e.key === 'kiyuhub_cms_data') {
            loadCMSContentToPublicPage();
        }
    });

    document.addEventListener('visibilitychange', function() {
        if (document.visibilityState === 'visible') {
            loadCMSContentToPublicPage();
        }
    });

    // Email validation function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function resolvePublicImgSrc(url) {
        if (!url) return 'images/svg_logo.svg';
        if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) return url;
        return url.replace(/^(\.\.\/|\.\/|\/)+/, '');
    }

    /**
     * Client-side high precision background and fake checkerboard stripper
     */
    function stripImageBackground(canvas, ctx) {
        const width = canvas.width;
        const height = canvas.height;
        if (width <= 0 || height <= 0) return false;

        const imgData = ctx.getImageData(0, 0, width, height);
        const data = imgData.data;

        function colorDist(r1, g1, b1, r2, g2, b2) {
            return Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2);
        }

        // Sample border points to detect background colors
        const borderSamples = [];
        for (let x = 0; x < width; x += Math.max(1, Math.floor(width / 25))) {
            borderSamples.push([x, 0], [x, height - 1]);
        }
        for (let y = 0; y < height; y += Math.max(1, Math.floor(height / 25))) {
            borderSamples.push([0, y], [width - 1, y]);
        }

        let rSum = 0, gSum = 0, bSum = 0, validSamples = 0;
        let isPerimeterAchromatic = 0;

        borderSamples.forEach(([x, y]) => {
            const idx = (y * width + x) * 4;
            const a = data[idx + 3];
            if (a > 10) {
                const r = data[idx];
                const g = data[idx + 1];
                const b = data[idx + 2];
                rSum += r;
                gSum += g;
                bSum += b;
                validSamples++;
                if (Math.max(r, g, b) - Math.min(r, g, b) <= 28) {
                    isPerimeterAchromatic++;
                }
            }
        });

        const bgR = validSamples > 0 ? (rSum / validSamples) : 255;
        const bgG = validSamples > 0 ? (gSum / validSamples) : 255;
        const bgB = validSamples > 0 ? (bSum / validSamples) : 255;
        const isPerimeterCheckerOrNeutral = validSamples > 0 && (isPerimeterAchromatic / validSamples > 0.5);

        const visited = new Uint8Array(width * height);
        const queue = [];

        function enqueue(x, y) {
            if (x < 0 || x >= width || y < 0 || y >= height) return;
            const pos = y * width + x;
            if (!visited[pos]) {
                visited[pos] = 1;
                queue.push(pos);
            }
        }

        for (let x = 0; x < width; x++) {
            enqueue(x, 0);
            enqueue(x, height - 1);
        }
        for (let y = 0; y < height; y++) {
            enqueue(0, y);
            enqueue(width - 1, y);
        }

        let modified = false;
        let head = 0;

        while (head < queue.length) {
            const pos = queue[head++];
            const x = pos % width;
            const y = Math.floor(pos / width);
            const idx = pos * 4;

            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const a = data[idx + 3];

            if (a === 0) {
                enqueue(x + 1, y);
                enqueue(x - 1, y);
                enqueue(x, y + 1);
                enqueue(x, y - 1);
                continue;
            }

            const maxC = Math.max(r, g, b);
            const minC = Math.min(r, g, b);
            const satRange = maxC - minC;

            const isCheckerSquare = satRange <= 30 && minC >= 120;
            const isNearWhite = (r >= 210 && g >= 210 && b >= 210);
            const isSampledBg = colorDist(r, g, b, bgR, bgG, bgB) <= 70;
            const isWhiteSquare = colorDist(r, g, b, 255, 255, 255) <= 70;
            const isGreySquare = colorDist(r, g, b, 204, 204, 204) <= 65 || colorDist(r, g, b, 224, 224, 224) <= 65;

            let isBg = false;
            if (isPerimeterCheckerOrNeutral) {
                isBg = isCheckerSquare || isNearWhite || isSampledBg || isWhiteSquare || isGreySquare;
            } else {
                isBg = isSampledBg || isNearWhite || (isCheckerSquare && minC >= 155);
            }

            if (isBg) {
                data[idx + 3] = 0;
                modified = true;
                enqueue(x + 1, y);
                enqueue(x - 1, y);
                enqueue(x, y + 1);
                enqueue(x, y - 1);
            }
        }

        // Defringe pass
        for (let y = 1; y < height - 1; y++) {
            for (let x = 1; x < width - 1; x++) {
                const pos = y * width + x;
                const idx = pos * 4;
                const a = data[idx + 3];

                if (a > 0) {
                    const nTop = (pos - width) * 4 + 3;
                    const nBottom = (pos + width) * 4 + 3;
                    const nLeft = (pos - 1) * 4 + 3;
                    const nRight = (pos + 1) * 4 + 3;

                    if (data[nTop] === 0 || data[nBottom] === 0 || data[nLeft] === 0 || data[nRight] === 0) {
                        const r = data[idx];
                        const g = data[idx + 1];
                        const b = data[idx + 2];
                        const maxC = Math.max(r, g, b);
                        const minC = Math.min(r, g, b);
                        const satRange = maxC - minC;

                        if (satRange <= 35 && minC >= 130) {
                            data[idx + 3] = 0;
                            modified = true;
                        } else if (satRange <= 50 && minC >= 140) {
                            const alphaRatio = satRange / 50;
                            data[idx + 3] = Math.round(data[idx + 3] * alphaRatio);
                            modified = true;
                        }
                    }
                }
            }
        }

        ctx.putImageData(imgData, 0, 0);
        return modified;
    }

    function autoMakeImageElementTransparent(imgEl) {
        if (!imgEl || imgEl.dataset.transparentProcessed) return;
        imgEl.dataset.transparentProcessed = "true";

        const originalSrc = imgEl.src;
        if (!originalSrc || originalSrc.endsWith('.svg')) return;

        const tempImg = new Image();
        tempImg.crossOrigin = "anonymous";
        tempImg.onload = function() {
            try {
                const canvas = document.createElement('canvas');
                canvas.width = tempImg.naturalWidth || tempImg.width || 400;
                canvas.height = tempImg.naturalHeight || tempImg.height || 400;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(tempImg, 0, 0);

                if (stripImageBackground(canvas, ctx)) {
                    imgEl.src = canvas.toDataURL('image/png');
                }
            } catch (err) {
                // Cross origin or security restrictions fallback
            }
        };
        tempImg.src = originalSrc;
    }

    function createPortfolioItem(project) {
        const item = document.createElement('div');
        item.className = 'portfolio-item';
        
        const isInProgress = project.buttonMode === 'in_progress' || project.status === 'In Progress';
        const hasLink = project.link && project.link.trim() !== '' && project.link.trim() !== '#';
        
        let actionBtnHtml = '';
        if (isInProgress) {
            actionBtnHtml = `<span class="btn btn-outline btn-in-progress"><i class="fas fa-clock"></i> In Progress</span>`;
        } else if (hasLink) {
            actionBtnHtml = `<a href="${project.link}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Visit</a>`;
        }

        const imgSrc = resolvePublicImgSrc(project.imageUrl);

        item.innerHTML = `
            <div class="portfolio-image-wrapper">
                <img src="${imgSrc}" alt="${project.title}" class="portfolio-image" onerror="this.src='images/svg_logo.svg'">
            </div>
            <div class="portfolio-info">
                <div class="portfolio-info-body">
                    <h3 title="${project.title}">${project.title}</h3>
                    <p class="portfolio-client">${project.client}</p>
                    <p class="portfolio-description">${project.description}</p>
                </div>
                <div class="portfolio-footer">
                    ${actionBtnHtml}
                </div>
            </div>
        `;
        return item;
    }

    // Notification system
    function showNotification(message, type) {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        // Add notification styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? 'var(--primary-color)' : 'var(--accent-color)'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            z-index: 10000;
            box-shadow: var(--shadow-lg);
            animation: slideInRight 0.3s ease;
        `;
        
        // Add close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            margin-left: 0.5rem;
        `;
        
        closeBtn.addEventListener('click', () => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        });
        
        // Add to page
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }

    // Add notification animations to CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Button hover effects
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Service card hover effects
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = 'var(--shadow-xl)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'var(--shadow-sm)';
        });
    });

    // Lazy loading for images (if any are added later)
    function lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    lazyLoadImages();

    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-graphic');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // Add typing effect to hero title
    function typeWriter(element, speed = 100) {
        const segments = Array.from(element.childNodes).map(node => {
            if (node.nodeType === Node.TEXT_NODE) {
                return {
                    type: 'text',
                    content: node.textContent || ''
                };
            }

            if (node.nodeType === Node.ELEMENT_NODE) {
                return {
                    type: 'element',
                    tag: node.tagName.toLowerCase(),
                    className: node.className,
                    content: node.textContent || ''
                };
            }

            return null;
        }).filter(Boolean);

        if (!segments.length) {
            return;
        }

        element.innerHTML = '';

        let segmentIndex = 0;
        let characterIndex = 0;
        let activeNode = null;

        function type() {
            const segment = segments[segmentIndex];

            if (!segment) {
                return;
            }

            if (!activeNode) {
                if (segment.type === 'text') {
                    activeNode = document.createTextNode('');
                    element.appendChild(activeNode);
                } else {
                    activeNode = document.createElement(segment.tag);
                    if (segment.className) {
                        activeNode.className = segment.className;
                    }
                    element.appendChild(activeNode);
                }
            }

            const nextCharacter = segment.content.charAt(characterIndex);

            if (segment.type === 'text') {
                activeNode.textContent += nextCharacter;
            } else {
                activeNode.textContent += nextCharacter;
            }

            characterIndex += 1;

            if (characterIndex < segment.content.length) {
                setTimeout(type, speed);
                return;
            }

            segmentIndex += 1;
            characterIndex = 0;
            activeNode = null;
            setTimeout(type, speed);
        }

        type();
    }

    // Initialize typing effect after page load
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            typeWriter(heroTitle, 50);
        }
    }, 1500);

    // Add scroll-to-top button
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        background: var(--primary-color);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        box-shadow: var(--shadow-lg);
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    document.body.appendChild(scrollToTopBtn);
    
    // Show/hide scroll-to-top button
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollToTopBtn.style.display = 'flex';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });
    
    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Add hover effect to scroll-to-top button
    scrollToTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
        this.style.boxShadow = 'var(--shadow-xl)';
    });
    
    scrollToTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = 'var(--shadow-lg)';
    });

    console.log('Kiyulabs website loaded successfully!');
});
