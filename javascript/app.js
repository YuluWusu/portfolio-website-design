/* ==========================================================================
   HOANG XUAN PHI LONG — INTERACTIVE PORTFOLIO STUDIO ENGINE
   4-Zone Architecture: Hero Showcase -> Tabbed Profile Hub ->
   Master-Detail Project Studio -> Horizontal Achievements Gallery
   ========================================================================== */

(function () {
    'use strict';

    const DATA = window.PORTFOLIO_DATA;
    const LINKEDIN_URL = 'https://www.linkedin.com/in/phi-long-hoang-xuan-34b508415/';

    const state = {
        lang: localStorage.getItem('pl-lang') || 'vi',
        activeHubTab: 'profile',
        projectFilter: 'all',
        selectedProjectId: DATA.projects[0]?.id || null,
        achievementFilter: 'all',
        achievementGridMode: false,
        courseFilter: 'all',
        courseSort: 'default',
        serviceFilter: 'all',
        servicesExpanded: false,
        portraitIndex: 0,
        lightboxIndex: 0,
        visibleAchievements: [],
        terminalHistory: [],
        terminalHistoryPos: -1,
        cmdSelectedIndex: 0,
        cmdFilteredItems: []
    };

    let refreshTerminalView = null;

    function t(path) {
        return path.split('.').reduce((obj, key) => (obj && obj[key] !== undefined ? obj[key] : ''), DATA.i18n[state.lang]);
    }

    function esc(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    /* ==================== TOAST NOTIFICATIONS ==================== */
    function showToast(message, icon = 'fas fa-check-circle') {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const el = document.createElement('div');
        el.className = 'toast';
        el.innerHTML = `<i class="${icon}"></i><span>${esc(message)}</span>`;
        container.appendChild(el);

        setTimeout(() => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(8px)';
            el.style.transition = 'all 220ms ease';
            setTimeout(() => el.remove(), 240);
        }, 2800);
    }

    /* ==================== CLIPBOARD COPY ==================== */
    async function copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
        } catch {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
        }
        showToast(`${t('toasts.copied')} ${text}`);
    }

    /* ==================== BILINGUAL (i18n) ENGINE ==================== */
    function applyLanguage(lang, notify = false) {
        state.lang = lang;
        localStorage.setItem('pl-lang', lang);
        document.documentElement.lang = lang;

        const langCode = document.getElementById('langCode');
        if (langCode) langCode.textContent = lang.toUpperCase();

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            const val = t(key);
            if (val) el.innerHTML = val;
        });

        const cmdInput = document.getElementById('cmdInput');
        if (cmdInput) cmdInput.placeholder = t('cmd.placeholder');

        const termInput = document.getElementById('terminalInput');
        if (termInput) {
            termInput.placeholder = lang === 'vi'
                ? 'Gõ lệnh (vd: help, whoami, projects, cv)...'
                : 'Type a command (e.g. help, whoami, projects, cv)...';
        }

        renderSkills();
        renderProjectStudio();
        renderDevLab();
        renderAchievements();
        renderScholarships();
        renderCourses();
        populateServiceSelect();
        renderServices();
        initSpotlightCards();

        if (typeof refreshTerminalView === 'function') {
            refreshTerminalView();
        }

        if (notify) {
            showToast(t('toasts.langSwitched'), 'fas fa-globe');
        }
    }

    /* ==================== INTERACTIVE TABBED HUB ==================== */
    function switchHubTab(tabName) {
        state.activeHubTab = tabName;

        document.querySelectorAll('#hubTabBar .hub-tab').forEach((btn) => {
            const isActive = btn.getAttribute('data-hub-tab') === tabName;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-selected', String(isActive));
        });

        document.querySelectorAll('.hub-panel').forEach((panel) => {
            const isActive = panel.id === `hubPanel-${tabName}`;
            panel.classList.toggle('active', isActive);
            panel.hidden = !isActive;
        });
    }

    /* ==================== AUTO-CYCLING PORTRAIT ==================== */
    function initAutoPortrait() {
        const stage = document.getElementById('portraitStage');
        const slides = Array.from(document.querySelectorAll('.portrait-slide'));
        const dots = Array.from(document.querySelectorAll('#portraitDots .p-dot'));
        if (slides.length < 2) return;

        let timerId = null;

        function goToSlide(idx) {
            state.portraitIndex = (idx + slides.length) % slides.length;
            slides.forEach((img, i) => img.classList.toggle('active', i === state.portraitIndex));
            dots.forEach((dot, i) => dot.classList.toggle('active', i === state.portraitIndex));
        }

        function startTimer() {
            stopTimer();
            timerId = setInterval(() => goToSlide(state.portraitIndex + 1), 4200);
        }

        function stopTimer() {
            if (timerId) {
                clearInterval(timerId);
                timerId = null;
            }
        }

        dots.forEach((dot) => {
            dot.addEventListener('click', () => {
                goToSlide(Number(dot.getAttribute('data-slide')));
                startTimer();
            });
        });

        stage?.addEventListener('mouseenter', stopTimer);
        stage?.addEventListener('mouseleave', startTimer);

        startTimer();
    }

    /* ==================== TYPEWRITER EFFECT ==================== */
    function initTypewriter() {
        const output = document.getElementById('typingOutput');
        if (!output) return;

        let roleIdx = 0;
        let charIdx = 0;
        let isDeleting = false;

        function tick() {
            const roles = DATA.i18n[state.lang].typingRoles;
            const current = roles[roleIdx % roles.length];

            if (!isDeleting) {
                charIdx++;
                output.textContent = current.slice(0, charIdx);
                if (charIdx === current.length) {
                    isDeleting = true;
                    setTimeout(tick, 1900);
                    return;
                }
                setTimeout(tick, 46);
            } else {
                charIdx--;
                output.textContent = current.slice(0, charIdx);
                if (charIdx === 0) {
                    isDeleting = false;
                    roleIdx = (roleIdx + 1) % roles.length;
                    setTimeout(tick, 300);
                    return;
                }
                setTimeout(tick, 26);
            }
        }

        output.textContent = '';
        setTimeout(tick, 350);
    }

    /* ==================== METRIC COUNT-UP & GPA RING ==================== */
    function initMetricAnimations() {
        const metricsStrip = document.getElementById('metricsStrip');
        const gpaCircle = document.getElementById('gpaProgressCircle');

        function animateCounters() {
            document.querySelectorAll('#metricsStrip .metric-value[data-target]').forEach((el) => {
                if (el.dataset.counted) return;
                el.dataset.counted = '1';

                const target = parseFloat(el.getAttribute('data-target'));
                const decimals = Number(el.getAttribute('data-decimals') || 0);
                const suffix = el.getAttribute('data-suffix') || '';
                const duration = 1100;
                const start = performance.now();

                function step(now) {
                    const progress = Math.min(1, (now - start) / duration);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const current = target * eased;
                    el.textContent = (decimals > 0 ? current.toFixed(decimals) : Math.round(current)) + suffix;
                    if (progress < 1) requestAnimationFrame(step);
                }
                requestAnimationFrame(step);
            });
        }

        if (!('IntersectionObserver' in window)) {
            animateCounters();
            gpaCircle?.classList.add('animated');
            return;
        }

        if (metricsStrip) {
            const mObs = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    animateCounters();
                    mObs.disconnect();
                }
            }, { threshold: 0.25 });
            mObs.observe(metricsStrip);
        }

        if (gpaCircle) {
            const gObs = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    gpaCircle.classList.add('animated');
                    gObs.disconnect();
                }
            }, { threshold: 0.3 });
            gObs.observe(gpaCircle);
        }
    }

    /* ==================== RENDERERS ==================== */
    function renderSkills() {
        const grid = document.getElementById('skillsGrid');
        if (!grid) return;

        grid.innerHTML = DATA.skills.map((cat) => `
            <div class="skill-cat-box">
                <div class="skill-cat-title">
                    <i class="${cat.icon}"></i>
                    <span>${esc(cat.title[state.lang])}</span>
                </div>
                <div class="skill-tags-wrap">
                    ${cat.items.map((item) => `<span class="tech-pill">${esc(item)}</span>`).join('')}
                </div>
            </div>
        `).join('');
    }

    /* ==================== MASTER-DETAIL PROJECT STUDIO (6 FLAGSHIP) ==================== */
    function getCategoryLabel(cat) {
        const map = {
            ai: state.lang === 'vi' ? 'AI & Nghiên cứu' : 'AI & Research',
            web: 'Web Full-Stack',
            app: 'Mobile App'
        };
        return map[cat] || cat;
    }

    function renderProjectStage(project) {
        const stage = document.getElementById('projectStage');
        if (!stage || !project) return;

        stage.innerHTML = `
            <div class="stage-content">
                <div class="project-top">
                    <span class="project-category-badge ${project.badgeType === 'award' ? 'award' : ''}">
                        <i class="fas ${project.badgeType === 'award' ? 'fa-trophy' : project.category === 'ai' ? 'fa-microchip' : project.category === 'web' ? 'fa-globe' : 'fa-mobile-alt'}"></i>
                        ${esc(project.badge[state.lang])}
                    </span>
                    <span class="project-period">${esc(project.period)}</span>
                </div>

                <h3 class="stage-title">${esc(project.title[state.lang])}</h3>
                <div class="project-role">${esc(project.role[state.lang])}</div>
                <p class="project-summary">${esc(project.summary[state.lang])}</p>

                <div class="project-metrics">
                    ${project.metrics.map((m) => `<span class="project-metric-pill">${esc(m)}</span>`).join('')}
                </div>

                <ul class="stage-bullets">
                    ${project.bullets[state.lang].map((b) => `<li>${esc(b)}</li>`).join('')}
                </ul>

                <div class="project-tech">
                    ${project.tech.map((tech) => `<span class="tech-pill">${esc(tech)}</span>`).join('')}
                </div>

                <div class="project-actions">
                    ${project.demo ? `
                        <a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                            <i class="fas fa-external-link-alt"></i> ${esc(t('projects.liveDemo'))}
                        </a>
                    ` : ''}
                    ${project.github ? `
                        <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn ${project.demo ? 'btn-secondary' : 'btn-primary'} btn-sm">
                            <i class="fab fa-github"></i> ${esc(t('projects.sourceCode'))}
                        </a>
                    ` : `
                        <span class="mono-tag" style="font-size:0.82rem; color: var(--text-muted); padding: 6px 10px;">
                            <i class="fas fa-flask"></i> ${esc(t('projects.researchPrivate'))}
                        </span>
                    `}
                    <button type="button" class="btn btn-ghost btn-sm" id="stageDiscussBtn">
                        <i class="fas fa-comments"></i> ${state.lang === 'vi' ? 'Trao đổi dự án' : 'Discuss Project'}
                    </button>
                </div>
            </div>
        `;

        document.getElementById('stageDiscussBtn')?.addEventListener('click', () => {
            openContactModal('Hợp tác dự án / Nghiên cứu');
            const msg = document.getElementById('cfMessage');
            if (msg) {
                msg.value = state.lang === 'vi'
                    ? `Chào Phi Long, mình muốn trao đổi thêm về dự án "${project.title.vi}".`
                    : `Hi Phi Long, I'd love to learn more about your "${project.title.en}" project.`;
            }
        });
    }

    function renderProjectStudio() {
        const explorer = document.getElementById('projectExplorer');
        if (!explorer) return;

        const flagship = DATA.projects.filter((p) => p.featured);
        const filtered = state.projectFilter === 'all'
            ? flagship
            : flagship.filter((p) => p.category === state.projectFilter);

        if (!filtered.some((p) => p.id === state.selectedProjectId)) {
            state.selectedProjectId = filtered[0]?.id || null;
        }

        explorer.innerHTML = filtered.map((p) => {
            const isActive = p.id === state.selectedProjectId;
            return `
                <button type="button" class="project-list-item ${isActive ? 'active' : ''}" data-project-id="${p.id}" role="option" aria-selected="${isActive}">
                    <div class="pli-top">
                        <span class="pli-cat">${esc(getCategoryLabel(p.category))}</span>
                        <span class="pli-badges">
                            ${p.demo ? `<span class="pli-live-dot">LIVE</span>` : ''}
                            ${p.stars ? `<span><i class="fas fa-star" style="color:#f59e0b;"></i> ${p.stars}</span>` : ''}
                        </span>
                    </div>
                    <div class="pli-title">${esc(p.title[state.lang])}</div>
                    <div class="pli-sub">${esc(p.tech.slice(0, 3).join(' · '))}</div>
                </button>
            `;
        }).join('');

        explorer.querySelectorAll('.project-list-item').forEach((btn) => {
            btn.addEventListener('click', () => {
                state.selectedProjectId = btn.getAttribute('data-project-id');
                explorer.querySelectorAll('.project-list-item').forEach((el) => {
                    const active = el === btn;
                    el.classList.toggle('active', active);
                    el.setAttribute('aria-selected', String(active));
                });
                const selected = flagship.find((p) => p.id === state.selectedProjectId);
                renderProjectStage(selected);
            });
        });

        const activeProject = filtered.find((p) => p.id === state.selectedProjectId) || filtered[0];
        renderProjectStage(activeProject);
    }

    function renderDevLab() {
        const grid = document.getElementById('devlabGrid');
        if (!grid) return;

        const sideProjects = DATA.projects.filter((p) => !p.featured);
        const makeFirstWide = sideProjects.length % 2 === 1;

        grid.innerHTML = sideProjects.map((p, idx) => `
            <article class="devlab-card spotlight-card ${makeFirstWide && idx === 0 ? 'featured-lab' : ''}">
                <div class="devlab-card-top">
                    <span class="devlab-tag ${p.demo ? 'live' : ''}">${esc(p.badge[state.lang])}</span>
                    ${p.stars ? `<span class="pli-badges"><i class="fas fa-star" style="color:#f59e0b;"></i> ${p.stars}</span>` : ''}
                </div>
                <h4>${esc(p.title[state.lang])}</h4>
                <p>${esc(p.summary[state.lang])}</p>
                <div class="devlab-card-foot">
                    <div class="skill-tags-wrap">
                        ${p.tech.slice(0, makeFirstWide && idx === 0 ? 5 : 3).map((tech) => `<span class="tech-pill">${esc(tech)}</span>`).join('')}
                    </div>
                    <div class="devlab-links">
                        ${p.demo ? `
                            <a href="${p.demo}" target="_blank" rel="noopener noreferrer" class="devlab-link">
                                <i class="fas fa-external-link-alt"></i> Live
                            </a>
                        ` : ''}
                        ${p.github ? `
                            <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="devlab-link">
                                <i class="fab fa-github"></i> GitHub
                            </a>
                        ` : ''}
                    </div>
                </div>
            </article>
        `).join('');
    }

    /* ==================== ACHIEVEMENTS HORIZONTAL GALLERY ==================== */
    function renderAchievements() {
        const track = document.getElementById('achievementsGrid');
        if (!track) return;

        const filtered = state.achievementFilter === 'all'
            ? DATA.achievements
            : DATA.achievements.filter((a) => a.category === state.achievementFilter);

        state.visibleAchievements = filtered;
        track.classList.toggle('grid-mode', state.achievementGridMode);

        track.innerHTML = filtered.map((a, idx) => `
            <article class="achievement-card spotlight-card card-enter" style="animation-delay: ${idx * 45}ms;" data-achiv-idx="${idx}" tabindex="0" role="button" aria-label="${esc(a.title[state.lang])}">
                <div class="achievement-media">
                    <img src="${a.image}" alt="${esc(a.title[state.lang])}" loading="lazy" decoding="async" style="object-position: ${a.objectPosition};">
                    <span class="achievement-zoom-hint"><i class="fas fa-expand"></i></span>
                    <span class="achievement-date-badge"><i class="far fa-calendar-alt"></i> ${esc(a.date[state.lang])}</span>
                </div>
                <div class="achievement-body">
                    <h3 class="achievement-title">${esc(a.title[state.lang])}</h3>
                    <p class="achievement-desc">${esc(a.desc[state.lang])}</p>
                    <div class="achievement-tags">
                        ${a.tags.map((tag) => `<span class="mini-tag">${esc(tag)}</span>`).join('')}
                    </div>
                </div>
            </article>
        `).join('');

        track.querySelectorAll('.achievement-card').forEach((card) => {
            const open = () => {
                if (track.dataset.wasDragged === '1') return;
                openLightbox(Number(card.getAttribute('data-achiv-idx')));
            };
            card.addEventListener('click', open);
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(Number(card.getAttribute('data-achiv-idx')));
                }
            });
        });
    }

    function initAchievementsGalleryControls() {
        const track = document.getElementById('achievementsGrid');
        const prevBtn = document.getElementById('achivPrevBtn');
        const nextBtn = document.getElementById('achivNextBtn');
        const toggleBtn = document.getElementById('achivLayoutToggle');
        const toggleIcon = document.getElementById('achivLayoutIcon');
        if (!track) return;

        prevBtn?.addEventListener('click', () => track.scrollBy({ left: -390, behavior: 'smooth' }));
        nextBtn?.addEventListener('click', () => track.scrollBy({ left: 390, behavior: 'smooth' }));

        toggleBtn?.addEventListener('click', () => {
            state.achievementGridMode = !state.achievementGridMode;
            track.classList.toggle('grid-mode', state.achievementGridMode);
            if (toggleIcon) {
                toggleIcon.className = state.achievementGridMode ? 'fas fa-arrows-left-right' : 'fas fa-th-large';
            }
            if (prevBtn) prevBtn.style.display = state.achievementGridMode ? 'none' : '';
            if (nextBtn) nextBtn.style.display = state.achievementGridMode ? 'none' : '';
        });

        // Smooth mouse drag-to-scroll in horizontal mode
        let isDown = false;
        let startX = 0;
        let scrollLeft = 0;

        track.addEventListener('mousedown', (e) => {
            if (state.achievementGridMode) return;
            isDown = true;
            track.dataset.wasDragged = '0';
            startX = e.pageX - track.offsetLeft;
            scrollLeft = track.scrollLeft;
        });

        window.addEventListener('mouseup', () => {
            isDown = false;
            setTimeout(() => { track.dataset.wasDragged = '0'; }, 40);
        });

        track.addEventListener('mousemove', (e) => {
            if (!isDown || state.achievementGridMode) return;
            const x = e.pageX - track.offsetLeft;
            const walk = (x - startX) * 1.25;
            if (Math.abs(walk) > 8) {
                track.dataset.wasDragged = '1';
                e.preventDefault();
                track.scrollLeft = scrollLeft - walk;
            }
        });
    }

    function renderScholarships() {
        const list = document.getElementById('scholarshipsList');
        if (!list) return;

        list.innerHTML = DATA.scholarships.map((s) => `
            <div class="timeline-item">
                <div class="timeline-icon"><i class="${s.icon}"></i></div>
                <div>
                    <h5>${esc(s.title[state.lang])}</h5>
                    <p>${esc(s.period[state.lang])}</p>
                </div>
            </div>
        `).join('');
    }

    function renderCourseRow(c, idx, showSemTag) {
        const isPerfect = c.score >= 9.8;
        const pct = Math.min(100, Math.round((c.score / 10) * 100));
        return `
            <div class="course-row card-enter" style="animation-delay: ${Math.min(idx, 10) * 28}ms;">
                <div class="course-row-top">
                    <div class="course-meta-inline">
                        <span class="course-name">${esc(c.name[state.lang])}</span>
                        ${showSemTag ? `<span class="course-sem-tag">${esc(c.semShort)}</span>` : ''}
                    </div>
                    <span class="course-score ${isPerfect ? 'perfect' : ''}">${c.score.toFixed(1)} / 10</span>
                </div>
                <div class="course-bar-track">
                    <div class="course-bar-fill ${isPerfect ? 'perfect' : ''}" style="width: ${pct}%"></div>
                </div>
            </div>
        `;
    }

    function renderCourses() {
        const list = document.getElementById('coursesList');
        if (!list) return;

        let items = [...DATA.courses];
        if (state.courseFilter === 'top') {
            items = items.filter((c) => c.score >= 9.5);
        } else if (state.courseFilter === 'hk1_2627' || state.courseFilter === 'hk1_2526') {
            items = items.filter((c) => c.semId === state.courseFilter);
        } else if (state.courseFilter === 'y1_2425') {
            items = items.filter((c) => c.semId === 'hk2_2425' || c.semId === 'hk1_2425');
        }

        if (state.courseSort === 'score') {
            items.sort((a, b) => b.score - a.score);
            list.classList.remove('grouped-mode');
            list.innerHTML = items.map((c, idx) => renderCourseRow(c, idx, true)).join('');
            return;
        }

        // Grouped by semester (newest semester first)
        list.classList.add('grouped-mode');
        const semOrder = ['hk1_2627', 'hk1_2526', 'hk2_2425', 'hk1_2425'];
        const groups = semOrder
            .map((semId) => {
                const groupItems = items.filter((c) => c.semId === semId);
                return groupItems.length ? { semId, label: groupItems[0].semLabel[state.lang], items: groupItems } : null;
            })
            .filter(Boolean);

        const unit = state.lang === 'vi' ? 'môn' : 'courses';
        list.innerHTML = groups.map((g) => `
            <div class="course-sem-group">
                <div class="course-sem-header">
                    <span class="course-sem-title"><i class="far fa-calendar-alt"></i> ${esc(g.label)}</span>
                    <span class="course-sem-count">${g.items.length} ${unit}</span>
                </div>
                <div class="course-sem-grid">
                    ${g.items.map((c, idx) => renderCourseRow(c, idx, false)).join('')}
                </div>
            </div>
        `).join('');
    }

    function populateServiceSelect() {
        const select = document.getElementById('cfService');
        if (!select) return;

        const currentVal = select.value;
        const isVi = state.lang === 'vi';
        const baseOptions = [
            { value: 'Liên hệ chung', label: isVi ? 'Liên hệ chung' : 'General Inquiry' },
            { value: 'Tuyển dụng / Thực tập SWE - AI', label: isVi ? 'Tuyển dụng / Thực tập SWE - AI' : 'SWE / AI-ML Internship & Hiring' },
            { value: 'Hợp tác dự án / Nghiên cứu', label: isVi ? 'Hợp tác dự án / Nghiên cứu' : 'Project / Research Collaboration' }
        ];

        const serviceOptions = [];
        DATA.services.forEach((s) => {
            serviceOptions.push({
                value: s.serviceValue,
                label: `${s.title[state.lang]} (${s.price[state.lang]})`
            });
            if (s.trialValue) {
                serviceOptions.push({
                    value: s.trialValue,
                    label: isVi ? `${s.title.vi} — Học thử miễn phí` : `${s.title.en} — Free Trial`
                });
            }
        });

        select.innerHTML = [...baseOptions, ...serviceOptions]
            .map((opt) => `<option value="${esc(opt.value)}">${esc(opt.label)}</option>`)
            .join('');

        if (currentVal && Array.from(select.options).some((o) => o.value === currentVal)) {
            select.value = currentVal;
        }
    }

    function renderServices() {
        const grid = document.getElementById('servicesGrid');
        const expandWrap = document.getElementById('servicesExpandWrap');
        const expandLabel = document.getElementById('servicesExpandLabel');
        const expandIcon = document.getElementById('servicesExpandIcon');
        if (!grid) return;

        const filtered = state.serviceFilter === 'all'
            ? DATA.services
            : DATA.services.filter((s) => s.category === state.serviceFilter);

        const initialLimit = 6;
        const shouldCollapse = state.serviceFilter === 'all' && !state.servicesExpanded && filtered.length > initialLimit;
        const displayed = shouldCollapse ? filtered.slice(0, initialLimit) : filtered;

        if (expandWrap) {
            expandWrap.hidden = !(state.serviceFilter === 'all' && filtered.length > initialLimit);
        }
        if (expandLabel) {
            expandLabel.textContent = state.servicesExpanded ? t('services.showLess') : t('services.showMore');
        }
        if (expandIcon) {
            expandIcon.className = state.servicesExpanded ? 'fas fa-chevron-up' : 'fas fa-chevron-down';
        }

        const statusIcons = {
            active: 'fa-circle-check',
            free: 'fa-gift',
            quote: 'fa-bolt',
            paused: 'fa-pause-circle'
        };

        grid.innerHTML = displayed.map((s, idx) => `
            <article class="service-card spotlight-card card-enter ${s.status === 'paused' ? 'paused' : ''}" style="animation-delay: ${Math.min(idx, 6) * 45}ms;">
                <div class="service-card-head">
                    <div class="service-icon-box"><i class="${s.icon}"></i></div>
                    <span class="service-status-badge ${s.status}">
                        <i class="fas ${statusIcons[s.status] || 'fa-circle-check'}"></i>
                        ${esc(s.statusLabel[state.lang])}
                    </span>
                </div>

                <h3>${esc(s.title[state.lang])}</h3>
                <p class="service-desc">${esc(s.desc[state.lang])}</p>

                <div class="service-tags">
                    ${s.tags.map((tag) => `<span class="tech-pill">${esc(tag)}</span>`).join('')}
                </div>

                <div class="service-footer">
                    <div class="service-price">${esc(s.price[state.lang])}</div>
                    <div class="service-btn-row">
                        <button type="button" class="btn ${s.status === 'paused' ? 'btn-ghost' : 'btn-primary'} btn-sm btn-book-service" data-service="${esc(s.serviceValue)}">
                            ${esc(s.primaryBtn[state.lang])}
                        </button>
                        ${s.secondaryBtn ? `
                            <button type="button" class="btn btn-secondary btn-sm btn-book-service" data-service="${esc(s.trialValue || s.serviceValue)}">
                                ${esc(s.secondaryBtn[state.lang])}
                            </button>
                        ` : ''}
                    </div>
                </div>
            </article>
        `).join('');

        grid.querySelectorAll('.btn-book-service').forEach((btn) => {
            btn.addEventListener('click', () => openContactModal(btn.getAttribute('data-service')));
        });
    }

    /* ==================== INTERACTIVE BILINGUAL TERMINAL ==================== */
    function initTerminal() {
        const output = document.getElementById('terminalOutput');
        const form = document.getElementById('terminalForm');
        const input = document.getElementById('terminalInput');
        const clearBtn = document.getElementById('terminalClearBtn');
        const quickCmds = document.getElementById('terminalQuickCmds');

        if (!output || !form || !input) return;

        function printWelcome() {
            const isVi = state.lang === 'vi';
            output.innerHTML = `
                <div class="term-line">
                    <span class="term-accent">PhiLong CLI v2.6</span> · <span class="term-success">${isVi ? 'Kỹ thuật Phần mềm & AI · HUIT' : 'Software Engineering & AI · HUIT'}</span>
                </div>
                <div class="term-line" style="color:#94a3b8;">
                    ${isVi
                        ? 'Gõ <span class="term-highlight">help</span> hoặc nhấn nút bên dưới để khám phá hồ sơ qua dòng lệnh.'
                        : 'Type <span class="term-highlight">help</span> or click a chip below to explore via CLI.'}
                </div>
            `;
        }

        function appendEntry(cmd, htmlResult) {
            const wrapper = document.createElement('div');
            wrapper.className = 'term-line';
            wrapper.innerHTML = `
                <div><span class="term-prompt">guest@philong:~$</span><span class="term-cmd">${esc(cmd)}</span></div>
                <div class="term-output">${htmlResult}</div>
            `;
            output.appendChild(wrapper);
            output.scrollTop = output.scrollHeight;
        }

        function executeCommand(raw, saveHistory = true) {
            const cmd = raw.trim().toLowerCase();
            if (!cmd) return;

            if (saveHistory) {
                state.terminalHistory.unshift(raw.trim());
                state.terminalHistoryPos = -1;
            }

            if (cmd === 'clear' || cmd === 'cls') {
                printWelcome();
                return;
            }

            const isVi = state.lang === 'vi';
            let res = '';

            switch (cmd) {
                case 'help':
                    res = isVi
                        ? `<span class="term-accent">whoami</span>       → Giới thiệu nhanh về Phi Long
<span class="term-accent">skills</span>       → Công nghệ &amp; kỹ năng lập trình
<span class="term-accent">projects</span>     → 10 dự án phần mềm, GitHub &amp; AI
<span class="term-accent">awards</span>       → Thành tích nghiên cứu &amp; thi đấu
<span class="term-accent">gpa</span>          → Điểm GPA &amp; các môn đạt 10/10
<span class="term-accent">calisthenics</span> → Niềm đam mê ngoài dòng code
<span class="term-accent">contact</span>      → Email, SĐT, LinkedIn &amp; GitHub
<span class="term-accent">cv</span>           → Mở trình xem CV trực tiếp
<span class="term-accent">lang</span>         → Chuyển đổi Tiếng Việt / English
<span class="term-accent">clear</span>        → Xóa màn hình dòng lệnh`
                        : `<span class="term-accent">whoami</span>       → Quick intro about Phi Long
<span class="term-accent">skills</span>       → Tech stack (AI/ML, .NET, Java, Flutter)
<span class="term-accent">projects</span>     → 10 featured GitHub &amp; AI projects
<span class="term-accent">awards</span>       → Research &amp; contest achievements
<span class="term-accent">gpa</span>          → GPA &amp; perfect-score subjects
<span class="term-accent">calisthenics</span> → Life beyond the keyboard
<span class="term-accent">contact</span>      → Email, Phone, LinkedIn &amp; GitHub
<span class="term-accent">cv</span>           → Open interactive CV preview
<span class="term-accent">lang</span>         → Switch Vietnamese / English
<span class="term-accent">clear</span>        → Clear terminal screen`;
                    break;

                case 'whoami':
                    res = isVi
                        ? `<span class="term-highlight">Hoàng Xuân Phi Long</span> (@YuluWusu)
Vai trò    : Sinh viên Kỹ thuật Phần mềm @ HUIT
Trạng thái : <span class="term-success">Sẵn sàng cho vị trí thực tập SWE / AI-ML</span>
Định hướng : Full-Stack, Mobile Flutter, Desktop .NET &amp; AI/ML`
                        : `<span class="term-highlight">Hoang Xuan Phi Long</span> (@YuluWusu)
Role   : Software Engineering Student @ HUIT
Status : <span class="term-success">Open for SWE / AI-ML Internships</span>
Focus  : Full-Stack, Flutter Mobile, .NET Desktop &amp; AI/ML`;
                    break;

                case 'skills':
                    res = isVi
                        ? `<span class="term-accent">Ngôn ngữ :</span> Python, C#, C/C++, Java, Dart, JavaScript, SQL
<span class="term-accent">AI / ML  :</span> PyTorch, Whisper, Wav2Vec 2.0, Sherpa-ONNX, MediaPipe, RAG
<span class="term-accent">Ứng dụng :</span> Flutter, Spring Boot, ASP.NET MVC, WPF .NET 8, SQL Server`
                        : `<span class="term-accent">Languages:</span> Python, C#, C/C++, Java, Dart, JavaScript, SQL
<span class="term-accent">AI / ML  :</span> PyTorch, Whisper, Wav2Vec 2.0, Sherpa-ONNX, MediaPipe, RAG
<span class="term-accent">Apps/Web :</span> Flutter, Spring Boot, ASP.NET MVC, WPF .NET 8, SQL Server`;
                    break;

                case 'projects':
                    res = isVi
                        ? `• <span class="term-highlight">Local Vietnamese AI</span> — STT/LLM+RAG/TTS tối ưu ONNX INT8
• <span class="term-highlight">HealthFlow (Flutter)</span> — Sức khỏe &amp; Calisthenics (Offline-First, 3★)
• <span class="term-highlight">ViSign2Voice</span> — Dịch Ngôn ngữ Ký hiệu Việt Nam (MediaPipe)
• <span class="term-highlight">SkyGateHub</span> — Spring Boot &amp; TCP Socket quản lý Resort
• <span class="term-highlight">CinéVerse</span> — Hệ thống đặt vé rạp phim ASP.NET MVC 5 + VNPay
• <span class="term-highlight">LongSpend (Dev Lab)</span> — Ứng dụng quản lý chi tiêu Flutter cá nhân
→ Xem đầy đủ 6 dự án chính &amp; 5 sản phẩm cá nhân bên dưới!`
                        : `• <span class="term-highlight">Local Vietnamese AI</span> — ONNX INT8 STT/LLM+RAG/TTS pipeline
• <span class="term-highlight">HealthFlow (Flutter)</span> — Health &amp; Calisthenics App (Offline-First, 3★)
• <span class="term-highlight">ViSign2Voice</span> — Vietnamese Sign Language to Text &amp; Speech
• <span class="term-highlight">SkyGateHub</span> — Java Spring Boot &amp; TCP Socket Resort System
• <span class="term-highlight">CinéVerse</span> — ASP.NET MVC 5 Cinema Booking &amp; POS System
• <span class="term-highlight">LongSpend (Dev Lab)</span> — Offline-first Flutter personal finance app
→ Explore all 6 flagship projects &amp; 5 personal builds below!`;
                    break;

                case 'awards':
                    res = isVi
                        ? `★ Giải Nhì NCKH cấp Khoa &amp; Khuyến Khích cấp Trường (2026)
★ Đội tuyển ICPC National 2025 &amp; Olympic Tin học Việt Nam lần 34
★ Top 1 vòng bảng — Đấu trường Giải thuật Khoa CNTT, HUIT (2026)
★ Giải Tiết mục Đặc sắc nhất — HUIT's Got Talent 2026 (Calisthenics)`
                        : `★ 2nd Place Faculty &amp; Hon. Mention University Research (2026)
★ ICPC Vietnam National 2025 &amp; 34th Vietnam Informatics Olympic
★ Top 1 Preliminary Scorer — Algorithm Arena HUIT (2026)
★ Most Outstanding Act — HUIT's Got Talent 2026 (Calisthenics)`;
                    break;

                case 'gpa':
                    res = isVi
                        ? `<span class="term-success">GPA: 3.76 / 4.0 (8.93 / 10) — Top 5% Khoa CNTT</span>
Điểm tuyệt đối 10/10 : Thiết kế Web, Thực hành CSDL, Thực hành CTDL &amp; GT
Điểm nổi bật khác    : OOP (9.8), Thực hành OOP (9.8), CTDL &amp; GT (9.5)`
                        : `<span class="term-success">GPA: 3.76 / 4.0 (8.93 / 10) — Top 5% Faculty of IT</span>
Perfect 10/10 : Web Design, Database Lab, DSA Lab
Near-perfect  : OOP (9.8), OOP Lab (9.8), DSA (9.5)`;
                    break;

                case 'calisthenics':
                    res = isVi
                        ? `<span class="term-highlight">Kỷ luật và kiên trì mỗi ngày — từ phòng tập đến dòng code.</span>
Chủ nhiệm CLB HUIT Calisthenics · Giải Tiết mục Đặc sắc nhất HUIT's Got Talent 2026.
Tác giả ứng dụng HealthFlow (Flutter) dành riêng cho cộng đồng tập luyện!`
                        : `<span class="term-highlight">Gravity is optional. Discipline isn't.</span>
President of HUIT Calisthenics Club · Most Outstanding Act at HUIT's Got Talent 2026.
Creator of HealthFlow (Flutter) for the Calisthenics community!`;
                    break;

                case 'contact':
                    res = isVi
                        ? `Email    : <span class="term-accent">hoanglong150906@gmail.com</span>
SĐT/Zalo : <span class="term-accent">0357 534 303</span>
LinkedIn : <span class="term-accent">linkedin.com/in/phi-long-hoang-xuan-34b508415</span>
GitHub   : <span class="term-accent">github.com/YuluWusu</span>
Khu vực  : Quận Tân Phú, TP. Hồ Chí Minh`
                        : `Email    : <span class="term-accent">hoanglong150906@gmail.com</span>
Phone    : <span class="term-accent">0357 534 303</span>
LinkedIn : <span class="term-accent">linkedin.com/in/phi-long-hoang-xuan-34b508415</span>
GitHub   : <span class="term-accent">github.com/YuluWusu</span>
Location : Tan Phu District, Ho Chi Minh City`;
                    break;

                case 'cv':
                    res = `<span class="term-success">${isVi ? 'Đang mở cửa sổ xem CV.pdf...' : 'Opening CV.pdf preview modal...'}</span>`;
                    setTimeout(() => openModal('cvModal'), 220);
                    break;

                case 'lang':
                    applyLanguage(state.lang === 'vi' ? 'en' : 'vi', true);
                    return;

                default:
                    res = `<span class="term-error">${isVi ? 'Không tìm thấy lệnh:' : 'command not found:'} ${esc(cmd)}</span>. ${isVi ? 'Gõ <span class="term-highlight">help</span> để xem danh sách lệnh.' : 'Type <span class="term-highlight">help</span> for available commands.'}`;
            }

            appendEntry(raw.trim(), res);
        }

        refreshTerminalView = () => {
            printWelcome();
            executeCommand('whoami', false);
        };

        refreshTerminalView();

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            executeCommand(input.value);
            input.value = '';
        });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (state.terminalHistory.length && state.terminalHistoryPos < state.terminalHistory.length - 1) {
                    state.terminalHistoryPos++;
                    input.value = state.terminalHistory[state.terminalHistoryPos];
                }
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (state.terminalHistoryPos > 0) {
                    state.terminalHistoryPos--;
                    input.value = state.terminalHistory[state.terminalHistoryPos];
                } else {
                    state.terminalHistoryPos = -1;
                    input.value = '';
                }
            }
        });

        clearBtn?.addEventListener('click', printWelcome);

        quickCmds?.querySelectorAll('.cmd-chip').forEach((chip) => {
            chip.addEventListener('click', () => executeCommand(chip.getAttribute('data-cmd')));
        });
    }

    /* ==================== MODAL CONTROLLER ==================== */
    function openModal(id) {
        const modal = document.getElementById(id);
        if (!modal) return;
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
    }

    function closeModal(id) {
        const modal = document.getElementById(id);
        if (!modal) return;
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        if (!document.querySelector('.modal-overlay.active')) {
            document.body.classList.remove('modal-open');
        }
    }

    function closeAllModals() {
        document.querySelectorAll('.modal-overlay.active').forEach((m) => {
            m.classList.remove('active');
            m.setAttribute('aria-hidden', 'true');
        });
        document.body.classList.remove('modal-open');
    }

    function openContactModal(serviceName) {
        const select = document.getElementById('cfService');
        if (select && serviceName) {
            const match = Array.from(select.options).find((o) => o.value === serviceName);
            select.value = match ? serviceName : 'Liên hệ chung';
        }
        openModal('contactModal');
        setTimeout(() => document.getElementById('cfName')?.focus(), 120);
    }

    /* ==================== ACHIEVEMENT LIGHTBOX ==================== */
    function renderLightboxItem(index) {
        const list = state.visibleAchievements;
        if (!list.length) return;
        state.lightboxIndex = (index + list.length) % list.length;
        const item = list[state.lightboxIndex];

        const img = document.getElementById('lightboxImg');
        img.src = item.image;
        img.alt = item.title[state.lang];
        document.getElementById('lightboxDate').textContent = item.date[state.lang];
        document.getElementById('lightboxTitle').textContent = item.title[state.lang];
        document.getElementById('lightboxDesc').textContent = item.desc[state.lang];
        document.getElementById('lightboxTags').innerHTML = item.tags
            .map((tag) => `<span class="mini-tag">${esc(tag)}</span>`)
            .join('');
    }

    function openLightbox(index) {
        renderLightboxItem(index);
        openModal('lightboxModal');
    }

    /* ==================== COMMAND PALETTE (CTRL+K) ==================== */
    function getCommandItems() {
        const isVi = state.lang === 'vi';
        return [
            { label: isVi ? 'Đi tới: Trang chủ' : 'Go to: Home', group: 'Nav', icon: 'fas fa-home', action: () => scrollToSection('#home') },
            { label: isVi ? 'Hồ sơ & CLI tương tác' : 'Profile & Interactive CLI', group: 'Hub', icon: 'fas fa-terminal', action: () => { switchHubTab('profile'); scrollToSection('#hub'); } },
            { label: isVi ? 'Hệ sinh thái Công nghệ' : 'Tech Stack & Skills', group: 'Hub', icon: 'fas fa-layer-group', action: () => { switchHubTab('skills'); scrollToSection('#hub'); } },
            { label: isVi ? 'Đi tới: Học vấn & Bảng điểm GPA' : 'Go to: Education & GPA Transcript', group: 'Nav', icon: 'fas fa-graduation-cap', action: () => scrollToSection('#education') },
            { label: isVi ? 'Đi tới: 6 Dự án Chính & Dev Lab' : 'Go to: Featured Projects & Dev Lab', group: 'Nav', icon: 'fas fa-rocket', action: () => scrollToSection('#projects') },
            { label: isVi ? 'Đi tới: Thành tựu & Chứng chỉ' : 'Go to: Achievements & Certifications', group: 'Nav', icon: 'fas fa-trophy', action: () => scrollToSection('#achievements') },
            { label: isVi ? 'Đi tới: Dịch vụ & Gia sư' : 'Go to: Services & Mentoring', group: 'Nav', icon: 'fas fa-handshake', action: () => scrollToSection('#services') },
            { label: isVi ? 'Xem trước CV (PDF)' : 'Preview Resume (CV.pdf)', group: 'Action', icon: 'fas fa-file-pdf', action: () => openModal('cvModal') },
            { label: isVi ? 'Tải xuống CV.pdf' : 'Download CV.pdf', group: 'Action', icon: 'fas fa-download', action: () => { const a = document.createElement('a'); a.href = 'CV.pdf'; a.download = 'HoangXuanPhiLong_CV.pdf'; a.click(); } },
            { label: isVi ? 'Sao chép Email (hoanglong150906@gmail.com)' : 'Copy Email Address', group: 'Action', icon: 'fas fa-envelope', action: () => copyToClipboard('hoanglong150906@gmail.com') },
            { label: isVi ? 'Mở Form Liên hệ / Đặt lịch' : 'Open Contact Form', group: 'Action', icon: 'fas fa-paper-plane', action: () => openContactModal('Liên hệ chung') },
            { label: isVi ? 'Mở LinkedIn (Phi Long)' : 'Open LinkedIn Profile', group: 'Link', icon: 'fab fa-linkedin-in', action: () => window.open(LINKEDIN_URL, '_blank', 'noopener') },
            { label: isVi ? 'Mở GitHub (@YuluWusu)' : 'Open GitHub (@YuluWusu)', group: 'Link', icon: 'fab fa-github', action: () => window.open('https://github.com/YuluWusu', '_blank', 'noopener') },
            { label: isVi ? 'Chuyển ngôn ngữ Tiếng Việt / English' : 'Switch Language (VI / EN)', group: 'Setting', icon: 'fas fa-globe', action: () => applyLanguage(state.lang === 'vi' ? 'en' : 'vi', true) }
        ];
    }

    function renderCommandPalette(query = '') {
        const listEl = document.getElementById('cmdList');
        if (!listEl) return;

        const q = query.trim().toLowerCase();
        const items = getCommandItems().filter((item) =>
            item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
        );
        state.cmdFilteredItems = items;
        state.cmdSelectedIndex = 0;

        if (!items.length) {
            listEl.innerHTML = `<div style="padding:20px; text-align:center; color:var(--text-muted); font-size:0.9rem;">${state.lang === 'vi' ? 'Không tìm thấy lệnh phù hợp.' : 'No matching commands.'}</div>`;
            return;
        }

        listEl.innerHTML = items.map((item, idx) => `
            <button type="button" class="cmd-item ${idx === 0 ? 'selected' : ''}" data-cmd-idx="${idx}" role="option">
                <span class="cmd-item-left">
                    <i class="${item.icon}"></i>
                    <span>${esc(item.label)}</span>
                </span>
                <span class="cmd-item-group">${esc(item.group)}</span>
            </button>
        `).join('');

        listEl.querySelectorAll('.cmd-item').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = Number(btn.getAttribute('data-cmd-idx'));
                closeModal('cmdModal');
                state.cmdFilteredItems[idx]?.action();
            });
        });
    }

    function openCommandPalette() {
        const input = document.getElementById('cmdInput');
        if (input) input.value = '';
        renderCommandPalette('');
        openModal('cmdModal');
        setTimeout(() => input?.focus(), 60);
    }

    /* ==================== NAVIGATION & SCROLL EFFECTS ==================== */
    function scrollToSection(selector) {
        const target = document.querySelector(selector);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    function initScrollHandlers() {
        const header = document.getElementById('siteHeader');
        const progressBar = document.getElementById('scrollProgressBar');
        const scrollTopBtn = document.getElementById('scrollTopBtn');
        const scrollTopRing = document.getElementById('scrollTopRing');
        const targets = ['home', 'hub', 'education', 'projects', 'achievements', 'services']
            .map((id) => document.getElementById(id))
            .filter(Boolean);
        const navLinks = Array.from(document.querySelectorAll('.nav-link, .mobile-nav-link'));

        const circumference = 2 * Math.PI * 21;

        function onScroll() {
            const scrollY = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

            if (header) header.classList.toggle('scrolled', scrollY > 18);
            if (progressBar) progressBar.style.width = `${pct * 100}%`;

            if (scrollTopBtn) {
                scrollTopBtn.classList.toggle('visible', scrollY > 360);
            }
            if (scrollTopRing) {
                scrollTopRing.style.strokeDasharray = `${circumference}`;
                scrollTopRing.style.strokeDashoffset = `${circumference * (1 - pct)}`;
            }

            let currentId = targets[0]?.id || 'home';
            const offset = scrollY + 160;
            for (const el of targets) {
                const top = el.getBoundingClientRect().top + window.scrollY;
                if (offset >= top) {
                    currentId = el.id;
                }
            }
            navLinks.forEach((link) => {
                link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
            });
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        scrollTopBtn?.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ==================== SCROLL REVEAL & SPOTLIGHT ==================== */
    function initRevealObserver() {
        const reveals = document.querySelectorAll('.reveal');
        if (!('IntersectionObserver' in window)) {
            reveals.forEach((el) => el.classList.add('in-view'));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        reveals.forEach((el) => observer.observe(el));
    }

    function initSpotlightCards() {
        document.querySelectorAll('.spotlight-card').forEach((card) => {
            if (card.dataset.spotlightBound) return;
            card.dataset.spotlightBound = '1';
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
            });
        });
    }

    /* ==================== SMART CONTACT FORM (GMAIL + ZALO) ==================== */
    function initContactForm() {
        const form = document.getElementById('contactForm');
        const submitBtn = document.getElementById('contactSubmitBtn');
        const zaloBtn = document.getElementById('contactZaloBtn');
        if (!form) return;

        zaloBtn?.addEventListener('click', () => {
            const name = document.getElementById('cfName')?.value.trim() || '';
            const service = document.getElementById('cfService')?.value || 'Liên hệ chung';
            const message = document.getElementById('cfMessage')?.value.trim() || '';
            const draft = [
                `Chào Phi Long${name ? `, mình là ${name}` : ''}.`,
                `Mình quan tâm: ${service}.`,
                message ? `Nội dung: ${message}` : ''
            ].filter(Boolean).join(' ');

            if (navigator.clipboard?.writeText) {
                navigator.clipboard.writeText(draft).catch(() => {});
            }
            showToast(t('toasts.zaloOpened'), 'fas fa-comment-dots');
            window.open('https://zalo.me/0357534303', '_blank', 'noopener');
        });

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const name = (formData.get('name') || '').toString().trim();
            const contact = (formData.get('contact') || '').toString().trim();
            const service = (formData.get('service') || 'Liên hệ chung').toString();
            const message = (formData.get('message') || '').toString().trim();
            const honey = (formData.get('_honey') || '').toString();
            if (honey) return;

            if (submitBtn) submitBtn.disabled = true;
            try {
                const res = await fetch(form.action, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json'
                    },
                    body: JSON.stringify({
                        _subject: `[Portfolio] ${service} — ${name}`,
                        _template: 'table',
                        _captcha: 'false',
                        'Họ và tên': name,
                        'Liên hệ (SĐT/Email)': contact,
                        'Dịch vụ / Chủ đề': service,
                        'Lời nhắn': message
                    })
                });
                const data = await res.json().catch(() => ({}));
                if (res.ok && (data.success === 'true' || data.success === true || res.status === 200)) {
                    showToast(t('toasts.formSent'), 'fas fa-check-circle');
                    form.reset();
                    closeModal('contactModal');
                } else {
                    throw new Error('FormSubmit unavailable');
                }
            } catch {
                const subject = encodeURIComponent(`[Portfolio] ${service} — ${name}`);
                const body = encodeURIComponent(`Họ tên: ${name}\nLiên hệ: ${contact}\nDịch vụ: ${service}\n\nLời nhắn:\n${message}`);
                window.location.href = `mailto:hoanglong150906@gmail.com?subject=${subject}&body=${body}`;
                showToast(t('toasts.formMailto'), 'fas fa-envelope-open-text');
            } finally {
                if (submitBtn) submitBtn.disabled = false;
            }
        });
    }

    /* ==================== EVENT WIRING ==================== */
    function bindEvents() {
        // Language toggle
        document.getElementById('langToggle')?.addEventListener('click', () => {
            applyLanguage(state.lang === 'vi' ? 'en' : 'vi', true);
        });

        // Hub tabs
        document.querySelectorAll('#hubTabBar .hub-tab').forEach((btn) => {
            btn.addEventListener('click', () => switchHubTab(btn.getAttribute('data-hub-tab')));
        });

        // Navbar links jumping straight to specific Hub tabs
        document.querySelectorAll('[data-hub-jump]').forEach((link) => {
            link.addEventListener('click', () => {
                switchHubTab(link.getAttribute('data-hub-jump'));
            });
        });

        // Mobile Drawer
        const drawer = document.getElementById('mobileDrawer');
        const menuToggle = document.getElementById('menuToggle');
        const closeDrawer = () => {
            drawer?.classList.remove('active');
            drawer?.setAttribute('aria-hidden', 'true');
            menuToggle?.setAttribute('aria-expanded', 'false');
        };

        menuToggle?.addEventListener('click', () => {
            const willOpen = !drawer?.classList.contains('active');
            drawer?.classList.toggle('active', willOpen);
            drawer?.setAttribute('aria-hidden', String(!willOpen));
            menuToggle.setAttribute('aria-expanded', String(willOpen));
        });

        document.getElementById('closeMobileDrawer')?.addEventListener('click', closeDrawer);
        document.getElementById('mobileDrawerBackdrop')?.addEventListener('click', closeDrawer);
        document.querySelectorAll('.mobile-nav-link').forEach((link) => {
            link.addEventListener('click', closeDrawer);
        });

        // Copy buttons
        document.querySelectorAll('[data-copy]').forEach((btn) => {
            btn.addEventListener('click', () => copyToClipboard(btn.getAttribute('data-copy')));
        });

        // Open modals
        document.querySelectorAll('.btn-open-cv').forEach((btn) => {
            btn.addEventListener('click', () => {
                closeDrawer();
                openModal('cvModal');
            });
        });

        document.querySelectorAll('.btn-open-contact').forEach((btn) => {
            btn.addEventListener('click', () => {
                closeDrawer();
                openContactModal('Liên hệ chung');
            });
        });

        document.getElementById('cmdTrigger')?.addEventListener('click', openCommandPalette);
        document.getElementById('footerCmdBtn')?.addEventListener('click', openCommandPalette);

        // Close modal buttons & overlay clicks
        document.querySelectorAll('[data-close-modal]').forEach((btn) => {
            btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
        });

        document.querySelectorAll('.modal-overlay').forEach((overlay) => {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) closeModal(overlay.id);
            });
        });

        // Project filters
        document.querySelectorAll('#projectFilters .filter-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('#projectFilters .filter-btn').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                state.projectFilter = btn.getAttribute('data-filter');
                renderProjectStudio();
                initSpotlightCards();
            });
        });

        // Achievement filters
        document.querySelectorAll('#achievementFilters .filter-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('#achievementFilters .filter-btn').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                state.achievementFilter = btn.getAttribute('data-filter');
                renderAchievements();
                initSpotlightCards();
            });
        });

        // Course sorting & filtering
        document.querySelectorAll('.transcript-sort .sort-pill').forEach((btn) => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.transcript-sort .sort-pill').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                state.courseSort = btn.getAttribute('data-sort');
                renderCourses();
            });
        });

        document.querySelectorAll('#courseFilters .sort-pill').forEach((btn) => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('#courseFilters .sort-pill').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                state.courseFilter = btn.getAttribute('data-course-filter');
                renderCourses();
            });
        });

        // Service filters & expand toggle
        document.querySelectorAll('#serviceFilters .filter-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('#serviceFilters .filter-btn').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                state.serviceFilter = btn.getAttribute('data-service-filter');
                renderServices();
                initSpotlightCards();
            });
        });

        document.getElementById('servicesExpandBtn')?.addEventListener('click', () => {
            state.servicesExpanded = !state.servicesExpanded;
            renderServices();
            initSpotlightCards();
        });

        // Lightbox arrows
        document.getElementById('lightboxPrev')?.addEventListener('click', () => renderLightboxItem(state.lightboxIndex - 1));
        document.getElementById('lightboxNext')?.addEventListener('click', () => renderLightboxItem(state.lightboxIndex + 1));

        // Command palette search & keyboard navigation
        const cmdInput = document.getElementById('cmdInput');
        cmdInput?.addEventListener('input', (e) => renderCommandPalette(e.target.value));
        cmdInput?.addEventListener('keydown', (e) => {
            const items = document.querySelectorAll('#cmdList .cmd-item');
            if (!items.length) return;
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                state.cmdSelectedIndex = (state.cmdSelectedIndex + 1) % items.length;
                items.forEach((el, i) => el.classList.toggle('selected', i === state.cmdSelectedIndex));
                items[state.cmdSelectedIndex].scrollIntoView({ block: 'nearest' });
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                state.cmdSelectedIndex = (state.cmdSelectedIndex - 1 + items.length) % items.length;
                items.forEach((el, i) => el.classList.toggle('selected', i === state.cmdSelectedIndex));
                items[state.cmdSelectedIndex].scrollIntoView({ block: 'nearest' });
            } else if (e.key === 'Enter') {
                e.preventDefault();
                closeModal('cmdModal');
                state.cmdFilteredItems[state.cmdSelectedIndex]?.action();
            }
        });

        // Global keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                const cmdModal = document.getElementById('cmdModal');
                if (cmdModal?.classList.contains('active')) {
                    closeModal('cmdModal');
                } else {
                    openCommandPalette();
                }
                return;
            }

            if (e.key === 'Escape') {
                closeAllModals();
                closeDrawer();
            }

            const lightboxActive = document.getElementById('lightboxModal')?.classList.contains('active');
            if (lightboxActive) {
                if (e.key === 'ArrowLeft') renderLightboxItem(state.lightboxIndex - 1);
                if (e.key === 'ArrowRight') renderLightboxItem(state.lightboxIndex + 1);
            }
        });
    }

    /* ==================== BOOTSTRAP ==================== */
    document.addEventListener('DOMContentLoaded', () => {
        const yearEl = document.getElementById('currentYear');
        if (yearEl) yearEl.textContent = new Date().getFullYear();

        initTerminal();
        applyLanguage(state.lang, false);
        initAutoPortrait();
        initTypewriter();
        initMetricAnimations();
        initAchievementsGalleryControls();
        initScrollHandlers();
        initRevealObserver();
        initSpotlightCards();
        initContactForm();
        bindEvents();
    });
})();
