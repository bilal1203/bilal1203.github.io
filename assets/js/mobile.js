// ========================================
// PHONE DESIGN HELPERS (styles in assets/css/mobile.css)
// Adds "Read more" / "Show details" toggles, carousel dots and counter,
// the in-card date for Experience, hero role chips, the menu's resume/CV
// and social links, skill-row edge fades and the certificate "Show all". On desktop these extras are hidden by CSS
// and the collapsed classes have no effect, so desktop looks the same.
// ========================================
(function () {
    function makeToggle(target, moreLabel, lessLabel, controlsId) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'm-toggle';
        btn.textContent = moreLabel;
        btn.setAttribute('aria-expanded', 'false');
        if (controlsId) btn.setAttribute('aria-controls', controlsId);
        target.classList.add('m-collapsed');
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            var open = target.classList.toggle('m-collapsed') === false;
            btn.setAttribute('aria-expanded', open ? 'true' : 'false');
            btn.textContent = open ? lessLabel : moreLabel;
            if (window.AOS && AOS.refresh) AOS.refresh();
        });
        return btn;
    }

    // About: first paragraph, then "Read more"
    var about = document.querySelector('.about-info');
    if (about) {
        var paras = about.querySelectorAll(':scope > p');
        if (paras.length > 1) {
            var btn = makeToggle(about, 'Read more', 'Show less');
            paras[paras.length - 1].insertAdjacentElement('afterend', btn);
        }
    }

    // Experience: date inside the card; all details shown
    document.querySelectorAll('.experience-timeline-div .container').forEach(function (item) {
        var content = item.querySelector('.content');
        if (!content) return;
        var duration = item.querySelector('.duration');
        if (duration && !content.querySelector('.m-duration')) {
            var d = document.createElement('span');
            d.className = 'm-duration';
            d.setAttribute('aria-hidden', 'true');
            d.textContent = duration.textContent.trim();
            var badge = content.querySelector('.relevance-badge');
            (badge || content.firstChild) && content.insertBefore(d, badge ? badge.nextSibling : content.firstChild);
        }
    });

    // Education degrees: achievements and coursework behind a toggle
    document.querySelectorAll('.mobile-education-degree-box').forEach(function (box) {
        var body = box.querySelector('.mobile-degree-content-body');
        if (!body) return;
        var btn = makeToggle(box, 'Achievements & coursework', 'Hide');
        btn.style.marginTop = '4px';
        body.insertBefore(btn, body.firstChild);
    });

    // Carousels (featured projects, and posts once there are 2 or more): dots + counter.
    // Posts only become a carousel when .m-carousel is added here; one post stays a plain card.
    [['.fp-list', '.fp-card'], ['.posts-grid', '.post-card']].forEach(function (pair) {
      document.querySelectorAll(pair[0]).forEach(function (list) {
        var cards = list.querySelectorAll(':scope > ' + pair[1]);
        if (cards.length < 2) return;
        list.classList.add('m-carousel');
        var dots = document.createElement('div');
        dots.className = 'm-dots';
        dots.setAttribute('aria-hidden', 'true');
        cards.forEach(function (card, i) {
            var b = document.createElement('button');
            b.type = 'button';
            b.tabIndex = -1;
            if (i === 0) b.setAttribute('aria-current', 'true');
            b.addEventListener('click', function () {
                list.scrollTo({ left: card.offsetLeft - list.offsetLeft - 20, behavior: 'smooth' });
            });
            dots.appendChild(b);
        });
        var hint = document.createElement('p');
        hint.className = 'm-swipe-hint';
        hint.setAttribute('aria-hidden', 'true');
        hint.textContent = '1 / ' + cards.length + ' · swipe';
        list.insertAdjacentElement('afterend', dots);
        dots.insertAdjacentElement('afterend', hint);

        var ticking = false;
        list.addEventListener('scroll', function () {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(function () {
                ticking = false;
                var best = 0, bestDist = Infinity;
                cards.forEach(function (card, i) {
                    var dist = Math.abs(card.getBoundingClientRect().left - list.getBoundingClientRect().left - 20);
                    if (dist < bestDist) { bestDist = dist; best = i; }
                });
                dots.querySelectorAll('button').forEach(function (b, i) {
                    if (i === best) b.setAttribute('aria-current', 'true');
                    else b.removeAttribute('aria-current');
                });
                hint.textContent = (best + 1) + ' / ' + cards.length + (best === 0 ? ' · swipe' : '');
            });
        }, { passive: true });
      });
    });

    // Nav bar: the menu button's right edge sits as far in from the bar's right edge
    // as the avatar's visible left edge sits in from the bar's left edge
    // (the avatar image has transparent padding: 25 of 240 px on the left)
    var navBar = document.querySelector('.navbar');
    var navImg = document.querySelector('#nav-avatar') || document.querySelector('.navbar img');
    if (navBar && navImg) {
        var alignNav = function () {
            if (!window.matchMedia('(max-width: 768px)').matches) return;
            var nb = navBar.getBoundingClientRect(), im = navImg.getBoundingClientRect();
            if (!nb.width || !im.width) return;
            var inset = Math.round(im.left + im.width * 25 / 240 - nb.left);
            if (inset > 4 && inset < 60) document.documentElement.style.setProperty('--m-nav-inset', inset + 'px');
        };
        alignNav();
        if (!navImg.complete) navImg.addEventListener('load', alignNav);
        window.addEventListener('resize', alignNav);
    }

    // Hero: "AI Engineer" as a title line, the specialities as chips
    // (the letter-by-letter lines stay for desktop and are hidden on phones by CSS)
    var workLines = document.querySelectorAll('.landing-page-container .work-line');
    if (workLines.length && !document.querySelector('.m-roles')) {
        var roles = document.createElement('div');
        roles.className = 'm-roles';
        roles.setAttribute('aria-hidden', 'true');
        roles.innerHTML = '<p class="m-role-title">AI Engineer</p>' +
            '<ul><li>Computer Vision</li><li>Generative AI</li><li>Full-Stack</li></ul>';
        workLines[workLines.length - 1].insertAdjacentElement('afterend', roles);
    }

    // Hero: availability pill above the greeting (phones only, see mobile.css)
    var banner = document.getElementById('otw-banner');
    var hello = document.getElementById('hello-friend');
    if (banner && hello && !document.querySelector('.m-status') && !banner.classList.contains('hidden')) {
        var status = document.createElement('a');
        status.className = 'm-status';
        status.href = banner.getAttribute('href');
        status.innerHTML = '<span class="m-status-dot" aria-hidden="true"></span>Open to remote roles';
        hello.insertAdjacentElement('beforebegin', status);
    }

    // Phone menu: resume/CV buttons and social links at the bottom of the sheet
    var menu = document.getElementById('mobiletogglemenu');
    var heroDocs = document.querySelector('.cta-group .doc-btns');
    var socials = document.querySelector('footer .logos');
    if (menu && (heroDocs || socials) && !menu.querySelector('.m-menu-extra')) {
        var extra = document.createElement('div');
        extra.className = 'm-menu-extra';
        if (heroDocs) extra.appendChild(heroDocs.cloneNode(true));
        if (socials) {
            var s = socials.cloneNode(true);
            s.querySelectorAll('[id]').forEach(function (el) { el.removeAttribute('id'); });
            extra.appendChild(s);
        }
        menu.appendChild(extra);
    }

    // Certificates: first four, then "Show all"
    var certs = document.querySelector('.education-certificates-div');
    if (certs) {
        var n = certs.querySelectorAll(':scope > .education-certificate-box-hover-effect').length;
        if (n > 5) {
            if (!certs.id) certs.id = 'm-cert-list';
            var cbtn = makeToggle(certs, 'Show all ' + n + ' certificates', 'Show fewer', certs.id);
            cbtn.classList.add('m-toggle-block');
            certs.insertAdjacentElement('afterend', cbtn);
        }
    }
    // Back-to-top button (phones; hidden on desktop by CSS). The ring fills with
    // page progress; it appears once the hero has scrolled away.
    if (!document.querySelector('.m-top')) {
        var topBtn = document.createElement('button');
        topBtn.type = 'button';
        topBtn.className = 'm-top';
        topBtn.setAttribute('aria-label', 'Back to top');
        topBtn.innerHTML =
            '<svg class="m-top-ring" viewBox="0 0 48 48" aria-hidden="true">' +
            '<circle class="m-top-track" cx="24" cy="24" r="22"/>' +
            '<circle class="m-top-progress" cx="24" cy="24" r="22"/></svg>' +
            '<svg class="m-top-arrow" viewBox="0 0 24 24" aria-hidden="true">' +
            '<path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>';
        document.body.appendChild(topBtn);
        var ring = topBtn.querySelector('.m-top-progress');
        var CIRC = 2 * Math.PI * 22;
        ring.style.strokeDasharray = CIRC.toFixed(2);
        topBtn.addEventListener('click', function () {
            var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
        });
        var topQueued = false;
        var updateTop = function () {
            topQueued = false;
            var max = document.documentElement.scrollHeight - window.innerHeight;
            var p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
            ring.style.strokeDashoffset = (CIRC * (1 - p)).toFixed(2);
            topBtn.classList.toggle('m-top-show', window.scrollY > window.innerHeight * 0.8);
            // ride above the footer's copyright band instead of covering its text
            var band = footBand ? footBand.getBoundingClientRect() : null;
            var lift = band && band.height ? Math.max(0, window.innerHeight - band.top) : 0;
            topBtn.style.bottom = lift ? Math.round(lift + 12) + 'px' : '';
        };
        var footBand = document.querySelector('.footer-bottom');
        window.addEventListener('scroll', function () {
            if (!topQueued) { topQueued = true; requestAnimationFrame(updateTop); }
        }, { passive: true });
        window.addEventListener('resize', updateTop);
        updateTop();
    }

    // ------------------------------------------------------------------
    // Phones only: scroll effects. AOS is switched off here and replaced
    // by lighter reveals, so nothing waits on AOS offsets on small screens.
    // ------------------------------------------------------------------
    var phone = window.matchMedia('(max-width: 768px)').matches;
    if (!phone || !('IntersectionObserver' in window)) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // About photo: the split purple outline opens while the photo is mid-screen
    // and closes again as it leaves, the scroll version of the desktop hover
    var dp = document.querySelector('.info-dp-section .dp');
    if (dp) {
        new IntersectionObserver(function (entries) {
            entries.forEach(function (e) { dp.classList.toggle('m-active', e.isIntersecting); });
        }, { rootMargin: '-28% 0px -28% 0px' }).observe(dp);
    }

    if (reduce) return;

    document.querySelectorAll('[data-aos]').forEach(function (el) { el.removeAttribute('data-aos'); });

    var groups = [
        ['.section-heading', 'm-rv-left', false],
        ['.tech-stack-heading, .tech-stack-subheading, .education-section-heading, .education-section-subheading', 'm-rv-left', false],
        ['.about-info > p, #info-para', 'm-rv', false],
        ['.cap-chips li', 'm-rv-pop', true],
        ['.tech-stack-box-compact', 'm-rv-pop', true],
        ['.fp-list', 'm-rv-zoom', false],
        ['.project-category-hover-effect', 'm-rv', true],
        ['.mobile-education-degree-box-hover-effect', 'm-rv', false],
        ['.education-certificate-box-hover-effect', 'm-rv-right', true],
        ['.post-card, .featured-project-card', 'm-rv', false]
    ];
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (!e.isIntersecting) return;
            e.target.classList.add('m-in');
            io.unobserve(e.target);
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    groups.forEach(function (g) {
        document.querySelectorAll(g[0]).forEach(function (el) {
            if (el.closest('.landing-page-container') && el.id !== 'info-para') return;
            el.classList.add('m-reveal', g[1]);
            if (g[2]) {
                var i = Array.prototype.indexOf.call(el.parentElement.children, el);
                el.style.transitionDelay = Math.min(i * 45, 360) + 'ms';
            }
            io.observe(el);
        });
    });

    // Experience: the dot stays on the line and pops in, then the card unfolds out of it
    // (the timeline line itself is drawn by assets/js/script.js on every screen size)
    document.querySelectorAll('.experience-timeline-div .container').forEach(function (el) {
        el.classList.add('m-tl-item');
        io.observe(el);
    });
})();
