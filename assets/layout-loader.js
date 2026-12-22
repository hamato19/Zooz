async function injectPartial(targetId, url) {
    const host = document.getElementById(targetId);
    if (!host) return;
    try {
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) return;
        host.innerHTML = await res.text();
    } catch {
        // تجاهل خطأ التحميل في حال عدم توفر الملف
    }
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

    const yearEl = document.getElementById('services-footer-year');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    bindHeaderMenuEvents();

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
    }
}

window.loadPlatformLayout = loadPlatformLayout;
