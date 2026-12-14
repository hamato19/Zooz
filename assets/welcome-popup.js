(function () {
    const POPUP_ID = 'ishraqa-welcome-popup';
    const SHOW_ONCE_PER_SESSION = false; // اجعلها true لإظهارها مرة واحدة فقط في كل جلسة
    const SESSION_KEY = 'ishraqa_welcome_shown_v1';

    function injectWelcomePopup() {
        if (document.getElementById(POPUP_ID)) return;
        if (SHOW_ONCE_PER_SESSION) {
            try {
                if (sessionStorage.getItem(SESSION_KEY) === '1') return;
            } catch {}
        }

        const wrapper = document.createElement('div');
        wrapper.id = POPUP_ID;
        wrapper.setAttribute('role', 'dialog');
        wrapper.setAttribute('aria-modal', 'true');
        wrapper.setAttribute('aria-labelledby', 'ishraqa-welcome-title');
        wrapper.className =
            'fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/50 backdrop-blur-xs opacity-0 transition-opacity duration-300';

        wrapper.innerHTML = `
            <div
                id="ishraqa-welcome-card"
                class="relative w-full max-w-md rounded-3xl bg-[#FDFBF7] border-2 border-[#E5D5BC] shadow-2xl p-6 sm:p-7 text-center transform scale-95 transition-transform duration-300"
            >
                <button
                    type="button"
                    id="ishraqa-welcome-close"
                    aria-label="إغلاق الرسالة الترحيبية"
                    class="absolute top-4 left-4 w-9 h-9 rounded-full bg-[#F1E8D9] hover:bg-[#6D1D2F] text-[#541423] hover:text-[#FDFBF7] flex items-center justify-center font-bold text-base transition active:scale-95 cursor-pointer"
                >
                    ✕
                </button>

                <div class="w-14 h-14 rounded-2xl bg-[#6D1D2F] text-[#FDFBF7] flex items-center justify-center font-serif text-2xl font-bold mx-auto mb-3 shadow-sm">
                    ض
                </div>

                <span class="inline-block text-xs font-bold bg-[#FCE7EB] text-[#88293D] px-3 py-1 rounded-full mb-2">
                    أهلاً بكِ في إشراقة اللغة
                </span>

                <h2 id="ishraqa-welcome-title" class="font-serif text-2xl sm:text-3xl font-bold text-[#541423] mb-2">
                    مرحباً بمبدعات لغتنا الخالدة
                </h2>

                <p class="text-[#3D2B2E]/80 text-xs sm:text-sm leading-relaxed mb-5">
                    نرحب بكم في منصة <strong>إشراقة اللغة والمبادرات التربوية</strong> بإشراف الأستاذة زهراء الحسني؛ استكشفي التحديات، والبودكاست، والمبادرات بكل يسر ومتعة.
                </p>

                <div class="flex flex-col sm:flex-row gap-2.5 justify-center">
                    <button
                        type="button"
                        id="ishraqa-welcome-start"
                        class="bg-[#6D1D2F] hover:bg-[#541423] text-[#FDFBF7] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition active:scale-95 cursor-pointer"
                    >
                        ابدئي التصفح الآن
                    </button>
                    <a
                        href="quiz.html"
                        class="bg-[#F1E8D9] hover:bg-[#E5D5BC] text-[#541423] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition"
                    >
                        تحدي الإعراب 🎯
                    </a>
                </div>
            </div>
        `;

        document.body.appendChild(wrapper);

        const card = document.getElementById('ishraqa-welcome-card');
        const closeBtn = document.getElementById('ishraqa-welcome-close');
        const startBtn = document.getElementById('ishraqa-welcome-start');

        function openPopup() {
            wrapper.classList.remove('hidden');
            wrapper.classList.add('flex');
            document.body.classList.add('overflow-hidden');

            requestAnimationFrame(() => {
                wrapper.classList.remove('opacity-0');
                card.classList.remove('scale-95');
                card.classList.add('scale-100');
            });
        }

        function closePopup() {
            wrapper.classList.add('opacity-0');
            card.classList.remove('scale-100');
            card.classList.add('scale-95');
            document.body.classList.remove('overflow-hidden');

            if (SHOW_ONCE_PER_SESSION) {
                try {
                    sessionStorage.setItem(SESSION_KEY, '1');
                } catch {}
            }

            setTimeout(() => {
                wrapper.classList.add('hidden');
                wrapper.classList.remove('flex');
            }, 280);
        }

        closeBtn?.addEventListener('click', closePopup);
        startBtn?.addEventListener('click', closePopup);

        wrapper.addEventListener('click', (e) => {
            if (e.target === wrapper) closePopup();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !wrapper.classList.contains('hidden')) {
                closePopup();
            }
        });

        setTimeout(openPopup, 350);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectWelcomePopup);
    } else {
        injectWelcomePopup();
    }
})();
