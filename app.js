// ============================================================================
// Tor zu Deutschland - Production Application (Zero-Cost Architecture)
// ============================================================================
const { useState, useEffect, useRef, useMemo, useCallback } = React;

// === 1. CONFIGURATION & SUPABASE CLIENT ===
const SUPABASE_URL = 'https://ldatleskngsvoxwbiqtd.supabase.co';
const SUPABASE_KEY = 'sb_publishable_6UXiEWOS8YkGZTiT2jQRlA_K7HgONtL';
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const WHATSAPP_NUMBER = '212680193427';
const PAYPAL_ME_URL = 'https://paypal.me/torzudeutschland';
const HUAWEI_APPGALLERY_URL = ''; // Set Huawei AppGallery listing URL once published
const FREE_PREVIEW_LIMIT = 4;

const openWhatsApp = (msg) => {
  const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
  const a = document.createElement('a');
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};

// === 2. LANGUAGES & UI DICTIONARY (NO EMOJIS) ===
const LANGS = [
  { c: 'ma', code: 'MA', n: 'الدارجة المغربية' },
  { c: 'ar', code: 'AR', n: 'العربية الفصحى' },
  { c: 'en', code: 'EN', n: 'English' },
  { c: 'fr', code: 'FR', n: 'Français' },
  { c: 'hi', code: 'HI', n: 'हिन्दी' },
  { c: 'id', code: 'ID', n: 'Indonesia' },
  { c: 'tl', code: 'TL', n: 'Filipino' },
  { c: 'fa', code: 'FA', n: 'فارسی' },
  { c: 'sw', code: 'SW', n: 'Kiswahili' },
  { c: 'uz', code: 'UZ', n: "O'zbek" },
  { c: 'ne', code: 'NE', n: 'नेपाली' },
  { c: 'de', code: 'DE', n: 'Deutsch' },
];

const UI_TEXTS = {
  ar: {
    app_name: 'Tor zu Deutschland',
    app_sub: 'باب ألمانيا للتحضير لامتحانات B1 و B2',
    choose_lang: 'اختر لغة الواجهة',
    welcome: 'مرحباً بك',
    auth_sub: 'أنشئ حساباً فريداً أو سجل الدخول للمتابعة',
    username_ph: 'اسم المستخدم (حروف وأرقام فقط)',
    pass_ph: 'كلمة المرور (6 أحرف على الأقل)',
    login_btn: 'تسجيل الدخول',
    signup_btn: 'إنشاء حساب جديد',
    or_txt: 'أو',
    guest_btn: 'دخول كزائر (4 دروس مجانية)',
    forgot_pass: 'نسيت كلمة المرور؟ تواصل معنا عبر واتساب',
    lesen: 'القراءة',
    horen: 'الاستماع',
    schreiben: 'الكتابة',
    sprechen: 'المحادثة',
    pruefung: 'الامتحانات',
    search_ph: 'ابحث عن عنوان الدرس...',
    upgrade_gold: 'الترقية إلى النسخة الكاملة',
    pro_badge: 'PRO',
    trial_badge: 'تجربة مجانية',
    free_badge: 'مجاني',
    guest_badge: 'زائر',
    check_btn: 'تصحيح الإجابات',
    reset_btn: 'إعادة المحاولة',
    back_btn: 'رجوع',
    gap_num: 'اختر الإجابة للفراغ رقم',
    choose_word_gap: 'اختر الكلمة المناسبة للفراغ رقم',
    story_memo: 'القصة المساعدة للحفظ',
    codes_tab: 'الأكواد',
    sentences_tab: 'الجمل',
    correct: 'صحيح',
    wrong: 'خطأ',
    no_audio: 'التسجيل الصوتي غير متوفر حالياً',
    locked_title: 'محتوى مخصص للمشتركين',
    locked_desc: 'قم بترقية حسابك لفتح جميع الدروس والامتحانات والحلول النموذجية.',
    install_title: 'ثبّت التطبيق أولاً للبدء',
    install_desc: 'للحصول على حساب شخصي وفترة التجربة المجانية وفتح جميع المزايا، يرجى تثبيت التطبيق على جهازك.',
    install_btn: 'تثبيت التطبيق الآن',
    preview_btn: 'معاينة 4 دروس مجانية في المتصفح',
    session_kicked: 'تم تسجيل الدخول إلى حسابك من جهاز آخر. يمكنك استخدام جهاز واحد فقط في نفس الوقت.',
    days_left: 'الأيام المتبقية',
    settings: 'الإعدادات والحساب',
    logout: 'تسجيل الخروج',
    change_lang: 'تغيير اللغة',
    wa_upgrade_msg: 'مرحباً، أريد تفعيل اشتراك Tor zu Deutschland لحسابي: ',
    wa_forgot_msg: 'مرحباً، نسيت كلمة المرور لحسابي في Tor zu Deutschland. اسم المستخدم: ',
  },
  ma: {
    app_name: 'Tor zu Deutschland',
    app_sub: 'باب ألمانيا للتحضير لامتحانات B1 و B2',
    choose_lang: 'اختار اللغة ديالك',
    welcome: 'مرحبا بيك',
    auth_sub: 'صاوب حساب جديد ولا دخل لحسابك باش تكمل',
    username_ph: 'اسم المستخدم (حروف وأرقام)',
    pass_ph: 'كلمة السر (على الأقل 6 حروف)',
    login_btn: 'تسجيل الدخول',
    signup_btn: 'فتح حساب جديد',
    or_txt: 'أو',
    guest_btn: 'دخول كزائر (4 دروس مجانية)',
    forgot_pass: 'نسيتي كلمة السر؟ تواصل معانا ف واتساب',
    lesen: 'القراءة',
    horen: 'الاستماع',
    schreiben: 'الكتابة',
    sprechen: 'المحادثة',
    pruefung: 'الامتحانات',
    search_ph: 'قلب على سمية الدرس...',
    upgrade_gold: 'ترقية الحساب (Upgrade to Pro)',
    pro_badge: 'PRO',
    trial_badge: 'تجربة مجانية',
    free_badge: 'مجاني',
    guest_badge: 'زائر',
    check_btn: 'صحح الإجابات',
    reset_btn: 'عاود من الأول',
    back_btn: 'رجوع',
    gap_num: 'اختار الجواب للفراغ رقم',
    choose_word_gap: 'اختار الكلمة للفراغ رقم',
    story_memo: 'القصة باش تعقل',
    codes_tab: 'الأكواد',
    sentences_tab: 'الجمل',
    correct: 'صحيح',
    wrong: 'غلط',
    no_audio: 'التسجيل الصوتي ما كاينش دابا',
    locked_title: 'هاد الدرس مقفول',
    locked_desc: 'دير الترقية باش تفتح كاع الدروس والامتحانات والحلول.',
    install_title: 'ثبت التطبيق ف هاتفك أولاً',
    install_desc: 'باش تصاوب حساب وتاخد التجربة المجانية وتفتح كاع الدروس، ثبت التطبيق عندك أولاً.',
    install_btn: 'تثبيت التطبيق دابا',
    preview_btn: 'جرب 4 دروس مجانية ف المتصفح فقط',
    session_kicked: 'تم الدخول لحسابك من تيليفون أو جهاز آخر. مسموح جهاز واحد فقط.',
    days_left: 'الأيام اللي بقات',
    settings: 'الإعدادات والحساب',
    logout: 'تسجيل الخروج',
    change_lang: 'بدل اللغة',
    wa_upgrade_msg: 'السلام عليكم، بغيت نفعل الاشتراك في Tor zu Deutschland. الحساب ديالي: ',
    wa_forgot_msg: 'السلام عليكم، نسيت كلمة السر في Tor zu Deutschland. اسم المستخدم: ',
  },
  de: {
    app_name: 'Tor zu Deutschland',
    app_sub: 'Prüfungsvorbereitung Deutsch B1 & B2',
    choose_lang: 'Sprache wählen',
    welcome: 'Willkommen',
    auth_sub: 'Konto erstellen oder anmelden',
    username_ph: 'Benutzername',
    pass_ph: 'Passwort (min. 6 Zeichen)',
    login_btn: 'Anmelden',
    signup_btn: 'Konto erstellen',
    or_txt: 'oder',
    guest_btn: 'Als Gast fortfahren (4 Lektionen frei)',
    forgot_pass: 'Passwort vergessen? Support per WhatsApp',
    lesen: 'Lesen',
    horen: 'Hören',
    schreiben: 'Schreiben',
    sprechen: 'Sprechen',
    pruefung: 'Prüfungen',
    search_ph: 'Thema suchen...',
    upgrade_gold: 'Upgrade to Pro',
    pro_badge: 'PRO',
    trial_badge: 'Testphase',
    free_badge: 'Kostenlos',
    guest_badge: 'Gast',
    check_btn: 'Antworten prüfen',
    reset_btn: 'Zurücksetzen',
    back_btn: 'Zurück',
    gap_num: 'Lücke Nummer',
    choose_word_gap: 'Wort für Lücke wählen',
    story_memo: 'Merkhilfe / Geschichte',
    codes_tab: 'Codes',
    sentences_tab: 'Sätze',
    correct: 'Richtig',
    wrong: 'Falsch',
    no_audio: 'Audio derzeit nicht verfügbar',
    locked_title: 'Pro-Inhalt gesperrt',
    locked_desc: 'Upgrade auf Pro, um alle Lektionen und Prüfungen freizuschalten.',
    install_title: 'App zuerst installieren',
    install_desc: 'Installiere die App auf deinem Gerät für das volle Erlebnis und die kostenlose Testphase.',
    install_btn: 'App jetzt installieren',
    preview_btn: '4 kostenlose Lektionen im Browser ansehen',
    session_kicked: 'Anmeldung auf einem anderen Gerät erkannt. Nur eine aktive Sitzung erlaubt.',
    days_left: 'Verbleibende Tage',
    settings: 'Einstellungen & Konto',
    logout: 'Abmelden',
    change_lang: 'Sprache ändern',
    wa_upgrade_msg: 'Hallo, ich möchte Tor zu Deutschland Pro aktivieren. Benutzername: ',
    wa_forgot_msg: 'Hallo, ich habe mein Passwort vergessen. Benutzername: ',
  },
  en: {
    app_name: 'Tor zu Deutschland',
    app_sub: 'German B1 & B2 Exam Preparation',
    choose_lang: 'Choose Language',
    welcome: 'Welcome',
    auth_sub: 'Sign in or create a unique username account',
    username_ph: 'Username (letters & numbers)',
    pass_ph: 'Password (min 6 characters)',
    login_btn: 'Sign In',
    signup_btn: 'Create Account',
    or_txt: 'or',
    guest_btn: 'Continue as Guest (4 Free Lessons)',
    forgot_pass: 'Forgot password? Contact support on WhatsApp',
    lesen: 'Lesen',
    horen: 'Hören',
    schreiben: 'Schreiben',
    sprechen: 'Sprechen',
    pruefung: 'Exams',
    search_ph: 'Search lessons...',
    upgrade_gold: 'Upgrade to Pro',
    pro_badge: 'PRO',
    trial_badge: 'Free Trial',
    free_badge: 'Free',
    guest_badge: 'Guest',
    check_btn: 'Check Answers',
    reset_btn: 'Reset',
    back_btn: 'Back',
    gap_num: 'Choose answer for gap',
    choose_word_gap: 'Choose word for gap',
    story_memo: 'Memory Story',
    codes_tab: 'Codes',
    sentences_tab: 'Sentences',
    correct: 'Correct',
    wrong: 'Wrong',
    no_audio: 'Audio not available',
    locked_title: 'Pro Content Locked',
    locked_desc: 'Upgrade to Pro to unlock all lessons, full exams, and model answers.',
    install_title: 'Install App First',
    install_desc: 'Install Tor zu Deutschland on your device to unlock accounts, your free trial, and offline access.',
    install_btn: 'Install App Now',
    preview_btn: 'Preview 4 Free Lessons in Browser',
    session_kicked: 'You logged in from another device. Only one active device is permitted.',
    days_left: 'Days remaining',
    settings: 'Settings & Account',
    logout: 'Sign Out',
    change_lang: 'Change Language',
    wa_upgrade_msg: 'Hello, I want to activate Tor zu Deutschland Pro. Username: ',
    wa_forgot_msg: 'Hello, I forgot my password for Tor zu Deutschland. Username: ',
  },
  fr: {
    app_name: 'Tor zu Deutschland',
    app_sub: 'Préparation aux examens B1 & B2',
    choose_lang: 'Choisir la langue',
    welcome: 'Bienvenue',
    auth_sub: 'Connectez-vous ou créez votre compte',
    username_ph: 'Nom d utilisateur',
    pass_ph: 'Mot de passe (min. 6 caractères)',
    login_btn: 'Se connecter',
    signup_btn: 'Créer un compte',
    or_txt: 'ou',
    guest_btn: 'Accès invité (4 leçons gratuites)',
    forgot_pass: 'Mot de passe oublié ? Support WhatsApp',
    lesen: 'Lecture',
    horen: 'Écoute',
    schreiben: 'Écriture',
    sprechen: 'Expression orale',
    pruefung: 'Examens',
    search_ph: 'Rechercher une leçon...',
    upgrade_gold: 'Passer à Pro',
    pro_badge: 'PRO',
    trial_badge: 'Essai gratuit',
    free_badge: 'Gratuit',
    guest_badge: 'Invité',
    check_btn: 'Vérifier',
    reset_btn: 'Recommencer',
    back_btn: 'Retour',
    gap_num: 'Choisir pour le trou',
    choose_word_gap: 'Choisir le mot pour le trou',
    story_memo: 'Histoire mémo',
    codes_tab: 'Codes',
    sentences_tab: 'Phrases',
    correct: 'Vrai',
    wrong: 'Faux',
    no_audio: 'Audio indisponible',
    locked_title: 'Contenu Pro verrouillé',
    locked_desc: 'Passez à Pro pour débloquer toutes les leçons et examens.',
    install_title: 'Installer l application d abord',
    install_desc: 'Installez l application sur votre appareil pour activer votre essai gratuit.',
    install_btn: 'Installer maintenant',
    preview_btn: 'Aperçu de 4 leçons gratuites',
    session_kicked: 'Connexion détectée sur un autre appareil.',
    days_left: 'Jours restants',
    settings: 'Paramètres & Compte',
    logout: 'Déconnexion',
    change_lang: 'Changer de langue',
    wa_upgrade_msg: 'Bonjour, je souhaite activer Tor zu Deutschland Pro. Utilisateur: ',
    wa_forgot_msg: 'Bonjour, j ai oublié mon mot de passe. Utilisateur: ',
  },
  fa: {
    app_name: 'Tor zu Deutschland',
    app_sub: 'آمادگی آزمون‌های آلمانی B1 و B2',
    choose_lang: 'انتخاب زبان',
    welcome: 'خوش آمدید',
    auth_sub: 'وارد شوید یا حساب جدید بسازید',
    username_ph: 'نام کاربری (حروف و اعداد انگلیسی)',
    pass_ph: 'رمز عبور (حداقل ۶ کاراکتر)',
    login_btn: 'ورود',
    signup_btn: 'ایجاد حساب',
    or_txt: 'یا',
    guest_btn: 'ادامه به عنوان مهمان (۴ درس رایگان)',
    forgot_pass: 'رمز را فراموش کردید؟ پشتیبانی واتساپ',
    lesen: 'خواندن',
    horen: 'شنیدن',
    schreiben: 'نوشتن',
    sprechen: 'صحبت کردن',
    pruefung: 'آزمون‌ها',
    search_ph: 'جستجوی درس...',
    upgrade_gold: 'ارتقا به نسخه کامل',
    pro_badge: 'PRO',
    trial_badge: 'دوره آزمایشی',
    free_badge: 'رایگان',
    guest_badge: 'مهمان',
    check_btn: 'بررسی پاسخ‌ها',
    reset_btn: 'شروع مجدد',
    back_btn: 'بازگشت',
    gap_num: 'انتخاب پاسخ برای جای خالی',
    choose_word_gap: 'کلمه مناسب را انتخاب کنید',
    story_memo: 'داستان کمکی',
    codes_tab: 'کدها',
    sentences_tab: 'جملات',
    correct: 'صحیح',
    wrong: 'غلط',
    no_audio: 'فایل صوتی موجود نیست',
    locked_title: 'محتوای ویژه اعضا',
    locked_desc: 'برای باز کردن تمام درس‌ها و آزمون‌ها به نسخه کامل ارتقا دهید.',
    install_title: 'ابتدا برنامه را نصب کنید',
    install_desc: 'برای ایجاد حساب و دوره آزمایشی رایگان برنامه را روی دستگاه نصب کنید.',
    install_btn: 'نصب برنامه',
    preview_btn: 'مشاهده ۴ درس رایگان در مرورگر',
    session_kicked: 'ورود از دستگاه دیگری انجام شد. فقط یک دستگاه مجاز است.',
    days_left: 'روز باقی‌مانده',
    settings: 'تنظیمات و حساب',
    logout: 'خروج',
    change_lang: 'تغییر زبان',
    wa_upgrade_msg: 'سلام، می‌خواهم اشتراک Tor zu Deutschland را فعال کنم. نام کاربری: ',
    wa_forgot_msg: 'سلام، رمز عبور حساب خود را فراموش کرده‌ام. نام کاربری: ',
  },
  hi: {
    app_name: 'Tor zu Deutschland',
    app_sub: 'जर्मन B1 और B2 परीक्षा की तैयारी',
    choose_lang: 'भाषा चुनें',
    welcome: 'स्वागत है',
    auth_sub: 'साइन इन करें या नया खाता बनाएं',
    username_ph: 'उपयोगकर्ता नाम (अक्षर और अंक)',
    pass_ph: 'पासवर्ड (कम से कम 6 अक्षर)',
    login_btn: 'लॉग इन करें',
    signup_btn: 'खाता बनाएं',
    or_txt: 'या',
    guest_btn: 'अतिथि के रूप में जारी रखें (4 मुफ्त पाठ)',
    forgot_pass: 'पासवर्ड भूल गए? WhatsApp सहायता',
    lesen: 'पढ़ना',
    horen: 'सुनना',
    schreiben: 'लिखना',
    sprechen: 'बोलना',
    pruefung: 'परीक्षाएं',
    search_ph: 'पाठ खोजें...',
    upgrade_gold: 'Pro में अपग्रेड करें',
    pro_badge: 'PRO',
    trial_badge: 'मुफ्त ट्रायल',
    free_badge: 'मुफ्त',
    guest_badge: 'अतिथि',
    check_btn: 'उत्तर जांचें',
    reset_btn: 'रीसेट करें',
    back_btn: 'वापस',
    gap_num: 'रिक्त स्थान के लिए चुनें',
    choose_word_gap: 'रिक्त स्थान के लिए शब्द चुनें',
    story_memo: 'मेमोरी स्टोरी',
    codes_tab: 'कोड',
    sentences_tab: 'वाक्य',
    correct: 'सही',
    wrong: 'गलत',
    no_audio: 'ऑडियो उपलब्ध नहीं है',
    locked_title: 'Pro सामग्री लॉक है',
    locked_desc: 'सभी पाठ और परीक्षाएं खोलने के लिए Pro में अपग्रेड करें।',
    install_title: 'पहले ऐप इंस्टॉल करें',
    install_desc: 'मुफ्त ट्रायल और सभी सुविधाओं के लिए अपने डिवाइस पर ऐप इंस्टॉल करें।',
    install_btn: 'अभी इंस्टॉल करें',
    preview_btn: 'ब्राउज़र में 4 मुफ्त पाठ देखें',
    session_kicked: 'दूसरे डिवाइस से लॉगिन हुआ। एक समय में केवल एक डिवाइस की अनुमति है।',
    days_left: 'शेष दिन',
    settings: 'सेटिंग्स और खाता',
    logout: 'लॉग आउट',
    change_lang: 'भाषा बदलें',
    wa_upgrade_msg: 'नमस्ते, मैं Tor zu Deutschland Pro सक्रिय करना चाहता हूँ। उपयोगकर्ता: ',
    wa_forgot_msg: 'नमस्ते, मैं अपना पासवर्ड भूल गया हूँ। उपयोगकर्ता: ',
  },
  id: {
    app_name: 'Tor zu Deutschland',
    app_sub: 'Persiapan Ujian Bahasa Jerman B1 & B2',
    choose_lang: 'Pilih Bahasa',
    welcome: 'Selamat Datang',
    auth_sub: 'Masuk atau buat akun baru',
    username_ph: 'Nama pengguna (huruf & angka)',
    pass_ph: 'Kata sandi (min. 6 karakter)',
    login_btn: 'Masuk',
    signup_btn: 'Buat Akun',
    or_txt: 'atau',
    guest_btn: 'Lanjut sebagai Tamu (4 Pelajaran Gratis)',
    forgot_pass: 'Lupa kata sandi? Hubungi WhatsApp',
    lesen: 'Membaca',
    horen: 'Mendengar',
    schreiben: 'Menulis',
    sprechen: 'Berbicara',
    pruefung: 'Ujian',
    search_ph: 'Cari pelajaran...',
    upgrade_gold: 'Upgrade ke Pro',
    pro_badge: 'PRO',
    trial_badge: 'Uji Coba',
    free_badge: 'Gratis',
    guest_badge: 'Tamu',
    check_btn: 'Periksa Jawaban',
    reset_btn: 'Ulangi',
    back_btn: 'Kembali',
    gap_num: 'Pilih jawaban untuk celah',
    choose_word_gap: 'Pilih kata untuk celah',
    story_memo: 'Cerita Bantu',
    codes_tab: 'Kode',
    sentences_tab: 'Kalimat',
    correct: 'Benar',
    wrong: 'Salah',
    no_audio: 'Audio tidak tersedia',
    locked_title: 'Konten Pro Terkunci',
    locked_desc: 'Upgrade ke Pro untuk membuka semua pelajaran dan ujian.',
    install_title: 'Pasang Aplikasi Dulu',
    install_desc: 'Pasang aplikasi di perangkat Anda untuk mengaktifkan uji coba gratis.',
    install_btn: 'Pasang Sekarang',
    preview_btn: 'Lihat 4 pelajaran gratis di browser',
    session_kicked: 'Akun masuk dari perangkat lain. Hanya 1 perangkat yang diizinkan.',
    days_left: 'Hari tersisa',
    settings: 'Pengaturan & Akun',
    logout: 'Keluar',
    change_lang: 'Ganti Bahasa',
    wa_upgrade_msg: 'Halo, saya ingin mengaktifkan Tor zu Deutschland Pro. Username: ',
    wa_forgot_msg: 'Halo, saya lupa kata sandi Tor zu Deutschland. Username: ',
  },
  tl: {
    app_name: 'Tor zu Deutschland',
    app_sub: 'Paghahanda sa Pagsusulit sa German B1 & B2',
    choose_lang: 'Pumili ng Wika',
    welcome: 'Maligayang Pagdating',
    auth_sub: 'Mag-sign in o gumawa ng bagong account',
    username_ph: 'Username (letra at numero)',
    pass_ph: 'Password (hindi bababa sa 6 na karakter)',
    login_btn: 'Mag-sign In',
    signup_btn: 'Gumawa ng Account',
    or_txt: 'o',
    guest_btn: 'Magpatuloy bilang Bisita (4 Libreng Aralin)',
    forgot_pass: 'Nakalimutan ang password? Suporta sa WhatsApp',
    lesen: 'Pagbabasa',
    horen: 'Pakikinig',
    schreiben: 'Pagsusulat',
    sprechen: 'Pagsasalita',
    pruefung: 'Mga Pagsusulit',
    search_ph: 'Maghanap ng aralin...',
    upgrade_gold: 'Mag-upgrade sa Pro',
    pro_badge: 'PRO',
    trial_badge: 'Libreng Trial',
    free_badge: 'Libre',
    guest_badge: 'Bisita',
    check_btn: 'Suriin ang Sagot',
    reset_btn: 'I-reset',
    back_btn: 'Bumalik',
    gap_num: 'Pumili ng sagot para sa patlang',
    choose_word_gap: 'Pumili ng salita para sa patlang',
    story_memo: 'Kwento para Matandaan',
    codes_tab: 'Mga Code',
    sentences_tab: 'Mga Pangungusap',
    correct: 'Tama',
    wrong: 'Mali',
    no_audio: 'Walang available na audio',
    locked_title: 'Naka-lock ang Pro Content',
    locked_desc: 'Mag-upgrade sa Pro upang mabuksan ang lahat ng aralin at pagsusulit.',
    install_title: 'I-install Muna ang App',
    install_desc: 'I-install ang app sa iyong device para sa libreng trial at buong access.',
    install_btn: 'I-install Ngayon',
    preview_btn: 'Tingnan ang 4 libreng aralin sa browser',
    session_kicked: 'May nag-login mula sa ibang device. Isang device lang ang pinapayagan.',
    days_left: 'Natitirang araw',
    settings: 'Mga Setting at Account',
    logout: 'Mag-sign Out',
    change_lang: 'Palitan ang Wika',
    wa_upgrade_msg: 'Hello, gusto kong i-activate ang Tor zu Deutschland Pro. Username: ',
    wa_forgot_msg: 'Hello, nakalimutan ko ang password ko sa Tor zu Deutschland. Username: ',
  },
  sw: {
    app_name: 'Tor zu Deutschland',
    app_sub: 'Maandalizi ya Mitihani ya Kijerumani B1 & B2',
    choose_lang: 'Chagua Lugha',
    welcome: 'Karibu',
    auth_sub: 'Ingia au fungua akaunti mpya',
    username_ph: 'Jina la mtumiaji (herufi na namba)',
    pass_ph: 'Nenosiri (angalau herufi 6)',
    login_btn: 'Ingia',
    signup_btn: 'Fungua Akaunti',
    or_txt: 'au',
    guest_btn: 'Endelea kama Mgeni (Masomo 4 Bure)',
    forgot_pass: 'Umesahau nenosiri? Msaada wa WhatsApp',
    lesen: 'Kusoma',
    horen: 'Kusikiliza',
    schreiben: 'Kuandika',
    sprechen: 'Kuzungumza',
    pruefung: 'Mitihani',
    search_ph: 'Tafuta somo...',
    upgrade_gold: 'Boresha hadi Pro',
    pro_badge: 'PRO',
    trial_badge: 'Majaribio Bure',
    free_badge: 'Bure',
    guest_badge: 'Mgeni',
    check_btn: 'Kagua Majibu',
    reset_btn: 'Anza Upya',
    back_btn: 'Rudi',
    gap_num: 'Chagua jibu la pengo',
    choose_word_gap: 'Chagua neno la pengo',
    story_memo: 'Hadithi ya Kukumbuka',
    codes_tab: 'Misimbo',
    sentences_tab: 'Sentensi',
    correct: 'Sahihi',
    wrong: 'Si sahihi',
    no_audio: 'Sauti haipatikani',
    locked_title: 'Maudhui ya Pro Yamefungwa',
    locked_desc: 'Boresha hadi Pro kufungua masomo yote na mitihani.',
    install_title: 'Sakinisha Programu Kwanza',
    install_desc: 'Sakinisha programu kwenye kifaa chako kuanza jaribio la bure.',
    install_btn: 'Sakinisha Sasa',
    preview_btn: 'Tazama masomo 4 bure kwenye kivinjari',
    session_kicked: 'Akaunti imefunguliwa kwenye kifaa kingine. Kifaa kimoja tu kinaruhusiwa.',
    days_left: 'Siku zilizobaki',
    settings: 'Mipangilio na Akaunti',
    logout: 'Toka',
    change_lang: 'Badili Lugha',
    wa_upgrade_msg: 'Habari, nataka kuwasha Tor zu Deutschland Pro. Mtumiaji: ',
    wa_forgot_msg: 'Habari, nimesahau nenosiri langu. Mtumiaji: ',
  },
  uz: {
    app_name: 'Tor zu Deutschland',
    app_sub: 'Nemis tili B1 va B2 imtihonlariga tayyorgarlik',
    choose_lang: 'Tilni tanlang',
    welcome: 'Xush kelibsiz',
    auth_sub: 'Hisobingizga kiring yoki yangi hisob oching',
    username_ph: 'Foydalanuvchi nomi (harf va raqam)',
    pass_ph: 'Parol (kamida 6 ta belgi)',
    login_btn: 'Kirish',
    signup_btn: "Ro'yxatdan o'tish",
    or_txt: 'yoki',
    guest_btn: 'Mehmon sifatida davom etish (4 bepul dars)',
    forgot_pass: 'Parolni unutdingizmi? WhatsApp yordam',
    lesen: "O'qish",
    horen: 'Tinglash',
    schreiben: 'Yozish',
    sprechen: 'Gapirish',
    pruefung: 'Imtihonlar',
    search_ph: 'Darsni qidirish...',
    upgrade_gold: 'Pro versiyaga o‘tish',
    pro_badge: 'PRO',
    trial_badge: 'Bepul sinov',
    free_badge: 'Bepul',
    guest_badge: 'Mehmon',
    check_btn: 'Javoblarni tekshirish',
    reset_btn: 'Qayta boshlash',
    back_btn: 'Orqaga',
    gap_num: "Bo'sh joy uchun javob tanlang",
    choose_word_gap: "Bo'sh joy uchun so'z tanlang",
    story_memo: 'Eslab qolish hikoyasi',
    codes_tab: 'Kodlar',
    sentences_tab: 'Gaplar',
    correct: "To'g'ri",
    wrong: "Noto'g'ri",
    no_audio: 'Audio mavjud emas',
    locked_title: 'Pro kontent qulflangan',
    locked_desc: "Barcha darslar va imtihonlarni ochish uchun Pro ga o'ting.",
    install_title: "Avval ilovani o'rnating",
    install_desc: "Bepul sinov va barcha darslarni ochish uchun ilovani telefoningizga o'rnating.",
    install_btn: "Hozir o'rnatish",
    preview_btn: "Brauzerda 4 ta bepul darsni ko'rish",
    session_kicked: "Boshqa qurilmadan kirildi. Bir vaqtda faqat bitta qurilma ruxsat etiladi.",
    days_left: 'Qolgan kunlar',
    settings: 'Sozlamalar va Hisob',
    logout: 'Chiqish',
    change_lang: "Tilni o'zgartirish",
    wa_upgrade_msg: 'Salom, Tor zu Deutschland Pro ni faollashtirmoqchiman. Foydalanuvchi: ',
    wa_forgot_msg: 'Salom, parolimni unutdim. Foydalanuvchi: ',
  },
  ne: {
    app_name: 'Tor zu Deutschland',
    app_sub: 'जर्मन B1 र B2 परीक्षा तयारी',
    choose_lang: 'भाषा छान्नुहोस्',
    welcome: 'स्वागत छ',
    auth_sub: 'साइन इन गर्नुहोस् वा नयाँ खाता बनाउनुहोस्',
    username_ph: 'प्रयोगकर्ता नाम (अक्षर र अंक)',
    pass_ph: 'पासवर्ड (कम्तिमा ६ अक्षर)',
    login_btn: 'लग इन',
    signup_btn: 'खाता खोल्नुहोस्',
    or_txt: 'वा',
    guest_btn: 'अतिथिको रूपमा (४ नि:शुल्क पाठ)',
    forgot_pass: 'पासवर्ड बिर्सनुभयो? WhatsApp सहायता',
    lesen: 'पढाइ',
    horen: 'सुनाइ',
    schreiben: 'लेखाइ',
    sprechen: 'बोलाइ',
    pruefung: 'परीक्षाहरू',
    search_ph: 'पाठ खोज्नुहोस्...',
    upgrade_gold: 'Pro मा अपग्रेड गर्नुहोस्',
    pro_badge: 'PRO',
    trial_badge: 'नि:शुल्क परीक्षण',
    free_badge: 'नि:शुल्क',
    guest_badge: 'अतिथि',
    check_btn: 'उत्तर जाँच गर्नुहोस्',
    reset_btn: 'रिसेट',
    back_btn: 'पछाडि',
    gap_num: 'खाली ठाउँको उत्तर छान्नुहोस्',
    choose_word_gap: 'खाली ठाउँको शब्द छान्नुहोस्',
    story_memo: 'सम्झने कथा',
    codes_tab: 'कोडहरू',
    sentences_tab: 'वाक्यहरू',
    correct: 'सही',
    wrong: 'गलत',
    no_audio: 'अडियो उपलब्ध छैन',
    locked_title: 'Pro सामग्री लक छ',
    locked_desc: 'सबै पाठ र परीक्षाहरू खोल्न Pro मा अपग्रेड गर्नुहोस्।',
    install_title: 'पहिले एप इन्स्टल गर्नुहोस्',
    install_desc: 'नि:शुल्क परीक्षण र सबै सुविधाको लागि आफ्नो डिभाइसमा एप इन्स्टल गर्नुहोस्।',
    install_btn: 'अहिले इन्स्टल गर्नुहोस्',
    preview_btn: 'ब्राउजरमा ४ नि:शुल्क पाठ हेर्नुहोस्',
    session_kicked: 'अर्को डिभाइसबाट लगइन भयो। एक पटकमा एउटा मात्र डिभाइस अनुमति छ।',
    days_left: 'बाँकी दिनहरू',
    settings: 'सेटिङ र खाता',
    logout: 'लग आउट',
    change_lang: 'भाषा परिवर्तन गर्नुहोस्',
    wa_upgrade_msg: 'नमस्ते, म Tor zu Deutschland Pro सक्रिय गर्न चाहन्छु। प्रयोगकर्ता: ',
    wa_forgot_msg: 'नमस्ते, मैले पासवर्ड बिर्सें। प्रयोगकर्ता: ',
  },
};

const t = (key, lang) => UI_TEXTS?.[lang]?.[key] || UI_TEXTS?.en?.[key] || UI_TEXTS?.ar?.[key] || key;
const isRtlLang = (lang) => lang === 'ar' || lang === 'ma' || lang === 'fa';
const normalizeTitle = (s) => (s || '').toString().toLowerCase().replace(/\(\s*\d*\s*معدل\s*\)|معدل|إضافي/g, '').replace(/[\s\-_/.]+/g, '').trim();
function detectInitialLang() {
  try {
    const saved = localStorage.getItem('tz_lang');
    if (saved && LANGS.some((l) => l.c === saved)) return saved;
    const nav = (navigator.language || 'ar').toLowerCase().split('-')[0];
    if (LANGS.some((l) => l.c === nav)) return nav;
  } catch {}
  return 'ma';
}

// === 3. PLATFORM & INSTALL DETECTION ===
function detectPlatformEnv() {
  const isCapacitor = Boolean(
    window.Capacitor &&
    (typeof window.Capacitor.isNativePlatform === 'function'
      ? window.Capacitor.isNativePlatform()
      : window.Capacitor.platform === 'android' || window.Capacitor.platform === 'ios')
  ) || Boolean(window.HuaweiIAP);

  const isStandalonePWA =
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;

  const ua = navigator.userAgent || '';
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isAndroid = /Android/i.test(ua);

  let platformName = 'desktop_pwa';
  if (isCapacitor) platformName = 'android_huawei';
  else if (isIOS) platformName = 'ios_pwa';
  else if (isAndroid) platformName = 'web_pwa';

  return {
    isCapacitor,
    isStandalonePWA,
    isInstalled: isCapacitor || isStandalonePWA,
    isIOS,
    isAndroid,
    platformName,
  };
}

// === 4. DEVICE FINGERPRINT & INDEXEDDB CACHE ===
async function getDeviceFingerprint(isCapacitor) {
  try {
    if (isCapacitor && window.Capacitor?.Plugins?.Device?.getId) {
      const info = await window.Capacitor.Plugins.Device.getId();
      if (info?.identifier) return 'cap_' + info.identifier;
    }
  } catch {}

  const existing = localStorage.getItem('tz_device_fp');
  if (existing && existing.length >= 16) return existing;

  let canvasSig = '';
  try {
    const c = document.createElement('canvas');
    const ctx = c.getContext('2d');
    ctx.textBaseline = 'top';
    ctx.font = '14px Arial';
    ctx.fillText('TorZuDE_FP_v1', 2, 2);
    canvasSig = c.toDataURL().slice(-64);
  } catch {}

  const raw = [
    navigator.userAgent,
    navigator.language,
    screen.width + 'x' + screen.height + 'x' + screen.colorDepth,
    Intl.DateTimeFormat().resolvedOptions().timeZone || '',
    navigator.hardwareConcurrency || 0,
    canvasSig,
  ].join('|');

  let fp = '';
  try {
    if (crypto?.subtle) {
      const buf = new TextEncoder().encode(raw);
      const hash = await crypto.subtle.digest('SHA-256', buf);
      fp = 'web_' + Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 40);
    }
  } catch {}

  if (!fp) {
    let h = 2166136261;
    for (let i = 0; i < raw.length; i++) {
      h ^= raw.charCodeAt(i);
      h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
    }
    fp = 'web_' + Math.abs(h >>> 0).toString(16) + '_' + Math.random().toString(36).slice(2, 10);
  }

  localStorage.setItem('tz_device_fp', fp);
  return fp;
}

const IDB_NAME = 'tz_content_cache';
const IDB_STORE = 'bundles';

function openCacheDB() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) return reject(new Error('NO_IDB'));
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbGetBundle(key) {
  try {
    const db = await openCacheDB();
    return await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

async function idbSetBundle(key, value) {
  try {
    const db = await openCacheDB();
    await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(value, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch {}
}

// Merge unlocked bundle payload into window.SAHLA_DATA seamlessly
function mergeLockedBundleIntoMemory(bundlePath, payload) {
  window.SAHLA_DATA = window.SAHLA_DATA || {};
  const data = payload?.data ?? payload;
  if (!data) return;

  const mergeArr = (freeArr, lockedArr) => {
    const a = Array.isArray(freeArr) ? freeArr : [];
    const b = Array.isArray(lockedArr) ? lockedArr : [];
    const seen = new Set(a.map((x) => x.id));
    const merged = [...a];
    for (const item of b) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        merged.push(item);
      }
    }
    return merged;
  };

  if (bundlePath === 'b1_lesen.json' || bundlePath === 'b2_lesen.json') {
    const lvl = bundlePath.startsWith('b1') ? 'b1' : 'b2';
    window.SAHLA_DATA[lvl] = window.SAHLA_DATA[lvl] || {};
    window.SAHLA_DATA[lvl].lesen = window.SAHLA_DATA[lvl].lesen || {};
    for (const k of ['teil1', 'teil2', 'teil3', 'sprach1', 'sprach2']) {
      window.SAHLA_DATA[lvl].lesen[k] = mergeArr(window.SAHLA_DATA[lvl].lesen[k], data[k]);
    }
  } else if (bundlePath === 'b1_horen.json' || bundlePath === 'b2_horen.json') {
    const lvl = bundlePath.startsWith('b1') ? 'b1' : 'b2';
    window.SAHLA_DATA[lvl] = window.SAHLA_DATA[lvl] || {};
    window.SAHLA_DATA[lvl].horen = window.SAHLA_DATA[lvl].horen || {};
    for (const k of ['teil1', 'teil2', 'teil3']) {
      window.SAHLA_DATA[lvl].horen[k] = mergeArr(window.SAHLA_DATA[lvl].horen[k], data[k]);
    }
    if (data.codes) {
      window.SAHLA_DATA[lvl].horen.codes = window.SAHLA_DATA[lvl].horen.codes || {};
      window.SAHLA_DATA[lvl].horen.codes.teil2 = mergeArr(
        window.SAHLA_DATA[lvl].horen.codes.teil2,
        data.codes.teil2
      );
      if (data.codes.teil3Items) {
        window.SAHLA_DATA[lvl].horen.codes.teil3 = window.SAHLA_DATA[lvl].horen.codes.teil3 || { items: [] };
        window.SAHLA_DATA[lvl].horen.codes.teil3.items = mergeArr(
          window.SAHLA_DATA[lvl].horen.codes.teil3.items,
          data.codes.teil3Items
        );
      }
    }
  } else if (bundlePath === 'b1_schreiben.json' || bundlePath === 'b2_schreiben.json') {
    const lvl = bundlePath.startsWith('b1') ? 'b1' : 'b2';
    window.SAHLA_DATA[lvl] = window.SAHLA_DATA[lvl] || {};
    window.SAHLA_DATA[lvl].schreiben = mergeArr(window.SAHLA_DATA[lvl].schreiben, data);
  } else if (bundlePath === 'b1_sprechen.json' || bundlePath === 'b2_sprechen.json') {
    const lvl = bundlePath.startsWith('b1') ? 'b1' : 'b2';
    window.SAHLA_DATA[lvl] = window.SAHLA_DATA[lvl] || {};
    window.SAHLA_DATA[lvl].sprechen = window.SAHLA_DATA[lvl].sprechen || {};
    for (const k of ['teil1', 'teil2', 'teil3']) {
      window.SAHLA_DATA[lvl].sprechen[k] = mergeArr(window.SAHLA_DATA[lvl].sprechen[k], data[k]);
    }
  }
}

// === 5. TRANSLATION HELPERS (30-DAY LOCALSTORAGE CACHE) ===
const TRANS_CACHE = {};
const TRANS_TTL_MS = 30 * 86400 * 1000;

function hashTransText(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

function getCachedTranslation(key) {
  if (TRANS_CACHE[key]) return TRANS_CACHE[key];
  try {
    const raw = localStorage.getItem('tz_tr_' + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.v && (!parsed.exp || parsed.exp > Date.now())) {
      TRANS_CACHE[key] = parsed.v;
      return parsed.v;
    }
    localStorage.removeItem('tz_tr_' + key);
  } catch {}
  return null;
}

function setCachedTranslation(key, val) {
  TRANS_CACHE[key] = val;
  try {
    localStorage.setItem('tz_tr_' + key, JSON.stringify({ v: val, exp: Date.now() + TRANS_TTL_MS }));
  } catch {}
}

function AutoTrans({ text, lang }) {
  const targetLang = lang === 'ma' ? 'ar' : lang;
  const cacheKey = text ? `${targetLang}_${hashTransText(text)}` : '';
  const [result, setResult] = useState(() => (cacheKey ? getCachedTranslation(cacheKey) || text : text));

  useEffect(() => {
    if (!text || targetLang === 'de') {
      setResult(text);
      return;
    }
    if (targetLang === 'ar' && /[\u0600-\u06FF]/.test(text)) {
      setResult(text);
      return;
    }
    const cached = getCachedTranslation(cacheKey);
    if (cached) {
      setResult(cached);
      return;
    }
    const ctrl = new AbortController();
    fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`,
      { signal: ctrl.signal }
    )
      .then((r) => r.json())
      .then((data) => {
        if (data?.[0]) {
          const res = data[0].map((item) => item[0]).join('');
          setCachedTranslation(cacheKey, res);
          setResult(res);
        }
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, [text, targetLang, cacheKey]);

  return <span>{result}</span>;
}

function SmartTrans({ obj, lang }) {
  if (!obj) return null;
  if (typeof obj === 'string') return <AutoTrans text={obj} lang={lang} />;
  if (lang === 'ma' && obj.ma) return <span>{obj.ma}</span>;
  if ((lang === 'ar' || lang === 'ma') && (obj.ar || obj.summaryAr || obj.summary || obj.explain)) {
    return <span>{obj.ar || obj.summaryAr || obj.summary || obj.explain}</span>;
  }
  const txt = obj.de || obj.q || obj.ar || obj.summary || '';
  return <AutoTrans text={txt} lang={lang} />;
}

// === 6. CRISP MONOCHROME + FLAG ACCENT ICONS (NO EMOJIS) ===
const Icon = {
  Book: ({ c = 'currentColor', s = 22 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>,
  Headphones: ({ c = 'currentColor', s = 22 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>,
  Edit: ({ c = 'currentColor', s = 22 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>,
  Mic: ({ c = 'currentColor', s = 22 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>,
  Grad: ({ c = 'currentColor', s = 22 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>,
  Moon: ({ c = 'currentColor', s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>,
  Sun: ({ c = 'currentColor', s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/></svg>,
  Gear: ({ c = 'currentColor', s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  Play: ({ c = 'currentColor', s = 20 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill={c}><path d="M8 5v14l11-7z"/></svg>,
  Pause: ({ c = 'currentColor', s = 20 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill={c}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>,
  Left: ({ c = 'currentColor', s = 20 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>,
  Right: ({ c = 'currentColor', s = 20 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>,
  Lock: ({ c = 'currentColor', s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  Crown: ({ c = 'currentColor', s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 18h20"/><path d="M4 18 2 7l5 4 5-7 5 7 5-4-2 11Z"/></svg>,
  Download: ({ c = 'currentColor', s = 20 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  Eye: ({ c = 'currentColor', s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  Translate: ({ c = 'currentColor', s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8l6 6"/><path d="M4 14l6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="M22 22l-5-10-5 10"/><path d="M14 18h6"/></svg>,
  X: ({ c = 'currentColor', s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Clock: ({ c = 'currentColor', s = 16 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Share: ({ c = 'currentColor', s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>,
  Shield: ({ c = 'currentColor', s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
};

const LogoImage = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-label="Tor zu Deutschland">
    <rect width="100" height="100" rx="22" fill="#0F172A" />
    <rect x="2" y="2" width="96" height="96" rx="20" stroke="#334155" strokeWidth="2" fill="none" />
    {/* Minimal German Gate (Brandenburger Tor) */}
    <rect x="18" y="22" width="64" height="7" rx="3" fill="#111827" stroke="#F8FAFC" strokeWidth="1.5" />
    <rect x="18" y="33" width="64" height="6" rx="2" fill="#DD0000" />
    <rect x="18" y="42" width="64" height="5" rx="2" fill="#FFCC00" />
    <rect x="24" y="50" width="9" height="28" rx="3" fill="#F8FAFC" />
    <rect x="45.5" y="50" width="9" height="28" rx="3" fill="#F8FAFC" />
    <rect x="67" y="50" width="9" height="28" rx="3" fill="#F8FAFC" />
    <rect x="16" y="79" width="68" height="6" rx="3" fill="#FFCC00" />
  </svg>
);

// === 7. SCREENS: SPLASH, INSTALL GATE, LANGUAGE, AUTH ===
function SplashScreen() {
  return (
    <div className="splash-screen">
      <LogoImage size={120} />
      <h1 className="de" style={{ fontSize: '1.9rem', fontWeight: 900, margin: '20px 0 6px', textAlign: 'center' }}>
        Tor zu Deutschland
      </h1>
      <p style={{ margin: 0, color: 'var(--muted)', fontWeight: 700, fontSize: '0.95rem' }}>
        Deutsch B1 & B2
      </p>
    </div>
  );
}

function InstallGateScreen({ env, userLang, onEnterPreview, onSelectLang }) {
  const [canInstallPrompt, setCanInstallPrompt] = useState(Boolean(window.__DEFERRED_INSTALL_PROMPT));
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    const handler = () => setCanInstallPrompt(Boolean(window.__DEFERRED_INSTALL_PROMPT));
    window.addEventListener('tz-install-ready', handler);
    return () => window.removeEventListener('tz-install-ready', handler);
  }, []);

  const triggerPWAInstall = async () => {
    const promptEvt = window.__DEFERRED_INSTALL_PROMPT;
    if (!promptEvt) return;
    setInstalling(true);
    try {
      await promptEvt.prompt();
      await promptEvt.userChoice;
      window.__DEFERRED_INSTALL_PROMPT = null;
      setCanInstallPrompt(false);
    } finally {
      setInstalling(false);
    }
  };

  return (
    <div className="auth-screen" style={{ direction: isRtlLang(userLang) ? 'rtl' : 'ltr' }}>
      <div className="auth-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <LogoImage size={56} />
          <select
            value={userLang}
            onChange={(e) => onSelectLang(e.target.value)}
            style={{ padding: '6px 10px', borderRadius: 10, border: '1px solid var(--line)', background: 'var(--paper)', color: 'var(--text)', fontWeight: 800, fontSize: '0.85rem' }}
          >
            {LANGS.map((l) => (
              <option key={l.c} value={l.c}>{l.code} · {l.n}</option>
            ))}
          </select>
        </div>

        <h1 style={{ fontSize: '1.35rem', fontWeight: 900, margin: '0 0 8px' }}>{t('install_title', userLang)}</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.65, margin: '0 0 18px' }}>
          {t('install_desc', userLang)}
        </p>

        {canInstallPrompt ? (
          <button
            onClick={triggerPWAInstall}
            disabled={installing}
            className="auth-btn"
            style={{ background: 'var(--accent)', color: '#FFF', marginBottom: 14 }}
          >
            <Icon.Download c="#FFF" s={18} />
            <span>{t('install_btn', userLang)}</span>
          </button>
        ) : env.isIOS ? (
          <div style={{ background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 16, padding: 14, marginBottom: 14, fontSize: '0.88rem', lineHeight: 1.7 }}>
            <div style={{ fontWeight: 900, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Icon.Share c="var(--accent)" s={16} />
              <span>iPhone / iPad (Safari):</span>
            </div>
            <div>1. اضغط على زر المشاركة (Share) في شريط المتصفح بالأسفل.</div>
            <div>2. اختر "إضافة إلى الشاشة الرئيسية" (Add to Home Screen).</div>
            <div>3. افتح التطبيق من أيقونة الشاشة الرئيسية.</div>
          </div>
        ) : (
          <div style={{ background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 16, padding: 14, marginBottom: 14, fontSize: '0.88rem', lineHeight: 1.7 }}>
            <div style={{ fontWeight: 900, marginBottom: 6 }}>Chrome / Edge:</div>
            <div>اضغط على قائمة المتصفح (النقاط الثلاث أو أيقونة التثبيت في شريط العنوان) ثم اختر "تثبيت التطبيق" (Install App / Add to Home Screen)، ثم افتح التطبيق المثبت.</div>
          </div>
        )}

        {HUAWEI_APPGALLERY_URL && (
          <a
            href={HUAWEI_APPGALLERY_URL}
            className="auth-btn"
            style={{ textDecoration: 'none', background: '#111827', color: '#FFF', marginBottom: 12 }}
          >
            <span>Huawei AppGallery</span>
          </a>
        )}

        <button onClick={onEnterPreview} className="auth-btn guest">
          <Icon.Book c="var(--text)" s={18} />
          <span>{t('preview_btn', userLang)}</span>
        </button>
      </div>
    </div>
  );
}

function LanguageScreen({ onSelect }) {
  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ display: 'inline-block' }}><LogoImage size={72} /></div>
          <h2 className="de" style={{ textAlign: 'center', margin: '14px 0 4px', fontWeight: 900, fontSize: '1.35rem' }}>Tor zu Deutschland</h2>
          <p style={{ margin: 0, color: 'var(--muted)', fontWeight: 700, fontSize: '0.9rem' }}>اختر لغتك / Sprache wählen</p>
        </div>
        <div className="lang-grid">
          {LANGS.map((l) => (
            <button key={l.c} onClick={() => onSelect(l.c)} className="lang-btn">
              <span style={{ background: 'var(--ink)', color: 'var(--card)', padding: '3px 7px', borderRadius: 7, fontSize: '0.75rem', fontWeight: 900 }}>{l.code}</span>
              <span style={{ fontSize: '0.9rem', fontWeight: 800 }}>{l.n}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function AuthScreen({ userLang, onAuth, onGuest, env }) {
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrMsg('');
    const clean = username.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');
    if (clean.length < 3) {
      setErrMsg('اسم المستخدم يجب أن يتكون من 3 أحرف أو أرقام إنجليزية على الأقل.');
      return;
    }
    if (password.length < 6) {
      setErrMsg('كلمة المرور يجب أن تكون 6 أحرف على الأقل.');
      return;
    }
    setLoading(true);
    try {
      await onAuth(clean, password, mode);
    } catch (err) {
      setErrMsg(err?.message || 'تعذر تسجيل الدخول');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-screen" style={{ direction: isRtlLang(userLang) ? 'rtl' : 'ltr' }}>
      <div className="auth-card">
        <div style={{ textAlign: 'center', marginBottom: 22 }}>
          <div style={{ display: 'inline-block' }}><LogoImage size={72} /></div>
          <h2 style={{ margin: '12px 0 4px', fontWeight: 900, fontSize: '1.35rem' }}>{t('welcome', userLang)}</h2>
          <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.85rem' }}>{t('auth_sub', userLang)}</p>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 16, background: 'var(--paper)', padding: 4, borderRadius: 12, border: '1px solid var(--line)' }}>
          <button type="button" onClick={() => { setMode('login'); setErrMsg(''); }} style={{ flex: 1, padding: 10, borderRadius: 9, border: 'none', fontWeight: 900, cursor: 'pointer', background: mode === 'login' ? 'var(--ink)' : 'transparent', color: mode === 'login' ? 'var(--card)' : 'var(--muted)' }}>
            {t('login_btn', userLang)}
          </button>
          <button type="button" onClick={() => { setMode('signup'); setErrMsg(''); }} style={{ flex: 1, padding: 10, borderRadius: 9, border: 'none', fontWeight: 900, cursor: 'pointer', background: mode === 'signup' ? 'var(--ink)' : 'transparent', color: mode === 'signup' ? 'var(--card)' : 'var(--muted)' }}>
            {t('signup_btn', userLang)}
          </button>
        </div>

        {errMsg && (
          <div style={{ background: 'var(--badbg)', color: 'var(--badc)', padding: '10px 12px', borderRadius: 12, fontSize: '0.84rem', fontWeight: 700, marginBottom: 12 }}>
            {errMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <input
            className="auth-input"
            dir="ltr"
            placeholder={t('username_ph', userLang)}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoCapitalize="none"
            required
          />
          <input
            className="auth-input"
            dir="ltr"
            type="password"
            placeholder={t('pass_ph', userLang)}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? '...' : (mode === 'login' ? t('login_btn', userLang) : t('signup_btn', userLang))}
          </button>
        </form>

        {!env.isCapacitor && (
          <button
            type="button"
            onClick={() => openWhatsApp(t('wa_forgot_msg', userLang) + (username || ''))}
            style={{ width: '100%', background: 'none', border: 'none', color: 'var(--muted)', fontSize: '0.82rem', fontWeight: 700, marginTop: 12, cursor: 'pointer' }}
          >
            {t('forgot_pass', userLang)}
          </button>
        )}

        <div style={{ textAlign: 'center', margin: '14px 0', color: 'var(--muted)', fontSize: '0.85rem' }}>
          {t('or_txt', userLang)}
        </div>

        <button className="auth-btn guest" onClick={onGuest}>
          <Icon.Book c="var(--text)" s={18} />
          <span>{t('guest_btn', userLang)}</span>
        </button>
      </div>
    </div>
  );
}

// === 8. DATA HELPERS & TEASER CARD ===
function TeaserLockCard({ catalogItem, userLang, onUpgrade, accentColor }) {
  return (
    <div className="card" style={{ padding: 18, borderColor: '#F59E0B', position: 'relative', overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div>
          <span style={{ fontSize: '0.72rem', fontWeight: 900, background: 'var(--gold-soft)', color: 'var(--gold)', padding: '2px 8px', borderRadius: 6 }}>
            #{catalogItem.lesson_order} · {t('pro_badge', userLang)}
          </span>
          <h3 className="de" style={{ margin: '6px 0 0', fontWeight: 900, fontSize: '1.1rem' }}>{catalogItem.title}</h3>
        </div>
        <Icon.Lock c="var(--gold)" s={20} />
      </div>

      {catalogItem.teaser_snippet && (
        <div style={{ position: 'relative', marginBottom: 14 }}>
          <p className="de" style={{ margin: 0, fontSize: '0.88rem', color: 'var(--muted)', lineHeight: 1.6 }}>
            {catalogItem.teaser_snippet}
          </p>
          <div className="de blur-lock" style={{ fontSize: '0.85rem', marginTop: 6, color: 'var(--muted)' }}>
            Dieses Thema enthält vollständige Prüfungstexte, Fragen, Lösungen und Erklärungen für B1 & B2.
          </div>
        </div>
      )}

      <button
        onClick={onUpgrade}
        className="gold-cta"
        style={{ width: '100%', padding: '12px 16px', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: '0.95rem' }}
      >
        <Icon.Crown c="#111827" s={18} />
        <span>{t('upgrade_gold', userLang)}</span>
      </button>
    </div>
  );
}

// === 9. HOREN CARD & HOREN VIEW ===
function HorenCard({ exam, userLang, showTranslation, isB2, hasAccess, onUpgrade }) {
  const [ans, setAns] = useState({});
  const [done, setDone] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showStory, setShowStory] = useState(false);
  const [audioTime, setAudioTime] = useState(0);
  const audioInterval = useRef(null);
  const pts = 5;
  const total = (exam.items?.length || 0) * pts;
  const score = (exam.items || []).filter((it) => ans[it.n] === it.c).length * pts;
  const themeColor = isB2 ? 'var(--b2)' : 'var(--accent)';

  useEffect(() => {
    return () => {
      clearInterval(audioInterval.current);
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    };
  }, []);

  const playHorenAudio = (segments) => {
    if (!window.speechSynthesis) {
      setIsPlaying(false);
      return;
    }
    window.speechSynthesis.cancel();
    let currentIndex = 0;
    const playNext = () => {
      if (currentIndex >= segments.length) {
        setIsPlaying(false);
        clearInterval(audioInterval.current);
        return;
      }
      const segment = segments[currentIndex];
      if (!segment?.text || segment.text === 'Audio nicht verfügbar') {
        currentIndex++;
        setTimeout(playNext, 350);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(segment.text);
      utterance.lang = 'de-DE';
      utterance.pitch = segment.pitch || 1;
      utterance.rate = segment.rate || 0.95;
      utterance.onend = () => {
        currentIndex++;
        setTimeout(playNext, 450);
      };
      utterance.onerror = () => {
        setIsPlaying(false);
        clearInterval(audioInterval.current);
      };
      window.speechSynthesis.speak(utterance);
    };
    playNext();
  };

  const toggleAudio = () => {
    if (isPlaying) {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      clearInterval(audioInterval.current);
      setIsPlaying(false);
      return;
    }
    setIsPlaying(true);
    setAudioTime(0);
    audioInterval.current = setInterval(() => setAudioTime((prev) => prev + 1), 1000);
    playHorenAudio(exam.audio || []);
  };

  const pickHoren = (n, c) => {
    if (!done) setAns((prev) => ({ ...prev, [n]: prev[n] === c ? undefined : c }));
  };

  const hasAudio = Array.isArray(exam.audio) && exam.audio.some((a) => a.text && a.text !== 'Audio nicht verfügbar');
  const isLockedB2T3 = isB2 && exam.sub === 'Teile 3' && !hasAccess;
  const storyText = exam.story || exam.items?.[0]?.story;

  return (
    <div className="card" style={{ padding: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <h3 className="de" style={{ fontSize: '1.15rem', fontWeight: 900, margin: 0 }}>{exam.title}</h3>
        <span style={{ fontSize: '0.75rem', fontWeight: 900, color: 'var(--muted)' }}>{exam.sub}</span>
      </div>

      {isLockedB2T3 ? (
        <div style={{ background: 'var(--badbg)', padding: 14, borderRadius: 14, marginBottom: 16, border: '1px solid var(--badc)' }}>
          <div style={{ color: 'var(--badc)', fontWeight: 900, marginBottom: 6 }}>{t('locked_title', userLang)}</div>
          <button onClick={onUpgrade} className="gold-cta" style={{ padding: '8px 14px', borderRadius: 10, fontSize: '0.85rem' }}>
            {t('upgrade_gold', userLang)}
          </button>
        </div>
      ) : !hasAudio ? (
        <div style={{ background: 'var(--paper)', padding: 12, borderRadius: 14, marginBottom: 16, color: 'var(--muted)', fontWeight: 700, fontSize: '0.88rem' }}>
          {t('no_audio', userLang)}
        </div>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--paper)', padding: 12, borderRadius: 16, marginBottom: 16, border: '1px solid var(--line)' }}>
          <button
            onClick={toggleAudio}
            style={{ width: 48, height: 48, borderRadius: '50%', flexShrink: 0, background: isPlaying ? 'var(--accent)' : 'var(--ink)', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer' }}
          >
            {isPlaying ? <Icon.Pause c="#FFF" /> : <Icon.Play c="#FFF" />}
          </button>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, color: 'var(--muted)', fontSize: '0.82rem', marginBottom: 6 }}>
              <span dir="ltr">{Math.floor(audioTime / 60)}:{String(audioTime % 60).padStart(2, '0')}</span>
              <span>DE Audio</span>
            </div>
            <div style={{ height: 6, background: 'var(--line)', borderRadius: 99, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: isPlaying ? '100%' : '0%', background: themeColor, transition: isPlaying ? 'width 60s linear' : 'none' }} />
            </div>
          </div>
        </div>
      )}

      <div style={{ border: '1px solid var(--line)', borderRadius: 14, overflow: 'hidden', marginBottom: 16 }}>
        <div style={{ display: 'flex', background: 'var(--paper)', borderBottom: '1px solid var(--line)', fontWeight: 900, color: 'var(--muted)', fontSize: '0.8rem', padding: '10px 0' }}>
          <div style={{ width: 52, textAlign: 'center' }}>R</div>
          <div style={{ width: 52, textAlign: 'center' }}>F</div>
          <div style={{ flex: 1, paddingInline: 10 }}>AUSSAGE</div>
        </div>
        {(exam.items || []).map((it) => {
          const isR = ans[it.n] === 'R';
          const isF = ans[it.n] === 'F';
          const isCorrect = ans[it.n] === it.c;
          let rCls = 'rf-circle';
          let fCls = 'rf-circle';
          if (done) {
            if (it.c === 'R') rCls += ' good';
            else if (isR) rCls += ' bad';
            else rCls += ' faded';
            if (it.c === 'F') fCls += ' good';
            else if (isF) fCls += ' bad';
            else fCls += ' faded';
          } else {
            if (isR) rCls += ' sel';
            if (isF) fCls += ' sel';
          }
          return (
            <div key={it.n} style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--line)', padding: '10px 0', background: done ? (isCorrect ? 'var(--okbg)' : 'var(--badbg)') : 'var(--card)' }}>
              <div style={{ width: 52, display: 'flex', justifyContent: 'center' }}><div className={rCls} onClick={() => pickHoren(it.n, 'R')} /></div>
              <div style={{ width: 52, display: 'flex', justifyContent: 'center' }}><div className={fCls} onClick={() => pickHoren(it.n, 'F')} /></div>
              <div style={{ flex: 1, fontSize: '0.92rem', lineHeight: 1.6, paddingInline: 10 }}>
                <span style={{ opacity: 0.5, fontWeight: 900, marginInlineEnd: 6 }}>{it.n}.</span>
                <span className="de">{it.de}</span>
                {showTranslation && (
                  <div className="t2-ar" style={{ marginTop: 6 }}><SmartTrans obj={it} lang={userLang} /></div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <button
          onClick={() => setShowStory(!showStory)}
          style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--paper)', border: '1px solid var(--line)', padding: '8px 12px', borderRadius: 10, fontWeight: 800, color: 'var(--text)', cursor: 'pointer', fontSize: '0.85rem' }}
        >
          <Icon.Eye c="var(--text)" s={16} />
          <span>{t('story_memo', userLang)}</span>
        </button>

        {!done ? (
          <button onClick={() => setDone(true)} style={{ background: 'var(--ink)', color: 'var(--card)', padding: '9px 18px', borderRadius: 10, fontWeight: 900, border: 'none', cursor: 'pointer' }}>
            {t('check_btn', userLang)}
          </button>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontWeight: 900, color: score === total ? 'var(--okc)' : 'var(--accent)' }}>{score} / {total}</span>
            <button onClick={() => { setDone(false); setAns({}); }} style={{ background: 'var(--paper)', border: '1px solid var(--line)', padding: '6px 12px', borderRadius: 8, fontWeight: 800, cursor: 'pointer', color: 'var(--text)' }}>
              {t('reset_btn', userLang)}
            </button>
          </div>
        )}
      </div>

      {showStory && (
        <div className="t2-ar" style={{ marginTop: 12 }}>
          {storyText ? (
            userLang === 'ar' || userLang === 'ma' ? storyText : <AutoTrans text={storyText} lang={userLang} />
          ) : (
            <AutoTrans text="لا توجد قصة مساعدة لهذا الدرس حالياً." lang={userLang} />
          )}
        </div>
      )}
    </div>
  );
}

function HorenView({ level, userLang, hasAccess, catalogMap, onUpgrade, bundleLoading }) {
  const isB2 = level === 'B2';
  const [mode, setMode] = useState('sentences'); // 'sentences' | 'codes'
  const [activeTeil, setActiveTeil] = useState(null);
  const [showTrans, setShowTrans] = useState(false);
  const [search, setSearch] = useState('');

  const horenData = window.SAHLA_DATA?.[isB2 ? 'b2' : 'b1']?.horen || {};

  if (mode === 'codes') {
    const codes = horenData.codes || {};
    const t2Codes = Array.isArray(codes.teil2) ? codes.teil2 : [];
    const t3Codes = Array.isArray(codes.teil3?.items) ? codes.teil3.items : [];
    const t2Cat = catalogMap[`${isB2 ? 'b2' : 'b1'}_horen_codes_t2`] || [];
    const t3Cat = catalogMap[`${isB2 ? 'b2' : 'b1'}_horen_codes_t3`] || [];

    return (
      <div style={{ paddingBottom: 90 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h1 className="de" style={{ margin: 0, fontSize: '1.6rem', fontWeight: 900 }}>Hören {level} · {t('codes_tab', userLang)}</h1>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 16, background: 'var(--card)', padding: 6, borderRadius: 16, border: '1px solid var(--line)' }}>
          <button onClick={() => setMode('sentences')} style={{ flex: 1, padding: 12, borderRadius: 12, border: 'none', fontWeight: 900, cursor: 'pointer', background: 'transparent', color: 'var(--muted)' }}>
            {t('sentences_tab', userLang)}
          </button>
          <button onClick={() => setMode('codes')} style={{ flex: 1, padding: 12, borderRadius: 12, border: 'none', fontWeight: 900, cursor: 'pointer', background: 'var(--ink)', color: 'var(--card)' }}>
            {t('codes_tab', userLang)}
          </button>
        </div>

        {codes.teil1?.message && (
          <div className="card" style={{ padding: 14, borderColor: 'var(--gold)', background: 'var(--gold-soft)' }}>
            <div style={{ fontWeight: 900, color: 'var(--gold)', marginBottom: 4 }}>Teil 1 · {codes.teil1.badge}</div>
            <div style={{ fontSize: '0.88rem' }}>{codes.teil1.message}</div>
          </div>
        )}

        <h3 className="de" style={{ margin: '18px 0 10px', fontWeight: 900 }}>Teil 2 Codes</h3>
        {t2Codes.map((c, idx) => (
          <div key={c.id || idx} className="card" style={{ padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div className="de" style={{ fontWeight: 900 }}>{c.title}</div>
              <span dir="ltr" style={{ background: 'var(--ink)', color: 'var(--card)', padding: '4px 12px', borderRadius: 8, fontWeight: 900, letterSpacing: 1 }}>
                {c.code || (Array.isArray(c.solution) ? c.solution.join(' - ') : '')}
              </span>
            </div>
            {c.story && <div className="t2-ar">{c.story}</div>}
          </div>
        ))}
        {!hasAccess && t2Cat.length > 0 && (
          <>
            {t2Cat[0]?.is_teaser && <TeaserLockCard catalogItem={t2Cat[0]} userLang={userLang} onUpgrade={onUpgrade} />}
            <div className="card" style={{ padding: 14, textAlign: 'center', color: 'var(--muted)', fontWeight: 800 }}>
              + {t2Cat.length} كود متوفر بعد الترقية
            </div>
          </>
        )}

        {(t3Codes.length > 0 || codes.teil3?.message) && (
          <>
            <h3 className="de" style={{ margin: '18px 0 10px', fontWeight: 900 }}>Teil 3 Codes</h3>
            {codes.teil3?.message && (
              <div className="card" style={{ padding: 14, borderColor: 'var(--gold)' }}>{codes.teil3.message}</div>
            )}
            {t3Codes.map((c, idx) => (
              <div key={c.id || idx} className="card" style={{ padding: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <div className="de" style={{ fontWeight: 900 }}>{c.title}</div>
                  <span dir="ltr" style={{ background: 'var(--ink)', color: 'var(--card)', padding: '4px 12px', borderRadius: 8, fontWeight: 900 }}>
                    {c.code || (Array.isArray(c.solution) ? c.solution.join(' - ') : '')}
                  </span>
                </div>
                {c.story && <div className="t2-ar">{c.story}</div>}
              </div>
            ))}
            {!hasAccess && t3Cat.length > 0 && (
              <>
                {t3Cat[0]?.is_teaser && <TeaserLockCard catalogItem={t3Cat[0]} userLang={userLang} onUpgrade={onUpgrade} />}
                <div className="card" style={{ padding: 14, textAlign: 'center', color: 'var(--muted)', fontWeight: 800 }}>
                  + {t3Cat.length} كود متوفر بعد الترقية
                </div>
              </>
            )}
          </>
        )}
      </div>
    );
  }

  if (!activeTeil) {
    return (
      <div style={{ paddingBottom: 90 }}>
        <h1 className="de" style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: 14 }}>Hören {level}</h1>
        <div style={{ display: 'flex', gap: 8, marginBottom: 18, background: 'var(--card)', padding: 6, borderRadius: 16, border: '1px solid var(--line)' }}>
          <button onClick={() => setMode('sentences')} style={{ flex: 1, padding: 12, borderRadius: 12, border: 'none', fontWeight: 900, cursor: 'pointer', background: 'var(--ink)', color: 'var(--card)' }}>
            {t('sentences_tab', userLang)}
          </button>
          <button onClick={() => setMode('codes')} style={{ flex: 1, padding: 12, borderRadius: 12, border: 'none', fontWeight: 900, cursor: 'pointer', background: 'transparent', color: 'var(--muted)' }}>
            {t('codes_tab', userLang)}
          </button>
        </div>

        {['Teile 1', 'Teile 2', 'Teile 3'].map((teil) => {
          const key = teil === 'Teile 1' ? 'teil1' : teil === 'Teile 2' ? 'teil2' : 'teil3';
          const count = (horenData[key] || []).length;
          const catCount = (catalogMap[`${isB2 ? 'b2' : 'b1'}_horen_${key === 'teil1' ? 't1' : key === 'teil2' ? 't2' : 't3'}`] || []).length;
          const total = hasAccess ? count : count + catCount;
          return (
            <div key={teil} className="card" style={{ padding: 20, cursor: 'pointer' }} onClick={() => setActiveTeil(teil)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--paper)', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon.Headphones c={isB2 ? 'var(--b2)' : 'var(--accent)'} />
                  </div>
                  <div>
                    <div className="de" style={{ fontWeight: 900, fontSize: '1.2rem' }}>{teil}</div>
                    <div style={{ color: 'var(--muted)', fontSize: '0.82rem', fontWeight: 700 }}>{total} {level}</div>
                  </div>
                </div>
                <Icon.Right c="var(--muted)" />
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  const key = activeTeil === 'Teile 1' ? 'teil1' : activeTeil === 'Teile 2' ? 'teil2' : 'teil3';
  const regId = `${isB2 ? 'b2' : 'b1'}_horen_${key === 'teil1' ? 't1' : key === 'teil2' ? 't2' : 't3'}`;
  const exams = (horenData[key] || []).filter((e) => !search || e.title?.toLowerCase().includes(search.toLowerCase()));
  const catalogLocked = !hasAccess ? (catalogMap[regId] || []).filter((c) => !search || c.title?.toLowerCase().includes(search.toLowerCase())) : [];

  return (
    <div style={{ paddingBottom: 90 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button onClick={() => setActiveTeil(null)} className="btnI"><Icon.Left /></button>
          <h2 className="de" style={{ margin: 0, fontWeight: 900 }}>{activeTeil} · {level}</h2>
        </div>
        <button onClick={() => setShowTrans(!showTrans)} className="btnI" style={{ borderColor: showTrans ? 'var(--accent)' : 'var(--line)' }}>
          <Icon.Translate c={showTrans ? 'var(--accent)' : 'var(--text)'} />
        </button>
      </div>

      <input
        type="text"
        className="auth-input"
        placeholder={t('search_ph', userLang)}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {bundleLoading && (
        <div className="card" style={{ padding: 14, textAlign: 'center', color: 'var(--muted)' }}>جاري تحميل الدروس الكاملة...</div>
      )}

      {exams.map((ex) => (
        <HorenCard key={ex.id} exam={ex} userLang={userLang} showTranslation={showTrans} isB2={isB2} hasAccess={hasAccess} onUpgrade={onUpgrade} />
      ))}

      {!hasAccess && catalogLocked.length > 0 && (
        <>
          {catalogLocked[0].is_teaser && <TeaserLockCard catalogItem={catalogLocked[0]} userLang={userLang} onUpgrade={onUpgrade} />}
          {catalogLocked.slice(catalogLocked[0].is_teaser ? 1 : 0).map((cat) => (
            <div key={cat.lesson_key} className="card" onClick={onUpgrade} style={{ padding: 16, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="de" style={{ fontWeight: 800 }}>{cat.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>#{cat.lesson_order} · {t('pro_badge', userLang)}</div>
              </div>
              <Icon.Lock c="var(--gold)" />
            </div>
          ))}
        </>
      )}
    </div>
  );
}

// === 10. EXAM VIEW (LESEN & SPRACHBAUSTEINE + PRUEFUNG TIMER) ===
function ExamView({ exam, onBack, userLang, timerSeconds }) {
  const [ans, setAns] = useState({});
  const [done, setDone] = useState(null);
  const [modalGap, setModalGap] = useState(null);
  const [activeGap, setActiveGap] = useState(null);
  const [showTranslation, setShowTranslation] = useState(false);
  const [excluded, setExcluded] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(timerSeconds || null);

  useEffect(() => {
    if (secondsLeft === null || done !== null) return;
    if (secondsLeft <= 0) {
      setDone(score);
      return;
    }
    const id = setInterval(() => setSecondsLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [secondsLeft, done]);

  const sections = exam._isFull ? exam.sections : [exam];
  const calcTotal = () => {
    return sections.reduce((acc, sec) => {
      const p = sec.type === 'matching' ? 2.5 : sec.type.includes('sprach') ? 1.5 : 5;
      return acc + (sec.items?.length || 0) * p;
    }, 0);
  };
  const calcScore = () => {
    return sections.reduce((acc, sec, sIdx) => {
      const p = sec.type === 'matching' ? 2.5 : sec.type.includes('sprach') ? 1.5 : 5;
      const prefix = exam._isFull ? `s${sIdx}_` : '';
      return acc + (sec.items || []).filter((it) => {
        const picked = ans[`${prefix}${it.n}`];
        return picked && String(picked).toLowerCase() === String(it.c).toLowerCase();
      }).length * p;
    }, 0);
  };

  const total = calcTotal();
  const score = calcScore();
  const isB2 = exam.level === 'B2';
  const themeColor = isB2 ? 'var(--b2)' : 'var(--accent)';

  const renderSection = (sec, sIdx) => {
    const prefix = exam._isFull ? `s${sIdx}_` : '';
    const keyOf = (n) => `${prefix}${n}`;

    const usedElsewhere = (n, k) => {
      if ((sec.type !== 'matching' && sec.type !== 'headings') || k === 'X') return false;
      return (sec.items || []).some((it) => it.n !== n && ans[keyOf(it.n)] === k);
    };

    const pick = (it, k) => {
      if (done !== null || usedElsewhere(it.n, k)) return;
      const key = keyOf(it.n);
      setAns((prev) => {
        const next = { ...prev };
        if (next[key] === k) delete next[key];
        else next[key] = k;
        return next;
      });
      if (modalGap) setModalGap(null);
    };

    const pickSprach2 = (w) => {
      if (done !== null || !activeGap) return;
      const key = `${activeGap.prefix}${activeGap.n}`;
      setAns((prev) => {
        const next = { ...prev, [key]: w };
        Object.keys(next).forEach((k) => {
          if (k.startsWith(activeGap.prefix) && k !== key && next[k] === w) delete next[k];
        });
        return next;
      });
      setActiveGap(null);
    };

    const optClass = (it, k) => {
      const sel = ans[keyOf(it.n)];
      if (done !== null) {
        if (String(k).toLowerCase() === String(it.c).toLowerCase()) return 'opt good';
        if (sel === k) return 'opt bad';
        return 'opt faded';
      }
      if (sel === k) return 'opt sel';
      return 'opt' + (usedElsewhere(it.n, k) ? ' dis' : '');
    };

    return (
      <div key={sIdx} style={{ marginBottom: 24 }}>
        {exam._isFull && (
          <div style={{ padding: '10px 14px', borderRadius: 12, background: 'var(--ink)', color: 'var(--card)', fontWeight: 900, marginBottom: 12 }} className="de">
            {sec.sub} · {sec.title}
          </div>
        )}

        {sec.type === 'mcq' && (
          <div className="card" style={{ padding: 18 }}>
            {(sec.paragraphs || []).map((p, idx) => {
              const pDe = typeof p === 'string' ? p : p.de;
              const pAr = typeof p === 'object' ? (p.ar || p.ma) : null;
              return (
                <div key={idx} style={{ marginBottom: 14 }}>
                  <p className="de" style={{ lineHeight: 1.8, fontSize: '1.02rem', margin: 0 }}>{pDe}</p>
                  {showTranslation && (
                    <div className="t2-ar">
                      {pAr && (userLang === 'ar' || userLang === 'ma') ? pAr : <AutoTrans text={pDe} lang={userLang} />}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {sec.note && (!sec.items || sec.items.length === 0) && (
          <div className="card" style={{ padding: 24, textAlign: 'center', color: 'var(--muted)', fontWeight: 900 }}>
            {sec.note}
          </div>
        )}

        {(sec.type === 'sprach1' || sec.type === 'sprach2') && sec.text && (
          <div className="card" style={{ fontSize: '1.05rem', lineHeight: 2.15, padding: 18 }}>
            {(sec.text || '').split(/(?:\.{3,}\s*|__)\s*\((\d+)\)\s*(?:\.{3,}|__)/g).map((part, i) => {
              if (i % 2 === 1) {
                const gapNum = parseInt(part, 10);
                const it = (sec.items || []).find((x) => x.n === gapNum) || {};
                const sel = ans[keyOf(gapNum)];
                let el = (
                  <span
                    className="inline-gap"
                    style={{ borderColor: themeColor, color: themeColor }}
                    onClick={() => {
                      if (done !== null) return;
                      if (sec.type === 'sprach2') setActiveGap({ n: gapNum, prefix, sec });
                      else setModalGap({ n: gapNum, prefix, sec });
                    }}
                  >
                    {sel || `(${gapNum})`}
                  </span>
                );
                if (done !== null) {
                  const ok = sel && String(sel).toLowerCase() === String(it.c).toLowerCase();
                  if (ok) el = <span className="sp1-correct">{sel}</span>;
                  else if (sel) el = <span><span className="sp1-wrong">{sel}</span><span className="sp1-correct">{it.c}</span></span>;
                  else el = <span className="sp1-correct">{it.c}</span>;
                }
                return <React.Fragment key={i}>{el}</React.Fragment>;
              }
              return <span key={i} className="de" style={{ whiteSpace: 'pre-wrap' }}>{part}</span>;
            })}
            {showTranslation && (
              <div className="t2-ar" style={{ marginTop: 16 }}>
                {sec.transText ? (
                  <SmartTrans obj={sec.transText} lang={userLang} />
                ) : (
                  <AutoTrans text={(sec.text || '').replace(/(?:\.{3,}\s*|__)\s*\(\d+\)\s*(?:\.{3,}|__)/g, ' ___ ')} lang={userLang} />
                )}
              </div>
            )}
          </div>
        )}

        {sec.type === 'matching' && (sec.ads || []).map((ad) => (
          <div key={ad.k} className="card" style={{ padding: 16 }}>
            <div style={{ borderBottom: '1px solid var(--line)', paddingBottom: 10, marginBottom: 10 }}>
              <span className="de" style={{ color: themeColor, fontWeight: 900 }}>ANZEIGE {ad.k}</span>
              {ad.t && <div className="de" style={{ fontWeight: 900, marginTop: 4 }}>{ad.t}</div>}
              <div className="de" style={{ fontSize: '0.9rem', color: 'var(--muted)', marginTop: 4, whiteSpace: 'pre-wrap' }}>{ad.de}</div>
              {showTranslation && (
                <div className="t2-ar"><SmartTrans obj={ad} lang={userLang} /></div>
              )}
            </div>
            {(sec.items || []).map((it) => {
              const sel = ans[keyOf(it.n)];
              const isSel = sel === ad.k;
              const isElse = sel && sel !== ad.k;
              const isExc = excluded[keyOf(it.n)]?.[ad.k];
              const style = {
                flex: 1,
                padding: 10,
                borderRadius: 10,
                background: 'var(--paper)',
                border: '1.5px solid transparent',
                marginBottom: 6,
                direction: 'ltr',
                textAlign: 'left',
                cursor: done !== null || isExc || isElse ? 'default' : 'pointer',
                opacity: isElse || isExc ? 0.35 : 1,
                textDecoration: isExc ? 'line-through' : 'none',
              };
              if (isSel) { style.borderColor = themeColor; style.background = 'var(--card)'; }
              if (done !== null) {
                if (ad.k === it.c) { style.background = 'var(--okbg)'; style.borderColor = 'var(--okc)'; style.color = 'var(--okc)'; }
                else if (isSel) { style.background = 'var(--badbg)'; style.borderColor = 'var(--badc)'; style.color = 'var(--badc)'; }
              }
              return (
                <div key={it.n} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', direction: 'ltr' }}>
                  <button
                    onClick={() => {
                      if (done !== null || isSel || isElse) return;
                      setExcluded((prev) => ({
                        ...prev,
                        [keyOf(it.n)]: { ...(prev[keyOf(it.n)] || {}), [ad.k]: !isExc },
                      }));
                    }}
                    style={{ width: 26, height: 26, borderRadius: 7, border: '1px solid var(--line)', marginTop: 8, background: isExc ? 'var(--badbg)' : 'transparent', color: isExc ? 'var(--badc)' : 'var(--muted)', cursor: 'pointer', fontWeight: 900 }}
                  >
                    X
                  </button>
                  <div style={{ fontWeight: 900, marginTop: 10, width: 20, color: 'var(--muted)' }}>{it.n}</div>
                  <div onClick={() => { if (!isExc && !isElse && done === null) pick(it, ad.k); }} style={style}>
                    <span className="de" style={{ fontSize: '0.92rem' }}>{it.de}</span>
                    {showTranslation && <div className="t2-ar"><SmartTrans obj={it} lang={userLang} /></div>}
                  </div>
                </div>
              );
            })}
          </div>
        ))}

        {(sec.type === 'headings' || sec.type === 'mcq') && (sec.items || []).map((it, idx) => (
          <div key={it.n} className="card" style={{ padding: 16 }}>
            <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
              <div className="letter" style={{ borderColor: themeColor, color: themeColor }}>{idx + 1}</div>
              <div style={{ flex: 1 }}>
                <div className="de" style={{ fontSize: '1rem', lineHeight: 1.65, fontWeight: 700 }}>
                  {sec.type === 'headings' ? it.de : it.q}
                </div>
                {showTranslation && (
                  <div className="t2-ar">
                    <SmartTrans obj={sec.type === 'headings' ? it : { de: it.q, ar: it.ar || it.qar, ma: it.qma }} lang={userLang} />
                  </div>
                )}
              </div>
            </div>
            {(sec.type === 'headings' ? sec.options : (it.opts || it.options || [])).map((o) => (
              <button key={o.k} className={optClass(it, o.k)} onClick={() => pick(it, o.k)} disabled={done !== null}>
                <div className="letter">{o.k}</div>
                <div className="de" style={{ flex: 1 }}>
                  <div>{o.de}</div>
                  {showTranslation && <div className="t2-ar"><SmartTrans obj={o} lang={userLang} /></div>}
                </div>
              </button>
            ))}
            {(done !== null || showTranslation) && (it.explain || it.exp || it.summaryAr || it.summary || it.story) && (
              <div className="t2-ar" style={{ borderRightColor: 'var(--okc)' }}>
                {it.explain || it.exp || it.summaryAr || it.summary || it.story}
              </div>
            )}
          </div>
        ))}

        {modalGap && modalGap.prefix === prefix && sec.type === 'sprach1' && (
          <div className="overlay" onClick={() => setModalGap(null)}>
            <div className="sheet" onClick={(e) => e.stopPropagation()}>
              <h3 style={{ margin: '0 0 14px', fontWeight: 900 }}>{t('gap_num', userLang)} ({modalGap.n})</h3>
              {(sec.items.find((x) => x.n === modalGap.n)?.opts || []).map((opt, idx) => (
                <button
                  key={idx}
                  className="opt"
                  onClick={() => pick(sec.items.find((x) => x.n === modalGap.n), opt)}
                >
                  <span className="de" style={{ fontWeight: 800 }}>{opt}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeGap && activeGap.prefix === prefix && sec.type === 'sprach2' && (
          <div className="overlay" onClick={() => setActiveGap(null)}>
            <div className="sheet" onClick={(e) => e.stopPropagation()}>
              <h3 style={{ margin: '0 0 14px', fontWeight: 900 }}>{t('choose_word_gap', userLang)} ({activeGap.n})</h3>
              <div className="word-bank">
                {(sec.wordBank || []).map((w) => {
                  const isUsed = Object.entries(ans).some(([k, v]) => k.startsWith(prefix) && k !== `${prefix}${activeGap.n}` && v === w.w);
                  return (
                    <button key={w.k} className={'word-btn' + (isUsed ? ' used' : '')} onClick={() => pickSprach2(w.w)}>
                      <span className="de">{w.w}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ paddingBottom: 95 }}>
      <div className="header">
        <div className="brand">
          <button onClick={onBack} className="btnI"><Icon.Left /></button>
          <div>
            <div className="header-title de">{exam.title}</div>
            <div className="header-subtitle de">{exam.sub || exam.level}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {secondsLeft !== null && (
            <span dir="ltr" style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '5px 10px', borderRadius: 10, background: 'var(--badbg)', color: 'var(--badc)', fontWeight: 900, fontSize: '0.85rem' }}>
              <Icon.Clock c="var(--badc)" s={14} />
              {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, '0')}
            </span>
          )}
          <button onClick={() => setShowTranslation(!showTranslation)} className="btnI" style={{ borderColor: showTranslation ? themeColor : 'var(--line)' }}>
            <Icon.Translate c={showTranslation ? themeColor : 'var(--text)'} />
          </button>
        </div>
      </div>

      <div style={{ padding: '14px 12px' }}>
        {sections.map((sec, idx) => renderSection(sec, idx))}
      </div>

      <div className="bottom-bar">
        <button
          onClick={() => {
            if (done !== null) {
              setAns({});
              setDone(null);
              setExcluded({});
              window.scrollTo(0, 0);
            } else {
              setDone(score);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="btn-prev-bar"
        >
          {done !== null ? t('reset_btn', userLang) : t('check_btn', userLang)}
        </button>
        <button onClick={onBack} className="btn-correct-bar" style={{ background: themeColor }}>
          {done !== null ? `${score} / ${total}` : t('back_btn', userLang)}
        </button>
      </div>
    </div>
  );
}

// === 11. LESEN VIEW ===
function LesenView({ level, userLang, hasAccess, catalogMap, onOpenExam, onUpgrade, bundleLoading }) {
  const isB2 = level === 'B2';
  const themeColor = isB2 ? 'var(--b2)' : 'var(--accent)';
  const [activeTab, setActiveTab] = useState('Teile 1');
  const [search, setSearch] = useState('');
  const [versionModal, setVersionModal] = useState(null);

  const tabMap = [
    { id: 'Teile 1', key: 'teil1', reg: `${isB2 ? 'b2' : 'b1'}_lesen_t1` },
    { id: 'Teile 2', key: 'teil2', reg: `${isB2 ? 'b2' : 'b1'}_lesen_t2` },
    { id: 'Teile 3', key: 'teil3', reg: `${isB2 ? 'b2' : 'b1'}_lesen_t3` },
    { id: 'Sprach 1', key: 'sprach1', reg: `${isB2 ? 'b2' : 'b1'}_sprach_${isB2 ? '1' : 't1'}` },
    { id: 'Sprach 2', key: 'sprach2', reg: `${isB2 ? 'b2' : 'b1'}_sprach_${isB2 ? '2' : 't2'}` },
  ];

  const currentTabMeta = tabMap.find((x) => x.id === activeTab) || tabMap[0];
  const rawExams = window.SAHLA_DATA?.[isB2 ? 'b2' : 'b1']?.lesen?.[currentTabMeta.key] || [];
  const catalogItems = !hasAccess ? (catalogMap[currentTabMeta.reg] || []) : [];

  // Group versions by normalized title so e.g. original + معدل open in version modal
  const groupedUnlocked = useMemo(() => {
    const groups = new Map();
    for (const ex of rawExams) {
      const base = normalizeTitle(ex.baseTitle || ex.modGroup || ex.title);
      if (!groups.has(base)) {
        groups.set(base, {
          baseKey: base,
          displayTitle: String(ex.title || '').replace(/\s*\(\s*\d*\s*معدل\s*\)/g, '').replace(' المعدل', ''),
          versions: [],
        });
      }
      groups.get(base).versions.push(ex);
    }
    return Array.from(groups.values()).filter((g) =>
      !search || g.displayTitle.toLowerCase().includes(search.toLowerCase())
    );
  }, [rawExams, search]);

  const unlockedNormSet = useMemo(() => new Set(groupedUnlocked.map((g) => g.baseKey)), [groupedUnlocked]);

  const filteredLocked = useMemo(() => {
    return catalogItems.filter((c) => {
      if (unlockedNormSet.has(normalizeTitle(c.title))) return false;
      return !search || c.title.toLowerCase().includes(search.toLowerCase());
    });
  }, [catalogItems, unlockedNormSet, search]);

  return (
    <div style={{ paddingBottom: 90 }}>
      <h1 className="de" style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: 14 }}>Lesen {level}</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, background: 'var(--card)', padding: 10, borderRadius: 18, border: '1px solid var(--line)', marginBottom: 14 }}>
        {tabMap.map((tb) => {
          const active = tb.id === activeTab;
          return (
            <button
              key={tb.id}
              onClick={() => setActiveTab(tb.id)}
              style={{
                padding: '10px 6px',
                borderRadius: 12,
                border: active ? `1.5px solid ${themeColor}` : '1.5px solid transparent',
                background: active ? 'var(--paper)' : 'transparent',
                color: active ? themeColor : 'var(--muted)',
                fontWeight: 900,
                fontSize: '0.84rem',
                cursor: 'pointer',
              }}
            >
              {tb.id}
            </button>
          );
        })}
      </div>

      <input
        type="text"
        className="auth-input"
        placeholder={t('search_ph', userLang)}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {bundleLoading && (
        <div className="card" style={{ padding: 14, textAlign: 'center', color: 'var(--muted)' }}>
          جاري تحميل جميع الدروس...
        </div>
      )}

      {groupedUnlocked.map((grp, idx) => (
        <div
          key={grp.baseKey || idx}
          className="card"
          onClick={() => {
            if (grp.versions.length > 1) setVersionModal(grp);
            else onOpenExam(grp.versions[0]);
          }}
          style={{ padding: 18, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <div>
            <div className="de" style={{ fontWeight: 900, fontSize: '1.08rem' }}>{grp.displayTitle}</div>
            <div style={{ display: 'flex', gap: 8, marginTop: 6, fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 700 }}>
              <span>{activeTab}</span>
              {grp.versions.length > 1 && <span style={{ color: themeColor }}>· {grp.versions.length} نسخ</span>}
            </div>
          </div>
          <Icon.Right c={themeColor} />
        </div>
      ))}

      {!hasAccess && filteredLocked.length > 0 && (
        <>
          {filteredLocked[0].is_teaser && (
            <TeaserLockCard catalogItem={filteredLocked[0]} userLang={userLang} onUpgrade={onUpgrade} />
          )}
          {filteredLocked.slice(filteredLocked[0].is_teaser ? 1 : 0).map((cat) => (
            <div
              key={cat.lesson_key}
              className="card"
              onClick={onUpgrade}
              style={{ padding: 16, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <div>
                <div className="de" style={{ fontWeight: 800 }}>{cat.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>#{cat.lesson_order} · {t('pro_badge', userLang)}</div>
              </div>
              <Icon.Lock c="var(--gold)" />
            </div>
          ))}
        </>
      )}

      {versionModal && (
        <div className="overlay" onClick={() => setVersionModal(null)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 14px', fontWeight: 900 }}>{versionModal.displayTitle}</h3>
            {versionModal.versions.map((v, i) => (
              <button
                key={v.id || i}
                className="opt"
                onClick={() => {
                  onOpenExam(v);
                  setVersionModal(null);
                }}
              >
                <div className="letter">{i + 1}</div>
                <div className="de" style={{ fontWeight: 800 }}>
                  {v.title} {v.isModified || v.modNote ? '(المعدل)' : ''}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// === 12. SCHREIBEN VIEW & DETAIL ===
function SchreibenDetail({ lesson, onBack, userLang }) {
  const [draft, setDraft] = useState('');
  const [showTrans, setShowTrans] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const wordCount = draft.trim() ? draft.trim().split(/\s+/).length : 0;
  const solutionItems = Array.isArray(lesson.solution) ? lesson.solution : [];
  const solutionText = lesson.modelLetter
    ? lesson.modelLetter
    : typeof lesson.solution === 'string'
      ? lesson.solution
      : '';
  const hasSolution = Boolean(solutionText || solutionItems.length > 0);

  return (
    <div style={{ paddingBottom: 90 }}>
      <div className="header">
        <div className="brand">
          <button onClick={onBack} className="btnI"><Icon.Left /></button>
          <div>
            <div className="header-title de">{lesson.title}</div>
            <div className="header-subtitle de">Schreiben {lesson.level} · {lesson.wordRange || '150-180'}</div>
          </div>
        </div>
        <button onClick={() => setShowTrans(!showTrans)} className="btnI" style={{ borderColor: showTrans ? 'var(--accent)' : 'var(--line)' }}>
          <Icon.Translate c={showTrans ? 'var(--accent)' : 'var(--text)'} />
        </button>
      </div>

      <div style={{ padding: '14px 12px' }}>
        <div className="card" style={{ padding: 18 }}>
          <div className="de" style={{ fontWeight: 900, fontSize: '0.85rem', color: 'var(--accent)', marginBottom: 8 }}>SITUATION / AUFGABE</div>
          <div className="de" style={{ lineHeight: 1.75, whiteSpace: 'pre-wrap' }}>{lesson.situation || lesson.text}</div>
          {lesson.aufgabeIntro && (
            <div className="de" style={{ marginTop: 10, fontWeight: 800, color: 'var(--ink)' }}>{lesson.aufgabeIntro}</div>
          )}
          {showTrans && (lesson.situationAr || lesson.transText) && (
            <div className="t2-ar">{lesson.situationAr || lesson.transText?.ar}</div>
          )}

          {Array.isArray(lesson.punkte) && lesson.punkte.length > 0 && (
            <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--line)' }}>
              <div className="de" style={{ fontWeight: 900, fontSize: '0.85rem', marginBottom: 8 }}>PUNKTE</div>
              {lesson.punkte.map((p, i) => (
                <div key={i} className="de" style={{ padding: '4px 0', fontSize: '0.94rem', fontWeight: 700 }}>
                  {i + 1}. {typeof p === 'string' ? p : p.de}
                </div>
              ))}
              {showTrans && lesson.punkteAr && <div className="t2-ar" style={{ whiteSpace: 'pre-wrap' }}>{lesson.punkteAr}</div>}
            </div>
          )}
        </div>

        <div className="card" style={{ padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span style={{ fontWeight: 900 }}>مسودة الرسالة</span>
            <span dir="ltr" style={{ fontSize: '0.85rem', fontWeight: 900, color: wordCount >= 140 ? 'var(--okc)' : 'var(--muted)' }}>
              {wordCount} / {lesson.wordRange || '150-180'} words
            </span>
          </div>
          <textarea
            dir="ltr"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Schreiben Sie hier Ihren Brief..."
            style={{ width: '100%', minHeight: 200, padding: 14, borderRadius: 12, border: '1px solid var(--line)', background: 'var(--paper)', color: 'var(--text)', lineHeight: 1.7 }}
          />
          {hasSolution && (
            <button
              onClick={() => setShowSolution(!showSolution)}
              style={{ width: '100%', marginTop: 12, padding: 12, borderRadius: 12, border: '1px solid var(--line)', background: 'var(--ink)', color: 'var(--card)', fontWeight: 900, cursor: 'pointer' }}
            >
              {showSolution ? 'إخفاء الحل النموذجي' : 'عرض الحل النموذجي (Musterlösung)'}
            </button>
          )}
          {showSolution && hasSolution && (
            <div style={{ marginTop: 14, padding: 14, borderRadius: 12, background: 'var(--paper)', border: '1px solid var(--line)' }}>
              {lesson.solutionNote && <div style={{ color: 'var(--gold)', fontWeight: 800, marginBottom: 10 }}>{lesson.solutionNote}</div>}
              {solutionItems.length > 0 && (
                <div style={{ marginBottom: solutionText ? 14 : 0 }}>
                  {solutionItems.map((item, idx) => (
                    <div key={idx} style={{ padding: '8px 0', borderBottom: '1px solid var(--line)' }}>
                      {typeof item === 'string' ? (
                        <div className="de" style={{ lineHeight: 1.7 }}>{item}</div>
                      ) : (
                        <>
                          {item.point && <div className="de" style={{ fontWeight: 900, fontSize: '0.88rem', color: 'var(--accent)', marginBottom: 4 }}>{item.nr || idx + 1}. {item.point}</div>}
                          <div className="de" style={{ lineHeight: 1.7 }}>{item.answer || item.de}</div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              )}
              {solutionText && <div className="de" style={{ lineHeight: 1.75, whiteSpace: 'pre-wrap' }}>{solutionText}</div>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SchreibenView({ level, userLang, hasAccess, catalogMap, onOpenSchreiben, onUpgrade, bundleLoading }) {
  const isB2 = level === 'B2';
  const [search, setSearch] = useState('');
  const list = (window.SAHLA_DATA?.[isB2 ? 'b2' : 'b1']?.schreiben || []).filter(
    (item) => !search || item.title?.toLowerCase().includes(search.toLowerCase())
  );
  const cat = !hasAccess ? (catalogMap[`${isB2 ? 'b2' : 'b1'}_schreiben`] || []).filter(
    (c) => !search || c.title?.toLowerCase().includes(search.toLowerCase())
  ) : [];

  return (
    <div style={{ paddingBottom: 90 }}>
      <h1 className="de" style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: 14 }}>Schreiben {level}</h1>
      <input
        type="text"
        className="auth-input"
        placeholder={t('search_ph', userLang)}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {bundleLoading && <div className="card" style={{ padding: 14, textAlign: 'center', color: 'var(--muted)' }}>جاري تحميل الدروس...</div>}

      {list.map((item) => (
        <div key={item.id} className="card" onClick={() => onOpenSchreiben(item)} style={{ padding: 18, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div className="de" style={{ fontWeight: 900, fontSize: '1.05rem' }}>{item.title}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 4 }}>{level} · {item.wordRange || '150-180'}</div>
          </div>
          <Icon.Right c={isB2 ? 'var(--b2)' : 'var(--accent)'} />
        </div>
      ))}

      {!hasAccess && cat.length > 0 && (
        <>
          {cat[0].is_teaser && <TeaserLockCard catalogItem={cat[0]} userLang={userLang} onUpgrade={onUpgrade} />}
          {cat.slice(cat[0].is_teaser ? 1 : 0).map((c) => (
            <div key={c.lesson_key} className="card" onClick={onUpgrade} style={{ padding: 16, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="de" style={{ fontWeight: 800 }}>{c.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>#{c.lesson_order} · {t('pro_badge', userLang)}</div>
              </div>
              <Icon.Lock c="var(--gold)" />
            </div>
          ))}
        </>
      )}
    </div>
  );
}

// === 13. SPRECHEN VIEW & DETAIL ===
function SprechenDetail({ lesson, onBack, userLang }) {
  const [showTrans, setShowTrans] = useState(false);

  return (
    <div style={{ paddingBottom: 90 }}>
      <div className="header">
        <div className="brand">
          <button onClick={onBack} className="btnI"><Icon.Left /></button>
          <div>
            <div className="header-title de">{lesson.title}</div>
            <div className="header-subtitle de">{lesson.level} · {lesson.sub}</div>
          </div>
        </div>
        <button onClick={() => setShowTrans(!showTrans)} className="btnI" style={{ borderColor: showTrans ? 'var(--accent)' : 'var(--line)' }}>
          <Icon.Translate c={showTrans ? 'var(--accent)' : 'var(--text)'} />
        </button>
      </div>

      <div style={{ padding: '14px 12px' }}>
        {lesson.aufgabe && (
          <div className="card" style={{ padding: 18 }}>
            <div className="de" style={{ fontWeight: 900, fontSize: '0.85rem', color: 'var(--accent)', marginBottom: 8 }}>AUFGABE</div>
            <div className="de" style={{ lineHeight: 1.75, whiteSpace: 'pre-wrap' }}>{lesson.aufgabe}</div>
            {showTrans && lesson.aufgabeAr && <div className="t2-ar">{lesson.aufgabeAr}</div>}
          </div>
        )}

        {(lesson.roleA || lesson.roleB) && (
          <div className="card" style={{ padding: 18 }}>
            <div className="de" style={{ fontWeight: 900, marginBottom: 10 }}>DIALOG (A & B)</div>
            {[lesson.roleA, lesson.roleB].filter(Boolean).map((role, idx) => (
              <div key={idx} style={{ padding: 12, borderRadius: 12, background: 'var(--paper)', marginBottom: 10, border: '1px solid var(--line)' }}>
                <div className="de" style={{ fontWeight: 900, marginBottom: 4 }}>{role.label || (idx === 0 ? 'Person A' : 'Person B')}</div>
                <div className="de" style={{ lineHeight: 1.7 }}>{role.focus || role.text}</div>
                {showTrans && role.focusAr && <div className="t2-ar">{role.focusAr}</div>}
              </div>
            ))}
          </div>
        )}

        {(lesson.personA || lesson.personB) && (
          <div className="card" style={{ padding: 18 }}>
            {[lesson.personA, lesson.personB].filter(Boolean).map((p, idx) => (
              <div key={idx} style={{ marginBottom: 14 }}>
                <div className="de" style={{ fontWeight: 900, marginBottom: 4 }}>{idx === 0 ? 'Person A' : 'Person B'}</div>
                <div className="de" style={{ lineHeight: 1.75 }}>{p.de || p}</div>
                {showTrans && p.ar && <div className="t2-ar">{p.ar}</div>}
              </div>
            ))}
          </div>
        )}

        {lesson.textDe && (
          <div className="card" style={{ padding: 18 }}>
            <div className="de" style={{ fontWeight: 900, fontSize: '0.85rem', marginBottom: 8 }}>BASISTEXT</div>
            <div className="de" style={{ lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>{lesson.textDe}</div>
            {showTrans && lesson.textAr && <div className="t2-ar" style={{ whiteSpace: 'pre-wrap' }}>{lesson.textAr}</div>}
          </div>
        )}

        {Array.isArray(lesson.checkliste) && lesson.checkliste.length > 0 && (
          <div className="card" style={{ padding: 18 }}>
            <div className="de" style={{ fontWeight: 900, fontSize: '0.85rem', marginBottom: 8 }}>CHECKLISTE</div>
            {lesson.checkliste.map((c, idx) => (
              <div key={idx} style={{ padding: '6px 0', borderBottom: '1px solid var(--line)' }}>
                <div className="de" style={{ fontWeight: 700 }}>{c.de || c}</div>
                {showTrans && c.ar && <div className="t2-ar">{c.ar}</div>}
              </div>
            ))}
          </div>
        )}

        {Array.isArray(lesson.sections) && lesson.sections.map((sec, idx) => (
          <div key={idx} className="card" style={{ padding: 18 }}>
            <div className="de" style={{ fontWeight: 900, marginBottom: 6 }}>{sec.headingDe || sec.title}</div>
            {showTrans && sec.headingAr && <div style={{ fontSize: '0.84rem', fontWeight: 800, color: 'var(--accent)', marginBottom: 6 }}>{sec.headingAr}</div>}
            <div className="de" style={{ lineHeight: 1.75, whiteSpace: 'pre-wrap' }}>{sec.de || sec.text}</div>
            {showTrans && (sec.ar || sec.textAr) && <div className="t2-ar">{sec.ar || sec.textAr}</div>}
          </div>
        ))}

        {lesson.musterloesung && (lesson.musterloesung.de || typeof lesson.musterloesung === 'string') && (
          <div className="card" style={{ padding: 18 }}>
            <div className="de" style={{ fontWeight: 900, fontSize: '0.85rem', marginBottom: 8 }}>MUSTERLÖSUNG</div>
            <div className="de" style={{ lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>{lesson.musterloesung.de || lesson.musterloesung}</div>
            {showTrans && lesson.musterloesung.ar && <div className="t2-ar" style={{ whiteSpace: 'pre-wrap' }}>{lesson.musterloesung.ar}</div>}
          </div>
        )}

        {Array.isArray(lesson.leitfaden) && lesson.leitfaden.length > 0 && (
          <div className="card" style={{ padding: 18 }}>
            <div className="de" style={{ fontWeight: 900, marginBottom: 8 }}>LEITFADEN</div>
            {lesson.leitfaden.map((item, idx) => (
              <div key={idx} style={{ padding: '8px 0', borderBottom: '1px solid var(--line)' }}>
                <div className="de" style={{ fontWeight: 800 }}>{item.step || item.title}</div>
                {showTrans && item.stepAr && <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent)', marginBottom: 4 }}>{item.stepAr}</div>}
                <div className="de" style={{ lineHeight: 1.7 }}>{item.de || item.text}</div>
                {showTrans && item.ar && <div className="t2-ar">{item.ar}</div>}
              </div>
            ))}
          </div>
        )}

        {Array.isArray(lesson.punkte) && lesson.punkte.length > 0 && (
          <div className="card" style={{ padding: 18 }}>
            <div className="de" style={{ fontWeight: 900, marginBottom: 8 }}>PUNKTE</div>
            {lesson.punkte.map((p, idx) => (
              <div key={idx} style={{ padding: '6px 0' }}>
                <div className="de" style={{ fontWeight: 700 }}>{idx + 1}. {typeof p === 'string' ? p : p.de}</div>
                {showTrans && typeof p === 'object' && p.ar && <div className="t2-ar">{p.ar}</div>}
              </div>
            ))}
          </div>
        )}

        {Array.isArray(lesson.redemittel) && lesson.redemittel.length > 0 && (
          <div className="card" style={{ padding: 18 }}>
            <div className="de" style={{ fontWeight: 900, marginBottom: 8 }}>REDEMITTEL</div>
            {lesson.redemittel.map((r, idx) => (
              <div key={idx} style={{ padding: '6px 0', borderBottom: '1px solid var(--line)' }}>
                {typeof r === 'object' && r.role && (
                  <div className="de" style={{ fontWeight: 900, fontSize: '0.82rem', color: 'var(--accent)', marginBottom: 2 }}>
                    {r.role}{showTrans && r.roleAr ? ` · ${r.roleAr}` : ''}
                  </div>
                )}
                <div className="de">{typeof r === 'string' ? r : r.de}</div>
                {showTrans && typeof r === 'object' && r.ar && <div className="t2-ar">{r.ar}</div>}
              </div>
            ))}
          </div>
        )}

        {lesson.text && (
          <div className="card" style={{ padding: 18 }}>
            <div className="de" style={{ fontWeight: 900, fontSize: '0.85rem', marginBottom: 8 }}>MUSTERLÖSUNG</div>
            <div className="de" style={{ lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>{lesson.text}</div>
            {showTrans && lesson.transText && (
              <div className="t2-ar" style={{ whiteSpace: 'pre-wrap' }}><SmartTrans obj={lesson.transText} lang={userLang} /></div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function SprechenView({ level, userLang, hasAccess, catalogMap, onOpenSprechen, onUpgrade, bundleLoading }) {
  const isB2 = level === 'B2';
  const [tab, setTab] = useState('Teil 1');
  const [search, setSearch] = useState('');

  const key = tab === 'Teil 1' ? 'teil1' : tab === 'Teil 2' ? 'teil2' : 'teil3';
  const regId = `${isB2 ? 'b2' : 'b1'}_sprechen_${tab === 'Teil 1' ? 't1' : tab === 'Teil 2' ? 't2' : 't3'}`;
  const list = (window.SAHLA_DATA?.[isB2 ? 'b2' : 'b1']?.sprechen?.[key] || []).filter(
    (item) => !search || item.title?.toLowerCase().includes(search.toLowerCase())
  );
  const cat = !hasAccess ? (catalogMap[regId] || []).filter(
    (c) => !search || c.title?.toLowerCase().includes(search.toLowerCase())
  ) : [];

  return (
    <div style={{ paddingBottom: 90 }}>
      <h1 className="de" style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: 14 }}>Sprechen {level}</h1>
      <div style={{ display: 'flex', gap: 8, marginBottom: 14, background: 'var(--card)', padding: 6, borderRadius: 16, border: '1px solid var(--line)' }}>
        {['Teil 1', 'Teil 2', 'Teil 3'].map((tb) => (
          <button
            key={tb}
            onClick={() => setTab(tb)}
            style={{ flex: 1, padding: 10, borderRadius: 12, border: 'none', fontWeight: 900, cursor: 'pointer', background: tab === tb ? 'var(--ink)' : 'transparent', color: tab === tb ? 'var(--card)' : 'var(--muted)' }}
          >
            {tb}
          </button>
        ))}
      </div>

      <input
        type="text"
        className="auth-input"
        placeholder={t('search_ph', userLang)}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {bundleLoading && <div className="card" style={{ padding: 14, textAlign: 'center', color: 'var(--muted)' }}>جاري تحميل الدروس...</div>}

      {list.map((item) => (
        <div key={item.id} className="card" onClick={() => onOpenSprechen(item)} style={{ padding: 18, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div className="de" style={{ fontWeight: 900, fontSize: '1.05rem' }}>{item.title}</div>
            {item.titleAr && <div style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: 4 }}>{item.titleAr}</div>}
          </div>
          <Icon.Right c={isB2 ? 'var(--b2)' : 'var(--accent)'} />
        </div>
      ))}

      {!hasAccess && cat.length > 0 && (
        <>
          {cat[0].is_teaser && <TeaserLockCard catalogItem={cat[0]} userLang={userLang} onUpgrade={onUpgrade} />}
          {cat.slice(cat[0].is_teaser ? 1 : 0).map((c) => (
            <div key={c.lesson_key} className="card" onClick={onUpgrade} style={{ padding: 16, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="de" style={{ fontWeight: 800 }}>{c.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>#{c.lesson_order} · {t('pro_badge', userLang)}</div>
              </div>
              <Icon.Lock c="var(--gold)" />
            </div>
          ))}
        </>
      )}
    </div>
  );
}

// === 14. PRUEFUNG VIEW (REAL RANDOM EXAM GENERATOR OVER UNLOCKED POOLS) ===
function PruefungView({ level, userLang, hasAccess, onOpenExam, onUpgrade, ensureBundleLoaded }) {
  const isB2 = level === 'B2';
  const meta = window.SAHLA_DATA?.[isB2 ? 'b2' : 'b1']?.pruefungenMeta || { modes: [] };
  const [busyMode, setBusyMode] = useState(null);

  const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const startMode = async (mode) => {
    if (!hasAccess) {
      onUpgrade();
      return;
    }
    setBusyMode(mode.id);
    try {
      await ensureBundleLoaded(`${isB2 ? 'b2' : 'b1'}_lesen.json`);
      const pool = window.SAHLA_DATA?.[isB2 ? 'b2' : 'b1']?.lesen || {};
      if (mode.key === 'full') {
        const sections = ['teil1', 'teil2', 'teil3', 'sprach1', 'sprach2']
          .map((k) => (pool[k]?.length ? pickRandom(pool[k]) : null))
          .filter(Boolean);
        onOpenExam({
          id: `full-${Date.now()}`,
          title: mode.title,
          sub: `${level} Simulation`,
          level,
          _isFull: true,
          sections,
        }, mode.timerSeconds || 5400);
      } else {
        const chosen = pool[mode.key]?.length ? pickRandom(pool[mode.key]) : null;
        if (chosen) onOpenExam(chosen, null);
      }
    } finally {
      setBusyMode(null);
    }
  };

  return (
    <div style={{ paddingBottom: 90 }}>
      <h1 className="de" style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: 14 }}>Prüfungen {level}</h1>
      {(meta.modes || []).map((m) => (
        <div key={m.id} className="card" onClick={() => startMode(m)} style={{ padding: 18, cursor: 'pointer' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <div style={{ fontWeight: 900, fontSize: '1.1rem' }}>{m.title}</div>
            <span style={{ background: hasAccess ? 'var(--ink)' : 'var(--gold-soft)', color: hasAccess ? 'var(--card)' : 'var(--gold)', padding: '3px 10px', borderRadius: 8, fontSize: '0.78rem', fontWeight: 900 }}>
              {hasAccess ? (m.badge || 'PRO') : 'PRO'}
            </span>
          </div>
          <div style={{ color: 'var(--muted)', fontSize: '0.88rem', marginBottom: 12 }}>{m.subtitleAr || m.noteAr}</div>
          <button className={hasAccess ? 'auth-btn' : 'gold-cta'} style={{ width: '100%', padding: 11, borderRadius: 12 }}>
            {busyMode === m.id ? '...' : hasAccess ? (m.ctaAr || 'ابدأ الآن') : t('upgrade_gold', userLang)}
          </button>
        </div>
      ))}
    </div>
  );
}

// === 14B. SIMPLE ADMIN PANEL MODAL ===
function AdminPanelModal({ onClose }) {
  const [tab, setTab] = useState('users');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState('');
  const [err, setErr] = useState('');
  const [stats, setStats] = useState({ totalUsers: 0, paidUsers: 0, pendingPayments: 0 });
  const [users, setUsers] = useState([]);
  const [payments, setPayments] = useState([]);

  const callAdmin = async (payload) => {
    const { action, ...rest } = payload || {};
    const { data: json, error } = await sb.rpc('rpc_admin_action', {
      p_action: action || 'dashboard',
      p_payload: rest,
    });
    if (error) throw new Error(error.message || 'ADMIN_ACTION_FAILED');
    if (!json?.ok) throw new Error(json?.error || 'ADMIN_ACTION_FAILED');
    return json;
  };

  const loadDashboard = async (searchText = query) => {
    setLoading(true);
    setErr('');
    try {
      const json = await callAdmin({ action: 'dashboard', query: searchText });
      if (json.stats) setStats(json.stats);
      setUsers(json.users || []);
      setPayments(json.payments || []);
    } catch (e) {
      setErr(e?.message || 'تعذر تحميل لوحة الأدمن');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard('');
  }, []);

  const handleSetPlan = async (userId, days) => {
    setBusyId(userId);
    setErr('');
    try {
      await callAdmin({ action: 'set_plan', userId, days });
      await loadDashboard(query);
    } catch (e) {
      setErr(e?.message || 'فشلت العملية');
    } finally {
      setBusyId('');
    }
  };

  const handleToggleBan = async (u) => {
    setBusyId(u.id);
    setErr('');
    try {
      await callAdmin({ action: 'toggle_ban', userId: u.id, isBanned: !u.is_banned });
      await loadDashboard(query);
    } catch (e) {
      setErr(e?.message || 'فشلت العملية');
    } finally {
      setBusyId('');
    }
  };

  const handlePaymentAction = async (paymentId, action) => {
    setBusyId(paymentId);
    setErr('');
    try {
      await callAdmin({ action, paymentId });
      await loadDashboard(query);
    } catch (e) {
      setErr(e?.message || 'فشلت العملية');
    } finally {
      setBusyId('');
    }
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet" style={{ maxHeight: '88vh', overflowY: 'auto' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon.Shield c="var(--gold)" s={22} />
            <h2 style={{ margin: 0, fontWeight: 900, fontSize: '1.15rem' }}>لوحة الأدمن</h2>
          </div>
          <button onClick={onClose} className="btnI"><Icon.X /></button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 12 }}>
          <div className="card" style={{ padding: 10, marginBottom: 0, textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>المستخدمون</div>
            <div style={{ fontWeight: 900, fontSize: '1.1rem' }}>{stats.totalUsers}</div>
          </div>
          <div className="card" style={{ padding: 10, marginBottom: 0, textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>المشتركون</div>
            <div style={{ fontWeight: 900, fontSize: '1.1rem', color: 'var(--okc)' }}>{stats.paidUsers}</div>
          </div>
          <div className="card" style={{ padding: 10, marginBottom: 0, textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>طلبات معلقة</div>
            <div style={{ fontWeight: 900, fontSize: '1.1rem', color: 'var(--gold)' }}>{stats.pendingPayments}</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <button
            onClick={() => setTab('users')}
            className="auth-btn"
            style={{
              flex: 1,
              padding: 9,
              background: tab === 'users' ? 'var(--ink)' : 'var(--paper)',
              color: tab === 'users' ? 'var(--card)' : 'var(--text)',
              border: '1px solid var(--line)',
            }}
          >
            المستخدمون
          </button>
          <button
            onClick={() => setTab('payments')}
            className="auth-btn"
            style={{
              flex: 1,
              padding: 9,
              background: tab === 'payments' ? 'var(--ink)' : 'var(--paper)',
              color: tab === 'payments' ? 'var(--card)' : 'var(--text)',
              border: '1px solid var(--line)',
            }}
          >
            المدفوعات ({stats.pendingPayments})
          </button>
        </div>

        {tab === 'users' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              loadDashboard(query);
            }}
            style={{ display: 'flex', gap: 6, marginBottom: 12 }}
          >
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث باسم المستخدم..."
              className="auth-input"
              style={{ marginBottom: 0, flex: 1, padding: '8px 12px' }}
            />
            <button type="submit" className="auth-btn" style={{ width: 'auto', padding: '8px 14px' }}>بحث</button>
          </form>
        )}

        {err && (
          <div style={{ padding: 10, borderRadius: 10, background: 'var(--badbg)', color: 'var(--badc)', fontSize: '0.84rem', fontWeight: 800, marginBottom: 10 }}>
            {err}
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: 24, color: 'var(--muted)', fontWeight: 800 }}>جاري التحميل...</div>
        ) : tab === 'users' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {users.map((u) => {
              const isPro = Boolean(u.is_paid) && (!u.paid_until || new Date(u.paid_until).getTime() > Date.now());
              const isBusy = busyId === u.id;
              return (
                <div key={u.id} className="card" style={{ padding: 12, marginBottom: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <div>
                      <span style={{ fontWeight: 900 }}>{u.username}</span>
                      {u.role === 'admin' && (
                        <span style={{ marginInlineStart: 6, fontSize: '0.7rem', padding: '2px 6px', borderRadius: 6, background: 'var(--gold-soft)', color: 'var(--gold)', fontWeight: 900 }}>
                          ADMIN
                        </span>
                      )}
                    </div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 900, color: u.is_banned ? 'var(--badc)' : isPro ? 'var(--okc)' : 'var(--muted)' }}>
                      {u.is_banned ? 'محظور' : isPro ? `PRO (${u.plan_type})` : u.plan_type || 'free'}
                    </span>
                  </div>
                  {u.paid_until && isPro && (
                    <div style={{ fontSize: '0.76rem', color: 'var(--muted)', marginBottom: 8 }}>
                      ينتهي: {new Date(u.paid_until).toLocaleDateString()}
                    </div>
                  )}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    <button disabled={isBusy} onClick={() => handleSetPlan(u.id, 15)} className="btn-prev-bar" style={{ padding: '5px 9px', fontSize: '0.75rem' }}>
                      +15 يوم
                    </button>
                    <button disabled={isBusy} onClick={() => handleSetPlan(u.id, 30)} className="gold-cta" style={{ padding: '5px 9px', borderRadius: 8, fontSize: '0.75rem' }}>
                      +30 يوم
                    </button>
                    <button disabled={isBusy} onClick={() => handleSetPlan(u.id, 3650)} className="btn-prev-bar" style={{ padding: '5px 9px', fontSize: '0.75rem' }}>
                      مدى الحياة
                    </button>
                    {isPro && (
                      <button disabled={isBusy} onClick={() => handleSetPlan(u.id, 0)} className="btn-prev-bar" style={{ padding: '5px 9px', fontSize: '0.75rem', color: 'var(--badc)' }}>
                        إلغاء PRO
                      </button>
                    )}
                    {u.role !== 'admin' && (
                      <button disabled={isBusy} onClick={() => handleToggleBan(u)} className="btn-prev-bar" style={{ padding: '5px 9px', fontSize: '0.75rem', color: u.is_banned ? 'var(--okc)' : 'var(--badc)' }}>
                        {u.is_banned ? 'فك الحظر' : 'حظر'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
            {users.length === 0 && <div style={{ textAlign: 'center', color: 'var(--muted)', padding: 16 }}>لا يوجد نتائج</div>}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {payments.map((p) => {
              const isBusy = busyId === p.id;
              return (
                <div key={p.id} className="card" style={{ padding: 12, marginBottom: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span style={{ fontWeight: 900 }}>{p.username}</span>
                    <span style={{ fontSize: '0.75rem', fontWeight: 900, color: p.status === 'completed' ? 'var(--okc)' : p.status === 'pending' ? 'var(--gold)' : 'var(--badc)' }}>
                      {p.status}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: 8 }}>
                    {p.plan_type} · {p.amount} {p.currency} · {p.provider}
                  </div>
                  {p.status === 'pending' && (
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button disabled={isBusy} onClick={() => handlePaymentAction(p.id, 'approve_payment')} className="gold-cta" style={{ flex: 1, padding: 7, borderRadius: 8, fontSize: '0.78rem' }}>
                        تفعيل وقبول
                      </button>
                      <button disabled={isBusy} onClick={() => handlePaymentAction(p.id, 'reject_payment')} className="btn-prev-bar" style={{ flex: 1, padding: 7, fontSize: '0.78rem', color: 'var(--badc)' }}>
                        رفض
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
            {payments.length === 0 && <div style={{ textAlign: 'center', color: 'var(--muted)', padding: 16 }}>لا توجد طلبات دفع</div>}
          </div>
        )}
      </div>
    </div>
  );
}

// === 15. MAIN APPLICATION ===
function App() {
  const env = useMemo(() => detectPlatformEnv(), []);
  const [isReady, setIsReady] = useState(false);
  const [previewBypassInstall, setPreviewBypassInstall] = useState(false);
  const [userLang, setUserLang] = useState(() => detectInitialLang());
  const [langPicked, setLangPicked] = useState(() => Boolean(localStorage.getItem('tz_lang')));
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [pricing, setPricing] = useState({ '15_days_mad': 30, monthly_mad: 50 });
  const [globalVersion, setGlobalVersion] = useState(1);
  const [sessionId, setSessionId] = useState(() => localStorage.getItem('tz_session_id') || '');
  const [catalogMap, setCatalogMap] = useState({});
  const [loadedBundles, setLoadedBundles] = useState({});
  const [bundleLoading, setBundleLoading] = useState(false);

  const [view, setView] = useState('lesen');
  const [level, setLevel] = useState('B1');
  const [dark, setDark] = useState(() => localStorage.getItem('tz_dark') === '1');
  const [activeExam, setActiveExam] = useState(null);
  const [activeSchreiben, setActiveSchreiben] = useState(null);
  const [activeSprechen, setActiveSprechen] = useState(null);
  const [upgradeModal, setUpgradeModal] = useState(false);
  const [settingsModal, setSettingsModal] = useState(false);
  const [adminModal, setAdminModal] = useState(false);
  const [kickedMessage, setKickedMessage] = useState('');
  const [billingStatus, setBillingStatus] = useState('');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('tz_dark', dark ? '1' : '0');
  }, [dark]);

  // Splash timer + bootstrap auth + catalog
  useEffect(() => {
    let mounted = true;
    const minSplash = new Promise((res) => setTimeout(res, 800));
    const freeWait = window.__FREE_DATA_READY || Promise.resolve();
    Promise.all([minSplash, freeWait]).finally(() => {
      if (mounted) setIsReady(true);
    });

    // Load public lesson catalog (titles + teaser #5 only)
    const cachedCat = localStorage.getItem('tz_catalog_cache_v1');
    if (cachedCat) {
      try { setCatalogMap(JSON.parse(cachedCat)); } catch {}
    }
    sb.from('lesson_catalog')
      .select('registry_id, lesson_key, lesson_order, title, subtitle, is_teaser, teaser_snippet')
      .order('lesson_order', { ascending: true })
      .then(({ data }) => {
        if (Array.isArray(data)) {
          const grouped = {};
          for (const row of data) {
            if (!grouped[row.registry_id]) grouped[row.registry_id] = [];
            grouped[row.registry_id].push(row);
          }
          setCatalogMap(grouped);
          localStorage.setItem('tz_catalog_cache_v1', JSON.stringify(grouped));
        }
      });

    // Resume Supabase session if installed
    if (env.isInstalled) {
      sb.auth.getSession().then(({ data }) => {
        if (data?.session?.user) {
          startServerSession(data.session.user, data.session.access_token).catch(() => {});
        }
      });
    }

    return () => { mounted = false; };
  }, []);

  const hasAccess = useMemo(() => {
    if (!profile || user?.isGuest) return false;
    const now = Date.now();
    if (profile.is_paid && (!profile.paid_until || new Date(profile.paid_until).getTime() > now)) return true;
    if (profile.trial_ends_at && new Date(profile.trial_ends_at).getTime() > now) return true;
    return false;
  }, [profile, user]);

  const accessBadgeText = useMemo(() => {
    if (!user || user.isGuest) return t('guest_badge', userLang);
    if (!profile) return t('free_badge', userLang);
    const now = Date.now();
    if (profile.is_paid && (!profile.paid_until || new Date(profile.paid_until).getTime() > now)) return t('pro_badge', userLang);
    if (profile.trial_ends_at && new Date(profile.trial_ends_at).getTime() > now) {
      const days = Math.max(1, Math.ceil((new Date(profile.trial_ends_at).getTime() - now) / 86400000));
      return `${t('trial_badge', userLang)} (${days})`;
    }
    return t('free_badge', userLang);
  }, [profile, user, userLang]);

  const forceLogout = useCallback((msg) => {
    localStorage.removeItem('tz_session_id');
    setSessionId('');
    setUser(null);
    setProfile(null);
    setLoadedBundles({});
    sb.auth.signOut().catch(() => {});
    if (msg) setKickedMessage(msg);
  }, []);

  const startServerSession = async (authUser) => {
    const fp = await getDeviceFingerprint(env.isCapacitor);
    const { data: json, error } = await sb.rpc('rpc_start_session', {
      p_fingerprint: fp,
      p_platform: env.platformName,
    });
    if (error) throw new Error(error.message || 'SESSION_ERROR');
    if (!json?.ok) throw new Error(json?.error || 'SESSION_ERROR');
    localStorage.setItem('tz_session_id', json.sessionId);
    setSessionId(json.sessionId);
    setProfile(json.profile);
    if (json.pricing) setPricing(json.pricing);
    if (json.contentGlobalVersion) setGlobalVersion(json.contentGlobalVersion);
    setUser({ id: authUser.id, username: json.profile?.username || authUser.email.split('@')[0], isGuest: false });
  };

  const handleAuth = async (username, password, mode) => {
    const email = `${username}@torzuapp.com`;
    if (mode === 'signup') {
      const { data, error } = await sb.auth.signUp({
        email,
        password,
        options: { data: { username } },
      });
      if (error) throw error;
      if (!data.session) throw new Error('يرجى التأكد من إيقاف Confirm Email في إعدادات Supabase.');
      await startServerSession(data.user, data.session.access_token);
    } else {
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      await startServerSession(data.user, data.session.access_token);
    }
  };

  const handleGuest = () => {
    setUser({ username: 'Guest', isGuest: true });
    setProfile(null);
  };

  const ensureBundleLoaded = useCallback(async (bundlePath) => {
    if (!hasAccess || loadedBundles[bundlePath]) return true;
    const cacheKey = `${bundlePath}_v${globalVersion}`;
    setBundleLoading(true);
    try {
      const cached = await idbGetBundle(cacheKey);
      if (cached) {
        mergeLockedBundleIntoMemory(bundlePath, cached);
        setLoadedBundles((prev) => ({ ...prev, [bundlePath]: true }));
        return true;
      }

      const sid = localStorage.getItem('tz_session_id') || sessionId;
      if (!sid) return false;

      const { data: json, error } = await sb.rpc('rpc_get_lessons', {
        p_session_id: sid,
        p_bundle_path: bundlePath,
      });

      if (json?.error === 'SESSION_REPLACED') {
        forceLogout(t('session_kicked', userLang));
        return false;
      }
      if (error || !json?.ok) return false;

      const bundleJson = json.payload || null;
      if (!bundleJson) return false;

      await idbSetBundle(cacheKey, bundleJson);
      mergeLockedBundleIntoMemory(bundlePath, bundleJson);
      setLoadedBundles((prev) => ({ ...prev, [bundlePath]: true }));
      return true;
    } catch {
      return false;
    } finally {
      setBundleLoading(false);
    }
  }, [hasAccess, loadedBundles, globalVersion, sessionId, forceLogout, userLang]);

  // Lazy-fetch only the active section bundle when user enters that tab with active trial/pro
  useEffect(() => {
    if (!hasAccess || view === 'pruefung') return;
    const lvlPrefix = level === 'B2' ? 'b2' : 'b1';
    ensureBundleLoaded(`${lvlPrefix}_${view}.json`);
  }, [hasAccess, view, level, ensureBundleLoaded]);

  // Payment handlers (Strict separation: Huawei IAP vs PWA Manual PayPal/WhatsApp)
  const handlePwaManualPay = async (planType) => {
    setBillingStatus('جاري تسجيل طلب الاشتراك...');
    try {
      const { data: sessData } = await sb.auth.getSession();
      if (sessData?.session?.user) {
        await sb.rpc('rpc_submit_manual_payment', {
          p_plan_type: planType,
          p_provider: 'whatsapp',
          p_tx_id: `${user?.username || 'user'}_${Date.now().toString(36)}`,
          p_notes: '',
        });
      }
      setBillingStatus('');
      openWhatsApp(`${t('wa_upgrade_msg', userLang)} ${user?.username || ''} (${planType})`);
    } catch {
      setBillingStatus('حدث خطأ، تواصل معنا مباشرة عبر واتساب.');
    }
  };

  const handleHuaweiPurchase = async (planType) => {
    if (!window.HuaweiIAP?.purchase) {
      setBillingStatus('جاري تهيئة بوابة Huawei IAP...');
      return;
    }
    setBillingStatus('جاري التحقق من الدفع...');
    try {
      const iapRes = await window.HuaweiIAP.purchase(planType);
      const { data: sessData } = await sb.auth.getSession();
      const token = sessData?.session?.access_token;
      const res = await fetch(`${SUPABASE_URL}/functions/v1/validate-huawei-payment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          apikey: SUPABASE_KEY,
        },
        body: JSON.stringify({
          purchaseToken: iapRes.purchaseToken,
          productId: iapRes.productId,
          orderId: iapRes.orderId,
          planType,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'PAYMENT_FAILED');
      await startServerSession({ id: user.id, email: `${user.username}@torzuapp.com` }, token);
      setUpgradeModal(false);
      setBillingStatus('');
    } catch (e) {
      setBillingStatus('تعذر إتمام عملية الشراء: ' + (e?.message || ''));
    }
  };

  if (!isReady) return <SplashScreen />;

  // Browser Install-First Gate (Unless user chose 4-lesson read preview)
  if (!env.isInstalled && !previewBypassInstall) {
    return (
      <InstallGateScreen
        env={env}
        userLang={userLang}
        onSelectLang={(c) => { setUserLang(c); localStorage.setItem('tz_lang', c); }}
        onEnterPreview={() => {
          setPreviewBypassInstall(true);
          setUser({ username: 'Preview', isGuest: true });
        }}
      />
    );
  }

  if (env.isInstalled && !langPicked) {
    return (
      <LanguageScreen
        onSelect={(c) => {
          setUserLang(c);
          setLangPicked(true);
          localStorage.setItem('tz_lang', c);
        }}
      />
    );
  }

  if (env.isInstalled && !user) {
    return <AuthScreen userLang={userLang} onAuth={handleAuth} onGuest={handleGuest} env={env} />;
  }

  const openUpgradeHandler = () => {
    if (!env.isInstalled) {
      setPreviewBypassInstall(false);
      return;
    }
    if (user?.isGuest) {
      forceLogout();
      return;
    }
    setUpgradeModal(true);
  };

  if (activeExam) {
    return <ExamView exam={activeExam.exam} timerSeconds={activeExam.timerSeconds} onBack={() => setActiveExam(null)} userLang={userLang} />;
  }
  if (activeSchreiben) {
    return <SchreibenDetail lesson={activeSchreiben} onBack={() => setActiveSchreiben(null)} userLang={userLang} />;
  }
  if (activeSprechen) {
    return <SprechenDetail lesson={activeSprechen} onBack={() => setActiveSprechen(null)} userLang={userLang} />;
  }

  const activeColor = level === 'B2' ? 'var(--b2)' : 'var(--accent)';

  return (
    <div style={{ direction: isRtlLang(userLang) ? 'rtl' : 'ltr' }}>
      <header className="header">
        <div className="brand">
          <LogoImage size={38} />
          <div>
            <div className="header-title">Tor zu Deutschland</div>
            <div className="header-subtitle">{accessBadgeText}</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {profile?.role === 'admin' && (
            <button
              className="btnI"
              onClick={() => setAdminModal(true)}
              aria-label="Admin Panel"
              style={{ color: 'var(--gold)', borderColor: 'var(--gold)' }}
            >
              <Icon.Shield c="var(--gold)" s={17} />
            </button>
          )}
          {!hasAccess && (
            <button onClick={openUpgradeHandler} className="gold-cta" style={{ padding: '6px 10px', borderRadius: 10, fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: 4 }}>
              <Icon.Crown c="#111827" s={14} />
              <span>PRO</span>
            </button>
          )}
          <button
            className="btnI"
            onClick={() => setLevel(level === 'B1' ? 'B2' : 'B1')}
            style={{ width: 'auto', padding: '0 10px', fontWeight: 900, color: activeColor, borderColor: activeColor }}
          >
            {level}
          </button>
          <button className="btnI" onClick={() => setDark(!dark)}>{dark ? <Icon.Sun /> : <Icon.Moon />}</button>
          <button className="btnI" onClick={() => setSettingsModal(true)}><Icon.Gear /></button>
        </div>
      </header>

      <main style={{ padding: '14px 12px' }}>
        {view === 'lesen' && (
          <LesenView
            level={level}
            userLang={userLang}
            hasAccess={hasAccess}
            catalogMap={catalogMap}
            onOpenExam={(ex) => setActiveExam({ exam: ex, timerSeconds: null })}
            onUpgrade={openUpgradeHandler}
            bundleLoading={bundleLoading}
          />
        )}
        {view === 'horen' && (
          <HorenView
            level={level}
            userLang={userLang}
            hasAccess={hasAccess}
            catalogMap={catalogMap}
            onUpgrade={openUpgradeHandler}
            bundleLoading={bundleLoading}
          />
        )}
        {view === 'schreiben' && (
          <SchreibenView
            level={level}
            userLang={userLang}
            hasAccess={hasAccess}
            catalogMap={catalogMap}
            onOpenSchreiben={(item) => setActiveSchreiben(item)}
            onUpgrade={openUpgradeHandler}
            bundleLoading={bundleLoading}
          />
        )}
        {view === 'sprechen' && (
          <SprechenView
            level={level}
            userLang={userLang}
            hasAccess={hasAccess}
            catalogMap={catalogMap}
            onOpenSprechen={(item) => setActiveSprechen(item)}
            onUpgrade={openUpgradeHandler}
            bundleLoading={bundleLoading}
          />
        )}
        {view === 'pruefung' && (
          <PruefungView
            level={level}
            userLang={userLang}
            hasAccess={hasAccess}
            onOpenExam={(ex, timerSec) => setActiveExam({ exam: ex, timerSeconds: timerSec })}
            onUpgrade={openUpgradeHandler}
            ensureBundleLoaded={ensureBundleLoaded}
          />
        )}
      </main>

      <nav className="nav">
        {[
          { id: 'lesen', label: t('lesen', userLang), ic: Icon.Book },
          { id: 'horen', label: t('horen', userLang), ic: Icon.Headphones },
          { id: 'schreiben', label: t('schreiben', userLang), ic: Icon.Edit },
          { id: 'sprechen', label: t('sprechen', userLang), ic: Icon.Mic },
          { id: 'pruefung', label: t('pruefung', userLang), ic: Icon.Grad },
        ].map((item) => {
          const on = view === item.id;
          const IcComp = item.ic;
          return (
            <button key={item.id} className={on ? 'on' : ''} onClick={() => setView(item.id)} style={{ color: on ? activeColor : 'var(--muted)' }}>
              <IcComp c={on ? activeColor : 'currentColor'} s={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Upgrade / Billing Modal */}
      {upgradeModal && (
        <div className="overlay" onClick={() => setUpgradeModal(false)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icon.Crown c="var(--gold)" s={24} />
                <h2 style={{ margin: 0, fontWeight: 900, fontSize: '1.25rem' }}>{t('upgrade_gold', userLang)}</h2>
              </div>
              <button onClick={() => setUpgradeModal(false)} className="btnI"><Icon.X /></button>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', margin: '0 0 16px' }}>{t('locked_desc', userLang)}</p>

            {billingStatus && (
              <div style={{ padding: 10, borderRadius: 10, background: 'var(--gold-soft)', color: 'var(--gold)', fontWeight: 800, marginBottom: 12, fontSize: '0.86rem' }}>
                {billingStatus}
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="card" style={{ padding: 16, marginBottom: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900, marginBottom: 8 }}>
                  <span>باقة 15 يوماً</span>
                  <span>{pricing['15_days_mad'] || 30} MAD</span>
                </div>
                {env.isCapacitor ? (
                  <button onClick={() => handleHuaweiPurchase('15_days')} className="gold-cta" style={{ width: '100%', padding: 11, borderRadius: 10 }}>
                    شراء عبر Huawei IAP
                  </button>
                ) : (
                  <button onClick={() => handlePwaManualPay('15_days')} className="gold-cta" style={{ width: '100%', padding: 11, borderRadius: 10 }}>
                    تفعيل عبر واتساب
                  </button>
                )}
              </div>

              <div className="card" style={{ padding: 16, marginBottom: 0, borderColor: 'var(--gold)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900, marginBottom: 8 }}>
                  <span>الباقة الشهرية (30 يوماً)</span>
                  <span>{pricing.monthly_mad || 50} MAD</span>
                </div>
                {env.isCapacitor ? (
                  <button onClick={() => handleHuaweiPurchase('monthly')} className="gold-cta" style={{ width: '100%', padding: 11, borderRadius: 10 }}>
                    شراء عبر Huawei IAP
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button onClick={() => handlePwaManualPay('monthly')} className="gold-cta" style={{ flex: 1, padding: 11, borderRadius: 10 }}>
                      تفعيل عبر واتساب
                    </button>
                    <a href={PAYPAL_ME_URL} target="_blank" rel="noreferrer" className="btn-prev-bar" style={{ flex: 1, textAlign: 'center', textDecoration: 'none', padding: 11 }}>
                      PayPal
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Settings & Account Modal */}
      {settingsModal && (
        <div className="overlay" onClick={() => setSettingsModal(false)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontWeight: 900 }}>{t('settings', userLang)}</h3>
              <button onClick={() => setSettingsModal(false)} className="btnI"><Icon.X /></button>
            </div>

            <div className="card" style={{ padding: 14 }}>
              <div style={{ fontWeight: 900 }}>{user?.username || 'Guest'}</div>
              <div style={{ color: 'var(--muted)', fontSize: '0.85rem', marginTop: 4 }}>{accessBadgeText}</div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', fontWeight: 800, fontSize: '0.85rem', marginBottom: 6 }}>{t('change_lang', userLang)}</label>
              <select
                value={userLang}
                onChange={(e) => { setUserLang(e.target.value); localStorage.setItem('tz_lang', e.target.value); }}
                className="auth-input"
                style={{ marginBottom: 0 }}
              >
                {LANGS.map((l) => (
                  <option key={l.c} value={l.c}>{l.code} · {l.n}</option>
                ))}
              </select>
            </div>

            <button
              onClick={() => {
                setSettingsModal(false);
                if (!env.isInstalled) setPreviewBypassInstall(false);
                else forceLogout();
              }}
              className="auth-btn"
              style={{ background: 'var(--badc)', color: '#FFF' }}
            >
              {env.isInstalled ? t('logout', userLang) : t('install_btn', userLang)}
            </button>
          </div>
        </div>
      )}

      {/* Admin Panel Modal (Only visible for profile.role === 'admin') */}
      {adminModal && profile?.role === 'admin' && (
        <AdminPanelModal onClose={() => setAdminModal(false)} />
      )}

      {/* Single Session Kicked Notice */}
      {kickedMessage && (
        <div className="overlay" onClick={() => setKickedMessage('')}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 10px', color: 'var(--badc)', fontWeight: 900 }}>تنبيه الجلسة</h3>
            <p style={{ margin: '0 0 16px', lineHeight: 1.6 }}>{kickedMessage}</p>
            <button onClick={() => setKickedMessage('')} className="auth-btn">حسناً</button>
          </div>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
