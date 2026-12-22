const LAYOUT_PARTIALS = {
    header: 'partials/header.html',
    footer: 'partials/footer.html'
};

async function fetchPartialHtml(url) {
    const cacheBustUrl = `${url}${url.includes('?') ? '&' : '?'}v=${Date.now()}`;
    const res = await fetch(cacheBustUrl, { cache: 'no-store' });
    if (!res.ok) {
        throw new Error(`HTTP ${res.status} while loading ${url}`);
    }
    return res.text();
}

function bindHeaderMenuEvents() {
    const toggle = document.getElementById('app-menu-toggle');
    const dropdown = document.getElementById('app-menu-dropdown');
    if (!toggle || !dropdown || toggle.dataset.layoutBound === '1') return;

    toggle.dataset.layoutBound = '1';

    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (typeof toggleAppDropdown === 'function') {
            toggleAppDropdown();
            return;
        }
        const isOpen = !dropdown.classList.contains('hidden');
        dropdown.classList.toggle('hidden', isOpen);
        toggle.setAttribute('aria-expanded', String(!isOpen));
    });

    document.addEventListener('click', (e) => {
        if (!dropdown.classList.contains('hidden') && !dropdown.contains(e.target) && !toggle.contains(e.target)) {
            if (typeof toggleAppDropdown === 'function') {
                toggleAppDropdown(true);
            } else {
                dropdown.classList.add('hidden');
                toggle.setAttribute('aria-expanded', 'false');
            }
        }
    });
}

function highlightActiveNavLink() {
    const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    document.querySelectorAll('#site-nav a[href]').forEach((link) => {
        const href = (link.getAttribute('href') || '').split('?')[0].toLowerCase();
        const isActive = href === currentFile;
        link.classList.toggle('text-burgundy-500', isActive);
        link.classList.toggle('underline', isActive);
        link.classList.toggle('decoration-gold-400', isActive);
        link.classList.toggle('decoration-2', isActive);
        link.classList.toggle('underline-offset-8', isActive);
    });
}

function ensureFallbackSlots(slotId, fallbackId, tagName, classes) {
    const slot = document.getElementById(slotId);
    if (!slot) return null;
    let fallback = document.getElementById(fallbackId);
    if (!fallback) {
        fallback = document.createElement(tagName);
        fallback.id = fallbackId;
        if (classes) fallback.className = classes;
        slot.appendChild(fallback);
    }
    return fallback;
}

async function loadPlatformLayout(options = {}) {
    const activePage = options.activePage || null;
    const headerSlot = document.getElementById('header-slot');
    const footerSlot = document.getElementById('footer-slot');

    let headerLoaded = false;
    let footerLoaded = false;

    if (headerSlot) {
        try {
            const html = await fetchPartialHtml(LAYOUT_PARTIALS.header);
            headerSlot.innerHTML = html;
            headerSlot.dataset.loaded = 'true';
            headerLoaded = true;
        } catch (err) {
            headerSlot.dataset.loaded = 'false';
            ensureFallbackSlots(
                'header-slot',
                'site-nav',
                'nav',
                'sticky top-0 z-40 bg-cream-50/95 backdrop-blur-md border-b border-cream-200'
            );
            console.warn('[layout-loader]', err);
        }
    }

    if (footerSlot) {
        try {
            const html = await fetchPartialHtml(LAYOUT_PARTIALS.footer);
            footerSlot.innerHTML = html;
            footerSlot.dataset.loaded = 'true';
            footerLoaded = true;
        } catch (err) {
            footerSlot.dataset.loaded = 'false';
            ensureFallbackSlots(
                'footer-slot',
                'site-footer',
                'footer',
                'bg-burgundy-800 text-cream-100 py-10 px-4 text-center'
            );
            console.warn('[layout-loader]', err);
        }
    }

    if ((!headerLoaded || !footerLoaded) && typeof renderSharedShell === 'function') {
        renderSharedShell(activePage);
    }

    const yearEl = document.getElementById('services-footer-year') || document.getElementById('footer-year');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    if (typeof setDynamicDates === 'function') {
        setDynamicDates();
    }

    if (typeof getCounterValue === 'function' && typeof updateCounterDisplay === 'function') {
        updateCounterDisplay(getCounterValue());
    }

    bindHeaderMenuEvents();
    highlightActiveNavLink();

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
    }

    return { headerLoaded, footerLoaded };
}

window.loadPlatformLayout = loadPlatformLayout;
