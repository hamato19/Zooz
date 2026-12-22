async function injectPartial(targetId, url) {
    const host = document.getElementById(targetId);
    if (!host) return;
    try {
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) return;
        host.innerHTML = await res.text();
        host.querySelectorAll('script').forEach((oldScript) => {
            const newScript = document.createElement('script');
            Array.from(oldScript.attributes).forEach((attr) => {
                newScript.setAttribute(attr.name, attr.value);
            });
            newScript.textContent = oldScript.textContent;
            oldScript.parentNode.replaceChild(newScript, oldScript);
        });
    } catch {
        // تجاهل خطأ التحميل في حال عدم توفر الملف
    }
}

function getPlatformSharePayload() {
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

async function copyShareUrl(text) {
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
    const payload = getPlatformSharePayload();
    const encodedUrl = encodeURIComponent(payload.url);
    const encodedText = encodeURIComponent(`${payload.title} — ${payload.text}`);
    const modal = ensureShareModal();

    const input = modal.querySelector('#share-url-input');
    const wa = modal.querySelector('#share-wa-link');
    const tg = modal.querySelector('#share-tg-link');
    const x = modal.querySelector('#share-x-link');
    const nativeBtn = modal.querySelector('#share-native-btn');
    const feedback = modal.querySelector('#share-feedback-msg');

    if (input) input.value = payload.url;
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
    const payload = getPlatformSharePayload();
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');

    if (isMobile && typeof navigator.share === 'function') {
        try {
            await navigator.share(payload);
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

    if (window.__ishraqaShareDelegated) return;
    window.__ishraqaShareDelegated = true;

    document.addEventListener('click', async (e) => {
        const shareBtn = e.target.closest('#header-share-site-btn, #header-share-link-btn, [data-share-trigger]');
        if (shareBtn) {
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
            const url = modal.querySelector('#share-url-input')?.value || getPlatformSharePayload().url;
            const copied = await copyShareUrl(url);
            const msg = copied ? 'تم نسخ رابط الموقع بنجاح.' : 'انسخ الرابط من الحقل أعلاه.';
            const feedback = modal.querySelector('#share-feedback-msg');
            if (feedback) feedback.textContent = msg;
            if (typeof window.showToast === 'function') window.showToast(msg);
            return;
        }

        if (e.target.closest('#share-native-btn')) {
            const payload = getPlatformSharePayload();
            if (typeof navigator.share === 'function') {
                try {
                    await navigator.share(payload);
                    closeShareModal();
                } catch (err) {
                    if (!err || err.name !== 'AbortError') {
                        const copied = await copyShareUrl(payload.url);
                        const feedback = modal.querySelector('#share-feedback-msg');
                        if (feedback) feedback.textContent = copied ? 'تم نسخ رابط الموقع بنجاح.' : 'انسخ الرابط من الحقل أعلاه.';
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
    if (!toggle || !dropdown || toggle.dataset.bound) return;

    toggle.dataset.bound = '1';
    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = dropdown.classList.toggle('hidden');
        toggle.setAttribute('aria-expanded', String(!isHidden));
    });

    document.addEventListener('click', (e) => {
        if (!dropdown.classList.contains('hidden') && !dropdown.contains(e.target) && !toggle.contains(e.target)) {
            dropdown.classList.add('hidden');
            toggle.setAttribute('aria-expanded', 'false');
        }
    });
}

async function loadPlatformLayout() {
    await Promise.all([
        injectPartial('header-slot', 'partials/header.html'),
        injectPartial('footer-slot', 'partials/footer.html')
    ]);

    const yearEl = document.getElementById('footer-year') || document.getElementById('services-footer-year');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    bindHeaderMenuEvents();
    bindHeaderShareEvents();

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
    }
}

window.loadPlatformLayout = loadPlatformLayout;
