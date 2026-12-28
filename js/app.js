/**
 * Renato Braga de Andrade — Personal & Academic Portfolio App
 * Zero-dependency SPA-like enhancements for GitHub Pages:
 *   - Client-side EN/PT i18n (persisted via ?lang= and localStorage)
 *   - Light/Dark theme switcher
 *   - Dynamic rendering from js/data.js (no duplicate HTML files)
 *   - Accessible <dialog> case-study modal with #project=<id> deep-linking
 *   - 1-click Copy BibTeX & Copy Email
 *   - Safe mailto fallback (or optional Formspree endpoint)
 */
(function () {
    'use strict';

    const STATE = {
        lang: detectInitialLanguage(),
        filter: 'all',
        activeProjectId: null,
        lastTrigger: null
    };

    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

    function detectInitialLanguage() {
        const params = new URLSearchParams(window.location.search);
        const queryLang = params.get('lang');
        if (queryLang && window.I18N[queryLang]) return queryLang;

        try {
            const saved = localStorage.getItem('rb_lang');
            if (saved && window.I18N[saved]) return saved;
        } catch {
            // Ignore storage errors in restricted browsing modes
        }

        const browserLang = (navigator.language || 'en').toLowerCase();
        return browserLang.startsWith('pt') ? 'pt' : 'en';
    }

    function t(path) {
        const dict = window.I18N[STATE.lang] || window.I18N.en;
        return path.split('.').reduce((obj, key) => (obj && obj[key] !== undefined ? obj[key] : undefined), dict) ?? path;
    }

    function loc(value) {
        if (value == null) return '';
        if (typeof value === 'string') return value;
        return value[STATE.lang] ?? value.en ?? '';
    }

    function el(tag, attrs = {}, children = []) {
        const node = document.createElement(tag);
        for (const [k, v] of Object.entries(attrs)) {
            if (v === undefined || v === null || v === false) continue;
            if (k === 'className') node.className = v;
            else if (k === 'textContent') node.textContent = v;
            else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
            else node.setAttribute(k, v === true ? '' : String(v));
        }
        const list = Array.isArray(children) ? children : [children];
        for (const child of list) {
            if (child == null) continue;
            node.append(typeof child === 'string' ? document.createTextNode(child) : child);
        }
        return node;
    }

    /* ---------- THEME ---------- */
    function initTheme() {
        let initial = 'light';
        try {
            const saved = localStorage.getItem('rb_theme');
            if (saved === 'dark' || saved === 'light') {
                initial = saved;
            } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                initial = 'dark';
            }
        } catch {
            initial = 'light';
        }
        document.documentElement.setAttribute('data-theme', initial);

        $('#theme-toggle')?.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
            const next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            try { localStorage.setItem('rb_theme', next); } catch {}
        });
    }

    /* ---------- I18N STATIC TEXT ---------- */
    function applyStaticTranslations() {
        document.documentElement.lang = STATE.lang === 'pt' ? 'pt-PT' : 'en';
        document.title = t('meta.title');
        const metaDesc = $('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute('content', t('meta.description'));

        $$('[data-i18n]').forEach(node => {
            node.textContent = t(node.dataset.i18n);
        });

        $$('[data-i18n-aria]').forEach(node => {
            node.setAttribute('aria-label', t(node.dataset.i18nAria));
        });

        $$('.lang-btn').forEach(btn => {
            const active = btn.dataset.lang === STATE.lang;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-pressed', String(active));
        });

        const hint = $('#form-hint');
        if (hint) {
            hint.textContent = window.SITE_DATA.config.contactEndpoint
                ? t('contact.formHintEndpoint')
                : t('contact.formHint');
        }
    }

    function setLanguage(lang) {
        if (!window.I18N[lang]) return;
        STATE.lang = lang;
        try { localStorage.setItem('rb_lang', lang); } catch {}

        const url = new URL(window.location.href);
        url.searchParams.set('lang', lang);
        window.history.replaceState({}, '', url.toString());

        applyStaticTranslations();
        renderAll();

        if (STATE.activeProjectId) {
            const modal = $('#project-modal');
            if (modal?.open) populateModal(STATE.activeProjectId);
        }
    }

    /* ---------- RENDER SECTIONS ---------- */
    function renderResearch() {
        const researchGrid = $('#research-grid');
        if (researchGrid) {
            researchGrid.innerHTML = '';
            window.SITE_DATA.researchTopics.forEach(item => {
                researchGrid.append(
                    el('article', { className: 'research-card' }, [
                        el('h3', { textContent: loc(item.title) }),
                        el('p', { textContent: loc(item.body) })
                    ])
                );
            });
        }

        const fwGrid = $('#fieldwork-grid');
        if (fwGrid) {
            fwGrid.innerHTML = '';
            window.SITE_DATA.fieldwork.forEach(item => {
                fwGrid.append(
                    el('div', { className: 'fieldwork-item' }, [
                        el('strong', { textContent: loc(item.title) }),
                        el('span', { textContent: loc(item.detail) })
                    ])
                );
            });
        }
    }

    function renderProjectFilters() {
        const bar = $('#project-filters');
        if (!bar) return;
        bar.innerHTML = '';

        const keys = ['all', 'research', 'ar', 'mobile', 'web'];
        keys.forEach(key => {
            const active = STATE.filter === key;
            bar.append(
                el('button', {
                    type: 'button',
                    className: `filter-btn${active ? ' active' : ''}`,
                    'aria-pressed': String(active),
                    textContent: t(`projects.filters.${key}`),
                    onclick: () => {
                        STATE.filter = key;
                        renderProjectFilters();
                        renderProjects();
                    }
                })
            );
        });
    }

    function createCoverNode(project, isModal = false) {
        if (isModal) {
            const wrapper = el('div', { className: `modal-visual ${project.coverClass}` });
            if (project.image) {
                const img = el('img', { src: project.image, alt: loc(project.title), loading: 'lazy' });
                img.addEventListener('error', () => img.remove());
                wrapper.append(img);
            }
            wrapper.append(el('span', { textContent: project.mark || loc(project.title) }));
            return wrapper;
        }

        const cover = el('div', { className: `project-cover ${project.coverClass}` });
        if (project.image) {
            const img = el('img', { src: project.image, alt: loc(project.title), loading: 'lazy' });
            img.addEventListener('error', () => img.remove());
            cover.append(img);
        }
        cover.append(
            el('div', { className: 'project-cover-meta' }, [
                el('span', { className: 'cover-badge', textContent: loc(project.badge) }),
                el('span', { textContent: project.year })
            ]),
            el('div', { className: 'project-cover-mark', textContent: project.mark })
        );
        return cover;
    }

    function getFilteredProjects() {
        return window.SITE_DATA.projects.filter(p => STATE.filter === 'all' || p.category === STATE.filter);
    }

    function renderProjects() {
        const grid = $('#projects-grid');
        if (!grid) return;
        grid.innerHTML = '';

        getFilteredProjects().forEach(project => {
            const actions = [
                el('button', {
                    type: 'button',
                    className: 'btn btn-primary btn-sm',
                    textContent: t('projects.viewDetails'),
                    onclick: (e) => openProjectModal(project.id, e.currentTarget)
                })
            ];

            if (project.links?.website) {
                actions.push(
                    el('a', {
                        href: project.links.website,
                        target: '_blank',
                        rel: 'noopener noreferrer',
                        className: 'btn btn-outline btn-sm',
                        textContent: t('projects.visitSite')
                    })
                );
            } else if (project.links?.github) {
                actions.push(
                    el('a', {
                        href: project.links.github,
                        target: '_blank',
                        rel: 'noopener noreferrer',
                        className: 'btn btn-outline btn-sm',
                        textContent: t('projects.sourceCode')
                    })
                );
            }

            grid.append(
                el('article', { className: 'project-card' }, [
                    createCoverNode(project, false),
                    el('div', { className: 'project-body' }, [
                        el('h3', { textContent: loc(project.title) }),
                        el('p', { textContent: loc(project.shortDesc) }),
                        el('div', { className: 'tag-row' }, project.tags.map(tag => el('span', { className: 'tag', textContent: tag }))),
                        el('div', { className: 'project-actions' }, actions)
                    ])
                ])
            );
        });
    }

    function renderPublications() {
        const list = $('#publications-list');
        if (!list) return;
        list.innerHTML = '';

        window.SITE_DATA.publications.forEach(pub => {
            const actions = [];
            if (pub.doi) {
                actions.push(
                    el('a', {
                        href: pub.doi,
                        target: '_blank',
                        rel: 'noopener noreferrer',
                        className: 'btn btn-outline btn-sm',
                        textContent: t('publications.openLink')
                    })
                );
            }
            if (pub.bibtex) {
                const bibBtn = el('button', {
                    type: 'button',
                    className: 'btn btn-ghost btn-sm copy-bibtex-btn',
                    textContent: t('publications.copyBibtex'),
                    onclick: async () => {
                        const ok = await copyText(pub.bibtex);
                        if (ok) {
                            bibBtn.textContent = t('publications.copiedBibtex');
                            setTimeout(() => { bibBtn.textContent = t('publications.copyBibtex'); }, 1800);
                        }
                    }
                });
                actions.push(bibBtn);
            }
            if (pub.identifier && !pub.doi) {
                actions.push(el('span', { className: 'tag', textContent: pub.identifier }));
            }

            list.append(
                el('li', { className: 'pub-item' }, [
                    el('div', { className: 'pub-header' }, [
                        el('span', { className: 'pub-type', textContent: loc(pub.type) }),
                        el('span', { className: 'pub-year', textContent: pub.year })
                    ]),
                    el('h3', { textContent: pub.title }),
                    el('p', { className: 'pub-citation', textContent: pub.citation }),
                    actions.length ? el('div', { className: 'pub-actions' }, actions) : null
                ])
            );
        });
    }

    function renderCV() {
        const edu = $('#education-timeline');
        if (edu) {
            edu.innerHTML = '';
            window.SITE_DATA.education.forEach(item => {
                edu.append(
                    el('li', { className: 'timeline-item' }, [
                        el('span', { className: 'timeline-period', textContent: item.period }),
                        el('h4', { textContent: loc(item.degree) }),
                        el('div', { className: 'timeline-org', textContent: item.institution }),
                        loc(item.note) ? el('p', { textContent: loc(item.note) }) : null
                    ])
                );
            });
        }

        const exp = $('#experience-timeline');
        if (exp) {
            exp.innerHTML = '';
            window.SITE_DATA.experience.forEach(item => {
                exp.append(
                    el('li', { className: 'timeline-item' }, [
                        el('span', { className: 'timeline-period', textContent: item.period }),
                        el('h4', { textContent: loc(item.role) }),
                        el('div', { className: 'timeline-org', textContent: item.org }),
                        loc(item.note) ? el('p', { textContent: loc(item.note) }) : null
                    ])
                );
            });
        }

        const awards = $('#awards-list');
        if (awards) {
            awards.innerHTML = '';
            window.SITE_DATA.awards.forEach(a => awards.append(el('li', { textContent: loc(a) })));
        }

        const certs = $('#certifications-list');
        if (certs) {
            certs.innerHTML = '';
            window.SITE_DATA.certifications.forEach(c => certs.append(el('li', { textContent: c })));
        }

        const skills = $('#skills-groups');
        if (skills) {
            skills.innerHTML = '';
            window.SITE_DATA.skills.forEach(group => {
                skills.append(
                    el('div', { className: 'skill-group' }, [
                        el('strong', { textContent: loc(group.label) }),
                        el('div', { className: 'tag-row' }, group.items.map(s => el('span', { className: 'tag', textContent: s })))
                    ])
                );
            });
        }
    }

    function renderAll() {
        renderResearch();
        renderProjectFilters();
        renderProjects();
        renderPublications();
        renderCV();
    }

    /* ---------- PROJECT MODAL & DEEP-LINKING ---------- */
    function populateModal(projectId) {
        const project = window.SITE_DATA.projects.find(p => p.id === projectId);
        if (!project) return false;

        STATE.activeProjectId = projectId;
        $('#modal-meta').textContent = `${loc(project.badge)} · ${project.year} · ${loc(project.roles)}`;
        $('#modal-title').textContent = loc(project.title);
        $('#modal-summary').textContent = loc(project.shortDesc);

        const visual = $('#modal-visual');
        visual.className = `modal-visual ${project.coverClass}`;
        visual.innerHTML = '';
        if (project.image) {
            const img = el('img', { src: project.image, alt: loc(project.title) });
            img.addEventListener('error', () => img.remove());
            visual.append(img);
        }
        visual.append(el('span', { textContent: project.mark || loc(project.title) }));

        const details = $('#modal-details');
        details.innerHTML = '';
        const order = [
            ['context', 'modal.context'],
            ['methodology', 'modal.methodology'],
            ['technology', 'modal.technology'],
            ['outcome', 'modal.outcome']
        ];
        order.forEach(([key, labelKey]) => {
            const text = loc(project.details?.[key]);
            if (!text) return;
            details.append(
                el('div', { className: 'modal-detail-block' }, [
                    el('h3', { textContent: t(labelKey) }),
                    el('p', { textContent: text })
                ])
            );
        });

        const tags = $('#modal-tags');
        tags.innerHTML = '';
        project.tags.forEach(tag => tags.append(el('span', { className: 'tag', textContent: tag })));

        const links = $('#modal-links');
        links.innerHTML = '';
        if (project.links?.website) {
            links.append(
                el('a', {
                    href: project.links.website,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'btn btn-primary btn-sm',
                    textContent: t('projects.visitSite')
                })
            );
        }
        if (project.links?.github) {
            links.append(
                el('a', {
                    href: project.links.github,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'btn btn-outline btn-sm',
                    textContent: t('projects.sourceCode')
                })
            );
        }

        return true;
    }

    function openProjectModal(projectId, trigger = null) {
        const modal = $('#project-modal');
        if (!modal || typeof modal.showModal !== 'function') return;
        if (!populateModal(projectId)) return;

        STATE.lastTrigger = trigger;
        if (window.location.hash !== `#project=${projectId}`) {
            window.history.replaceState({}, '', `${window.location.pathname}${window.location.search}#project=${projectId}`);
        }
        if (!modal.open) modal.showModal();
        $('#modal-close')?.focus();
    }

    function stepModal(delta) {
        const list = window.SITE_DATA.projects;
        const idx = list.findIndex(p => p.id === STATE.activeProjectId);
        if (idx === -1) return;
        const next = list[(idx + delta + list.length) % list.length];
        populateModal(next.id);
        window.history.replaceState({}, '', `${window.location.pathname}${window.location.search}#project=${next.id}`);
    }

    function initModal() {
        const modal = $('#project-modal');
        if (!modal) return;

        $('#modal-close')?.addEventListener('click', () => modal.close());
        $('#modal-prev')?.addEventListener('click', () => stepModal(-1));
        $('#modal-next')?.addEventListener('click', () => stepModal(1));
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.close();
        });
        modal.addEventListener('close', () => {
            STATE.activeProjectId = null;
            if (window.location.hash.startsWith('#project=')) {
                window.history.replaceState({}, '', `${window.location.pathname}${window.location.search}`);
            }
            STATE.lastTrigger?.focus?.();
        });

        // Open deep-linked project directly if URL contains #project=<id>
        const checkHash = () => {
            if (window.location.hash.startsWith('#project=')) {
                const id = window.location.hash.slice('#project='.length);
                openProjectModal(id);
            }
        };
        window.addEventListener('hashchange', checkHash);
        checkHash();
    }

    /* ---------- HELPERS ---------- */
    async function copyText(text) {
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(text);
                return true;
            }
        } catch {
            // Fallback below
        }
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.append(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
    }

    function initNavAndUtilities() {
        const yearEl = $('#current-year');
        if (yearEl) yearEl.textContent = String(new Date().getFullYear());

        const email = window.SITE_DATA.config.email;
        const emailLink = $('#contact-email-link');
        if (emailLink) {
            emailLink.href = `mailto:${email}`;
            emailLink.textContent = email;
        }

        const burger = $('#burger-btn');
        const menu = $('#nav-menu');
        const closeMenu = () => {
            menu?.classList.remove('show');
            burger?.setAttribute('aria-expanded', 'false');
        };
        burger?.addEventListener('click', () => {
            const open = menu.classList.toggle('show');
            burger.setAttribute('aria-expanded', String(open));
        });
        $$('#nav-menu a').forEach(a => a.addEventListener('click', closeMenu));
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && menu?.classList.contains('show')) {
                closeMenu();
                burger?.focus();
            }
        });

        $$('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
        });

        $('#print-cv-btn')?.addEventListener('click', () => window.print());
        $('#print-cv-btn-2')?.addEventListener('click', () => window.print());

        const copyBtn = $('#copy-email-btn');
        const copyStatus = $('#copy-status');
        copyBtn?.addEventListener('click', async () => {
            const ok = await copyText(email);
            if (ok) {
                copyBtn.textContent = '✓';
                if (copyStatus) copyStatus.textContent = t('contact.copiedMsg');
                setTimeout(() => { copyBtn.textContent = t('contact.copyBtn'); }, 1800);
            }
        });

        const backTop = $('#back-to-top');
        const sections = $$('main section[id]');
        const navItems = $$('#nav-menu a');
        const onScroll = () => {
            if (backTop) backTop.style.display = window.scrollY > 300 ? 'grid' : 'none';
            let activeId = '';
            sections.forEach(sec => {
                const r = sec.getBoundingClientRect();
                if (r.top <= 140 && r.bottom >= 140) activeId = sec.id;
            });
            if (activeId) {
                navItems.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`));
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    function initContactForm() {
        const form = $('#contact-form');
        const feedback = $('#form-feedback');
        if (!form || !feedback) return;

        const show = (msg, kind) => {
            feedback.textContent = msg;
            feedback.className = `form-feedback ${kind}`;
        };

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const fd = new FormData(form);
            const name = String(fd.get('name') ?? '').trim();
            const email = String(fd.get('email') ?? '').trim();
            const topic = String(fd.get('topic') ?? '').trim();
            const message = String(fd.get('message') ?? '').trim();

            if (!name || !email || !message) {
                show(t('contact.formErrorMissing'), 'err');
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                show(t('contact.formErrorEmail'), 'err');
                return;
            }

            const endpoint = window.SITE_DATA.config.contactEndpoint;
            if (!endpoint) {
                const subject = encodeURIComponent(`[Website · ${topic}] ${name}`);
                const body = encodeURIComponent(`From: ${name} (${email})\nTopic: ${topic}\n\n${message}`);
                window.location.href = `mailto:${window.SITE_DATA.config.email}?subject=${subject}&body=${body}`;
                show(t('contact.formSuccessMailto'), 'ok');
                form.reset();
                return;
            }

            try {
                const res = await fetch(endpoint, {
                    method: 'POST',
                    headers: { Accept: 'application/json' },
                    body: fd
                });
                if (res.ok) {
                    show(t('contact.formSuccessSent'), 'ok');
                    form.reset();
                } else {
                    show(t('contact.formErrorSent'), 'err');
                }
            } catch {
                show(t('contact.formErrorSent'), 'err');
            }
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        initTheme();
        applyStaticTranslations();
        renderAll();
        initNavAndUtilities();
        initModal();
        initContactForm();
    });
})();
