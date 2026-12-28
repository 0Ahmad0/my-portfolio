-- Eight projects added or rewritten Dec 28, 2026 (Sanad replaces its in-progress row and its app gets a row of its own), and an About text that covers mobile, web
-- and backend work. Apply by hand after 20261208120000 (it adds the columns
-- used here). The text matches artifacts/portfolio/src/contexts/new-projects.ts;
-- once this runs, that file can go. Screenshots are served from /projects/*.

insert into portfolio_projects
  (slug, status, is_published, sort_order, title, title_ar, description, description_ar, category, tags, image_url, images, live_url, android_url, github_url, role, role_ar, problem, problem_ar, decision, decision_ar)
values
  ('sanad-web',
   'live',
   true,
   3,
   'Sanad',
   'سند',
   'The digital gateway for Quranic study-circle paperwork at the Daraa Directorate of Awqaf. It turns ten paper forms into tracked, numbered, printable transactions. Its Android app is shown as a project of its own.

What it does
• Ten forms, from opening a circle to trips, competitions and complaints, each with its own fields
• Automatic reference numbers like ACT-26-034 that never collide, even after a delete
• An official A4 letter with the state letterhead, signature blocks and ornaments, printed straight from the request
• WhatsApp follow-up with a message for each status, and confidential complaints that hide the sender from supervisors
• Quran certificates issued in batches, each with a QR code anyone can check against the directorate''s record
• Arabic-first, right to left, light and dark, with tables that turn into cards on a phone

Under the hood
• React 19 and Supabase: PostgreSQL, Auth with two-factor sign-in, Storage and Realtime
• Every permission enforced by Row Level Security in the database, with policy tests in CI
• A download page for the Android app, with one build for current phones and one for older phones',
   'البوابة الرقمية لمعاملات الحلقات القرآنية في مديرية أوقاف درعا. تحوّل عشر استمارات ورقية إلى معاملات مرقّمة تُتابع وتُطبع. وتطبيق الأندرويد معروض كمشروع مستقل.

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
• صفحة لتحميل تطبيق الأندرويد، بنسخة للجوالات الحديثة ونسخة للجوالات القديمة',
   'Web',
   array['React', 'Supabase', 'PostgreSQL']::text[],
   '/projects/sanad/web-welcome.webp',
   array['/projects/sanad/web-welcome.webp', '/projects/sanad/web-app.webp', '/projects/sanad/banner.webp']::text[],
   'https://sanad-daraa.netlify.app',
   '',
   '',
   'Sole developer: web portal and database',
   'المطوّر الوحيد: البوابة وقاعدة البيانات',
   'Every activity, trip or new circle needed a paper form carried between the mosque, the sector supervisor and the department, with no way to know where a request stood.',
   'كل نشاط أو رحلة أو حلقة جديدة كان يحتاج استمارة ورقية تنتقل بين المسجد ومشرف القطاع والدائرة، دون أي طريقة لمعرفة أين وصل الطلب.',
   'One schema file per form feeds the creation form, the detail view and the printed letter, so adding a field changes all three at once.',
   'ملف واحد لكل استمارة يغذّي نموذج الإنشاء وعرض التفاصيل والكتاب المطبوع، فإضافة حقل تغيّر الثلاثة معًا.'),
  ('sanad-app',
   'live',
   true,
   3,
   'Sanad app',
   'تطبيق سند',
   'The Android app of Sanad, the Quranic study-circle portal of the Daraa Directorate of Awqaf, for circle supervisors, women''s outreach supervisors and citizens. It installs straight from the portal, with no store.

What it does
• Submit a request and follow it until the decision
• A notification on the phone when something new arrives
• The directorate''s news and surveys in one place
• Track a request by its reference number, with no account
• Check a certificate by scanning its QR code, with no account

Installing
• A direct download from the portal, with one build for current 64-bit phones and one for older 32-bit phones
• Android 7 or newer, and a new version installs over the old one',
   'تطبيق الأندرويد لسند، بوابة معاملات الحلقات القرآنية في مديرية أوقاف درعا، لمشرفي الحلقات ومشرفات الدعوة النسائية والمواطنين. يُحمَّل مباشرة من البوابة، بلا متجر.

ما يقدّمه
• تقديم الطلب ومتابعة حالته حتى صدور القرار
• إشعار على الجوال عند وصول جديد
• أخبار المديرية واستبياناتها في مكان واحد
• تتبّع طلب برقمه المرجعي، بلا حساب
• التحقق من شهادة بمسح رمز QR، بلا حساب

التثبيت
• تحميل مباشر من البوابة، بنسخة للجوالات الحديثة 64-bit ونسخة للجوالات القديمة 32-bit
• أندرويد 7 أو أحدث، والنسخة الجديدة تُثبَّت فوق القديمة',
   'Mobile',
   array['Flutter', 'Dart', 'Android']::text[],
   '/projects/sanad/splash.webp',
   array['/projects/sanad/splash.webp', '/projects/sanad/welcome.webp', '/projects/sanad/home.webp', '/projects/sanad/honor.webp', '/projects/sanad/transactions.webp', '/projects/sanad/login.webp', '/projects/sanad/activate.webp', '/projects/sanad/register.webp', '/projects/sanad/profile.webp']::text[],
   '',
   'https://sanad-daraa.netlify.app/app',
   'https://github.com/0Ahmad0/sanad-app',
   'Sole developer: the Flutter app, its releases and the download page',
   'المطوّر الوحيد: تطبيق Flutter وإصداراته وصفحة التحميل',
   'Supervisors and citizens follow their requests from their phones, many of them older Android phones, and the app had to reach them without a store listing.',
   'المشرفون والمواطنون يتابعون طلباتهم من جوالاتهم، وكثير منها جوالات أندرويد قديمة، وكان على التطبيق أن يصلهم بلا متجر.',
   'Two builds from one release, one for 64-bit phones and one for older 32-bit phones, linked from a download page on the portal that tells people which one to pick.',
   'نسختان من إصدار واحد، واحدة لجوالات 64-bit وواحدة للجوالات القديمة 32-bit، على صفحة تحميل في البوابة تقول لكل شخص أيهما يختار.'),
  ('mahjooz',
   'live',
   true,
   2,
   'Mahjooz',
   'محجوز',
   'Pullman seat booking between Daraa and Damascus: the passenger sees the bus from the inside, picks a seat and pays cash at the bus. Passenger and company staff share one app.

What the passenger gets
• A seat map of the real bus, with free, taken and chosen seats
• Up to five seats in one booking, held for five minutes while they finish
• A ticket on the phone, a confirm button an hour before the trip, and a cancel button
• No account: name and number are kept on the phone

What the staff get
• The company''s open trips, with every passenger and seat
• Phone and garage sales entered in seconds, so the seat map is always true
• Confirm, mark as arrived and paid, or free the seat of someone who never confirmed

Built as a Flutter app with a Go and PostgreSQL server that enforces the same booking rules, tested on both sides, with Android builds from GitHub Actions.',
   'حجز مقاعد البولمان بين درعا ودمشق: يرى الراكب الباص من الداخل، يختار مقعده، ويدفع نقدًا عند الباص. الراكب وموظف الشركة في تطبيق واحد.

ما يحصل عليه الراكب
• خريطة مقاعد للباص الحقيقي، فيها الفارغ والمحجوز واختياره
• حتى خمسة مقاعد في حجز واحد، محفوظة له خمس دقائق حتى يُكمل
• تذكرة على الجوال، وتأكيد الحضور قبل الرحلة بساعة، وزر للإلغاء
• بلا حساب: الاسم والرقم يُحفظان على جواله

ما يحصل عليه الموظف
• رحلات شركته المفتوحة، بكل راكب ومقعده
• تسجيل حجوزات الهاتف والكراج بثوانٍ، فتبقى خريطة المقاعد صحيحة دائمًا
• تأكيد الحضور، وتسجيل الوصول والدفع، وتحرير مقعد من لم يؤكد

مبني بتطبيق Flutter وسيرفر Go مع PostgreSQL يطبّق قواعد الحجز نفسها، مع اختبارات للطرفين وبناء ملفات أندرويد على GitHub Actions.',
   'Mobile',
   array['Flutter', 'Go', 'PostgreSQL', 'Dart']::text[],
   '/projects/mahjooz/seats.webp',
   array['/projects/mahjooz/home.webp', '/projects/mahjooz/seats.webp', '/projects/mahjooz/ticket.webp', '/projects/mahjooz/booking.webp', '/projects/mahjooz/profile.webp']::text[],
   '',
   '',
   '',
   'Product, design and the whole build: Flutter app and Go server',
   'الفكرة والتصميم والبناء كاملًا: تطبيق Flutter وسيرفر Go',
   'Today a passenger phones the company, gives a name, and only learns at the garage whether a seat is really free. Staff juggle phone bookings and walk-ins on paper, and no-shows leave seats empty.',
   'اليوم يتصل الراكب بالشركة ويعطي اسمه، ولا يعرف إلا عند الكراج إن كان المقعد فعلًا فارغًا. والموظف يوفّق بين حجوزات الهاتف والحضور المباشر على الورق، ومن لا يحضر يترك مقعده فارغًا.',
   'No passenger accounts: a booking returns a private token, so booking takes one screen. When someone picks the seat next to a stranger, the app asks whether they travel together instead of blocking the seat, and three no-shows pause app bookings for 30 days, while the garage still sells to them.',
   'بلا حسابات للركاب: الحجز يعيد رمزًا خاصًا، فيتم بشاشة واحدة. وحين يختار أحدهم مقعدًا بجانب غريب، يسأله التطبيق إن كانا مسافرين معًا بدل منع المقعد، وثلاث غيابات توقف الحجز من التطبيق 30 يومًا، ويبقى الشراء من الكراج متاحًا.'),
  ('khamseen',
   'live',
   true,
   3,
   'Khamseen',
   'خمسين',
   'An Android game for practising the English exam of the Syrian Virtual University''s master''s programmes. Unofficial, and built to make revision feel like play.

What''s inside
• 985 exam-style questions, each with a short explanation of the rule behind the answer
• A journey of 100 stations across four levels, from basic to past exam papers
• Race, survival and a timed mock exam with a question grid and a score
• Training by skill that names your weakest one, and a mistakes list that clears a question after two right answers in a row
• Two players over one phone, each taking half the screen
• Online duels against a friend, with an invite that rings their phone
• A cast of 3D characters, with their own voices and music

The online duel runs on Supabase: anonymous sign-in, a Postgres game server with its own tests, and an Edge Function that sends Firebase push invites. The answer key lives on the server, so a duel can''t be won by reading the app.',
   'لعبة أندرويد للتدرّب على امتحان اللغة الإنكليزية لبرامج الماجستير في الجامعة الافتراضية السورية. غير رسمية، وهدفها أن تصير المراجعة لعبًا.

ما فيها
• 985 سؤالًا بأسلوب الامتحان، ولكل سؤال شرح قصير للقاعدة وراء الجواب
• رحلة من 100 محطة على أربعة مستويات، من الأساسي حتى أسئلة الدورات السابقة
• سباق، وبقاء، وامتحان تجريبي بوقت وشبكة أسئلة ونتيجة
• تدريب حسب المهارة يسمّي أضعف مهارة عندك، وقائمة أخطاء يخرج منها السؤال بعد إجابتين صحيحتين متتاليتين
• لاعبان على جوال واحد، لكلٍّ نصف الشاشة
• تحدٍّ أونلاين مع صديق، بدعوة يرنّ لها جواله
• شخصيات ثلاثية الأبعاد بأصواتها وموسيقاها

التحدي الأونلاين مبني على Supabase: دخول مجهول، وخادم لعبة على Postgres باختباراته، ودالة Edge ترسل دعوات Firebase. ومفتاح الإجابات على الخادم، فلا يُكسب التحدي بقراءة التطبيق.',
   'Mobile',
   array['Flutter', 'Supabase', 'Firebase', 'PostgreSQL']::text[],
   '/projects/khamseen/cast.webp',
   array['/projects/khamseen/title.webp', '/projects/khamseen/exam.webp', '/projects/khamseen/survival.webp', '/projects/khamseen/home.webp', '/projects/khamseen/duel.webp', '/projects/khamseen/training.webp', '/projects/khamseen/heroes.webp', '/projects/khamseen/challenge.webp', '/projects/khamseen/race.webp', '/projects/khamseen/explain.webp', '/projects/khamseen/mistakes.webp', '/projects/khamseen/quiz.webp', '/projects/khamseen/race-question.webp', '/projects/khamseen/survival-intro.webp', '/projects/khamseen/survival-result.webp', '/projects/khamseen/wrong-explain.webp', '/projects/khamseen/rules.webp', '/projects/khamseen/daily.webp', '/projects/khamseen/exam-grid.webp', '/projects/khamseen/invite.webp', '/projects/khamseen/theme.webp', '/projects/khamseen/name.webp', '/projects/khamseen/language.webp', '/projects/khamseen/lantern.webp', '/projects/khamseen/settings.webp', '/projects/khamseen/cast.webp']::text[],
   '',
   '',
   '',
   'Game design, content pipeline, Flutter app and the Supabase duel server',
   'تصميم اللعبة، وتجهيز الأسئلة، وتطبيق Flutter، وخادم التحدي على Supabase',
   'Students revise from photocopied notes of past questions: hundreds of pages, no explanations, and nothing that tells them which rules they keep getting wrong.',
   'يراجع الطلاب من نوطات مصوّرة لأسئلة سابقة: مئات الصفحات، بلا شرح، ولا شيء يخبرهم أي القواعد يخطئون فيها مرة بعد مرة.',
   'Every question was cleaned up and tagged by skill with a tool script, so the game can explain each answer and send players back to the rules they miss. The duel is scored on the server, never in the app.',
   'نظّفتُ كل سؤال وصنّفته حسب المهارة بسكربت، فتشرح اللعبة كل جواب وتعيد اللاعب إلى القواعد التي يخطئ فيها. ونتيجة التحدي تُحسب على الخادم، لا في التطبيق.'),
  ('layali-aden',
   'live',
   true,
   4,
   'Layali Aden Mandi',
   'مندي ليالي عدن',
   'The website of a Yemeni mandi restaurant in Ashrafiyat Sahnaya, near Damascus, written in the local dialect it speaks to: "No need to travel to Yemen."

What''s on it
• A tray of mandi that greets you through real fire, drawn live with a WebGL shader
• The menu as trays that turn as they scroll in, with prices in the new Syrian pound
• The way to the shop, a map link, and one-tap WhatsApp and calls
• Open Graph cards, so a shared link shows the dish

The owner changes prices himself from a small admin page that saves straight to GitHub. There is no server or database to run or pay for, and the menu still works if the prices fail to load.',
   'موقع مطعم مندي يمني في أشرفية صحنايا بريف دمشق، مكتوب باللهجة التي يكلّم بها زبائنه: «مانك بحاجة تسافر لليمن».

ما فيه
• صينية مندي تستقبلك بنار حقيقية، مرسومة مباشرة بـ WebGL shader
• المنيو صوانٍ تدور حين تظهر، بالأسعار بالليرة السورية الجديدة
• الطريق إلى المحل، ورابط الخريطة، وواتساب واتصال بلمسة واحدة
• بطاقات Open Graph، فيظهر الطبق حين يُشارك الرابط

صاحب المطعم يعدّل الأسعار بنفسه من صفحة إدارة صغيرة تحفظ مباشرة على GitHub. لا خادم ولا قاعدة بيانات تحتاج تشغيلًا أو دفعًا، والمنيو يعمل حتى لو تعذّر تحميل الأسعار.',
   'Web',
   array['JavaScript', 'WebGL', 'CSS']::text[],
   '/projects/layali-aden/hero.webp',
   array['/projects/layali-aden/hero.webp', '/projects/layali-aden/menu.webp']::text[],
   'https://0ahmad0.github.io/layali-aden/',
   '',
   'https://github.com/0Ahmad0/layali-aden',
   'Design, copy and development',
   'التصميم والنصوص والتطوير',
   'A busy local restaurant whose customers find it on Facebook and by word of mouth, with no page that shows the food, the prices and the way there in one place.',
   'مطعم شعبي مزدحم يجده زبائنه على فيسبوك ومن الناس، بلا صفحة تجمع الأكل والأسعار والطريق في مكان واحد.',
   'A static site with prices in one JSON file: the owner edits them from his phone through the GitHub API, so the site costs nothing to host and never goes stale.',
   'موقع ثابت والأسعار في ملف JSON واحد: يعدّلها صاحب المطعم من جواله عبر GitHub API، فلا يكلّف الموقع شيئًا ولا تتقادم أسعاره.'),
  ('nuqta',
   'live',
   true,
   5,
   'Nuqta',
   'نُقطة',
   'Nuqta is a small team that coaches university students in Saudi Arabia and the Gulf through their tech projects: picking the idea, reviewing code, and building it together, documented, on a written schedule.

What the site does
• A hero deck of real projects you can swipe, drag or turn with the arrow keys
• Services, past work with its own case pages, student projects and client reviews
• The team, each with their role and a direct WhatsApp line
• Every enquiry opens WhatsApp with a message already written, so the site collects no student data

All content lives in JSON validated at build time, so a missing field fails the build with its name, and a Postgres schema mirrors it field for field for a later move to a database. Motion follows strict rules: transform and opacity only, nothing animating off screen, and none at all with reduced motion.',
   'نُقطة فريق صغير يرافق طلاب الجامعات في السعودية والخليج في مشاريعهم التقنية: اختيار الفكرة، ومراجعة الكود، والبناء معهم موثّقًا وبموعد مكتوب.

ما يقدّمه الموقع
• مجموعة بطاقات لمشاريع حقيقية في الواجهة، تُسحب باليد أو تُقلب بالأسهم
• الخدمات، والأعمال بصفحة لكل مشروع، وأعمال الطلاب، وآراء العملاء
• الفريق، لكلٍّ دوره ورقم واتساب مباشر
• كل استفسار يفتح واتساب برسالة جاهزة، فلا يجمع الموقع أي بيانات عن الطلاب

كل المحتوى في ملفات JSON يُتحقق منها وقت البناء، فالحقل الناقص يوقف البناء باسمه، ومعها مخطط Postgres يطابقها حقلًا حقلًا للانتقال إلى قاعدة بيانات لاحقًا. والحركة بقواعد صارمة: transform وopacity فقط، ولا شيء يتحرك خارج الشاشة، ولا حركة أبدًا لمن يطلب تقليلها.',
   'Web',
   array['Astro', 'GSAP', 'Lenis', 'TypeScript']::text[],
   '/projects/nuqta/hero.webp',
   array['/projects/nuqta/hero.webp']::text[],
   'https://0ahmad0.github.io/nuqta/',
   '',
   'https://github.com/0Ahmad0/nuqta',
   'Part of the Nuqta team; designed and built the site',
   'عضو في فريق نُقطة، صمّمت الموقع وبنيته',
   'Students who need help with a graduation project usually find it through anonymous sellers who hand over code they can''t explain. Nuqta needed a site that makes the opposite clear in seconds.',
   'الطالب الذي يحتاج مساعدة في مشروع تخرجه يجدها غالبًا عند بائعين مجهولين يسلّمونه كودًا لا يستطيع شرحه. احتاجت نُقطة موقعًا يوضّح العكس في ثوانٍ.',
   'Static Astro with typed content collections instead of a CMS: fast on any phone, nothing to maintain, and ready to read from Supabase at build time when the content grows.',
   'Astro ثابت مع مجموعات محتوى مضبوطة الأنواع بدل نظام إدارة محتوى: سريع على أي جوال، ولا شيء يحتاج صيانة، وجاهز للقراءة من Supabase وقت البناء حين يكبر المحتوى.'),
  ('wajhni',
   'live',
   true,
   6,
   'Wajhni',
   'وَجِّهْني',
   'A working-capital financing platform for small and medium businesses in Saudi Arabia, built for a Saudi client as a website and a mobile app.

The website
• A clear path from the first message to a financing decision, in three steps
• An instalment calculator that splits the amount, cost and fees over the months
• Proof figures that appear only once the client confirms them, never as placeholders
• Animated hero and cards with a premium feel, on a static Astro build

The mobile app (Android and iOS)
• Business financing requests and personal consultations, saved to a Google Sheet through Apps Script, with duplicate and formula-injection checks
• An optional WhatsApp hand-off with the request details after saving
• Riverpod 3 with MVVM and a feature-first structure, a design system of its own, and iOS builds uploaded to TestFlight from CI without a Mac',
   'منصّة لتمويل رأس المال العامل للمنشآت الصغيرة والمتوسطة في السعودية، لعميل سعودي، بموقع وتطبيق جوال.

الموقع
• مسار واضح من أول رسالة حتى قرار التمويل، بثلاث خطوات
• حاسبة قسط تقسم المبلغ والتكلفة والرسوم على الأشهر
• أرقام الثقة تظهر فقط بعد أن يؤكدها العميل، لا كأرقام وهمية
• واجهة وبطاقات متحركة بإحساس فاخر، على بناء Astro ثابت

تطبيق الجوال (Android وiOS)
• طلبات تمويل المنشآت والاستشارات الفردية، تُحفظ في Google Sheet عبر Apps Script، مع منع التكرار وحقن الصيغ
• تحويل اختياري إلى واتساب بتفاصيل الطلب بعد حفظه
• Riverpod 3 بنمط MVVM وبنية حسب الميزات، ونظام تصميم خاص، وبناء iOS يُرفع إلى TestFlight من CI بلا جهاز Mac',
   'Web',
   array['Astro', 'Flutter', 'Riverpod', 'TypeScript']::text[],
   '/projects/wajhni/hero.webp',
   array['/projects/wajhni/app-home.webp', '/projects/wajhni/app-request.webp', '/projects/wajhni/app-services.webp', '/projects/wajhni/app-contact.webp', '/projects/wajhni/app-steps.webp', '/projects/wajhni/app-how.webp', '/projects/wajhni/hero.webp']::text[],
   'https://0ahmad0.github.io/Wajhni-Platform/',
   '',
   '',
   'Website and mobile app, from design to delivery',
   'الموقع وتطبيق الجوال، من التصميم حتى التسليم',
   'Business owners want to know quickly whether they qualify and what they would pay each month, before they share any documents.',
   'صاحب المنشأة يريد أن يعرف بسرعة إن كان مؤهلًا وكم سيدفع كل شهر، قبل أن يشارك أي مستند.',
   'Start with no backend: requests land in a Google Sheet the client already knows how to use, so the platform could launch without waiting for a server.',
   'البداية بلا خادم: الطلبات تصل إلى Google Sheet يعرف العميل استخدامه، فتنطلق المنصة دون انتظار خادم.'),
  ('raml',
   'live',
   true,
   7,
   'Raml',
   'رَمل',
   'An hourglass focus timer where every grain of sand is simulated. Raml is a Pomodoro timer built around a real object: a blown-glass hourglass on a turned-wood frame.

How it feels
• About 3,500 grains fall through the neck at exactly the rate the timer needs, pile into a cone and slide when you tilt the phone
• Turn the phone upside down to pause; when the sand runs out, the glass turns itself over for your break
• Rain, ocean, fireplace, summer night, wind and deep noise, all synthesized for the app and mixed to taste
• Today''s focus, your streak and your week at a glance, in Arabic and English

Under the hood
• A granular physics solver in pure Kotlin, on its own thread and in step with the screen, with unit tests
• The sand is an honest clock: come back after minutes away and it fast-forwards to exactly where it would be
• A foreground service keeps time with the screen off, and state survives the app being killed
• No account, no ads, no tracking, and no internet permission at all

Jetpack Compose, Hilt, Room, DataStore, Media3 and Navigation 3, in a modular build with convention plugins.',
   'ساعة رملية للتركيز، كل حبة رمل فيها محسوبة بالفيزياء. رَمل مؤقّت بومودورو مبني حول شيء حقيقي: ساعة رملية من زجاج منفوخ على إطار خشب مخروط.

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

Jetpack Compose وHilt وRoom وDataStore وMedia3 وNavigation 3، في بناء مقسّم إلى وحدات مع convention plugins.',
   'Mobile',
   array['Kotlin', 'Jetpack Compose', 'Hilt', 'Room']::text[],
   '/projects/raml/focus.webp',
   array['/projects/raml/stats.webp', '/projects/raml/focus.webp', '/projects/raml/sounds.webp', '/projects/raml/coral.webp', '/projects/raml/settings.webp', '/projects/raml/pearl.webp', '/projects/raml/break.webp']::text[],
   '',
   '',
   '',
   'Solo: idea, physics, sound design and the Android app',
   'وحدي: الفكرة، والفيزياء، وتصميم الصوت، وتطبيق أندرويد',
   'Focus timers are a number counting down, easy to ignore. Raml makes time something you can see pile up and feel when you pick the phone up.',
   'مؤقّتات التركيز رقم يعدّ تنازليًا، يسهل تجاهله. رَمل يجعل الوقت شيئًا تراه يتكوّم وتحسّه حين ترفع الجوال.',
   'A metered valve ties the fallen sand to the timer''s progress, so the simulation can look free while staying exact to the second.',
   'صمّام محسوب يربط الرمل النازل بتقدّم المؤقّت، فتبدو المحاكاة حرّة وتبقى دقيقة حتى الثانية.')
on conflict (slug) do update set
  status = excluded.status,
  is_published = excluded.is_published,
  sort_order = excluded.sort_order,
  title = excluded.title,
  title_ar = excluded.title_ar,
  description = excluded.description,
  description_ar = excluded.description_ar,
  category = excluded.category,
  tags = excluded.tags,
  image_url = excluded.image_url,
  images = excluded.images,
  live_url = excluded.live_url,
  android_url = excluded.android_url,
  github_url = excluded.github_url,
  role = excluded.role,
  role_ar = excluded.role_ar,
  problem = excluded.problem,
  problem_ar = excluded.problem_ar,
  decision = excluded.decision,
  decision_ar = excluded.decision_ar;

-- Replaces the current About text. Edit it any time in the dashboard.
update portfolio_personal_info
set
  bio = 'I studied software engineering at Damascus University and have been building software for more than five years. I started with Flutter mobile apps, led a development team at the university''s Training and Employment Center, worked with companies in Syria and Saudi Arabia, and with Daraa Governorate on its attendance system and official website.

Today I build the whole product: mobile apps with Flutter and Kotlin, websites and dashboards with React, Next.js and Astro, servers and databases with Supabase, PostgreSQL, Go and NestJS, and Telegram bots in Python. I always start from the real user: a shop owner without a steady connection, or a passenger who wants a seat before reaching the garage.',
  bio_ar = 'درست هندسة البرمجيات في جامعة دمشق، وأبني البرمجيات منذ أكثر من خمس سنوات. بدأت بتطبيقات الموبايل بـFlutter، وقدت فريق تطوير في مركز التدريب والتوظيف بالجامعة، وعملت مع شركات في سوريا والسعودية، ومع محافظة درعا على نظام الحضور وموقعها الرسمي.

اليوم أبني المنتج كاملًا: تطبيقات موبايل بـFlutter وKotlin، ومواقع ولوحات تحكم بـReact وNext.js وAstro، وخوادم وقواعد بيانات بـSupabase وPostgreSQL وGo وNestJS، وبوتات تيليجرام بـPython. وأبدأ دائمًا من المستخدم الحقيقي: صاحب محل بلا إنترنت ثابت، أو راكب يريد مقعده قبل أن يصل الكراج.'
where is_primary = true;
