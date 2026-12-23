/* assets/app.js — منصة إشراقة اللغة */

const STORAGE_KEYS = {
    gratitudeCount: 'ishraqa_gratitude_count_v1',
    gratitudeItems: 'ishraqa_gratitude_items_v1'
};

const PODCAST_EPISODES = [
    {
        id: 'ep1',
        number: 'الحلقة 1',
        category: 'بلاغة',
        title: 'إشراقة البداية في لغتنا الجميلة',
        duration: '08:15',
        audioSrc: 'audio/audio-ep1.mp3',
        summary: 'مدخل صوتي حول جماليات العربية وأثرها في بناء التعبير الواضح.',
        transcript: 'نستهل رحلتنا في إذاعة لغتي بالحديث عن قيمة الكلمة ودقة اختيارها في الكتابة والإلقاء.'
    },
    {
        id: 'ep2',
        number: 'الحلقة 2',
        category: 'نحو',
        title: 'جماليات النحو والإعراب بلا تعقيد',
        duration: '10:05',
        audioSrc: 'audio/audio-ep2.mp3',
        summary: 'قراءة تطبيقية مبسطة لفهم المعنى عبر العلامات الإعرابية.',
        transcript: 'الإعراب ليس غاية جافة، بل أداة تكشف المعنى وتضبط العلاقة بين أجزاء الجملة.'
    },
    {
        id: 'ep3',
        number: 'الحلقة 3',
        category: 'بلاغة',
        title: 'أسرار البيان والصور الشعرية',
        duration: '09:40',
        audioSrc: 'audio/audio-ep3.mp3',
        summary: 'توقف سريع عند التشبيه والاستعارة في النصوص المدرسية.',
        transcript: 'الصورة البلاغية تقرّب الفكرة المجردة إلى الذهن وتمنح النص إيقاعاً مؤثراً.'
    },
    {
        id: 'ep4',
        number: 'الحلقة 4',
        category: 'أدب',
        title: 'أثر القراءة والإلقاء في الثقة اللغوية',
        duration: '11:20',
        audioSrc: 'audio/audio-ep4.mp3',
        summary: 'إرشادات عملية للتدريب على مخارج الحروف والوقف الصحيح.',
        transcript: 'الوقفة المناسبة ونبرة الصوت الهادئة تحوّلان النص المكتوب إلى تجربة مسموعة حية.'
    }
];

function showToast(message) {
    const box = document.getElementById('toast-notification');
    const text = document.getElementById('toast-message');
    if (!box || !text) return;

    text.textContent = message;
    box.classList.remove('translate-y-24', 'opacity-0');
    clearTimeout(window.__ishraqaToastTimer);
    window.__ishraqaToastTimer = setTimeout(() => {
        box.classList.add('translate-y-24', 'opacity-0');
    }, 2600);
}

function getCounterValue() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.gratitudeCount);
        const parsed = Number.parseInt(raw || '142', 10);
        return Number.isFinite(parsed) && parsed >= 142 ? parsed : 142;
    } catch (_) {
        return 142;
    }
}

function updateCounterDisplay(value) {
    const safeVal = Number.isFinite(value) ? value : getCounterValue();
    try {
        localStorage.setItem(STORAGE_KEYS.gratitudeCount, String(safeVal));
    } catch (_) {}

    document.querySelectorAll('[data-gratitude-counter], #gratitude-counter').forEach((el) => {
        el.textContent = String(safeVal);
    });
}

function setDynamicDates() {
    const now = new Date();
    const formatted = now.toLocaleDateString('ar-SA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    document.querySelectorAll('[data-dynamic-date]').forEach((el) => {
        el.textContent = formatted;
    });
}

function toggleAppDropdown(forceClose = false) {
    const dropdown = document.getElementById('app-menu-dropdown');
    const toggle = document.getElementById('app-menu-toggle');
    if (!dropdown) return;

    const shouldClose = forceClose === true || !dropdown.classList.contains('hidden');
    dropdown.classList.toggle('hidden', shouldClose);
    if (toggle) {
        toggle.setAttribute('aria-expanded', String(!shouldClose));
    }
}

function renderSharedShell(activePage = null) {
    const nav = document.getElementById('site-nav');
    if (nav && !nav.dataset.shellRendered) {
        nav.dataset.shellRendered = '1';
        nav.innerHTML = `
            <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
                <a href="index.html" class="flex items-center gap-2.5 font-serif text-lg sm:text-xl font-bold text-burgundy-800">
                    <span class="w-9 h-9 rounded-xl bg-burgundy-700 text-cream-50 flex items-center justify-center border border-gold-400">ض</span>
                    <span>إشراقة اللغة</span>
                </a>
                <div class="flex items-center gap-2">
                    <a href="podcast.html" class="px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold ${activePage === 'podcast' ? 'bg-burgundy-700 text-cream-50' : 'text-burgundy-800 hover:bg-cream-200'}">البودكاست</a>
                    <button type="button" data-share-trigger class="px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold bg-cream-200 text-burgundy-800 hover:bg-cream-300 cursor-pointer">مشاركة</button>
                </div>
            </div>
        `;
    }

    const footer = document.getElementById('site-footer');
    if (footer && !footer.dataset.shellRendered) {
        footer.dataset.shellRendered = '1';
        const year = new Date().getFullYear();
        footer.innerHTML = `
            <div class="max-w-6xl mx-auto space-y-2 text-xs sm:text-sm">
                <p class="font-serif text-base font-bold text-gold-400">منصة إشراقة اللغة — بإشراف الأستاذة زهراء الحسني</p>
                <p class="text-cream-200/80">© <span id="footer-year">${year}</span> جميع الحقوق محفوظة</p>
            </div>
        `;
    }
}

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function renderPodcastEpisodes() {
    const grid = document.getElementById('podcast-episodes-grid');
    if (!grid) return;

    grid.innerHTML = PODCAST_EPISODES.map((ep) => `
        <article class="bg-cream-100 border border-cream-300 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-4" data-category="${escapeHtml(ep.category)}">
            <div class="flex items-center justify-between gap-2 flex-wrap">
                <span class="text-xs font-bold text-burgundy-700 bg-burgundy-100 px-3 py-1 rounded-full">${escapeHtml(ep.number)} · ${escapeHtml(ep.category)}</span>
                <span class="text-xs font-medium text-stone-500">${escapeHtml(ep.duration)}</span>
            </div>

            <div>
                <h2 class="font-serif text-xl sm:text-2xl font-bold text-burgundy-800 leading-snug">${escapeHtml(ep.title)}</h2>
                <p class="text-stone-600 text-sm mt-1.5 leading-relaxed">${escapeHtml(ep.summary)}</p>
            </div>

            <audio controls preload="metadata" src="${escapeHtml(ep.audioSrc)}" class="w-full rounded-xl">
                متصفحك لا يدعم تشغيل الملفات الصوتية.
            </audio>

            <details class="bg-cream-50 border border-cream-200 rounded-xl p-3 text-xs sm:text-sm text-stone-700">
                <summary class="font-bold text-burgundy-700 cursor-pointer select-none">نص الحلقة المختصر</summary>
                <p class="mt-2 leading-relaxed">${escapeHtml(ep.transcript)}</p>
            </details>

            <div class="flex items-center justify-between gap-2 pt-1">
                <a href="${escapeHtml(ep.audioSrc)}" download class="text-xs font-bold text-burgundy-700 hover:text-burgundy-800 underline underline-offset-4">
                    تحميل الحلقة
                </a>
                <button type="button" data-copy-ep="${escapeHtml(ep.audioSrc)}" class="text-xs font-bold bg-cream-200 hover:bg-cream-300 text-burgundy-800 px-3 py-1.5 rounded-xl transition cursor-pointer">
                    نسخ رابط الصوت
                </button>
            </div>
        </article>
    `).join('');

    if (grid.dataset.podcastBound === '1') return;
    grid.dataset.podcastBound = '1';

    grid.addEventListener('play', (e) => {
        const currentAudio = e.target;
        if (!(currentAudio instanceof HTMLAudioElement)) return;
        grid.querySelectorAll('audio').forEach((audio) => {
            if (audio !== currentAudio && !audio.paused) {
                audio.pause();
            }
        });
    }, true);

    grid.addEventListener('click', async (e) => {
        const btn = e.target.closest('[data-copy-ep]');
        if (!btn) return;
        const relSrc = btn.getAttribute('data-copy-ep') || '';
        const fullUrl = new URL(relSrc, window.location.href).href;
        try {
            await navigator.clipboard.writeText(fullUrl);
            showToast('تم نسخ رابط الحلقة الصوتية.');
        } catch (_) {
            showToast(fullUrl);
        }
    });
}

function bootPage(pageName) {
    setDynamicDates();
    updateCounterDisplay(getCounterValue());

    if (pageName === 'podcast') {
        renderPodcastEpisodes();
    }

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
    }
}

window.bootPage = bootPage;
window.showToast = showToast;
window.toggleAppDropdown = toggleAppDropdown;
window.renderSharedShell = renderSharedShell;
window.setDynamicDates = setDynamicDates;
window.getCounterValue = getCounterValue;
window.updateCounterDisplay = updateCounterDisplay;
