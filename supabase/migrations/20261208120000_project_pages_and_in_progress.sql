-- Redesign (Dec 2026): per-project pages, an "in progress" state, and the
-- fields a case study needs. Apply by hand (SQL editor or `supabase db push`)
-- BEFORE deploying the redesign: the dashboard saves these columns.

alter table portfolio_projects
  add column if not exists slug text,
  add column if not exists status text not null default 'live',
  add column if not exists is_featured boolean not null default false,
  add column if not exists role text not null default '',
  add column if not exists role_ar text not null default '',
  add column if not exists problem text not null default '',
  add column if not exists problem_ar text not null default '',
  add column if not exists decision text not null default '',
  add column if not exists decision_ar text not null default '';

do $$ begin
  alter table portfolio_projects
    add constraint portfolio_projects_status_check check (status in ('live', 'in_progress'));
exception when duplicate_object then null; end $$;

-- Readable URL slugs for existing projects: "SandE Shop" -> "sande-shop".
update portfolio_projects
set slug = trim(both '-' from regexp_replace(lower(trim(title)), '[^a-z0-9]+', '-', 'g'))
where slug is null or slug = '';

update portfolio_projects set slug = 'daraa-attendance-portal'
where slug = 'daraa-governorate-attendance-portal';

-- Duplicate titles would collide: keep the first, suffix the rest with part of the id.
update portfolio_projects p
set slug = p.slug || '-' || left(p.id::text, 4)
where exists (
  select 1 from portfolio_projects q
  where q.slug = p.slug and q.created_at < p.created_at
);

create unique index if not exists portfolio_projects_slug_key on portfolio_projects (slug);

-- Data fixes: Daftar is a mobile app (with a web dashboard) and is the featured project.
update portfolio_projects
set title = trim(title), category = 'Mobile', is_featured = true
where slug = 'daftar';

-- Six projects currently in development. Screenshots and Ahmad's role are
-- added later from the dashboard.
insert into portfolio_projects
  (slug, status, title, title_ar, description, description_ar, category, tags, image_url, images, sort_order, is_published)
values
  ('maeen-platform', 'in_progress', 'Mueen', 'مُعين',
   'A multi-tenant platform for running Quran institutes: students, teachers, circles and attendance in one place.',
   'منصّة متعددة المستأجرين لإدارة معاهد القرآن: الطلاب والمعلمون والحلقات والحضور في مكان واحد.',
   'Web', array['NestJS', 'Next.js', 'Monorepo'], '', '{}', 100, true),
  ('sanad-web', 'in_progress', 'Sanad Portal', 'بوابة سند',
   'A digital portal for Quran circles at the Daraa Endowments Directorate, with QR verification.',
   'بوابة رقمية لحلقات القرآن في مديرية أوقاف درعا، مع تحقق عبر رمز QR.',
   'Web', array['React', 'Supabase', 'RLS'], '', '{}', 101, true),
  ('maksab-store', 'in_progress', 'Maksab', 'مكسب',
   'Digital loyalty cards that live inside Apple Wallet and Google Wallet, with no app to install.',
   'بطاقات ولاء رقمية تعيش داخل Apple Wallet وGoogle Wallet، دون تطبيق إضافي.',
   'Web', array['Next.js', 'Prisma', 'PostgreSQL'], '', '{}', 102, true),
  ('qabas-website', 'in_progress', 'Qabas', 'قبس',
   'The website of the Qabas platform, built for a Lighthouse score of 100 and WCAG 2.2 AA.',
   'موقع منصّة قبس، مبني ليحقق Lighthouse 100 ومعيار WCAG 2.2 AA.',
   'Web', array['Astro'], '', '{}', 103, true),
  ('namnoum-app', 'in_progress', 'Namnoum', 'نمنوم',
   'A friendly letter-eating character that teaches children aged 3 to 7 to write Arabic letters, fully offline.',
   'شخصية لطيفة تأكل الحروف تعلّم الأطفال من 3 إلى 7 سنوات كتابة الحروف العربية، دون إنترنت.',
   'Mobile', array['Flutter', 'Rive', 'TTS'], '', '{}', 104, true),
  ('mindlines', 'in_progress', 'MindLines', 'MindLines',
   'A math puzzle game drawn in a pen-and-paper style.',
   'لعبة ألغاز رياضية مرسومة بأسلوب الورقة والقلم.',
   'Mobile', array['Flutter'], '', '{}', 105, true)
on conflict (slug) do nothing;

-- A shorter About text written from the existing facts. Only replaces the old
-- generic bio, so an edited bio is left alone; change it any time in the dashboard.
update portfolio_personal_info
set
  bio = 'I studied software engineering at Damascus University and have built mobile apps with Flutter for more than five years. I led a development team at the university''s Training and Employment Center, worked with companies in Syria and Saudi Arabia, and with Daraa Governorate on its attendance system and official website.

I start from the real user: a shop owner without a steady connection, or an employee who needs a task done quickly. Today I build mobile apps with Flutter, the web with React, Next.js and Astro, and backends with Supabase and NestJS.',
  bio_ar = 'درست هندسة البرمجيات في جامعة دمشق، وأبني تطبيقات موبايل بـFlutter منذ أكثر من خمس سنوات. قدت فريق تطوير في مركز التدريب والتوظيف بالجامعة، وعملت مع شركات في سوريا والسعودية، ومع محافظة درعا على نظام الحضور وموقعها الرسمي.

أبدأ من المستخدم الحقيقي: صاحب محل بلا إنترنت ثابت، أو موظف يحتاج معاملته بسرعة. أبني اليوم تطبيقات الموبايل بـFlutter، والويب بـReact وNext.js وAstro، والخلفية بـSupabase وNestJS.'
where is_primary = true and bio_ar like 'مهندس برمجيات طموح%';
