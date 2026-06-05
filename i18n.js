/* ══════════════════════════════════════════════════
   SHAKIL PORTFOLIO — FULL CONTENT i18n v2
   Auto-detects browser locale → translates ALL content
   including hero, about, journey, skills, contact.
   Manual switcher also available in header.
══════════════════════════════════════════════════ */

const TRANSLATIONS = {

/* ════════════ ENGLISH (default) ════════════ */
en: {
  nav_home:'Home', nav_about:'About', nav_skills:'Skills',
  nav_projects:'Projects', nav_journey:'Journey', nav_contact:'Contact',
  tag_about:'About Me', tag_skills:'Expertise', tag_projects:'My Work', tag_contact:"Let's Connect",
  hero_hello:"Hello, I'm",
  avail_text:'Available for Projects',
  hero_desc:'I specialize in building high-performance, responsive, and modern websites using HTML, CSS, and JavaScript. As a WordPress theme customizer and plugin creator, I provide complete web solutions — from design to deployment. Whether it\'s a landing page, a full-featured business website, or a custom WordPress plugin, I have all the tools, skills, and experience to deliver exactly what your brand needs.',
  btn_hire:'Hire Me', btn_talk:"Let's Talk",
  heading_about:'About <span>Me</span>',
  heading_skills:'My <span>Skills</span>',
  heading_projects:'Created <span>Projects</span>',
  heading_journey:'My <span>Journey</span>',
  heading_contact:'Get In <span>Touch</span>',
  about_title:'Senior Software Engineer &amp; Full-Stack Developer',
  about_subtitle:'🌐 Web · ⚙️ Automation · 🤖 AI · 🎮 Game Programming',
  journey_quote:"Every line of code is a step forward. I don't just build websites — I architect digital experiences that leave a mark.",
  badge_years:'7+ Years Coding', badge_projects:'My 50+ Projects', badge_skills:'All Skills Listed',
  contact_sub:"Have a project in mind? Let's build something great together.",
  form_title:'Send a Message', form_name:'Your Name', form_email:'Your Email',
  form_subject:'Subject', form_message:'Your Message', form_send:'Send Message',
  form_success:'Message sent successfully!',
  ci_email:'Email', ci_whatsapp:'WhatsApp', ci_messenger:'Messenger', ci_location:'Location',
  footer_text:'Crafted with passion &amp; code.',
  quote_author:'— Shakil Ahmed',
},

/* ════════════ বাংলা ════════════ */
bn: {
  nav_home:'হোম', nav_about:'সম্পর্কে', nav_skills:'দক্ষতা',
  nav_projects:'প্রজেক্ট', nav_journey:'যাত্রা', nav_contact:'যোগাযোগ',
  tag_about:'আমার সম্পর্কে', tag_skills:'দক্ষতা', tag_projects:'আমার কাজ', tag_contact:'যোগাযোগ করুন',
  hero_hello:"হ্যালো, আমি",
  avail_text:'প্রজেক্টের জন্য উপলব্ধ',
  hero_desc:'আমি HTML, CSS এবং JavaScript ব্যবহার করে উচ্চ-পারফরম্যান্স, রেসপন্সিভ এবং আধুনিক ওয়েবসাইট তৈরিতে বিশেষজ্ঞ। একজন WordPress থিম কাস্টমাইজার ও প্লাগইন নির্মাতা হিসেবে আমি ডিজাইন থেকে ডিপ্লয়মেন্ট পর্যন্ত সম্পূর্ণ ওয়েব সমাধান প্রদান করি।',
  btn_hire:'নিয়োগ দিন', btn_talk:'কথা বলুন',
  heading_about:'আমার <span>সম্পর্কে</span>',
  heading_skills:'আমার <span>দক্ষতা</span>',
  heading_projects:'তৈরি <span>প্রজেক্টসমূহ</span>',
  heading_journey:'আমার <span>যাত্রা</span>',
  heading_contact:'<span>যোগাযোগ</span> করুন',
  about_title:'সিনিয়র সফটওয়্যার ইঞ্জিনিয়ার ও ফুল-স্ট্যাক ডেভেলপার',
  about_subtitle:'🌐 ওয়েব · ⚙️ অটোমেশন · 🤖 AI · 🎮 গেম প্রোগ্রামিং',
  journey_quote:'প্রতিটি কোডের লাইন এগিয়ে যাওয়ার একটি পদক্ষেপ। আমি শুধু ওয়েবসাইট তৈরি করি না — আমি ডিজিটাল অভিজ্ঞতা গড়ে তুলি যা স্মরণীয় হয়ে থাকে।',
  badge_years:'৭+ বছরের অভিজ্ঞতা', badge_projects:'৫০+ প্রজেক্ট', badge_skills:'সকল দক্ষতা',
  contact_sub:'কোনো প্রজেক্ট মাথায় আছে? একসাথে কিছু চমৎকার তৈরি করি।',
  form_title:'বার্তা পাঠান', form_name:'আপনার নাম', form_email:'আপনার ইমেইল',
  form_subject:'বিষয়', form_message:'আপনার বার্তা', form_send:'বার্তা পাঠান',
  form_success:'বার্তা সফলভাবে পাঠানো হয়েছে!',
  ci_email:'ইমেইল', ci_whatsapp:'হোয়াটসঅ্যাপ', ci_messenger:'মেসেঞ্জার', ci_location:'অবস্থান',
  footer_text:'আবেগ ও কোড দিয়ে তৈরি।',
  quote_author:'— শাকিল আহমেদ',
},

/* ════════════ العربية ════════════ */
ar: {
  nav_home:'الرئيسية', nav_about:'عني', nav_skills:'المهارات',
  nav_projects:'المشاريع', nav_journey:'المسيرة', nav_contact:'تواصل',
  tag_about:'عني', tag_skills:'الخبرات', tag_projects:'أعمالي', tag_contact:'تواصل معي',
  hero_hello:'مرحباً، أنا',
  avail_text:'متاح للمشاريع',
  hero_desc:'أتخصص في بناء مواقع ويب عالية الأداء وسريعة الاستجابة وحديثة باستخدام HTML وCSS وJavaScript. كمطور WordPress وصانع إضافات، أقدم حلول ويب متكاملة من التصميم حتى النشر.',
  btn_hire:'وظّفني', btn_talk:'لنتحدث',
  heading_about:'<span>عني</span>',
  heading_skills:'<span>مهاراتي</span>',
  heading_projects:'<span>مشاريعي</span>',
  heading_journey:'<span>مسيرتي</span>',
  heading_contact:'تواصل <span>معي</span>',
  about_title:'مهندس برمجيات أول ومطور متكامل',
  about_subtitle:'🌐 ويب · ⚙️ أتمتة · 🤖 ذكاء اصطناعي · 🎮 برمجة ألعاب',
  journey_quote:'كل سطر كود هو خطوة إلى الأمام. أنا لا أبني مواقع فحسب — بل أصمّم تجارب رقمية لا تُنسى.',
  badge_years:'7+ سنوات خبرة', badge_projects:'50+ مشروع', badge_skills:'جميع المهارات',
  contact_sub:'هل لديك مشروع في ذهنك؟ لنبني شيئاً رائعاً معاً.',
  form_title:'أرسل رسالة', form_name:'اسمك', form_email:'بريدك الإلكتروني',
  form_subject:'الموضوع', form_message:'رسالتك', form_send:'إرسال الرسالة',
  form_success:'تم إرسال الرسالة بنجاح!',
  ci_email:'البريد الإلكتروني', ci_whatsapp:'واتساب', ci_messenger:'ماسنجر', ci_location:'الموقع',
  footer_text:'صُنع بشغف وكود.',
  quote_author:'— شاكيل أحمد',
  _dir:'rtl'
},

/* ════════════ Français ════════════ */
fr: {
  nav_home:'Accueil', nav_about:'À propos', nav_skills:'Compétences',
  nav_projects:'Projets', nav_journey:'Parcours', nav_contact:'Contact',
  tag_about:'À propos de moi', tag_skills:'Expertise', tag_projects:'Mon travail', tag_contact:'Me contacter',
  hero_hello:"Bonjour, je suis",
  avail_text:'Disponible pour des projets',
  hero_desc:"Je me spécialise dans la création de sites web modernes, performants et responsives avec HTML, CSS et JavaScript. En tant que développeur WordPress et créateur de plugins, j'offre des solutions web complètes, de la conception au déploiement.",
  btn_hire:'Me recruter', btn_talk:'Parlons-en',
  heading_about:'À propos de <span>moi</span>',
  heading_skills:'Mes <span>compétences</span>',
  heading_projects:'Mes <span>projets</span>',
  heading_journey:'Mon <span>parcours</span>',
  heading_contact:'Me <span>contacter</span>',
  about_title:'Ingénieur logiciel senior & développeur full-stack',
  about_subtitle:'🌐 Web · ⚙️ Automatisation · 🤖 IA · 🎮 Jeux',
  journey_quote:"Chaque ligne de code est un pas en avant. Je ne construis pas seulement des sites web — je conçois des expériences numériques mémorables.",
  badge_years:'7+ ans d\'expérience', badge_projects:'50+ projets', badge_skills:'Toutes les compétences',
  contact_sub:"Vous avez un projet ? Construisons quelque chose d'exceptionnel ensemble.",
  form_title:'Envoyer un message', form_name:'Votre nom', form_email:'Votre e-mail',
  form_subject:'Sujet', form_message:'Votre message', form_send:'Envoyer',
  form_success:'Message envoyé avec succès !',
  ci_email:'E-mail', ci_whatsapp:'WhatsApp', ci_messenger:'Messenger', ci_location:'Localisation',
  footer_text:'Conçu avec passion &amp; code.',
  quote_author:'— Shakil Ahmed',
},

/* ════════════ Deutsch ════════════ */
de: {
  nav_home:'Startseite', nav_about:'Über mich', nav_skills:'Fähigkeiten',
  nav_projects:'Projekte', nav_journey:'Werdegang', nav_contact:'Kontakt',
  tag_about:'Über mich', tag_skills:'Expertise', tag_projects:'Meine Arbeit', tag_contact:'Kontakt aufnehmen',
  hero_hello:"Hallo, ich bin",
  avail_text:'Verfügbar für Projekte',
  hero_desc:'Ich spezialisiere mich auf die Entwicklung leistungsstarker, responsiver und moderner Websites mit HTML, CSS und JavaScript. Als WordPress-Entwickler und Plugin-Ersteller biete ich vollständige Weblösungen – von der Konzeption bis zur Bereitstellung.',
  btn_hire:'Einstellen', btn_talk:'Gespräch starten',
  heading_about:'Über <span>mich</span>',
  heading_skills:'Meine <span>Fähigkeiten</span>',
  heading_projects:'Meine <span>Projekte</span>',
  heading_journey:'Mein <span>Werdegang</span>',
  heading_contact:'Jetzt <span>Kontakt</span> aufnehmen',
  about_title:'Senior Software Engineer & Full-Stack-Entwickler',
  about_subtitle:'🌐 Web · ⚙️ Automatisierung · 🤖 KI · 🎮 Spieleentwicklung',
  journey_quote:'Jede Codezeile ist ein Schritt nach vorne. Ich baue nicht nur Websites – ich gestalte digitale Erlebnisse, die im Gedächtnis bleiben.',
  badge_years:'7+ Jahre Erfahrung', badge_projects:'50+ Projekte', badge_skills:'Alle Fähigkeiten',
  contact_sub:'Haben Sie ein Projekt? Lassen Sie uns gemeinsam etwas Großartiges bauen.',
  form_title:'Nachricht senden', form_name:'Ihr Name', form_email:'Ihre E-Mail',
  form_subject:'Betreff', form_message:'Ihre Nachricht', form_send:'Nachricht senden',
  form_success:'Nachricht erfolgreich gesendet!',
  ci_email:'E-Mail', ci_whatsapp:'WhatsApp', ci_messenger:'Messenger', ci_location:'Standort',
  footer_text:'Mit Leidenschaft &amp; Code gestaltet.',
  quote_author:'— Shakil Ahmed',
},

/* ════════════ Español ════════════ */
es: {
  nav_home:'Inicio', nav_about:'Sobre mí', nav_skills:'Habilidades',
  nav_projects:'Proyectos', nav_journey:'Trayectoria', nav_contact:'Contacto',
  tag_about:'Sobre mí', tag_skills:'Experiencia', tag_projects:'Mi trabajo', tag_contact:'Contáctame',
  hero_hello:"Hola, soy",
  avail_text:'Disponible para proyectos',
  hero_desc:'Me especializo en construir sitios web modernos, responsivos y de alto rendimiento con HTML, CSS y JavaScript. Como desarrollador WordPress y creador de plugins, ofrezco soluciones web completas, desde el diseño hasta el despliegue.',
  btn_hire:'Contrátame', btn_talk:'Hablemos',
  heading_about:'Sobre <span>mí</span>',
  heading_skills:'Mis <span>habilidades</span>',
  heading_projects:'Mis <span>proyectos</span>',
  heading_journey:'Mi <span>trayectoria</span>',
  heading_contact:'Ponte en <span>contacto</span>',
  about_title:'Ingeniero de Software Senior & Desarrollador Full-Stack',
  about_subtitle:'🌐 Web · ⚙️ Automatización · 🤖 IA · 🎮 Desarrollo de juegos',
  journey_quote:'Cada línea de código es un paso adelante. No solo construyo sitios web — diseño experiencias digitales memorables.',
  badge_years:'7+ años de experiencia', badge_projects:'50+ proyectos', badge_skills:'Todas las habilidades',
  contact_sub:'¿Tienes un proyecto en mente? Construyamos algo increíble juntos.',
  form_title:'Enviar mensaje', form_name:'Tu nombre', form_email:'Tu correo',
  form_subject:'Asunto', form_message:'Tu mensaje', form_send:'Enviar mensaje',
  form_success:'¡Mensaje enviado con éxito!',
  ci_email:'Correo', ci_whatsapp:'WhatsApp', ci_messenger:'Messenger', ci_location:'Ubicación',
  footer_text:'Hecho con pasión &amp; código.',
  quote_author:'— Shakil Ahmed',
},

/* ════════════ Italiano ════════════ */
it: {
  nav_home:'Home', nav_about:'Chi sono', nav_skills:'Competenze',
  nav_projects:'Progetti', nav_journey:'Percorso', nav_contact:'Contatti',
  tag_about:'Chi sono', tag_skills:'Competenze', tag_projects:'Il mio lavoro', tag_contact:'Contattami',
  hero_hello:"Ciao, sono",
  avail_text:'Disponibile per progetti',
  hero_desc:'Mi specializzo nella creazione di siti web moderni, responsivi e ad alte prestazioni con HTML, CSS e JavaScript. Come sviluppatore WordPress e creatore di plugin, offro soluzioni web complete, dalla progettazione al deployment.',
  btn_hire:'Assumimi', btn_talk:'Parliamone',
  heading_about:'Chi <span>sono</span>',
  heading_skills:'Le mie <span>competenze</span>',
  heading_projects:'I miei <span>progetti</span>',
  heading_journey:'Il mio <span>percorso</span>',
  heading_contact:'Mettiti in <span>contatto</span>',
  about_title:'Ingegnere Software Senior & Sviluppatore Full-Stack',
  about_subtitle:'🌐 Web · ⚙️ Automazione · 🤖 IA · 🎮 Game Dev',
  journey_quote:'Ogni riga di codice è un passo avanti. Non costruisco solo siti web — creo esperienze digitali indimenticabili.',
  badge_years:'7+ anni di esperienza', badge_projects:'50+ progetti', badge_skills:'Tutte le competenze',
  contact_sub:'Hai un progetto in mente? Costruiamo qualcosa di straordinario insieme.',
  form_title:'Invia un messaggio', form_name:'Il tuo nome', form_email:'La tua email',
  form_subject:'Oggetto', form_message:'Il tuo messaggio', form_send:'Invia messaggio',
  form_success:'Messaggio inviato con successo!',
  ci_email:'Email', ci_whatsapp:'WhatsApp', ci_messenger:'Messenger', ci_location:'Posizione',
  footer_text:'Realizzato con passione &amp; codice.',
  quote_author:'— Shakil Ahmed',
},

/* ════════════ Português ════════════ */
pt: {
  nav_home:'Início', nav_about:'Sobre mim', nav_skills:'Habilidades',
  nav_projects:'Projetos', nav_journey:'Trajetória', nav_contact:'Contato',
  tag_about:'Sobre mim', tag_skills:'Expertise', tag_projects:'Meu trabalho', tag_contact:'Fale comigo',
  hero_hello:"Olá, eu sou",
  avail_text:'Disponível para projetos',
  hero_desc:'Especializo-me na criação de sites modernos, responsivos e de alto desempenho com HTML, CSS e JavaScript. Como desenvolvedor WordPress e criador de plugins, ofereço soluções web completas, do design ao deploy.',
  btn_hire:'Me contrate', btn_talk:'Vamos conversar',
  heading_about:'Sobre <span>mim</span>',
  heading_skills:'Minhas <span>habilidades</span>',
  heading_projects:'Meus <span>projetos</span>',
  heading_journey:'Minha <span>trajetória</span>',
  heading_contact:'Entre em <span>contato</span>',
  about_title:'Engenheiro de Software Sênior & Desenvolvedor Full-Stack',
  about_subtitle:'🌐 Web · ⚙️ Automação · 🤖 IA · 🎮 Desenvolvimento de Jogos',
  journey_quote:'Cada linha de código é um passo à frente. Eu não construo apenas sites — projeto experiências digitais memoráveis.',
  badge_years:'7+ anos de experiência', badge_projects:'50+ projetos', badge_skills:'Todas as habilidades',
  contact_sub:'Tem um projeto em mente? Vamos construir algo incrível juntos.',
  form_title:'Enviar mensagem', form_name:'Seu nome', form_email:'Seu e-mail',
  form_subject:'Assunto', form_message:'Sua mensagem', form_send:'Enviar mensagem',
  form_success:'Mensagem enviada com sucesso!',
  ci_email:'E-mail', ci_whatsapp:'WhatsApp', ci_messenger:'Messenger', ci_location:'Localização',
  footer_text:'Feito com paixão &amp; código.',
  quote_author:'— Shakil Ahmed',
},

/* ════════════ Русский ════════════ */
ru: {
  nav_home:'Главная', nav_about:'Обо мне', nav_skills:'Навыки',
  nav_projects:'Проекты', nav_journey:'Путь', nav_contact:'Контакты',
  tag_about:'Обо мне', tag_skills:'Экспертиза', tag_projects:'Моя работа', tag_contact:'Связаться',
  hero_hello:"Привет, я",
  avail_text:'Доступен для проектов',
  hero_desc:'Я специализируюсь на создании высокопроизводительных, адаптивных и современных сайтов на HTML, CSS и JavaScript. Как разработчик WordPress и создатель плагинов, я предоставляю полные веб-решения — от дизайна до развёртывания.',
  btn_hire:'Нанять меня', btn_talk:'Поговорим',
  heading_about:'Обо <span>мне</span>',
  heading_skills:'Мои <span>навыки</span>',
  heading_projects:'Мои <span>проекты</span>',
  heading_journey:'Мой <span>путь</span>',
  heading_contact:'Связаться <span>со мной</span>',
  about_title:'Старший инженер-программист & Full-Stack разработчик',
  about_subtitle:'🌐 Веб · ⚙️ Автоматизация · 🤖 ИИ · 🎮 Разработка игр',
  journey_quote:'Каждая строка кода — шаг вперёд. Я не просто создаю сайты — я проектирую цифровые впечатления, которые запоминаются.',
  badge_years:'7+ лет опыта', badge_projects:'50+ проектов', badge_skills:'Все навыки',
  contact_sub:'Есть проект? Давайте создадим что-то великолепное вместе.',
  form_title:'Отправить сообщение', form_name:'Ваше имя', form_email:'Ваш email',
  form_subject:'Тема', form_message:'Ваше сообщение', form_send:'Отправить',
  form_success:'Сообщение успешно отправлено!',
  ci_email:'Email', ci_whatsapp:'WhatsApp', ci_messenger:'Messenger', ci_location:'Местоположение',
  footer_text:'Создано с любовью &amp; кодом.',
  quote_author:'— Шакил Ахмед',
},

/* ════════════ 中文 ════════════ */
zh: {
  nav_home:'首页', nav_about:'关于我', nav_skills:'技能',
  nav_projects:'项目', nav_journey:'历程', nav_contact:'联系',
  tag_about:'关于我', tag_skills:'专业技能', tag_projects:'我的作品', tag_contact:'联系我',
  hero_hello:"你好，我是",
  avail_text:'可接受项目',
  hero_desc:'我专注于使用 HTML、CSS 和 JavaScript 开发高性能、响应式的现代网站。作为 WordPress 主题定制师和插件开发者，我提供从设计到部署的完整网络解决方案。',
  btn_hire:'雇用我', btn_talk:'联系我',
  heading_about:'关于<span>我</span>',
  heading_skills:'我的<span>技能</span>',
  heading_projects:'我的<span>项目</span>',
  heading_journey:'我的<span>历程</span>',
  heading_contact:'<span>联系</span>我',
  about_title:'高级软件工程师 & 全栈开发者',
  about_subtitle:'🌐 网页 · ⚙️ 自动化 · 🤖 人工智能 · 🎮 游戏开发',
  journey_quote:'每一行代码都是前进的一步。我不只是构建网站 —— 我打造令人难忘的数字体验。',
  badge_years:'7+ 年经验', badge_projects:'50+ 个项目', badge_skills:'所有技能',
  contact_sub:'有项目想法？让我们一起创造精彩。',
  form_title:'发送消息', form_name:'您的姓名', form_email:'您的邮箱',
  form_subject:'主题', form_message:'您的留言', form_send:'发送消息',
  form_success:'消息发送成功！',
  ci_email:'邮箱', ci_whatsapp:'WhatsApp', ci_messenger:'Messenger', ci_location:'位置',
  footer_text:'用热情与代码打造。',
  quote_author:'— 沙基尔·艾哈迈德',
},

/* ════════════ 日本語 ════════════ */
ja: {
  nav_home:'ホーム', nav_about:'自己紹介', nav_skills:'スキル',
  nav_projects:'実績', nav_journey:'経歴', nav_contact:'お問い合わせ',
  tag_about:'自己紹介', tag_skills:'専門知識', tag_projects:'制作実績', tag_contact:'お問い合わせ',
  hero_hello:"こんにちは、私は",
  avail_text:'プロジェクト受付中',
  hero_desc:'HTML・CSS・JavaScriptを使用した高性能でレスポンシブな最新Webサイト制作が専門です。WordPressテーマカスタマイズやプラグイン開発者として、設計からデプロイまで完全なWebソリューションを提供します。',
  btn_hire:'依頼する', btn_talk:'お話しましょう',
  heading_about:'<span>自己</span>紹介',
  heading_skills:'私の<span>スキル</span>',
  heading_projects:'制作<span>実績</span>',
  heading_journey:'私の<span>経歴</span>',
  heading_contact:'お<span>問い合わせ</span>',
  about_title:'シニアソフトウェアエンジニア & フルスタック開発者',
  about_subtitle:'🌐 Web · ⚙️ 自動化 · 🤖 AI · 🎮 ゲーム開発',
  journey_quote:'コードの一行一行が前進への一歩。私はウェブサイトを作るだけでなく、記憶に残るデジタル体験を設計します。',
  badge_years:'7年以上の経験', badge_projects:'50以上のプロジェクト', badge_skills:'全スキル',
  contact_sub:'プロジェクトのご相談はこちら。一緒に素晴らしいものを作りましょう。',
  form_title:'メッセージを送る', form_name:'お名前', form_email:'メールアドレス',
  form_subject:'件名', form_message:'メッセージ', form_send:'送信する',
  form_success:'メッセージを送信しました！',
  ci_email:'メール', ci_whatsapp:'WhatsApp', ci_messenger:'Messenger', ci_location:'場所',
  footer_text:'情熱とコードで制作されました。',
  quote_author:'— シャキル・アフメド',
},

/* ════════════ 한국어 ════════════ */
ko: {
  nav_home:'홈', nav_about:'소개', nav_skills:'기술',
  nav_projects:'프로젝트', nav_journey:'경력', nav_contact:'연락처',
  tag_about:'나에 대해', tag_skills:'전문성', tag_projects:'내 작업', tag_contact:'연락하기',
  hero_hello:"안녕하세요, 저는",
  avail_text:'프로젝트 가능',
  hero_desc:'HTML, CSS, JavaScript를 활용해 고성능, 반응형 최신 웹사이트를 개발합니다. WordPress 테마 개발자 및 플러그인 제작자로서 디자인부터 배포까지 완전한 웹 솔루션을 제공합니다.',
  btn_hire:'고용하기', btn_talk:'대화하기',
  heading_about:'나에 <span>대해</span>',
  heading_skills:'나의 <span>기술</span>',
  heading_projects:'나의 <span>프로젝트</span>',
  heading_journey:'나의 <span>경력</span>',
  heading_contact:'<span>연락</span>하기',
  about_title:'시니어 소프트웨어 엔지니어 & 풀스택 개발자',
  about_subtitle:'🌐 웹 · ⚙️ 자동화 · 🤖 AI · 🎮 게임 개발',
  journey_quote:'코드 한 줄 한 줄이 앞으로 나아가는 발걸음입니다. 저는 단순히 웹사이트를 만드는 것이 아니라 기억에 남는 디지털 경험을 설계합니다.',
  badge_years:'7년+ 경험', badge_projects:'50개+ 프로젝트', badge_skills:'모든 기술',
  contact_sub:'프로젝트가 있으신가요? 함께 멋진 것을 만들어 봐요.',
  form_title:'메시지 보내기', form_name:'이름', form_email:'이메일',
  form_subject:'제목', form_message:'메시지', form_send:'보내기',
  form_success:'메시지가 전송되었습니다!',
  ci_email:'이메일', ci_whatsapp:'WhatsApp', ci_messenger:'Messenger', ci_location:'위치',
  footer_text:'열정과 코드로 제작되었습니다.',
  quote_author:'— 샤킬 아흐메드',
},

/* ════════════ हिंदी ════════════ */
hi: {
  nav_home:'होम', nav_about:'परिचय', nav_skills:'कौशल',
  nav_projects:'परियोजनाएं', nav_journey:'सफर', nav_contact:'संपर्क',
  tag_about:'मेरे बारे में', tag_skills:'विशेषज्ञता', tag_projects:'मेरा काम', tag_contact:'संपर्क करें',
  hero_hello:"नमस्ते, मैं हूँ",
  avail_text:'प्रोजेक्ट के लिए उपलब्ध',
  hero_desc:'मैं HTML, CSS और JavaScript का उपयोग करके उच्च-प्रदर्शन, रेस्पॉन्सिव और आधुनिक वेबसाइट बनाने में माहिर हूँ। WordPress थीम कस्टमाइज़र और प्लगइन निर्माता के रूप में डिज़ाइन से डिप्लॉयमेंट तक पूर्ण वेब समाधान प्रदान करता हूँ।',
  btn_hire:'मुझे काम पर रखें', btn_talk:'बात करें',
  heading_about:'मेरे <span>बारे में</span>',
  heading_skills:'मेरे <span>कौशल</span>',
  heading_projects:'मेरे <span>प्रोजेक्ट</span>',
  heading_journey:'मेरा <span>सफर</span>',
  heading_contact:'<span>संपर्क</span> करें',
  about_title:'वरिष्ठ सॉफ्टवेयर इंजीनियर & फुल-स्टैक डेवलपर',
  about_subtitle:'🌐 वेब · ⚙️ ऑटोमेशन · 🤖 AI · 🎮 गेम प्रोग्रामिंग',
  journey_quote:'कोड की हर पंक्ति आगे बढ़ने का एक कदम है। मैं सिर्फ वेबसाइट नहीं बनाता — मैं यादगार डिजिटल अनुभव तैयार करता हूँ।',
  badge_years:'7+ साल का अनुभव', badge_projects:'50+ प्रोजेक्ट', badge_skills:'सभी कौशल',
  contact_sub:'कोई प्रोजेक्ट मन में है? मिलकर कुछ शानदार बनाते हैं।',
  form_title:'संदेश भेजें', form_name:'आपका नाम', form_email:'आपका ईमेल',
  form_subject:'विषय', form_message:'आपका संदेश', form_send:'संदेश भेजें',
  form_success:'संदेश सफलतापूर्वक भेजा गया!',
  ci_email:'ईमेल', ci_whatsapp:'व्हाट्सएप', ci_messenger:'मेसेंजर', ci_location:'स्थान',
  footer_text:'जुनून &amp; कोड से बनाया।',
  quote_author:'— शाकिल अहमद',
},

/* ════════════ Türkçe ════════════ */
tr: {
  nav_home:'Ana Sayfa', nav_about:'Hakkımda', nav_skills:'Beceriler',
  nav_projects:'Projeler', nav_journey:'Yolculuk', nav_contact:'İletişim',
  tag_about:'Hakkımda', tag_skills:'Uzmanlık', tag_projects:'Çalışmalarım', tag_contact:'İletişime Geç',
  hero_hello:"Merhaba, ben",
  avail_text:'Projeler için müsait',
  hero_desc:"HTML, CSS ve JavaScript kullanarak yüksek performanslı, duyarlı ve modern web siteleri geliştirme konusunda uzmanlaşmış durumdayım. WordPress geliştirici ve eklenti yaratıcısı olarak tasarımdan dağıtıma kadar eksiksiz web çözümleri sunuyorum.",
  btn_hire:'İşe Al', btn_talk:'Konuşalım',
  heading_about:'<span>Hakkımda</span>',
  heading_skills:'<span>Becerilerim</span>',
  heading_projects:'<span>Projelerim</span>',
  heading_journey:'<span>Yolculuğum</span>',
  heading_contact:'<span>İletişim</span>',
  about_title:'Kıdemli Yazılım Mühendisi & Full-Stack Geliştirici',
  about_subtitle:'🌐 Web · ⚙️ Otomasyon · 🤖 Yapay Zeka · 🎮 Oyun Geliştirme',
  journey_quote:"Her kod satırı ileriye doğru bir adımdır. Sadece web siteleri oluşturmuyorum — akılda kalıcı dijital deneyimler tasarlıyorum.",
  badge_years:'7+ Yıl Deneyim', badge_projects:'50+ Proje', badge_skills:'Tüm Beceriler',
  contact_sub:'Bir projen mi var? Birlikte harika şeyler inşa edelim.',
  form_title:'Mesaj Gönder', form_name:'Adınız', form_email:'E-postanız',
  form_subject:'Konu', form_message:'Mesajınız', form_send:'Mesaj Gönder',
  form_success:'Mesaj başarıyla gönderildi!',
  ci_email:'E-posta', ci_whatsapp:'WhatsApp', ci_messenger:'Messenger', ci_location:'Konum',
  footer_text:'Tutku &amp; kodla yaratıldı.',
  quote_author:'— Shakil Ahmed',
},

/* ════════════ Nederlands ════════════ */
nl: {
  nav_home:'Home', nav_about:'Over mij', nav_skills:'Vaardigheden',
  nav_projects:'Projecten', nav_journey:'Carrière', nav_contact:'Contact',
  tag_about:'Over mij', tag_skills:'Expertise', tag_projects:'Mijn werk', tag_contact:'Neem contact op',
  hero_hello:"Hallo, ik ben",
  avail_text:'Beschikbaar voor projecten',
  hero_desc:'Ik specialiseer me in het bouwen van hoogwaardige, responsieve en moderne websites met HTML, CSS en JavaScript. Als WordPress-ontwikkelaar en plugin-maker bied ik complete weboplossingen, van ontwerp tot implementatie.',
  btn_hire:'Huur mij in', btn_talk:'Laten we praten',
  heading_about:'Over <span>mij</span>',
  heading_skills:'Mijn <span>vaardigheden</span>',
  heading_projects:'Mijn <span>projecten</span>',
  heading_journey:'Mijn <span>carrière</span>',
  heading_contact:'Neem <span>contact</span> op',
  about_title:'Senior Software Engineer & Full-Stack Ontwikkelaar',
  about_subtitle:'🌐 Web · ⚙️ Automatisering · 🤖 AI · 🎮 Game Ontwikkeling',
  journey_quote:'Elke coderegel is een stap vooruit. Ik bouw niet alleen websites — ik ontwerp digitale ervaringen die bijblijven.',
  badge_years:'7+ jaar ervaring', badge_projects:'50+ projecten', badge_skills:'Alle vaardigheden',
  contact_sub:'Heb je een project? Laten we samen iets geweldigs bouwen.',
  form_title:'Stuur een bericht', form_name:'Uw naam', form_email:'Uw e-mail',
  form_subject:'Onderwerp', form_message:'Uw bericht', form_send:'Verstuur',
  form_success:'Bericht succesvol verzonden!',
  ci_email:'E-mail', ci_whatsapp:'WhatsApp', ci_messenger:'Messenger', ci_location:'Locatie',
  footer_text:'Gemaakt met passie &amp; code.',
  quote_author:'— Shakil Ahmed',
},

/* ════════════ Polski ════════════ */
pl: {
  nav_home:'Strona główna', nav_about:'O mnie', nav_skills:'Umiejętności',
  nav_projects:'Projekty', nav_journey:'Kariera', nav_contact:'Kontakt',
  tag_about:'O mnie', tag_skills:'Wiedza', tag_projects:'Moja praca', tag_contact:'Skontaktuj się',
  hero_hello:"Cześć, jestem",
  avail_text:'Dostępny do projektów',
  hero_desc:'Specjalizuję się w tworzeniu wydajnych, responsywnych i nowoczesnych stron internetowych przy użyciu HTML, CSS i JavaScript. Jako programista WordPress i twórca wtyczek dostarczam kompleksowe rozwiązania webowe – od projektu do wdrożenia.',
  btn_hire:'Zatrudnij mnie', btn_talk:'Porozmawiajmy',
  heading_about:'O <span>mnie</span>',
  heading_skills:'Moje <span>umiejętności</span>',
  heading_projects:'Moje <span>projekty</span>',
  heading_journey:'Moja <span>kariera</span>',
  heading_contact:'<span>Kontakt</span>',
  about_title:'Starszy Inżynier Oprogramowania & Full-Stack Developer',
  about_subtitle:'🌐 Web · ⚙️ Automatyzacja · 🤖 AI · 🎮 Gry',
  journey_quote:'Każda linia kodu to krok naprzód. Nie buduję tylko stron – projektuję niezapomniane doświadczenia cyfrowe.',
  badge_years:'7+ lat doświadczenia', badge_projects:'50+ projektów', badge_skills:'Wszystkie umiejętności',
  contact_sub:'Masz projekt? Stwórzmy razem coś niesamowitego.',
  form_title:'Wyślij wiadomość', form_name:'Twoje imię', form_email:'Twój e-mail',
  form_subject:'Temat', form_message:'Twoja wiadomość', form_send:'Wyślij',
  form_success:'Wiadomość wysłana!',
  ci_email:'E-mail', ci_whatsapp:'WhatsApp', ci_messenger:'Messenger', ci_location:'Lokalizacja',
  footer_text:'Stworzone z pasją &amp; kodem.',
  quote_author:'— Shakil Ahmed',
},

/* ════════════ Svenska ════════════ */
sv: {
  nav_home:'Hem', nav_about:'Om mig', nav_skills:'Färdigheter',
  nav_projects:'Projekt', nav_journey:'Resa', nav_contact:'Kontakt',
  tag_about:'Om mig', tag_skills:'Expertis', tag_projects:'Mitt arbete', tag_contact:'Kontakta mig',
  hero_hello:"Hej, jag är",
  avail_text:'Tillgänglig för projekt',
  hero_desc:'Jag specialiserar mig på att bygga högpresterande, responsiva och moderna webbplatser med HTML, CSS och JavaScript. Som WordPress-utvecklare och plugin-skapare erbjuder jag kompletta webblösningar – från design till driftsättning.',
  btn_hire:'Anlita mig', btn_talk:'Låt oss prata',
  heading_about:'Om <span>mig</span>',
  heading_skills:'Mina <span>färdigheter</span>',
  heading_projects:'Mina <span>projekt</span>',
  heading_journey:'Min <span>resa</span>',
  heading_contact:'Ta <span>kontakt</span>',
  about_title:'Senior Mjukvaruingenjör & Full-Stack Utvecklare',
  about_subtitle:'🌐 Webb · ⚙️ Automatisering · 🤖 AI · 🎮 Spelutveckling',
  journey_quote:'Varje kodrad är ett steg framåt. Jag bygger inte bara webbplatser — jag skapar digitala upplevelser som fastnar.',
  badge_years:'7+ års erfarenhet', badge_projects:'50+ projekt', badge_skills:'Alla färdigheter',
  contact_sub:'Har du ett projekt? Låt oss bygga något fantastiskt tillsammans.',
  form_title:'Skicka ett meddelande', form_name:'Ditt namn', form_email:'Din e-post',
  form_subject:'Ämne', form_message:'Ditt meddelande', form_send:'Skicka',
  form_success:'Meddelande skickat!',
  ci_email:'E-post', ci_whatsapp:'WhatsApp', ci_messenger:'Messenger', ci_location:'Plats',
  footer_text:'Skapad med passion &amp; kod.',
  quote_author:'— Shakil Ahmed',
},

/* ════════════ Indonesia ════════════ */
id: {
  nav_home:'Beranda', nav_about:'Tentang', nav_skills:'Keahlian',
  nav_projects:'Proyek', nav_journey:'Perjalanan', nav_contact:'Kontak',
  tag_about:'Tentang Saya', tag_skills:'Keahlian', tag_projects:'Karya Saya', tag_contact:'Hubungi Saya',
  hero_hello:"Halo, saya",
  avail_text:'Tersedia untuk Proyek',
  hero_desc:'Saya mengkhususkan diri dalam membangun website modern, responsif, dan berkinerja tinggi menggunakan HTML, CSS, dan JavaScript. Sebagai developer WordPress dan pembuat plugin, saya menyediakan solusi web lengkap dari desain hingga deployment.',
  btn_hire:'Rekrut Saya', btn_talk:'Mari Bicara',
  heading_about:'Tentang <span>Saya</span>',
  heading_skills:'Keahlian <span>Saya</span>',
  heading_projects:'Proyek <span>Saya</span>',
  heading_journey:'Perjalanan <span>Saya</span>',
  heading_contact:'Hubungi <span>Saya</span>',
  about_title:'Senior Software Engineer & Full-Stack Developer',
  about_subtitle:'🌐 Web · ⚙️ Otomasi · 🤖 AI · 🎮 Pengembangan Game',
  journey_quote:'Setiap baris kode adalah langkah maju. Saya tidak hanya membangun website — saya merancang pengalaman digital yang tak terlupakan.',
  badge_years:'7+ Tahun Pengalaman', badge_projects:'50+ Proyek', badge_skills:'Semua Keahlian',
  contact_sub:'Punya ide proyek? Ayo wujudkan sesuatu yang luar biasa bersama.',
  form_title:'Kirim Pesan', form_name:'Nama Anda', form_email:'Email Anda',
  form_subject:'Subjek', form_message:'Pesan Anda', form_send:'Kirim Pesan',
  form_success:'Pesan berhasil dikirim!',
  ci_email:'Email', ci_whatsapp:'WhatsApp', ci_messenger:'Messenger', ci_location:'Lokasi',
  footer_text:'Dibuat dengan semangat &amp; kode.',
  quote_author:'— Shakil Ahmed',
},

};

/* ════ LOCALE → LANG CODE ════ */
function detectLang() {
  const locale = (navigator.language || (navigator.languages && navigator.languages[0]) || 'en').toLowerCase();
  const code = locale.split('-')[0];
  if (code === 'nb' || code === 'nn') return 'no';
  if (code === 'ms') return 'id';
  return TRANSLATIONS[code] ? code : 'en';
}

/* ════ APPLY TRANSLATIONS ════ */
function applyTranslations(lang) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS['en'];

  /* RTL */
  document.documentElement.setAttribute('dir', t._dir === 'rtl' ? 'rtl' : 'ltr');

  /* Plain text: data-i18n */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });

  /* HTML content (headings with <span>): data-i18n-html */
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  /* Input placeholders */
  const ph = {
    name:    { en:'Shakil Ahmed', ar:'محمد أحمد', de:'Max Mustermann', fr:'Jean Dupont', es:'Juan García', zh:'张三', ja:'田中太郎', ko:'홍길동', hi:'राज कुमार', default:'Your Name' },
    email:   { default:'hello@example.com' },
    subject: { en:'Project Inquiry', ar:'استفسار مشروع', de:'Projektanfrage', fr:'Demande de projet', es:'Consulta de proyecto', zh:'项目咨询', ja:'プロジェクトのご相談', ko:'프로젝트 문의', hi:'प्रोजेक्ट पूछताछ', default:'Project Inquiry' },
    message: { en:'Tell me about your project...', ar:'أخبرني عن مشروعك...', de:'Erzählen Sie mir von Ihrem Projekt...', fr:'Parlez-moi de votre projet...', es:'Cuéntame sobre tu proyecto...', zh:'请告诉我您的项目需求...', ja:'プロジェクトについて教えてください...', ko:'프로젝트에 대해 알려주세요...', hi:'अपने प्रोजेक्ट के बारे में बताएं...', default:'Tell me about your project...' }
  };
  ['name','email','subject','message'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const p = ph[id];
    el.placeholder = p[lang] || p['default'] || p['en'];
  });

  document.documentElement.lang = lang;
  try { localStorage.setItem('sha_lang', lang); } catch(e){}

  showLangBadge(lang);

  /* Update active state in dropdown */
  document.querySelectorAll('#langDropdown button[data-lang]').forEach(b => {
    b.classList.toggle('active-lang', b.dataset.lang === lang);
  });
}

/* ════ LANG BADGE ════ */
function showLangBadge(lang) {
  const names = {
    en:'🌐 English', bn:'🌐 বাংলা', ar:'🌐 العربية', fr:'🌐 Français',
    de:'🌐 Deutsch', es:'🌐 Español', it:'🌐 Italiano', pt:'🌐 Português',
    ru:'🌐 Русский', zh:'🌐 中文', ja:'🌐 日本語', ko:'🌐 한국어',
    hi:'🌐 हिंदी', tr:'🌐 Türkçe', nl:'🌐 Nederlands', pl:'🌐 Polski',
    sv:'🌐 Svenska', id:'🌐 Indonesia',
  };
  let badge = document.getElementById('langBadge');
  if (!badge) {
    badge = document.createElement('div');
    badge.id = 'langBadge';
    badge.style.cssText = 'position:fixed;bottom:80px;left:50%;transform:translateX(-50%) translateY(20px);background:rgba(8,15,28,0.95);border:1px solid rgba(0,212,255,0.35);color:#eaf4ff;font-family:\'Syne\',sans-serif;font-size:0.78rem;font-weight:700;padding:8px 20px;border-radius:50px;z-index:9998;opacity:0;transition:opacity 0.35s,transform 0.35s;pointer-events:none;backdrop-filter:blur(10px);box-shadow:0 4px 20px rgba(0,212,255,0.2);';
    document.body.appendChild(badge);
  }
  badge.textContent = names[lang] || '🌐 ' + lang.toUpperCase();
  requestAnimationFrame(() => { badge.style.opacity='1'; badge.style.transform='translateX(-50%) translateY(0)'; });
  clearTimeout(badge._t);
  badge._t = setTimeout(() => { badge.style.opacity='0'; badge.style.transform='translateX(-50%) translateY(12px)'; }, 2800);
}

/* ════ LANGUAGE SWITCHER BUTTON ════ */
function buildLangSwitcher() {
  const header = document.querySelector('.header');
  if (!header || document.getElementById('langSwitcher')) return;

  /* Styles */
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ldropIn{from{opacity:0;transform:scale(0.88) translateY(-10px)}to{opacity:1;transform:scale(1) translateY(0)}}
    #langDropdown{animation:ldropIn 0.22s cubic-bezier(0.34,1.56,0.64,1) both}
    #langDropdown button{background:transparent;border:none;color:#b0ccdf;font-family:'Syne',sans-serif;font-size:0.79rem;font-weight:600;padding:7px 12px;border-radius:8px;cursor:pointer;text-align:left;display:flex;align-items:center;gap:8px;transition:0.18s;width:100%}
    #langDropdown button:hover{background:rgba(0,212,255,0.1);color:#00d4ff}
    #langDropdown button.active-lang{color:#00d4ff;background:rgba(0,212,255,0.08)}
    #langBtn:hover{background:rgba(0,212,255,0.1);border-color:#00d4ff;transform:rotate(15deg) scale(1.1)}
    #langSwitcher{position:relative;display:inline-flex;align-items:center;margin-right:4px}
    #langBtn{width:40px;height:40px;border-radius:50%;border:1.5px solid rgba(0,212,255,0.3);background:transparent;color:#00d4ff;font-size:1.2rem;cursor:pointer;transition:0.35s;display:flex;align-items:center;justify-content:center}
    #langDropdown{position:absolute;top:calc(100% + 8px);right:0;background:rgba(8,15,28,0.97);border:1px solid rgba(0,212,255,0.2);border-radius:14px;padding:8px;min-width:158px;display:none;flex-direction:column;gap:2px;z-index:9999;box-shadow:0 16px 40px rgba(0,0,0,0.55);backdrop-filter:blur(20px);max-height:340px;overflow-y:auto}
    #langDropdown::-webkit-scrollbar{width:4px}
    #langDropdown::-webkit-scrollbar-thumb{background:rgba(0,212,255,0.25);border-radius:4px}
  `;
  document.head.appendChild(style);

  const wrap = document.createElement('div'); wrap.id = 'langSwitcher';
  const btn  = document.createElement('button'); btn.id = 'langBtn';
  btn.innerHTML = '<i class="bx bx-globe"></i>';
  btn.title = 'Language / भाषा / اللغة';

  const dd = document.createElement('div'); dd.id = 'langDropdown';

  const langs = [
    ['en','🇬🇧 English'],['bn','🇧🇩 বাংলা'],['ar','🇸🇦 العربية'],
    ['fr','🇫🇷 Français'],['de','🇩🇪 Deutsch'],['es','🇪🇸 Español'],
    ['it','🇮🇹 Italiano'],['pt','🇵🇹 Português'],['ru','🇷🇺 Русский'],
    ['zh','🇨🇳 中文'],['ja','🇯🇵 日本語'],['ko','🇰🇷 한국어'],
    ['hi','🇮🇳 हिंदी'],['tr','🇹🇷 Türkçe'],['nl','🇳🇱 Nederlands'],
    ['pl','🇵🇱 Polski'],['sv','🇸🇪 Svenska'],['id','🇮🇩 Indonesia'],
  ];

  langs.forEach(([code, label]) => {
    const b = document.createElement('button');
    b.textContent = label; b.dataset.lang = code;
    b.addEventListener('click', () => { applyTranslations(code); dd.style.display='none'; });
    dd.appendChild(b);
  });

  btn.addEventListener('click', e => {
    e.stopPropagation();
    const open = dd.style.display === 'flex';
    dd.style.display = open ? 'none' : 'flex';
    if (!open) dd.style.flexDirection = 'column';
  });
  document.addEventListener('click', () => { dd.style.display = 'none'; });

  wrap.appendChild(btn); wrap.appendChild(dd);

  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) header.insertBefore(wrap, themeBtn);
  else header.appendChild(wrap);
}

/* ════ INIT ════ */
document.addEventListener('DOMContentLoaded', () => {
  let lang;
  try { lang = localStorage.getItem('sha_lang'); } catch(e){}
  if (!lang) lang = detectLang();
  applyTranslations(lang);
  buildLangSwitcher();
});

/* ══ EXTEND ALL LANGUAGES with remaining content keys ══ */
(function(){
  var ext = {
    en: {
      about_bio1: "I'm <strong style='color:var(--white)'>Md Shakil Ahmed</strong> — a Senior Software Engineer operating at the intersection of advanced full-stack web engineering, enterprise WordPress architecture, intelligent workflow automation, applied machine learning, and low-latency game programming. My singular objective: transforming complex technical challenges into highly scalable, performant, and intuitive digital realities.",
      about_bio2: "Whether designing enterprise-grade web applications, constructing fault-tolerant automated microservices pipelines, or compiling optimised rendering loops for real-time interactive games — my approach is always grounded in technical precision and clean architectural design.",
      about_quote: '"Discipline over inspiration." My foundations were shaped when I completed the memorisation of the Holy Qur\'an — an achievement that gave me profound mnemonic precision and an exceptional capacity for deep, uninterrupted focus. In modern computer science, this cognitive edge is irreplaceable.',
      stat_projects:'Projects', stat_satisfaction:'Satisfaction', stat_years:'Years Exp', stat_tech:'Technologies',
      ci_location_val:'Bangladesh',
      tl_h1:'Getting Started', tl_h2:'Learning JavaScript', tl_h3:'Plugin Development',
      tl_h5:'🤖 Workflow Automation & AI Engineering', tl_h6:'🎮 Game Development & Real-Time Systems',
      footer_text:'Crafted with passion &amp; code.',
    },
    bn: {
      about_bio1: "আমি মো. শাকিল আহমেদ — একজন সিনিয়র সফটওয়্যার ইঞ্জিনিয়ার যিনি ফুল-স্ট্যাক ওয়েব ইঞ্জিনিয়ারিং, এন্টারপ্রাইজ ওয়ার্ডপ্রেস আর্কিটেকচার, ইন্টেলিজেন্ট ওয়ার্কফ্লো অটোমেশন, অ্যাপ্লায়েড মেশিন লার্নিং এবং গেম প্রোগ্রামিং-এর সংযোগস্থলে কাজ করেন।",
      about_bio2: "এন্টারপ্রাইজ-গ্রেড ওয়েব অ্যাপ্লিকেশন ডিজাইন করা হোক বা রিয়েল-টাইম গেমের রেন্ডারিং লুপ কম্পাইল করা হোক — আমার পদ্ধতি সবসময় প্রযুক্তিগত নির্ভুলতা এবং পরিষ্কার আর্কিটেকচারাল ডিজাইনের উপর ভিত্তি করে।",
      about_quote: '"শৃঙ্খলা অনুপ্রেরণার চেয়ে শ্রেষ্ঠ।" পবিত্র কুরআন মুখস্থ সম্পন্ন করার মাধ্যমে আমার ভিত্তি তৈরি হয়েছে — এই অর্জন আমাকে গভীর মনোযোগ এবং অসাধারণ একাগ্রতার ক্ষমতা দিয়েছে।',
      stat_projects:'প্রজেক্ট', stat_satisfaction:'সন্তুষ্টি', stat_years:'বছরের অভিজ্ঞতা', stat_tech:'প্রযুক্তি',
      ci_location_val:'বাংলাদেশ',
      tl_h1:'শুরু', tl_h2:'জাভাস্ক্রিপ্ট শেখা', tl_h3:'প্লাগইন ডেভেলপমেন্ট',
      tl_h5:'🤖 অটোমেশন ও AI ইঞ্জিনিয়ারিং', tl_h6:'🎮 গেম ডেভেলপমেন্ট',
      footer_text:'আবেগ ও কোড দিয়ে তৈরি।',
    },
    ar: {
      about_bio1: "أنا محمد شاكيل أحمد — مهندس برمجيات أول يعمل عند تقاطع هندسة الويب المتكاملة وهندسة WordPress المؤسسية وأتمتة سير العمل الذكية والتعلم الآلي التطبيقي وبرمجة الألعاب.",
      about_bio2: "سواء كان تصميم تطبيقات ويب على مستوى المؤسسات، أو بناء خطوط أنابيب مؤتمتة، أو تجميع حلقات عرض محسّنة للألعاب — نهجي مبني دائمًا على الدقة التقنية والتصميم المعماري النظيف.",
      about_quote: '"الانضباط فوق الإلهام." تشكّلت أسسي حين أتممت حفظ القرآن الكريم — إنجاز منحني دقةً ذهنية عميقة وقدرة استثنائية على التركيز العميق.',
      stat_projects:'مشروع', stat_satisfaction:'رضا العملاء', stat_years:'سنوات خبرة', stat_tech:'تقنية',
      ci_location_val:'بنغلاديش',
      tl_h1:'البداية', tl_h2:'تعلّم JavaScript', tl_h3:'تطوير الإضافات',
      tl_h5:'🤖 أتمتة سير العمل والذكاء الاصطناعي', tl_h6:'🎮 تطوير الألعاب',
      footer_text:'صُنع بشغف وكود.',
    },
    fr: {
      about_bio1: "Je suis Md Shakil Ahmed — ingénieur logiciel senior à l'intersection du développement web full-stack avancé, de l'architecture WordPress d'entreprise, de l'automatisation intelligente des workflows, de l'apprentissage automatique appliqué et de la programmation de jeux.",
      about_bio2: "Que ce soit pour concevoir des applications web d'entreprise, construire des pipelines d'automatisation ou compiler des boucles de rendu optimisées pour des jeux en temps réel — mon approche est toujours ancrée dans la précision technique.",
      about_quote: '"La discipline prime sur l\'inspiration." Mes fondations ont été forgées lorsque j\'ai mémorisé le Saint Coran — une réalisation qui m\'a donné une précision mnémotechnique profonde et une capacité exceptionnelle à la concentration.',
      stat_projects:'Projets', stat_satisfaction:'Satisfaction', stat_years:'Ans d\'exp.', stat_tech:'Technologies',
      ci_location_val:'Bangladesh',
      tl_h1:'Débuts', tl_h2:'Apprentissage de JavaScript', tl_h3:'Développement de plugins',
      tl_h5:'🤖 Automatisation & IA', tl_h6:'🎮 Développement de jeux',
      footer_text:'Conçu avec passion &amp; code.',
    },
    de: {
      about_bio1: "Ich bin Md Shakil Ahmed — Senior Software Engineer an der Schnittstelle von Full-Stack-Webentwicklung, Enterprise WordPress, intelligenter Workflow-Automatisierung, angewandtem maschinellen Lernen und Spielprogrammierung.",
      about_bio2: "Ob Enterprise-Webanwendungen, fehlertolerante Automatisierungspipelines oder optimierte Rendering-Loops für Echtzeit-Spiele — mein Ansatz basiert stets auf technischer Präzision und sauberem Architekturdesign.",
      about_quote: '"Disziplin über Inspiration." Mein Fundament wurde geformt, als ich den Heiligen Koran auswendig lernte — eine Leistung, die mir präzises Gedächtnis und außergewöhnliche Konzentrationsfähigkeit verlieh.',
      stat_projects:'Projekte', stat_satisfaction:'Zufriedenheit', stat_years:'Jahre Erfahrung', stat_tech:'Technologien',
      ci_location_val:'Bangladesch',
      tl_h1:'Anfänge', tl_h2:'JavaScript lernen', tl_h3:'Plugin-Entwicklung',
      tl_h5:'🤖 Workflow-Automatisierung & KI', tl_h6:'🎮 Spielentwicklung',
      footer_text:'Mit Leidenschaft &amp; Code gestaltet.',
    },
    es: {
      about_bio1: "Soy Md Shakil Ahmed — Ingeniero de Software Senior en la intersección del desarrollo web full-stack, arquitectura WordPress empresarial, automatización inteligente de flujos de trabajo, aprendizaje automático aplicado y programación de juegos.",
      about_bio2: "Ya sea diseñando aplicaciones web empresariales, construyendo pipelines de automatización o compilando bucles de renderizado para juegos en tiempo real — mi enfoque siempre se basa en la precisión técnica.",
      about_quote: '"La disciplina sobre la inspiración." Mis bases se formaron cuando memoricé el Sagrado Corán — un logro que me dio precisión mnemónica profunda y capacidad excepcional de concentración.',
      stat_projects:'Proyectos', stat_satisfaction:'Satisfacción', stat_years:'Años de exp.', stat_tech:'Tecnologías',
      ci_location_val:'Bangladesh',
      tl_h1:'Comienzos', tl_h2:'Aprendiendo JavaScript', tl_h3:'Desarrollo de plugins',
      tl_h5:'🤖 Automatización & IA', tl_h6:'🎮 Desarrollo de juegos',
      footer_text:'Hecho con pasión &amp; código.',
    },
    it: { about_bio1:"Sono Md Shakil Ahmed — Ingegnere Software Senior all'intersezione tra sviluppo web full-stack avanzato, architettura WordPress enterprise, automazione intelligente dei workflow, machine learning applicato e programmazione di giochi.", about_bio2:"Che si tratti di progettare applicazioni web enterprise o cicli di rendering per giochi in tempo reale — il mio approccio si basa sempre sulla precisione tecnica.", about_quote:'"La disciplina prevale sull\'ispirazione." Le mie basi si sono formate quando ho memorizzato il Santo Corano — un traguardo che mi ha conferito precisione mnemonica profonda.', stat_projects:'Progetti', stat_satisfaction:'Soddisfazione', stat_years:'Anni di esp.', stat_tech:'Tecnologie', ci_location_val:'Bangladesh', tl_h1:'Inizi', tl_h2:'Imparare JavaScript', tl_h3:'Sviluppo plugin', tl_h5:'🤖 Automazione & IA', tl_h6:'🎮 Sviluppo giochi', footer_text:'Realizzato con passione &amp; codice.',},
    pt: { about_bio1:"Sou Md Shakil Ahmed — Engenheiro de Software Sênior na intersecção entre desenvolvimento web full-stack, arquitetura WordPress enterprise, automação inteligente de workflows, aprendizado de máquina aplicado e programação de jogos.", about_bio2:"Seja projetando aplicações web empresariais ou compilando loops de renderização para jogos em tempo real — minha abordagem se baseia sempre em precisão técnica.", about_quote:'"A disciplina supera a inspiração." Minha base foi moldada quando memorizei o Sagrado Alcorão — uma conquista que me deu precisão mnemônica profunda.', stat_projects:'Projetos', stat_satisfaction:'Satisfação', stat_years:'Anos de exp.', stat_tech:'Tecnologias', ci_location_val:'Bangladesh', tl_h1:'Começos', tl_h2:'Aprendendo JavaScript', tl_h3:'Desenvolvimento de plugins', tl_h5:'🤖 Automação & IA', tl_h6:'🎮 Desenvolvimento de jogos', footer_text:'Feito com paixão &amp; código.',},
    ru: { about_bio1:"Я Md Shakil Ahmed — старший инженер-программист на пересечении full-stack веб-разработки, корпоративной архитектуры WordPress, интеллектуальной автоматизации рабочих процессов, прикладного машинного обучения и программирования игр.", about_bio2:"Будь то проектирование корпоративных веб-приложений или компиляция оптимизированных циклов рендеринга для игр — мой подход основан на технической точности.", about_quote:'"Дисциплина важнее вдохновения." Мой фундамент был заложен, когда я выучил наизусть Священный Коран — достижение, которое дало мне глубокую мнемоническую точность.', stat_projects:'Проектов', stat_satisfaction:'Удовлетворённость', stat_years:'Лет опыта', stat_tech:'Технологий', ci_location_val:'Бангладеш', tl_h1:'Начало', tl_h2:'Изучение JavaScript', tl_h3:'Разработка плагинов', tl_h5:'🤖 Автоматизация и ИИ', tl_h6:'🎮 Разработка игр', footer_text:'Создано с любовью &amp; кодом.',},
    zh: { about_bio1:"我是 Md Shakil Ahmed — 一位资深软件工程师，专注于全栈 Web 开发、企业级 WordPress 架构、智能工作流自动化、应用机器学习和游戏编程的交汇领域。", about_bio2:"无论是设计企业级 Web 应用还是为实时游戏编译渲染循环——我的方法始终建立在技术精确性和清晰的架构设计基础上。", about_quote:'"纪律胜于灵感。" 我完成了《古兰经》的背诵——这一成就赋予了我深刻的记忆精度和非凡的专注能力。', stat_projects:'个项目', stat_satisfaction:'满意度', stat_years:'年经验', stat_tech:'项技术', ci_location_val:'孟加拉国', tl_h1:'起步', tl_h2:'学习 JavaScript', tl_h3:'插件开发', tl_h5:'🤖 自动化与 AI', tl_h6:'🎮 游戏开发', footer_text:'用热情与代码打造。',},
    ja: { about_bio1:"私はMd Shakil Ahmedです。フルスタックWeb開発、エンタープライズWordPressアーキテクチャ、インテリジェントなワークフロー自動化、応用機械学習、ゲームプログラミングの交差点で活躍するシニアソフトウェアエンジニアです。", about_bio2:"企業向けWebアプリの設計からリアルタイムゲームのレンダリングループのコンパイルまで、常に技術的精度とクリーンなアーキテクチャを基盤としています。", about_quote:'"規律はインスピレーションに勝る。" 聖クルアーンを暗記することで、深い集中力と卓越した記憶精度が培われました。', stat_projects:'プロジェクト', stat_satisfaction:'満足度', stat_years:'年の経験', stat_tech:'技術', ci_location_val:'バングラデシュ', tl_h1:'はじめの一歩', tl_h2:'JavaScript習得', tl_h3:'プラグイン開発', tl_h5:'🤖 自動化とAI', tl_h6:'🎮 ゲーム開発', footer_text:'情熱とコードで制作されました。',},
    ko: { about_bio1:"저는 Md Shakil Ahmed입니다. 풀스택 웹 엔지니어링, 엔터프라이즈 WordPress 아키텍처, 지능형 워크플로우 자동화, 응용 머신러닝, 게임 프로그래밍의 교차점에서 활동하는 시니어 소프트웨어 엔지니어입니다.", about_bio2:"엔터프라이즈급 웹 애플리케이션 설계부터 실시간 게임 렌더링 루프 컴파일까지, 항상 기술적 정밀성과 깔끔한 아키텍처 설계를 기반으로 합니다.", about_quote:'"영감보다 규율이 우선입니다." 성스러운 꾸란을 암기함으로써 깊은 집중력과 탁월한 기억 정확도를 갖추게 되었습니다.', stat_projects:'프로젝트', stat_satisfaction:'만족도', stat_years:'년 경험', stat_tech:'기술', ci_location_val:'방글라데시', tl_h1:'시작', tl_h2:'JavaScript 학습', tl_h3:'플러그인 개발', tl_h5:'🤖 자동화 & AI', tl_h6:'🎮 게임 개발', footer_text:'열정과 코드로 제작되었습니다.',},
    hi: { about_bio1:"मैं Md Shakil Ahmed हूँ — एक वरिष्ठ सॉफ्टवेयर इंजीनियर जो फुल-स्टैक वेब इंजीनियरिंग, एंटरप्राइज WordPress आर्किटेक्चर, इंटेलिजेंट वर्कफ्लो ऑटोमेशन, अप्लाइड मशीन लर्निंग और गेम प्रोग्रामिंग के संगम पर काम करता है।", about_bio2:"चाहे एंटरप्राइज वेब ऐप्लिकेशन डिज़ाइन करना हो या रियल-टाइम गेम के लिए रेंडरिंग लूप कंपाइल करना — मेरा दृष्टिकोण हमेशा तकनीकी सटीकता पर आधारित है।", about_quote:'"अनुशासन प्रेरणा से ऊपर है।" पवित्र कुरान को कंठस्थ करने से मुझे गहरी स्मरण शक्ति और असाधारण एकाग्रता मिली।', stat_projects:'प्रोजेक्ट', stat_satisfaction:'संतुष्टि', stat_years:'साल का अनुभव', stat_tech:'तकनीक', ci_location_val:'बांग्लादेश', tl_h1:'शुरुआत', tl_h2:'JavaScript सीखना', tl_h3:'Plugin Development', tl_h5:'🤖 ऑटोमेशन & AI', tl_h6:'🎮 गेम डेवलपमेंट', footer_text:'जुनून &amp; कोड से बनाया।',},
    tr: { about_bio1:"Ben Md Shakil Ahmed — ileri düzey full-stack web mühendisliği, kurumsal WordPress mimarisi, akıllı iş akışı otomasyonu, uygulamalı makine öğrenmesi ve oyun programlamanın kesişiminde çalışan Kıdemli Yazılım Mühendisiyim.", about_bio2:"Kurumsal web uygulamaları tasarlamak veya gerçek zamanlı oyunlar için render döngüleri derlemek olsun — yaklaşımım her zaman teknik hassasiyet üzerine kurulur.", about_quote:'"Disiplin ilhamın önünde gelir." Kutsal Kuran\'ı ezberleyerek derin bir hafıza hassasiyeti ve olağanüstü bir odaklanma kapasitesi kazandım.', stat_projects:'Proje', stat_satisfaction:'Memnuniyet', stat_years:'Yıl Deneyim', stat_tech:'Teknoloji', ci_location_val:'Bangladeş', tl_h1:'Başlangıç', tl_h2:'JavaScript Öğrenme', tl_h3:'Eklenti Geliştirme', tl_h5:'🤖 Otomasyon & Yapay Zeka', tl_h6:'🎮 Oyun Geliştirme', footer_text:'Tutku &amp; kodla yaratıldı.',},
    nl: { about_bio1:"Ik ben Md Shakil Ahmed — Senior Software Engineer op het snijpunt van geavanceerde full-stack webontwikkeling, enterprise WordPress-architectuur, intelligente workflowautomatisering, toegepast machine learning en game-programmering.", about_bio2:"Of het nu gaat om enterprise-webapplicaties of het compileren van renderingloops voor real-time games — mijn aanpak is altijd gebaseerd op technische precisie.", about_quote:'"Discipline boven inspiratie." Mijn basis werd gevormd toen ik de Heilige Koran memoriseerde — een prestatie die mij diepe mnemonische precisie gaf.', stat_projects:'Projecten', stat_satisfaction:'Tevredenheid', stat_years:'Jaar ervaring', stat_tech:'Technologieën', ci_location_val:'Bangladesh', tl_h1:'Begin', tl_h2:'JavaScript leren', tl_h3:'Pluginontwikkeling', tl_h5:'🤖 Automatisering & AI', tl_h6:'🎮 Spelontwikkeling', footer_text:'Gemaakt met passie &amp; code.',},
    pl: { about_bio1:"Jestem Md Shakil Ahmed — starszy inżynier oprogramowania na styku zaawansowanego full-stack web engineeringu, korporacyjnej architektury WordPress, automatyzacji przepływów pracy, uczenia maszynowego i programowania gier.", about_bio2:"Czy to projektowanie aplikacji webowych klasy enterprise, czy kompilowanie pętli renderowania dla gier w czasie rzeczywistym — moje podejście zawsze opiera się na precyzji technicznej.", about_quote:'"Dyscyplina ponad inspirację." Moje fundamenty ukształtowały się, gdy ukończyłem memoryzację Świętego Koranu — osiągnięcie, które dało mi precyzję mnemoniczną.', stat_projects:'Projektów', stat_satisfaction:'Satysfakcja', stat_years:'Lat doświadczenia', stat_tech:'Technologii', ci_location_val:'Bangladesz', tl_h1:'Początki', tl_h2:'Nauka JavaScript', tl_h3:'Tworzenie wtyczek', tl_h5:'🤖 Automatyzacja & AI', tl_h6:'🎮 Tworzenie gier', footer_text:'Stworzone z pasją &amp; kodem.',},
    sv: { about_bio1:"Jag är Md Shakil Ahmed — Senior Software Engineer i skärningspunkten mellan avancerad full-stack webbutveckling, WordPress-arkitektur på företagsnivå, intelligent arbetsflödesautomation, tillämpad maskininlärning och spelprogrammering.", about_bio2:"Oavsett om det gäller att designa webbapplikationer på företagsnivå eller att kompilera renderingsloops för realtidsspel — mitt tillvägagångssätt grundas alltid på teknisk precision.", about_quote:'"Disciplin framför inspiration." Mina grunder formades när jag memorerade den Heliga Koranen — en prestation som gav mig djup mnemonisk precision.', stat_projects:'Projekt', stat_satisfaction:'Nöjdhet', stat_years:'Års erfarenhet', stat_tech:'Teknologier', ci_location_val:'Bangladesh', tl_h1:'Början', tl_h2:'Lära sig JavaScript', tl_h3:'Plugin-utveckling', tl_h5:'🤖 Automatisering & AI', tl_h6:'🎮 Spelutveckling', footer_text:'Skapad med passion &amp; kod.',},
    id: { about_bio1:"Saya Md Shakil Ahmed — Senior Software Engineer yang bekerja di persimpangan rekayasa web full-stack tingkat lanjut, arsitektur WordPress enterprise, otomatisasi alur kerja cerdas, machine learning terapan, dan pemrograman game.", about_bio2:"Baik merancang aplikasi web enterprise maupun mengompilasi loop rendering untuk game real-time — pendekatan saya selalu didasarkan pada presisi teknis.", about_quote:'"Disiplin di atas inspirasi." Fondasi saya terbentuk ketika saya menghafal Al-Qur\'an Suci — pencapaian yang memberi saya ketepatan mnemonik mendalam.', stat_projects:'Proyek', stat_satisfaction:'Kepuasan', stat_years:'Tahun Pengalaman', stat_tech:'Teknologi', ci_location_val:'Bangladesh', tl_h1:'Awal Mula', tl_h2:'Belajar JavaScript', tl_h3:'Pengembangan Plugin', tl_h5:'🤖 Otomasi & AI', tl_h6:'🎮 Pengembangan Game', footer_text:'Dibuat dengan semangat &amp; kode.',},
  };

  // Merge into TRANSLATIONS object
  Object.keys(ext).forEach(function(lang) {
    if (TRANSLATIONS[lang]) {
      Object.assign(TRANSLATIONS[lang], ext[lang]);
    }
  });
})();
