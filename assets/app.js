const STORAGE_KEYS = {
    gratitude: 'ishraqa_gratitude_cards_v1',
    counter: 'ishraqa_visitor_counter_v1',
    podcastUrls: 'ishraqa_podcast_audio_urls_v6_local',
    quizResult: 'ishraqa_quiz_result_v1'
};

const QUESTION_POINTS = 5;

const BRAND_DAD_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" class="w-full h-full" aria-hidden="true"><defs><linearGradient id="dadBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#88293D"/><stop offset="100%" stop-color="#541423"/></linearGradient><linearGradient id="dadGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E6C65C"/><stop offset="100%" stop-color="#C59B27"/></linearGradient></defs><rect x="2" y="2" width="60" height="60" rx="16" fill="url(#dadBg)" stroke="#D4AF37" stroke-width="2.5"/><text x="32" y="44" text-anchor="middle" fill="#FDFBF7" font-family="Amiri, Georgia, serif" font-size="35" font-weight="700">ض</text><circle cx="46" cy="17" r="4" fill="url(#dadGold)"/></svg>`;

const QUIZ_QUESTIONS = [
    {
        category: 'المهارة: الفاعل وعلامة رفعه',
        question: 'في جملة: (أبدعَ الطالبانِ في الإلقاء)، ما علامة رفع الفاعل؟',
        options: ['الضمة الظاهرة', 'الألف لأنه مثنى', 'الواو لأنه جمع مذكر', 'ثبوت النون'],
        correct: 1,
        explanation: 'أحسنتِ! (الطالبان) فاعل مرفوع وعلامة رفعه الألف لأنه مثنى.'
    },
    {
        category: 'المهارة: الأسماء الخمسة',
        question: 'اختر الجملة الصحيحة نحوياً مما يلي:',
        options: ['كافأ المديرُ أخوك', 'كافأ المديرُ أخيك', 'كافأ المديرُ أخاك', 'كافأ المديرُ أخي'],
        correct: 2,
        explanation: 'رائع! (أخاك) مفعول به منصوب وعلامة نصبه الألف لأنه من الأسماء الخمسة.'
    },
    {
        category: 'المهارة: المفعول المطلق',
        question: 'نوع المفعول المطلق في قوله تعالى: ﴿وَكَلَّمَ اللَّهُ مُوسَىٰ تَكْلِيمًا﴾:',
        options: ['مؤكد للفعل', 'مبين للنوع', 'مبين للعدد', 'نائب عن المفعول'],
        correct: 0,
        explanation: 'إجابة موفقة! (تكليماً) جاء ليؤكد وقوع الفعل.'
    },
    {
        category: 'المهارة: رسم الهمزة المتوسطة',
        question: 'لماذا كُتبت الهمزة على واو في كلمة (مُؤْمِن)؟',
        options: ['لأنها مفتوحة وما قبلها مضموم', 'لأنها ساكنة وما قبلها مضموم', 'لأنها مضمومة', 'لأنها متطرفة'],
        correct: 1,
        explanation: 'ممتاز! الهمزة ساكنة وما قبلها مضموم، والضمة أقوى من السكون فتُكتب على واو.'
    },
    {
        category: 'المهارة: الأفعال الخمسة',
        question: 'علامة جزم الفعل المضارع في جملة: (الطالباتُ المجتهداتُ لم يُقصِّروا في الواجب):',
        options: ['السكون', 'حذف حرف العلة', 'حذف النون', 'الفتحة'],
        correct: 2,
        explanation: 'بارك الله فيكِ! الأفعال الخمسة تُجزم وعلامة جزمها حذف النون.'
    },
    {
        category: 'المهارة: التمييز',
        question: 'في جملة: (اشتريتُ عشرينَ كتاباً)، ما إعراب كلمة (كتاباً)؟',
        options: ['مفعول به منصوب', 'تمييز منصوب', 'حال منصوبة', 'نعت منصوب'],
        correct: 1,
        explanation: 'إجابة ذكية! الاسم النكرة المنصوب بعد الأعداد (11-99) يُعرب تمييزاً منصوباً.'
    },
    {
        category: 'المهارة: نائب الفاعل',
        question: 'في جملة: (شُرِحَتِ القصيدةُ بوضوحٍ)، ما إعراب كلمة (القصيدةُ)؟',
        options: ['فاعل مرفوع', 'نائب فاعل مرفوع وعلامة رفعه الضمة', 'مفعول به منصوب', 'مبتدأ مرفوع'],
        correct: 1,
        explanation: 'أحسنتِ! الفعل مبني للمجهول (شُرِحَت) فجاءت (القصيدةُ) نائب فاعل مرفوع.'
    },
    {
        category: 'المهارة: الحال',
        question: 'ما إعراب كلمة (مُبتسماً) في جملة: (أقبلَ المعلمُ مُبتسماً)؟',
        options: ['نعت منصوب', 'حال منصوبة وعلامة نصبها الفتحة', 'خبر منصوب', 'تمييز منصوب'],
        correct: 1,
        explanation: 'صحيح! (مُبتسماً) اسم نكرة منصوب يبيّن هيئة المعلم وقت الإقبال فهو حال.'
    },
    {
        category: 'المهارة: جمع المؤنث السالم',
        question: 'اختر الجملة الصحيحة التي يرد فيها جمع المؤنث السالم منصوباً:',
        options: ['كرّمت الإدارةُ المتفوقاتِ', 'كرّمت الإدارةُ المتفوقاتَ', 'كرّمت الإدارةُ المتفوقاتُ', 'كرّمت الإدارةُ المتفوقاتٍ'],
        correct: 0,
        explanation: 'ممتاز! جمع المؤنث السالم يُنصب وعلامة نصبه الكسرة نيابة عن الفتحة.'
    },
    {
        category: 'المهارة: الألف اللينة في الأفعال',
        question: 'لماذا كُتبت الألف اللينة قائمة (ا) في الفعل (سما)؟',
        options: ['لأنه فعل رباعي', 'لأن أصل الألف واو (يسمو)', 'لأنها مسبوقة بياء', 'لأنه فعل أمر'],
        correct: 1,
        explanation: 'أحسنتِ! الفعل ثلاثي وأصل ألفه واو لأن مضارعه (يسمو).'
    },
    {
        category: 'المهارة: المفعول لأجله',
        question: 'في جملة: (أُذاكرُ دروسي رغبةً في التفوق)، ما إعراب (رغبةً)؟',
        options: ['مفعول مطلق', 'مفعول لأجله منصوب', 'ظرف زمان', 'مفعول به'],
        correct: 1,
        explanation: 'رائع! (رغبةً) مصدر قلبي منصوب يبيّن سبب المذاكرة فهو مفعول لأجله.'
    },
    {
        category: 'المهارة: كان وأخواتها',
        question: 'في جملة: (أصبحَ الجوُّ معتدلاً)، ما إعراب كلمة (معتدلاً)؟',
        options: ['اسم أصبح مرفوع', 'خبر أصبح منصوب وعلامة نصبه الفتحة', 'حال منصوبة', 'نعت منصوب'],
        correct: 1,
        explanation: 'إجابة دقيقة! (معتدلاً) خبر أصبح منصوب وعلامة نصبه الفتحة.'
    }
];

const PODCAST_EPISODES = [
    {
        id: 1,
        tag: 'الحلقة الأولى',
        duration: '01:03',
        title: 'جماليات لغتنا وروح المبادرة',
        defaultAudioUrl: 'audio/audio-ep1.mp3',
        transcript: `يا هلا والله وسهلاً فيكم في بودكاست لغتي، من منصة إشراقة اللغة والمبادرات التربوية بإشراف الأستاذة زهراء الحسني.
اليوم بنسولف عن جمال لغتنا العربية، وعن أثر الكلمة الطيبة والمبادرة الصادقة في حياتنا اليومية وفي صفوفنا الدراسية.
لغتنا مو مجرد قواعد وحروف ندرسها، لغتنا هوية وذائقة وأسلوب حياة. لما نتكلم بلغة واضحة ونكتب بدقة ونبادر بفعل نافع؛ هنا يبان أثرنا الجميل في كل مكان.
ومن القواعد الإملائية المهمة اللي لازم ننتبه لها: الهمزة المتوسطة تُكتب على واو إذا كانت ساكنة وما قبلها مضموم، مثل كلمة مؤمن، لأن الضمة أقوى من السكون.
خلونا دايم نتذكر إن جمال اللغة مو بس في الكلام، بل في حسن التعبير وروعة المبادرة وطيب الأثر.
خلكم قريبين، ودايم خلوا أثركم واضح وراقي بلغتكم وأخلاقكم.
كانت معكم حلقة جديدة من بودكاست لغتي، إلى لقاء قريب.`
    },
    {
        id: 2,
        tag: 'الحلقة الثانية',
        duration: '00:40',
        title: 'كيف نستعد لاختبارات نافس بثقة؟',
        defaultAudioUrl: 'audio/audio-ep2.mp3',
        transcript: `حياكم الله في حلقة جديدة من بودكاست لغتي.
الاستعداد لاختبارات نافس ما هو حفظ مستعجل ولا توتر؛ هو فهم هادئ وقراءة واعية تفرق بين الفكرة الرئيسة والتفاصيل الداعمة وبين الحقيقة والرأي.
إذا قرأتِ النص بتركيز، وحددتِ العلاقة بين الجمل، سواء كانت تعليلاً أو نتيجةً أو تضاداً؛ راح تكون الإجابة واضحة وسهلة بإذن الله.
ولا تنسين المراجعة المستمرة للأساليب النحوية والمهارات الإملائية؛ لأن الممارسة الهادئة تبني الثقة وتثبت المعلومة.
ثقتكِ بنفسكِ وتدريبكِ المستمر هما سر التميز في كل اختبار.`
    },
    {
        id: 3,
        tag: 'الحلقة الثالثة',
        duration: '00:37',
        title: 'فن الحوار وآداب الاختلاف',
        defaultAudioUrl: 'audio/audio-ep3.mp3',
        transcript: `أهلاً وسهلاً فيكم في مبادرة صناع الحوار ضمن بودكاست لغتي.
الحوار الراقي يبدأ من حسن الاستماع؛ لأن اللي يحسن الإنصات يفهم الفكرة زين قبل ما يرد عليها.
الاختلاف في الرأي أمر طبيعي وصحي، مادام مبنياً على الاحترام والكلمة الحسنة والمنطق الواضح، دون مقاطعة أو تعصب.
وفي مبادراتنا التربوية نتعلم كيف نعرض أفكارنا بأدب، ونحترم وجهة نظر غيرنا حتى لو اختلفنا معها.
تذكري دائماً: قوة الرأي في وضوح حجته، مو في علو الصوت.`
    },
    {
        id: 4,
        tag: 'الحلقة الرابعة',
        duration: '00:37',
        title: 'بصمة امتنان لمن يصنعون الفرق',
        defaultAudioUrl: 'audio/audio-ep4.mp3',
        transcript: `يا مرحباً بكم في حلقة الامتنان من بودكاست لغتي.
في كل مدرسة وبيت أسماء تبذل وتتابع بصمت؛ من معلمات مخلصات وأمهات حريصات وطالبات مجتهدات يتركن بصمة جميلة كل يوم.
كلمة شكر صادقة أو دعوة طيبة أو تقدير بسيط قد يفتح باب أمل ويجدد العطاء.
شاركينا بصمتكِ على حائط الامتنان في منصة إشراقة اللغة، وكوني سبباً في رسم ابتسامة لا تُنسى.
شكراً لكم على الاستماع، وإلى اللقاء في حلقة جديدة من بودكاست لغتي.`
    }
];

const DEFAULT_GRATITUDE_CARDS = [
    {
        id: 'default-3',
        name: 'أ. نورة الشهري',
        role: 'معلمة / مشرفة ✨',
        message: 'إبداع متجدد وتوظيف تقني وتربوي مميز يخدم نواتج التعلم ويعزز القيم الأصيلة لدى الطالبات. بارك الله في جهودك.',
        isCustom: false
    }
];

const INITIATIVES_DATA = [
    {
        tag: 'قيم ومواطنة',
        title: 'مبادرة بصمة امتنان',
        icon: 'heart-handshake',
        tone: 'bg-burgundy-100 text-burgundy-700',
        summary: 'تعزيز ثقافة الشكر والتقدير بين الطالبات والمعلمات وأولياء الأمور، وبناء بيئة مدرسية إيجابية يسودها الود والاحترام.',
        desc: 'مبادرة تربوية تهدف إلى ترسيخ قيمة الشكر والامتنان في نفوس الطالبات تجاه الوطن، الوالدين، المعلمات، والزميلات.',
        goals: [
            'بناء بيئة صفية إيجابية خالية من التنمر.',
            'تخصيص لوحة حائطية ورقمية لتدوين رسائل الشكر.',
            'تعزيز الذكاء العاطفي والتواصل الإيجابي لدى الطالبات.'
        ]
    },
    {
        tag: 'إعلام ومهارات لغوية',
        title: 'بودكاست لغتي',
        icon: 'mic',
        tone: 'bg-cream-200 text-burgundy-700',
        summary: 'منصة صوتية إبداعية تتيح للطالبات التحدث بالفصحى، وإلقاء النصوص الأدبية، ومناقشة موضوعات ثقافية بأسلوب إذاعي شيق.',
        desc: 'إذاعة رقمية بصوت طالبات المرحلة المتوسطة لإبراز جماليات اللغة العربية، وسرد القصص، ومناقشة الكتب الملهمة.',
        goals: [
            'تنمية مهارات التحدث باللغة العربية الفصحى بطلاقة.',
            'كسر حاجز الخجل وبناء الثقة أثناء الإلقاء الصوتي.',
            'ربط المنهج الدراسي بمهارات الإعلام الرقمي الحديث.'
        ]
    },
    {
        tag: 'مهارات التواصل',
        title: 'صنّاع الحوار',
        icon: 'messages-square',
        tone: 'bg-burgundy-100 text-burgundy-700',
        summary: 'تنمية مهارات الإقناع، وإدارة الندوات، وآداب الاختلاف والحوار البناء لدى طالبات المرحلة المتوسطة.',
        desc: 'برنامج تدريبي تطبيقي يدرب الطالبات على أصول الحوار الهادف، وإدارة الندوات المصغرة، واحترام الرأي الآخر.',
        goals: [
            'تطبيق وحدات التواصل الشفهي في منهج لغتي عملياً.',
            'تنمية مهارات التفكير الناقد والإقناع المنطقي.',
            'إعداد جيل واعٍ قادر على التعبير عن أفكاره بأدب واتزان.'
        ]
    },
    {
        tag: 'إبداع أدبي',
        title: 'أقلام واعدة',
        icon: 'pen-tool',
        tone: 'bg-cream-200 text-burgundy-700',
        summary: 'اكتشاف ورعاية المواهب الطلابية في الكتابة الإبداعية، القصة القصيرة، والتلخيص، وتحسين جودة الخط العربي.',
        desc: 'حاضنة للمواهب الكتابية في الصفين الثاني والثالث المتوسط لتشجيع الكتابة الإبداعية وتحسين الخط العربي.',
        goals: [
            'إصدار كتيبات إلكترونية تضم إبداعات الطالبات القصصية.',
            'تخصيص ورش مصغرة لتحسين خطي النسخ والرقعة.',
            'تحفيز الطالبات على المشاركة في المسابقات الأدبية.'
        ]
    },
    {
        tag: 'عمل تطوعي',
        title: 'صنّاع الأثر التطوعي',
        icon: 'sparkles',
        tone: 'bg-burgundy-100 text-burgundy-700',
        summary: 'غرس روح المبادرة والعطاء المجتمعي من خلال مشاريع طلابية تخدم المجتمع المدرسي وتعزز القيم الوطنية.',
        desc: 'مبادرة تشجع الطالبات على ابتكار أعمال تطوعية بسيطة ذات أثر مستدام داخل المدرسة وخارجها.',
        goals: [
            'غرس حب البذل والعطاء وخدمة المجتمع.',
            'تنظيم حملات توعوية لقيمة الرفق والانضباط المدرسي.',
            'توثيق ساعات العمل التطوعي وتحفيز المبادرات.'
        ]
    },
    {
        tag: 'تحصيل دراسي',
        title: 'أبطال نافس والقراءة',
        icon: 'book-open-check',
        tone: 'bg-cream-200 text-burgundy-700',
        summary: 'رفع نواتج التعلم في الفهم القرائي والتحليل اللغوي استعداداً للاختبارات الوطنية بأسلوب تفاعلي محفز.',
        desc: 'خطة إثرائية تفاعلية لرفع مستوى الطالبات في مهارات الفهم القرائي استعداداً للاختبارات الوطنية (نافس).',
        goals: [
            'التدريب المستمر على استراتيجيات الفهم القرائي العميق.',
            'تحويل نماذج الأسئلة إلى مسابقات تفاعلية ممتعة.',
            'تحقيق مراكز متقدمة في نواتج التعلم على مستوى المدرسة.'
        ]
    }
];

function evaluateScoreTier(points) {
    if (points >= 46) {
        return {
            key: 'excellent',
            label: 'ممتاز',
            canClaimCertificate: true,
            badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
            headline: 'ممتاز! تفوق لغوي باهر',
            message: 'أداء متميز للغاية يعكس إتقاناً واضحاً لقواعد اللغة ومهاراتها. يمكنكِ الآن استخراج شهادة التفوق!',
            certTitle: 'شهادة تفوق وتميز لغوي',
            certBody: 'وذلك نظير تحقيق تقدير (ممتاز) في تحدي الإعراب واللغويات، وتميزها في المهارات النحوية والإملائية.'
        };
    }
    if (points >= 31) {
        return {
            key: 'very_good',
            label: 'جيد جداً',
            canClaimCertificate: false,
            badgeClass: 'bg-burgundy-100 text-burgundy-800 border-burgundy-300',
            headline: 'جيد جداً! مستوى متقدم ومشرّف',
            message: 'أحسنتِ! خطوات قوية جداً نحو التميز، وبقليل من المراجعة الإضافية تصلين إلى درجة الممتاز واستحقاق شهادة التفوق.',
            certTitle: 'بطاقة إشادة وتقدم لغوي',
            certBody: 'تقديراً لتحقيق تقدير (جيد جداً) في تحدي الإعراب واللغويات، ومواصلة التقدم بثبات.'
        };
    }
    if (points >= 21) {
        return {
            key: 'good',
            label: 'جيد',
            canClaimCertificate: false,
            badgeClass: 'bg-amber-100 text-amber-900 border-amber-300',
            headline: 'جيد! بداية موفقة قابلة للنمو',
            message: 'محاولة طيبة! راجعي الشروحات ثم أعيدي التحدي لرفع درجتكِ إلى (جيد جداً) أو (ممتاز).',
            certTitle: 'بطاقة تشجيع ومثابرة',
            certBody: 'تشجيعاً على المشاركة الفاعلة في تحدي الإعراب واللغويات ومواصلة التدريب.'
        };
    }
    return {
        key: 'weak',
        label: 'ضعيف',
        canClaimCertificate: false,
        badgeClass: 'bg-rose-100 text-rose-800 border-rose-300',
        headline: 'ضعيف — لا تتوقفي هنا، جرّبي مجدداً!',
        message: 'الدرجة الحالية تحتاج إلى مراجعة القواعد وإعادة المحاولة؛ كل سؤال خطأ هو فرصة لتعلّم قاعدة جديدة.',
        certTitle: 'بطاقة محاولة وتشجيع',
        certBody: 'دعماً لخطواتكِ الأولى في تحدي الإعراب واللغويات، ومع تمنياتنا بتحقيق درجة أعلى في المحاولة القادمة.'
    };
}

let toastTimeout = null;
function showToast(message) {
    const toast = document.getElementById('toast-notification');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.remove('translate-y-24', 'opacity-0');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add('translate-y-24', 'opacity-0');
    }, 3000);
}

async function copyPageLink() {
    const shareUrl = 'https://scoolarbic.vercel.app';
    const shareText = 'المعلمة زهراء الحسني: ندعوكم لمشاركتنا عبر إشراقة اللغة';

    if (typeof openSocialShareModal === 'function') {
        openSocialShareModal();
        return;
    }

    if (navigator.share) {
        try {
            await navigator.share({ title: shareText, text: shareText, url: shareUrl });
            return;
        } catch {}
    }

    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
        } else {
            const tempInput = document.createElement('input');
            tempInput.value = `${shareText}\n${shareUrl}`;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
        }
        showToast('تم نسخ رسالة المشاركة والرابط!');
    } catch {
        showToast('تعذر المشاركة تلقائياً، يمكنكِ نسخ الرابط من شريط العنوان');
    }
}

function setDynamicDates() {
    const now = new Date();
    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = now.getFullYear();

    const certDateEl = document.getElementById('cert-date-display');
    if (certDateEl) {
        try {
            certDateEl.textContent = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            }).format(now);
        } catch {
            certDateEl.textContent = '1448 هـ';
        }
    }
}

function toggleAppDropdown(forceClose = false) {
    const dropdown = document.getElementById('app-menu-dropdown');
    const toggleBtn = document.getElementById('app-menu-toggle');
    if (!dropdown || !toggleBtn) return;

    const isOpen = !dropdown.classList.contains('hidden');
    const nextOpen = forceClose ? false : !isOpen;
    dropdown.classList.toggle('hidden', !nextOpen);
    toggleBtn.setAttribute('aria-expanded', String(nextOpen));
}

function renderSharedShell(activePage) {
    const navItems = [
        { href: 'index.html', key: 'home', label: 'الرئيسية', mobileLabel: '🏠 الرئيسية' },
        { href: 'quiz.html', key: 'quiz', label: 'تحدي الإعراب', mobileLabel: '🎯 تحدي الإعراب' },
        { href: 'nafis.html', key: 'nafis', label: 'بنك أسئلة نافس', mobileLabel: '📘 بنك أسئلة نافس' },
        { href: 'podcast.html', key: 'podcast', label: 'بودكاست لغتي', mobileLabel: '🎙️ بودكاست لغتي' },
        { href: 'initiatives.html', key: 'initiatives', label: 'المبادرات والقيم', mobileLabel: '🌱 المبادرات' },
        { href: 'gratitude.html', key: 'gratitude', label: 'بصمة امتنان', mobileLabel: '💌 بصمة امتنان' },
        { href: 'certificate.html', key: 'certificate', label: 'بطاقة شكر فورية', mobileLabel: '🏆 بطاقتك الفورية' },
        { href: 'evaluation.html', key: 'evaluation', label: 'خطط التحسين', mobileLabel: '📊 خطط التحسين' }
    ];

    const navEl = document.getElementById('site-nav');
    if (navEl) {
        const desktopLinks = navItems.map((item) => {
            const activeCls = item.key === activePage
                ? 'text-burgundy-700 font-extrabold underline decoration-burgundy-500 decoration-2 underline-offset-8'
                : 'text-burgundy-800 hover:text-burgundy-500';
            return `<a href="${item.href}" class="${activeCls} transition">${item.label}</a>`;
        }).join('');

        const dropdownLinks = navItems.map((item) => {
            const activeCls = item.key === activePage
                ? 'bg-burgundy-700 text-cream-50'
                : 'text-burgundy-800 hover:bg-cream-100';
            return `<a href="${item.href}" class="block px-4 py-2.5 rounded-xl text-sm font-bold ${activeCls} transition">${item.mobileLabel}</a>`;
        }).join('');

        navEl.innerHTML = `
            <div class="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center h-16 gap-2">
                    <a href="index.html" class="flex items-center gap-3 group shrink-0">
                        <div class="w-10 h-10 rounded-xl overflow-hidden shadow-sm group-hover:scale-105 transition">
                            ${BRAND_DAD_ICON_SVG}
                        </div>
                        <div>
                            <span class="block font-bold text-burgundy-800 text-base sm:text-lg leading-tight">إشراقة اللغة</span>
                            <span class="block text-xs text-burgundy-500 font-medium">أ. زهراء الحسني</span>
                        </div>
                    </a>

                    <div class="hidden md:flex items-center gap-4 text-xs lg:text-sm font-medium">
                        ${desktopLinks}
                    </div>

                    <div class="flex items-center gap-2 shrink-0">
                        <button type="button" onclick="copyPageLink()" class="flex items-center gap-2 bg-burgundy-100 hover:bg-burgundy-200 text-burgundy-700 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition active:scale-95">
                            <i data-lucide="share-2" class="w-4 h-4"></i>
                            <span>مشاركة الرابط</span>
                        </button>

                        <button
                            id="app-menu-toggle"
                            type="button"
                            onclick="toggleAppDropdown()"
                            aria-expanded="false"
                            aria-controls="app-menu-dropdown"
                            aria-label="فتح أو إغلاق القائمة"
                            class="md:hidden w-10 h-10 rounded-xl bg-white hover:bg-cream-100 border border-cream-300 text-burgundy-800 flex flex-col items-center justify-center gap-1.5 transition active:scale-95"
                        >
                            <span style="display:block;width:18px;height:2px;background:#541423;border-radius:9999px;"></span>
                            <span style="display:block;width:18px;height:2px;background:#541423;border-radius:9999px;"></span>
                            <span style="display:block;width:18px;height:2px;background:#541423;border-radius:9999px;"></span>
                        </button>
                    </div>
                </div>

                <div
                    id="app-menu-dropdown"
                    class="md:hidden hidden absolute left-4 right-4 top-16 z-50 bg-cream-50 border border-cream-200 rounded-2xl p-2 shadow-xl space-y-1"
                >
                    ${dropdownLinks}
                </div>
            </div>
        `;
    }

    const footerEl = document.getElementById('site-footer');
    if (footerEl) {
        footerEl.innerHTML = `
            <div class="max-w-4xl mx-auto">
                <div class="w-12 h-12 rounded-2xl overflow-hidden mx-auto mb-4 shadow-md">
                    ${BRAND_DAD_ICON_SVG}
                </div>
                <h2 class="font-serif text-xl sm:text-2xl font-bold text-cream-50 mb-2">إشراقة اللغة والمبادرات التربوية</h2>
                <p class="text-cream-200 text-sm mb-6">إعداد وتصميم: المعلمة زهراء الحسني — معلمة اللغة العربية للمرحلة المتوسطة</p>
                <div class="border-t border-burgundy-700 pt-6 text-xs text-cream-300">
                    جميع الحقوق محفوظة © <span id="footer-year">2026</span> | صُمم بكل حب لخدمة لغتنا الخالدة وطالباتنا المبدعات
                </div>
            </div>
        `;
    }
}

function getCounterValue() {
    try {
        const saved = localStorage.getItem(STORAGE_KEYS.counter);
        const parsed = parseInt(saved || '142', 10);
        return Number.isNaN(parsed) ? 142 : parsed;
    } catch {
        return 142;
    }
}

function updateCounterDisplay(count) {
    const counter = document.getElementById('visitor-counter');
    if (counter) counter.textContent = String(count);
}

let currentQuestionIndex = 0;
let score = 0;
let answered = false;

function initQuizPage() {
    if (!document.getElementById('question-text')) return;
    currentQuestionIndex = 0;
    score = 0;
    answered = false;
    document.getElementById('quiz-score').textContent = '0';
    loadQuestion();
}

function loadQuestion() {
    answered = false;
    const q = QUIZ_QUESTIONS[currentQuestionIndex];
    const total = QUIZ_QUESTIONS.length;

    document.getElementById('question-number').textContent = `السؤال ${currentQuestionIndex + 1} من ${total}`;
    document.getElementById('question-category').textContent = `${q.category} (${QUESTION_POINTS} درجات)`;
    document.getElementById('question-text').textContent = q.question;
    document.getElementById('quiz-progress-bar').style.width = `${((currentQuestionIndex + 1) / total) * 100}%`;
    document.getElementById('quiz-feedback').classList.add('hidden');

    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';

    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'text-right p-4 rounded-2xl border-2 border-cream-200 hover:border-burgundy-400 bg-cream-50/50 hover:bg-burgundy-50/50 font-bold text-sm sm:text-base text-burgundy-800 transition flex items-center justify-between gap-3';

        const labelSpan = document.createElement('span');
        labelSpan.textContent = option;

        const numSpan = document.createElement('span');
        numSpan.className = 'w-6 h-6 rounded-full border border-burgundy-300 flex items-center justify-center text-xs shrink-0';
        numSpan.textContent = String(index + 1);

        btn.append(labelSpan, numSpan);
        btn.addEventListener('click', () => checkAnswer(index, btn));
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selectedIndex, btnElement) {
    if (answered) return;
    answered = true;

    const q = QUIZ_QUESTIONS[currentQuestionIndex];
    const feedbackBox = document.getElementById('quiz-feedback');
    const feedbackIcon = document.getElementById('feedback-icon');
    const feedbackText = document.getElementById('feedback-text');
    const allButtons = Array.from(document.getElementById('options-container').children);

    allButtons.forEach((b) => { b.disabled = true; });

    if (selectedIndex === q.correct) {
        score += QUESTION_POINTS;
        document.getElementById('quiz-score').textContent = String(score);
        btnElement.classList.remove('border-cream-200', 'bg-cream-50/50');
        btnElement.classList.add('border-emerald-500', 'bg-emerald-50', 'text-emerald-800');
        feedbackBox.className = 'mt-6 p-4 rounded-2xl text-sm sm:text-base font-bold flex flex-wrap items-center justify-between gap-4 bg-emerald-50 text-emerald-800 border border-emerald-200';
        feedbackIcon.textContent = '🎉';
        feedbackText.textContent = `${q.explanation} (+${QUESTION_POINTS} درجات)`;
        if (typeof confetti === 'function') {
            confetti({ particleCount: 35, spread: 55, origin: { y: 0.7 } });
        }
    } else {
        btnElement.classList.remove('border-cream-200', 'bg-cream-50/50');
        btnElement.classList.add('border-rose-500', 'bg-rose-50', 'text-rose-800');
        allButtons[q.correct].classList.remove('border-cream-200', 'bg-cream-50/50');
        allButtons[q.correct].classList.add('border-emerald-500', 'bg-emerald-50', 'text-emerald-800');
        feedbackBox.className = 'mt-6 p-4 rounded-2xl text-sm sm:text-base font-bold flex flex-wrap items-center justify-between gap-4 bg-rose-50 text-rose-800 border border-rose-200';
        feedbackIcon.textContent = '💡';
        feedbackText.textContent = `حاولي مجدداً! ${q.explanation}`;
    }
    feedbackBox.classList.remove('hidden');
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < QUIZ_QUESTIONS.length) {
        loadQuestion();
    } else {
        const maxScore = QUIZ_QUESTIONS.length * QUESTION_POINTS;
        const tier = evaluateScoreTier(score);

        try {
            localStorage.setItem(STORAGE_KEYS.quizResult, JSON.stringify({
                score,
                maxScore,
                tierKey: tier.key,
                tierLabel: tier.label,
                canClaimCertificate: tier.canClaimCertificate,
                updatedAt: Date.now()
            }));
        } catch {}

        document.getElementById('quiz-progress-bar').style.width = '100%';
        document.getElementById('quiz-content').classList.add('hidden');
        document.getElementById('quiz-result').classList.remove('hidden');

        const badgeEl = document.getElementById('grade-tier-badge');
        badgeEl.textContent = `التقدير: ${tier.label}`;
        badgeEl.className = `inline-block px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold border mb-3 ${tier.badgeClass}`;

        document.getElementById('grade-headline').textContent = tier.headline;
        document.getElementById('final-score-text').textContent = `حصلتِ على ${score} من ${maxScore} درجة (${tier.label})`;
        document.getElementById('grade-message-text').textContent = tier.message;

        const certLink = document.getElementById('excellence-cert-link');
        const nonExcellentNote = document.getElementById('non-excellent-note');
        if (tier.canClaimCertificate) {
            certLink.classList.remove('hidden');
            nonExcellentNote.classList.add('hidden');
            if (typeof confetti === 'function') {
                confetti({ particleCount: 110, spread: 85, origin: { y: 0.6 } });
            }
        } else {
            certLink.classList.add('hidden');
            nonExcellentNote.classList.remove('hidden');
        }
    }
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    document.getElementById('quiz-score').textContent = '0';
    document.getElementById('quiz-content').classList.remove('hidden');
    document.getElementById('quiz-result').classList.add('hidden');
    loadQuestion();
}

function formatTimeSeconds(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const totalSec = Math.floor(sec);
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins}:${String(secs).padStart(2, '0')}`;
}

function buildEmbeddedPlayerHtml(epId, sourceUrl, durationLabel) {
    const playableSrc = (sourceUrl || '').trim();
    return `
        <div id="audio-capsule-${epId}" class="clean-audio-capsule mb-2">
            <button
                type="button"
                id="play-btn-${epId}"
                onclick="toggleEpisodeAudio(${epId})"
                aria-label="تشغيل أو إيقاف الحلقة ${epId}"
                class="w-9 h-9 rounded-full bg-burgundy-700 hover:bg-burgundy-800 text-cream-50 flex items-center justify-center shrink-0 shadow-xs transition active:scale-95">
                <span id="play-glyph-${epId}" class="text-xs leading-none pr-0.5">▶</span>
            </button>

            <div class="flex items-center gap-2 flex-1 min-w-0" dir="ltr">
                <span id="time-label-${epId}" class="text-[11px] font-bold text-burgundy-800 whitespace-nowrap">${durationLabel || '0:00'}</span>
                <input
                    type="range"
                    id="seek-slider-${epId}"
                    min="0"
                    max="100"
                    value="0"
                    step="0.1"
                    oninput="seekEpisodeAudio(${epId}, this.value)"
                    aria-label="شريط التقدم الصوتي للحلقة ${epId}"
                    class="capsule-seek-slider flex-1">
            </div>

            <div class="flex items-center gap-1 h-5 shrink-0 px-0.5" aria-hidden="true">
                <span class="eq-bar h-2"></span>
                <span class="eq-bar h-3.5"></span>
                <span class="eq-bar h-2.5"></span>
                <span class="eq-bar h-4"></span>
                <span class="eq-bar h-2"></span>
            </div>
        </div>
        <audio
            id="podcast-audio-${epId}"
            preload="metadata"
            src="${playableSrc}"
            onloadedmetadata="onEpisodeMetadataLoaded(${epId})"
            ontimeupdate="onEpisodeTimeUpdate(${epId})"
            onplay="onEpisodePlayState(${epId}, true)"
            onpause="onEpisodePlayState(${epId}, false)"
            onended="onEpisodeEnded(${epId})"
            onerror="onEpisodeAudioError(${epId})">
        </audio>
    `;
}

function getSavedAudioUrls() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.podcastUrls) || '{}');
    } catch {
        return {};
    }
}

function saveAudioUrlForEpisode(epId, url) {
    const urls = getSavedAudioUrls();
    urls[epId] = url;
    try {
        localStorage.setItem(STORAGE_KEYS.podcastUrls, JSON.stringify(urls));
    } catch {}
}

function pauseOtherEpisodes(exceptId) {
    PODCAST_EPISODES.forEach((ep) => {
        if (ep.id !== exceptId) {
            const otherAudio = document.getElementById(`podcast-audio-${ep.id}`);
            if (otherAudio && !otherAudio.paused) otherAudio.pause();
        }
    });
}

function toggleEpisodeAudio(epId) {
    const audio = document.getElementById(`podcast-audio-${epId}`);
    if (!audio || !audio.src) {
        showToast('أدخلي مسار الملف الصوتي أولاً');
        return;
    }
    if (audio.paused) {
        pauseOtherEpisodes(epId);
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {
                showToast('تعذر تشغيل الملف الصوتي، تأكدي من وجود الملف في مجلد audio');
            });
        }
    } else {
        audio.pause();
    }
}

function seekEpisodeAudio(epId, percentVal) {
    const audio = document.getElementById(`podcast-audio-${epId}`);
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    audio.currentTime = (parseFloat(percentVal) / 100) * audio.duration;
}

function onEpisodeMetadataLoaded(epId) {
    const audio = document.getElementById(`podcast-audio-${epId}`);
    const label = document.getElementById(`time-label-${epId}`);
    if (!audio || !label) return;
    const totalText = Number.isFinite(audio.duration) && audio.duration > 0
        ? formatTimeSeconds(audio.duration)
        : (PODCAST_EPISODES.find((e) => e.id === epId)?.duration || '0:00');
    label.textContent = `${formatTimeSeconds(audio.currentTime)} / ${totalText}`;
}

function onEpisodeTimeUpdate(epId) {
    const audio = document.getElementById(`podcast-audio-${epId}`);
    const label = document.getElementById(`time-label-${epId}`);
    const slider = document.getElementById(`seek-slider-${epId}`);
    if (!audio || !label) return;

    const totalText = Number.isFinite(audio.duration) && audio.duration > 0
        ? formatTimeSeconds(audio.duration)
        : (PODCAST_EPISODES.find((e) => e.id === epId)?.duration || '0:00');
    label.textContent = `${formatTimeSeconds(audio.currentTime)} / ${totalText}`;

    if (slider && Number.isFinite(audio.duration) && audio.duration > 0) {
        slider.value = String((audio.currentTime / audio.duration) * 100);
    }
}

function onEpisodePlayState(epId, isPlaying) {
    const capsule = document.getElementById(`audio-capsule-${epId}`);
    const glyph = document.getElementById(`play-glyph-${epId}`);
    if (capsule) capsule.classList.toggle('is-playing', isPlaying);
    if (glyph) glyph.textContent = isPlaying ? '❚❚' : '▶';
}

function onEpisodeEnded(epId) {
    onEpisodePlayState(epId, false);
    const slider = document.getElementById(`seek-slider-${epId}`);
    if (slider) slider.value = '0';
    onEpisodeTimeUpdate(epId);
}

function onEpisodeAudioError(epId) {
    onEpisodePlayState(epId, false);
    showToast(`الحلقة ${epId}: تعذر تحميل الملف الصوتي من المسار المحدد`);
}

function renderPodcastEpisodes() {
    const grid = document.getElementById('podcast-episodes-grid');
    if (!grid) return;
    grid.innerHTML = '';
    const savedUrls = getSavedAudioUrls();

    PODCAST_EPISODES.forEach((ep) => {
        const rawUrl = savedUrls[ep.id] || ep.defaultAudioUrl || '';
        const card = document.createElement('article');
        card.className = 'bg-white rounded-3xl p-6 border border-cream-200 card-shadow flex flex-col justify-between gap-4';

        card.innerHTML = `
            <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                    <span class="text-xs font-bold bg-burgundy-100 text-burgundy-700 px-3 py-1 rounded-full">${ep.tag}</span>
                    <button type="button" onclick="copyEpisodeTranscript(${ep.id})" class="text-xs font-bold text-burgundy-600 hover:text-burgundy-800 flex items-center gap-1 bg-cream-100 px-2.5 py-1 rounded-lg transition">
                        <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                        <span>نسخ النص</span>
                    </button>
                </div>
                <h3 class="font-bold text-lg sm:text-xl text-burgundy-800 mb-3">${ep.title}</h3>

                <div id="podcast-player-slot-${ep.id}">
                    ${buildEmbeddedPlayerHtml(ep.id, rawUrl, `0:00 / ${ep.duration}`)}
                </div>

                <div class="flex gap-1.5 mt-3 mb-3">
                    <input type="text" id="podcast-url-input-${ep.id}" value="${rawUrl}" placeholder="مسار الملف مثل: audio/audio-ep1.mp3" dir="ltr" class="w-full px-3 py-2 rounded-xl bg-cream-50 border border-cream-300 text-xs focus:outline-hidden focus:border-burgundy-500">
                    <button type="button" onclick="applyEpisodeAudioUrl(${ep.id})" class="bg-burgundy-700 hover:bg-burgundy-800 text-white px-3 py-2 rounded-xl text-xs font-bold shrink-0 transition">حفظ</button>
                </div>
            </div>

            <div class="border-t border-cream-100 pt-3">
                <button type="button" onclick="toggleTranscript(${ep.id})" class="w-full text-right text-xs font-bold text-burgundy-700 hover:text-burgundy-900 flex items-center justify-between py-1">
                    <span>عرض / إخفاء نص الحلقة</span>
                    <span id="transcript-arrow-${ep.id}">▼</span>
                </button>
                <div id="transcript-box-${ep.id}" class="hidden mt-2 p-4 rounded-2xl bg-cream-50 border border-cream-200 text-xs sm:text-sm text-stone-700 leading-loose whitespace-pre-line">${ep.transcript}</div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function applyEpisodeAudioUrl(epId) {
    const input = document.getElementById(`podcast-url-input-${epId}`);
    const slot = document.getElementById(`podcast-player-slot-${epId}`);
    const ep = PODCAST_EPISODES.find((item) => item.id === epId);
    if (!input || !slot) return;
    const rawUrl = input.value.trim();
    saveAudioUrlForEpisode(epId, rawUrl);
    slot.innerHTML = buildEmbeddedPlayerHtml(epId, rawUrl, `0:00 / ${ep ? ep.duration : '0:00'}`);
    showToast(rawUrl ? 'تم تحديث مسار الحلقة داخل الصفحة' : 'تم تفريغ مسار الحلقة');
}

function toggleTranscript(epId) {
    const box = document.getElementById(`transcript-box-${epId}`);
    const arrow = document.getElementById(`transcript-arrow-${epId}`);
    if (!box || !arrow) return;
    const isHidden = box.classList.contains('hidden');
    box.classList.toggle('hidden');
    arrow.textContent = isHidden ? '▲' : '▼';
}

async function copyEpisodeTranscript(epId) {
    const ep = PODCAST_EPISODES.find((item) => item.id === epId);
    if (!ep) return;
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(ep.transcript);
        } else {
            const temp = document.createElement('textarea');
            temp.value = ep.transcript;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
        }
        showToast(`تم نسخ نص ${ep.tag}`);
    } catch {
        showToast('تعذر النسخ تلقائياً');
    }
}

let lastFocusedElement = null;

function renderInitiatives() {
    const grid = document.getElementById('initiatives-grid');
    if (!grid) return;
    grid.innerHTML = '';

    INITIATIVES_DATA.forEach((item, index) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'text-right bg-white rounded-3xl p-6 border border-cream-200 card-shadow card-hover flex flex-col justify-between focus:outline-hidden focus:ring-2 focus:ring-burgundy-500';
        card.innerHTML = `
            <div>
                <div class="w-12 h-12 rounded-2xl ${item.tone} flex items-center justify-center mb-4">
                    <i data-lucide="${item.icon}" class="w-6 h-6"></i>
                </div>
                <h3 class="font-bold text-xl text-burgundy-800 mb-2"></h3>
                <p class="text-stone-600 text-sm leading-relaxed"></p>
            </div>
            <div class="mt-6 pt-4 border-t border-cream-100 flex items-center justify-between text-xs font-bold text-burgundy-600">
                <span>اضغطي للتفاصيل</span>
                <span>←</span>
            </div>
        `;
        card.querySelector('h3').textContent = item.title;
        card.querySelector('p').textContent = item.summary;
        card.addEventListener('click', () => openInitiativeModal(index));
        grid.appendChild(card);
    });
}

function openInitiativeModal(index) {
    const item = INITIATIVES_DATA[index];
    if (!item) return;
    lastFocusedElement = document.activeElement;
    document.getElementById('modal-tag').textContent = item.tag;
    document.getElementById('modal-title').textContent = item.title;
    document.getElementById('modal-desc').textContent = item.desc;

    const goalsList = document.getElementById('modal-goals');
    goalsList.innerHTML = '';
    item.goals.forEach((goal) => {
        const li = document.createElement('li');
        li.textContent = goal;
        goalsList.appendChild(li);
    });

    document.getElementById('initiative-modal').classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
}

function closeInitiativeModal() {
    document.getElementById('initiative-modal').classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
    }
}

function handleModalBackdropClick(event) {
    if (event.target.id === 'initiative-modal') closeInitiativeModal();
}

function getGratitudeCards() {
    try {
        const saved = localStorage.getItem(STORAGE_KEYS.gratitude);
        if (!saved) return [...DEFAULT_GRATITUDE_CARDS];
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) && parsed.length ? parsed : [...DEFAULT_GRATITUDE_CARDS];
    } catch {
        return [...DEFAULT_GRATITUDE_CARDS];
    }
}

function saveGratitudeCards(cards) {
    try {
        localStorage.setItem(STORAGE_KEYS.gratitude, JSON.stringify(cards));
    } catch {}
}

function renderGratitudeCards() {
    const container = document.getElementById('gratitude-cards-container');
    if (!container) return;
    const cards = getGratitudeCards();
    container.innerHTML = '';

    cards.forEach((item) => {
        const card = document.createElement('article');
        card.className = `bg-white p-5 rounded-2xl border ${item.isCustom ? 'border-burgundy-300' : 'border-cream-200'} card-shadow flex flex-col justify-between`;

        const header = document.createElement('div');
        header.className = 'flex items-center justify-between gap-2 mb-3';

        const nameSpan = document.createElement('span');
        nameSpan.className = 'font-bold text-sm text-burgundy-800';
        nameSpan.textContent = item.name;

        const metaGroup = document.createElement('div');
        metaGroup.className = 'flex items-center gap-1.5 shrink-0';

        const roleSpan = document.createElement('span');
        roleSpan.className = `text-xs ${item.isCustom ? 'bg-burgundy-100 text-burgundy-700 font-bold' : 'bg-burgundy-50 text-burgundy-600 font-medium'} px-2.5 py-0.5 rounded-full`;
        roleSpan.textContent = item.role;
        metaGroup.appendChild(roleSpan);

        if (item.isCustom) {
            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.title = 'حذف البصمة';
            delBtn.setAttribute('aria-label', `حذف بصمة ${item.name}`);
            delBtn.className = 'text-stone-400 hover:text-rose-600 text-xs px-1.5 py-0.5 rounded transition';
            delBtn.textContent = '✕';
            delBtn.addEventListener('click', () => removeGratitudeCard(item.id));
            metaGroup.appendChild(delBtn);
        }

        header.append(nameSpan, metaGroup);

        const msgP = document.createElement('p');
        msgP.className = 'text-stone-600 text-sm leading-relaxed';
        msgP.textContent = item.message;

        card.append(header, msgP);
        container.appendChild(card);
    });
}

function addGratitudeCard(event) {
    if (event) event.preventDefault();
    const nameInput = document.getElementById('sender-name');
    const roleInput = document.getElementById('sender-role');
    const msgInput = document.getElementById('sender-message');

    const name = nameInput.value.trim();
    const role = roleInput.value;
    const message = msgInput.value.trim();

    if (!name || !message) {
        showToast('لطفاً اكتبي الاسم والرسالة أولاً 🌸');
        return;
    }

    const cards = getGratitudeCards();
    cards.unshift({
        id: `custom-${Date.now()}`,
        name,
        role,
        message,
        isCustom: true
    });
    saveGratitudeCards(cards);
    renderGratitudeCards();

    nameInput.value = '';
    msgInput.value = '';

    const nextCount = getCounterValue() + 1;
    try {
        localStorage.setItem(STORAGE_KEYS.counter, String(nextCount));
    } catch {}
    updateCounterDisplay(nextCount);

    if (typeof confetti === 'function') {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    }
    showToast('تم تثبيت بصمتكِ الجميلة على الحائط! 💌');
}

function removeGratitudeCard(id) {
    const updated = getGratitudeCards().filter((c) => c.id !== id);
    saveGratitudeCards(updated);
    renderGratitudeCards();
    showToast('تم حذف البصمة بنجاح');
}

function getSavedQuizResult() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.quizResult) || 'null');
    } catch {
        return null;
    }
}

function initCertificatePage() {
    if (!document.getElementById('certificate-preview')) return;

    const params = new URLSearchParams(window.location.search);
    const savedQuiz = getSavedQuizResult();
    const isExcellenceQualified =
        params.get('mode') === 'excellence' &&
        savedQuiz &&
        Number(savedQuiz.score) >= 46;

    const typeSelect = document.getElementById('cert-type-input');
    const statusBox = document.getElementById('cert-eligibility-status');

    if (isExcellenceQualified) {
        typeSelect.value = 'excellence';
        statusBox.className = 'p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold mb-4';
        statusBox.textContent = `مؤهلة لشهادة التفوق: حققتِ تقدير (ممتاز) بدرجة ${savedQuiz.score} من ${savedQuiz.maxScore}.`;
    } else if (savedQuiz && !savedQuiz.canClaimCertificate) {
        if (typeSelect.value === 'excellence') typeSelect.value = 'visitor';
        statusBox.className = 'p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold mb-4';
        statusBox.textContent = `تقديركِ الأخير في التحدي: (${savedQuiz.tierLabel}) بدرجة ${savedQuiz.score}/${savedQuiz.maxScore}. شهادة التفوق مخصصة لتقدير (ممتاز: 46–60 درجة).`;
    } else {
        if (typeSelect.value === 'excellence') typeSelect.value = 'visitor';
        statusBox.className = 'p-3.5 rounded-2xl bg-cream-100 border border-cream-300 text-burgundy-800 text-xs font-medium mb-4';
        statusBox.textContent = 'تُمنح شهادة التفوق تلقائياً عند تحقيق تقدير (ممتاز: 46 إلى 60 درجة) في تحدي الإعراب.';
    }

    updateCertificate();
}

function updateCertificate() {
    const nameEl = document.getElementById('cert-name-input');
    const typeEl = document.getElementById('cert-type-input');
    const scoreBadgeEl = document.getElementById('cert-score-badge');
    if (!nameEl || !typeEl) return;

    const nameVal = nameEl.value.trim();
    const typeVal = typeEl.value;
    const savedQuiz = getSavedQuizResult();
    const hasExcellence = savedQuiz && Number(savedQuiz.score) >= 46;

    let title = 'بطاقة ترحيب وتقدير';
    let body = 'نسعد بزيارتكم الكريمة لمنصة إشراقة اللغة والمبادرات التربوية، شاكرين لكم دعمكم وتشجيعكم الدائم.';
    let badgeText = '';

    if (typeVal === 'excellence') {
        if (hasExcellence) {
            title = 'شهادة تفوق وتميز لغوي';
            body = `وذلك نظير تحقيق تقدير (ممتاز) بدرجة (${savedQuiz.score} من ${savedQuiz.maxScore}) في تحدي الإعراب واللغويات، متمنين لها دوام التوفيق والنجاح.`;
            badgeText = `تقدير ممتاز • ${savedQuiz.score} / ${savedQuiz.maxScore}`;
        } else {
            typeEl.value = 'visitor';
            showToast('شهادة التفوق مخصصة لتقدير ممتاز (46 إلى 60 درجة) فقط');
        }
    } else if (typeVal === 'initiative') {
        title = 'شهادة شكر وتقدير';
        body = 'تقديراً لمشاركتها الفاعلة وعطائها المميز في المبادرات التربوية والقيمية، وإسهامها في نشر الأثر الإيجابي.';
    } else if (typeVal === 'gratitude') {
        title = 'بطاقة شكر وامتنان';
        body = 'تقديراً لاهتمامكِ وتعاونكِ المثمر في دعم المسيرة التعليمية، فبكم يكتمل النجاح وتزدهر الأجيال.';
    }

    document.getElementById('cert-name-display').textContent = nameVal || 'المبدعة المتألقة';
    document.getElementById('cert-title-display').textContent = title;
    document.getElementById('cert-body-display').textContent = body;

    if (scoreBadgeEl) {
        if (badgeText) {
            scoreBadgeEl.textContent = badgeText;
            scoreBadgeEl.classList.remove('hidden');
        } else {
            scoreBadgeEl.classList.add('hidden');
        }
    }
}

function celebrateCertificate() {
    const nameVal = document.getElementById('cert-name-input').value.trim();
    if (!nameVal) {
        showToast('اكتبي الاسم أولاً لتظهر البطاقة باسمكِ ✨');
        return;
    }
    if (typeof confetti === 'function') {
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    }
    showToast('تم اعتماد البطاقة! يمكنكِ تحميلها أو حفظها الآن 🏆');
}

async function downloadCertificateImage() {
    const certElement = document.getElementById('certificate-preview');
    const btn = document.getElementById('download-cert-btn');
    if (!certElement || typeof html2canvas !== 'function') {
        showToast('يمكنكِ حفظ البطاقة عبر التقاط صورة للشاشة');
        return;
    }

    try {
        btn.disabled = true;
        showToast('جاري تجهيز البطاقة للتحميل...');
        const canvas = await html2canvas(certElement, {
            scale: 2,
            useCORS: true,
            backgroundColor: '#FDFBF7'
        });
        const link = document.createElement('a');
        const safeName = (document.getElementById('cert-name-input').value.trim() || 'بطاقة-شكر')
            .replace(/[^\p{L}\p{N}_-]+/gu, '-');
        link.download = `إشراقة-اللغة-${safeName}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        showToast('تم تحميل البطاقة بنجاح! 🎉');
    } catch {
        showToast('تعذر التحميل المباشر، يمكنكِ حفظها بلقطة شاشة');
    } finally {
        btn.disabled = false;
    }
}

function bootPage(activePage) {
    renderSharedShell(activePage);
    setDynamicDates();
    updateCounterDisplay(getCounterValue());

    if (activePage === 'quiz') initQuizPage();
    if (activePage === 'podcast') renderPodcastEpisodes();
    if (activePage === 'initiatives') renderInitiatives();
    if (activePage === 'gratitude') renderGratitudeCards();
    if (activePage === 'certificate') initCertificatePage();

    document.addEventListener('click', (e) => {
        const dropdown = document.getElementById('app-menu-dropdown');
        const toggleBtn = document.getElementById('app-menu-toggle');
        if (!dropdown || !toggleBtn) return;
        if (!dropdown.contains(e.target) && !toggleBtn.contains(e.target)) {
            toggleAppDropdown(true);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            toggleAppDropdown(true);
            const modal = document.getElementById('initiative-modal');
            if (modal && !modal.classList.contains('hidden')) {
                closeInitiativeModal();
            }
        }
    });

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
    }
}
