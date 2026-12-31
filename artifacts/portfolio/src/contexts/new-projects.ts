import type { Project } from "./portfolio-data";

/**
 * Projects added in late Dec 2026. The same rows are inserted by
 * supabase/migrations/20261228090000_new_projects_and_bio.sql.
 * shortcut: shown from code while that migration is not applied yet, so the
 * preview can show them; delete this file and its use in PortfolioContext once
 * the migration has run (until then these replace any row with the same slug).
 */
export const newProjects: Project[] = [
  {
    id: "new-sanad",
    slug: "sanad-web",
    status: "live",
    isPublished: true,
    sortOrder: 3,
    title: "Sanad",
    titleAr: "سند",
    category: "Web",
    tags: ["React", "Supabase", "PostgreSQL"],
    imageUrl: "/projects/sanad/web-welcome.webp",
    images: ["/projects/sanad/web-welcome.webp", "/projects/sanad/web-app.webp", "/projects/sanad/banner.webp"],
    liveUrl: "https://sanad-daraa.netlify.app",
    description: `The digital gateway for Quranic study-circle paperwork at the Daraa Directorate of Awqaf. It turns ten paper forms into tracked, numbered, printable transactions. Its Android app is shown as a project of its own.

What it does
• Ten forms, from opening a circle to trips, competitions and complaints, each with its own fields
• Automatic reference numbers like ACT-26-034 that never collide, even after a delete
• An official A4 letter with the state letterhead, signature blocks and ornaments, printed straight from the request
• WhatsApp follow-up with a message for each status, and confidential complaints that hide the sender from supervisors
• Quran certificates issued in batches, each with a QR code anyone can check against the directorate's record
• Arabic-first, right to left, light and dark, with tables that turn into cards on a phone

Under the hood
• React 19 and Supabase: PostgreSQL, Auth with two-factor sign-in, Storage and Realtime
• Every permission enforced by Row Level Security in the database, with policy tests in CI
• A download page for the Android app, with one build for current phones and one for older phones`,
    descriptionAr: `البوابة الرقمية لمعاملات الحلقات القرآنية في مديرية أوقاف درعا. تحوّل عشر استمارات ورقية إلى معاملات مرقّمة تُتابع وتُطبع. وتطبيق الأندرويد معروض كمشروع مستقل.

ما تقدّمه
• عشر استمارات، من افتتاح حلقة إلى الرحلات والمسابقات والشكاوى، لكلٍّ حقولها
• أرقام مرجعية تلقائية مثل ACT-26-034 لا تتكرر أبدًا، حتى بعد الحذف
• كتاب رسمي A4 بترويسة الدولة وخانات التوقيع والزخرفة، يُطبع مباشرة من الطلب
• متابعة عبر واتساب برسالة لكل حالة، وشكاوى سرية تُخفي اسم مقدّمها عن المشرفين
• شهادات حفظ تُصدر دفعة واحدة، لكلٍّ رمز QR يتحقق منه أي أحد من سجل المديرية
• عربية أولًا، من اليمين لليسار، بوضع فاتح وداكن، وجداول تصير بطاقات على الجوال

من الداخل
• React 19 وSupabase: قاعدة PostgreSQL، ودخول بتحقق ثنائي، وتخزين، وتحديث لحظي
• كل صلاحية مفروضة بـ Row Level Security داخل القاعدة، مع اختبارات للسياسات في CI
• صفحة لتحميل تطبيق الأندرويد، بنسخة للجوالات الحديثة ونسخة للجوالات القديمة`,
    role: "Sole developer: web portal and database",
    roleAr: "المطوّر الوحيد: البوابة وقاعدة البيانات",
    problem:
      "Every activity, trip or new circle needed a paper form carried between the mosque, the sector supervisor and the department, with no way to know where a request stood.",
    problemAr:
      "كل نشاط أو رحلة أو حلقة جديدة كان يحتاج استمارة ورقية تنتقل بين المسجد ومشرف القطاع والدائرة، دون أي طريقة لمعرفة أين وصل الطلب.",
    decision:
      "One schema file per form feeds the creation form, the detail view and the printed letter, so adding a field changes all three at once.",
    decisionAr:
      "ملف واحد لكل استمارة يغذّي نموذج الإنشاء وعرض التفاصيل والكتاب المطبوع، فإضافة حقل تغيّر الثلاثة معًا.",
  },
  {
    id: "new-sanad-app",
    slug: "sanad-app",
    status: "live",
    isPublished: true,
    sortOrder: 3,
    title: "Sanad app",
    titleAr: "تطبيق سند",
    category: "Mobile",
    tags: ["Flutter", "Dart", "Android"],
    imageUrl: "/projects/sanad/splash.webp",
    images: [
      "/projects/sanad/splash.webp",
      "/projects/sanad/welcome.webp",
      "/projects/sanad/home.webp",
      "/projects/sanad/honor.webp",
      "/projects/sanad/transactions.webp",
      "/projects/sanad/login.webp",
      "/projects/sanad/activate.webp",
      "/projects/sanad/register.webp",
      "/projects/sanad/profile.webp",
    ],
    androidUrl: "https://sanad-daraa.netlify.app/app",
    githubUrl: "https://github.com/0Ahmad0/sanad-app",
    description: `The Android app of Sanad, the Quranic study-circle portal of the Daraa Directorate of Awqaf, for circle supervisors, women's outreach supervisors and citizens. It installs straight from the portal, with no store.

What it does
• Submit a request and follow it until the decision
• A notification on the phone when something new arrives
• The directorate's news and surveys in one place
• Track a request by its reference number, with no account
• Check a certificate by scanning its QR code, with no account

Installing
• A direct download from the portal, with one build for current 64-bit phones and one for older 32-bit phones
• Android 7 or newer, and a new version installs over the old one`,
    descriptionAr: `تطبيق الأندرويد لسند، بوابة معاملات الحلقات القرآنية في مديرية أوقاف درعا، لمشرفي الحلقات ومشرفات الدعوة النسائية والمواطنين. يُحمَّل مباشرة من البوابة، بلا متجر.

ما يقدّمه
• تقديم الطلب ومتابعة حالته حتى صدور القرار
• إشعار على الجوال عند وصول جديد
• أخبار المديرية واستبياناتها في مكان واحد
• تتبّع طلب برقمه المرجعي، بلا حساب
• التحقق من شهادة بمسح رمز QR، بلا حساب

التثبيت
• تحميل مباشر من البوابة، بنسخة للجوالات الحديثة 64-bit ونسخة للجوالات القديمة 32-bit
• أندرويد 7 أو أحدث، والنسخة الجديدة تُثبَّت فوق القديمة`,
    role: "Sole developer: the Flutter app, its releases and the download page",
    roleAr: "المطوّر الوحيد: تطبيق Flutter وإصداراته وصفحة التحميل",
    problem:
      "Supervisors and citizens follow their requests from their phones, many of them older Android phones, and the app had to reach them without a store listing.",
    problemAr:
      "المشرفون والمواطنون يتابعون طلباتهم من جوالاتهم، وكثير منها جوالات أندرويد قديمة، وكان على التطبيق أن يصلهم بلا متجر.",
    decision:
      "Two builds from one release, one for 64-bit phones and one for older 32-bit phones, linked from a download page on the portal that tells people which one to pick.",
    decisionAr:
      "نسختان من إصدار واحد، واحدة لجوالات 64-bit وواحدة للجوالات القديمة 32-bit، على صفحة تحميل في البوابة تقول لكل شخص أيهما يختار.",
  },

  {
    id: "new-mahjooz",
    slug: "mahjooz",
    status: "live",
    isPublished: true,
    sortOrder: 2,
    title: "Mahjooz",
    titleAr: "محجوز",
    category: "Mobile",
    tags: ["Flutter", "Go", "PostgreSQL", "Dart"],
    imageUrl: "/projects/mahjooz/seats.webp",
    images: [
      "/projects/mahjooz/home.webp",
      "/projects/mahjooz/seats.webp",
      "/projects/mahjooz/ticket.webp",
      "/projects/mahjooz/booking.webp",
      "/projects/mahjooz/profile.webp",
    ],
    description: `Pullman seat booking between Daraa and Damascus: the passenger sees the bus from the inside, picks a seat and pays cash at the bus. Passenger and company staff share one app.

What the passenger gets
• A seat map of the real bus, with free, taken and chosen seats
• Up to five seats in one booking, held for five minutes while they finish
• A ticket on the phone, a confirm button an hour before the trip, and a cancel button
• No account: name and number are kept on the phone

What the staff get
• The company's open trips, with every passenger and seat
• Phone and garage sales entered in seconds, so the seat map is always true
• Confirm, mark as arrived and paid, or free the seat of someone who never confirmed

Built as a Flutter app with a Go and PostgreSQL server that enforces the same booking rules, tested on both sides, with Android builds from GitHub Actions.`,
    descriptionAr: `حجز مقاعد البولمان بين درعا ودمشق: يرى الراكب الباص من الداخل، يختار مقعده، ويدفع نقدًا عند الباص. الراكب وموظف الشركة في تطبيق واحد.

ما يحصل عليه الراكب
• خريطة مقاعد للباص الحقيقي، فيها الفارغ والمحجوز واختياره
• حتى خمسة مقاعد في حجز واحد، محفوظة له خمس دقائق حتى يُكمل
• تذكرة على الجوال، وتأكيد الحضور قبل الرحلة بساعة، وزر للإلغاء
• بلا حساب: الاسم والرقم يُحفظان على جواله

ما يحصل عليه الموظف
• رحلات شركته المفتوحة، بكل راكب ومقعده
• تسجيل حجوزات الهاتف والكراج بثوانٍ، فتبقى خريطة المقاعد صحيحة دائمًا
• تأكيد الحضور، وتسجيل الوصول والدفع، وتحرير مقعد من لم يؤكد

مبني بتطبيق Flutter وسيرفر Go مع PostgreSQL يطبّق قواعد الحجز نفسها، مع اختبارات للطرفين وبناء ملفات أندرويد على GitHub Actions.`,
    role: "Product, design and the whole build: Flutter app and Go server",
    roleAr: "الفكرة والتصميم والبناء كاملًا: تطبيق Flutter وسيرفر Go",
    problem:
      "Today a passenger phones the company, gives a name, and only learns at the garage whether a seat is really free. Staff juggle phone bookings and walk-ins on paper, and no-shows leave seats empty.",
    problemAr:
      "اليوم يتصل الراكب بالشركة ويعطي اسمه، ولا يعرف إلا عند الكراج إن كان المقعد فعلًا فارغًا. والموظف يوفّق بين حجوزات الهاتف والحضور المباشر على الورق، ومن لا يحضر يترك مقعده فارغًا.",
    decision:
      "No passenger accounts: a booking returns a private token, so booking takes one screen. When someone picks the seat next to a stranger, the app asks whether they travel together instead of blocking the seat, and three no-shows pause app bookings for 30 days, while the garage still sells to them.",
    decisionAr:
      "بلا حسابات للركاب: الحجز يعيد رمزًا خاصًا، فيتم بشاشة واحدة. وحين يختار أحدهم مقعدًا بجانب غريب، يسأله التطبيق إن كانا مسافرين معًا بدل منع المقعد، وثلاث غيابات توقف الحجز من التطبيق 30 يومًا، ويبقى الشراء من الكراج متاحًا.",
  },
  {
    id: "new-khamseen",
    slug: "khamseen",
    status: "live",
    isPublished: true,
    sortOrder: 3,
    title: "Khamseen",
    titleAr: "خمسين",
    category: "Mobile",
    tags: ["Flutter", "Supabase", "Firebase", "PostgreSQL"],
    imageUrl: "/projects/khamseen/cast.webp",
    images: [
      "/projects/khamseen/title.webp",
      "/projects/khamseen/exam.webp",
      "/projects/khamseen/survival.webp",
      "/projects/khamseen/home.webp",
      "/projects/khamseen/duel.webp",
      "/projects/khamseen/training.webp",
      "/projects/khamseen/heroes.webp",
      "/projects/khamseen/challenge.webp",
      "/projects/khamseen/race.webp",
      "/projects/khamseen/explain.webp",
      "/projects/khamseen/mistakes.webp",
      "/projects/khamseen/quiz.webp",
      "/projects/khamseen/race-question.webp",
      "/projects/khamseen/survival-intro.webp",
      "/projects/khamseen/survival-result.webp",
      "/projects/khamseen/wrong-explain.webp",
      "/projects/khamseen/rules.webp",
      "/projects/khamseen/daily.webp",
      "/projects/khamseen/exam-grid.webp",
      "/projects/khamseen/invite.webp",
      "/projects/khamseen/theme.webp",
      "/projects/khamseen/name.webp",
      "/projects/khamseen/language.webp",
      "/projects/khamseen/lantern.webp",
      "/projects/khamseen/settings.webp",
      "/projects/khamseen/cast.webp",
    ],
    description: `An Android game for practising the English exam of the Syrian Virtual University's master's programmes. Unofficial, and built to make revision feel like play.

What's inside
• 985 exam-style questions, each with a short explanation of the rule behind the answer
• A journey of 100 stations across four levels, from basic to past exam papers
• Race, survival and a timed mock exam with a question grid and a score
• Training by skill that names your weakest one, and a mistakes list that clears a question after two right answers in a row
• Two players over one phone, each taking half the screen
• Online duels against a friend, with an invite that rings their phone
• A cast of 3D characters, with their own voices and music

The online duel runs on Supabase: anonymous sign-in, a Postgres game server with its own tests, and an Edge Function that sends Firebase push invites. The answer key lives on the server, so a duel can't be won by reading the app.`,
    descriptionAr: `لعبة أندرويد للتدرّب على امتحان اللغة الإنكليزية لبرامج الماجستير في الجامعة الافتراضية السورية. غير رسمية، وهدفها أن تصير المراجعة لعبًا.

ما فيها
• 985 سؤالًا بأسلوب الامتحان، ولكل سؤال شرح قصير للقاعدة وراء الجواب
• رحلة من 100 محطة على أربعة مستويات، من الأساسي حتى أسئلة الدورات السابقة
• سباق، وبقاء، وامتحان تجريبي بوقت وشبكة أسئلة ونتيجة
• تدريب حسب المهارة يسمّي أضعف مهارة عندك، وقائمة أخطاء يخرج منها السؤال بعد إجابتين صحيحتين متتاليتين
• لاعبان على جوال واحد، لكلٍّ نصف الشاشة
• تحدٍّ أونلاين مع صديق، بدعوة يرنّ لها جواله
• شخصيات ثلاثية الأبعاد بأصواتها وموسيقاها

التحدي الأونلاين مبني على Supabase: دخول مجهول، وخادم لعبة على Postgres باختباراته، ودالة Edge ترسل دعوات Firebase. ومفتاح الإجابات على الخادم، فلا يُكسب التحدي بقراءة التطبيق.`,
    role: "Game design, content pipeline, Flutter app and the Supabase duel server",
    roleAr: "تصميم اللعبة، وتجهيز الأسئلة، وتطبيق Flutter، وخادم التحدي على Supabase",
    problem:
      "Students revise from photocopied notes of past questions: hundreds of pages, no explanations, and nothing that tells them which rules they keep getting wrong.",
    problemAr:
      "يراجع الطلاب من نوطات مصوّرة لأسئلة سابقة: مئات الصفحات، بلا شرح، ولا شيء يخبرهم أي القواعد يخطئون فيها مرة بعد مرة.",
    decision:
      "Every question was cleaned up and tagged by skill with a tool script, so the game can explain each answer and send players back to the rules they miss. The duel is scored on the server, never in the app.",
    decisionAr:
      "نظّفتُ كل سؤال وصنّفته حسب المهارة بسكربت، فتشرح اللعبة كل جواب وتعيد اللاعب إلى القواعد التي يخطئ فيها. ونتيجة التحدي تُحسب على الخادم، لا في التطبيق.",
  },
  {
    id: "new-layali-aden",
    slug: "layali-aden",
    status: "live",
    isPublished: true,
    sortOrder: 4,
    title: "Layali Aden Mandi",
    titleAr: "مندي ليالي عدن",
    category: "Web",
    tags: ["JavaScript", "WebGL", "CSS"],
    imageUrl: "/projects/layali-aden/hero.webp",
    images: ["/projects/layali-aden/hero.webp", "/projects/layali-aden/menu.webp"],
    liveUrl: "https://0ahmad0.github.io/layali-aden/",
    githubUrl: "https://github.com/0Ahmad0/layali-aden",
    description: `The website of a Yemeni mandi restaurant in Ashrafiyat Sahnaya, near Damascus, written in the local dialect it speaks to: "No need to travel to Yemen."

What's on it
• A tray of mandi that greets you through real fire, drawn live with a WebGL shader
• The menu as trays that turn as they scroll in, with prices in the new Syrian pound
• The way to the shop, a map link, and one-tap WhatsApp and calls
• Open Graph cards, so a shared link shows the dish

The owner changes prices himself from a small admin page that saves straight to GitHub. There is no server or database to run or pay for, and the menu still works if the prices fail to load.`,
    descriptionAr: `موقع مطعم مندي يمني في أشرفية صحنايا بريف دمشق، مكتوب باللهجة التي يكلّم بها زبائنه: «مانك بحاجة تسافر لليمن».

ما فيه
• صينية مندي تستقبلك بنار حقيقية، مرسومة مباشرة بـ WebGL shader
• المنيو صوانٍ تدور حين تظهر، بالأسعار بالليرة السورية الجديدة
• الطريق إلى المحل، ورابط الخريطة، وواتساب واتصال بلمسة واحدة
• بطاقات Open Graph، فيظهر الطبق حين يُشارك الرابط

صاحب المطعم يعدّل الأسعار بنفسه من صفحة إدارة صغيرة تحفظ مباشرة على GitHub. لا خادم ولا قاعدة بيانات تحتاج تشغيلًا أو دفعًا، والمنيو يعمل حتى لو تعذّر تحميل الأسعار.`,
    role: "Design, copy and development",
    roleAr: "التصميم والنصوص والتطوير",
    problem:
      "A busy local restaurant whose customers find it on Facebook and by word of mouth, with no page that shows the food, the prices and the way there in one place.",
    problemAr:
      "مطعم شعبي مزدحم يجده زبائنه على فيسبوك ومن الناس، بلا صفحة تجمع الأكل والأسعار والطريق في مكان واحد.",
    decision:
      "A static site with prices in one JSON file: the owner edits them from his phone through the GitHub API, so the site costs nothing to host and never goes stale.",
    decisionAr:
      "موقع ثابت والأسعار في ملف JSON واحد: يعدّلها صاحب المطعم من جواله عبر GitHub API، فلا يكلّف الموقع شيئًا ولا تتقادم أسعاره.",
  },
  {
    id: "new-nuqta",
    slug: "nuqta",
    status: "live",
    isPublished: true,
    sortOrder: 5,
    title: "Nuqta",
    titleAr: "نُقطة",
    category: "Web",
    tags: ["Astro", "GSAP", "Lenis", "TypeScript"],
    imageUrl: "/projects/nuqta/hero.webp",
    images: ["/projects/nuqta/hero.webp"],
    liveUrl: "https://0ahmad0.github.io/nuqta/",
    githubUrl: "https://github.com/0Ahmad0/nuqta",
    description: `Nuqta is a small team that coaches university students in Saudi Arabia and the Gulf through their tech projects: picking the idea, reviewing code, and building it together, documented, on a written schedule.

What the site does
• A hero deck of real projects you can swipe, drag or turn with the arrow keys
• Services, past work with its own case pages, student projects and client reviews
• The team, each with their role and a direct WhatsApp line
• Every enquiry opens WhatsApp with a message already written, so the site collects no student data

All content lives in JSON validated at build time, so a missing field fails the build with its name, and a Postgres schema mirrors it field for field for a later move to a database. Motion follows strict rules: transform and opacity only, nothing animating off screen, and none at all with reduced motion.`,
    descriptionAr: `نُقطة فريق صغير يرافق طلاب الجامعات في السعودية والخليج في مشاريعهم التقنية: اختيار الفكرة، ومراجعة الكود، والبناء معهم موثّقًا وبموعد مكتوب.

ما يقدّمه الموقع
• مجموعة بطاقات لمشاريع حقيقية في الواجهة، تُسحب باليد أو تُقلب بالأسهم
• الخدمات، والأعمال بصفحة لكل مشروع، وأعمال الطلاب، وآراء العملاء
• الفريق، لكلٍّ دوره ورقم واتساب مباشر
• كل استفسار يفتح واتساب برسالة جاهزة، فلا يجمع الموقع أي بيانات عن الطلاب

كل المحتوى في ملفات JSON يُتحقق منها وقت البناء، فالحقل الناقص يوقف البناء باسمه، ومعها مخطط Postgres يطابقها حقلًا حقلًا للانتقال إلى قاعدة بيانات لاحقًا. والحركة بقواعد صارمة: transform وopacity فقط، ولا شيء يتحرك خارج الشاشة، ولا حركة أبدًا لمن يطلب تقليلها.`,
    role: "Part of the Nuqta team; designed and built the site",
    roleAr: "عضو في فريق نُقطة، صمّمت الموقع وبنيته",
    problem:
      "Students who need help with a graduation project usually find it through anonymous sellers who hand over code they can't explain. Nuqta needed a site that makes the opposite clear in seconds.",
    problemAr:
      "الطالب الذي يحتاج مساعدة في مشروع تخرجه يجدها غالبًا عند بائعين مجهولين يسلّمونه كودًا لا يستطيع شرحه. احتاجت نُقطة موقعًا يوضّح العكس في ثوانٍ.",
    decision:
      "Static Astro with typed content collections instead of a CMS: fast on any phone, nothing to maintain, and ready to read from Supabase at build time when the content grows.",
    decisionAr:
      "Astro ثابت مع مجموعات محتوى مضبوطة الأنواع بدل نظام إدارة محتوى: سريع على أي جوال، ولا شيء يحتاج صيانة، وجاهز للقراءة من Supabase وقت البناء حين يكبر المحتوى.",
  },
  {
    id: "new-wajhni",
    slug: "wajhni",
    status: "live",
    isPublished: true,
    sortOrder: 6,
    title: "Wajhni",
    titleAr: "وجهني",
    category: "Web",
    tags: ["Astro", "TypeScript", "CSS"],
    imageUrl: "/projects/wajhni/hero.webp",
    images: ["/projects/wajhni/hero.webp", "/projects/wajhni/calculator.webp"],
    liveUrl: "https://0ahmad0.github.io/Wajhni-Platform/",
    description: `The website of a working-capital financing platform for small and medium businesses in Saudi Arabia, built for a Saudi client. Its mobile app is shown as a project of its own.

What it does
• A clear path from the first message to a financing decision, in three steps
• An instalment calculator that splits the amount, cost and fees over the months
• Proof figures that appear only once the client confirms them, never as placeholders
• An animated hero and cards with a premium feel, on a fast static Astro build`,
    descriptionAr: `موقع منصّة لتمويل رأس المال العامل للمنشآت الصغيرة والمتوسطة في السعودية، لعميل سعودي. وتطبيق الجوال معروض كمشروع مستقل.

ما يقدّمه
• مسار واضح من أول رسالة حتى قرار التمويل، بثلاث خطوات
• حاسبة قسط تقسم المبلغ والتكلفة والرسوم على الأشهر
• أرقام الثقة تظهر فقط بعد أن يؤكدها العميل، لا كأرقام وهمية
• واجهة وبطاقات متحركة بإحساس فاخر، على بناء Astro ثابت وسريع`,
    role: "The website, from design to delivery",
    roleAr: "الموقع، من التصميم حتى التسليم",
    problem:
      "Business owners want to know quickly whether they qualify and what they would pay each month, before they share any documents.",
    problemAr:
      "صاحب المنشأة يريد أن يعرف بسرعة إن كان مؤهلًا وكم سيدفع كل شهر، قبل أن يشارك أي مستند.",
    decision:
      "Let the calculator answer the first question on the page itself, and keep the site static so it loads at once on any phone.",
    decisionAr:
      "ترك الحاسبة تجيب عن السؤال الأول في الصفحة نفسها، وإبقاء الموقع ثابتًا ليفتح فورًا على أي جوال.",
  },
  {
    id: "new-wajhni-app",
    slug: "wajhni-app",
    status: "live",
    isPublished: true,
    sortOrder: 6,
    title: "Wajhni app",
    titleAr: "تطبيق وجهني",
    category: "Mobile",
    tags: ["Flutter", "Riverpod", "Dart"],
    imageUrl: "/projects/wajhni/app-home.webp",
    images: [
      "/projects/wajhni/app-home.webp",
      "/projects/wajhni/app-request.webp",
      "/projects/wajhni/app-services.webp",
      "/projects/wajhni/app-contact.webp",
      "/projects/wajhni/app-steps.webp",
      "/projects/wajhni/app-how.webp",
    ],
    description: `The Android and iOS app of Wajhni, a working-capital financing platform for small and medium businesses in Saudi Arabia, built for a Saudi client.

What it does
• Business financing requests and personal consultations, step by step
• Requests saved to a Google Sheet through Apps Script, with duplicate and formula-injection checks
• An optional WhatsApp hand-off with the request details after saving
• Financing services, how it works and contact, all in Arabic and right to left

Under the hood
• Riverpod 3 with MVVM and a feature-first structure
• A design system of its own, shared with the website's look
• iOS builds uploaded to TestFlight from CI, without a Mac`,
    descriptionAr: `تطبيق Android وiOS لوجهني، منصّة تمويل رأس المال العامل للمنشآت الصغيرة والمتوسطة في السعودية، لعميل سعودي.

ما يقدّمه
• طلبات تمويل المنشآت والاستشارات الفردية، خطوة بخطوة
• الطلبات تُحفظ في Google Sheet عبر Apps Script، مع منع التكرار وحقن الصيغ
• تحويل اختياري إلى واتساب بتفاصيل الطلب بعد حفظه
• خدمات التمويل وطريقة العمل والتواصل، كلها بالعربية ومن اليمين لليسار

من الداخل
• Riverpod 3 بنمط MVVM وبنية حسب الميزات
• نظام تصميم خاص، بنفس هوية الموقع
• بناء iOS يُرفع إلى TestFlight من CI بلا جهاز Mac`,
    role: "The Flutter app, from design to delivery",
    roleAr: "تطبيق Flutter، من التصميم حتى التسليم",
    problem:
      "Business owners want to ask for financing from their phone, in a few steps, without an account or a long form.",
    problemAr:
      "صاحب المنشأة يريد طلب التمويل من جواله بخطوات قليلة، بلا حساب ولا نموذج طويل.",
    decision:
      "Start with no backend: requests land in a Google Sheet the client already knows how to use, so the app could launch without waiting for a server.",
    decisionAr:
      "البداية بلا خادم: الطلبات تصل إلى Google Sheet يعرف العميل استخدامه، فينطلق التطبيق دون انتظار خادم.",
  },
  {
    id: "new-raml",
    slug: "raml",
    status: "live",
    isPublished: true,
    sortOrder: 7,
    title: "Raml",
    titleAr: "رَمل",
    category: "Mobile",
    tags: ["Kotlin", "Jetpack Compose", "Hilt", "Room"],
    imageUrl: "/projects/raml/focus.webp",
    images: [
      "/projects/raml/stats.webp",
      "/projects/raml/focus.webp",
      "/projects/raml/sounds.webp",
      "/projects/raml/coral.webp",
      "/projects/raml/settings.webp",
      "/projects/raml/pearl.webp",
      "/projects/raml/break.webp",
    ],
    description: `An hourglass focus timer where every grain of sand is simulated. Raml is a Pomodoro timer built around a real object: a blown-glass hourglass on a turned-wood frame.

How it feels
• About 3,500 grains fall through the neck at exactly the rate the timer needs, pile into a cone and slide when you tilt the phone
• Turn the phone upside down to pause; when the sand runs out, the glass turns itself over for your break
• Rain, ocean, fireplace, summer night, wind and deep noise, all synthesized for the app and mixed to taste
• Today's focus, your streak and your week at a glance, in Arabic and English

Under the hood
• A granular physics solver in pure Kotlin, on its own thread and in step with the screen, with unit tests
• The sand is an honest clock: come back after minutes away and it fast-forwards to exactly where it would be
• A foreground service keeps time with the screen off, and state survives the app being killed
• No account, no ads, no tracking, and no internet permission at all

Jetpack Compose, Hilt, Room, DataStore, Media3 and Navigation 3, in a modular build with convention plugins.`,
    descriptionAr: `ساعة رملية للتركيز، كل حبة رمل فيها محسوبة بالفيزياء. رَمل مؤقّت بومودورو مبني حول شيء حقيقي: ساعة رملية من زجاج منفوخ على إطار خشب مخروط.

كيف تبدو
• نحو 3,500 حبة تنزل من العنق بالسرعة التي يحتاجها المؤقّت بالضبط، وتتكوّم هرمًا وتنزلق حين تميل الجوال
• اقلب الجوال لتوقف مؤقتًا، وحين ينتهي الرمل تنقلب الساعة وحدها لوقت الاستراحة
• مطر، وبحر، ومدفأة، وليلة صيف، وريح، وضجيج عميق، كلها مصنوعة للتطبيق وتُمزج على ذوقك
• تركيز اليوم، وأيامك المتتالية، وأسبوعك بنظرة واحدة، بالعربية والإنكليزية

من الداخل
• محاكي فيزياء للحبيبات بلغة Kotlin خالصة، في خيط مستقل ومتزامن مع الشاشة، باختبارات
• الرمل ساعة صادقة: ارجع بعد دقائق فيقفز إلى حيث يجب أن يكون تمامًا
• خدمة أمامية تحسب الوقت والشاشة مطفأة، والحالة تنجو إن أُغلق التطبيق
• لا حساب، ولا إعلانات، ولا تتبّع، ولا حتى إذن إنترنت

Jetpack Compose وHilt وRoom وDataStore وMedia3 وNavigation 3، في بناء مقسّم إلى وحدات مع convention plugins.`,
    role: "Solo: idea, physics, sound design and the Android app",
    roleAr: "وحدي: الفكرة، والفيزياء، وتصميم الصوت، وتطبيق أندرويد",
    problem:
      "Focus timers are a number counting down, easy to ignore. Raml makes time something you can see pile up and feel when you pick the phone up.",
    problemAr:
      "مؤقّتات التركيز رقم يعدّ تنازليًا، يسهل تجاهله. رَمل يجعل الوقت شيئًا تراه يتكوّم وتحسّه حين ترفع الجوال.",
    decision:
      "A metered valve ties the fallen sand to the timer's progress, so the simulation can look free while staying exact to the second.",
    decisionAr:
      "صمّام محسوب يربط الرمل النازل بتقدّم المؤقّت، فتبدو المحاكاة حرّة وتبقى دقيقة حتى الثانية.",
  },
  {
    id: "new-maksab",
    slug: "maksab-store",
    status: "live",
    isPublished: true,
    sortOrder: 2,
    title: "Maksab+",
    titleAr: "مكسب+",
    category: "Web",
    tags: ["Next.js", "PostgreSQL", "Prisma", "TypeScript"],
    imageUrl: "/projects/maksab/landing.webp",
    images: ["/projects/maksab/landing.webp"],
    liveUrl: "https://maksab.sa",
    description: `A multi-tenant loyalty platform for shops in Saudi Arabia. A merchant subscribes and gets a dashboard and a sign-up link of their own; their customers add a loyalty card straight to Apple Wallet or Google Wallet, with no app to install.

What it does
• Three loyalty programmes: points, stamps and memberships, with rules the merchant sets
• A card designer in the shop's own logo and colours, and a card that updates itself on the phone after every visit
• QR scanning at the till, customer segments, CSV import and Excel export
• Subscription payments through Moyasar, with renewal reminders by SMS
• Offers and automations that reach customers when they are due

Under the hood
• Next.js 16, TypeScript strict, PostgreSQL with Prisma 7 and self-hosted Better Auth
• Every shop's data isolated by Row Level Security in Postgres, checked by a test of seven attacks on that isolation
• The loyalty engine as pure functions: balances always round down, the ledger is append-only, money is stored as whole halalas
• Payment truth from the gateway's webhook, guarded so a retried webhook can never activate an account twice
• Deployed on its own server with Docker and Caddy, with backups and alerts`,
    descriptionAr: `منصة ولاء رقمية متعددة المتاجر في السعودية. يشترك التاجر فيحصل على لوحة تحكم ورابط تسجيل خاص به، ويضيف عملاؤه بطاقة الولاء مباشرة إلى Apple Wallet أو Google Wallet، بلا تطبيق يُحمَّل.

ما تقدّمه
• ثلاثة برامج ولاء: نقاط، وأختام، وعضوية، بقواعد يضبطها التاجر
• مصمم بطاقة بشعار المتجر وألوانه، وبطاقة تتحدّث وحدها على الجوال بعد كل زيارة
• مسح QR عند الدفع، وشرائح عملاء، واستيراد CSV وتصدير Excel
• دفع الاشتراك عبر Moyasar، مع تذكير بالتجديد برسالة SMS
• عروض وأتمتة تصل العملاء في وقتها

من الداخل
• Next.js 16 وTypeScript صارم، وPostgreSQL مع Prisma 7، ومصادقة Better Auth مستضافة ذاتيًا
• بيانات كل متجر معزولة بـ Row Level Security داخل Postgres، ويتحقق منها اختبار لسبع هجمات على العزل
• محرك الولاء دوال نقية: الرصيد يُقرَّب للأسفل دائمًا، والسجل لا يُعدَّل بل يُضاف إليه، والمبالغ أعداد صحيحة بالهللة
• حالة الدفع تُؤخذ من إشعار البوابة نفسه، ولا يمكن لإشعار مكرر أن يفعّل حسابًا مرتين
• منشورة على خادم خاص بـ Docker وCaddy، مع نسخ احتياطي وتنبيهات`,
    role: "Architecture and the whole build: platform, wallets, payments and deployment",
    roleAr: "المعمار والبناء كاملًا: المنصة، والمحافظ، والدفع، والنشر",
    problem:
      "Paper stamp cards get lost and loyalty apps are rarely installed, so most shops have no way to bring a customer back or know who their regulars are.",
    problemAr:
      "بطاقات الأختام الورقية تضيع وتطبيقات الولاء نادرًا ما تُحمَّل، فلا يملك أغلب أصحاب المتاجر وسيلة لإعادة العميل أو معرفة زبائنه الدائمين.",
    decision:
      "Put the card in the wallet the customer already has, and let Postgres itself keep every shop's data apart, so a query that forgets its filter returns nothing instead of another shop's customers.",
    decisionAr:
      "وضع البطاقة في المحفظة الموجودة أصلًا على جوال العميل، وترك Postgres نفسه يفصل بيانات كل متجر، فالاستعلام الذي ينسى شرطه يعيد صفر نتائج بدل عملاء متجر آخر.",
  },
  {
    id: "new-maeen",
    slug: "maeen-platform",
    status: "in_progress",
    isPublished: true,
    sortOrder: 5,
    title: "MAEEN",
    titleAr: "مَعين",
    category: "Web",
    tags: ["Next.js", "NestJS", "TypeScript", "Turborepo"],
    imageUrl: "/projects/maeen/landing.webp",
    images: ["/projects/maeen/landing.webp", "/projects/maeen/dashboard.webp", "/projects/maeen/recitations.webp"],
    liveUrl: "https://0ahmad0.github.io/maeen-platform/",
    githubUrl: "https://github.com/0Ahmad0/maeen-platform",
    description: `A multi-tenant SaaS platform for Quran institutes: students and branches, circles and schedules, attendance, memorisation and assessments, with dashboards for staff and a portal for guardians. Each institute keeps its own data, roles and brand.

Where it stands
• The foundation is built and tested: a pnpm and Turborepo monorepo, a NestJS 11 API on Fastify 5 under /api/v1, and a Next.js 16 web app
• Arabic first and right to left, light and dark themes, checked against WCAG 2.2 with Playwright and axe
• 120 unit and integration tests, 18 end-to-end tests, and CI on every push with a dependency audit and a secret scan
• A live demo on fictitious data: dashboard, students, circles, attendance and recitation approval

What comes next
• Accounts, institute isolation and fine-grained roles, then the academic modules
• Flutter apps for teachers and guardians on the same API, working in the circle even offline`,
    descriptionAr: `منصة SaaS متعددة المؤسسات لمعاهد تحفيظ القرآن الكريم: الطلاب والفروع، والحلقات والجداول، والحضور، والحفظ والتسميع والاختبارات، مع لوحات متابعة للموظفين وبوابة لأولياء الأمور. ولكل معهد بياناته وأدواره وهويته.

أين وصلت
• الأساس مبني ومختبر: مستودع موحّد بـ pnpm وTurborepo، وواجهة برمجية NestJS 11 على Fastify 5 تحت ‎/api/v1، وتطبيق ويب Next.js 16
• عربية أولًا من اليمين لليسار، بوضع فاتح وداكن، ومفحوصة وفق WCAG 2.2 بـ Playwright وaxe
• 120 اختبار وحدة وتكامل، و18 اختبار من طرف لطرف، وCI مع كل دفعة فيه تدقيق الاعتماديات وفحص للأسرار
• عرض تجريبي مباشر على بيانات وهمية: لوحة التحكم والطلاب والحلقات والحضور واعتماد التسميع

ما التالي
• الحسابات وعزل المعاهد والصلاحيات الدقيقة، ثم الوحدات الأكاديمية
• تطبيقات Flutter للمعلم وولي الأمر على الواجهة نفسها، تعمل في الحلقة حتى بلا إنترنت`,
    role: "Architecture, engineering documentation and the build",
    roleAr: "المعمار، والتوثيق الهندسي، والبناء",
    problem:
      "Quran institutes run many branches and circles on paper and spreadsheets, with attendance, memorisation and guardian updates scattered across notebooks and chats.",
    problemAr:
      "معاهد التحفيظ تدير فروعًا وحلقات كثيرة على الورق والجداول، والحضور والتسميع وأخبار أولياء الأمور موزعة بين الدفاتر والمحادثات.",
    decision:
      "One versioned API as the only home of business rules, serving the web now and the mobile apps later, with every phase approved against written requirements before it is merged.",
    decisionAr:
      "واجهة برمجية واحدة بإصدارات هي المكان الوحيد لقواعد العمل، تخدم الويب الآن وتطبيقات الجوال لاحقًا، وكل مرحلة تُعتمد على متطلبات مكتوبة قبل دمجها.",
  },
  {
    id: "new-quiz-bot",
    slug: "telegram-quiz-scheduler",
    status: "live",
    isPublished: true,
    sortOrder: 8,
    title: "Telegram Quiz Scheduler",
    titleAr: "بوت الكويزات",
    category: "Bot",
    tags: ["Python", "aiogram", "Gemini", "Ollama"],
    imageUrl: "/projects/quiz-bot/welcome.webp",
    images: [
      "/projects/quiz-bot/welcome.webp",
      "/projects/quiz-bot/sections.webp",
      "/projects/quiz-bot/answer.webp",
      "/projects/quiz-bot/question.webp",
      "/projects/quiz-bot/start.webp",
      "/projects/quiz-bot/cpp.webp",
      "/projects/quiz-bot/language.webp",
    ],
    githubUrl: "https://github.com/0Ahmad0/telegram-quiz-scheduler",
    description: `A Telegram bot that turns a question into a native quiz poll in any group or forum topic, posted now or on a schedule, with Arabic and English menus.

What it does
• Write a quiz in a private chat, or describe the idea and let Google Gemini or a local Ollama model draft it
• Post to any group the bot is in, and to any topic of a forum group, with no IDs to copy
• Queue up to ten quizzes and spread them over one to four times a day, picked with buttons or typed in plain words
• Code questions go out as a formatted code block with the poll as its reply
• A bank of 750 programming questions in C++, Java, Python, algorithms and problem solving, free for the first 50 and unlocked with Telegram Stars

Built carefully
• Only listed owners can draft or post, and a missed or unconfirmed send is never re-sent silently
• 88 offline tests that need no token or network`,
    descriptionAr: `بوت تيليغرام يحوّل السؤال إلى تصويت كويز أصلي في أي مجموعة أو موضوع، ينشره فورًا أو بموعد، بواجهة عربية وإنجليزية.

ما يقدّمه
• كتابة الكويز في محادثة خاصة، أو وصف الفكرة ليصوغها Gemini من Google أو نموذج Ollama محلي
• النشر في أي مجموعة فيها البوت، وفي أي موضوع من مجموعة منتدى، بلا معرّفات تُنسخ
• جدولة حتى عشرة كويزات وتوزيعها على مرة إلى أربع مرات يوميًا، بالأزرار أو بكتابة الوقت بكلامك
• أسئلة الكود تُرسل ككتلة كود منسّقة والتصويت ردًا عليها
• بنك من 750 سؤال برمجة في C++ وJava وPython والخوارزميات وحل المشكلات، أول 50 مجانًا والباقي بنجوم تيليغرام

مبني بعناية
• المالكون المحددون فقط يكتبون وينشرون، والإرسال الفائت أو غير المؤكد لا يُعاد بصمت أبدًا
• 88 اختبارًا تعمل بلا توكن ولا إنترنت`,
    role: "The whole bot: Python, scheduling, AI drafting and the question bank",
    roleAr: "البوت كاملًا: Python والجدولة والصياغة بالذكاء الاصطناعي وبنك الأسئلة",
    problem:
      "Teachers who quiz their groups on Telegram write every poll by hand, at the moment it has to go out, one group at a time.",
    problemAr:
      "المعلم الذي يختبر طلابه على تيليغرام يكتب كل تصويت بيده، في لحظة نشره، مجموعة بعد مجموعة.",
    decision:
      "Draft once in private, review, then post or queue: nothing reaches a group before the owner has seen it, and the bot never guesses when a send failed.",
    decisionAr:
      "الكتابة مرة واحدة في الخاص ثم المراجعة ثم النشر أو الجدولة: لا يصل شيء إلى المجموعة قبل أن يراه المالك، ولا يخمّن البوت أبدًا حين يفشل إرسال.",
  },
];
