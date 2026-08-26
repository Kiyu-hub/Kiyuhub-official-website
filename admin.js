/**
 * Kiyuhub Admin Portal Engine & CMS Sync
 */

(function () {
    // Default CMS Data State
    const DEFAULT_CMS_DATA = {
        hero: {
            before: "Empowering African Youth Through",
            highlight: "Technology",
            after: "",
            description: "We position Africa as a global leader in technological innovation, where African youth drive the next wave of technological advancement and shape the future of digital transformation worldwide.",
            primaryBtnText: "Get Started",
            primaryBtnUrl: "#contact",
            secondaryBtnText: "Learn More",
            secondaryBtnUrl: "#about",
            stat1: "500+ Youth Trained",
            stat2: "25+ Projects Completed",
            stat3: "3 Countries Reached"
        },
        about: {
            story: "Kiyuhub was founded with a vision to transform Africa's technological landscape. We believe that African youth possess incredible potential that, when properly nurtured with the right tools and training, can lead to groundbreaking innovations that will shape the global tech ecosystem.",
            mission: "We empower African youth with cutting-edge technology solutions and carefully curated products and services that unlock their potential, foster innovation, and ensure Africa's prominent role in the global technology ecosystem of the next decade.",
            vision: "To position Africa as a global leader in technological innovation, where African youth drive the next wave of technological advancement and shape the future of digital transformation worldwide."
        },
        projects: [
            {
                id: "proj-1",
                title: "The Aiders Hub Foundation",
                client: "Foundation Website",
                imageUrl: "../images/Aidershub.jpeg",
                link: "https://www.theaidershub.org/",
                description: "Delivers medical interventions, community outreach, and health education across Ghana through a website designed to communicate impact clearly and support broader engagement.",
                status: "Active",
                buttonMode: "visit",
                category: "Social Impact"
            },
            {
                id: "proj-2",
                title: "NexaBridge Consulting",
                client: "Consulting Website",
                imageUrl: "../images/NexaBridge.svg",
                link: "https://nexabridgeconsulting.netlify.app/",
                description: "International advisory firm specializing in compliance, due diligence, and sustainable business facilitation across global markets.",
                status: "Active",
                buttonMode: "visit",
                category: "Enterprise"
            },
            {
                id: "proj-3",
                title: "Tasly Ghana 346",
                client: "E-Commerce Website",
                imageUrl: "../images/Tasly ghana.png",
                link: "https://taslyghana346.com/",
                description: "A modern e-commerce website built to help Tasly Ghana 346 showcase health products, streamline online orders, and reach more customers across Ghana.",
                status: "Active",
                buttonMode: "visit",
                category: "E-Commerce"
            },
            {
                id: "proj-4",
                title: "DevIgnite CV Platform",
                client: "Career Platform",
                imageUrl: "../images/Devignite.png",
                link: "https://devignitecv.netlify.app/",
                description: "A career-focused platform created to help users build stronger professional CVs with a polished interface, clearer presentation, and better job application outcomes.",
                status: "Active",
                buttonMode: "visit",
                category: "Career Tool"
            },
            {
                id: "proj-5",
                title: "NVTI School Website",
                client: "School Website",
                imageUrl: "../images/favicon.png",
                link: "https://schoolwebsite-aqnr.onrender.com/",
                description: "Kanda Career Training Institute was built by the 31st December Women's Movement with the assistance of Send School of the World (SESCO) a Japanese NGO.",
                status: "Active",
                buttonMode: "visit",
                category: "EdTech"
            },
            {
                id: "proj-6",
                title: "KiyuMart",
                client: "Marketplace Platform",
                imageUrl: "../images/kiyumart logo.png",
                link: "https://kiyumart.netlify.app/",
                description: "An online marketplace concept focused on making digital commerce more accessible, with a clean storefront experience for browsing products and simplifying purchase journeys.",
                status: "In Progress",
                buttonMode: "in_progress",
                category: "E-Commerce"
            }
        ],
        team: [
            {
                id: "team-1",
                name: "Yussif Nuhu",
                role: "Overall Lead / Founder",
                bio: "Visionary tech entrepreneur driving Kiyuhub's mission to position African youth at the forefront of global tech innovation.",
                imageUrl: "../images/yussif.jpg"
            },
            {
                id: "team-2",
                name: "Rakiba Mohammed",
                role: "Head of Products and Planning",
                bio: "Strategic product leader ensuring tech solutions address real-world community challenges with elegance and accessibility.",
                imageUrl: "../images/rakiba.jpg"
            },
            {
                id: "team-3",
                name: "Alhassan Abu",
                role: "Technical Head",
                bio: "Full-stack software architect and lead trainer passionate about building resilient systems and mentoring upcoming African developers.",
                imageUrl: "../images/hassan.jpg"
            }
        ],
        services: [
            {
                id: "serv-1",
                title: "Digital Training",
                buttonText: "Learn More",
                description: "Equipping African youth with in-demand tech skills including cryptocurrency, software development, AI, and digital marketing.",
                features: "Cryptocurrency & Blockchain, Full-Stack Development, AI & Machine Learning, Digital Marketing",
                link: "https://achieversghana.org/about#story"
            },
            {
                id: "serv-2",
                title: "Software Development",
                buttonText: "Request",
                description: "Crafting innovative custom software solutions for Africa's businesses, from mobile applications to enterprise cloud platforms.",
                features: "Mobile Applications, Web Applications, Enterprise Systems, Custom API Integrations",
                link: "https://kiyuhubform.netlify.app/"
            },
            {
                id: "serv-3",
                title: "Hardware Sales & Setup",
                buttonText: "Join WhatsApp Channel",
                description: "Providing affordable, high-quality digital equipment including computers, accessories, workstation setups, and 3D printing tech.",
                features: "Computers & Laptops, Workstation Setup, Tech Accessories, 3D Printers & IoT Hardware",
                link: "https://whatsapp.com/channel/0029VbCpO4WJUM2SZFhSuJ2h"
            }
        ],
        contact: {
            email: "kiyuhubofficial@gmail.com",
            phone: "+233 24 126 9458",
            location: "Accra, Ghana",
            twitter: "https://twitter.com/kiyuhub",
            instagram: "https://instagram.com/kiyuhub",
            tiktok: "https://tiktok.com/@kiyuhub",
            footerSummary: "Empowering African youth through technology, digital skills training, software engineering, and accessible hardware tools."
        }
    };

    const DEFAULT_INQUIRIES = [
        {
            id: "inq-101",
            name: "Kwame Mensah",
            email: "kwame.mensah@example.com",
            phone: "+233 50 123 4567",
            subject: "Software Development Inquiry",
            message: "Hello Kiyuhub team! We are interested in building a custom web application for our agricultural logistics startup in Accra. Could we schedule a discovery call?",
            date: "2026-08-05 14:30",
            status: "Unread"
        },
        {
            id: "inq-102",
            name: "Ama Serwaa",
            email: "ama.serwaa@example.com",
            phone: "+233 20 987 6543",
            subject: "Digital Training Bootcamp",
            message: "Hi, I would like to enroll 10 young developers into your next Full-Stack & AI development cohort. Please share the schedule and pricing details.",
            date: "2026-08-06 09:15",
            status: "Replied"
        }
    ];

    // Helpers to access localStorage
    function resolveAdminImgUrl(url) {
        if (!url) return '../images/svg_logo.svg';
        if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) return url;
        const clean = url.replace(/^(\.\.\/|\.\/|\/)+/, '');
        const isInSubdir = window.location.pathname.includes('/kiyuhub-admin');
        return isInSubdir ? `../${clean}` : clean;
    }

    function getCMSData() {
        try {
            const raw = localStorage.getItem('kiyuhub_cms_data');
            if (!raw) return JSON.parse(JSON.stringify(DEFAULT_CMS_DATA));
            const cms = JSON.parse(raw);
            if (!cms.hero) cms.hero = DEFAULT_CMS_DATA.hero;
            if (!cms.hero.primaryBtnUrl) cms.hero.primaryBtnUrl = '#contact';
            if (!cms.hero.secondaryBtnUrl) cms.hero.secondaryBtnUrl = '#about';
            
            let hasChanges = false;

            if (!cms.projects || !Array.isArray(cms.projects) || cms.projects.length === 0) {
                cms.projects = JSON.parse(JSON.stringify(DEFAULT_CMS_DATA.projects));
                hasChanges = true;
            } else {
                // Ensure all 6 canonical projects are synced and never dropped due to ID collisions
                DEFAULT_CMS_DATA.projects.forEach(defaultProj => {
                    const dTitle = defaultProj.title.toLowerCase();
                    const isNvtiKanda = defaultProj.id === 'proj-5' || dTitle.includes('nvti') || dTitle.includes('kanda');
                    const isDevIgnite = defaultProj.id === 'proj-4' || dTitle.includes('devignite');
                    const isTasly = defaultProj.id === 'proj-3' || dTitle.includes('tasly');
                    const isNexa = defaultProj.id === 'proj-2' || dTitle.includes('nexabridge');
                    const isAiders = defaultProj.id === 'proj-1' || dTitle.includes('aiders');
                    const isKiyuMart = defaultProj.id === 'proj-6' || dTitle.includes('kiyumart');

                    const existing = cms.projects.find(p => {
                        if (!p) return false;
                        const pTitle = (p.title || '').toLowerCase();
                        const pDesc = (p.description || '').toLowerCase();

                        if (isNvtiKanda) {
                            return pTitle.includes('nvti') || pTitle.includes('kanda') || pDesc.includes('kanda') || pDesc.includes('nvti');
                        }
                        if (isDevIgnite) {
                            return pTitle.includes('devignite');
                        }
                        if (isTasly) {
                            return pTitle.includes('tasly');
                        }
                        if (isNexa) {
                            return pTitle.includes('nexabridge');
                        }
                        if (isAiders) {
                            return pTitle.includes('aiders');
                        }
                        if (isKiyuMart) {
                            return pTitle.includes('kiyumart') || pTitle.includes('kiyu mart');
                        }
                        return (p.id && p.id === defaultProj.id) || pTitle.trim() === dTitle.trim();
                    });

                    if (!existing) {
                        cms.projects.push(JSON.parse(JSON.stringify(defaultProj)));
                        hasChanges = true;
                    } else {
                        // Normalize any missing or malformed fields without overriding user choices
                        if (!existing.id) {
                            existing.id = defaultProj.id;
                            hasChanges = true;
                        }
                        if (!existing.imageUrl || existing.imageUrl.includes('svg_logo.svg1')) {
                            existing.imageUrl = defaultProj.imageUrl;
                            hasChanges = true;
                        }
                        if (!existing.client) {
                            existing.client = defaultProj.client;
                            hasChanges = true;
                        }
                        if (!existing.category) {
                            existing.category = defaultProj.category;
                            hasChanges = true;
                        }
                        if (existing.buttonMode === undefined) {
                            existing.buttonMode = defaultProj.buttonMode || 'visit';
                            hasChanges = true;
                        }
                        if (!existing.description) {
                            existing.description = defaultProj.description;
                            hasChanges = true;
                        }
                    }
                });
            }

            if (!cms.team || !Array.isArray(cms.team) || cms.team.length === 0) cms.team = DEFAULT_CMS_DATA.team;
            
            if (!cms.services || !Array.isArray(cms.services) || cms.services.length === 0) {
                cms.services = JSON.parse(JSON.stringify(DEFAULT_CMS_DATA.services));
                hasChanges = true;
            } else {
                cms.services.forEach((serv, idx) => {
                    if (!serv.buttonText) {
                        serv.buttonText = idx === 1 ? 'Request' : idx === 2 ? 'Join WhatsApp Channel' : 'Learn More';
                        hasChanges = true;
                    }
                    if (idx === 2 || (serv.title && serv.title.toLowerCase().includes('hardware'))) {
                        if (!serv.link || serv.link === '#contact' || serv.link.includes('prime-access-store')) {
                            serv.link = 'https://whatsapp.com/channel/0029VbCpO4WJUM2SZFhSuJ2h';
                            serv.buttonText = 'Join WhatsApp Channel';
                            hasChanges = true;
                        }
                    }
                });
            }

            if (!cms.contact) cms.contact = DEFAULT_CMS_DATA.contact;

            if (hasChanges) {
                saveCMSData(cms);
            }

            return cms;
        } catch (e) {
            return JSON.parse(JSON.stringify(DEFAULT_CMS_DATA));
        }
    }

    function saveCMSData(data) {
        localStorage.setItem('kiyuhub_cms_data', JSON.stringify(data));
        logActivity("Updated CMS Site Content");
    }

    function getInquiries() {
        try {
            const raw = localStorage.getItem('kiyuhub_inquiries');
            return raw ? JSON.parse(raw) : DEFAULT_INQUIRIES;
        } catch (e) {
            return DEFAULT_INQUIRIES;
        }
    }

    function saveInquiries(inquiries) {
        localStorage.setItem('kiyuhub_inquiries', JSON.stringify(inquiries));
    }

    function logActivity(action) {
        try {
            const raw = localStorage.getItem('kiyuhub_admin_logs') || '[]';
            const logs = JSON.parse(raw);
            const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            logs.unshift({ action, time: now });
            localStorage.setItem('kiyuhub_admin_logs', JSON.stringify(logs.slice(0, 10)));
        } catch (e) {}
    }

    // Hash auth helper
    const ADMIN_EMAIL_HASH = '-1706523625';
    const ADMIN_PASSWORD_HASH = '411485582';

    function hashSecret(value) {
        return value.split('').reduce((hash, char) => ((hash << 5) - hash) + char.charCodeAt(0) | 0, 0).toString();
    }

    // Toast Notification Manager
    function showToast(message, type = 'success') {
        let container = document.getElementById('adminToastContainer');
        if (!container) {
            container = document.createElement('div');
            container.id = 'adminToastContainer';
            container.className = 'admin-toast-container';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = `admin-toast toast-${type}`;
        toast.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i> <span>${message}</span>`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Initialize App
    document.addEventListener('DOMContentLoaded', function () {
        initAuth();
        initNavigation();
        initDashboard();
        initPortfolioManager();
        initContentEditor();
        initTeamManager();
        initServicesManager();
        initInquiriesManager();
        initSettingsManager();
    });

    // Auth Initialization
    function initAuth() {
        const loginForm = document.getElementById('adminLoginForm');
        const loginWrapper = document.getElementById('adminLoginWrapper');
        const workspace = document.getElementById('adminWorkspace');
        const demoBtn = document.getElementById('demoLoginBtn');
        const logoutBtn = document.getElementById('adminLogoutBtn');
        const passwordInput = document.getElementById('adminPassword');
        const togglePasswordBtn = document.getElementById('togglePasswordBtn');

        let isLoggedIn = sessionStorage.getItem('kiyuhubAdminLoggedIn') === 'true';

        function updateAuthState() {
            if (isLoggedIn) {
                if (loginWrapper) loginWrapper.classList.add('hidden');
                if (workspace) workspace.classList.remove('hidden');
                renderAllTabs();
            } else {
                if (loginWrapper) loginWrapper.classList.remove('hidden');
                if (workspace) workspace.classList.add('hidden');
            }
        }

        if (loginForm) {
            loginForm.addEventListener('submit', function (e) {
                e.preventDefault();
                const email = loginForm.email.value.trim().toLowerCase();
                const password = loginForm.password.value.trim();

                if (email === 'kiyuhubofficial@gmail.com' && password === 'kiyu@69458') {
                    isLoggedIn = true;
                    sessionStorage.setItem('kiyuhubAdminLoggedIn', 'true');
                    logActivity("Admin Logged In");
                    showToast('Welcome back, Admin!');
                    updateAuthState();
                } else {
                    showToast('Invalid credentials. Use kiyuhubofficial@gmail.com / kiyu@69458', 'error');
                }
            });
        }

        if (demoBtn) {
            demoBtn.addEventListener('click', function () {
                if (loginForm) {
                    loginForm.email.value = 'kiyuhubofficial@gmail.com';
                    loginForm.password.value = 'kiyu@69458';
                    loginForm.dispatchEvent(new Event('submit'));
                }
            });
        }

        if (togglePasswordBtn && passwordInput) {
            togglePasswordBtn.addEventListener('click', function () {
                const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                passwordInput.setAttribute('type', type);
                this.querySelector('i').className = `fas fa-eye${type === 'password' ? '' : '-slash'}`;
            });
        }

        if (logoutBtn) {
            logoutBtn.addEventListener('click', function () {
                isLoggedIn = false;
                sessionStorage.removeItem('kiyuhubAdminLoggedIn');
                showToast('Logged out successfully.');
                updateAuthState();
            });
        }

        updateAuthState();
    }

    // Navigation Tabs
    function initNavigation() {
        const navBtns = document.querySelectorAll('.admin-nav-btn');
        const tabPanes = document.querySelectorAll('.tab-pane');

        navBtns.forEach(btn => {
            btn.addEventListener('click', function () {
                const targetTab = this.getAttribute('data-tab');
                if (!targetTab) return;

                navBtns.forEach(b => b.classList.remove('active'));
                tabPanes.forEach(p => p.classList.remove('active'));

                this.classList.add('active');
                const activePane = document.getElementById(`tab-${targetTab}`);
                if (activePane) activePane.classList.add('active');
            });
        });
    }

    function renderAllTabs() {
        renderDashboard();
        renderPortfolio();
        renderContentEditor();
        renderTeam();
        renderServices();
        renderInquiries();
        renderSettings();
    }

    // Tab 1: Dashboard
    function initDashboard() {}

    function renderDashboard() {
        const cms = getCMSData();
        const inquiries = getInquiries();

        const kpiProjects = document.getElementById('kpiTotalProjects');
        const kpiInquiries = document.getElementById('kpiUnreadInquiries');
        const kpiTeam = document.getElementById('kpiTeamMembers');

        if (kpiProjects) kpiProjects.textContent = cms.projects ? cms.projects.length : 0;
        if (kpiInquiries) {
            const unread = inquiries.filter(i => i.status === 'Unread').length;
            kpiInquiries.textContent = unread;
            
            // Update sidebar unread pill
            const pill = document.getElementById('unreadInquiriesPill');
            if (pill) {
                pill.textContent = unread;
                pill.style.display = unread > 0 ? 'inline-block' : 'none';
            }
        }
        if (kpiTeam) kpiTeam.textContent = cms.team ? cms.team.length : 0;

        // Render Activity Log
        const logList = document.getElementById('adminActivityLogs');
        if (logList) {
            const raw = localStorage.getItem('kiyuhub_admin_logs') || '[]';
            const logs = JSON.parse(raw);
            if (logs.length === 0) {
                logList.innerHTML = `<li style="padding:0.5rem 0; color:#64748B;">System ready. No recent updates.</li>`;
            } else {
                logList.innerHTML = logs.map(log => `
                    <li style="padding: 0.5rem 0; border-bottom: 1px solid #E2E8F0; display:flex; justify-content:space-between; font-size:0.85rem;">
                        <span><i class="fas fa-check-circle text-emerald-500" style="color:#22C55E; margin-right:6px;"></i> ${log.action}</span>
                        <span style="color:#64748B;">${log.time}</span>
                    </li>
                `).join('');
            }
        }
    }

    // Tab 2: Portfolio Manager
    function initPortfolioManager() {
        const form = document.getElementById('addProjectForm');
        const categorySelect = document.getElementById('projectCategorySelect');
        const customCategoryWrapper = document.getElementById('customCategoryWrapper');
        const customCategoryInput = document.getElementById('projectCustomCategory');
        const buttonModeSelect = document.getElementById('projectButtonMode');

        if (categorySelect && customCategoryWrapper) {
            categorySelect.addEventListener('change', function () {
                if (this.value === 'Custom') {
                    customCategoryWrapper.style.display = 'block';
                    if (customCategoryInput) customCategoryInput.focus();
                } else {
                    customCategoryWrapper.style.display = 'none';
                }
            });
        }

        if (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();
                const cms = getCMSData();
                const editingId = form.dataset.editingId;

                let category = 'E-Commerce';
                if (categorySelect) {
                    if (categorySelect.value === 'Custom') {
                        category = (customCategoryInput && customCategoryInput.value.trim()) ? customCategoryInput.value.trim() : 'Custom';
                    } else {
                        category = categorySelect.value;
                    }
                }

                const buttonMode = buttonModeSelect ? buttonModeSelect.value : 'visit';

                const projectData = {
                    id: editingId || `proj-${Date.now()}`,
                    title: form.projectTitle.value.trim(),
                    client: form.projectClient.value.trim(),
                    category: category,
                    buttonMode: buttonMode,
                    imageUrl: form.projectImageUrl.value.trim(),
                    link: form.projectLink ? form.projectLink.value.trim() : '',
                    description: form.projectDescription.value.trim(),
                    status: buttonMode === 'in_progress' ? 'In Progress' : 'Active'
                };

                if (editingId) {
                    const idx = cms.projects.findIndex(p => p.id === editingId);
                    if (idx !== -1) cms.projects[idx] = projectData;
                    delete form.dataset.editingId;
                    logActivity(`Updated project: "${projectData.title}"`);
                    showToast('Project updated successfully.');
                } else {
                    cms.projects.unshift(projectData);
                    logActivity(`Added new project: "${projectData.title}"`);
                    showToast('New project added to portfolio.');
                }

                saveCMSData(cms);
                form.reset();
                window.clearImageSelection('project');
                if (customCategoryWrapper) customCategoryWrapper.style.display = 'none';
                if (buttonModeSelect) buttonModeSelect.value = 'visit';

                // Reset submit button text
                const submitBtn = form.querySelector('button[type="submit"]');
                if (submitBtn) submitBtn.innerHTML = `<i class="fas fa-plus"></i> Save Project`;

                renderPortfolio();
                renderDashboard();
            });
        }

        // Search & Filter
        const searchInput = document.getElementById('portfolioSearchInput');
        if (searchInput) {
            searchInput.addEventListener('input', renderPortfolio);
        }
    }

    function renderPortfolio() {
        const cms = getCMSData();
        const grid = document.getElementById('adminPortfolioGrid');
        const searchInput = document.getElementById('portfolioSearchInput');
        const countBadge = document.getElementById('adminProjectsCountBadge');
        const filterTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';

        if (countBadge && cms.projects) {
            countBadge.textContent = `${cms.projects.length} Total Projects`;
        }

        if (!grid) return;

        let projects = cms.projects || [];
        const totalProjectsCount = projects.length;

        if (filterTerm) {
            projects = projects.filter(p =>
                p.title.toLowerCase().includes(filterTerm) ||
                p.client.toLowerCase().includes(filterTerm) ||
                p.description.toLowerCase().includes(filterTerm) ||
                (p.category && p.category.toLowerCase().includes(filterTerm))
            );
        }

        if (projects.length === 0) {
            grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 3rem; color:#64748B;">No projects match your search criteria.</div>`;
            return;
        }

        grid.innerHTML = projects.map(proj => {
            // Find global index for accurate ordering
            const globalIdx = (cms.projects || []).findIndex(p => p.id === proj.id);
            const isFirst = globalIdx <= 0;
            const isLast = globalIdx >= totalProjectsCount - 1;
            const isInProgress = proj.buttonMode === 'in_progress' || proj.status === 'In Progress';
            const hasLink = proj.link && proj.link.trim() !== '' && proj.link.trim() !== '#';

            const visitBtnHtml = (!isInProgress && hasLink)
                ? `<a href="${proj.link}" target="_blank" class="btn-admin btn-admin-secondary btn-admin-sm"><i class="fas fa-external-link-alt"></i> Visit</a>`
                : '';

            const resolvedImgSrc = resolveAdminImgUrl(proj.imageUrl);
            const defaultFallbackSrc = resolveAdminImgUrl('images/svg_logo.svg');

            return `
            <div class="admin-project-card" data-project-id="${proj.id}">
                <div class="project-card-thumb">
                    <img src="${resolvedImgSrc}" alt="${proj.title}" onerror="this.src='${defaultFallbackSrc}'">
                    <span class="project-order-tag"><i class="fas fa-sort"></i> #${globalIdx + 1}</span>
                    <span class="project-status-badge">${proj.category || 'Project'}</span>
                </div>
                <div class="project-card-body">
                    <div class="project-card-header-row">
                        <h4>${proj.title}</h4>
                    </div>
                    <div class="project-client-text">${proj.client}</div>
                    
                    <div class="project-mode-badge ${isInProgress ? 'mode-in-progress' : 'mode-visit'}">
                        <i class="fas ${isInProgress ? 'fa-hourglass-half' : 'fa-check-circle'}"></i>
                        ${isInProgress ? 'In Progress Mode' : 'Visit Mode (Live)'}
                    </div>

                    <p class="project-desc-text">${proj.description}</p>

                    <!-- Reordering Controls -->
                    <div class="project-reorder-bar">
                        <span class="reorder-label"><i class="fas fa-arrows-alt-v"></i> Position #${globalIdx + 1}</span>
                        <div class="reorder-btn-group">
                            <button type="button" onclick="window.moveProjectUp('${proj.id}')" class="btn-reorder" ${isFirst ? 'disabled' : ''} title="Move Up in Order">
                                <i class="fas fa-arrow-up"></i> Up
                            </button>
                            <button type="button" onclick="window.moveProjectDown('${proj.id}')" class="btn-reorder" ${isLast ? 'disabled' : ''} title="Move Down in Order">
                                <i class="fas fa-arrow-down"></i> Down
                            </button>
                        </div>
                    </div>

                    <!-- Button Mode Switcher & Card Actions -->
                    <div class="project-card-actions">
                        <select onchange="window.setProjectButtonMode('${proj.id}', this.value)" class="admin-input" style="padding:0.35rem 0.5rem; font-size:0.8rem; width:auto; flex:1; min-width:125px; margin:0;" title="Change Button Status">
                            <option value="visit" ${!isInProgress ? 'selected' : ''}>🔗 Visit Mode</option>
                            <option value="in_progress" ${isInProgress ? 'selected' : ''}>⏳ In Progress</option>
                        </select>
                        ${visitBtnHtml}
                        <button onclick="window.editProject('${proj.id}')" class="btn-admin btn-admin-secondary btn-admin-sm" title="Edit details"><i class="fas fa-edit"></i> Edit</button>
                        <button onclick="window.deleteProject('${proj.id}')" class="btn-admin btn-admin-danger btn-admin-sm" title="Delete project"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
            </div>
            `;
        }).join('');
    }

    window.syncAllProjectsFromLiveSite = function () {
        const cms = getCMSData();
        let addedCount = 0;
        let updatedCount = 0;

        DEFAULT_CMS_DATA.projects.forEach(defaultProj => {
            const dTitle = defaultProj.title.toLowerCase();
            const isNvtiKanda = defaultProj.id === 'proj-5' || dTitle.includes('nvti') || dTitle.includes('kanda');
            const isDevIgnite = defaultProj.id === 'proj-4' || dTitle.includes('devignite');
            const isTasly = defaultProj.id === 'proj-3' || dTitle.includes('tasly');
            const isNexa = defaultProj.id === 'proj-2' || dTitle.includes('nexabridge');
            const isAiders = defaultProj.id === 'proj-1' || dTitle.includes('aiders');
            const isKiyuMart = defaultProj.id === 'proj-6' || dTitle.includes('kiyumart');

            const existingIdx = (cms.projects || []).findIndex(p => {
                if (!p) return false;
                const pTitle = (p.title || '').toLowerCase();
                const pDesc = (p.description || '').toLowerCase();

                if (isNvtiKanda) {
                    return pTitle.includes('nvti') || pTitle.includes('kanda') || pDesc.includes('kanda') || pDesc.includes('nvti');
                }
                if (isDevIgnite) {
                    return pTitle.includes('devignite');
                }
                if (isTasly) {
                    return pTitle.includes('tasly');
                }
                if (isNexa) {
                    return pTitle.includes('nexabridge');
                }
                if (isAiders) {
                    return pTitle.includes('aiders');
                }
                if (isKiyuMart) {
                    return pTitle.includes('kiyumart') || pTitle.includes('kiyu mart');
                }
                return (p.id && p.id === defaultProj.id) || pTitle.trim() === dTitle.trim();
            });

            if (existingIdx === -1) {
                cms.projects.push(JSON.parse(JSON.stringify(defaultProj)));
                addedCount++;
            } else {
                const p = cms.projects[existingIdx];
                if (!p.id) p.id = defaultProj.id;
                if (!p.imageUrl || p.imageUrl.includes('svg_logo.svg1')) {
                    p.imageUrl = defaultProj.imageUrl;
                    updatedCount++;
                }
                if (!p.category) {
                    p.category = defaultProj.category;
                    updatedCount++;
                }
                if (!p.client) {
                    p.client = defaultProj.client;
                    updatedCount++;
                }
                if (p.buttonMode === undefined) {
                    p.buttonMode = defaultProj.buttonMode || 'visit';
                    updatedCount++;
                }
                if (!p.description) {
                    p.description = defaultProj.description;
                    updatedCount++;
                }
            }
        });

        saveCMSData(cms);
        logActivity(`Synced all portfolio projects into dashboard (${cms.projects.length} total)`);
        showToast(`All ${cms.projects.length} projects synced successfully!`);
        renderPortfolio();
        renderDashboard();
    };

    window.resetProjectsToDefault = function () {
        if (!confirm("Are you sure you want to restore the complete 6 canonical portfolio projects? Any custom edits will be refreshed to original website defaults.")) {
            return;
        }
        const cms = getCMSData();
        cms.projects = JSON.parse(JSON.stringify(DEFAULT_CMS_DATA.projects));
        saveCMSData(cms);
        logActivity("Restored portfolio projects to default showcase");
        showToast("All 6 canonical projects restored to admin dashboard.");
        renderPortfolio();
        renderDashboard();
    };

    window.moveProjectUp = function (id) {
        const cms = getCMSData();
        const idx = cms.projects.findIndex(p => p.id === id);
        if (idx > 0) {
            const temp = cms.projects[idx];
            cms.projects[idx] = cms.projects[idx - 1];
            cms.projects[idx - 1] = temp;
            saveCMSData(cms);
            logActivity(`Reordered project: "${temp.title}" moved up to position #${idx}`);
            showToast(`"${temp.title}" moved up.`);
            renderPortfolio();
        }
    };

    window.moveProjectDown = function (id) {
        const cms = getCMSData();
        const idx = cms.projects.findIndex(p => p.id === id);
        if (idx !== -1 && idx < cms.projects.length - 1) {
            const temp = cms.projects[idx];
            cms.projects[idx] = cms.projects[idx + 1];
            cms.projects[idx + 1] = temp;
            saveCMSData(cms);
            logActivity(`Reordered project: "${temp.title}" moved down to position #${idx + 2}`);
            showToast(`"${temp.title}" moved down.`);
            renderPortfolio();
        }
    };

    window.setProjectButtonMode = function (id, mode) {
        const cms = getCMSData();
        const project = cms.projects.find(p => p.id === id);
        if (project) {
            project.buttonMode = mode;
            project.status = mode === 'in_progress' ? 'In Progress' : 'Active';
            saveCMSData(cms);
            logActivity(`Changed "${project.title}" button to ${mode === 'in_progress' ? 'In Progress' : 'Visit Mode'}`);
            showToast(`"${project.title}" set to ${mode === 'in_progress' ? 'In Progress' : 'Visit Mode'}.`);
            renderPortfolio();
        }
    };

    window.editProject = function (id) {
        const cms = getCMSData();
        const project = cms.projects.find(p => p.id === id);
        if (!project) return;

        const form = document.getElementById('addProjectForm');
        if (form) {
            form.dataset.editingId = id;
            form.projectTitle.value = project.title || '';
            form.projectClient.value = project.client || '';
            
            const categorySelect = document.getElementById('projectCategorySelect');
            const customCategoryWrapper = document.getElementById('customCategoryWrapper');
            const customCategoryInput = document.getElementById('projectCustomCategory');

            if (categorySelect) {
                const options = Array.from(categorySelect.options).map(o => o.value);
                if (options.includes(project.category) && project.category !== 'Custom') {
                    categorySelect.value = project.category;
                    if (customCategoryWrapper) customCategoryWrapper.style.display = 'none';
                } else {
                    categorySelect.value = 'Custom';
                    if (customCategoryWrapper) customCategoryWrapper.style.display = 'block';
                    if (customCategoryInput) customCategoryInput.value = project.category || '';
                }
            }

            const buttonModeSelect = document.getElementById('projectButtonMode');
            if (buttonModeSelect) {
                buttonModeSelect.value = (project.buttonMode === 'in_progress' || project.status === 'In Progress') ? 'in_progress' : 'visit';
            }

            form.projectImageUrl.value = project.imageUrl || '';
            form.projectLink.value = project.link || '';
            form.projectDescription.value = project.description || '';
            window.updateImagePreview('project', project.imageUrl);

            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) submitBtn.innerHTML = `<i class="fas fa-check"></i> Update Project`;

            form.scrollIntoView({ behavior: 'smooth' });
        }
    };

    window.deleteProject = function (id) {
        if (!confirm('Are you sure you want to delete this project?')) return;
        const cms = getCMSData();
        cms.projects = cms.projects.filter(p => p.id !== id);
        saveCMSData(cms);
        showToast('Project deleted.');
        renderPortfolio();
        renderDashboard();
    };

    // ==========================================
    // IMAGE UPLOADER & BACKGROUND REMOVAL HELPERS
    // ==========================================

    /**
     * High-precision client-side automatic background & fake checkerboard removal algorithm.
     * Eliminates fake checkered grids (#FFFFFF and #CCCCCC/#E0E0E0/#EEEEEE), solid whites,
     * solid grays/neutrals, edge halos, and applies anti-aliasing.
     */
    function removeBackgroundFromCanvas(canvas, ctx) {
        const width = canvas.width;
        const height = canvas.height;
        if (width <= 0 || height <= 0) return false;

        const imgData = ctx.getImageData(0, 0, width, height);
        const data = imgData.data;

        function colorDist(r1, g1, b1, r2, g2, b2) {
            return Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2);
        }

        // 1. Sample border points along all 4 edges to detect background colors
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

        // 2. Multi-seed Flood Fill from all outer boundaries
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

        // 3. Defringe pass on pixels bordering transparency to remove grey/white halos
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

    /**
     * Converts any image source to transparent PNG with background automatically removed.
     */
    function makeImageTransparent(imgSrcOrData, callback) {
        if (!imgSrcOrData) return;

        const img = new Image();
        img.crossOrigin = "Anonymous";
        img.onload = function() {
            const MAX_DIM = 900;
            let width = img.naturalWidth || img.width || 400;
            let height = img.naturalHeight || img.height || 400;

            if (width > MAX_DIM || height > MAX_DIM) {
                if (width > height) {
                    height = Math.round((height * MAX_DIM) / width);
                    width = MAX_DIM;
                } else {
                    width = Math.round((width * MAX_DIM) / height);
                    height = MAX_DIM;
                }
            }

            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, width, height);
            ctx.drawImage(img, 0, 0, width, height);

            // Automatically apply background removal
            removeBackgroundFromCanvas(canvas, ctx);

            const transparentDataUrl = canvas.toDataURL('image/png');
            callback(transparentDataUrl);
        };

        img.onerror = function() {
            callback(imgSrcOrData);
        };

        img.src = imgSrcOrData;
    }

    window.cleanAllProjectBackgrounds = function() {
        const cms = getCMSData();
        if (!cms.projects || cms.projects.length === 0) {
            showToast('No projects to clean.');
            return;
        }

        showToast('✨ Auto-removing backgrounds from all project images...');
        let processed = 0;
        const total = cms.projects.length;

        cms.projects.forEach(project => {
            if (!project.imageUrl) {
                processed++;
                return;
            }

            const resolvedUrl = resolveAdminImgUrl(project.imageUrl);
            makeImageTransparent(resolvedUrl, function(transparentDataUrl) {
                if (transparentDataUrl && transparentDataUrl.startsWith('data:image/png')) {
                    project.imageUrl = transparentDataUrl;
                }
                processed++;
                if (processed >= total) {
                    saveCMSData(cms);
                    logActivity(`Cleaned and made all ${total} portfolio project images transparent`);
                    renderPortfolio();
                    showToast(`✨ All ${total} portfolio images are now 100% transparent!`);
                }
            });
        });
    };

    // Cache for original images before transparency was applied
    window._imageOriginalCache = {
        project: null,
        team: null
    };

    function processAndCompressImage(file, callback) {
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            showToast('Please select a valid image file (PNG, JPG, SVG, WebP, GIF).');
            return;
        }

        const reader = new FileReader();
        reader.onload = function(e) {
            const img = new Image();
            img.onload = function() {
                const MAX_DIM = 1200;
                let width = img.width || 400;
                let height = img.height || 400;

                if (width > MAX_DIM || height > MAX_DIM) {
                    if (width > height) {
                        height = Math.round((height * MAX_DIM) / width);
                        width = MAX_DIM;
                    } else {
                        width = Math.round((width * MAX_DIM) / height);
                        height = MAX_DIM;
                    }
                }

                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.clearRect(0, 0, width, height);
                ctx.drawImage(img, 0, 0, width, height);

                // Preserve original image pixels without auto-stripping background
                const isPng = file.type === 'image/png' || file.type === 'image/svg+xml';
                const dataUrl = isPng ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.92);
                callback(dataUrl, file.name);
            };
            img.onerror = function() {
                callback(e.target.result, file.name);
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    window.switchImageSourceTab = function(target, tabType) {
        const prefix = target === 'project' ? 'project' : 'team';
        const tabsContainer = document.getElementById(`${prefix}ImageTabs`);
        if (tabsContainer) {
            const buttons = tabsContainer.querySelectorAll('.image-tab-btn');
            buttons.forEach(btn => {
                const isMatch = (tabType === 'upload' && btn.innerHTML.includes('Upload')) ||
                                (tabType === 'url' && btn.innerHTML.includes('URL')) ||
                                (tabType === 'presets' && (btn.innerHTML.includes('Preset') || btn.innerHTML.includes('Sample')));
                btn.classList.toggle('active', isMatch);
            });
        }

        const uploadBox = document.getElementById(`${prefix}UploadBox`);
        const urlBox = document.getElementById(`${prefix}UrlBox`);
        const presetsBox = document.getElementById(`${prefix}PresetsBox`);

        if (uploadBox) uploadBox.style.display = tabType === 'upload' ? 'block' : 'none';
        if (urlBox) urlBox.style.display = tabType === 'url' ? 'block' : 'none';
        if (presetsBox) presetsBox.style.display = tabType === 'presets' ? 'block' : 'none';
    };

    window.handleImageFileUpload = function(event, target) {
        const file = event.target.files && event.target.files[0];
        if (!file) return;

        showToast('Processing uploaded image...');
        processAndCompressImage(file, function(dataUrl, fileName) {
            window._imageOriginalCache[target] = dataUrl;
            window.updateImagePreview(target, dataUrl, 'Uploaded: ' + fileName, false);
            showToast(`Image "${fileName}" loaded. Click "Remove Background" if you want transparency.`);
        });
    };

    window.handleDragOver = function(event) {
        event.preventDefault();
        event.stopPropagation();
        const dropzone = event.currentTarget.closest('.image-dropzone-box');
        if (dropzone) dropzone.classList.add('dragover');
    };

    window.handleDragLeave = function(event) {
        event.preventDefault();
        event.stopPropagation();
        const dropzone = event.currentTarget.closest('.image-dropzone-box');
        if (dropzone) dropzone.classList.remove('dragover');
    };

    window.handleFileDrop = function(event, target) {
        event.preventDefault();
        event.stopPropagation();
        const dropzone = event.currentTarget.closest('.image-dropzone-box');
        if (dropzone) dropzone.classList.remove('dragover');

        const file = event.dataTransfer.files && event.dataTransfer.files[0];
        if (!file) return;

        showToast('Processing dropped image...');
        processAndCompressImage(file, function(dataUrl, fileName) {
            window._imageOriginalCache[target] = dataUrl;
            window.updateImagePreview(target, dataUrl, 'Dropped: ' + fileName, false);
            showToast(`Image "${fileName}" loaded. Click "Remove Background" if you want transparency.`);
        });
    };

    window.applyMagicBackgroundRemoval = function(target) {
        const isProject = target === 'project';
        const hiddenInput = isProject ? 
            (document.getElementById('projectImageUrlInput') || (document.getElementById('addProjectForm') && document.getElementById('addProjectForm').projectImageUrl)) :
            (document.getElementById('memberImageInput') || (document.getElementById('teamMemberForm') && document.getElementById('teamMemberForm').memberImage));

        const currentVal = hiddenInput ? hiddenInput.value : '';
        if (!currentVal) {
            showToast('No image selected to remove background.');
            return;
        }

        // Cache the original image before applying transparency so the user can revert anytime
        if (!window._imageOriginalCache[target] || window._imageOriginalCache[target] === currentVal) {
            window._imageOriginalCache[target] = currentVal;
        }

        showToast('✨ Removing background and fake checkerboards...');
        const resolvedUrl = resolveAdminImgUrl(currentVal);
        makeImageTransparent(resolvedUrl, function(transparentDataUrl) {
            window.updateImagePreview(target, transparentDataUrl, 'Transparent PNG (Background Removed)', true);
            showToast('✨ Background successfully removed! You can click "Restore Original" to revert.');
        });
    };

    window.restoreOriginalImage = function(target) {
        const original = window._imageOriginalCache[target];
        if (!original) {
            showToast('No original image found to restore.');
            return;
        }

        window.updateImagePreview(target, original, 'Original Image (Restored)', false);
        showToast('↩ Original image restored.');
    };

    window.updateImagePreview = function(target, url, sourceText, isTransparent) {
        const isProject = target === 'project';
        const hiddenInput = isProject ? 
            (document.getElementById('projectImageUrlInput') || (document.getElementById('addProjectForm') && document.getElementById('addProjectForm').projectImageUrl)) :
            (document.getElementById('memberImageInput') || (document.getElementById('teamMemberForm') && document.getElementById('teamMemberForm').memberImage));
        
        const textInput = document.getElementById(isProject ? 'projectImageUrlTextInput' : 'teamImageUrlTextInput');
        const previewWrapper = document.getElementById(isProject ? 'projectPreviewWrapper' : 'teamPreviewWrapper');
        const previewImg = document.getElementById(isProject ? 'projectPreviewImg' : 'teamPreviewImg');
        const previewText = document.getElementById(isProject ? 'projectPreviewText' : 'teamPreviewText');
        const previewBadge = document.getElementById(isProject ? 'projectPreviewBadge' : 'teamPreviewBadge');
        const transparentBadge = document.getElementById(isProject ? 'projectTransparentBadge' : 'teamTransparentBadge');
        const magicBtn = document.getElementById(isProject ? 'projectMagicBtn' : 'teamMagicBtn');
        const restoreBtn = document.getElementById(isProject ? 'projectRestoreBtn' : 'teamRestoreBtn');

        if (hiddenInput) hiddenInput.value = url || '';
        if (textInput && url && !url.startsWith('data:')) textInput.value = url || '';

        // If not explicitly defined, detect if it's transparent
        const hasBgRemoved = isTransparent === true;

        if (previewWrapper && previewImg) {
            if (url && url.trim()) {
                previewWrapper.style.display = 'flex';
                previewImg.src = url;
                previewImg.onerror = function() {
                    this.src = '../images/favicon.png';
                };

                if (previewBadge) {
                    if (hasBgRemoved) {
                        previewBadge.textContent = 'Transparent PNG';
                        previewBadge.style.background = '#DCFCE7';
                        previewBadge.style.color = '#15803D';
                    } else if (url.startsWith('data:')) {
                        previewBadge.textContent = 'Uploaded Image';
                        previewBadge.style.background = '#F1F5F9';
                        previewBadge.style.color = '#334155';
                    } else if (url.startsWith('http://') || url.startsWith('https://')) {
                        previewBadge.textContent = 'Web URL';
                        previewBadge.style.background = '#E0F2FE';
                        previewBadge.style.color = '#0369A1';
                    } else {
                        previewBadge.textContent = 'Preset Asset';
                        previewBadge.style.background = '#FEF3C7';
                        previewBadge.style.color = '#92400E';
                    }
                }

                if (transparentBadge) {
                    transparentBadge.style.display = hasBgRemoved ? 'inline-flex' : 'none';
                }

                if (magicBtn) {
                    magicBtn.innerHTML = hasBgRemoved ? 
                        '<i class="fas fa-wand-magic-sparkles"></i> Re-remove Background' : 
                        '<i class="fas fa-wand-magic-sparkles"></i> Remove Background';
                }

                if (restoreBtn) {
                    const hasOriginal = Boolean(window._imageOriginalCache[target] && window._imageOriginalCache[target] !== url);
                    restoreBtn.style.display = (hasBgRemoved && hasOriginal) ? 'inline-flex' : 'none';
                }

                if (previewText) {
                    previewText.textContent = sourceText || (hasBgRemoved ? 'Transparent PNG (Background Removed)' : (url.startsWith('data:') ? 'Custom Uploaded Image' : url.split('/').pop() || url));
                }
            } else {
                previewWrapper.style.display = 'none';
            }
        }
    };

    window.clearImageSelection = function(target) {
        const isProject = target === 'project';
        const hiddenInput = isProject ? 
            (document.getElementById('projectImageUrlInput') || (document.getElementById('addProjectForm') && document.getElementById('addProjectForm').projectImageUrl)) :
            (document.getElementById('memberImageInput') || (document.getElementById('teamMemberForm') && document.getElementById('teamMemberForm').memberImage));
        
        const textInput = document.getElementById(isProject ? 'projectImageUrlTextInput' : 'teamImageUrlTextInput');
        const fileInput = document.getElementById(isProject ? 'projectFileInput' : 'teamFileInput');
        const previewWrapper = document.getElementById(isProject ? 'projectPreviewWrapper' : 'teamPreviewWrapper');
        const previewImg = document.getElementById(isProject ? 'projectPreviewImg' : 'teamPreviewImg');

        window._imageOriginalCache[target] = null;
        if (hiddenInput) hiddenInput.value = '';
        if (textInput) textInput.value = '';
        if (fileInput) fileInput.value = '';
        if (previewImg) previewImg.src = '';
        if (previewWrapper) previewWrapper.style.display = 'none';
    };

    window.setPresetImage = function (url) {
        const name = url.split('/').pop();
        window._imageOriginalCache['project'] = url;
        window.updateImagePreview('project', url, `Preset: ${name}`, false);
        showToast(`Preset "${name}" selected. Click "Remove Background" if you want it transparent.`);
    };

    window.setTeamPresetImage = function (url) {
        const name = url.split('/').pop();
        window._imageOriginalCache['team'] = url;
        window.updateImagePreview('team', url, `Photo: ${name}`, false);
        showToast(`Team photo preset selected: ${name}`);
    };

    window.editProject = function (id) {
        const cms = getCMSData();
        const project = cms.projects.find(p => p.id === id);
        if (!project) return;

        const form = document.getElementById('addProjectForm');
        if (form) {
            form.dataset.editingId = id;
            form.projectTitle.value = project.title;
            form.projectClient.value = project.client || '';

            const categorySelect = document.getElementById('projectCategorySelect');
            const customCategoryWrapper = document.getElementById('customCategoryWrapper');
            const customCategoryInput = document.getElementById('projectCategoryCustom');
            if (categorySelect) {
                const options = Array.from(categorySelect.options).map(o => o.value);
                if (options.includes(project.category) && project.category !== 'Custom') {
                    categorySelect.value = project.category;
                    if (customCategoryWrapper) customCategoryWrapper.style.display = 'none';
                } else {
                    categorySelect.value = 'Custom';
                    if (customCategoryWrapper) customCategoryWrapper.style.display = 'block';
                    if (customCategoryInput) customCategoryInput.value = project.category || '';
                }
            }

            const buttonModeSelect = document.getElementById('projectButtonMode');
            if (buttonModeSelect) {
                buttonModeSelect.value = (project.buttonMode === 'in_progress' || project.status === 'In Progress') ? 'in_progress' : 'visit';
            }

            form.projectImageUrl.value = project.imageUrl || '';
            form.projectLink.value = project.link || '';
            form.projectDescription.value = project.description || '';

            window._imageOriginalCache['project'] = project.imageUrl || '';
            window.updateImagePreview('project', project.imageUrl || '');

            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) submitBtn.innerHTML = `<i class="fas fa-check"></i> Update Project`;

            form.scrollIntoView({ behavior: 'smooth' });
        }
    };

    window.deleteProject = function (id) {
        if (!confirm('Are you sure you want to delete this project?')) return;
        const cms = getCMSData();
        cms.projects = cms.projects.filter(p => p.id !== id);
        saveCMSData(cms);
        showToast('Project deleted.');
        renderPortfolio();
        renderDashboard();
    };

    // Tab 3: Content & Hero Editor
    function initContentEditor() {
        const form = document.getElementById('contentEditorForm');
        if (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();
                const cms = getCMSData();

                cms.hero = {
                    before: form.heroBefore.value.trim(),
                    highlight: form.heroHighlight.value.trim(),
                    after: form.heroAfter.value.trim(),
                    description: form.heroDescription.value.trim(),
                    primaryBtnText: form.heroPrimaryBtnText.value.trim(),
                    primaryBtnUrl: form.heroPrimaryBtnUrl ? form.heroPrimaryBtnUrl.value.trim() : '#contact',
                    secondaryBtnText: form.heroSecondaryBtnText.value.trim(),
                    secondaryBtnUrl: form.heroSecondaryBtnUrl ? form.heroSecondaryBtnUrl.value.trim() : '#about',
                    stat1: form.heroStat1.value.trim(),
                    stat2: form.heroStat2.value.trim(),
                    stat3: form.heroStat3.value.trim()
                };

                cms.about = {
                    story: form.aboutStory.value.trim(),
                    mission: form.missionText.value.trim(),
                    vision: form.visionText.value.trim()
                };

                cms.contact.footerSummary = form.footerSummary.value.trim();

                saveCMSData(cms);
                showToast('Homepage copy updated successfully!');
                renderContentEditor();
            });
        }
    }

    function renderContentEditor() {
        const cms = getCMSData();
        const form = document.getElementById('contentEditorForm');
        if (!form) return;

        form.heroBefore.value = cms.hero.before || 'Empowering African Youth Through';
        form.heroHighlight.value = cms.hero.highlight || 'Technology';
        form.heroAfter.value = cms.hero.after || '';
        form.heroDescription.value = cms.hero.description || '';
        form.heroPrimaryBtnText.value = cms.hero.primaryBtnText || 'Get Started';
        if (form.heroPrimaryBtnUrl) form.heroPrimaryBtnUrl.value = cms.hero.primaryBtnUrl || '#contact';
        form.heroSecondaryBtnText.value = cms.hero.secondaryBtnText || 'Learn More';
        if (form.heroSecondaryBtnUrl) form.heroSecondaryBtnUrl.value = cms.hero.secondaryBtnUrl || '#about';
        form.heroStat1.value = cms.hero.stat1 || '500+ Youth Trained';
        form.heroStat2.value = cms.hero.stat2 || '25+ Projects Completed';
        form.heroStat3.value = cms.hero.stat3 || '3 Countries Reached';

        form.aboutStory.value = cms.about.story || '';
        form.missionText.value = cms.about.mission || '';
        form.visionText.value = cms.about.vision || '';
        form.footerSummary.value = cms.contact.footerSummary || '';

        // Live Preview Box Update
        const preview = document.getElementById('heroLivePreview');
        if (preview) {
            preview.innerHTML = `
                <h3 style="font-size:1.25rem; font-weight:700; color:#0F172A; margin-bottom:0.5rem;">
                    ${cms.hero.before} <span style="color:#22C55E;">${cms.hero.highlight}</span> ${cms.hero.after || ''}
                </h3>
                <p style="font-size:0.85rem; color:#64748B; margin-bottom:1rem;">${cms.hero.description}</p>
                <div style="display:flex; gap:0.5rem; align-items:center;">
                    <a href="${cms.hero.primaryBtnUrl || '#contact'}" target="_blank" style="background:#22C55E; color:#FFF; padding:0.3rem 0.8rem; border-radius:6px; font-size:0.8rem; font-weight:600; text-decoration:none;">${cms.hero.primaryBtnText}</a>
                    <a href="${cms.hero.secondaryBtnUrl || '#about'}" target="_blank" style="background:#E2E8F0; color:#0F172A; padding:0.3rem 0.8rem; border-radius:6px; font-size:0.8rem; font-weight:600; text-decoration:none;">${cms.hero.secondaryBtnText}</a>
                </div>
            `;
        }
    }

    // Tab 4: Team Manager
    function initTeamManager() {
        const form = document.getElementById('teamMemberForm');
        if (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();
                const cms = getCMSData();
                const editingId = form.dataset.editingId;

                const memberData = {
                    id: editingId || `team-${Date.now()}`,
                    name: form.memberName.value.trim(),
                    role: form.memberRole.value.trim(),
                    imageUrl: form.memberImage.value.trim(),
                    bio: form.memberBio.value.trim()
                };

                if (editingId) {
                    const idx = cms.team.findIndex(t => t.id === editingId);
                    if (idx !== -1) cms.team[idx] = memberData;
                    delete form.dataset.editingId;
                    showToast('Team member updated.');
                } else {
                    cms.team.push(memberData);
                    showToast('Team member added.');
                }

                saveCMSData(cms);
                form.reset();
                window.clearImageSelection('team');
                renderTeam();
            });
        }
    }

    function renderTeam() {
        const cms = getCMSData();
        const container = document.getElementById('adminTeamGrid');
        if (!container) return;

        container.innerHTML = (cms.team || []).map(member => `
            <div style="background:#FFF; border:1px solid #E2E8F0; border-radius:12px; padding:1rem; display:flex; gap:1rem; align-items:center;">
                <img src="${member.imageUrl}" alt="${member.name}" style="width:60px; height:60px; border-radius:50%; object-fit:cover; border:2px solid #22C55E;">
                <div style="flex:1;">
                    <h4 style="margin:0 0 0.2rem 0; font-size:1rem; font-weight:600;">${member.name}</h4>
                    <div style="color:#16A34A; font-size:0.8rem; font-weight:600; margin-bottom:0.3rem;">${member.role}</div>
                    <p style="margin:0; font-size:0.8rem; color:#64748B; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">${member.bio}</p>
                </div>
                <div style="display:flex; flex-direction:column; gap:0.3rem;">
                    <button onclick="window.editTeam('${member.id}')" class="btn-admin btn-admin-secondary btn-admin-sm"><i class="fas fa-edit"></i></button>
                    <button onclick="window.deleteTeam('${member.id}')" class="btn-admin btn-admin-danger btn-admin-sm"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `).join('');
    }

    window.editTeam = function (id) {
        const cms = getCMSData();
        const member = cms.team.find(t => t.id === id);
        if (!member) return;

        const form = document.getElementById('teamMemberForm');
        if (form) {
            form.dataset.editingId = id;
            form.memberName.value = member.name;
            form.memberRole.value = member.role;
            form.memberImage.value = member.imageUrl;
            form.memberBio.value = member.bio;
            window._imageOriginalCache['team'] = member.imageUrl || '';
            window.updateImagePreview('team', member.imageUrl);
        }
    };

    window.deleteTeam = function (id) {
        if (!confirm('Delete this team member profile?')) return;
        const cms = getCMSData();
        cms.team = cms.team.filter(t => t.id !== id);
        saveCMSData(cms);
        showToast('Member removed.');
        renderTeam();
    };

    // Tab 5: Services Manager
    function initServicesManager() {}

    function renderServices() {
        const cms = getCMSData();
        const container = document.getElementById('adminServicesContainer');
        if (!container) return;

        container.innerHTML = (cms.services || []).map((serv, index) => {
            const btnTextVal = serv.buttonText || (index === 1 ? 'Request' : index === 2 ? 'Join WhatsApp Channel' : 'Learn More');
            const isWhatsApp = (serv.link && serv.link.includes('whatsapp.com')) || index === 2;

            return `
            <div style="background:#FFF; border:1px solid #E2E8F0; border-radius:12px; padding:1.25rem; margin-bottom:1.25rem; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem; flex-wrap:wrap; gap:0.5rem;">
                    <h4 style="margin:0; font-size:1.05rem; font-weight:700; color:#0F172A;">
                        <i class="fas fa-layer-group text-primary" style="color:#22C55E; margin-right:0.35rem;"></i> Service #${index + 1}: ${serv.title}
                    </h4>
                    ${isWhatsApp ? `<span style="display:inline-flex; align-items:center; gap:0.35rem; font-size:0.75rem; font-weight:600; padding:0.2rem 0.6rem; border-radius:999px; background:#DCFCE7; color:#166534; border:1px solid #BBF7D0;"><i class="fab fa-whatsapp"></i> WhatsApp Channel Connected</span>` : ''}
                </div>
                <div class="form-grid-2">
                    <div class="admin-form-group">
                        <label style="font-size:0.85rem; font-weight:600;">Service Name / Title</label>
                        <input type="text" class="admin-input" id="servTitle_${index}" value="${serv.title || ''}" placeholder="e.g. Hardware Sales & Setup">
                    </div>
                    <div class="admin-form-group">
                        <label style="font-size:0.85rem; font-weight:600;">Button Name / Label (Display Text)</label>
                        <input type="text" class="admin-input" id="servBtnText_${index}" value="${btnTextVal}" placeholder="e.g. Join WhatsApp Channel, Learn More, Request">
                    </div>
                </div>
                <div class="admin-form-group form-field-full" style="margin-top:0.5rem;">
                    <label style="font-size:0.85rem; font-weight:600;">Button Destination URL / Link</label>
                    <input type="text" class="admin-input" id="servLink_${index}" value="${serv.link || ''}" placeholder="e.g. https://whatsapp.com/channel/... or https://...">
                </div>
                <div class="admin-form-group form-field-full" style="margin-top:0.5rem;">
                    <label style="font-size:0.85rem; font-weight:600;">Service Description</label>
                    <textarea class="admin-textarea" rows="2" id="servDesc_${index}">${serv.description || ''}</textarea>
                </div>
                <div class="admin-form-group form-field-full" style="margin-top:0.5rem;">
                    <label style="font-size:0.85rem; font-weight:600;">Features List (Comma separated)</label>
                    <input type="text" class="admin-input" id="servFeatures_${index}" value="${serv.features || ''}" placeholder="Computers & Laptops, Workstation Setup, 3D Printers">
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:1rem; flex-wrap:wrap; gap:0.5rem; border-top:1px solid #F1F5F9; padding-top:0.75rem;">
                    <button type="button" onclick="window.saveServiceItem(${index})" class="btn-admin btn-admin-primary btn-admin-sm">
                        <i class="fas fa-save"></i> Save Service #${index + 1}
                    </button>
                    ${index === 2 || (serv.title && serv.title.toLowerCase().includes('hardware')) ? `
                    <button type="button" onclick="window.setWhatsAppChannelPreset(${index})" class="btn-admin btn-admin-secondary btn-admin-sm" style="color:#166534; background:#F0FDF4; border-color:#BBF7D0;">
                        <i class="fab fa-whatsapp" style="color:#22C55E;"></i> Load WhatsApp Channel Link Preset
                    </button>
                    ` : ''}
                </div>
            </div>
            `;
        }).join('');
    }

    window.setWhatsAppChannelPreset = function (index) {
        const titleInput = document.getElementById(`servTitle_${index}`);
        const btnTextInput = document.getElementById(`servBtnText_${index}`);
        const linkInput = document.getElementById(`servLink_${index}`);
        if (titleInput && (!titleInput.value || titleInput.value.toLowerCase().includes('hardware'))) {
            titleInput.value = "Hardware Sales & Setup";
        }
        if (btnTextInput) {
            btnTextInput.value = "Follow WhatsApp Channel";
        }
        if (linkInput) {
            linkInput.value = "https://whatsapp.com/channel/0029VbCpO4WJUM2SZFhSuJ2h";
        }
        showToast("Prime Access WhatsApp Channel preset loaded! Click 'Save Service' to confirm.");
    };

    window.saveServiceItem = function (index) {
        const cms = getCMSData();
        if (!cms.services || !cms.services[index]) return;

        cms.services[index].title = document.getElementById(`servTitle_${index}`).value.trim();
        cms.services[index].buttonText = document.getElementById(`servBtnText_${index}`).value.trim() || 'Learn More';
        cms.services[index].link = document.getElementById(`servLink_${index}`).value.trim();
        cms.services[index].description = document.getElementById(`servDesc_${index}`).value.trim();
        cms.services[index].features = document.getElementById(`servFeatures_${index}`).value.trim();

        saveCMSData(cms);
        showToast(`Service #${index + 1} (${cms.services[index].title}) updated successfully!`);
        renderServices();
    };

    // Tab 6: Inquiries Manager
    let currentInquiryFilter = 'all';
    let currentInquirySearch = '';

    function initInquiriesManager() {
        // Filter Buttons
        const filterGroup = document.getElementById('inquiryFilterGroup');
        if (filterGroup) {
            filterGroup.addEventListener('click', function (e) {
                const btn = e.target.closest('.inquiry-filter-btn');
                if (!btn) return;

                filterGroup.querySelectorAll('.inquiry-filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentInquiryFilter = btn.dataset.filter || 'all';
                renderInquiries();
            });
        }

        // Search Input
        const searchInput = document.getElementById('inquirySearchInput');
        if (searchInput) {
            searchInput.addEventListener('input', function (e) {
                currentInquirySearch = e.target.value.toLowerCase().trim();
                renderInquiries();
            });
        }

        // Test Submission Simulation
        const testBtn = document.getElementById('addTestInquiryBtn');
        if (testBtn) {
            testBtn.addEventListener('click', function () {
                const sampleInquiries = [
                    {
                        name: "Kofi Appiah",
                        email: "kofi.appiah@techgh.io",
                        phone: "+233 24 555 0192",
                        subject: "E-Commerce Custom Build Query",
                        message: "Hello Kiyuhub! We saw your work on KiyuMart and Tasly Ghana. We want to deploy an automated e-commerce engine for our fashion brand in Kumasi. Please share your project timeline and quote."
                    },
                    {
                        name: "Dr. Fatima Bello",
                        email: "f.bello@aidershub.org",
                        phone: "+234 80 333 4411",
                        subject: "Healthcare Tech Partnership",
                        message: "Greetings Yussif & Kiyuhub Team, We want to integrate mobile telehealth consultation tools for community health centers in Northern Ghana. Let us arrange a Zoom call."
                    },
                    {
                        name: "Emmanuel Osei",
                        email: "eosei@workspace.com",
                        phone: "+233 55 777 8899",
                        subject: "Youth Skill Bootcamp Sponsorship",
                        message: "Hi, our foundation is looking to sponsor 25 young female developers for your upcoming AI and Web Development training. Please send program brochure."
                    }
                ];

                const randomInq = sampleInquiries[Math.floor(Math.random() * sampleInquiries.length)];
                const newInq = {
                    id: `inq-${Date.now()}`,
                    ...randomInq,
                    date: new Date().toISOString().replace('T', ' ').substring(0, 16),
                    status: 'Unread',
                    replies: []
                };

                const inquiries = getInquiries();
                inquiries.unshift(newInq);
                saveInquiries(inquiries);
                showToast(`New inquiry received from ${newInq.name}!`);
                renderInquiries();
                renderDashboard();
            });
        }

        // Close Modal Controls
        const closeBtn = document.getElementById('closeInquiryModalBtn');
        if (closeBtn) {
            closeBtn.addEventListener('click', window.closeInquiryModal);
        }

        const modal = document.getElementById('inquiryModal');
        if (modal) {
            modal.addEventListener('click', function (e) {
                if (e.target === modal) window.closeInquiryModal();
            });
        }

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') window.closeInquiryModal();
        });
    }

    function renderInquiries() {
        const inquiries = getInquiries();
        const container = document.getElementById('adminInquiriesTableBody');
        if (!container) return;

        // Calculate KPI stats
        const totalCount = inquiries.length;
        const unreadCount = inquiries.filter(i => i.status === 'Unread').length;
        const repliedCount = inquiries.filter(i => i.status === 'Replied').length;

        const statTotal = document.getElementById('inquiryStatTotal');
        const statUnread = document.getElementById('inquiryStatUnread');
        const statReplied = document.getElementById('inquiryStatReplied');

        if (statTotal) statTotal.textContent = totalCount;
        if (statUnread) statUnread.textContent = unreadCount;
        if (statReplied) statReplied.textContent = repliedCount;

        // Filter & Search inquiries
        let filtered = inquiries.filter(inq => {
            // Filter by status
            if (currentInquiryFilter !== 'all' && inq.status !== currentInquiryFilter) {
                return false;
            }
            // Filter by search term
            if (currentInquirySearch) {
                const searchStr = `${inq.name} ${inq.email} ${inq.phone} ${inq.subject} ${inq.message}`.toLowerCase();
                if (!searchStr.includes(currentInquirySearch)) return false;
            }
            return true;
        });

        if (filtered.length === 0) {
            container.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align:center; padding:2rem; color:#64748B;">
                        <i class="fas fa-inbox" style="font-size:2rem; color:#CBD5E1; margin-bottom:0.5rem; display:block;"></i>
                        No inquiries found matching your current filter.
                    </td>
                </tr>
            `;
            return;
        }

        container.innerHTML = filtered.map(inq => {
            let statusBadge = '';
            if (inq.status === 'Unread') {
                statusBadge = `<span class="badge-status badge-status-unread"><i class="fas fa-circle" style="font-size:0.5rem;"></i> Unread</span>`;
            } else if (inq.status === 'Replied') {
                statusBadge = `<span class="badge-status badge-status-replied"><i class="fas fa-check-double"></i> Replied</span>`;
            } else {
                statusBadge = `<span class="badge-status badge-status-read"><i class="fas fa-eye"></i> Read</span>`;
            }

            const initial = inq.name ? inq.name.charAt(0).toUpperCase() : 'U';
            const messagePreview = inq.message ? (inq.message.length > 70 ? inq.message.substring(0, 70) + '...' : inq.message) : '';

            return `
                <tr style="${inq.status === 'Unread' ? 'background: #FEF2F2;' : ''}">
                    <td>
                        <div style="display:flex; align-items:center; gap:0.75rem;">
                            <div class="inquiry-avatar" style="width:36px; height:36px; font-size:0.9rem;">${initial}</div>
                            <div>
                                <strong style="color:#0F172A;">${inq.name}</strong>
                                <div style="font-size:0.8rem; color:#64748B;"><i class="fas fa-envelope text-slate-400"></i> ${inq.email}</div>
                                ${inq.phone && inq.phone !== 'N/A' ? `<div style="font-size:0.75rem; color:#94A3B8;"><i class="fas fa-phone"></i> ${inq.phone}</div>` : ''}
                            </div>
                        </div>
                    </td>
                    <td>
                        <strong style="color:#0F172A; display:block; font-size:0.9rem;">${inq.subject}</strong>
                        <span style="font-size:0.8rem; color:#64748B;">${messagePreview}</span>
                    </td>
                    <td style="font-size:0.8rem; color:#64748B; white-space:nowrap;">
                        <i class="fas fa-calendar-alt"></i> ${inq.date}
                    </td>
                    <td>${statusBadge}</td>
                    <td>
                        <div style="display:flex; gap:0.35rem;">
                            <button onclick="window.viewInquiry('${inq.id}')" class="btn-admin btn-admin-primary btn-admin-sm">
                                <i class="fas fa-reply"></i> Open & Reply
                            </button>
                            <button onclick="window.deleteInquiry('${inq.id}')" class="btn-admin btn-admin-danger btn-admin-sm" title="Delete Inquiry">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }

    window.viewInquiry = function (id) {
        const inquiries = getInquiries();
        const inq = inquiries.find(i => i.id === id);
        if (!inq) return;

        // If unread, automatically mark as Read
        if (inq.status === 'Unread') {
            inq.status = 'Read';
            saveInquiries(inquiries);
            renderInquiries();
            renderDashboard();
        }

        const modal = document.getElementById('inquiryModal');
        const modalBody = document.getElementById('inquiryModalBody');
        if (!modal || !modalBody) return;

        const initial = inq.name ? inq.name.charAt(0).toUpperCase() : 'U';
        const repliesList = inq.replies || [];

        modalBody.innerHTML = `
            <div class="inquiry-sender-banner">
                <div class="inquiry-avatar">${initial}</div>
                <div class="inquiry-sender-details">
                    <h3>${inq.name}</h3>
                    <div class="inquiry-meta-links">
                        <span><i class="fas fa-envelope"></i> <a href="mailto:${inq.email}">${inq.email}</a></span>
                        ${inq.phone && inq.phone !== 'N/A' ? `<span><i class="fas fa-phone"></i> <a href="tel:${inq.phone}">${inq.phone}</a></span>` : ''}
                        <span><i class="fas fa-clock"></i> ${inq.date}</span>
                    </div>
                </div>
                <div>
                    <label style="font-size:0.75rem; font-weight:700; color:#64748B; display:block; margin-bottom:0.2rem;">STATUS</label>
                    <select id="modalStatusSelect" class="admin-input" style="padding:0.35rem 0.6rem; font-size:0.85rem; font-weight:600;">
                        <option value="Unread" ${inq.status === 'Unread' ? 'selected' : ''}>🔴 Unread</option>
                        <option value="Read" ${inq.status === 'Read' ? 'selected' : ''}>🔵 Read</option>
                        <option value="Replied" ${inq.status === 'Replied' ? 'selected' : ''}>🟢 Replied</option>
                    </select>
                </div>
            </div>

            <div class="inquiry-msg-card">
                <div class="inquiry-msg-subject">
                    <i class="fas fa-quote-left text-emerald-500" style="margin-right:0.4rem;"></i>
                    Subject: ${inq.subject}
                </div>
                <p class="inquiry-msg-body">${inq.message}</p>
            </div>

            ${repliesList.length > 0 ? `
                <div style="margin-bottom:1.25rem;">
                    <h4 style="font-size:0.95rem; font-weight:700; color:#0F172A; margin:0 0 0.5rem 0;">
                        <i class="fas fa-history text-emerald-600"></i> Previous Reply History (${repliesList.length})
                    </h4>
                    <div class="inquiry-reply-history-list">
                        ${repliesList.map((r, idx) => `
                            <div class="inquiry-reply-history-item">
                                <div class="inquiry-reply-history-header">
                                    <span><i class="fas fa-check-circle"></i> Reply #${idx + 1} (${r.type || 'Email'})</span>
                                    <span>${r.date}</span>
                                </div>
                                <strong style="display:block; color:#0F172A; margin-bottom:0.3rem;">Re: ${r.subject || inq.subject}</strong>
                                <div style="color:#334155; white-space:pre-line;">${r.body}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}

            <div class="inquiry-reply-composer">
                <h4><i class="fas fa-paper-plane text-emerald-500"></i> Reply to ${inq.name}</h4>

                <div style="margin-bottom:0.75rem;">
                    <label style="font-size:0.8rem; font-weight:600; color:#64748B; display:block; margin-bottom:0.3rem;">QUICK RESPONSE TEMPLATES</label>
                    <div class="template-chips">
                        <button type="button" class="template-chip-btn" onclick="window.applyReplyTemplate('thanks', '${inq.name}', '${inq.subject}')">General Acknowledgement</button>
                        <button type="button" class="template-chip-btn" onclick="window.applyReplyTemplate('discovery', '${inq.name}', '${inq.subject}')">Project Discovery Call</button>
                        <button type="button" class="template-chip-btn" onclick="window.applyReplyTemplate('training', '${inq.name}', '${inq.subject}')">Bootcamp & Skills Info</button>
                    </div>
                </div>

                <div class="admin-form-group">
                    <label>Reply Subject</label>
                    <input type="text" id="modalReplySubject" class="admin-input" value="Re: ${inq.subject}">
                </div>

                <div class="admin-form-group">
                    <label>Reply Message Content</label>
                    <textarea id="modalReplyBody" class="admin-textarea" rows="5" placeholder="Type your response to ${inq.name}..."></textarea>
                </div>

                <div style="display:flex; gap:0.75rem; flex-wrap:wrap; justify-content:flex-end;">
                    <button type="button" onclick="window.sendInquiryReply('${inq.id}', 'email')" class="btn-admin btn-admin-primary">
                        <i class="fas fa-paper-plane"></i> Reply via Email Client
                    </button>
                    <button type="button" onclick="window.sendInquiryReply('${inq.id}', 'internal')" class="btn-admin btn-admin-secondary">
                        <i class="fas fa-bookmark"></i> Save Internal Reply Record
                    </button>
                </div>
            </div>
        `;

        // Bind status selector change
        const statusSelect = document.getElementById('modalStatusSelect');
        if (statusSelect) {
            statusSelect.addEventListener('change', function () {
                inq.status = statusSelect.value;
                saveInquiries(inquiries);
                showToast(`Inquiry status changed to ${inq.status}`);
                renderInquiries();
                renderDashboard();
            });
        }

        // Default template prefill
        window.applyReplyTemplate('thanks', inq.name, inq.subject);

        modal.classList.add('active');
    };

    window.closeInquiryModal = function () {
        const modal = document.getElementById('inquiryModal');
        if (modal) modal.classList.remove('active');
    };

    window.applyReplyTemplate = function (type, senderName, subject) {
        const subjectInput = document.getElementById('modalReplySubject');
        const bodyTextarea = document.getElementById('modalReplyBody');

        if (!subjectInput || !bodyTextarea) return;

        subjectInput.value = `Re: ${subject}`;

        if (type === 'thanks') {
            bodyTextarea.value = `Hello ${senderName},\n\nThank you for reaching out to Kiyuhub! We have received your message regarding "${subject}".\n\nOur executive team is currently reviewing your request and will follow up with you shortly with full details.\n\nBest regards,\nKiyuhub Support & Operations Team\nhttps://kiyuhubofficial.com`;
        } else if (type === 'discovery') {
            bodyTextarea.value = `Hello ${senderName},\n\nThank you for your interest in Kiyuhub's software development services.\n\nWe would be excited to discuss your requirements in detail. Could you let us know your availability for a 15-minute consultation call this week?\n\nLooking forward to speaking with you.\n\nWarm regards,\nYussif Nuhu & Kiyuhub Team`;
        } else if (type === 'training') {
            bodyTextarea.value = `Hello ${senderName},\n\nThank you for inquiring about our digital training programs at Kiyuhub.\n\nWe offer specialized practical courses in Full-Stack Development, AI Engineering, and Blockchain Technology aimed at empowering African youth.\n\nPlease let us know if you would like us to send the upcoming cohort curriculum and enrollment guide.\n\nBest regards,\nKiyuhub Training Lead`;
        }
    };

    window.sendInquiryReply = function (id, method) {
        const subjectInput = document.getElementById('modalReplySubject');
        const bodyTextarea = document.getElementById('modalReplyBody');

        if (!subjectInput || !bodyTextarea) return;

        const replySubject = subjectInput.value.trim();
        const replyBody = bodyTextarea.value.trim();

        if (!replyBody) {
            showToast('Please enter a reply message body.', true);
            return;
        }

        const inquiries = getInquiries();
        const inq = inquiries.find(i => i.id === id);
        if (!inq) return;

        if (!inq.replies) inq.replies = [];

        const replyRecord = {
            id: `rep-${Date.now()}`,
            date: new Date().toISOString().replace('T', ' ').substring(0, 16),
            subject: replySubject,
            body: replyBody,
            type: method === 'email' ? 'Email Sent' : 'Saved Note'
        };

        inq.replies.push(replyRecord);
        inq.status = 'Replied';
        saveInquiries(inquiries);

        if (method === 'email') {
            // Launch mailto link with prefilled subject and body
            const mailtoUrl = `mailto:${encodeURIComponent(inq.email)}?subject=${encodeURIComponent(replySubject)}&body=${encodeURIComponent(replyBody)}`;
            window.open(mailtoUrl, '_blank');
            showToast('Opening mail client & saved reply record!');
        } else {
            showToast('Internal reply record saved successfully!');
        }

        renderInquiries();
        renderDashboard();
        window.viewInquiry(id); // Re-render modal with updated reply history
    };

    window.deleteInquiry = function (id) {
        if (!confirm('Are you sure you want to delete this inquiry message?')) return;
        let inquiries = getInquiries();
        inquiries = inquiries.filter(i => i.id !== id);
        saveInquiries(inquiries);
        showToast('Inquiry deleted successfully.');
        renderInquiries();
        renderDashboard();
    };

    // Tab 7: Settings Manager
    function initSettingsManager() {
        const resetBtn = document.getElementById('resetCMSDefaultsBtn');
        if (resetBtn) {
            resetBtn.addEventListener('click', function () {
                if (confirm('Are you sure you want to reset all CMS content back to original defaults?')) {
                    localStorage.removeItem('kiyuhub_cms_data');
                    saveCMSData(DEFAULT_CMS_DATA);
                    showToast('CMS reset to initial default state.');
                    renderAllTabs();
                }
            });
        }

        const exportBtn = document.getElementById('exportCMSJsonBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', function () {
                const data = getCMSData();
                const jsonStr = JSON.stringify(data, null, 2);
                const blob = new Blob([jsonStr], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `kiyuhub_cms_backup_${Date.now()}.json`;
                a.click();
                showToast('CMS backup JSON exported successfully.');
            });
        }
    }

    function renderSettings() {}

})();
