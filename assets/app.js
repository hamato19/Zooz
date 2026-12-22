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

function executeSlotScripts(container) {
    if (!container) return;
    container.querySelectorAll('script').forEach((oldScript) => {
        const newScript = document.createElement('script');
        Array.from(oldScript.attributes).forEach((attr) => {
            newScript.setAttribute(attr.name, attr.value);
        });
        newScript.textContent = oldScript.textContent;
        oldScript.parentNode.replaceChild(newScript, oldScript);
    });
}

function getPlatformShareData() {
    const url = (window.location.origin && window.location.origin !== 'null')
        ? `${window.location.origin}/`
        : window.location.href;
    return {
        title: 'إشراقة اللغة',
        text: 'منصة إشراقة اللغة والمبادرات التربوية',
        url
    };
}

function ensureShareModal() {
    let modal = document.getElementById('site-share-modal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'site-share-modal';
    modal.className = 'hidden fixed inset-0 z-[9999] bg-black/50 backdrop-blur-xs flex items-center justify-center p-4';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
        <div class="bg-white rounded-3xl border border-cream-200 shadow-2xl w-full max-w-sm p-5 space-y-4 text-right" dir="rtl">
            <div class="flex items-center justify-between border-b border-cream-200 pb-3">
                <h2 class="font-serif text-lg font-bold text-burgundy-800">مشاركة منصة إشراقة اللغة</h2>
                <button type="button" id="site-share-close" aria-label="إغلاق" class="w-8 h-8 rounded-lg bg-cream-100 text-burgundy-800 font-bold hover:bg-cream-200 cursor-pointer">✕</button>
            </div>
            <div class="grid grid-cols-2 gap-2.5 text-xs font-bold">
                <a id="share-wa-link" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition">واتساب</a>
                <a id="share-tg-link" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white transition">تيليجرام</a>
                <a id="share-x-link" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white transition">منصة X</a>
                <button type="button" id="share-native-btn" class="flex items-center justify-center py-3 rounded-xl bg-burgundy-700 hover:bg-burgundy-800 text-cream-50 transition cursor-pointer">مشاركة الجهاز</button>
            </div>
            <div class="flex items-center gap-2">
                <input type="text" id="share-url-input" readonly class="flex-1 px-3 py-2.5 rounded-xl bg-cream-50 border border-cream-300 text-xs text-stone-700 select-all" dir="ltr">
                <button type="button" id="share-copy-btn" class="px-4 py-2.5 rounded-xl bg-cream-200 hover:bg-cream-300 text-burgundy-800 text-xs font-bold shrink-0 cursor-pointer">نسخ</button>
            </div>
            <p id="share-feedback-msg" class="text-xs font-bold text-emerald-700 min-h-[1rem]"></p>
        </div>
    `;
    document.body.appendChild(modal);
    return modal;
}

async function copyShareLink(text) {
    if (navigator.clipboard && window.isSecureContext) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (_) {}
    }
    const input = document.getElementById('share-url-input');
    if (input) {
        input.focus();
        input.select();
        try {
            return document.execCommand('copy');
        } catch (_) {}
    }
    return false;
}

function openShareModal() {
    const data = getPlatformShareData();
    const encodedUrl = encodeURIComponent(data.url);
    const encodedText = encodeURIComponent(`${data.title} — ${data.text}`);
    const modal = ensureShareModal();

    const input = modal.querySelector('#share-url-input');
    const wa = modal.querySelector('#share-wa-link');
    const tg = modal.querySelector('#share-tg-link');
    const x = modal.querySelector('#share-x-link');
    const nativeBtn = modal.querySelector('#share-native-btn');
    const feedback = modal.querySelector('#share-feedback-msg');

    if (input) input.value = data.url;
    if (wa) wa.href = `https://wa.me/?text=${encodedText}%20${encodedUrl}`;
    if (tg) tg.href = `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`;
    if (x) x.href = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`;
    if (feedback) feedback.textContent = '';
    if (nativeBtn) nativeBtn.classList.toggle('hidden', typeof navigator.share !== 'function');

    modal.classList.remove('hidden');
}

function closeShareModal() {
    const modal = document.getElementById('site-share-modal');
    if (modal) modal.classList.add('hidden');
}

async function sharePlatformSite() {
    const data = getPlatformShareData();
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');

    if (isMobile && typeof navigator.share === 'function') {
        try {
            await navigator.share(data);
            return;
        } catch (err) {
            if (err && err.name === 'AbortError') return;
        }
    }

    openShareModal();
}

function bindHeaderShareEvents() {
    window.sharePlatformSite = sharePlatformSite;
    window.openSocialShareModal = openShareModal;

    if (window.__layoutShareBound === '1') return;
    window.__layoutShareBound = '1';

    document.addEventListener('click', async (e) => {
        const trigger = e.target.closest('#header-share-site-btn, #header-share-link-btn, [data-share-trigger]');
        if (trigger) {
            e.preventDefault();
            e.stopPropagation();

            const dropdown = document.getElementById('app-menu-dropdown');
            const toggle = document.getElementById('app-menu-toggle');
            if (dropdown) dropdown.classList.add('hidden');
            if (toggle) toggle.setAttribute('aria-expanded', 'false');

            await sharePlatformSite();
            return;
        }

        const modal = document.getElementById('site-share-modal');
        if (!modal || modal.classList.contains('hidden')) return;

        if (e.target.closest('#site-share-close') || e.target === modal) {
            closeShareModal();
            return;
        }

        if (e.target.closest('#share-copy-btn')) {
            const url = modal.querySelector('#share-url-input')?.value || getPlatformShareData().url;
            const ok = await copyShareLink(url);
            const msg = ok ? 'تم نسخ رابط الموقع بنجاح.' : 'انسخ الرابط من الحقل أعلاه.';
            const feedback = modal.querySelector('#share-feedback-msg');
            if (feedback) feedback.textContent = msg;
            if (typeof window.showToast === 'function') window.showToast(msg);
            return;
        }

        if (e.target.closest('#share-native-btn')) {
            const data = getPlatformShareData();
            if (typeof navigator.share === 'function') {
                try {
                    await navigator.share(data);
                    closeShareModal();
                } catch (err) {
                    if (!err || err.name !== 'AbortError') {
                        const ok = await copyShareLink(data.url);
                        const feedback = modal.querySelector('#share-feedback-msg');
                        if (feedback) feedback.textContent = ok ? 'تم نسخ رابط الموقع بنجاح.' : 'انسخ الرابط من الحقل أعلاه.';
                    }
                }
            }
        }
    }, true);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeShareModal();
    });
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
            executeSlotScripts(headerSlot);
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
            executeSlotScripts(footerSlot);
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
    bindHeaderShareEvents();
    highlightActiveNavLink();

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
    }

    return { headerLoaded, footerLoaded };
}

window.loadPlatformLayout = loadPlatformLayout;
