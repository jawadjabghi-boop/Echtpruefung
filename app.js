(() => {
  // ../../tmp/deutshflix_combined.jsx
  var { useState, useEffect, useRef, useMemo, useCallback } = React;
  var SUPABASE_URL = "https://ldatleskngsvoxwbiqtd.supabase.co";
  var SUPABASE_KEY = "sb_publishable_6UXiEWOS8YkGZTiT2jQRlA_K7HgONtL";
  var sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  var WHATSAPP_NUMBER = "212680193427";
  var PAYPAL_ME_URL = "https://paypal.me/torzudeutschland";
  var ANDROID_APK_URL = "";
  var IOS_APPSTORE_URL = "";
  var WINDOWS_INSTALLER_URL = "";
  var BACKEND_API_ORIGIN = "https://ais-pre-y5kcymq7uwqm2sjmjjif5n-931208185790.europe-west2.run.app";
  var FREE_PREVIEW_LIMIT = 4;
  window.__ALLOW_PRO_MERGE = false;
  function getApiBaseUrl() {
    try {
      const proto = String(window.location?.protocol || "");
      const host = String(window.location?.hostname || "").toLowerCase();
      if ((proto === "http:" || proto === "https:") && (host === "localhost" || host === "127.0.0.1" || host.endsWith(".run.app"))) {
        return "";
      }
    } catch {
    }
    return BACKEND_API_ORIGIN;
  }
  var openWhatsApp = (msg) => {
    const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };
  var LANGS = [
    { c: "ma", code: "MA", n: "الدارجة المغربية" },
    { c: "ar", code: "AR", n: "العربية الفصحى" },
    { c: "en", code: "EN", n: "English" },
    { c: "fr", code: "FR", n: "Français" },
    { c: "de", code: "DE", n: "Deutsch" },
    { c: "hi", code: "HI", n: "हिन्दी" },
    { c: "id", code: "ID", n: "Indonesia" },
    { c: "tl", code: "TL", n: "Filipino" },
    { c: "fa", code: "FA", n: "فارسی" },
    { c: "sw", code: "SW", n: "Kiswahili" },
    { c: "uz", code: "UZ", n: "O'zbek" },
    { c: "ne", code: "NE", n: "नेपाली" }
  ];
  var UI_TEXTS = {
    ar: {
      app_name: "Deutshflix",
      app_sub: "التحضير الشامل لامتحانات اللغة الألمانية B1 و B2",
      choose_lang: "اختر لغة الواجهة",
      welcome: "مرحباً بك",
      auth_sub: "سجل الدخول أو أنشئ حساباً فريداً للمتابعة",
      username_ph: "اسم المستخدم (حروف وأرقام إنجليزية)",
      pass_ph: "كلمة المرور (6 أحرف على الأقل)",
      login_btn: "تسجيل الدخول",
      signup_btn: "إنشاء حساب جديد",
      or_txt: "أو",
      guest_btn: "معاينة 4 دروس مجانية",
      forgot_pass: "نسيت كلمة المرور؟ تواصل معنا عبر واتساب",
      lesen: "القراءة",
      horen: "الاستماع",
      schreiben: "الكتابة",
      sprechen: "المحادثة",
      pruefung: "الامتحانات",
      search_ph: "ابحث عن عنوان الدرس...",
      upgrade_gold: "الترقية إلى النسخة الكاملة",
      pro_badge: "PRO",
      trial_badge: "تجربة مجانية",
      free_badge: "مجاني",
      guest_badge: "زائر",
      check_btn: "Prüfen",
      reset_btn: "إعادة المحاولة",
      back_btn: "رجوع",
      prev_lesson: "الدرس السابق",
      next_lesson: "الدرس التالي",
      gap_num: "اختر الإجابة للفراغ رقم",
      choose_word_gap: "اختر الكلمة المناسبة للفراغ رقم",
      story_memo: "القصة المساعدة للحفظ",
      codes_tab: "الأكواد",
      sentences_tab: "الجمل",
      correct: "صحيح",
      wrong: "خطأ",
      no_audio: "التسجيل الصوتي غير متوفر حالياً",
      locked_title: "محتوى مخصص للمشتركين",
      locked_desc: "قم بترقية حسابك لفتح جميع الدروس والامتحانات والحلول النموذجية.",
      install_title: "تحميل تطبيق Deutshflix",
      install_desc: "لا يمكن المعاينة أو المشاركة عبر المتصفح. قم بتحميل وتثبيت التطبيق على جهازك أولاً، ثم افتحه من الشاشة الرئيسية للدخول والمشاركة.",
      install_android: "تحميل للأندرويد",
      install_ios: "تحميل للآيفون",
      install_windows: "تحميل للويندوز",
      install_btn: "تحميل وتثبيت التطبيق الآن",
      install_required_badge: "التطبيق المثبت فقط",
      install_terms_title: "شروط التحميل والاستخدام",
      install_terms_1: "المعاينة أو المشاركة عبر المتصفح غير مسموحة؛ يجب تثبيت تطبيق Deutshflix أولاً.",
      install_terms_2: "يعمل الحساب بجلسة واحدة نشطة لكل جهاز لضمان الحماية ببصمة الهاتف.",
      install_terms_3: "بعد التثبيت على أندرويد أو آيفون أو ويندوز، افتح التطبيق من الشاشة الرئيسية للمشاركة.",
      accept_terms_label: "أوافق على الشروط وأتعهد باستخدام التطبيق المثبت فقط",
      accept_terms_err: "يرجى الموافقة على شروط التحميل والاستخدام أولاً.",
      download_word: "تحميل",
      installing_now: "جاري تشغيل التثبيت المباشر...",
      install_success_msg: "تم تثبيت تطبيق Deutshflix بنجاح! افتحه الآن من الشاشة الرئيسية.",
      install_fallback_note: "افتح الرابط في متصفح Chrome أو Edge واضغط على تثبيت لتفعيل الأيقونة مباشرة.",
      ios_share_note: 'تم فتح قائمة iPhone — اختر "إضافة إلى الشاشة الرئيسية" (Add to Home Screen).',
      download_app_btn: "تحميل التطبيق",
      browser_preview_only_title: "وضع المعاينة فقط (4 دروس مجانية)",
      browser_preview_only_desc: "لا يمكن إنشاء حساب أو تفعيل النسخة الكاملة داخل المتصفح. قم بتحميل وتثبيت تطبيق Deutshflix أولاً على جهازك للمتابعة.",
      go_download_btn: "تحميل التطبيق الآن",
      display_zoom_label: "تكبير وتصغير التطبيق والخط",
      zoom_reset: "افتراضي",
      preview_btn: "معاينة مجانية (4 دروس لكل قسم)",
      account_login_btn: "تسجيل الدخول لحسابك",
      session_kicked: "تم تسجيل الدخول إلى حسابك من هاتف أو جلسة أخرى. لحماية حسابك وبصمة الجهاز، تم إغلاق الجلسة القديمة تلقائياً.",
      session_notice_title: "تنبيه الأمان والجلسة",
      ok_btn: "حسناً",
      days_left: "الأيام المتبقية",
      settings: "الإعدادات والحساب",
      logout: "تسجيل الخروج",
      change_lang: "تغيير اللغة",
      keywords_btn: "الكلمات المفتاحية",
      translate_btn: "الترجمة",
      ad_summary: "ملخص الإعلان",
      explanation: "التوضيح",
      click_slot_hint: "انقر هنا ثم اختر الإجابة المناسبة",
      no_match_x: "لا يوجد إعلان مناسب (X)",
      headings_label: "العناوين",
      situations_label: "الحالات",
      words_label: "بنك الكلمات",
      modified_ver: "معدل",
      item_modified_lbl: "معدل",
      versions_count: "نسخ",
      loading_lessons: "جاري تحميل الدروس الكاملة...",
      write_placeholder: "اكتب رسالتك بالألمانية هنا...",
      draft_title: "مسودة الرسالة",
      words_word: "كلمة",
      analyze_btn: "تحليل وتصحيح الرسالة",
      analyzing_txt: "جاري فحص النص والقواعد والمهام...",
      score_report: "تقرير التقييم الشامل",
      your_text: "النص الذي كتبته",
      copy_btn: "نسخ النص",
      copied_btn: "تم النسخ",
      print_pdf: "طباعة / PDF",
      mistakes_title: "الملاحظات والأخطاء المكتشفة",
      model_solution: "الحل النموذجي (Musterlösung)",
      hide_solution: "إخفاء الحل النموذجي",
      show_solution: "عرض الحل النموذجي",
      prep_notes: "مسودة التحضير للمحادثة",
      prep_placeholder: "اكتب أفكارك وجملك للعرض أو الحوار...",
      check_prep: "تحليل الجاهزية",
      checklist_title: "قائمة المهام",
      admin_panel: "لوحة الأدمن",
      plan_15: "باقة 15 يوماً",
      plan_30: "الباقة الشهرية (30 يوماً)",
      pay_whatsapp: "تفعيل عبر واتساب",
      pay_huawei: "شراء عبر Huawei IAP",
      wa_upgrade_msg: "مرحباً، أريد تفعيل اشتراك Deutshflix لحسابي: ",
      wa_forgot_msg: "مرحباً، نسيت كلمة المرور لحسابي في Deutshflix. اسم المستخدم: ",
      bad_username: "اسم المستخدم يجب أن يحتوي على 3 إلى 24 حرفاً أو رقماً إنجليزياً.",
      new_random: "امتحان عشوائي جديد",
      level_label: "المستوى (B1 / B2)",
      codes_check_btn: "Prüfen",
      codes_next_part: "الجزء التالي",
      codes_retry: "إعادة المحاولة",
      codes_back_list: "العودة للقائمة",
      codes_solution_lbl: "الحل",
      codes_correct_ans: "إجابة صحيحة",
      codes_wrong_ans: "إجابة خاطئة",
      codes_story_lbl: "قصة سهلة للحفظ :",
      codes_result_lbl: "Ergebnis",
      codes_needs_practice: "Braucht mehr Übung",
      codes_good_job: "Gut gemacht",
      codes_perfect: "Perfekt",
      next_btn_short: "التالي",
      codes_tag: "أكواد",
      horen_r_lbl: "صحيح",
      horen_f_lbl: "خطأ",
      horen_stmt_lbl: "الجملة",
      codes_check_item: "Prüfen",
      sentence_fixes_title: "تصحيح الجمل واقتراحات التحسين",
      written_lbl: "الجملة المكتوبة",
      better_lbl: "الصياغة الصحيحة / الأفضل",
      recommended_phrases_lbl: "عبارات مقترحة للامتحان (Redemittel)",
      mods_available: "التعديلات المتاحة",
      mods_count_sub: "تعديلات لهذا الموضوع",
      mods_short: "تعديلات",
      close_btn: "إغلاق",
      sort_default: "ترتيب الافتراضي",
      sort_low: "الأقل نقطا",
      sort_high: "الأعلى نقطا",
      sort_custom: "ترتيبي الخاص",
      notifications_title: "التنبيهات",
      enable_reminders: "تفعيل تنبيهات الدراسة اليومية على الهاتف",
      reminders_enabled: "التذكير اليومي على الهاتف مفعل",
      daily_reminder_title: "التذكير اليومي على الهاتف",
      daily_reminder_desc: "إشعار تلقائي على جهازك مرة واحدة يومياً لتذكيرك بمتابعة آخر درس وصلت إليه.",
      daily_reminder_on: "مفعل (مرة يومياً)",
      daily_reminder_off: "متوقف حالياً",
      test_reminder: "تجربة الإشعار على الهاتف الآن",
      no_notifications: "لا توجد إشعارات أو رسائل جديدة حالياً",
      last_lesson_lbl: "آخر درس وصلت إليه",
      continue_study_cta: "واصل التدريب الآن",
      check_short: "Prüfen",
      shuffle_btn: "تبديل الترتيب",
      layout_btn: "تغيير العرض",
      view_all_notifs: "كل التنبيهات",
      explain_audio_btn: "شرح الأخطاء والصحيح صوتياً",
      explain_audio_stop: "إيقاف الشرح الصوتي",
      explain_audio_loading: "جاري تحضير الشرح الصوتي...",
      explain_audio_sub: "استمع لشرح كل خطأ والكلمات المفتاحية المثبتة للإجابة الصحيحة",
      audio_restart_btn: "من البداية",
      audio_saved_pos: "محفوظ عند",
      friend_exam_title: "الامتحان الحواري مع صديق (مباشر + AI)",
      your_friend_id: "رقمك الفريد (ID)",
      friend_id_ph: "أدخل رقم ID صديقك...",
      invite_friend_btn: "دعوة واتصال",
      ai_grade_peer_btn: "تقييم الحوار الصوتي بالذكاء الاصطناعي (AI)",
      mic_on: "الميكروفون مفتوح",
      mic_off: "الميكروفون مكتوم",
      end_session_btn: "إنهاء الحوار",
      incoming_invite: "دعوة لامتحان حواري مباشر من صديق",
      accept_invite: "قبول والدخول",
      decline_invite: "رفض",
      add_turn_btn: "إرسال جملة للحوار",
      admin_unlock_free: "فتح مجاني",
      admin_gen_pw: "توليد كلمة سر جديدة",
      admin_lookup_id_ph: "بحث بالاسم أو رقم ID الفريد...",
      saved_friends_lbl: "الأصدقاء المحفوظون (انقر للاختيار)",
      call_connecting: "جاري ربط المكالمة الصوتية المباشرة...",
      call_connected: "المكالمة الصوتية متصلة مباشرة",
      call_enable_audio: "تفعيل سماع الصوت",
      listen_full_report: "استماع للتقرير الكامل صوتياً",
      listen_speaker_report: "سماع تقييم",
      stop_audio_btn: "إيقاف الصوت",
      report_issue_title: "تبليغ عن مشكلة عبر واتساب",
      report_issue_desc: "واجهت خطأً في درس أو الصوت أو الحساب؟ أرسل التفاصيل مباشرة لإدارة التطبيق عبر واتساب.",
      report_issue_section_ph: "اسم الدرس أو القسم (اختياري)",
      report_issue_ph: "اشرح المشكلة بإيجاز هنا...",
      report_issue_btn: "إرسال البلاغ عبر واتساب الآن"
    },
    ma: {
      app_name: "Deutshflix",
      app_sub: "التحضير الشامل لامتحانات اللغة الألمانية B1 و B2",
      choose_lang: "اختار اللغة ديالك",
      welcome: "مرحبا بيك",
      auth_sub: "دخل لحسابك ولا صاوب حساب فريد جديد",
      username_ph: "اسم المستخدم (حروف وأرقام إنجليزية)",
      pass_ph: "كلمة السر (6 حروف على الأقل)",
      login_btn: "تسجيل الدخول",
      signup_btn: "فتح حساب جديد",
      or_txt: "أو",
      guest_btn: "معاينة 4 دروس مجانية",
      forgot_pass: "نسيتي كلمة السر؟ تواصل معانا ف واتساب",
      lesen: "القراءة",
      horen: "الاستماع",
      schreiben: "الكتابة",
      sprechen: "المحادثة",
      pruefung: "الامتحانات",
      search_ph: "قلب على سمية الدرس...",
      upgrade_gold: "ترقية الحساب (Upgrade to Pro)",
      pro_badge: "PRO",
      trial_badge: "تجربة مجانية",
      free_badge: "مجاني",
      guest_badge: "زائر",
      check_btn: "Prüfen",
      reset_btn: "عاود من الأول",
      back_btn: "رجوع",
      prev_lesson: "الدرس السابق",
      next_lesson: "الدرس التالي",
      gap_num: "اختار الجواب للفراغ رقم",
      choose_word_gap: "اختار الكلمة للفراغ رقم",
      story_memo: "القصة باش تعقل",
      codes_tab: "الأكواد",
      sentences_tab: "الجمل",
      correct: "صحيح",
      wrong: "غلط",
      no_audio: "التسجيل الصوتي ما كاينش دابا",
      locked_title: "هاد الدرس مقفول",
      locked_desc: "دير الترقية باش تفتح كاع الدروس والامتحانات والحلول.",
      install_title: "تحميل تطبيق Deutshflix",
      install_desc: "ممنوع التصفح أو المشاركة فالمعاينة من المتصفح. خاصك تحمّل وتثبت التطبيق فالتيليفون أو البيسي عاد تقدر تفتحو وتشارك فيه.",
      install_android: "تحميل للأندرويد",
      install_ios: "تحميل للآيفون",
      install_windows: "تحميل للويندوز",
      install_btn: "تحميل وتثبيت التطبيق دابا",
      install_required_badge: "مسموح فالتطبيق المثبت فقط",
      install_terms_title: "شروط التحميل والاستخدام",
      install_terms_1: "ممنوع المعاينة أو المشاركة فالمتصفح؛ خاص التحميل والتثبيت أولا.",
      install_terms_2: "الحساب محمي ببصمة الجهاز كيخدم ف جهاز واحد فقط.",
      install_terms_3: "من بعد التثبيت على أندرويد أو آيفون أو ويندوز، افتح Deutshflix من الشاشة الرئيسية.",
      accept_terms_label: "موافق على الشروط وبغيت نحمّل التطبيق",
      accept_terms_err: "عافاك وافق على شروط التحميل أولا باش يخدم التحميل.",
      download_word: "تحميل",
      installing_now: "جاري التحميل والتثبيت المباشر...",
      install_success_msg: "تثبّت تطبيق Deutshflix بنجاح! افتحو دابا من الشاشة الرئيسية.",
      install_fallback_note: "افتح الرابط مباشرة في Chrome أو Edge باش تطلع نافذة التثبيت التلقائي.",
      ios_share_note: 'تفتحات قائمة الآيفون — اختار "Add to Home Screen" باش يبان التطبيق.',
      download_app_btn: "تحميل التطبيق",
      browser_preview_only_title: "وضع المعاينة فقط (4 دروس مجانية)",
      browser_preview_only_desc: "ما تقدرش تصاوب حساب ولا ترقي لبرو فالمتصفح. خاصك تحمّل وتثبت تطبيق Deutshflix ف جهازك عاد تقدر تسجل وترقي.",
      go_download_btn: "مشي نحمّل التطبيق",
      display_zoom_label: "تقريب وتكبير التطبيق والخط",
      zoom_reset: "عادي",
      preview_btn: "معاينة مجانية (4 دروس ف كل قسم)",
      account_login_btn: "تسجيل الدخول لحسابك",
      session_kicked: "تم تسجيل الدخول لحسابك من تيليفون أو جلسة أخرى. لحماية الحساب ببصمة الهاتف، تم إخراج هاد الجلسة أوتوماتيكياً.",
      session_notice_title: "تنبيه الجلسة والأمان",
      ok_btn: "واخا",
      days_left: "الأيام اللي بقات",
      settings: "الإعدادات والحساب",
      logout: "تسجيل الخروج",
      change_lang: "بدل اللغة",
      keywords_btn: "الكلمات المفتاحية",
      translate_btn: "الترجمة",
      ad_summary: "ملخص الإعلان",
      explanation: "الشرح والتوضيح",
      click_slot_hint: "كليكي هنا واختار الجواب المناسب",
      no_match_x: "ما كاين حتى إعلان مناسب (X)",
      headings_label: "العناوين",
      situations_label: "الحالات",
      words_label: "الكلمات",
      modified_ver: "معدل",
      item_modified_lbl: "معدل",
      versions_count: "نسخ",
      loading_lessons: "جاري تحميل كاع الدروس...",
      write_placeholder: "كتب الرسالة بالألمانية هنا...",
      draft_title: "مسودة الرسالة",
      words_word: "كلمة",
      analyze_btn: "صحح وحلل الرسالة",
      analyzing_txt: "جاري فحص النص والقواعد...",
      score_report: "تقرير التنقيط والتصحيح",
      your_text: "النص ديالك",
      copy_btn: "نسخ النص",
      copied_btn: "تنسخ النص",
      print_pdf: "حفظ PDF / طباعة",
      mistakes_title: "الأخطاء والملاحظات",
      model_solution: "الحل النموذجي (Musterlösung)",
      hide_solution: "خبي الحل النموذجي",
      show_solution: "شوف الحل النموذجي",
      prep_notes: "التحضير للمحادثة",
      prep_placeholder: "كتب الأفكار والجمل ديالك هنا...",
      check_prep: "فحص الجاهزية",
      checklist_title: "قائمة النقاط",
      admin_panel: "لوحة الأدمن",
      plan_15: "عرض 15 يوم",
      plan_30: "العرض الشهري (30 يوم)",
      pay_whatsapp: "تفعيل عبر واتساب",
      pay_huawei: "شراء عبر Huawei IAP",
      wa_upgrade_msg: "السلام عليكم، بغيت نفعل الاشتراك في Deutshflix. الحساب ديالي: ",
      wa_forgot_msg: "السلام عليكم، نسيت كلمة السر في Deutshflix. اسم المستخدم: ",
      bad_username: "اسم المستخدم خاص يكون فيه من 3 لـ 24 حرف ولا رقم بالإنجليزية.",
      new_random: "عشوائي جديد",
      level_label: "المستوى (B1 / B2)",
      codes_check_btn: "Prüfen",
      codes_next_part: "الجزء التالي",
      codes_retry: "إعادة المحاولة",
      codes_back_list: "العودة للقائمة",
      codes_solution_lbl: "الحل",
      codes_correct_ans: "إجابة صحيحة",
      codes_wrong_ans: "إجابة خاطئة",
      codes_story_lbl: "قصة سهلة للحفظ :",
      codes_result_lbl: "Ergebnis",
      codes_needs_practice: "Braucht mehr Übung",
      codes_good_job: "Gut gemacht",
      codes_perfect: "Perfekt",
      next_btn_short: "التالي",
      codes_tag: "أكواد",
      horen_r_lbl: "صحيح",
      horen_f_lbl: "غلط",
      horen_stmt_lbl: "الجملة",
      codes_check_item: "Prüfen",
      sentence_fixes_title: "تصحيح الجمل واقتراح صياغة أحسن",
      written_lbl: "الجملة ديالك",
      better_lbl: "الصياغة الصحيحة والأحسن",
      recommended_phrases_lbl: "عبارات زوينة للامتحان (Redemittel)",
      mods_available: "التعديلات المتاحة",
      mods_count_sub: "تعديلات لهذا الموضوع",
      mods_short: "تعديلات",
      close_btn: "إغلاق",
      sort_default: "ترتيب الافتراضي",
      sort_low: "الأقل نقطا",
      sort_high: "الأعلى نقطا",
      sort_custom: "ترتيبي الخاص",
      notifications_title: "التنبيهات",
      enable_reminders: "تفعيل التذكير اليومي فالتيليفون",
      reminders_enabled: "التذكير اليومي على الهاتف مفعل",
      daily_reminder_title: "التذكير اليومي فالتيليفون",
      daily_reminder_desc: "رسالة تذكير تلقائية مرة واحدة فاليوم كتذكرك بآخر درس كنتي فيه باش تواصل الدراسة.",
      daily_reminder_on: "خدام (مرة فاليوم)",
      daily_reminder_off: "طافي حالياً",
      test_reminder: "جرب إشعار الهاتف دابا",
      no_notifications: "ما كاين حتى إشعار ولا رسالة دابا",
      last_lesson_lbl: "آخر درس وصلتي ليه",
      continue_study_cta: "كمل التمرين دابا",
      check_short: "Prüfen",
      shuffle_btn: "تبديل الترتيب",
      layout_btn: "تبديل العرض",
      view_all_notifs: "كل التنبيهات",
      explain_audio_btn: "شرح الأخطاء والصحيح صوتياً",
      explain_audio_stop: "وقف الشرح الصوتي",
      explain_audio_loading: "كنوجد الشرح الصوتي...",
      explain_audio_sub: "سمع الشرح المرن ديال كل خطأ مع الكلمات المفتاحية ديال الجواب الصحيح",
      audio_restart_btn: "عاود من الأول",
      audio_saved_pos: "واقف عند",
      friend_exam_title: "الامتحان الحواري مع صديق (مباشر + AI)",
      your_friend_id: "رقم ID الخاص بك",
      friend_id_ph: "كتب ID ديال صديقك...",
      invite_friend_btn: "صيفط دعوة واتصل",
      ai_grade_peer_btn: "صحح الحوار بالـ AI الداخلي",
      mic_on: "الميكرو خدام",
      mic_off: "الميكرو مسدود",
      end_session_btn: "سالي الحوار",
      incoming_invite: "صديق كيستدعاك لامتحان المحادثة المباشر",
      accept_invite: "قبول وفتح الحوار",
      decline_invite: "رفض",
      add_turn_btn: "زيد جملة فالحوار",
      admin_unlock_free: "فتح مجاني",
      admin_gen_pw: "توليد كلمة سر جديدة",
      admin_lookup_id_ph: "قلب بالاسم أو رقم ID الفريد...",
      saved_friends_lbl: "الأصدقاء لي حفظتيهم (كليكي باش تواصل ديريكت)",
      call_connecting: "جاري ربط المكالمة الصوتية المباشرة...",
      call_connected: "المكالمة الصوتية خدامة ديريكت",
      call_enable_audio: "شغّل سماع الصوت",
      listen_full_report: "سمع التقرير الكامل بالأوديو",
      listen_speaker_report: "سمع تقييم",
      stop_audio_btn: "وقف الصوت",
      report_issue_title: "تبليغ عن مشكلة عبر واتساب",
      report_issue_desc: "لقيتي شي مشكل فشي درس ولا الصوت ولا الحساب؟ صيفط لينا رسالة ديريكت فـ واتساب.",
      report_issue_section_ph: "سمية الدرس أو القسم (اختياري)",
      report_issue_ph: "كتب المشكل لي وقع ليك هنا...",
      report_issue_btn: "صيفط التبليغ عبر واتساب"
    },
    en: {
      app_name: "Deutshflix",
      app_sub: "Complete German B1 & B2 Exam Preparation",
      choose_lang: "Choose Interface Language",
      welcome: "Welcome",
      auth_sub: "Sign in or create a unique username account",
      username_ph: "Username (English letters & numbers)",
      pass_ph: "Password (min 6 characters)",
      login_btn: "Sign In",
      signup_btn: "Create Account",
      or_txt: "or",
      guest_btn: "Preview 4 Free Lessons",
      forgot_pass: "Forgot password? Contact support on WhatsApp",
      lesen: "Reading",
      horen: "Listening",
      schreiben: "Writing",
      sprechen: "Speaking",
      pruefung: "Exams",
      search_ph: "Search lessons...",
      upgrade_gold: "Upgrade to Pro",
      pro_badge: "PRO",
      trial_badge: "Free Trial",
      free_badge: "Free",
      guest_badge: "Guest",
      check_btn: "Prüfen",
      reset_btn: "Reset",
      back_btn: "Back",
      prev_lesson: "Previous",
      next_lesson: "Next",
      gap_num: "Choose answer for gap",
      choose_word_gap: "Choose word for gap",
      story_memo: "Memory Story",
      codes_tab: "Codes",
      sentences_tab: "Audio Practice",
      correct: "Correct",
      wrong: "Wrong",
      no_audio: "Audio currently unavailable",
      locked_title: "Pro Content Locked",
      locked_desc: "Upgrade to Pro to unlock all lessons, full exams, and model answers.",
      install_title: "Download Deutshflix App",
      install_desc: "Browser preview and participation are disabled. You must download and install Deutshflix on your device first, then open it from your home screen.",
      install_android: "Download for Android",
      install_ios: "Download for iPhone",
      install_windows: "Download for Windows",
      install_btn: "Download & Install Now",
      install_required_badge: "Installed App Only",
      install_terms_title: "Download & Usage Terms",
      install_terms_1: "Browser preview or participation is not allowed; installation is required first.",
      install_terms_2: "Single-device hardware protection applies to every account.",
      install_terms_3: "Open the installed Deutshflix app from your Android, iPhone, or Windows screen to participate.",
      accept_terms_label: "I agree to the terms and will use the installed app",
      accept_terms_err: "Please accept the terms and conditions first.",
      download_word: "Download",
      installing_now: "Starting direct install...",
      install_success_msg: "Deutshflix installed successfully! Open it from your home screen.",
      install_fallback_note: "Open this page directly in Chrome or Edge to launch the native installer.",
      ios_share_note: 'Tap "Add to Home Screen" from the iPhone menu that just opened.',
      download_app_btn: "Download App",
      browser_preview_only_title: "Browser Preview Only (4 Free Lessons)",
      browser_preview_only_desc: "Account registration and Pro upgrades are disabled in the browser. Download and install Deutshflix on your device to create an account or upgrade.",
      go_download_btn: "Go to App Download",
      display_zoom_label: "App & Text Size",
      zoom_reset: "Default",
      preview_btn: "Free Preview (4 Lessons per Section)",
      account_login_btn: "Sign In to Your Account",
      session_kicked: "Another device or session signed into this account. This session was automatically closed for single-device security.",
      session_notice_title: "Session Security Alert",
      ok_btn: "OK",
      days_left: "Days remaining",
      settings: "Settings & Account",
      logout: "Sign Out",
      change_lang: "Change Language",
      keywords_btn: "Keywords",
      translate_btn: "Translation",
      ad_summary: "Ad Summary",
      explanation: "Explanation",
      click_slot_hint: "Tap here, then choose a heading",
      no_match_x: "No matching ad (X)",
      headings_label: "Headings",
      situations_label: "Situations",
      words_label: "Word Bank",
      modified_ver: "Modified",
      item_modified_lbl: "Modified",
      versions_count: "versions",
      loading_lessons: "Loading full lessons...",
      write_placeholder: "Write your German letter here...",
      draft_title: "Your Draft",
      words_word: "words",
      analyze_btn: "Evaluate & Correct",
      analyzing_txt: "Analyzing grammar, structure & task points...",
      score_report: "Evaluation Report",
      your_text: "Your Submitted Text",
      copy_btn: "Copy Text",
      copied_btn: "Copied",
      print_pdf: "Print / PDF",
      mistakes_title: "Detected Issues & Suggestions",
      model_solution: "Model Solution",
      hide_solution: "Hide Solution",
      show_solution: "Show Model Solution",
      prep_notes: "Speaking Preparation Notes",
      prep_placeholder: "Draft your presentation outline or dialogue ideas...",
      check_prep: "Check Readiness",
      checklist_title: "Checklist",
      admin_panel: "Admin Panel",
      plan_15: "15-Day Plan",
      plan_30: "Monthly Plan (30 Days)",
      pay_whatsapp: "Activate via WhatsApp",
      pay_huawei: "Buy via Huawei IAP",
      wa_upgrade_msg: "Hello, I want to activate Deutshflix Pro. Username: ",
      wa_forgot_msg: "Hello, I forgot my password for Deutshflix. Username: ",
      bad_username: "Username must contain 3 to 24 English letters or numbers.",
      new_random: "New Random",
      level_label: "Level (B1 / B2)",
      codes_check_btn: "Prüfen",
      codes_next_part: "Next Part",
      codes_retry: "Try Again",
      codes_back_list: "Back to List",
      codes_solution_lbl: "Solution",
      codes_correct_ans: "Correct Answer",
      codes_wrong_ans: "Wrong Answer",
      codes_story_lbl: "Easy Memory Story:",
      codes_result_lbl: "Result",
      codes_needs_practice: "Needs more practice",
      codes_good_job: "Well done",
      codes_perfect: "Perfect",
      next_btn_short: "Next",
      codes_tag: "Codes",
      horen_r_lbl: "True",
      horen_f_lbl: "False",
      horen_stmt_lbl: "Statement",
      codes_check_item: "Prüfen",
      sentence_fixes_title: "Sentence Corrections & Better Formulations",
      written_lbl: "Your Sentence",
      better_lbl: "Corrected / Better Version",
      recommended_phrases_lbl: "Recommended Exam Phrases (Redemittel)",
      mods_available: "Available Versions",
      mods_count_sub: "versions for this topic",
      mods_short: "versions",
      close_btn: "Close",
      sort_default: "Default Order",
      sort_low: "Lowest Score",
      sort_high: "Highest Score",
      sort_custom: "My Custom Order",
      notifications_title: "Notifications",
      enable_reminders: "Enable Daily System Reminders",
      reminders_enabled: "Daily System Reminders Active",
      daily_reminder_title: "Daily Phone Study Reminder",
      daily_reminder_desc: "Receive one automatic device notification per day reminding you to continue your last lesson.",
      daily_reminder_on: "Active (Once Daily)",
      daily_reminder_off: "Paused",
      test_reminder: "Test Phone Notification Now",
      no_notifications: "No announcements or messages right now",
      last_lesson_lbl: "Last Lesson",
      continue_study_cta: "Continue Studying",
      check_short: "Prüfen",
      shuffle_btn: "Shuffle",
      layout_btn: "Toggle Layout",
      view_all_notifs: "All Notifications",
      explain_audio_btn: "Voice Explanation of Mistakes & Answers",
      explain_audio_stop: "Stop Voice Explanation",
      explain_audio_loading: "Preparing voice explanation...",
      explain_audio_sub: "Hear why each answer is right or wrong with key exam evidence",
      audio_restart_btn: "Restart",
      audio_saved_pos: "Saved at",
      friend_exam_title: "Partner Voice Exam (Live + AI)",
      your_friend_id: "Your Unique ID",
      friend_id_ph: "Enter friend numeric ID...",
      invite_friend_btn: "Invite & Call",
      ai_grade_peer_btn: "Grade Dialogue with Internal AI",
      mic_on: "Mic On",
      mic_off: "Mic Muted",
      end_session_btn: "End Session",
      incoming_invite: "Live Speaking Exam Invite from Friend",
      accept_invite: "Accept & Join",
      decline_invite: "Decline",
      add_turn_btn: "Add Spoken Turn",
      admin_unlock_free: "Free Unlock",
      admin_gen_pw: "Generate New Password",
      admin_lookup_id_ph: "Search by username or numeric ID...",
      saved_friends_lbl: "Saved Friends (tap to select)",
      call_connecting: "Connecting live voice call...",
      call_connected: "Live voice call connected",
      call_enable_audio: "Enable Audio Output",
      listen_full_report: "Listen to Full Audio Report",
      listen_speaker_report: "Audio Feedback:",
      stop_audio_btn: "Stop Audio",
      report_issue_title: "Report a Problem via WhatsApp",
      report_issue_desc: "Found an issue with a lesson, audio, or your account? Send details straight to support on WhatsApp.",
      report_issue_section_ph: "Lesson or section (optional)",
      report_issue_ph: "Describe the problem briefly here...",
      report_issue_btn: "Send Report via WhatsApp"
    },
    fr: {
      app_name: "Deutshflix",
      app_sub: "Préparation complète B1 & B2 en Allemand",
      choose_lang: "Choisir la langue",
      welcome: "Bienvenue",
      auth_sub: "Connectez-vous ou créez un compte unique",
      username_ph: "Nom d utilisateur",
      pass_ph: "Mot de passe (min. 6 caractères)",
      login_btn: "Se connecter",
      signup_btn: "Créer un compte",
      or_txt: "ou",
      guest_btn: "Aperçu gratuit (4 leçons)",
      forgot_pass: "Mot de passe oublié ? Support WhatsApp",
      lesen: "Lecture",
      horen: "Écoute",
      schreiben: "Écriture",
      sprechen: "Expression",
      pruefung: "Examens",
      search_ph: "Rechercher une leçon...",
      upgrade_gold: "Passer à Pro",
      pro_badge: "PRO",
      trial_badge: "Essai gratuit",
      free_badge: "Gratuit",
      guest_badge: "Invité",
      check_btn: "Prüfen",
      reset_btn: "Recommencer",
      back_btn: "Retour",
      prev_lesson: "Précédent",
      next_lesson: "Suivant",
      gap_num: "Choisir pour le trou",
      choose_word_gap: "Choisir le mot",
      story_memo: "Histoire mémo",
      codes_tab: "Codes",
      sentences_tab: "Audio",
      correct: "Correct",
      wrong: "Faux",
      no_audio: "Audio indisponible",
      locked_title: "Contenu Pro verrouillé",
      locked_desc: "Passez à Pro pour débloquer toutes les leçons et examens.",
      install_title: "Télécharger Deutshflix",
      install_desc: "L'aperçu dans le navigateur est désactivé. Téléchargez et installez Deutshflix sur votre appareil pour participer.",
      install_android: "Télécharger Android",
      install_ios: "Télécharger iPhone",
      install_windows: "Télécharger Windows",
      install_btn: "Télécharger et installer",
      install_required_badge: "Application installée uniquement",
      install_terms_title: "Conditions de téléchargement",
      install_terms_1: "L'utilisation dans le navigateur n'est pas autorisée ; l'installation est obligatoire.",
      install_terms_2: "Protection à appareil unique activée pour chaque compte.",
      install_terms_3: "Ouvrez Deutshflix depuis votre écran d'accueil après installation.",
      accept_terms_label: "J'accepte les conditions d'utilisation",
      accept_terms_err: "Veuillez d'abord accepter les conditions.",
      download_word: "Télécharger",
      installing_now: "Installation directe en cours...",
      install_success_msg: "Deutshflix est installé ! Ouvrez-le depuis votre écran d'accueil.",
      install_fallback_note: "Ouvrez cette page dans Chrome ou Edge pour lancer l’installation directe.",
      ios_share_note: 'Choisissez "Sur l’écran d’accueil" dans le menu iPhone ouvert.',
      download_app_btn: "Télécharger",
      browser_preview_only_title: "Mode Aperçu Uniquement (4 leçons)",
      browser_preview_only_desc: "La création de compte et le passage à Pro sont désactivés dans le navigateur. Téléchargez et installez l'application Deutshflix d'abord.",
      go_download_btn: "Télécharger l'application",
      display_zoom_label: "Taille et zoom de texte",
      zoom_reset: "Défaut",
      preview_btn: "Aperçu gratuit (4 leçons)",
      account_login_btn: "Connexion au compte",
      session_kicked: "Une connexion a été détectée sur un autre appareil. Cette session a été fermée automatiquement.",
      session_notice_title: "Alerte de session",
      ok_btn: "OK",
      days_left: "Jours restants",
      settings: "Paramètres & Compte",
      logout: "Déconnexion",
      change_lang: "Changer de langue",
      keywords_btn: "Mots-clés",
      translate_btn: "Traduction",
      ad_summary: "Résumé",
      explanation: "Explication",
      click_slot_hint: "Cliquez ici puis choisissez un titre",
      no_match_x: "Aucune annonce (X)",
      headings_label: "Titres",
      situations_label: "Situations",
      words_label: "Mots",
      modified_ver: "Modifié",
      item_modified_lbl: "Modifié",
      versions_count: "versions",
      loading_lessons: "Chargement des leçons...",
      write_placeholder: "Rédigez votre lettre en allemand...",
      draft_title: "Votre brouillon",
      words_word: "mots",
      analyze_btn: "Corriger et évaluer",
      analyzing_txt: "Analyse de la grammaire et des points...",
      score_report: "Rapport d évaluation",
      your_text: "Votre texte",
      copy_btn: "Copier",
      copied_btn: "Copié",
      print_pdf: "Imprimer / PDF",
      mistakes_title: "Remarques et corrections",
      model_solution: "Solution modèle",
      hide_solution: "Masquer la solution",
      show_solution: "Voir la solution",
      prep_notes: "Notes de préparation",
      prep_placeholder: "Préparez vos idées en allemand...",
      check_prep: "Vérifier la préparation",
      checklist_title: "Checklist",
      admin_panel: "Panneau Admin",
      plan_15: "Offre 15 jours",
      plan_30: "Offre mensuelle (30 jours)",
      pay_whatsapp: "Activer via WhatsApp",
      pay_huawei: "Acheter via Huawei IAP",
      wa_upgrade_msg: "Bonjour, je souhaite activer Deutshflix Pro. Utilisateur: ",
      wa_forgot_msg: "Bonjour, j ai oublié mon mot de passe. Utilisateur: ",
      bad_username: "Le nom d'utilisateur doit contenir entre 3 et 24 caractères ou chiffres.",
      new_random: "Nouveau aléatoire",
      level_label: "Niveau (B1 / B2)",
      codes_check_btn: "Prüfen",
      codes_next_part: "Partie suivante",
      codes_retry: "Réessayer",
      codes_back_list: "Retour à la liste",
      codes_solution_lbl: "Solution",
      codes_correct_ans: "Bonne réponse",
      codes_wrong_ans: "Mauvaise réponse",
      codes_story_lbl: "Histoire mémo :",
      codes_result_lbl: "Résultat",
      codes_needs_practice: "À retravailler",
      codes_good_job: "Bien joué",
      codes_perfect: "Parfait",
      next_btn_short: "Suivant",
      codes_tag: "Codes",
      horen_r_lbl: "Vrai",
      horen_f_lbl: "Faux",
      horen_stmt_lbl: "Affirmation",
      codes_check_item: "Prüfen",
      sentence_fixes_title: "Corrections de phrases et améliorations",
      written_lbl: "Votre phrase",
      better_lbl: "Version corrigée / améliorée",
      recommended_phrases_lbl: "Expressions recommandées (Redemittel)",
      mods_available: "Versions disponibles",
      mods_count_sub: "versions pour ce sujet",
      mods_short: "versions",
      close_btn: "Fermer",
      sort_default: "Ordre par défaut",
      sort_low: "Note la plus basse",
      sort_high: "Note la plus haute",
      sort_custom: "Mon ordre",
      notifications_title: "Notifications",
      enable_reminders: "Activer les rappels quotidiens",
      reminders_enabled: "Rappels quotidiens activés",
      daily_reminder_title: "Rappel quotidien sur le téléphone",
      daily_reminder_desc: "Recevez une notification système par jour pour reprendre votre dernière leçon.",
      daily_reminder_on: "Actif (1 fois/jour)",
      daily_reminder_off: "Désactivé",
      test_reminder: "Tester la notification système",
      no_notifications: "Aucune annonce pour le moment",
      last_lesson_lbl: "Dernière leçon",
      continue_study_cta: "Continuer",
      check_short: "Prüfen",
      shuffle_btn: "Mélanger",
      layout_btn: "Changer la vue",
      view_all_notifs: "Toutes les notifications",
      explain_audio_btn: "Explication vocale des erreurs et réponses",
      explain_audio_stop: "Arrêter l'explication vocale",
      explain_audio_loading: "Préparation audio...",
      explain_audio_sub: "Écoutez chaque correction avec les mots-clés exacts",
      audio_restart_btn: "Depuis le début",
      audio_saved_pos: "Enregistré à",
      friend_exam_title: "Examen oral entre amis (Direct + IA)",
      your_friend_id: "Votre ID unique",
      friend_id_ph: "Entrez l'ID numérique de votre ami...",
      invite_friend_btn: "Inviter et appeler",
      ai_grade_peer_btn: "Évaluer le dialogue avec l'IA",
      mic_on: "Micro actif",
      mic_off: "Micro coupé",
      end_session_btn: "Terminer",
      incoming_invite: "Invitation à l'examen oral d'un ami",
      accept_invite: "Accepter",
      decline_invite: "Refuser",
      add_turn_btn: "Ajouter une réplique",
      admin_unlock_free: "Ouvrir gratuit",
      admin_gen_pw: "Générer nouveau mot de passe",
      admin_lookup_id_ph: "Chercher par nom ou ID...",
      saved_friends_lbl: "Amis enregistrés (clic rapide)",
      call_connecting: "Connexion audio en cours...",
      call_connected: "Appel vocal connecté en direct",
      call_enable_audio: "Activer le son",
      listen_full_report: "Écouter le rapport complet",
      listen_speaker_report: "Écouter avis de",
      stop_audio_btn: "Arrêter audio",
      report_issue_title: "Signaler un problème sur WhatsApp",
      report_issue_desc: "Un souci avec une leçon, l’audio ou votre compte ? Envoyez un signalement direct sur WhatsApp.",
      report_issue_section_ph: "Leçon ou section (optionnel)",
      report_issue_ph: "Décrivez le problème ici...",
      report_issue_btn: "Envoyer le signalement WhatsApp"
    },
    de: {
      app_name: "Deutshflix",
      app_sub: "Prüfungsvorbereitung Deutsch B1 & B2",
      choose_lang: "Sprache wählen",
      welcome: "Willkommen",
      auth_sub: "Anmelden oder Konto erstellen",
      username_ph: "Benutzername",
      pass_ph: "Passwort (min. 6 Zeichen)",
      login_btn: "Anmelden",
      signup_btn: "Konto erstellen",
      or_txt: "oder",
      guest_btn: "4 kostenlose Lektionen testen",
      forgot_pass: "Passwort vergessen? Support per WhatsApp",
      lesen: "Lesen",
      horen: "Hören",
      schreiben: "Schreiben",
      sprechen: "Sprechen",
      pruefung: "Prüfungen",
      search_ph: "Thema suchen...",
      upgrade_gold: "Upgrade auf Pro",
      pro_badge: "PRO",
      trial_badge: "Testphase",
      free_badge: "Kostenlos",
      guest_badge: "Gast",
      check_btn: "Prüfen",
      reset_btn: "Zurücksetzen",
      back_btn: "Zurück",
      prev_lesson: "Vorherige",
      next_lesson: "Nächste",
      gap_num: "Lücke Nummer",
      choose_word_gap: "Wort für Lücke wählen",
      story_memo: "Merkhilfe",
      codes_tab: "Codes",
      sentences_tab: "Hörtexte",
      correct: "Richtig",
      wrong: "Falsch",
      no_audio: "Audio derzeit nicht verfügbar",
      locked_title: "Pro-Inhalt gesperrt",
      locked_desc: "Upgrade auf Pro für alle Lektionen und Prüfungen.",
      install_title: "Deutshflix App herunterladen",
      install_desc: "Die Nutzung im Browser ist nicht möglich. Bitte laden Sie Deutshflix zuerst auf Ihr Gerät herunter.",
      install_android: "Für Android laden",
      install_ios: "Für iPhone laden",
      install_windows: "Für Windows laden",
      install_btn: "App jetzt herunterladen",
      install_required_badge: "Nur als App",
      install_terms_title: "Nutzungs- & Downloadbedingungen",
      install_terms_1: "Vorschau und Teilnahme im Browser sind gesperrt; zuerst App installieren.",
      install_terms_2: "Einzelgerät-Schutz gilt für jedes Konto.",
      install_terms_3: "Öffnen Sie Deutshflix nach der Installation vom Startbildschirm.",
      accept_terms_label: "Ich akzeptiere die Nutzungsbedingungen",
      accept_terms_err: "Bitte akzeptieren Sie zuerst die Bedingungen.",
      download_word: "Download",
      installing_now: "Direkte Installation läuft...",
      install_success_msg: "Deutshflix wurde installiert! Öffnen Sie die App vom Startbildschirm.",
      install_fallback_note: "Öffnen Sie diese Seite direkt in Chrome oder Edge für die Installation.",
      ios_share_note: 'Wählen Sie "Zum Home-Bildschirm" im geöffneten iPhone-Menü.',
      download_app_btn: "App laden",
      browser_preview_only_title: "Nur Browser-Vorschau (4 Lektionen)",
      browser_preview_only_desc: "Registrierung und Pro-Upgrade sind im Browser deaktiviert. Laden Sie zuerst die Deutshflix-App herunter.",
      go_download_btn: "Zum App-Download",
      display_zoom_label: "App- & Schriftgröße",
      zoom_reset: "Standard",
      preview_btn: "Kostenlose Vorschau (4 Lektionen)",
      account_login_btn: "Mit Konto anmelden",
      session_kicked: "Anmeldung auf einem anderen Gerät erkannt. Diese Sitzung wurde aus Sicherheitsgründen beendet.",
      session_notice_title: "Sitzungshinweis",
      ok_btn: "Verstanden",
      days_left: "Verbleibende Tage",
      settings: "Einstellungen & Konto",
      logout: "Abmelden",
      change_lang: "Sprache ändern",
      keywords_btn: "Schlüsselwörter",
      translate_btn: "Übersetzung",
      ad_summary: "Zusammenfassung",
      explanation: "Erklärung",
      click_slot_hint: "Hier klicken und Überschrift wählen",
      no_match_x: "Keine passende Anzeige (X)",
      headings_label: "Überschriften",
      situations_label: "Situationen",
      words_label: "Wörter",
      modified_ver: "Geändert",
      item_modified_lbl: "Geändert",
      versions_count: "Versionen",
      loading_lessons: "Lektionen werden geladen...",
      write_placeholder: "Schreiben Sie Ihren Brief hier...",
      draft_title: "Ihr Entwurf",
      words_word: "Wörter",
      analyze_btn: "Brief prüfen & bewerten",
      analyzing_txt: "Grammatik und Aufgabenpunkte werden geprüft...",
      score_report: "Bewertungsbericht",
      your_text: "Ihr geschriebener Text",
      copy_btn: "Kopieren",
      copied_btn: "Kopiert",
      print_pdf: "Drucken / PDF",
      mistakes_title: "Hinweise & Korrekturen",
      model_solution: "Musterlösung",
      hide_solution: "Lösung ausblenden",
      show_solution: "Musterlösung zeigen",
      prep_notes: "Vorbereitungsnotizen",
      prep_placeholder: "Notieren Sie Stichpunkte für Ihre Präsentation...",
      check_prep: "Vorbereitung prüfen",
      checklist_title: "Checkliste",
      admin_panel: "Admin-Bereich",
      plan_15: "15-Tage-Paket",
      plan_30: "Monatspaket (30 Tage)",
      pay_whatsapp: "Per WhatsApp aktivieren",
      pay_huawei: "Über Huawei IAP kaufen",
      wa_upgrade_msg: "Hallo, ich möchte Deutshflix Pro aktivieren. Benutzername: ",
      wa_forgot_msg: "Hallo, ich habe mein Passwort vergessen. Benutzername: ",
      bad_username: "Der Benutzername muss 3 bis 24 englische Buchstaben oder Zahlen enthalten.",
      new_random: "Neu mischen",
      level_label: "Stufe (B1 / B2)",
      codes_check_btn: "Prüfen",
      codes_next_part: "Nächster Teil",
      codes_retry: "Erneut versuchen",
      codes_back_list: "Zurück zur Liste",
      codes_solution_lbl: "Lösung",
      codes_correct_ans: "Richtige Antwort",
      codes_wrong_ans: "Falsche Antwort",
      codes_story_lbl: "Merkgeschichte:",
      codes_result_lbl: "Ergebnis",
      codes_needs_practice: "Braucht mehr Übung",
      codes_good_job: "Gut gemacht",
      codes_perfect: "Perfekt",
      next_btn_short: "Weiter",
      codes_tag: "Codes",
      horen_r_lbl: "Richtig",
      horen_f_lbl: "Falsch",
      horen_stmt_lbl: "Aussage",
      codes_check_item: "Prüfen",
      sentence_fixes_title: "Satzkorrekturen & bessere Formulierungen",
      written_lbl: "Ihr Satz",
      better_lbl: "Korrigierte / bessere Version",
      recommended_phrases_lbl: "Empfohlene Redemittel",
      mods_available: "Verfügbare Versionen",
      mods_count_sub: "Versionen zu diesem Thema",
      mods_short: "Versionen",
      close_btn: "Schließen",
      sort_default: "Standard-Reihenfolge",
      sort_low: "Niedrigste Punktzahl",
      sort_high: "Höchste Punktzahl",
      sort_custom: "Eigene Reihenfolge",
      notifications_title: "Mitteilungen",
      enable_reminders: "Tägliche Lern-Erinnerungen aktivieren",
      reminders_enabled: "Tägliche Erinnerungen aktiv",
      daily_reminder_title: "Tägliche Handy-Erinnerung",
      daily_reminder_desc: "Erhalten Sie einmal täglich eine System-Erinnerung für Ihre letzte Lektion.",
      daily_reminder_on: "Aktiv (1x täglich)",
      daily_reminder_off: "Pausiert",
      test_reminder: "System-Benachrichtigung testen",
      no_notifications: "Keine neuen Mitteilungen",
      last_lesson_lbl: "Letzte Lektion",
      continue_study_cta: "Weiter lernen",
      check_short: "Prüfen",
      shuffle_btn: "Mischen",
      layout_btn: "Ansicht wechseln",
      view_all_notifs: "Alle Mitteilungen",
      explain_audio_btn: "Audio-Erklärung der Fehler & Lösungen",
      explain_audio_stop: "Audio-Erklärung stoppen",
      explain_audio_loading: "Audio-Erklärung wird erstellt...",
      explain_audio_sub: "Hören Sie zu jedem Fehler die Begründung und die Schlüsselwörter",
      audio_restart_btn: "Von vorn",
      audio_saved_pos: "Gespeichert bei",
      friend_exam_title: "Partner-Sprechprüfung (Live + KI)",
      your_friend_id: "Ihre eindeutige ID",
      friend_id_ph: "Freundes-ID eingeben...",
      invite_friend_btn: "Einladen & anrufen",
      ai_grade_peer_btn: "Dialog mit interner KI bewerten",
      mic_on: "Mikrofon an",
      mic_off: "Mikrofon aus",
      end_session_btn: "Prüfung beenden",
      incoming_invite: "Einladung zur Live-Sprechprüfung",
      accept_invite: "Annehmen",
      decline_invite: "Ablehnen",
      add_turn_btn: "Gesprächsbeitrag senden",
      admin_unlock_free: "Kostenlos freischalten",
      admin_gen_pw: "Neues Passwort erzeugen",
      admin_lookup_id_ph: "Nach Name oder ID suchen...",
      saved_friends_lbl: "Gespeicherte Freunde (Schnellwahl)",
      call_connecting: "Sprachanruf wird verbunden...",
      call_connected: "Live-Sprachanruf verbunden",
      call_enable_audio: "Ton aktivieren",
      listen_full_report: "Gesamtbewertung anhören",
      listen_speaker_report: "Audio-Feedback für",
      stop_audio_btn: "Audio stoppen",
      report_issue_title: "Problem per WhatsApp melden",
      report_issue_desc: "Fehler bei einer Lektion, Audio oder Konto gefunden? Direkt per WhatsApp melden.",
      report_issue_section_ph: "Lektion oder Bereich (optional)",
      report_issue_ph: "Problem hier kurz beschreiben...",
      report_issue_btn: "Problem per WhatsApp senden"
    },
    fa: {
      lesen: "خواندن",
      horen: "شنیدن",
      schreiben: "نوشتن",
      sprechen: "صحبت کردن",
      pruefung: "آزمون‌ها",
      preview_btn: "پیش‌نمایش رایگان (۴ درس)",
      session_kicked: "حساب شما در دستگاه دیگری باز شد و این نشست برای امنیت بسته شد.",
      keywords_btn: "کلیدواژه‌ها",
      prev_lesson: "قبلی",
      next_lesson: "بعدی",
      analyze_btn: "بررسی و نمره‌دهی",
      codes_check_btn: "Prüfen",
      check_btn: "Prüfen",
      check_short: "Prüfen",
      codes_next_part: "بخش بعدی",
      codes_retry: "تلاش مجدد",
      codes_back_list: "بازگشت به فهرست",
      codes_solution_lbl: "پاسخ",
      codes_correct_ans: "پاسخ درست",
      codes_wrong_ans: "پاسخ اشتباه",
      codes_story_lbl: "داستان کمکی :",
      codes_result_lbl: "نتیجه",
      codes_needs_practice: "نیاز به تمرین بیشتر",
      codes_good_job: "عالی بود",
      codes_perfect: "فوق‌العاده",
      next_btn_short: "بعدی",
      codes_tag: "کدها",
      horen_r_lbl: "درست",
      horen_f_lbl: "نادرست",
      horen_stmt_lbl: "جمله",
      codes_check_item: "Prüfen",
      sentence_fixes_title: "اصلاح جملات و پیشنهادهای بهتر",
      written_lbl: "جمله شما",
      better_lbl: "نسخه صحیح / بهتر",
      recommended_phrases_lbl: "عبارات پیشنهادی امتحان (Redemittel)",
      modified_ver: "ویرایش‌شده",
      item_modified_lbl: "تغییریافته",
      mods_available: "نسخه‌های موجود",
      mods_count_sub: "نسخه برای این موضوع",
      mods_short: "نسخه‌ها",
      close_btn: "بستن",
      install_title: "دانلود اپلیکیشن Deutshflix",
      install_android: "دانلود برای اندروید",
      install_ios: "دانلود برای آیفون",
      install_windows: "دانلود برای ویندوز",
      download_word: "دانلود",
      installing_now: "در حال نصب مستقیم...",
      install_success_msg: "برنامه Deutshflix نصب شد!",
      install_fallback_note: "در حال دانلود میانبر مستقیم برنامه...",
      ios_share_note: "گزینه «Add to Home Screen» را انتخاب کنید.",
      download_app_btn: "دانلود اپلیکیشن"
    },
    hi: {
      lesen: "पढ़ना",
      horen: "सुनना",
      schreiben: "लिखना",
      sprechen: "बोलना",
      pruefung: "परीक्षाएं",
      preview_btn: "मुफ्त पूर्वावलोकन (4 पाठ)",
      session_kicked: "दूसरे डिवाइस से लॉगिन हुआ, सुरक्षा के लिए यह सत्र बंद हो गया है।",
      keywords_btn: "मुख्य शब्द",
      prev_lesson: "पिछला",
      next_lesson: "अगला",
      analyze_btn: "जांचें और अंक पाएं",
      codes_check_btn: "Prüfen",
      check_btn: "Prüfen",
      check_short: "Prüfen",
      codes_next_part: "अगला भाग",
      codes_retry: "पुनः प्रयास करें",
      codes_back_list: "सूची पर लौटें",
      codes_solution_lbl: "उत्तर",
      codes_correct_ans: "सही उत्तर",
      codes_wrong_ans: "गलत उत्तर",
      codes_story_lbl: "याद रखने की कहानी:",
      codes_result_lbl: "परिणाम",
      codes_needs_practice: "अधिक अभ्यास की आवश्यकता",
      codes_good_job: "बहुत बढ़िया",
      codes_perfect: "उत्कृष्ट",
      next_btn_short: "अगला",
      codes_tag: "कोड्स",
      horen_r_lbl: "सही",
      horen_f_lbl: "गलत",
      horen_stmt_lbl: "कथन",
      codes_check_item: "Prüfen",
      sentence_fixes_title: "वाक्य सुधार और बेहतर सुझाव",
      written_lbl: "आपका वाक्य",
      better_lbl: "सही / बेहतर वाक्य",
      recommended_phrases_lbl: "अनुशंसित वाक्यांश (Redemittel)",
      modified_ver: "संशोधित",
      item_modified_lbl: "बदला हुआ",
      mods_available: "उपलब्ध संस्करण",
      mods_count_sub: "इस विषय के संस्करण",
      mods_short: "संस्करण",
      close_btn: "बंद करें",
      install_title: "Deutshflix ऐप डाउनलोड करें",
      install_android: "Android के लिए डाउनलोड",
      install_ios: "iPhone के लिए डाउनलोड",
      install_windows: "Windows के लिए डाउनलोड",
      download_word: "डाउनलोड",
      installing_now: "सीधा इंस्टॉल शुरू हो रहा है...",
      install_success_msg: "Deutshflix ऐप सफलतापूर्वक इंस्टॉल हो गया!",
      install_fallback_note: "सीधा ऐप लॉन्चर डाउनलोड किया जा रहा है...",
      ios_share_note: 'खोली गई शीट में "Add to Home Screen" चुनें।',
      download_app_btn: "ऐप डाउनलोड करें"
    },
    id: {
      lesen: "Membaca",
      horen: "Mendengar",
      schreiben: "Menulis",
      sprechen: "Berbicara",
      pruefung: "Ujian",
      preview_btn: "Pratinjau Gratis (4 Pelajaran)",
      session_kicked: "Akun masuk dari perangkat lain. Sesi ini otomatis keluar.",
      keywords_btn: "Kata Kunci",
      prev_lesson: "Sebelumnya",
      next_lesson: "Berikutnya",
      analyze_btn: "Periksa & Nilai",
      codes_check_btn: "Prüfen",
      check_btn: "Prüfen",
      check_short: "Prüfen",
      codes_next_part: "Bagian Berikutnya",
      codes_retry: "Coba Lagi",
      codes_back_list: "Kembali ke Daftar",
      codes_solution_lbl: "Solusi",
      codes_correct_ans: "Jawaban Benar",
      codes_wrong_ans: "Jawaban Salah",
      codes_story_lbl: "Cerita Pengingat:",
      codes_result_lbl: "Hasil",
      codes_needs_practice: "Perlu lebih banyak latihan",
      codes_good_job: "Bagus sekali",
      codes_perfect: "Sempurna",
      next_btn_short: "Berikutnya",
      codes_tag: "Kode",
      horen_r_lbl: "Benar",
      horen_f_lbl: "Salah",
      horen_stmt_lbl: "Pernyataan",
      codes_check_item: "Prüfen",
      sentence_fixes_title: "Koreksi Kalimat & Saran Lebih Baik",
      written_lbl: "Kalimat Anda",
      better_lbl: "Versi Benar / Lebih Baik",
      recommended_phrases_lbl: "Frasa Disarankan (Redemittel)",
      modified_ver: "Dimodifikasi",
      item_modified_lbl: "Diubah",
      mods_available: "Versi Tersedia",
      mods_count_sub: "versi untuk topik ini",
      mods_short: "versi",
      close_btn: "Tutup",
      install_title: "Unduh Aplikasi Deutshflix",
      install_android: "Unduh untuk Android",
      install_ios: "Unduh untuk iPhone",
      install_windows: "Unduh untuk Windows",
      download_word: "Unduh",
      installing_now: "Memulai pemasangan langsung...",
      install_success_msg: "Deutshflix berhasil dipasang!",
      install_fallback_note: "Mengunduh peluncur aplikasi langsung...",
      ios_share_note: 'Pilih "Add to Home Screen" pada menu yang terbuka.',
      download_app_btn: "Unduh Aplikasi"
    },
    tl: {
      lesen: "Pagbabasa",
      horen: "Pakikinig",
      schreiben: "Pagsusulat",
      sprechen: "Pagsasalita",
      pruefung: "Mga Pagsusulit",
      preview_btn: "Libreng Preview (4 Aralin)",
      session_kicked: "May nag-login sa ibang device. Awtomatikong isinara ang session na ito.",
      keywords_btn: "Mga Keyword",
      prev_lesson: "Nakaraan",
      next_lesson: "Susunod",
      analyze_btn: "Suriin at Bigyan ng Marka",
      codes_check_btn: "Prüfen",
      check_btn: "Prüfen",
      check_short: "Prüfen",
      codes_next_part: "Susunod na Bahagi",
      codes_retry: "Subukan Muli",
      codes_back_list: "Bumalik sa Listahan",
      codes_solution_lbl: "Solusyon",
      codes_correct_ans: "Tamang Sagot",
      codes_wrong_ans: "Maling Sagot",
      codes_story_lbl: "Gabay na Kwento:",
      codes_result_lbl: "Resulta",
      codes_needs_practice: "Kailangan pa ng pagsasanay",
      codes_good_job: "Magaling",
      codes_perfect: "Perpekto",
      next_btn_short: "Susunod",
      codes_tag: "Mga Code",
      horen_r_lbl: "Tama",
      horen_f_lbl: "Mali",
      horen_stmt_lbl: "Pahayag",
      codes_check_item: "Prüfen",
      sentence_fixes_title: "Mga Pagwawasto ng Pangungusap",
      written_lbl: "Pangungusap Mo",
      better_lbl: "Mas Maayos na Bersyon",
      recommended_phrases_lbl: "Inirerekomendang Parirala (Redemittel)",
      modified_ver: "Binago",
      item_modified_lbl: "Nabago",
      mods_available: "Mga Magagamit na Bersyon",
      mods_count_sub: "mga bersyon para sa paksang ito",
      mods_short: "bersyon",
      close_btn: "Isara",
      install_title: "I-download ang Deutshflix App",
      install_android: "I-download para sa Android",
      install_ios: "I-download para sa iPhone",
      install_windows: "I-download para sa Windows",
      download_word: "I-download",
      installing_now: "Sinisimulan ang direktang pag-install...",
      install_success_msg: "Matagumpay na na-install ang Deutshflix!",
      install_fallback_note: "Idina-download ang direktang app launcher...",
      ios_share_note: 'Piliin ang "Add to Home Screen" sa binuksang menu.',
      download_app_btn: "I-download ang App"
    },
    sw: {
      lesen: "Kusoma",
      horen: "Kusikiliza",
      schreiben: "Kuandika",
      sprechen: "Kuzungumza",
      pruefung: "Mitihani",
      preview_btn: "Hakikisho la Bure (Masomo 4)",
      session_kicked: "Akaunti imeingia kwenye kifaa kingine. Kipindi hiki kimefungwa.",
      keywords_btn: "Maneno Muhimu",
      prev_lesson: "Iliyopita",
      next_lesson: "Ifuatayo",
      analyze_btn: "Kagua na Pima",
      codes_check_btn: "Prüfen",
      check_btn: "Prüfen",
      check_short: "Prüfen",
      codes_next_part: "Sehemu Ijayo",
      codes_retry: "Jaribu Tena",
      codes_back_list: "Rudi kwenye Orodha",
      codes_solution_lbl: "Jibu",
      codes_correct_ans: "Jibu Sahihi",
      codes_wrong_ans: "Jibu Si Sahihi",
      codes_story_lbl: "Hadithi ya Kukumbuka:",
      codes_result_lbl: "Matokeo",
      codes_needs_practice: "Inahitaji mazoezi zaidi",
      codes_good_job: "Vizuri sana",
      codes_perfect: "Kamili",
      next_btn_short: "Ifuatayo",
      codes_tag: "Misimbo",
      horen_r_lbl: "Kweli",
      horen_f_lbl: "Si kweli",
      horen_stmt_lbl: "Kauli",
      codes_check_item: "Prüfen",
      sentence_fixes_title: "Marekebisho ya Sentensi",
      written_lbl: "Sentensi Yako",
      better_lbl: "Toleo Sahihi / Bora",
      recommended_phrases_lbl: "Misemo Iliyopendekezwa (Redemittel)",
      modified_ver: "Imebadilishwa",
      item_modified_lbl: "Imebadilika",
      mods_available: "Matoleo Yaliyopo",
      mods_count_sub: "matoleo ya mada hii",
      mods_short: "matoleo",
      close_btn: "Funga",
      install_title: "Pakua Programu ya Deutshflix",
      install_android: "Pakua kwa Android",
      install_ios: "Pakua kwa iPhone",
      install_windows: "Pakua kwa Windows",
      download_word: "Pakua",
      installing_now: "Inaanza kusakinisha moja kwa moja...",
      install_success_msg: "Deutshflix imesakinishwa kikamilifu!",
      install_fallback_note: "Inapakua njia ya mkato ya programu...",
      ios_share_note: 'Chagua "Add to Home Screen" kwenye orodha iliyofunguka.',
      download_app_btn: "Pakua Programu"
    },
    uz: {
      lesen: "O'qish",
      horen: "Tinglash",
      schreiben: "Yozish",
      sprechen: "Gapirish",
      pruefung: "Imtihonlar",
      preview_btn: "Bepul ko‘rish (4 dars)",
      session_kicked: "Boshqa qurilmadan kirildi. Xavfsizlik uchun ushbu seans yakunlandi.",
      keywords_btn: "Kalit so‘zlar",
      prev_lesson: "Oldingi",
      next_lesson: "Keyingi",
      analyze_btn: "Tekshirish va Baholash",
      codes_check_btn: "Prüfen",
      check_btn: "Prüfen",
      check_short: "Prüfen",
      codes_next_part: "Keyingi qism",
      codes_retry: "Qayta urinish",
      codes_back_list: "Ro‘yxatga qaytish",
      codes_solution_lbl: "Yechim",
      codes_correct_ans: "To‘g‘ri javob",
      codes_wrong_ans: "Noto‘g‘ri javob",
      codes_story_lbl: "Eslab qolish hikoyasi:",
      codes_result_lbl: "Natija",
      codes_needs_practice: "Ko‘proq mashq kerak",
      codes_good_job: "Yaxshi bajarildi",
      codes_perfect: "Mukammal",
      next_btn_short: "Keyingi",
      codes_tag: "Kodlar",
      horen_r_lbl: "To‘g‘ri",
      horen_f_lbl: "Noto‘g‘ri",
      horen_stmt_lbl: "Gap",
      codes_check_item: "Prüfen",
      sentence_fixes_title: "Gaplarni tuzatish va tavsiyalar",
      written_lbl: "Sizning gapingiz",
      better_lbl: "To‘g‘ri / yaxshiroq shakl",
      recommended_phrases_lbl: "Tavsiya etilgan iboralar (Redemittel)",
      modified_ver: "O‘zgartirilgan",
      item_modified_lbl: "O‘zgargan",
      mods_available: "Mavjud versiyalar",
      mods_count_sub: "ushbu mavzu bo‘yicha versiyalar",
      mods_short: "versiya",
      close_btn: "Yopish",
      install_title: "Deutshflix ilovasini yuklab olish",
      install_android: "Android uchun yuklash",
      install_ios: "iPhone uchun yuklash",
      install_windows: "Windows uchun yuklash",
      download_word: "Yuklash",
      installing_now: "To‘g‘ridan-to‘g‘ri o‘rnatilmoqda...",
      install_success_msg: "Deutshflix muvaffaqiyatli o‘rnatildi!",
      install_fallback_note: "Ilova ishga tushirgichi yuklanmoqda...",
      ios_share_note: 'Ochilgan oynada "Add to Home Screen" ni tanlang.',
      download_app_btn: "Ilovani yuklash"
    },
    ne: {
      lesen: "पढाइ",
      horen: "सुनाइ",
      schreiben: "लेखाइ",
      sprechen: "बोलाइ",
      pruefung: "परीक्षाहरू",
      preview_btn: "नि:शुल्क पूर्वावलोकन (४ पाठ)",
      session_kicked: "अर्को डिभाइसबाट लगइन भयो। यो सत्र स्वतः बन्द भयो।",
      keywords_btn: "मुख्य शब्दहरू",
      prev_lesson: "अघिल्लो",
      next_lesson: "अर्को",
      analyze_btn: "जाँच र मूल्याङ्कन",
      codes_check_btn: "Prüfen",
      check_btn: "Prüfen",
      check_short: "Prüfen",
      codes_next_part: "अर्को भाग",
      codes_retry: "फेरि प्रयास गर्नुहोस्",
      codes_back_list: "सूचीमा फर्कनुहोस्",
      codes_solution_lbl: "उत्तर",
      codes_correct_ans: "सही उत्तर",
      codes_wrong_ans: "गलत उत्तर",
      codes_story_lbl: "सम्झने कथा:",
      codes_result_lbl: "नतिजा",
      codes_needs_practice: "थप अभ्यास आवश्यक छ",
      codes_good_job: "धेरै राम्रो",
      codes_perfect: "उत्कृष्ट",
      next_btn_short: "अर्को",
      codes_tag: "कोडहरू",
      horen_r_lbl: "सही",
      horen_f_lbl: "गलत",
      horen_stmt_lbl: "कथन",
      codes_check_item: "Prüfen",
      sentence_fixes_title: "वाक्य सुधार र राम्रो सुझाव",
      written_lbl: "तपाईंको वाक्य",
      better_lbl: "सही / राम्रो रूप",
      recommended_phrases_lbl: "सुझाव गरिएका वाक्यांश (Redemittel)",
      modified_ver: "परिमार्जित",
      item_modified_lbl: "फेरिएको",
      mods_available: "उपलब्ध संस्करणहरू",
      mods_count_sub: "यस विषयका संस्करणहरू",
      mods_short: "संस्करण",
      close_btn: "बन्द गर्नुहोस्",
      install_title: "Deutshflix एप डाउनलोड गर्नुहोस्",
      install_android: "Android को लागि डाउनलोड",
      install_ios: "iPhone को लागि डाउनलोड",
      install_windows: "Windows को लागि डाउनलोड",
      download_word: "डाउनलोड",
      installing_now: "सिधै स्थापना हुँदैछ...",
      install_success_msg: "Deutshflix सफलतापूर्वक स्थापना भयो!",
      install_fallback_note: "सिधा एप लन्चर डाउनलोड हुँदैछ...",
      ios_share_note: 'खुलिएको मेनुमा "Add to Home Screen" छान्नुहोस्।',
      download_app_btn: "एप डाउनलोड गर्नुहोस्"
    }
  };
  var t = (key, lang) => UI_TEXTS?.[lang]?.[key] || UI_TEXTS?.en?.[key] || UI_TEXTS?.ar?.[key] || key;
  var isRtlLang = (lang) => lang === "ar" || lang === "ma" || lang === "fa";
  var hasArabicChars = (s) => /[\u0600-\u06FF]/.test(String(s || ""));
  var DISTINCT_NUMBERED_TOPICS = /* @__PURE__ */ new Set(["andreas 1", "andreas 2", "annika 1", "annika 2"]);
  var stripVariantTitle = (rawTitle) => {
    let s = String(rawTitle || "").trim();
    if (!s) return "";
    const low = s.toLowerCase().replace(/[.\s]+$/g, "").trim();
    if (DISTINCT_NUMBERED_TOPICS.has(low)) return s.replace(/[.\s]+$/g, "");
    if (/^mara\s*\(sonnenhalde\)/i.test(s)) return "Mara";
    if (/^beim umzug helfen\s*\(2\)/i.test(s)) return "Beim Umzug helfen";
    if (/^lisa eisenberg\s*2\b/i.test(s)) return "Lisa Eisenberg";
    if (/^miroslav\s*2\.?$/i.test(s)) return "Miroslav";
    if (/^herr schütz\b/i.test(s)) return "Herr Schütz";
    if (/^herr thur[cn]herr\b/i.test(s)) return "Herr Thurnherr";
    if (/^frau schäff?er\b/i.test(s)) return "Frau Schäffer";
    if (/^wohnmobilen?$/i.test(s)) return "Wohnmobil";
    if (/^dreitägige reise ans meer/i.test(s)) return "Dreitägige Reise ans Meer";
    s = s.replace(/\([^)]*(?:معدل|المعدل|إضافي|الأساسي|الجديد|تعديل|neu)[^)]*\)/gi, "").replace(/(?:^|\s)[1-4]\s*(?:معدل|المعدل)|(?:معدل|المعدل|إضافي|الجديد|تعديل)(?:\s+[1-4])?/gi, " ").replace(/\(([^)]*[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF][^)]*)\)/g, "").replace(/[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]+/g, " ").replace(/\([^)]*(?:steiner|spielen|aufsteigen|höheren|bus gratis|ganzen stadt|fahrkarte|kids|linksparteien|cdu|vermittelt|wohndesign|sich vorstellen|hamburg|andreas|vera|kinder\s*\/\s*stelle)[^)]*\)/gi, "").replace(/\s*[-–—/]+\s*$/g, "").replace(/[.\s]+$/g, "").replace(/\s{2,}/g, " ").trim();
    const afterLow = s.toLowerCase();
    if (!DISTINCT_NUMBERED_TOPICS.has(afterLow)) {
      s = s.replace(/\s+[1-4]$/, "").trim();
    }
    return s || String(rawTitle || "").trim();
  };
  var normalizeTitle = (s) => {
    const clean = stripVariantTitle(s);
    return clean.toLowerCase().replace(/[\s\-–—_/.:,!?;'"„“”‚‘’«»()]+/g, "").trim();
  };
  function isModifiedVersion(ex, siblingList) {
    if (!ex) return false;
    if (ex._isModified) return true;
    const exId = String(ex.id || "");
    if (/(?:^|[-_])mod(?:$|[-_0-9])/i.test(exId)) return true;
    const raw = String(ex.title || "").trim();
    if (!raw) return false;
    const low = raw.toLowerCase().replace(/[.\s]+$/g, "").trim();
    if (DISTINCT_NUMBERED_TOPICS.has(low)) return false;
    if (/(?:معدل|المعدل|إضافي|الجديد|تعديل|\bmod\b|\bmodified\b|\bgeändert\b|\(\s*(?:neu|[2-9])\s*\)|^mara\s*\(sonnenhalde\)|^beim umzug helfen\s*\(2\)|^lisa eisenberg\s*2\b|^miroslav\s*2\.?$|steiner)/i.test(raw) || /\s+[2-4]\.?$/.test(raw.replace(/\([^)]*\)/g, "").trim())) {
      return true;
    }
    if (Array.isArray(siblingList) && siblingList.length > 1) {
      const myNorm = normalizeTitle(raw);
      const myIdx = siblingList.findIndex((s) => s && (ex.id && s.id === ex.id || s === ex));
      if (myIdx > 0 && myNorm) {
        const hasEarlierPlain = siblingList.slice(0, myIdx).some((s) => s && normalizeTitle(s.title) === myNorm);
        if (hasEarlierPlain) return true;
      }
    }
    return false;
  }
  function ModifiedBadge({ userLang, labelKey = "modified_ver", compact = false }) {
    return /* @__PURE__ */ React.createElement(
      "span",
      {
        style: {
          display: "inline-flex",
          alignItems: "center",
          padding: compact ? "1px 6px" : "2px 7px",
          borderRadius: 6,
          background: "var(--gold-soft)",
          color: "var(--gold)",
          border: "1px solid var(--gold-border)",
          fontSize: compact ? "0.66rem" : "0.7rem",
          fontWeight: 900,
          lineHeight: 1.3,
          flexShrink: 0
        }
      },
      t(labelKey, userLang)
    );
  }
  function getGlobalSiblingPool(exam) {
    const pool = [];
    const data = window.SAHLA_DATA || {};
    const lvKey = String(exam?.level || "").toLowerCase() === "b2" ? "b2" : String(exam?.level || "").toLowerCase() === "b1" ? "b1" : null;
    const levels = lvKey ? [lvKey] : ["b1", "b2"];
    for (const lv of levels) {
      const lvObj = data[lv];
      if (!lvObj) continue;
      if (lvObj.lesen) {
        for (const k of ["teil1", "teil2", "teil3", "sprach1", "sprach2"]) {
          if (Array.isArray(lvObj.lesen[k])) pool.push(...lvObj.lesen[k]);
        }
      }
      if (lvObj.horen) {
        for (const k of ["teil1", "teil2", "teil3"]) {
          if (Array.isArray(lvObj.horen[k])) pool.push(...lvObj.horen[k]);
        }
      }
      if (Array.isArray(lvObj.schreiben)) pool.push(...lvObj.schreiben);
      if (lvObj.sprechen) {
        for (const k of ["teil1", "teil2", "teil3"]) {
          if (Array.isArray(lvObj.sprechen[k])) pool.push(...lvObj.sprechen[k]);
        }
      }
    }
    return pool;
  }
  function getModifiedItemDiffSet(exam, examList) {
    const itemKeys = /* @__PURE__ */ new Set();
    const optionKeys = /* @__PURE__ */ new Set();
    const adKeys = /* @__PURE__ */ new Set();
    const baseEmpty = { itemKeys, optionKeys, adKeys, textChanged: false, audioChanged: false, hasPairedBase: false };
    if (!exam) return baseEmpty;
    const targetNorm = normalizeTitle(exam.title);
    if (!targetNorm) return baseEmpty;
    const seenIds = /* @__PURE__ */ new Set();
    const mergedPool = [];
    for (const x of [...Array.isArray(examList) ? examList : [], ...getGlobalSiblingPool(exam)]) {
      if (!x) continue;
      const xid = String(x.id || "");
      if (xid && seenIds.has(xid)) continue;
      if (xid) seenIds.add(xid);
      mergedPool.push(x);
    }
    const sameTopicAll = mergedPool.filter((x) => normalizeTitle(x.title) === targetNorm);
    if (sameTopicAll.length < 2) return baseEmpty;
    const siblings = sameTopicAll.filter((x) => x.id !== exam.id && x !== exam);
    if (siblings.length === 0) return baseEmpty;
    const isThisMod = isModifiedVersion(exam, sameTopicAll);
    if (!isThisMod) return baseEmpty;
    const sameSectionSibs = siblings.filter(
      (s) => (!exam.sub || !s.sub || String(s.sub).toLowerCase() === String(exam.sub).toLowerCase()) && Boolean(Array.isArray(s.ads)) === Boolean(Array.isArray(exam.ads)) && Boolean(Array.isArray(s.options)) === Boolean(Array.isArray(exam.options))
    );
    const poolSibs = sameSectionSibs.length > 0 ? sameSectionSibs : siblings;
    const base = poolSibs.find((s) => !isModifiedVersion(s)) || poolSibs[0];
    if (!base) return baseEmpty;
    const normStr = (v) => String(v || "").toLowerCase().replace(/\s+/g, " ").trim();
    const getBodyText = (obj) => {
      const parts = [];
      if (obj.text) parts.push(obj.text);
      if (Array.isArray(obj.paragraphs)) {
        parts.push(obj.paragraphs.map((p) => typeof p === "string" ? p : p.de).join(" "));
      }
      if (obj.situation) parts.push(obj.situation);
      if (obj.aufgabe) parts.push(obj.aufgabe);
      if (obj.textDe) parts.push(obj.textDe);
      if (Array.isArray(obj.punkte)) {
        parts.push(obj.punkte.map((p) => typeof p === "string" ? p : p.de).join(" "));
      }
      if (Array.isArray(obj.checkliste)) {
        parts.push(obj.checkliste.map((c) => typeof c === "string" ? c : c.de).join(" "));
      }
      return normStr(parts.join(" "));
    };
    const baseText = getBodyText(base);
    const curText = getBodyText(exam);
    const textChanged = Boolean(curText && baseText && curText !== baseText);
    const normSegs = (arr) => Array.isArray(arr) ? arr.map((s) => normStr(s?.text || "")).join("|") : "";
    const curAudio = normSegs(exam.audio);
    const baseAudio = normSegs(base.audio);
    const audioChanged = Boolean(curAudio && baseAudio && curAudio !== baseAudio);
    const baseItems = Array.isArray(base.items) ? base.items : [];
    const curItems = Array.isArray(exam.items) ? exam.items : [];
    curItems.forEach((it, idx) => {
      const bIt = baseItems.find((x) => String(x.n) === String(it.n)) || baseItems[idx];
      if (!bIt) {
        itemKeys.add(String(it.n));
        return;
      }
      const qCur = normStr(it.q || it.de);
      const qBase = normStr(bIt.q || bIt.de);
      const cCur = normStr(it.c);
      const cBase = normStr(bIt.c);
      if (qCur !== qBase || cCur !== cBase) {
        itemKeys.add(String(it.n));
      }
      const optsCur = Array.isArray(it.opts || it.options) ? it.opts || it.options : [];
      const optsBase = Array.isArray(bIt.opts || bIt.options) ? bIt.opts || bIt.options : [];
      optsCur.forEach((o, oIdx) => {
        const bo = optsBase.find((x) => String(x.k).toLowerCase() === String(o.k).toLowerCase()) || optsBase[oIdx];
        if (!bo || normStr(o.de) !== normStr(bo.de)) {
          itemKeys.add(String(it.n));
          optionKeys.add(`${it.n}_${String(o.k).toLowerCase()}`);
        }
      });
    });
    if (Array.isArray(exam.options) && Array.isArray(base.options)) {
      exam.options.forEach((o, oIdx) => {
        const bo = base.options.find((x) => String(x.k).toLowerCase() === String(o.k).toLowerCase()) || base.options[oIdx];
        if (!bo || normStr(o.de) !== normStr(bo.de)) {
          const kLow = String(o.k).toLowerCase();
          optionKeys.add(`opt_${kLow}`);
          curItems.forEach((it) => {
            if (String(it.c || "").toLowerCase() === kLow) {
              itemKeys.add(String(it.n));
            }
          });
        }
      });
    }
    if (Array.isArray(exam.ads) && Array.isArray(base.ads)) {
      exam.ads.forEach((ad, aIdx) => {
        const ba = base.ads.find((x) => String(x.k).toUpperCase() === String(ad.k).toUpperCase()) || base.ads[aIdx];
        if (!ba || normStr(`${ad.t || ""} ${ad.de || ""}`) !== normStr(`${ba.t || ""} ${ba.de || ""}`)) {
          adKeys.add(String(ad.k).toUpperCase());
        }
      });
    }
    return { itemKeys, optionKeys, adKeys, textChanged, audioChanged, hasPairedBase: true };
  }
  function groupLessonsList(rawList) {
    const arr = Array.isArray(rawList) ? rawList : [];
    const groups = /* @__PURE__ */ new Map();
    for (const ex of arr) {
      if (!ex) continue;
      const candidateDisplay = stripVariantTitle(ex.title);
      const rawBase = candidateDisplay && !hasArabicChars(candidateDisplay) ? candidateDisplay : ex.baseTitle || ex.modGroup || candidateDisplay || ex.title || "";
      const baseKey = normalizeTitle(rawBase) || String(ex.id || "");
      if (!groups.has(baseKey)) {
        groups.set(baseKey, {
          baseKey,
          displayTitle: rawBase || ex.title || "",
          versions: [],
          lockedVersions: []
        });
      }
      const g = groups.get(baseKey);
      if (candidateDisplay && !hasArabicChars(candidateDisplay)) {
        const curIsLower = g.displayTitle === g.displayTitle.toLowerCase();
        const candHasCap = candidateDisplay !== candidateDisplay.toLowerCase();
        if (curIsLower && candHasCap || candidateDisplay.length < g.displayTitle.length) {
          g.displayTitle = candidateDisplay;
        }
      }
      g.versions.push(ex);
    }
    return Array.from(groups.values());
  }
  function attachLockedCatalogMods(unlockedGroups, catalogItems, hasAccess, levelLabel = "B1") {
    const enriched = (unlockedGroups || []).map((g) => ({
      ...g,
      lockedVersions: []
    }));
    if (hasAccess || !Array.isArray(catalogItems) || catalogItems.length === 0) {
      return { enrichedUnlocked: enriched, lockedGroups: [] };
    }
    const unlockedIds = /* @__PURE__ */ new Set();
    const groupByKey = /* @__PURE__ */ new Map();
    for (const g of enriched) {
      groupByKey.set(g.baseKey, g);
      for (const v of g.versions || []) {
        if (v?.id) unlockedIds.add(String(v.id));
      }
    }
    const remaining = [];
    for (const cat of catalogItems) {
      if (!cat) continue;
      const cid = String(cat.lesson_key || "");
      if (cid && unlockedIds.has(cid)) continue;
      const bk = normalizeTitle(cat.title);
      if (bk && groupByKey.has(bk)) {
        groupByKey.get(bk).lockedVersions.push({
          id: cid || bk,
          title: cat.title,
          level: levelLabel,
          _isLocked: true,
          _cat: cat
        });
      } else {
        remaining.push({
          id: cid || cat.title,
          title: cat.title,
          level: levelLabel,
          lesson_order: cat.lesson_order,
          is_teaser: cat.is_teaser,
          teaser_snippet: cat.teaser_snippet,
          _isLocked: true,
          _cat: cat
        });
      }
    }
    const lockedGroups = groupLessonsList(remaining);
    return { enrichedUnlocked: enriched, lockedGroups };
  }
  function countTotalTopicGroups(unlockedGroups, catalogItems, hasAccess = false) {
    const grpArr = Array.isArray(unlockedGroups) ? unlockedGroups : [];
    if (hasAccess && grpArr.length > 0) return grpArr.length;
    const keys = new Set(grpArr.map((g) => g.baseKey));
    const catArr = Array.isArray(catalogItems) ? catalogItems : [];
    if (catArr.length > 0) {
      const catGrps = groupLessonsList(catArr.map((c) => ({ title: c.title, id: c.lesson_key })));
      for (const g of catGrps) {
        if (g.baseKey) keys.add(g.baseKey);
      }
    }
    return keys.size;
  }
  var PROGRESS_STORE_KEY = "tz_lesson_progress_v1";
  function readProgressStore() {
    try {
      const raw = localStorage.getItem(PROGRESS_STORE_KEY);
      if (!raw) {
        return { scores: {}, customOrder: {}, announcements: [], remindersEnabled: true };
      }
      const parsed = JSON.parse(raw);
      if (typeof parsed.remindersEnabled !== "boolean") {
        parsed.remindersEnabled = true;
      }
      return parsed;
    } catch {
      return { scores: {}, customOrder: {}, announcements: [], remindersEnabled: true };
    }
  }
  function writeProgressStore(next) {
    try {
      localStorage.setItem(PROGRESS_STORE_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent("tz-progress-updated"));
    } catch {
    }
  }
  function saveLessonProgress(lessonId, { score, max, passed, title, level, section, completedCards }) {
    if (!lessonId) return;
    const store = readProgressStore();
    store.scores = store.scores || {};
    const cleanScore = Number(score || 0);
    const cleanMax = Number(max || 0);
    const isPass = typeof passed === "boolean" ? passed : cleanMax > 0 ? cleanScore / cleanMax >= 0.6 : false;
    const entry = {
      lessonId: String(lessonId),
      score: cleanScore,
      max: cleanMax,
      completedCards: typeof completedCards === "number" ? completedCards : void 0,
      passed: isPass,
      title: String(title || lessonId),
      level: String(level || "B1"),
      section: String(section || ""),
      updatedAt: Date.now()
    };
    store.scores[String(lessonId)] = entry;
    store.lastLesson = entry;
    writeProgressStore(store);
    try {
      const curLang = localStorage.getItem("tz_lang") || detectInitialLang();
      syncReminderStateToSw(store, curLang);
      if (store.remindersEnabled !== false) {
        scheduleDailySystemReminder(curLang);
      }
    } catch {
    }
  }
  function getGroupProgress(grp, progressMap) {
    const scores = progressMap || {};
    let best = null;
    for (const v of grp?.versions || []) {
      const rec = scores[String(v.id)];
      if (rec && (!best || rec.updatedAt > best.updatedAt)) {
        best = rec;
      }
    }
    return best;
  }
  function formatScoreVal(num) {
    const n = Number(num || 0);
    return Number.isInteger(n) ? String(n) : n.toFixed(1).replace(/\.0$/, "");
  }
  function getCustomOrderIds(sectionKey) {
    const store = readProgressStore();
    return Array.isArray(store.customOrder?.[sectionKey]) ? store.customOrder[sectionKey] : [];
  }
  function saveCustomOrderIds(sectionKey, ids) {
    const store = readProgressStore();
    store.customOrder = store.customOrder || {};
    store.customOrder[sectionKey] = ids;
    writeProgressStore(store);
  }
  function sortGroupedLessons(groups, sortMode, progressMap, sectionKey) {
    const list = [...groups || []];
    if (sortMode === "low") {
      return list.sort((a, b) => {
        const pa = getGroupProgress(a, progressMap);
        const pb = getGroupProgress(b, progressMap);
        const ra = pa && pa.max > 0 ? pa.score / pa.max : 999;
        const rb = pb && pb.max > 0 ? pb.score / pb.max : 999;
        return ra - rb;
      });
    }
    if (sortMode === "high") {
      return list.sort((a, b) => {
        const pa = getGroupProgress(a, progressMap);
        const pb = getGroupProgress(b, progressMap);
        const ra = pa && pa.max > 0 ? pa.score / pa.max : -1;
        const rb = pb && pb.max > 0 ? pb.score / pb.max : -1;
        return rb - ra;
      });
    }
    if (sortMode === "custom") {
      const orderIds = getCustomOrderIds(sectionKey);
      if (orderIds.length > 0) {
        const idxMap = new Map(orderIds.map((id, i) => [id, i]));
        return list.sort((a, b) => {
          const ia = idxMap.has(a.baseKey) ? idxMap.get(a.baseKey) : 99999;
          const ib = idxMap.has(b.baseKey) ? idxMap.get(b.baseKey) : 99999;
          return ia - ib;
        });
      }
    }
    return list;
  }
  function useProgressState() {
    const [store, setStore] = useState(() => readProgressStore());
    useEffect(() => {
      const onUpd = () => setStore(readProgressStore());
      window.addEventListener("tz-progress-updated", onUpd);
      return () => window.removeEventListener("tz-progress-updated", onUpd);
    }, []);
    return store;
  }
  var REMINDER_STATE_CACHE = "deutshflix-reminder-state-v1";
  var REMINDER_STATE_PATH = "./deutshflix-reminder-state.json";
  function getReminderCopy(userLang, last) {
    const title = "Deutshflix · B1 / B2";
    const rtl = isRtlLang(userLang);
    const lang = userLang || "ma";
    const scoreTxt = last && last.max > 0 ? ` (${formatScoreVal(last.score)}/${formatScoreVal(last.max)})` : "";
    let body = "";
    if (last && last.title) {
      if (lang === "ma") {
        body = `واصل اليوم: ${last.title}${scoreTxt} · كمل التمرين ديالك دابا!`;
      } else if (rtl) {
        body = `واصل اليوم: ${last.title}${scoreTxt} · أكمل تمرينك الآن لتحقيق النجاح!`;
      } else if (lang === "fr") {
        body = `Continuez aujourd'hui : ${last.title}${scoreTxt} — Poursuivez votre leçon !`;
      } else if (lang === "de") {
        body = `Heute weitermachen: ${last.title}${scoreTxt} — Setzen Sie Ihre Lektion fort!`;
      } else {
        body = `Continue today: ${last.title}${scoreTxt} — Finish your German lesson!`;
      }
    } else {
      if (lang === "ma") {
        body = "واصل اليوم التمرين في Deutshflix · درس واحد فاليوم يقربك للنجاح!";
      } else if (rtl) {
        body = "واصل اليوم التمرين في Deutshflix · راجع درساً واحداً اليوم!";
      } else if (lang === "fr") {
        body = "Continuez aujourd'hui sur Deutshflix — Une leçon par jour !";
      } else if (lang === "de") {
        body = "Heute weiterüben mit Deutshflix — Jeden Tag eine Lektion!";
      } else {
        body = "Continue today on Deutshflix — Practice one lesson today!";
      }
    }
    return { title, body };
  }
  async function syncReminderStateToSw(storeObj, userLang) {
    try {
      const store = storeObj || readProgressStore();
      const payload = {
        remindersEnabled: store.remindersEnabled !== false,
        lastLesson: store.lastLesson || null,
        userLang: userLang || detectInitialLang(),
        lastReminderDay: store.lastReminderDay || "",
        updatedAt: Date.now()
      };
      if ("caches" in window) {
        const cache = await caches.open(REMINDER_STATE_CACHE);
        await cache.put(
          REMINDER_STATE_PATH,
          new Response(JSON.stringify(payload), { headers: { "Content-Type": "application/json" } })
        );
      }
    } catch {
    }
  }
  async function scheduleDailySystemReminder(userLang) {
    const store = readProgressStore();
    if (store.remindersEnabled === false) return false;
    await syncReminderStateToSw(store, userLang);
    const { title, body } = getReminderCopy(userLang, store.lastLesson);
    try {
      if (window.Capacitor?.Plugins?.LocalNotifications) {
        const LN = window.Capacitor.Plugins.LocalNotifications;
        const perm = await LN.requestPermissions();
        if (perm?.display === "granted" || perm?.receive === "granted") {
          try {
            await LN.cancel({ notifications: [{ id: 77001 }] });
          } catch {
          }
          await LN.schedule({
            notifications: [{
              id: 77001,
              title,
              body,
              schedule: { on: { hour: 19, minute: 0 }, repeats: true, allowWhileIdle: true }
            }]
          });
          return true;
        }
      }
    } catch {
    }
    try {
      const reg = await (window.__SW_READY_PROMISE || navigator.serviceWorker?.ready);
      if (reg && "periodicSync" in reg && reg.periodicSync) {
        await reg.periodicSync.register("deutshflix-daily-study", { minInterval: 24 * 60 * 60 * 1e3 });
      }
    } catch {
    }
    return true;
  }
  async function triggerPhoneStudyNotification(userLang, isTest = false) {
    const store = readProgressStore();
    const { title, body } = getReminderCopy(userLang, store.lastLesson);
    const todayStr = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    const markSent = () => {
      try {
        const s = readProgressStore();
        s.lastReminderAt = Date.now();
        s.lastReminderDay = todayStr;
        writeProgressStore(s);
        syncReminderStateToSw(s, userLang);
      } catch {
      }
    };
    try {
      if (window.Capacitor?.Plugins?.LocalNotifications) {
        const LN = window.Capacitor.Plugins.LocalNotifications;
        await LN.requestPermissions();
        await LN.schedule({
          notifications: [{
            id: isTest ? Math.floor(Date.now() % 1e5) : 77002,
            title,
            body,
            schedule: { at: new Date(Date.now() + (isTest ? 400 : 1200)) }
          }]
        });
        await scheduleDailySystemReminder(userLang);
        markSent();
        return true;
      }
    } catch {
    }
    if (!("Notification" in window)) return false;
    let perm = Notification.permission;
    if (perm === "default") {
      try {
        perm = await Notification.requestPermission();
      } catch {
        perm = "denied";
      }
    }
    if (perm !== "granted") return false;
    try {
      await scheduleDailySystemReminder(userLang);
      const reg = await (window.__SW_READY_PROMISE || navigator.serviceWorker?.ready);
      if (reg?.active) {
        reg.active.postMessage({ type: "SHOW_STUDY_REMINDER", title, body, tag: "deutshflix-daily-study" });
        markSent();
        return true;
      }
      if (reg?.showNotification) {
        await reg.showNotification(title, { body, icon: "./icon-192.png", badge: "./icon-192.png", tag: "deutshflix-daily-study" });
        markSent();
        return true;
      }
      new Notification(title, { body, icon: "./icon-192.png" });
      markSent();
      return true;
    } catch {
      return false;
    }
  }
  function ProgressCounterPill({ completed, total }) {
    return /* @__PURE__ */ React.createElement("div", { className: "progress-counter-pill", dir: "ltr", style: { direction: "ltr", unicodeBidi: "isolate" } }, /* @__PURE__ */ React.createElement("span", { style: { fontSize: "1.15rem", color: "var(--ink)" } }, completed || 0), /* @__PURE__ */ React.createElement("span", { style: { fontSize: "0.95rem", color: "var(--muted)", fontWeight: 700 } }, "/", total || 0));
  }
  function ScoreBadge({ rec }) {
    if (!rec || !rec.max) return null;
    const cls = rec.passed ? "badge-score ok" : "badge-score bad";
    return /* @__PURE__ */ React.createElement("span", { dir: "ltr", className: cls }, rec.passed ? /* @__PURE__ */ React.createElement(Icon.Check, { c: "var(--okc)", s: 13 }) : /* @__PURE__ */ React.createElement(Icon.XCircle, { c: "var(--badc)", s: 13 }), /* @__PURE__ */ React.createElement("span", null, formatScoreVal(rec.score), "/", formatScoreVal(rec.max)));
  }
  var HOREN_POS_KEY = "tz_horen_audio_pos_v1";
  function readAllHorenBookmarks() {
    try {
      const raw = localStorage.getItem(HOREN_POS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }
  function readHorenBookmark(examId) {
    if (!examId) return null;
    const map = readAllHorenBookmarks();
    const b = map[String(examId)];
    return b && typeof b === "object" ? b : null;
  }
  function writeHorenBookmark(examId, posObj) {
    if (!examId) return;
    try {
      const map = readAllHorenBookmarks();
      map[String(examId)] = {
        segIdx: Number(posObj?.segIdx || 0),
        chunkIdx: Number(posObj?.chunkIdx || 0),
        elapsedSec: Math.max(0, Number(posObj?.elapsedSec || 0)),
        totalSec: Math.max(0, Number(posObj?.totalSec || 0)),
        updatedAt: Date.now()
      };
      localStorage.setItem(HOREN_POS_KEY, JSON.stringify(map));
    } catch {
    }
  }
  function clearHorenBookmark(examId) {
    if (!examId) return;
    try {
      const map = readAllHorenBookmarks();
      delete map[String(examId)];
      localStorage.setItem(HOREN_POS_KEY, JSON.stringify(map));
    } catch {
    }
  }
  var WORKSPACE_STATE_KEY = "tz_last_workspace_v1";
  var VALID_WORKSPACE_VIEWS = /* @__PURE__ */ new Set(["lesen", "horen", "schreiben", "sprechen", "pruefung"]);
  function readWorkspaceState() {
    try {
      const raw = localStorage.getItem(WORKSPACE_STATE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;
      return {
        view: VALID_WORKSPACE_VIEWS.has(parsed.view) ? parsed.view : "lesen",
        level: parsed.level === "B2" ? "B2" : "B1",
        lesenTab: typeof parsed.lesenTab === "string" && parsed.lesenTab ? parsed.lesenTab : "Prüfungen",
        horenTeil: parsed.horenTeil ?? null,
        horenMode: parsed.horenMode === "codes" ? "codes" : "sentences",
        horenCodeTeil: typeof parsed.horenCodeTeil === "string" && parsed.horenCodeTeil ? parsed.horenCodeTeil : "teil2",
        sprechenTab: typeof parsed.sprechenTab === "string" && parsed.sprechenTab ? parsed.sprechenTab : "Teil 1",
        listScrollY: Math.max(0, Number(parsed.listScrollY || 0)),
        openItem: parsed.openItem && typeof parsed.openItem === "object" ? parsed.openItem : null,
        updatedAt: Number(parsed.updatedAt || 0)
      };
    } catch {
      return null;
    }
  }
  function writeWorkspaceState(patch) {
    try {
      const prev = readWorkspaceState() || {};
      const next = {
        view: VALID_WORKSPACE_VIEWS.has(patch.view) ? patch.view : prev.view || "lesen",
        level: patch.level === "B2" ? "B2" : patch.level === "B1" ? "B1" : prev.level || "B1",
        lesenTab: patch.lesenTab !== void 0 ? patch.lesenTab : prev.lesenTab || "Prüfungen",
        horenTeil: patch.horenTeil !== void 0 ? patch.horenTeil : prev.horenTeil ?? null,
        horenMode: patch.horenMode !== void 0 ? patch.horenMode : prev.horenMode || "sentences",
        horenCodeTeil: patch.horenCodeTeil !== void 0 ? patch.horenCodeTeil : prev.horenCodeTeil || "teil2",
        sprechenTab: patch.sprechenTab !== void 0 ? patch.sprechenTab : prev.sprechenTab || "Teil 1",
        listScrollY: patch.listScrollY !== void 0 ? Math.max(0, Number(patch.listScrollY || 0)) : prev.listScrollY || 0,
        openItem: patch.openItem !== void 0 ? patch.openItem : prev.openItem || null,
        updatedAt: Date.now()
      };
      localStorage.setItem(WORKSPACE_STATE_KEY, JSON.stringify(next));
    } catch {
    }
  }
  function buildFlexibleVoiceExplanation({ lessonTitle, score, max, items, report, userLang }) {
    const rtl = isRtlLang(userLang);
    const lang = userLang === "ma" ? "ma" : userLang;
    const highlights = [];
    if (report && Array.isArray(report.mistakes)) {
      const total45 = report.total45 ?? score ?? 0;
      const parts = [];
      if (lang === "ma") {
        parts.push(`نتيجة التصحيح ديال ${lessonTitle || "التمرين"} هي ${total45} على 45.`);
      } else if (rtl) {
        parts.push(`نتيجة التصحيح لموضوع ${lessonTitle || "الدرس"} هي ${total45} من 45.`);
      } else if (lang === "de") {
        parts.push(`Ihr Ergebnis für ${lessonTitle || "diese Aufgabe"} beträgt ${total45} von 45 Punkten.`);
      } else if (lang === "fr") {
        parts.push(`Votre résultat pour ${lessonTitle || "cet exercice"} est de ${total45} sur 45.`);
      } else {
        parts.push(`Your evaluation score for ${lessonTitle || "this task"} is ${total45} out of 45.`);
      }
      if (report.mistakes.length === 0 && (!report.sentenceFeedback || report.sentenceFeedback.length === 0)) {
        parts.push(
          lang === "ma" ? "تبارك الله عليك! ما كاين حتى خطأ كبير، كلشي متوازن ومزيان بزاف." : rtl ? "أحسنت! لم يتم رصد أخطاء كبيرة، الإجابة متكاملة وممتازة." : lang === "de" ? "Sehr gut! Es wurden keine wesentlichen Fehler gefunden." : "Great job! No major mistakes were detected."
        );
      } else {
        (report.mistakes || []).slice(0, 5).forEach((m, i) => {
          const line = `${i + 1}. ${m.type || ""}: ${m.issue || ""}. ${m.suggestion || ""}`;
          highlights.push(line);
          parts.push(line);
        });
        (report.sentenceFeedback || []).slice(0, 4).forEach((sf) => {
          const fix = rtl ? `فهاد الجملة: "${sf.original}", الصياغة الصحيحة هي "${sf.better}", السبب: ${sf.issue || ""}.` : `Correction: instead of "${sf.original}", use "${sf.better}". Reason: ${sf.issue || ""}.`;
          highlights.push(fix);
          parts.push(fix);
        });
      }
      return { speechText: parts.join(" "), highlights };
    }
    const list = Array.isArray(items) ? items : [];
    const wrongItems = list.filter((it) => !it.isCorrect);
    const lines = [];
    if (wrongItems.length === 0 && list.length > 0) {
      if (lang === "ma") {
        lines.push(`ممتاز! فدرس ${lessonTitle || ""} جبتي كلشي صحيح، ${score} على ${max}. استمر بهاد المستوى.`);
      } else if (rtl) {
        lines.push(`رائع جداً! في موضوع ${lessonTitle || ""} أجبت عن جميع الأسئلة بشكل صحيح بنتيجة ${score} من ${max}.`);
      } else if (lang === "de") {
        lines.push(`Perfekt! Bei ${lessonTitle || "dieser Lektion"} haben Sie alle Fragen richtig beantwortet: ${score} von ${max} Punkten.`);
      } else if (lang === "fr") {
        lines.push(`Parfait ! Dans ${lessonTitle || "cette leçon"}, toutes vos réponses sont correctes : ${score} sur ${max}.`);
      } else {
        lines.push(`Excellent! In ${lessonTitle || "this lesson"} you answered every question correctly, scoring ${score} out of ${max}.`);
      }
      highlights.push(lines[0]);
      return { speechText: lines.join(" "), highlights };
    }
    if (lang === "ma") {
      lines.push(`فدرس ${lessonTitle || ""} جبتي ${score} على ${max}. عندك ${wrongItems.length} أخطاء، نراجعوهم مع التصحيح والكلمات المفتاحية:`);
    } else if (rtl) {
      lines.push(`في درس ${lessonTitle || ""} حصلت على ${score} من ${max}. لديك ${wrongItems.length} أخطاء، إليك شرح الصحيح مع الكلمات المفتاحية:`);
    } else if (lang === "de") {
      lines.push(`Bei ${lessonTitle || "dieser Aufgabe"} haben Sie ${score} von ${max} Punkten erreicht. Hier ist die Erklärung der ${wrongItems.length} Fehler mit Schlüsselwörtern:`);
    } else if (lang === "fr") {
      lines.push(`Dans ${lessonTitle || "cette leçon"}, vous avez obtenu ${score} sur ${max}. Voici l'explication des ${wrongItems.length} erreurs avec les mots-clés :`);
    } else {
      lines.push(`In ${lessonTitle || "this lesson"}, you scored ${score} out of ${max}. Here are the ${wrongItems.length} mistakes with exact answers and keywords:`);
    }
    for (const it of wrongItems) {
      const kws = Array.isArray(it.keywords) && it.keywords.length > 0 ? it.keywords.slice(0, 3).join("، ") : "";
      const expTxt = it.explain ? String(it.explain).trim() : "";
      let sent = "";
      if (lang === "ma") {
        sent = `السؤال رقم ${it.n}: ${it.picked ? `ختاريتي ${it.picked} وهو خطأ` : "ما جاوبتيش عليه"}، والجواب الصحيح هو ${it.correct}.` + (expTxt ? ` التوضيح: ${expTxt}.` : "") + (kws ? ` خاصك تعرف هاد الجواب بالكلمات المفتاحية: ${kws}.` : "");
      } else if (rtl) {
        sent = `السؤال رقم ${it.n}: ${it.picked ? `اخترت ${it.picked} وهذا خطأ` : "لم تختر إجابة"}، والإجابة الصحيحة هي ${it.correct}.` + (expTxt ? ` لأن: ${expTxt}.` : "") + (kws ? ` الكلمات المفتاحية الدالة على الصحيح هي: ${kws}.` : "");
      } else if (lang === "de") {
        sent = `Aufgabe ${it.n}: ${it.picked ? `Ihre Wahl ${it.picked} ist falsch` : "Keine Antwort gewählt"}, richtig ist ${it.correct}.` + (expTxt ? ` Begründung: ${expTxt}.` : "") + (kws ? ` Schlüsselwörter: ${kws}.` : "");
      } else if (lang === "fr") {
        sent = `Question ${it.n} : ${it.picked ? `vous avez choisi ${it.picked}, c'est faux` : "aucune réponse"}, la bonne réponse est ${it.correct}.` + (expTxt ? ` Explication : ${expTxt}.` : "") + (kws ? ` Mots-clés : ${kws}.` : "");
      } else {
        sent = `Question ${it.n}: ${it.picked ? `you chose ${it.picked} which is incorrect` : "left unanswered"}, the right answer is ${it.correct}.` + (expTxt ? ` Reason: ${expTxt}.` : "") + (kws ? ` Key evidence words: ${kws}.` : "");
      }
      highlights.push(sent);
      lines.push(sent);
    }
    return { speechText: lines.join(" "), highlights };
  }
  function getSpeechLangTag(userLang) {
    const map = {
      ma: "ar-MA",
      ar: "ar-SA",
      de: "de-DE",
      fr: "fr-FR",
      en: "en-US",
      fa: "fa-IR",
      hi: "hi-IN",
      id: "id-ID",
      tl: "fil-PH",
      sw: "sw-KE",
      uz: "uz-UZ",
      ne: "ne-NP"
    };
    return map[userLang] || "ar-SA";
  }
  function VoiceExplanationPlayer({ lessonTitle, level, sectionType, userLang, score, max, items, report, compact }) {
    const [playing, setPlaying] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showText, setShowText] = useState(false);
    const [scriptData, setScriptData] = useState(null);
    const tokenRef = useRef(0);
    const stopVoice = useCallback(() => {
      tokenRef.current += 1;
      try {
        if (window.speechSynthesis) window.speechSynthesis.cancel();
      } catch {
      }
      setPlaying(false);
      setLoading(false);
    }, []);
    useEffect(() => {
      setScriptData(null);
      stopVoice();
      return () => stopVoice();
    }, [lessonTitle, score, max, stopVoice]);
    useEffect(() => {
      const onPauseOthers = (e) => {
        if (e?.detail?.exceptId !== "__voice_explainer__") stopVoice();
      };
      window.addEventListener("tz-horen-pause-others", onPauseOthers);
      return () => window.removeEventListener("tz-horen-pause-others", onPauseOthers);
    }, [stopVoice]);
    const speakChunks = async (fullText, token) => {
      if (!window.speechSynthesis || !fullText) {
        setPlaying(false);
        return;
      }
      try {
        window.speechSynthesis.cancel();
      } catch {
      }
      await new Promise((r) => setTimeout(r, 60));
      if (tokenRef.current !== token) return;
      const targetBcp = getSpeechLangTag(userLang);
      const voices = window.speechSynthesis.getVoices() || [];
      const basePrefix = targetBcp.split("-")[0].toLowerCase();
      const matchedVoice = voices.find((v) => v.lang?.toLowerCase() === targetBcp.toLowerCase()) || voices.find((v) => v.lang?.toLowerCase().startsWith(basePrefix)) || (userLang === "ma" ? voices.find((v) => v.lang?.toLowerCase().startsWith("ar")) : null);
      const sentences = String(fullText).split(/(?<=[.!?؟،:;])\s+/).map((s) => s.trim()).filter(Boolean);
      const chunks = [];
      let buf = "";
      for (const s of sentences) {
        if ((buf + " " + s).trim().length <= 190) {
          buf = (buf ? buf + " " : "") + s;
        } else {
          if (buf) chunks.push(buf);
          buf = s.length <= 190 ? s : s.slice(0, 190);
        }
      }
      if (buf) chunks.push(buf);
      for (const ch of chunks) {
        if (tokenRef.current !== token) return;
        await new Promise((resolve) => {
          if (tokenRef.current !== token) return resolve();
          const u = new SpeechSynthesisUtterance(ch);
          u.lang = matchedVoice?.lang || targetBcp;
          if (matchedVoice) u.voice = matchedVoice;
          u.rate = 0.98;
          let doneFlag = false;
          const finish = () => {
            if (doneFlag) return;
            doneFlag = true;
            clearTimeout(wd);
            resolve();
          };
          const wd = setTimeout(finish, Math.max(6e3, ch.length * 140));
          u.onend = finish;
          u.onerror = finish;
          try {
            window.speechSynthesis.speak(u);
          } catch {
            finish();
          }
        });
      }
      if (tokenRef.current === token) {
        setPlaying(false);
      }
    };
    const handleToggle = async () => {
      if (playing || loading) {
        stopVoice();
        return;
      }
      window.dispatchEvent(new CustomEvent("tz-horen-pause-others", { detail: { exceptId: "__voice_explainer__" } }));
      const token = ++tokenRef.current;
      if (scriptData?.speechText) {
        setPlaying(true);
        await speakChunks(scriptData.speechText, token);
        return;
      }
      const fallback = buildFlexibleVoiceExplanation({ lessonTitle, score, max, items, report, userLang });
      if (Array.isArray(items) && items.length > 0 && window.location.protocol.startsWith("http")) {
        setLoading(true);
        try {
          const { data: sessData } = await sb.auth.getSession();
          const authTok = sessData?.session?.access_token;
          if (authTok) {
            const res = await fetch(`${getApiBaseUrl()}/api/explain-mistakes`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${authTok}`
              },
              body: JSON.stringify({ lessonTitle, level, sectionType, userLang, score, max, items })
            });
            if (res.ok) {
              const json = await res.json();
              if (json?.ok && json.speechText && tokenRef.current === token) {
                const nextData = { speechText: json.speechText, highlights: json.highlights || fallback.highlights };
                setScriptData(nextData);
                setLoading(false);
                setPlaying(true);
                await speakChunks(nextData.speechText, token);
                return;
              }
            }
          }
        } catch {
        }
      }
      if (tokenRef.current !== token) return;
      setLoading(false);
      setScriptData(fallback);
      setPlaying(true);
      await speakChunks(fallback.speechText, token);
    };
    return /* @__PURE__ */ React.createElement("div", { style: { marginTop: compact ? 10 : 14, padding: compact ? "10px 12px" : "12px 14px", borderRadius: 14, background: "var(--surface)", border: `1.5px solid ${playing ? "var(--gold)" : "var(--line)"}` } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: handleToggle,
        className: "btn-check-telc",
        style: {
          padding: compact ? "8px 14px" : "10px 16px",
          borderRadius: 12,
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          fontSize: compact ? "0.84rem" : "0.9rem",
          background: playing ? "var(--badc)" : "var(--ink)",
          color: playing ? "#FFFFFF" : "var(--card)"
        }
      },
      playing ? /* @__PURE__ */ React.createElement(Icon.Pause, { c: "#FFFFFF", s: 16 }) : /* @__PURE__ */ React.createElement(Icon.Volume, { c: "var(--card)", s: 17 }),
      /* @__PURE__ */ React.createElement("span", null, loading ? t("explain_audio_loading", userLang) : playing ? t("explain_audio_stop", userLang) : t("explain_audio_btn", userLang))
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => {
          if (!scriptData) {
            setScriptData(buildFlexibleVoiceExplanation({ lessonTitle, score, max, items, report, userLang }));
          }
          setShowText((v) => !v);
        },
        style: { background: "var(--card)", border: "1px solid var(--line)", borderRadius: 10, padding: "6px 10px", fontSize: "0.78rem", fontWeight: 800, color: "var(--text)", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 5 }
      },
      /* @__PURE__ */ React.createElement(Icon.Eye, { c: "var(--text)", s: 14 }),
      /* @__PURE__ */ React.createElement("span", null, t("explanation", userLang))
    )), !showText && !compact && /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.76rem", color: "var(--muted)", marginTop: 6, fontWeight: 600 } }, t("explain_audio_sub", userLang)), showText && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 10, paddingTop: 10, borderTop: "1px solid var(--line)", fontSize: "0.86rem", lineHeight: 1.7, color: "var(--text)" } }, (scriptData?.highlights?.length ? scriptData.highlights : [scriptData?.speechText]).filter(Boolean).map((line, i) => /* @__PURE__ */ React.createElement("div", { key: i, style: { padding: "4px 0", borderBottom: i < (scriptData?.highlights?.length || 1) - 1 ? "1px dashed var(--line)" : "none" } }, line))));
  }
  function SortDropdown({ sortMode, onChange, userLang }) {
    const [open, setOpen] = useState(false);
    const options = [
      { id: "default", label: t("sort_default", userLang), icon: Icon.Sort },
      { id: "low", label: t("sort_low", userLang), icon: Icon.ArrowDown },
      { id: "high", label: t("sort_high", userLang), icon: Icon.ArrowUp },
      { id: "custom", label: t("sort_custom", userLang), icon: Icon.Grip }
    ];
    const cur = options.find((o) => o.id === sortMode) || options[0];
    return /* @__PURE__ */ React.createElement("div", { className: "sort-wrap" }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setOpen((v) => !v), className: "sort-trigger" }, /* @__PURE__ */ React.createElement(Icon.Sort, { c: "var(--gold)", s: 16 }), /* @__PURE__ */ React.createElement("span", null, cur.label)), open && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { onClick: () => setOpen(false), style: { position: "fixed", inset: 0, zIndex: 35 } }), /* @__PURE__ */ React.createElement("div", { className: "sort-menu" }, options.map((opt) => {
      const active = opt.id === sortMode;
      const OptIcon = opt.icon;
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: opt.id,
          type: "button",
          onClick: () => {
            onChange(opt.id);
            setOpen(false);
          },
          className: `sort-item ${active ? "active" : ""}`
        },
        /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", alignItems: "center", gap: 9 } }, /* @__PURE__ */ React.createElement(OptIcon, { c: active ? "var(--sel-ink)" : "var(--muted)", s: 15 }), /* @__PURE__ */ React.createElement("span", null, opt.label)),
        active && /* @__PURE__ */ React.createElement(Icon.Check, { c: "var(--sel-ink)", s: 15 })
      );
    }))));
  }
  function VersionsModal({ group, userLang, progressMap, onSelect, onUpgrade, onClose }) {
    if (!group) return null;
    const allVersions = [...group.versions || [], ...group.lockedVersions || []];
    const count = allVersions.length;
    return /* @__PURE__ */ React.createElement("div", { className: "overlay", onClick: onClose }, /* @__PURE__ */ React.createElement("div", { className: "sheet", style: { maxWidth: 460 }, onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 16 } }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onClose, className: "btnI", "aria-label": t("close_btn", userLang) }, /* @__PURE__ */ React.createElement(Icon.X, { s: 16 })), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, textAlign: isRtlLang(userLang) ? "right" : "left" } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "1.08rem", color: "var(--ink)" } }, t("mods_available", userLang)), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.8rem", color: "var(--muted)", marginTop: 2 } }, count, " ", t("mods_count_sub", userLang))), /* @__PURE__ */ React.createElement("div", { style: { width: 42, height: 42, borderRadius: 12, background: "var(--okc)", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 } }, /* @__PURE__ */ React.createElement(Icon.Layers, { c: "#FFFFFF", s: 20 }))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 } }, allVersions.map((v, i) => {
      const isLocked = Boolean(v._isLocked);
      const rec = !isLocked ? progressMap?.[String(v.id)] : null;
      const vIsMod = isModifiedVersion(v, allVersions.slice(0, i + 1));
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: v.id || i,
          type: "button",
          onClick: () => {
            if (isLocked) {
              if (onUpgrade) {
                onClose();
                onUpgrade();
              }
            } else {
              onSelect(v);
            }
          },
          style: {
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            padding: "12px 14px",
            borderRadius: 14,
            border: `1px solid ${vIsMod ? "var(--gold-border)" : "var(--line)"}`,
            background: "var(--surface)",
            color: "var(--text)",
            cursor: "pointer",
            opacity: isLocked ? 0.85 : 1
          }
        },
        /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { width: 32, height: 32, borderRadius: "50%", background: isLocked ? "var(--gold-soft)" : "var(--okbg)", color: isLocked ? "var(--gold)" : "var(--okc)", border: isLocked ? "1px solid var(--gold-border)" : "1px solid rgba(5,150,105,0.35)", fontWeight: 900, fontSize: "0.88rem", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 } }, isLocked ? /* @__PURE__ */ React.createElement(Icon.Lock, { c: "var(--gold)", s: 14 }) : i + 1), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 800, fontSize: "0.96rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: v.title, lang: userLang }))),
        /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0 } }, vIsMod && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, compact: true }), rec && /* @__PURE__ */ React.createElement(ScoreBadge, { rec }), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { padding: "3px 8px", borderRadius: 7, background: isLocked ? "var(--gold-soft)" : "var(--okbg)", color: isLocked ? "var(--gold)" : "var(--okc)", border: isLocked ? "1px solid var(--gold-border)" : "1px solid rgba(5,150,105,0.28)", fontSize: "0.74rem", fontWeight: 900 } }, isLocked ? "PRO" : v.level || "B1"))
      );
    })), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onClose, className: "auth-btn secondary" }, t("close_btn", userLang))));
  }
  function detectInitialLang() {
    try {
      const saved = localStorage.getItem("tz_lang");
      if (saved && LANGS.some((l) => l.c === saved)) return saved;
      const nav = (navigator.language || "ar").toLowerCase().split("-")[0];
      if (LANGS.some((l) => l.c === nav)) return nav;
    } catch {
    }
    return "ma";
  }
  function detectPlatformEnv() {
    const isCapacitor = Boolean(
      window.Capacitor && (typeof window.Capacitor.isNativePlatform === "function" ? window.Capacitor.isNativePlatform() : window.Capacitor.platform === "android" || window.Capacitor.platform === "ios")
    ) || Boolean(window.HuaweiIAP);
    const isStandalonePWA = window.matchMedia && (window.matchMedia("(display-mode: standalone)").matches || window.matchMedia("(display-mode: window-controls-overlay)").matches) || window.navigator.standalone === true;
    const ua = navigator.userAgent || "";
    const isIOS = /iPhone|iPad|iPod/i.test(ua);
    const isAndroid = /Android/i.test(ua);
    let platformName = "desktop_pwa";
    if (isCapacitor) platformName = "android_huawei";
    else if (isIOS) platformName = "ios_pwa";
    else if (isAndroid) platformName = "web_pwa";
    return { isCapacitor, isStandalonePWA, isInstalled: isCapacitor || isStandalonePWA, isIOS, isAndroid, platformName };
  }
  function triggerBlobDownload(filename, content, mimeType) {
    try {
      const blob = new Blob([content], { type: mimeType || "application/octet-stream" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => {
        try {
          URL.revokeObjectURL(url);
        } catch {
        }
      }, 2500);
      return true;
    } catch {
      return false;
    }
  }
  async function triggerDirectPlatformInstall(platform, userLang, onStatus) {
    const appUrl = window.location.origin + window.location.pathname;
    const setStatus = (msg) => {
      if (onStatus) onStatus(msg);
    };
    try {
      const st = readProgressStore();
      st.appInstalled = true;
      st.remindersEnabled = true;
      writeProgressStore(st);
      scheduleDailySystemReminder(userLang);
      if ("Notification" in window && Notification.permission === "default") {
        Notification.requestPermission().then((perm) => {
          if (perm === "granted") scheduleDailySystemReminder(userLang);
        }).catch(() => {
        });
      }
    } catch {
    }
    if (platform === "android" && ANDROID_APK_URL) {
      const a = document.createElement("a");
      a.href = ANDROID_APK_URL;
      a.download = "Deutshflix.apk";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setStatus(t("installing_now", userLang));
      return;
    }
    if (platform === "ios" && IOS_APPSTORE_URL) {
      const a = document.createElement("a");
      a.href = IOS_APPSTORE_URL;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return;
    }
    if (platform === "windows" && WINDOWS_INSTALLER_URL) {
      const a = document.createElement("a");
      a.href = WINDOWS_INSTALLER_URL;
      a.download = "Deutshflix-Setup.exe";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setStatus(t("installing_now", userLang));
      return;
    }
    const promptEvt = window.__DEFERRED_INSTALL_PROMPT;
    if (promptEvt && typeof promptEvt.prompt === "function" && (platform === "android" || platform === "windows")) {
      try {
        setStatus(t("installing_now", userLang));
        await promptEvt.prompt();
        const choice = await promptEvt.userChoice;
        window.__DEFERRED_INSTALL_PROMPT = null;
        if (choice?.outcome === "accepted") {
          setStatus(t("install_success_msg", userLang));
          return;
        }
      } catch {
      }
    }
    if (platform === "ios") {
      if (navigator.share) {
        try {
          await navigator.share({ title: "Deutshflix", text: "Deutshflix B1 & B2 App", url: appUrl });
          setStatus(t("ios_share_note", userLang));
          return;
        } catch {
        }
      }
      const iosShortcutHtml = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${appUrl}"><title>Deutshflix</title></head><body><script>location.replace(${JSON.stringify(appUrl)});<\/script></body></html>`;
      triggerBlobDownload("Deutshflix-iPhone.html", iosShortcutHtml, "text/html;charset=utf-8");
      setStatus(t("install_fallback_note", userLang));
      return;
    }
    if (platform === "windows") {
      const winUrlFile = `[InternetShortcut]\r
URL=${appUrl}\r
IconIndex=0\r
`;
      triggerBlobDownload("Deutshflix.url", winUrlFile, "application/internet-shortcut;charset=utf-8");
      setStatus(t("install_fallback_note", userLang));
      return;
    }
    const androidShortcutHtml = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url=${appUrl}"><title>Deutshflix</title></head><body><script>location.replace(${JSON.stringify(appUrl)});<\/script></body></html>`;
    triggerBlobDownload("Deutshflix-Android.html", androidShortcutHtml, "text/html;charset=utf-8");
    setStatus(t("install_fallback_note", userLang));
  }
  function pureSha256Hex(str) {
    let h1 = 3735928559, h2 = 1103547991, h3 = 2654435769, h4 = 2246822507;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
      h3 = Math.imul(h3 ^ ch << 3, 2246822519);
      h4 = Math.imul(h4 ^ ch >> 1, 3266489917);
    }
    return [h1, h2, h3, h4].map((v) => (v >>> 0).toString(16).padStart(8, "0")).join("");
  }
  async function getAudioStackSig() {
    try {
      const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      if (!OAC) return "no-oac";
      const ctx = new OAC(1, 512, 44100);
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(1e3, 0);
      const comp = ctx.createDynamicsCompressor();
      osc.connect(comp);
      comp.connect(ctx.destination);
      osc.start(0);
      const buf = await ctx.startRendering();
      const data = buf.getChannelData(0);
      let sum = 0;
      for (let i = 100; i < 450; i++) sum += Math.abs(data[i]);
      return sum.toFixed(6);
    } catch {
      return "oac-err";
    }
  }
  async function getDeviceFingerprint(isCapacitor) {
    try {
      if (isCapacitor && window.Capacitor?.Plugins?.Device?.getId) {
        const info = await window.Capacitor.Plugins.Device.getId();
        if (info?.identifier) return "cap_" + info.identifier;
      }
    } catch {
    }
    let canvasSig = "";
    try {
      const c = document.createElement("canvas");
      c.width = 240;
      c.height = 50;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#f60";
      ctx.fillRect(10, 5, 62, 20);
      ctx.fillStyle = "#069";
      ctx.font = "14px Arial";
      ctx.fillText("sprachGo_HW_FP_2026", 6, 30);
      ctx.strokeStyle = "rgba(16,185,129,0.7)";
      ctx.beginPath();
      ctx.arc(180, 25, 14, 0, Math.PI * 1.5);
      ctx.stroke();
      canvasSig = c.toDataURL().slice(-72);
    } catch {
    }
    let webglSig = "";
    try {
      const glc = document.createElement("canvas");
      const gl = glc.getContext("webgl") || glc.getContext("experimental-webgl");
      if (gl) {
        const dbg = gl.getExtension("WEBGL_debug_renderer_info");
        const v = dbg ? gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) : gl.getParameter(gl.VENDOR);
        const r = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
        webglSig = `${v || ""}|${r || ""}|${gl.getParameter(gl.MAX_TEXTURE_SIZE) || ""}`;
      }
    } catch {
    }
    const audioSig = await getAudioStackSig();
    const raw = [
      navigator.platform || "",
      screen.width + "x" + screen.height + "x" + screen.colorDepth + "x" + (window.devicePixelRatio || 1),
      Intl.DateTimeFormat().resolvedOptions().timeZone || "",
      navigator.hardwareConcurrency || 0,
      navigator.deviceMemory || 0,
      navigator.maxTouchPoints || 0,
      webglSig,
      canvasSig,
      audioSig
    ].join("|");
    let fp = "";
    try {
      if (crypto?.subtle) {
        const buf = new TextEncoder().encode(raw);
        const hash = await crypto.subtle.digest("SHA-256", buf);
        fp = "hw_" + Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 44);
      }
    } catch {
    }
    if (!fp) fp = "hw_" + pureSha256Hex(raw);
    try {
      localStorage.setItem("tz_device_fp", fp);
    } catch {
    }
    return fp;
  }
  var IDB_NAME = "tz_content_cache";
  var IDB_STORE = "bundles";
  var __FREE_SAHLA_SNAPSHOT = null;
  function cloneDataSafe(val) {
    try {
      return JSON.parse(JSON.stringify(val));
    } catch {
      return {};
    }
  }
  function capFreeSahlaData(raw) {
    const src = cloneDataSafe(raw || {});
    const cap = (arr) => Array.isArray(arr) ? arr.slice(0, FREE_PREVIEW_LIMIT) : [];
    for (const lv of ["b1", "b2"]) {
      if (!src[lv]) continue;
      if (src[lv].lesen) {
        for (const k of ["teil1", "teil2", "teil3", "sprach1", "sprach2"]) {
          if (Array.isArray(src[lv].lesen[k])) src[lv].lesen[k] = cap(src[lv].lesen[k]);
        }
      }
      if (src[lv].horen) {
        for (const k of ["teil1", "teil2", "teil3"]) {
          if (Array.isArray(src[lv].horen[k])) {
            src[lv].horen[k] = cap(src[lv].horen[k]);
          }
        }
        if (src[lv].horen.codes) {
          if (lv === "b1") {
            if (!Array.isArray(src[lv].horen.codes.teil1?.items) || src[lv].horen.codes.teil1.items.length === 0) {
              delete src[lv].horen.codes.teil1;
            }
            if (!Array.isArray(src[lv].horen.codes.teil3?.items) || src[lv].horen.codes.teil3.items.length === 0) {
              delete src[lv].horen.codes.teil3;
            }
          }
          if (Array.isArray(src[lv].horen.codes.teil2)) {
            src[lv].horen.codes.teil2 = cap(src[lv].horen.codes.teil2);
          }
          if (Array.isArray(src[lv].horen.codes.teil3?.items)) {
            src[lv].horen.codes.teil3.items = cap(src[lv].horen.codes.teil3.items);
          }
        }
      }
      if (Array.isArray(src[lv].schreiben)) {
        src[lv].schreiben = cap(src[lv].schreiben);
      }
      if (src[lv].sprechen) {
        if (lv === "b1") {
          src[lv].sprechen.teil1 = [];
        }
        for (const k of lv === "b1" ? ["teil2", "teil3"] : ["teil1", "teil2", "teil3"]) {
          if (Array.isArray(src[lv].sprechen[k])) src[lv].sprechen[k] = cap(src[lv].sprechen[k]);
        }
      }
    }
    return src;
  }
  function snapshotFreeDataOnce() {
    if (!__FREE_SAHLA_SNAPSHOT && window.SAHLA_DATA) {
      __FREE_SAHLA_SNAPSHOT = capFreeSahlaData(window.SAHLA_DATA);
    }
  }
  function resetToFreeDataOnly() {
    window.__ALLOW_PRO_MERGE = false;
    if (__FREE_SAHLA_SNAPSHOT) {
      window.SAHLA_DATA = cloneDataSafe(__FREE_SAHLA_SNAPSHOT);
    } else if (window.SAHLA_DATA) {
      window.SAHLA_DATA = capFreeSahlaData(window.SAHLA_DATA);
    }
  }
  function openCacheDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error("NO_IDB"));
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async function clearLockedIdbCache() {
    try {
      if (!window.indexedDB) return;
      try {
        const db = await openCacheDB();
        await new Promise((resolve) => {
          const tx = db.transaction(IDB_STORE, "readwrite");
          tx.objectStore(IDB_STORE).clear();
          tx.oncomplete = () => {
            try {
              db.close();
            } catch {
            }
            resolve(true);
          };
          tx.onerror = () => {
            try {
              db.close();
            } catch {
            }
            resolve(false);
          };
        });
      } catch {
      }
      await new Promise((resolve) => {
        const delReq = indexedDB.deleteDatabase(IDB_NAME);
        delReq.onsuccess = () => resolve(true);
        delReq.onerror = () => resolve(false);
        delReq.onblocked = () => resolve(false);
      });
    } catch {
    }
  }
  async function idbGetBundle(key) {
    if (!window.__ALLOW_PRO_MERGE) return null;
    try {
      const db = await openCacheDB();
      return await new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = () => {
          try {
            db.close();
          } catch {
          }
          resolve(req.result || null);
        };
        req.onerror = () => {
          try {
            db.close();
          } catch {
          }
          resolve(null);
        };
      });
    } catch {
      return null;
    }
  }
  async function idbSetBundle(key, value) {
    if (!window.__ALLOW_PRO_MERGE) return;
    try {
      const db = await openCacheDB();
      await new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(value, key);
        tx.oncomplete = () => {
          try {
            db.close();
          } catch {
          }
          resolve(true);
        };
        tx.onerror = () => {
          try {
            db.close();
          } catch {
          }
          resolve(false);
        };
      });
    } catch {
    }
  }
  function mergeLockedBundleIntoMemory(bundlePath, payload) {
    if (!window.__ALLOW_PRO_MERGE) return;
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
    if (bundlePath === "b1_lesen.json" || bundlePath === "b2_lesen.json") {
      const lvl = bundlePath.startsWith("b1") ? "b1" : "b2";
      window.SAHLA_DATA[lvl] = window.SAHLA_DATA[lvl] || {};
      window.SAHLA_DATA[lvl].lesen = window.SAHLA_DATA[lvl].lesen || {};
      for (const k of ["teil1", "teil2", "teil3", "sprach1", "sprach2"]) {
        window.SAHLA_DATA[lvl].lesen[k] = mergeArr(window.SAHLA_DATA[lvl].lesen[k], data[k]);
      }
    } else if (bundlePath === "b1_horen.json" || bundlePath === "b2_horen.json") {
      const lvl = bundlePath.startsWith("b1") ? "b1" : "b2";
      window.SAHLA_DATA[lvl] = window.SAHLA_DATA[lvl] || {};
      window.SAHLA_DATA[lvl].horen = window.SAHLA_DATA[lvl].horen || {};
      for (const k of ["teil1", "teil2", "teil3"]) {
        window.SAHLA_DATA[lvl].horen[k] = mergeArr(window.SAHLA_DATA[lvl].horen[k], data[k]);
      }
      if (data.codes) {
        window.SAHLA_DATA[lvl].horen.codes = window.SAHLA_DATA[lvl].horen.codes || {};
        window.SAHLA_DATA[lvl].horen.codes.teil2 = mergeArr(window.SAHLA_DATA[lvl].horen.codes.teil2, data.codes.teil2);
        if (data.codes.teil3Items && data.codes.teil3Items.length > 0) {
          window.SAHLA_DATA[lvl].horen.codes.teil3 = window.SAHLA_DATA[lvl].horen.codes.teil3 || { items: [] };
          window.SAHLA_DATA[lvl].horen.codes.teil3.items = mergeArr(window.SAHLA_DATA[lvl].horen.codes.teil3.items, data.codes.teil3Items);
        }
      }
    } else if (bundlePath === "b1_schreiben.json" || bundlePath === "b2_schreiben.json") {
      const lvl = bundlePath.startsWith("b1") ? "b1" : "b2";
      window.SAHLA_DATA[lvl] = window.SAHLA_DATA[lvl] || {};
      window.SAHLA_DATA[lvl].schreiben = mergeArr(window.SAHLA_DATA[lvl].schreiben, data);
    } else if (bundlePath === "b1_sprechen.json" || bundlePath === "b2_sprechen.json") {
      const lvl = bundlePath.startsWith("b1") ? "b1" : "b2";
      window.SAHLA_DATA[lvl] = window.SAHLA_DATA[lvl] || {};
      window.SAHLA_DATA[lvl].sprechen = window.SAHLA_DATA[lvl].sprechen || {};
      if (lvl === "b1") window.SAHLA_DATA[lvl].sprechen.teil1 = [];
      for (const k of lvl === "b1" ? ["teil2", "teil3"] : ["teil1", "teil2", "teil3"]) {
        window.SAHLA_DATA[lvl].sprechen[k] = mergeArr(window.SAHLA_DATA[lvl].sprechen[k], data[k]);
      }
    }
  }
  var TRANS_CACHE = {};
  var TRANS_INFLIGHT = /* @__PURE__ */ new Map();
  var TRANS_TTL_MS = 30 * 86400 * 1e3;
  var TRANS_QUEUE = [];
  var transActive = 0;
  function runNextTrans() {
    while (transActive < 8 && TRANS_QUEUE.length > 0) {
      const job = TRANS_QUEUE.shift();
      transActive++;
      job().finally(() => {
        transActive--;
        runNextTrans();
      });
    }
  }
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
      const raw = localStorage.getItem("tz_tr_" + key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.v && (!parsed.exp || parsed.exp > Date.now())) {
        TRANS_CACHE[key] = parsed.v;
        return parsed.v;
      }
      localStorage.removeItem("tz_tr_" + key);
    } catch {
    }
    return null;
  }
  function setCachedTranslation(key, val) {
    TRANS_CACHE[key] = val;
    try {
      localStorage.setItem("tz_tr_" + key, JSON.stringify({ v: val, exp: Date.now() + TRANS_TTL_MS }));
    } catch {
    }
  }
  function fetchTranslationQueued(text, targetLang) {
    const key = `${targetLang}_${hashTransText(text)}`;
    const cached = getCachedTranslation(key);
    if (cached) return Promise.resolve(cached);
    if (TRANS_INFLIGHT.has(key)) return TRANS_INFLIGHT.get(key);
    const p = new Promise((resolve) => {
      TRANS_QUEUE.push(
        () => fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`).then((r) => r.json()).then((data) => {
          const res = data?.[0] ? data[0].map((item) => item[0]).join("") : text;
          if (res) setCachedTranslation(key, res);
          resolve(res || text);
        }).catch(() => resolve(text)).finally(() => TRANS_INFLIGHT.delete(key))
      );
      runNextTrans();
    });
    TRANS_INFLIGHT.set(key, p);
    return p;
  }
  var AutoTrans = React.memo(function AutoTrans2({ text, lang, forceTranslateArabic }) {
    const targetLang = lang === "ma" ? "ar" : lang;
    const str = String(text || "");
    const textIsArabic = hasArabicChars(str);
    const shouldSkip = !str || targetLang === "de" && !textIsArabic || (lang === "ar" || lang === "ma") && textIsArabic && !forceTranslateArabic;
    const cacheKey = str ? `${targetLang}_${hashTransText(str)}` : "";
    const [result, setResult] = useState(() => shouldSkip ? str : getCachedTranslation(cacheKey) || (textIsArabic && targetLang !== "ar" ? "..." : str));
    useEffect(() => {
      if (shouldSkip) {
        setResult(str);
        return;
      }
      const cached = getCachedTranslation(cacheKey);
      if (cached) {
        setResult(cached);
        return;
      }
      let alive = true;
      fetchTranslationQueued(str, targetLang).then((res) => {
        if (alive && res) setResult(res);
      });
      return () => {
        alive = false;
      };
    }, [str, targetLang, cacheKey, shouldSkip]);
    return /* @__PURE__ */ React.createElement("span", null, result);
  });
  var LessonTitle = React.memo(function LessonTitle2({ title, lang }) {
    const raw = String(title || "");
    if (!raw) return null;
    if (!hasArabicChars(raw)) return /* @__PURE__ */ React.createElement("span", null, raw);
    if (lang === "ar" || lang === "ma") return /* @__PURE__ */ React.createElement("span", null, raw);
    const m = raw.match(/^([A-Za-z0-9ÄÖÜäöüß\s\-/:.&,+]+?)\s*\(([^)]*[\u0600-\u06FF][^)]*)\)\s*$/);
    if (m) {
      const mainPart = m[1].trim();
      const arPart = m[2].trim();
      if (lang === "de") return /* @__PURE__ */ React.createElement("span", null, mainPart);
      return /* @__PURE__ */ React.createElement("span", null, mainPart, " (", /* @__PURE__ */ React.createElement(AutoTrans, { text: arPart, lang }), ")");
    }
    return /* @__PURE__ */ React.createElement(AutoTrans, { text: raw, lang });
  });
  var SmartTrans = React.memo(function SmartTrans2({ obj, lang }) {
    if (!obj) return null;
    if (typeof obj === "string") return /* @__PURE__ */ React.createElement(AutoTrans, { text: obj, lang });
    if (lang === "ma" && obj.ma) return /* @__PURE__ */ React.createElement("span", null, obj.ma);
    if ((lang === "ar" || lang === "ma") && (obj.ar || obj.summaryAr || obj.summary || obj.explain)) {
      return /* @__PURE__ */ React.createElement("span", null, obj.ar || obj.summaryAr || obj.summary || obj.explain);
    }
    const sourceDe = obj.de || obj.q || obj.text || obj.answer || "";
    if (sourceDe) return /* @__PURE__ */ React.createElement(AutoTrans, { text: sourceDe, lang });
    const sourceAr = obj.ar || obj.summaryAr || obj.summary || obj.explain || "";
    return /* @__PURE__ */ React.createElement(AutoTrans, { text: sourceAr, lang });
  });
  var Icon = {
    Book: ({ c = "currentColor", s = 20 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20" }), /* @__PURE__ */ React.createElement("path", { d: "M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" })),
    Headphones: ({ c = "currentColor", s = 20 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M3 18v-6a9 9 0 0 1 18 0v6" }), /* @__PURE__ */ React.createElement("path", { d: "M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" })),
    Edit: ({ c = "currentColor", s = 20 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M12 20h9" }), /* @__PURE__ */ React.createElement("path", { d: "M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" })),
    Mic: ({ c = "currentColor", s = 20 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" }), /* @__PURE__ */ React.createElement("path", { d: "M19 10v2a7 7 0 0 1-14 0v-2" }), /* @__PURE__ */ React.createElement("line", { x1: "12", x2: "12", y1: "19", y2: "22" })),
    Grad: ({ c = "currentColor", s = 20 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M22 10v6M2 10l10-5 10 5-10 5z" }), /* @__PURE__ */ React.createElement("path", { d: "M6 12v5c3 3 9 3 12 0v-5" })),
    Moon: ({ c = "currentColor", s = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" })),
    Sun: ({ c = "currentColor", s = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "5" }), /* @__PURE__ */ React.createElement("path", { d: "M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" })),
    Gear: ({ c = "currentColor", s = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "3" }), /* @__PURE__ */ React.createElement("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" })),
    Play: ({ c = "currentColor", s = 20 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: c }, /* @__PURE__ */ React.createElement("path", { d: "M8 5v14l11-7z" })),
    Pause: ({ c = "currentColor", s = 20 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: c }, /* @__PURE__ */ React.createElement("rect", { x: "6", y: "5", width: "4", height: "14", rx: "1" }), /* @__PURE__ */ React.createElement("rect", { x: "14", y: "5", width: "4", height: "14", rx: "1" })),
    Left: ({ c = "currentColor", s = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M15 18l-6-6 6-6" })),
    Right: ({ c = "currentColor", s = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M9 18l6-6-6-6" })),
    Lock: ({ c = "currentColor", s = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2" }), /* @__PURE__ */ React.createElement("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })),
    Crown: ({ c = "currentColor", s = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M2 18h20" }), /* @__PURE__ */ React.createElement("path", { d: "M4 18 2 7l5 4 5-7 5 7 5-4-2 11Z" })),
    Download: ({ c = "currentColor", s = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }), /* @__PURE__ */ React.createElement("polyline", { points: "7 10 12 15 17 10" }), /* @__PURE__ */ React.createElement("line", { x1: "12", y1: "15", x2: "12", y2: "3" })),
    Eye: ({ c = "currentColor", s = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" }), /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "3" })),
    EyeOff: ({ c = "currentColor", s = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" }), /* @__PURE__ */ React.createElement("line", { x1: "1", y1: "1", x2: "23", y2: "23" })),
    Translate: ({ c = "currentColor", s = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M5 8l6 6" }), /* @__PURE__ */ React.createElement("path", { d: "M4 14l6-6 2-3" }), /* @__PURE__ */ React.createElement("path", { d: "M2 5h12" }), /* @__PURE__ */ React.createElement("path", { d: "M7 2h1" }), /* @__PURE__ */ React.createElement("path", { d: "M22 22l-5-10-5 10" }), /* @__PURE__ */ React.createElement("path", { d: "M14 18h6" })),
    X: ({ c = "currentColor", s = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }), /* @__PURE__ */ React.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" })),
    Check: ({ c = "currentColor", s = 16 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("polyline", { points: "20 6 9 17 4 12" })),
    Clock: ({ c = "currentColor", s = 16 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "10" }), /* @__PURE__ */ React.createElement("polyline", { points: "12 6 12 12 16 14" })),
    Share: ({ c = "currentColor", s = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" }), /* @__PURE__ */ React.createElement("polyline", { points: "16 6 12 2 8 6" }), /* @__PURE__ */ React.createElement("line", { x1: "12", y1: "2", x2: "12", y2: "15" })),
    Shield: ({ c = "currentColor", s = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" })),
    Spark: ({ c = "currentColor", s = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" })),
    Copy: ({ c = "currentColor", s = 16 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2" }), /* @__PURE__ */ React.createElement("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })),
    Print: ({ c = "currentColor", s = 16 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("polyline", { points: "6 9 6 2 18 2 18 9" }), /* @__PURE__ */ React.createElement("path", { d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" }), /* @__PURE__ */ React.createElement("rect", { x: "6", y: "14", width: "12", height: "8" })),
    Expand: ({ c = "currentColor", s = 16 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("polyline", { points: "15 3 21 3 21 9" }), /* @__PURE__ */ React.createElement("polyline", { points: "9 21 3 21 3 15" }), /* @__PURE__ */ React.createElement("line", { x1: "21", y1: "3", x2: "14", y2: "10" }), /* @__PURE__ */ React.createElement("line", { x1: "3", y1: "21", x2: "10", y2: "14" })),
    Phone: ({ c = "currentColor", s = 20 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("rect", { x: "5", y: "2", width: "14", height: "20", rx: "2" }), /* @__PURE__ */ React.createElement("line", { x1: "12", y1: "18", x2: "12.01", y2: "18" })),
    Monitor: ({ c = "currentColor", s = 20 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("rect", { x: "2", y: "3", width: "20", height: "14", rx: "2" }), /* @__PURE__ */ React.createElement("line", { x1: "8", y1: "21", x2: "16", y2: "21" }), /* @__PURE__ */ React.createElement("line", { x1: "12", y1: "17", x2: "12", y2: "21" })),
    ChevronDown: ({ c = "currentColor", s = 16 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("polyline", { points: "6 9 12 15 18 9" })),
    Android: ({ c = "currentColor", s = 22 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: c }, /* @__PURE__ */ React.createElement("path", { d: "M17.523 15.341a1.003 1.003 0 0 1-1.003-1.003c0-.553.45-1.003 1.003-1.003s1.003.45 1.003 1.003a1.003 1.003 0 0 1-1.003 1.003m-11.046 0a1.003 1.003 0 0 1-1.003-1.003c0-.553.45-1.003 1.003-1.003s1.003.45 1.003 1.003a1.003 1.003 0 0 1-1.003 1.003m11.405-6.02 1.997-3.459a.416.416 0 1 0-.721-.416l-2.022 3.503A12.14 12.14 0 0 0 12 7.826c-1.855 0-3.61.416-5.136 1.123L4.842 5.446a.416.416 0 1 0-.721.416l1.997 3.459C2.688 11.186.343 14.658 0 18.761h24c-.343-4.103-2.688-7.575-6.118-9.44" })),
    Apple: ({ c = "currentColor", s = 22 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: c }, /* @__PURE__ */ React.createElement("path", { d: "M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" })),
    Windows: ({ c = "currentColor", s = 20 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: c }, /* @__PURE__ */ React.createElement("path", { d: "M3 5.45 10.94 4.3v7.23H3V5.45zm0 13.1 7.94 1.15V12.5H3v6.05zM11.9 4.15 21 2.8v8.73h-9.1V4.15zm0 15.7L21 21.2V12.5h-9.1v7.35z" })),
    LogOut: ({ c = "currentColor", s = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }), /* @__PURE__ */ React.createElement("polyline", { points: "16 17 21 12 16 7" }), /* @__PURE__ */ React.createElement("line", { x1: "21", y1: "12", x2: "9", y2: "12" })),
    Bell: ({ c = "currentColor", s = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" }), /* @__PURE__ */ React.createElement("path", { d: "M13.73 21a2 2 0 0 1-3.46 0" })),
    Highlighter: ({ c = "currentColor", s = 16 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "m9 11-6 6v3h9l3-3" }), /* @__PURE__ */ React.createElement("path", { d: "m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4" })),
    Shuffle: ({ c = "currentColor", s = 16 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("polyline", { points: "16 3 21 3 21 8" }), /* @__PURE__ */ React.createElement("line", { x1: "4", y1: "20", x2: "21", y2: "3" }), /* @__PURE__ */ React.createElement("polyline", { points: "21 16 21 21 16 21" }), /* @__PURE__ */ React.createElement("line", { x1: "15", y1: "15", x2: "21", y2: "21" }), /* @__PURE__ */ React.createElement("line", { x1: "4", y1: "4", x2: "9", y2: "9" })),
    List: ({ c = "currentColor", s = 16 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("rect", { x: "3", y: "3", width: "7", height: "7", rx: "1" }), /* @__PURE__ */ React.createElement("rect", { x: "3", y: "14", width: "7", height: "7", rx: "1" }), /* @__PURE__ */ React.createElement("line", { x1: "14", y1: "4", x2: "21", y2: "4" }), /* @__PURE__ */ React.createElement("line", { x1: "14", y1: "9", x2: "21", y2: "9" }), /* @__PURE__ */ React.createElement("line", { x1: "14", y1: "15", x2: "21", y2: "15" }), /* @__PURE__ */ React.createElement("line", { x1: "14", y1: "20", x2: "21", y2: "20" })),
    Layers: ({ c = "currentColor", s = 15 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("rect", { x: "9", y: "9", width: "11", height: "11", rx: "2" }), /* @__PURE__ */ React.createElement("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })),
    Sort: ({ c = "currentColor", s = 16 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M7 15V4m0 0L4 7m3-3 3 3" }), /* @__PURE__ */ React.createElement("path", { d: "M17 9v11m0 0-3-3m3 3 3-3" })),
    ArrowUp: ({ c = "currentColor", s = 15 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M12 19V5" }), /* @__PURE__ */ React.createElement("path", { d: "m5 12 7-7 7 7" })),
    ArrowDown: ({ c = "currentColor", s = 15 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M12 5v14" }), /* @__PURE__ */ React.createElement("path", { d: "m19 12-7 7-7-7" })),
    Grip: ({ c = "currentColor", s = 15 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("circle", { cx: "9", cy: "5", r: "1" }), /* @__PURE__ */ React.createElement("circle", { cx: "9", cy: "12", r: "1" }), /* @__PURE__ */ React.createElement("circle", { cx: "9", cy: "19", r: "1" }), /* @__PURE__ */ React.createElement("circle", { cx: "15", cy: "5", r: "1" }), /* @__PURE__ */ React.createElement("circle", { cx: "15", cy: "12", r: "1" }), /* @__PURE__ */ React.createElement("circle", { cx: "15", cy: "19", r: "1" })),
    Trophy: ({ c = "currentColor", s = 17 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6" }), /* @__PURE__ */ React.createElement("path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18" }), /* @__PURE__ */ React.createElement("path", { d: "M4 22h16" }), /* @__PURE__ */ React.createElement("path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" }), /* @__PURE__ */ React.createElement("path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" }), /* @__PURE__ */ React.createElement("path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z" })),
    RotateCcw: ({ c = "currentColor", s = 16 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }), /* @__PURE__ */ React.createElement("path", { d: "M3 3v5h5" })),
    XCircle: ({ c = "currentColor", s = 15 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.1", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "10" }), /* @__PURE__ */ React.createElement("path", { d: "m15 9-6 6" }), /* @__PURE__ */ React.createElement("path", { d: "m9 9 6 6" })),
    Send: ({ c = "currentColor", s = 16 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("line", { x1: "22", y1: "2", x2: "11", y2: "13" }), /* @__PURE__ */ React.createElement("polygon", { points: "22 2 15 22 11 13 2 9 22 2" })),
    Key: ({ c = "currentColor", s = 16 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("circle", { cx: "7.5", cy: "15.5", r: "5.5" }), /* @__PURE__ */ React.createElement("path", { d: "m21 2-9.6 9.6" }), /* @__PURE__ */ React.createElement("path", { d: "m15.5 7.5 3 3L22 7l-3-3" })),
    Volume: ({ c = "currentColor", s = 17 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("polygon", { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }), /* @__PURE__ */ React.createElement("path", { d: "M15.54 8.46a5 5 0 0 1 0 7.07" }), /* @__PURE__ */ React.createElement("path", { d: "M19.07 4.93a10 10 0 0 1 0 14.14" })),
    Users: ({ c = "currentColor", s = 17 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }), /* @__PURE__ */ React.createElement("circle", { cx: "9", cy: "7", r: "4" }), /* @__PURE__ */ React.createElement("path", { d: "M22 21v-2a4 4 0 0 0-3-3.87" }), /* @__PURE__ */ React.createElement("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" })),
    MicOff: ({ c = "currentColor", s = 17 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("line", { x1: "2", y1: "2", x2: "22", y2: "22" }), /* @__PURE__ */ React.createElement("path", { d: "M18.89 13.23A7.12 7.12 0 0 0 19 12v-2" }), /* @__PURE__ */ React.createElement("path", { d: "M5 10v2a7 7 0 0 0 12 5" }), /* @__PURE__ */ React.createElement("path", { d: "M15 9.34V5a3 3 0 0 0-5.68-1.33" }), /* @__PURE__ */ React.createElement("path", { d: "M9 9v3a3 3 0 0 0 5.12 2.12" }), /* @__PURE__ */ React.createElement("line", { x1: "12", y1: "19", x2: "12", y2: "22" })),
    PhoneCall: ({ c = "currentColor", s = 17 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" })),
    Trash: ({ c = "currentColor", s = 15 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("polyline", { points: "3 6 5 6 21 6" }), /* @__PURE__ */ React.createElement("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }), /* @__PURE__ */ React.createElement("line", { x1: "10", y1: "11", x2: "10", y2: "17" }), /* @__PURE__ */ React.createElement("line", { x1: "14", y1: "11", x2: "14", y2: "17" })),
    Search: ({ c = "currentColor", s = 16 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("circle", { cx: "11", cy: "11", r: "8" }), /* @__PURE__ */ React.createElement("line", { x1: "21", y1: "21", x2: "16.65", y2: "16.65" })),
    Ban: ({ c = "currentColor", s = 15 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "10" }), /* @__PURE__ */ React.createElement("line", { x1: "4.93", y1: "4.93", x2: "19.07", y2: "19.07" })),
    UserCheck: ({ c = "currentColor", s = 16 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" }), /* @__PURE__ */ React.createElement("circle", { cx: "8.5", cy: "7", r: "4" }), /* @__PURE__ */ React.createElement("polyline", { points: "17 11 19 13 23 9" })),
    UserX: ({ c = "currentColor", s = 16 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" }), /* @__PURE__ */ React.createElement("circle", { cx: "8.5", cy: "7", r: "4" }), /* @__PURE__ */ React.createElement("line", { x1: "18", y1: "8", x2: "23", y2: "13" }), /* @__PURE__ */ React.createElement("line", { x1: "23", y1: "8", x2: "18", y2: "13" })),
    Refresh: ({ c = "currentColor", s = 16 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("polyline", { points: "23 4 23 10 17 10" }), /* @__PURE__ */ React.createElement("polyline", { points: "1 20 1 14 7 14" }), /* @__PURE__ */ React.createElement("path", { d: "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" }))
  };
  var themeInk = (isB2) => isB2 ? "var(--b2-ink)" : "var(--primary-ink)";
  var themeSoft = (isB2) => isB2 ? "var(--b2-soft)" : "var(--primary-soft)";
  var LogoImage = ({ size = 44 }) => /* @__PURE__ */ React.createElement(
    "img",
    {
      src: "./icon-192.png",
      alt: "Deutshflix",
      width: size,
      height: size,
      style: {
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.24),
        objectFit: "cover",
        display: "block",
        flexShrink: 0,
        border: "1px solid var(--gold-border)",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)"
      }
    }
  );
  function LevelSwitcher({ level, onChange }) {
    if (!onChange) return null;
    const isB2 = level === "B2";
    return /* @__PURE__ */ React.createElement("div", { className: "level-switch", role: "tablist", "aria-label": "Level B1 B2" }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "level-switch-thumb",
        style: {
          transform: isB2 ? "translateX(100%)" : "translateX(0)",
          backgroundColor: isB2 ? "var(--b2)" : "var(--primary)"
        }
      }
    ), ["B1", "B2"].map((lv) => {
      const active = level === lv;
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: lv,
          type: "button",
          role: "tab",
          "aria-selected": active,
          onClick: () => {
            if (lv !== level) onChange(lv);
          },
          className: "level-switch-btn",
          style: {
            color: active ? lv === "B2" ? "var(--b2-ink)" : "var(--primary-ink)" : "var(--muted)"
          }
        },
        lv
      );
    }));
  }
  var DE_STOPWORDS = /* @__PURE__ */ new Set([
    "der",
    "die",
    "das",
    "ein",
    "eine",
    "einen",
    "einem",
    "einer",
    "eines",
    "und",
    "oder",
    "aber",
    "denn",
    "weil",
    "dass",
    "obwohl",
    "wenn",
    "als",
    "wie",
    "wo",
    "was",
    "wer",
    "welche",
    "welcher",
    "welches",
    "mit",
    "von",
    "zu",
    "zum",
    "zur",
    "in",
    "im",
    "an",
    "am",
    "auf",
    "aus",
    "bei",
    "beim",
    "für",
    "über",
    "unter",
    "vor",
    "nach",
    "seit",
    "bis",
    "durch",
    "gegen",
    "ohne",
    "um",
    "ist",
    "sind",
    "war",
    "waren",
    "sein",
    "hat",
    "haben",
    "hatte",
    "hatten",
    "wird",
    "werden",
    "wurde",
    "kann",
    "können",
    "muss",
    "müssen",
    "soll",
    "sollen",
    "will",
    "wollen",
    "möchte",
    "nicht",
    "kein",
    "keine",
    "keinen",
    "sehr",
    "mehr",
    "auch",
    "noch",
    "schon",
    "nur",
    "hier",
    "dort",
    "dann",
    "da",
    "ich",
    "du",
    "er",
    "sie",
    "es",
    "wir",
    "ihr",
    "man",
    "mich",
    "mir",
    "dich",
    "dir",
    "sich",
    "uns",
    "euch",
    "ihm",
    "ihn",
    "ihnen",
    "mein",
    "dein",
    "sein",
    "unser",
    "euer",
    "dieser",
    "diese",
    "dieses",
    "diesem",
    "diesen",
    "alle",
    "alles",
    "viel",
    "viele",
    "manche",
    "einige",
    "etwas",
    "nichts",
    "immer",
    "nie",
    "oft",
    "heute",
    "morgen"
  ]);
  var DE_SYNONYM_GROUPS = [
    ["kostenlos", "gratis", "umsonst", "kostenfrei", "frei", "nicht bezahlen", "ohne gebühr", "eintritt frei"],
    ["günstig", "preiswert", "billig", "nicht viel geld", "sparen", "ermäßigt", "rabatt", "sonderpreis", "angebot"],
    ["teuer", "kosten", "preis", "preise", "gebühr", "bezahlen", "tarif", "miete"],
    ["kind", "kinder", "nachwuchs", "jugend", "jugendliche", "schüler", "familie", "eltern", "baby", "kita"],
    ["arbeit", "beruf", "stelle", "job", "berufstätig", "angestellte", "mitarbeiter", "firma", "betrieb", "karriere"],
    ["computer", "edv", "laptop", "pc", "internet", "online", "digital", "technik", "software", "programmier"],
    ["auto", "wagen", "pkw", "verkehr", "stau", "autobahn", "parken", "führerschein", "elektro", "mobilität"],
    ["bahn", "zug", "bus", "u-bahn", "s-bahn", "nahverkehr", "öpnv", "ticket", "fahrkarte", "haltestelle", "linie"],
    ["wochenende", "samstag", "sonntag", "feiertag", "freizeit"],
    ["abend", "abends", "nacht", "nachts", "spät"],
    ["musik", "konzert", "gitarre", "klavier", "instrument", "band", "singen", "chor", "orchester"],
    ["essen", "restaurant", "café", "cafe", "kochen", "küche", "kuchen", "torte", "pralinen", "eis", "süß", "bäckerei", "konditor"],
    ["sport", "fitness", "training", "schwimmen", "fußball", "laufen", "fahrrad", "gesund", "bewegung"],
    ["gesundheit", "arzt", "medizin", "krank", "pflege", "therapie", "klinik", "krankenhaus"],
    ["lernen", "kurs", "unterricht", "schule", "studium", "ausbildung", "seminar", "workshop", "weiterbildung", "grundkenntnisse"],
    ["wohnung", "zimmer", "haus", "wohnen", "umzug", "möbel", "vermieten", "immobilien"],
    ["urlaub", "reise", "ferien", "hotel", "ausflug", "wanderung", "strand", "tour", "flug", "sehenswürdigkeit"],
    ["umwelt", "klima", "natur", "bio", "ökologisch", "energie", "recycl", "müll"],
    ["senioren", "älter", "alt", "rentner", "ruhestand"],
    ["tier", "tiere", "hund", "katze", "haustier", "zoo", "natur"]
  ];
  var DE_NEGATIVE_CUES = /\b(?:nicht|kein(?:e|en|er|es|em)?|ohne|nie(?:mals)?|weder|statt|leider|verboten|abgesagt|fällt aus)\b/i;
  function deNormalizeTokens(str) {
    return String(str || "").toLowerCase().replace(/[„“"'()[\].,!?;:/–—-]+/g, " ").split(/\s+/).map((w) => w.trim()).filter((w) => w.length >= 3 && !DE_STOPWORDS.has(w));
  }
  function deStem(w) {
    return String(w || "").toLowerCase().replace(/(?:ungen|heiten|keiten|schaften|lichen|ische|isch|ung|heit|keit|ern|en|er|es|em|te|st|e|s)$/i, "");
  }
  function tokenConceptScore(aTok, bTok) {
    if (!aTok || !bTok) return 0;
    if (aTok === bTok) return 3;
    const sa = deStem(aTok);
    const sb2 = deStem(bTok);
    if (sa.length >= 4 && sb2.length >= 4 && (sa === sb2 || aTok.includes(sb2) || bTok.includes(sa))) return 2.2;
    for (const grp of DE_SYNONYM_GROUPS) {
      const aHit = grp.some((term) => aTok.includes(term) || term.includes(aTok));
      const bHit = grp.some((term) => bTok.includes(term) || term.includes(bTok));
      if (aHit && bHit) return 1.8;
    }
    return 0;
  }
  function splitGermanClauses(text) {
    return String(text || "").split(/(?<=[.!?;:\n])\s+|,\s+(?=(?:weil|da|obwohl|damit|wenn|dass|aber|jedoch|sondern|und|denn|deshalb)\b)/i).map((s) => s.trim()).filter((s) => s.length >= 6);
  }
  function extractCorePhrases(sentence, queryTokens = []) {
    const words = String(sentence || "").trim().split(/\s+/);
    if (words.length <= 5) return [sentence.replace(/[.!?;:]+$/, "").trim()];
    const hits = [];
    for (let i = 0; i < words.length; i++) {
      const clean = words[i].toLowerCase().replace(/[^a-zäöüß0-9]/gi, "");
      if (!clean || DE_STOPWORDS.has(clean) && !DE_NEGATIVE_CUES.test(clean)) continue;
      let sc = 0;
      if (/^\d+/.test(clean)) sc += 2.5;
      if (/^[A-ZÄÖÜ]/.test(words[i]) && i > 0) sc += 1.2;
      if (DE_NEGATIVE_CUES.test(clean)) sc += 2;
      for (const qt of queryTokens) {
        sc += tokenConceptScore(clean, qt);
      }
      if (sc >= 1.5) hits.push({ idx: i, sc });
    }
    if (hits.length === 0) {
      const nouns = words.map((w) => w.replace(/^[„"'(]+|[.,!?;:"')]+$/g, "")).filter((w, i) => i > 0 && /^[A-ZÄÖÜ][a-zäöüß]{3,}$/.test(w) && !DE_STOPWORDS.has(w.toLowerCase()));
      return nouns.slice(0, 3);
    }
    hits.sort((a, b) => b.sc - a.sc);
    const chosen = [];
    const usedIdx = /* @__PURE__ */ new Set();
    for (const h of hits) {
      if (usedIdx.has(h.idx)) continue;
      let start = h.idx;
      let end = h.idx;
      if (start > 0 && /^(?:nicht|kein\w*|ohne|sehr|besonders|günstig\w*|viele?|wenig\w*|neu\w*|kostenlos\w*|am|im|für|mit|bei)$/i.test(words[start - 1])) {
        start -= 1;
      }
      if (end + 1 < words.length && (usedIdx.has(end + 1) || /^[A-ZÄÖÜa-zäöüß]{3,}$/.test(words[end + 1].replace(/[.,!?;:]/g, "")) && !DE_STOPWORDS.has(words[end + 1].toLowerCase().replace(/[.,!?;:]/g, "")))) {
        end += 1;
      }
      const phrase = words.slice(start, end + 1).join(" ").replace(/^[„"'(]+|[.,!?;:"')]+$/g, "").trim();
      if (phrase.length >= 4 && !chosen.includes(phrase)) {
        chosen.push(phrase);
        for (let k = start; k <= end; k++) usedIdx.add(k);
      }
      if (chosen.length >= 3) break;
    }
    return chosen;
  }
  function getSahlaEvidenceKeywordsForText(textDe, referenceTargets = []) {
    const refTokens = deNormalizeTokens(referenceTargets.join(" "));
    const clauses = splitGermanClauses(textDe);
    if (clauses.length === 0) return [];
    const scored = clauses.map((cl) => {
      const cTokens = deNormalizeTokens(cl);
      let score = 0;
      for (const ct of cTokens) {
        for (const rt of refTokens) {
          score += tokenConceptScore(ct, rt);
        }
      }
      return { cl, score };
    }).sort((a, b) => b.score - a.score);
    const out = [];
    for (const s of scored.slice(0, 2)) {
      if (s.score <= 0 && out.length > 0) break;
      extractCorePhrases(s.cl, refTokens).forEach((p) => {
        if (p && !out.includes(p)) out.push(p);
      });
    }
    return out.slice(0, 5);
  }
  function getSahlaOptionKeywords(optionDe) {
    const words = String(optionDe || "").trim().split(/\s+/);
    const res = [];
    let buf = [];
    for (let i = 0; i < words.length; i++) {
      const raw = words[i].replace(/^[„"'(]+|[.,!?;:"')]+$/g, "");
      const low = raw.toLowerCase();
      const keep = raw.length >= 4 && (!DE_STOPWORDS.has(low) || DE_NEGATIVE_CUES.test(low));
      if (keep) {
        buf.push(raw);
      } else {
        if (buf.length > 0) {
          res.push(buf.join(" "));
          buf = [];
        }
      }
    }
    if (buf.length > 0) res.push(buf.join(" "));
    return res.slice(0, 3);
  }
  function getSahlaSprachKeywords(sec) {
    const kws = /* @__PURE__ */ new Set();
    const txt = String(sec?.text || "");
    const gapRe = /([^\s.,!?;:]+(?:\s+[^\s.,!?;:]+)?)\s+(?:\.{3,}\s*|__)?\s*\((\d+)\)\s*(?:\.{3,}|__)?\s*([^\s.,!?;:]+(?:\s+[^\s.,!?;:]+)?)/g;
    let m;
    while ((m = gapRe.exec(txt)) !== null) {
      const before = (m[1] || "").replace(/[„"'()]/g, "").trim();
      const after = (m[3] || "").replace(/[„"'().,!?;:]/g, "").trim();
      if (before.length >= 4 && !/^\d+$/.test(before)) kws.add(before);
      if (after.length >= 4 && !/^\d+$/.test(after)) kws.add(after);
    }
    (sec?.items || []).forEach((it) => {
      const ex = String(it?.explain || it?.exp || "");
      const qMatches = ex.match(/[„"']([A-Za-zÄÖÜäöüß\s+-]{3,28})[“"']/g) || [];
      qMatches.forEach((qm) => {
        const clean = qm.replace(/[„“"']/g, "").trim();
        if (clean.length >= 3 && !clean.includes("...") && !DE_STOPWORDS.has(clean.toLowerCase())) {
          kws.add(clean);
        }
      });
    });
    return Array.from(kws).slice(0, 18);
  }
  function renderHighlightedText(text, keywords, enabled) {
    const str = String(text || "");
    if (!enabled || !Array.isArray(keywords) || keywords.length === 0) {
      return str;
    }
    const valid = Array.from(new Set(
      keywords.map((k) => String(k || "").trim()).filter((k) => k.length >= 3)
    )).sort((a, b) => b.length - a.length).slice(0, 16);
    if (valid.length === 0) return str;
    const escaped = valid.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const re = new RegExp(`(?<![A-Za-zÄÖÜäöüß])(${escaped.join("|")})(?![A-Za-zÄÖÜäöüß])`, "gi");
    const parts = str.split(re);
    if (parts.length <= 1) return str;
    return parts.map((part, idx) => {
      const isHit = valid.some((k) => k.toLowerCase() === part.toLowerCase());
      if (isHit) {
        return React.createElement("mark", { key: idx, className: "kw-mark" }, part);
      }
      return part;
    });
  }
  var UMLAUT_ASCII_MAP = [
    [/\bfur\b/g, "für"],
    [/\bFur\b/g, "Für"],
    [/\buber\b/g, "über"],
    [/\bUber\b/g, "Über"],
    [/\bmochte\b/g, "möchte"],
    [/\bMochte\b/g, "Möchte"],
    [/\bmochten\b/g, "möchten"],
    [/\bkonnen\b/g, "können"],
    [/\bkonnte\b/g, "könnte"],
    [/\bmussen\b/g, "müssen"],
    [/\bmusste\b/g, "müsste"],
    [/\bware\b/g, "wäre"],
    [/\bgrusse\b/gi, "Grüße"],
    [/\bgruesse\b/gi, "Grüße"],
    [/\bstrasse\b/gi, "Straße"],
    [/\bgross\b/g, "groß"],
    [/\bgrosse\b/g, "große"],
    [/\bweiss\b/g, "weiß"],
    [/\bheisst\b/g, "heißt"],
    [/\bverstandnis\b/gi, "Verständnis"],
    [/\bmoglich\b/g, "möglich"],
    [/\bnaturlich\b/g, "natürlich"],
    [/\bbeschaftigt\b/g, "beschäftigt"],
    [/\bpunktlich\b/g, "pünktlich"],
    [/\bwunsche\b/g, "wünsche"],
    [/\bfruher\b/g, "früher"],
    [/\bspater\b/g, "später"],
    [/\bgrosser\b/g, "größer"],
    [/\bglucklich\b/g, "glücklich"],
    [/\blosen\b/g, "lösen"],
    [/\bhoren\b/g, "hören"],
    [/\bprufung\b/gi, "Prüfung"],
    [/\bmit freundlichen grussen\b/gi, "Mit freundlichen Grüßen"]
  ];
  var COMMON_NOUNS_LOWER = [
    "problem",
    "thema",
    "meinung",
    "vorschlag",
    "erfahrung",
    "arbeit",
    "zeit",
    "geld",
    "kurs",
    "termin",
    "wohnung",
    "stadt",
    "land",
    "schule",
    "firma",
    "freunde",
    "freund",
    "familie",
    "urlaub",
    "reise",
    "gesundheit",
    "umwelt",
    "internet",
    "handy",
    "sprache",
    "deutschkurs",
    "prüfung",
    "brief",
    "antwort",
    "lösung",
    "vorteil",
    "nachteil",
    "grund",
    "beispiel",
    "frage",
    "idee",
    "möglichkeit",
    "information",
    "rechnung",
    "fehler",
    "service",
    "beschwerde",
    "vertrag",
    "kosten",
    "preis",
    "qualität",
    "angebot"
  ];
  var GRAMMAR_PATTERNS = [
    {
      re: /\b(ich)\s+(habe|hatte)\b([^,.;!?]*?)\b(gegangen|gefahren|gekommen|geblieben|gestorben|gewesen|aufgestanden|eingeschlafen|angekommen|abgereist)\b/gi,
      fixFn: (m, p1, p2, mid, p3) => `${p1 === "Ich" ? "Ich" : "ich"} ${p2.toLowerCase() === "hatte" ? "war" : "bin"}${mid}${p3}`,
      explain: "Bewegungs- und Zustandsverben wie „gehen/fahren/kommen/bleiben/sein“ bilden das Perfekt mit „sein“, nicht mit „haben“.",
      type: "Grammatik (Perfekt)"
    },
    {
      re: /\b(ich)\s+(gehen|fahren|kommen|arbeiten|wohnen|lernen|machen|brauchen|denken|glauben|finden|sagen|haben|müssen|können|wollen)\b/gi,
      fixFn: (_m, p1, verb) => {
        const low = verb.toLowerCase();
        const map = { gehen: "gehe", fahren: "fahre", kommen: "komme", arbeiten: "arbeite", wohnen: "wohne", lernen: "lerne", machen: "mache", brauchen: "brauche", denken: "denke", glauben: "glaube", finden: "finde", sagen: "sage", haben: "habe", müssen: "muss", können: "kann", wollen: "will" };
        return `${p1} ${map[low] || verb}`;
      },
      explain: "Konjugationsfehler bei „ich“: Das Verb braucht die 1.-Person-Singular-Endung (z. B. „ich gehe / ich habe / ich kann“).",
      type: "Konjugation"
    },
    {
      re: /\b(wir|sie|Sie)\s+(geht|macht|braucht|arbeitet|lernt|hat|ist|kann|muss|will)\b/g,
      fixFn: (_m, p1, verb) => {
        const map = { geht: "gehen", macht: "machen", braucht: "brauchen", arbeitet: "arbeiten", lernt: "lernen", hat: "haben", ist: "sind", kann: "können", muss: "müssen", will: "wollen" };
        return `${p1} ${map[verb] || verb}`;
      },
      explain: "Plural / Höflichkeitsform („wir/sie/Sie“) verlangt die Infinitiv-Endung (-en / sind / haben).",
      type: "Konjugation"
    },
    {
      re: /\b(weil|dass|obwohl|wenn)\s+(ich|wir|er|sie|es|man|du)\s+(habe|bin|kann|muss|will|möchte|gehe|mache|finde|ist|hat|sind|haben)\s+([^,.;!?]+)/gi,
      fixFn: (_m, conj, subj, verb, rest) => `${conj} ${subj} ${rest.trim()} ${verb}`,
      explain: "Nebensatz-Wortstellung: Nach „weil / dass / obwohl / wenn“ steht das konjugierte Verb am Ende des Nebensatzes.",
      type: "Satzbau (Nebensatz)"
    },
    {
      re: /\b(deshalb|deswegen|trotzdem|außerdem|dann|danach)\s+(ich|wir|er|sie|es|man)\s+([a-zäöüß]+)/gi,
      fixFn: (_m, adv, subj, verb) => `${adv} ${verb} ${subj}`,
      explain: "Inversion (Position 1): Nach Konjunktionaladverbien wie „deshalb / außerdem / trotzdem“ kommt zuerst das Verb (Position 2), dann das Subjekt.",
      type: "Satzbau (Inversion)"
    },
    {
      re: /\bwegen\s+(dem|einem)\s+([a-zäöüß]+)/gi,
      fixFn: (_m, art, noun) => `wegen ${art === "dem" ? "des" : "eines"} ${noun.charAt(0).toUpperCase() + noun.slice(1)}s`,
      explain: "Standardsprache B2: Die Präposition „wegen“ wird bevorzugt mit dem Genitiv verwendet („wegen des ...“).",
      type: "Kasus (Genitiv)"
    }
  ];
  var UPGRADE_PHRASES = [
    {
      re: /\bich\s+(denke|glaube)\s*,?\s*dass\b/gi,
      replaceWith: "Meiner Meinung nach ... / Ich bin der Ansicht, dass",
      fixInline: "Ich bin der Ansicht, dass",
      reason: "Gehobenere B1/B2-Ausdrucksweise statt einfachem „ich denke/glaube“."
    },
    {
      re: /\bdas ist sehr gut\b/gi,
      replaceWith: "Das bietet einen großen Vorteil / Das halte ich für sehr sinnvoll",
      fixInline: "das halte ich für sehr sinnvoll",
      reason: "Differenziertere Bewertung für Telc B1/B2 statt „sehr gut“."
    },
    {
      re: /\bdas ist schlecht\b/gi,
      replaceWith: "Das sehe ich kritisch / Das bringt leider Nachteile mit sich",
      fixInline: "das sehe ich eher kritisch",
      reason: "Präzisere Formulierung für Vor- und Nachteile."
    },
    {
      re: /\bich will\b/gi,
      replaceWith: "ich möchte / ich würde gerne",
      fixInline: "ich möchte gerne",
      reason: "Höflichere und prüfungsangemessene Ausdrucksweise („möchte“ statt „will“)."
    },
    {
      re: /\bich bin einverstanden\b(?!\s+mit|\s*,?\s*dass)/gi,
      replaceWith: "Damit bin ich völlig einverstanden / Dem stimme ich zu",
      fixInline: "Damit bin ich völlig einverstanden",
      reason: "Typische Redewendung für Dialog & Diskussion im Telc-Format."
    }
  ];
  function splitSentencesForReview(text) {
    const normalized = String(text || "").replace(/\r/g, "").trim();
    if (!normalized) return [];
    const lines = normalized.split(/\n+/).map((l) => l.trim()).filter(Boolean);
    const out = [];
    for (const line of lines) {
      const parts = line.split(/(?<=[.!?])\s+/).map((p) => p.trim()).filter(Boolean);
      out.push(...parts);
    }
    return out;
  }
  function analyzeGermanSentence(sentence) {
    const orig = String(sentence || "").trim();
    if (!orig) return null;
    let fixed = orig;
    const notes = [];
    const types = /* @__PURE__ */ new Set();
    if (/^[a-zäöüß]/.test(fixed)) {
      fixed = fixed.charAt(0).toUpperCase() + fixed.slice(1);
      notes.push("Am Satzanfang wird das erste Wort großgeschrieben.");
      types.add("Groß-/Kleinschreibung");
    }
    for (const noun of COMMON_NOUNS_LOWER) {
      const re = new RegExp(`\\b(der|die|das|ein|eine|einen|einem|einer|mein|meine|meinen|meinem|dein|deine|dieser|diese|dieses|kein|keine|keinen|viele|neue|gute|wichtige)\\s+(${noun})\\b`, "g");
      if (re.test(fixed)) {
        fixed = fixed.replace(re, (_m, art, n) => `${art} ${n.charAt(0).toUpperCase() + n.slice(1)}`);
        notes.push("Nomen im Deutschen werden immer großgeschrieben.");
        types.add("Rechtschreibung");
      }
    }
    for (const [re, rep] of UMLAUT_ASCII_MAP) {
      if (re.test(fixed)) {
        fixed = fixed.replace(re, rep);
        notes.push(`Umlaute/ß korrigiert („${rep}“).`);
        types.add("Umlaute & ß");
      }
    }
    const commaRe = /([a-zäöüß0-9])\s+(weil|dass|obwohl|wenn|damit|bevor|nachdem|während|aber|sondern)\b/gi;
    if (commaRe.test(fixed)) {
      fixed = fixed.replace(commaRe, "$1, $2");
      notes.push("Vor Nebensatz- oder Gegensatzkonjunktionen (weil, dass, obwohl, wenn, aber) steht ein Komma.");
      types.add("Zeichensetzung");
    }
    for (const gp of GRAMMAR_PATTERNS) {
      if (gp.re.test(fixed)) {
        fixed = fixed.replace(gp.re, gp.fixFn);
        notes.push(gp.explain);
        types.add(gp.type);
      }
    }
    for (const up of UPGRADE_PHRASES) {
      if (up.re.test(fixed)) {
        fixed = fixed.replace(up.re, up.fixInline);
        notes.push(up.reason);
        types.add("Ausdruck & Stil");
      }
    }
    if (!/[.!?,:]$/.test(fixed) && fixed.split(/\s+/).length >= 3) {
      fixed += ".";
      notes.push("Satzende mit einem Punkt (.) oder Fragezeichen (?) abschließen.");
      types.add("Zeichensetzung");
    }
    if (/^[a-zäöüß]/.test(fixed)) {
      fixed = fixed.charAt(0).toUpperCase() + fixed.slice(1);
    }
    if (notes.length === 0 && fixed === orig) return null;
    return {
      original: orig,
      better: fixed,
      type: Array.from(types).slice(0, 2).join(" · ") || "Korrektur",
      issue: Array.from(new Set(notes)).slice(0, 3).join(" ")
    };
  }
  function buildRecommendedPhrases(lesson, mode, lowerText) {
    const out = [];
    const lessonRedemittel = Array.isArray(lesson?.redemittel) ? lesson.redemittel : [];
    for (const r of lessonRedemittel) {
      const de = typeof r === "string" ? r : r?.de || "";
      if (!de) continue;
      const snippet = de.split(/\s+/).slice(0, 3).join(" ").toLowerCase();
      if (!lowerText.includes(snippet)) {
        out.push(de);
      }
      if (out.length >= 4) break;
    }
    const fallbackBank = mode === "sprechen" ? [
      "Meiner Meinung nach ist dieses Thema sehr wichtig, weil ...",
      "Einerseits bietet das viele Vorteile, andererseits muss man beachten, dass ...",
      "Wie siehst du das? Bist du damit einverstanden?",
      "Zusammenfassend lässt sich sagen, dass wir eine gemeinsame Lösung finden sollten."
    ] : [
      "Ich schreibe Ihnen, weil ich mich über ... informieren / beschweren möchte.",
      "Darüber hinaus möchte ich betonen, dass ...",
      "Aus diesem Grund schlage ich vor, dass ...",
      "Für eine baldige Rückmeldung wäre ich Ihnen sehr dankbar."
    ];
    for (const p of fallbackBank) {
      if (out.length >= 4) break;
      const key = p.split(/\s+/).slice(0, 3).join(" ").toLowerCase();
      if (!lowerText.includes(key) && !out.includes(p)) {
        out.push(p);
      }
    }
    return out;
  }
  function evaluateWritingLocal(rawText, lesson) {
    const text = String(rawText || "").trim();
    const words = text ? text.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;
    const paragraphs = text ? text.split(/\n\s*\n/).filter((p) => p.trim().length > 0) : [];
    const lower = text.toLowerCase();
    const isB2 = lesson?.level === "B2";
    const rangeMatch = String(lesson?.wordRange || "").match(/(\d+)\s*[-–]\s*(\d+)/);
    const minW = rangeMatch ? parseInt(rangeMatch[1], 10) : isB2 ? 150 : 80;
    const maxW = rangeMatch ? parseInt(rangeMatch[2], 10) : isB2 ? 185 : 130;
    const mistakes = [];
    const hasGreeting = /(sehr geehrte|liebe[rn]?\s+|hallo\s+|guten tag)/i.test(text.slice(0, 180));
    const hasClosing = /(mit freundlichen grüßen|viele grüße|herzliche grüße|beste grüße|freundliche grüße)/i.test(text.slice(-180));
    if (!hasGreeting) {
      mistakes.push({
        type: "Struktur",
        issue: "Fehlende oder unvollständige Anrede am Briefanfang.",
        suggestion: "Beginnen Sie z. B. mit „Sehr geehrte Damen und Herren,“ oder „Liebe/r ...,“."
      });
    }
    if (!hasClosing) {
      mistakes.push({
        type: "Struktur",
        issue: "Fehlende Grußformel am Ende des Briefes.",
        suggestion: "Beenden Sie den Text passend mit „Mit freundlichen Grüßen“ oder „Viele Grüße“."
      });
    }
    if (wordCount < Math.round(minW * 0.65)) {
      mistakes.push({
        type: "Umfang",
        issue: `Der Text ist zu kurz (${wordCount} Wörter, empfohlen: ${minW}-${maxW}).`,
        suggestion: "Erweitern Sie Ihre Argumente und fügen Sie konkrete Beispiele zu jedem Leitpunkt hinzu."
      });
    } else if (wordCount > maxW + 55) {
      mistakes.push({
        type: "Umfang",
        issue: `Der Text ist etwas zu lang (${wordCount} Wörter).`,
        suggestion: "Formulieren Sie Ihre Sätze kompakter und konzentrieren Sie sich auf die Aufgabenpunkte."
      });
    }
    const punkte = Array.isArray(lesson?.punkte) ? lesson.punkte : [];
    let pointsCovered = 0;
    const missingPoints = [];
    punkte.forEach((p, idx) => {
      const pText = (typeof p === "string" ? p : p?.de || "").toLowerCase();
      const stemTokens = pText.replace(/[^a-zäöüß\s]/gi, " ").split(/\s+/).filter((w) => w.length >= 4 && !DE_STOPWORDS.has(w)).map((w) => w.slice(0, 5));
      const matched = stemTokens.some((stem) => lower.includes(stem));
      if (matched) pointsCovered++;
      else missingPoints.push(`${idx + 1}. ${typeof p === "string" ? p : p?.de}`);
    });
    if (missingPoints.length > 0 && punkte.length > 0) {
      mistakes.push({
        type: "Inhalt",
        issue: `Möglicherweise fehlen Details zu ${missingPoints.length} Aufgabenpunkt(en):`,
        suggestion: missingPoints.join(" | ")
      });
    }
    const sentences = splitSentencesForReview(text);
    const sentenceFeedback = [];
    for (const s of sentences) {
      const fix = analyzeGermanSentence(s);
      if (fix) sentenceFeedback.push(fix);
      if (sentenceFeedback.length >= 8) break;
    }
    const connectors = ["weil", "obwohl", "deshalb", "außerdem", "zudem", "jedoch", "allerdings", "darüber hinaus", "zunächst", "schließlich", "erstens", "zweitens", "trotzdem", "denn", "damit"];
    const usedConnectors = connectors.filter((c) => new RegExp(`\\b${c}\\b`, "i").test(text));
    if (usedConnectors.length < 2 && wordCount >= 35) {
      mistakes.push({
        type: "Wortschatz & Verknüpfung",
        issue: "Es wurden wenige Konnektoren verwendet.",
        suggestion: "Nutzen Sie Satzverbindungen wie „deshalb“, „außerdem“, „obwohl“, „darüber hinaus“ oder „allerdings“."
      });
    }
    const taskRatio = punkte.length > 0 ? pointsCovered / punkte.length : wordCount >= minW * 0.7 ? 1 : 0.6;
    const wordScoreFactor = wordCount >= minW * 0.85 && wordCount <= maxW + 40 ? 1 : wordCount >= minW * 0.55 ? 0.75 : 0.45;
    const contentScore = Math.max(1, Math.min(5, Math.round((taskRatio * 3.5 + wordScoreFactor * 1.5) * 10) / 10));
    const taskScore = Math.max(1, Math.min(5, Math.round(((hasGreeting ? 1.5 : 0.4) + (hasClosing ? 1.5 : 0.4) + (paragraphs.length >= 3 ? 2 : 1)) * 10) / 10));
    const langPenalty = Math.min(3.5, sentenceFeedback.length * 0.45 + (wordCount < 45 ? 1.5 : 0));
    const langScore = Math.max(1, Math.round((5 - langPenalty) * 10) / 10);
    const uniqueRatio = wordCount > 0 ? new Set(words.map((w) => w.toLowerCase().replace(/[^a-zäöüß]/g, ""))).size / wordCount : 0;
    const vocabRaw = Math.min(5, 1.5 + usedConnectors.length * 0.65 + (uniqueRatio > 0.58 ? 1.4 : 0.7));
    const vocabScore = Math.max(1, Math.round(vocabRaw * 10) / 10);
    const avg20 = contentScore + taskScore + langScore + vocabScore;
    const total45 = Math.max(0, Math.min(45, Math.round(avg20 / 20 * 45)));
    return {
      total45,
      pct: Math.round(total45 / 45 * 100),
      wordCount,
      targetRange: `${minW}-${maxW}`,
      paragraphsCount: paragraphs.length,
      usedConnectors,
      criteria: [
        { key: "content", label: "Inhalt", score: contentScore, max: 5 },
        { key: "task", label: "Aufgabenbewältigung", score: taskScore, max: 5 },
        { key: "language", label: "Sprache & Korrektheit", score: langScore, max: 5 },
        { key: "vocab", label: "Wortschatz & Kohärenz", score: vocabScore, max: 5 }
      ],
      mistakes,
      sentenceFeedback,
      recommendedPhrases: buildRecommendedPhrases(lesson, "schreiben", lower)
    };
  }
  function evaluateSpeakingPrep(rawNotes, lesson) {
    const text = String(rawNotes || "").trim();
    const words = text ? text.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;
    const lower = text.toLowerCase();
    const isB2 = lesson?.level === "B2";
    const minW = isB2 ? 75 : 55;
    const maxW = isB2 ? 150 : 110;
    const checklist = Array.isArray(lesson?.checkliste) ? lesson.checkliste : [];
    const punkte = Array.isArray(lesson?.punkte) ? lesson.punkte : [];
    const leitfaden = Array.isArray(lesson?.leitfaden) ? lesson.leitfaden : [];
    let targets = [];
    if (checklist.length > 0) {
      targets = checklist.map((c) => typeof c === "string" ? c : c.de || "");
    } else if (punkte.length > 0) {
      targets = punkte.map((p) => typeof p === "string" ? p : p.de || "");
    } else if (leitfaden.length > 0) {
      targets = leitfaden.map((l) => l.step || l.de || l.title || "");
    }
    targets = targets.filter(Boolean);
    const covered = [];
    const missing = [];
    targets.forEach((tStr) => {
      const stems = tStr.toLowerCase().replace(/[^a-zäöüß\s]/gi, " ").split(/\s+/).filter((w) => w.length >= 4 && !DE_STOPWORDS.has(w)).map((w) => w.slice(0, 5));
      if (stems.length > 0 && stems.some((st) => lower.includes(st))) {
        covered.push(tStr);
      } else {
        missing.push(tStr);
      }
    });
    const sentences = splitSentencesForReview(text);
    const sentenceFeedback = [];
    for (const s of sentences) {
      const fix = analyzeGermanSentence(s);
      if (fix) sentenceFeedback.push(fix);
      if (sentenceFeedback.length >= 8) break;
    }
    const connectors = [
      "meiner meinung nach",
      "ich bin der ansicht",
      "ein vorteil",
      "ein nachteil",
      "einerseits",
      "andererseits",
      "darüber hinaus",
      "außerdem",
      "deshalb",
      "weil",
      "obwohl",
      "ich schlage vor",
      "was hältst du",
      "wie finden sie",
      "zusammenfassend",
      "erstens",
      "zweitens",
      "schließlich"
    ];
    const usedPhrases = connectors.filter((p) => lower.includes(p));
    const hasIntro = /(guten tag|hallo|mein thema|heute möchte ich|ich spreche über|wir sollen|lass uns)/i.test(text.slice(0, 180));
    const hasConclusion = /(zusammenfassend|vielen dank|was meinst du|wie siehst du|einverstanden|abgemacht|schluss)/i.test(text.slice(-200));
    const mistakes = [];
    if (!hasIntro && wordCount >= 10) {
      mistakes.push({
        type: "Einstieg / Struktur",
        issue: "Fehlende Begrüßung oder klare Themeneinführung am Anfang.",
        suggestion: "Beginnen Sie z. B. mit „Hallo / Guten Tag, heute möchte ich über ... sprechen.“"
      });
    }
    if (!hasConclusion && wordCount >= 25) {
      mistakes.push({
        type: "Abschluss / Interaktion",
        issue: "Fehlende Schlussfolgerung oder Rückfrage an den Gesprächspartner.",
        suggestion: "Schließen Sie passend ab, z. B. „Zusammenfassend lässt sich sagen ...“ oder „Was meinst du dazu?“"
      });
    }
    if (wordCount < Math.round(minW * 0.65)) {
      mistakes.push({
        type: "Umfang",
        issue: `Ihre Notizen/Sätze sind noch kurz (${wordCount} Wörter, Ziel: ${minW}-${maxW}).`,
        suggestion: "Formulieren Sie 4–6 vollständige Sätze mit Begründung („weil / deshalb“) und einem konkreten Beispiel."
      });
    }
    if (missing.length > 0 && targets.length > 0) {
      mistakes.push({
        type: "Aufgabenpunkte",
        issue: `${missing.length} Punkt(e) wurden in Ihrem Entwurf noch nicht angesprochen:`,
        suggestion: missing.slice(0, 4).join(" | ")
      });
    }
    if (usedPhrases.length < 2 && wordCount >= 25) {
      mistakes.push({
        type: "Redemittel & Fluss",
        issue: "Es fehlen typische Sprechen-Redemittel zur Strukturierung.",
        suggestion: "Nutzen Sie Ausdrücke wie „Meiner Meinung nach“, „Einerseits ... andererseits“, „Außerdem“ oder „Ich schlage vor, dass ...“."
      });
    }
    const targetRatio = targets.length > 0 ? covered.length / targets.length : wordCount >= minW ? 0.9 : Math.max(0.45, wordCount / minW);
    const lenFactor = wordCount >= minW ? 1 : wordCount >= minW * 0.55 ? 0.78 : Math.max(0.35, wordCount / minW);
    const taskScore = Math.max(1, Math.min(5, Math.round((targetRatio * 3.2 + lenFactor * 1.8) * 10) / 10));
    const interactionScore = Math.max(1, Math.min(5, Math.round(((hasIntro ? 1.6 : 0.6) + (hasConclusion ? 1.6 : 0.6) + Math.min(1.8, usedPhrases.length * 0.55)) * 10) / 10));
    const grammarScore = Math.max(1, Math.round((5 - Math.min(3.2, sentenceFeedback.length * 0.45 + (wordCount < 20 ? 1.3 : 0))) * 10) / 10);
    const uniqueRatio = wordCount > 0 ? new Set(words.map((w) => w.toLowerCase().replace(/[^a-zäöüß]/g, ""))).size / wordCount : 0;
    const vocabScore = Math.max(1, Math.min(5, Math.round((1.7 + usedPhrases.length * 0.65 + (uniqueRatio > 0.58 ? 1.4 : 0.7)) * 10) / 10));
    const sum20 = taskScore + interactionScore + grammarScore + vocabScore;
    const total45 = Math.max(0, Math.min(45, Math.round(sum20 / 20 * 45)));
    const pct = Math.round(total45 / 45 * 100);
    return {
      total45,
      pct,
      readyPct: pct,
      wordCount,
      targetRange: `${minW}-${maxW}`,
      covered,
      missing,
      usedPhrases,
      criteria: [
        { key: "task", label: "Aufgabenbewältigung", score: taskScore, max: 5 },
        { key: "interaction", label: "Struktur & Interaktion", score: interactionScore, max: 5 },
        { key: "vocab", label: "Wortschatz & Redemittel", score: vocabScore, max: 5 },
        { key: "grammar", label: "Sprache & Korrektheit", score: grammarScore, max: 5 }
      ],
      mistakes,
      sentenceFeedback,
      recommendedPhrases: buildRecommendedPhrases(lesson, "sprechen", lower)
    };
  }
  function ExamScoreRing({ score, max = 100, color }) {
    const r = 36;
    const c = 2 * Math.PI * r;
    const pct = max > 0 ? Math.max(0, Math.min(1, score / max)) : 0;
    const offset = c * (1 - pct);
    return /* @__PURE__ */ React.createElement("div", { style: { position: "relative", width: 92, height: 92, flexShrink: 0 } }, /* @__PURE__ */ React.createElement("svg", { width: "92", height: "92", viewBox: "0 0 92 92", style: { transform: "rotate(-90deg)" } }, /* @__PURE__ */ React.createElement("circle", { cx: "46", cy: "46", r, fill: "none", stroke: "var(--line)", strokeWidth: "8" }), /* @__PURE__ */ React.createElement(
      "circle",
      {
        cx: "46",
        cy: "46",
        r,
        fill: "none",
        stroke: color,
        strokeWidth: "8",
        strokeDasharray: c,
        strokeDashoffset: offset,
        strokeLinecap: "round",
        style: { transition: "stroke-dashoffset 0.55s ease" }
      }
    )), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" } }, /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontSize: "1.15rem", fontWeight: 900, lineHeight: 1 } }, Number.isInteger(score) ? score : score.toFixed(1)), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontSize: "0.7rem", color: "var(--muted)", fontWeight: 700 } }, "/ ", max)));
  }
  var ExamTimerPill = React.memo(function ExamTimerPill2({ timerSeconds, resetKey, paused, onExpire }) {
    const [secLeft, setSecLeft] = useState(timerSeconds || null);
    const expiredRef = useRef(false);
    useEffect(() => {
      setSecLeft(timerSeconds || null);
      expiredRef.current = false;
    }, [timerSeconds, resetKey]);
    useEffect(() => {
      if (secLeft === null || paused) return;
      if (secLeft <= 0) {
        if (!expiredRef.current && onExpire) {
          expiredRef.current = true;
          onExpire();
        }
        return;
      }
      const id = setInterval(() => setSecLeft((s) => s > 0 ? s - 1 : 0), 1e3);
      return () => clearInterval(id);
    }, [secLeft, paused, onExpire]);
    if (secLeft === null) return null;
    return /* @__PURE__ */ React.createElement("span", { dir: "ltr", className: "mono", style: { display: "flex", alignItems: "center", gap: 4, padding: "6px 10px", borderRadius: 10, background: "var(--badbg)", color: "var(--badc)", fontWeight: 900, fontSize: "0.84rem" } }, /* @__PURE__ */ React.createElement(Icon.Clock, { c: "var(--badc)", s: 14 }), Math.floor(secLeft / 60), ":", String(secLeft % 60).padStart(2, "0"));
  });
  function shuffleWithSeed(arr, seed) {
    if (!Array.isArray(arr) || !seed) return arr || [];
    const copy = [...arr];
    let s = seed * 9301 + 49297;
    for (let i = copy.length - 1; i > 0; i--) {
      s = s * 16807 % 2147483647;
      const j = s % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  function ExamView({ exam, onBack, userLang, timerSeconds, examList, onOpenExam, onRetryRandom, dark, onToggleDark, initialSecIdx = 0, initialScrollY = 0, onChangeSecIdx }) {
    const [ans, setAns] = useState({});
    const [done, setDone] = useState(null);
    const [timerResetKey, setTimerResetKey] = useState(0);
    const [activeSecIdx, setActiveSecIdx] = useState(() => {
      const len = exam?._isFull ? exam.sections?.length || 1 : 1;
      return Math.max(0, Math.min(len - 1, Number(initialSecIdx || 0)));
    });
    const [modalGap, setModalGap] = useState(null);
    const [activeGap, setActiveGap] = useState(null);
    const [showTranslation, setShowTranslation] = useState(false);
    const [showKeywords, setShowKeywords] = useState(false);
    const [openSummaries, setOpenSummaries] = useState({});
    const [excluded, setExcluded] = useState({});
    const [shuffleSeed, setShuffleSeed] = useState(0);
    const examInitRef = useRef(true);
    useEffect(() => {
      setAns({});
      setDone(null);
      setTimerResetKey((k) => k + 1);
      if (examInitRef.current) {
        examInitRef.current = false;
        const len = exam?._isFull ? exam.sections?.length || 1 : 1;
        const clampedIdx = Math.max(0, Math.min(len - 1, Number(initialSecIdx || 0)));
        setActiveSecIdx(clampedIdx);
        const y = Number(initialScrollY || 0);
        if (y > 0) {
          requestAnimationFrame(() => {
            setTimeout(() => {
              try {
                window.scrollTo({ top: y, behavior: "auto" });
              } catch {
              }
            }, 40);
          });
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      } else {
        setActiveSecIdx(0);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      setModalGap(null);
      setActiveGap(null);
      setShowKeywords(false);
      setOpenSummaries({});
      setExcluded({});
      setShuffleSeed(0);
    }, [exam.id, timerSeconds]);
    useEffect(() => {
      if (onChangeSecIdx) onChangeSecIdx(activeSecIdx);
    }, [activeSecIdx, onChangeSecIdx]);
    const sections = exam._isFull ? exam.sections || [] : [exam];
    const sectionWeight = (sec) => sec?.type === "matching" ? 2.5 : sec?.type?.includes("sprach") ? 1.5 : 5;
    const calcSecMax = (sec) => {
      const p = sectionWeight(sec);
      const len = sec?.items?.length || 0;
      if (len > 0) return len * p;
      return sec?.type?.includes("sprach") ? 15 : 25;
    };
    const calcSecScore = (sec, sIdx) => {
      const p = sectionWeight(sec);
      const prefix = exam._isFull ? `s${sIdx}_` : "";
      return (sec?.items || []).filter((it) => {
        const picked = ans[`${prefix}${it.n}`];
        return picked && String(picked).toLowerCase() === String(it.c).toLowerCase();
      }).length * p;
    };
    const sectionResults = sections.map((sec, sIdx) => ({
      sec,
      sIdx,
      max: calcSecMax(sec),
      score: calcSecScore(sec, sIdx),
      answered: (sec?.items || []).filter((it) => Boolean(ans[`${exam._isFull ? `s${sIdx}_` : ""}${it.n}`])).length,
      itemCount: (sec?.items || []).length
    }));
    const total = sectionResults.reduce((acc, r) => acc + r.max, 0);
    const score = sectionResults.reduce((acc, r) => acc + r.score, 0);
    const totalAnswered = sectionResults.reduce((acc, r) => acc + r.answered, 0);
    const totalItems = sectionResults.reduce((acc, r) => acc + r.itemCount, 0);
    const pct = total > 0 ? Math.round(score / total * 100) : 0;
    const passed = pct >= 60;
    const themeColor = "var(--ink)";
    const triggerFinishExam = useCallback(() => {
      setDone(score);
      setShowKeywords(true);
      if (!exam._isRandom && exam.id) {
        saveLessonProgress(exam.id, {
          score,
          max: total,
          passed,
          title: stripVariantTitle(exam.title),
          level: exam.level || "B1",
          section: exam._isFull ? `Prüfung ${exam.level || "B1"}` : exam.sub || exam.type || "Lesen"
        });
      }
    }, [score, total, passed, exam]);
    const handleExpire = useCallback(() => {
      triggerFinishExam();
    }, [triggerFinishExam]);
    const voiceItems = useMemo(() => {
      if (done === null) return [];
      const list = [];
      sections.forEach((sec, sIdx) => {
        const prefix = exam._isFull ? `s${sIdx}_` : "";
        const keyOf = (n) => `${prefix}${n}`;
        const rawHeadings = sec.options || [];
        const baseAds = sec.type === "matching" ? [
          ...sec.ads || [],
          ...(sec.items || []).some((it) => String(it.c).toUpperCase() === "X") ? [{ k: "X", t: "Keine passende Anzeige", de: "Für diese Situation gibt es keine passende Anzeige." }] : []
        ] : [];
        (sec.items || []).forEach((it) => {
          const picked = ans[keyOf(it.n)] || "";
          const isCorrect = String(picked).toLowerCase() === String(it.c || "").toLowerCase();
          let kws = Array.isArray(it.keywords) && it.keywords.length > 0 ? it.keywords : [];
          if (kws.length === 0) {
            if (sec.type === "headings") {
              const corrOpt = rawHeadings.find((o) => String(o.k).toLowerCase() === String(it.c).toLowerCase());
              kws = getSahlaEvidenceKeywordsForText(it.de || "", corrOpt ? [corrOpt.de] : []);
            } else if (sec.type === "matching") {
              const corrAd = baseAds.find((a) => String(a.k).toUpperCase() === String(it.c).toUpperCase());
              kws = corrAd ? getSahlaEvidenceKeywordsForText(it.de || "", [`${corrAd.t || ""} ${corrAd.de || ""}`]) : getSahlaOptionKeywords(it.de || "");
            } else {
              kws = getSahlaOptionKeywords(it.q || it.de || "");
            }
          }
          list.push({
            n: it.n,
            de: it.q || it.de || "",
            picked,
            correct: it.c,
            isCorrect,
            explain: it.explain || it.exp || it.summaryAr || it.summary || it.story || "",
            keywords: kws
          });
        });
      });
      return list;
    }, [done, sections, ans, exam]);
    const listArr = Array.isArray(examList) ? examList : [];
    const currentIdx = listArr.findIndex((x) => x.id === exam.id);
    const prevExam = !exam._isFull && currentIdx > 0 ? listArr[currentIdx - 1] : null;
    const nextExam = !exam._isFull && currentIdx >= 0 && currentIdx < listArr.length - 1 ? listArr[currentIdx + 1] : null;
    const currentSection = sections[activeSecIdx] || sections[0];
    const modActive = isModifiedVersion(exam, examList);
    const rootDiff = useMemo(
      () => exam._isFull ? { itemKeys: /* @__PURE__ */ new Set(), optionKeys: /* @__PURE__ */ new Set(), adKeys: /* @__PURE__ */ new Set(), textChanged: false, audioChanged: false, hasPairedBase: false } : getModifiedItemDiffSet(exam, examList),
      [exam, examList]
    );
    const toggleSummary = (idKey) => {
      setOpenSummaries((prev) => ({ ...prev, [idKey]: !prev[idKey] }));
    };
    const renderSection = (sec, sIdx) => {
      const prefix = exam._isFull ? `s${sIdx}_` : "";
      const keyOf = (n) => `${prefix}${n}`;
      const pick = (it, k) => {
        if (done !== null || !it) return;
        const key = keyOf(it.n);
        setAns((prev) => {
          const next = { ...prev };
          if (next[key] === k) {
            delete next[key];
            return next;
          }
          if ((sec.type === "matching" || sec.type === "headings") && String(k).toUpperCase() !== "X") {
            (sec.items || []).forEach((other) => {
              const oKey = keyOf(other.n);
              if (oKey !== key && next[oKey] === k) {
                delete next[oKey];
              }
            });
          }
          next[key] = k;
          return next;
        });
        if (modalGap) setModalGap(null);
      };
      const pickSprach2 = (w) => {
        if (done !== null) return;
        const targetN = activeGap?.n ?? (sec.items || []).find((x) => ans[keyOf(x.n)] === void 0)?.n;
        if (!targetN) return;
        const key = keyOf(targetN);
        setAns((prev) => {
          const next = { ...prev };
          if (next[key] === w) {
            delete next[key];
            return next;
          }
          Object.keys(next).forEach((k) => {
            if (k.startsWith(prefix) && k !== key && next[k] === w) delete next[k];
          });
          next[key] = w;
          return next;
        });
        setActiveGap(null);
      };
      const optClass = (it, k) => {
        const sel = ans[keyOf(it.n)];
        if (done !== null) {
          if (String(k).toLowerCase() === String(it.c).toLowerCase()) return "opt good";
          if (sel === k) return "opt bad";
          return "opt faded";
        }
        if (sel === k) return "opt sel";
        return "opt";
      };
      const letterBadgeStyle = (it, k) => {
        const sel = ans[keyOf(it.n)];
        if (done !== null) {
          if (String(k).toLowerCase() === String(it.c).toLowerCase()) {
            return { background: "var(--okc)", color: "#FFFFFF", borderColor: "var(--okc)" };
          }
          if (sel === k) {
            return { background: "var(--badc)", color: "#FFFFFF", borderColor: "var(--badc)" };
          }
        } else if (sel === k) {
          return { background: "var(--gold-btn-bg)", color: "var(--sel-ink)", borderColor: "var(--sel-border)" };
        }
        return { background: "var(--card)", color: "var(--ink)", borderColor: "var(--line)" };
      };
      const secDiff = exam._isFull ? getModifiedItemDiffSet(sec, null) : rootDiff;
      const secHasChanges = Boolean(
        secDiff.itemKeys.size > 0 || secDiff.adKeys && secDiff.adKeys.size > 0 || secDiff.optionKeys.size > 0 || secDiff.textChanged
      );
      const secMod = isModifiedVersion(sec) || !exam._isFull && modActive || secHasChanges;
      const sectionBanner = exam._isFull ? /* @__PURE__ */ React.createElement("div", { style: { padding: "10px 14px", borderRadius: 12, background: "var(--card)", color: "var(--ink)", border: "1px solid var(--line)", borderInlineStart: "4px solid var(--ink)", fontWeight: 900, marginBottom: 12, display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, className: "de" }, /* @__PURE__ */ React.createElement("span", null, sec.sub, " · ", /* @__PURE__ */ React.createElement(LessonTitle, { title: sec.title, lang: userLang })), secMod && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, compact: true })) : null;
      if (sec.type === "mcq") {
        const mcqRefs = (sec.items || []).map((it) => {
          const correctOpts = (it.opts || it.options || []).filter((o) => String(o.k).toLowerCase() === String(it.c).toLowerCase()).map((o) => o.de);
          return [it.q || "", ...correctOpts, it.explain || it.exp || ""].join(" ");
        });
        return /* @__PURE__ */ React.createElement("div", { key: sIdx, style: { marginBottom: 24 } }, sectionBanner, /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 20 } }, secMod && (secDiff.textChanged || !secDiff.hasPairedBase) && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 10 } }, /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, labelKey: "modified_ver", compact: true })), (sec.paragraphs || []).map((p, idx) => {
          const pDe = typeof p === "string" ? p : p.de;
          const pAr = typeof p === "object" ? p.ar || p.ma : null;
          const pKws = typeof p === "object" && Array.isArray(p.keywords) && p.keywords.length > 0 ? p.keywords : getSahlaEvidenceKeywordsForText(pDe, mcqRefs);
          const sumKey = `${prefix}p_${idx}`;
          const isOpen = showTranslation || Boolean(openSummaries[sumKey]);
          return /* @__PURE__ */ React.createElement("div", { key: idx, style: { marginBottom: 16, paddingBottom: idx < sec.paragraphs.length - 1 ? 14 : 0, borderBottom: idx < sec.paragraphs.length - 1 ? "1px solid var(--line)" : "none" } }, /* @__PURE__ */ React.createElement("p", { className: "de", style: { lineHeight: 1.85, fontSize: "1.03rem", margin: 0 } }, renderHighlightedText(pDe, pKws, showKeywords)), /* @__PURE__ */ React.createElement(
            "button",
            {
              type: "button",
              onClick: () => toggleSummary(sumKey),
              style: { marginTop: 8, display: "inline-flex", alignItems: "center", gap: 5, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 8, padding: "4px 10px", fontSize: "0.76rem", fontWeight: 800, color: "var(--ink)", cursor: "pointer" }
            },
            /* @__PURE__ */ React.createElement(Icon.Translate, { c: "var(--ink)", s: 14 }),
            /* @__PURE__ */ React.createElement("span", null, t("translate_btn", userLang))
          ), isOpen && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, pAr && (userLang === "ar" || userLang === "ma") ? pAr : /* @__PURE__ */ React.createElement(AutoTrans, { text: pDe, lang: userLang })));
        })), (sec.items || []).map((it, idx) => {
          const qKws = Array.isArray(it.keywords) && it.keywords.length ? it.keywords : getSahlaOptionKeywords(it.q);
          const rawOpts = it.opts || it.options || [];
          const optsList = shuffleSeed > 0 ? shuffleWithSeed(rawOpts, shuffleSeed + idx + 1) : rawOpts;
          const itemChanged = secMod && (secDiff.itemKeys.has(String(it.n)) || !secDiff.hasPairedBase && secDiff.itemKeys.size === 0);
          return /* @__PURE__ */ React.createElement("div", { key: it.n, className: "card", style: { padding: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 12, marginBottom: 12 } }, /* @__PURE__ */ React.createElement("div", { className: "letter", style: { width: 34, height: 34, fontSize: "1rem", background: "var(--ink)", color: "var(--card)", borderColor: "var(--ink)" } }, idx + 1), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, itemChanged && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 5 } }, /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, labelKey: "item_modified_lbl", compact: true })), /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.65, fontSize: "1.02rem", fontWeight: 700 } }, renderHighlightedText(it.q, qKws, showKeywords)), showTranslation && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(SmartTrans, { obj: { de: it.q, ar: it.ar || it.qar, ma: it.qma }, lang: userLang })))), optsList.map((o) => {
            const oKws = Array.isArray(o.keywords) && o.keywords.length ? o.keywords : getSahlaOptionKeywords(o.de);
            const isCorrectOpt = String(o.k).toLowerCase() === String(it.c).toLowerCase();
            const showCorrectKw = Boolean(showKeywords && isCorrectOpt);
            const optChanged = secMod && secDiff.optionKeys.has(`${it.n}_${String(o.k).toLowerCase()}`);
            const btnStyle = showCorrectKw && done === null ? { padding: 13, background: "var(--okbg)", border: "1.5px dashed var(--okc)", color: "var(--okc)" } : { padding: 13 };
            const lStyle = showCorrectKw && done === null ? { background: "var(--okc)", color: "#FFFFFF", borderColor: "var(--okc)" } : letterBadgeStyle(it, o.k);
            return /* @__PURE__ */ React.createElement("button", { key: o.k, className: optClass(it, o.k), onClick: () => pick(it, o.k), disabled: done !== null, style: btnStyle }, /* @__PURE__ */ React.createElement("div", { className: "letter", style: lStyle }, o.k), /* @__PURE__ */ React.createElement("div", { className: "de", style: { flex: 1, fontSize: "0.93rem" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("span", null, renderHighlightedText(o.de, oKws, showCorrectKw)), optChanged && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, labelKey: "item_modified_lbl", compact: true })), showTranslation && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(SmartTrans, { obj: o, lang: userLang }))));
          }), (done !== null || showTranslation) && (it.explain || it.exp || it.summaryAr || it.summary || it.story) && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { borderColor: "var(--okc)" } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: it.explain || it.exp || it.summaryAr || it.summary || it.story, lang: userLang })));
        }));
      }
      if (sec.type === "headings") {
        const rawHeadings = sec.options || [];
        const headingsList = shuffleSeed > 0 ? shuffleWithSeed(rawHeadings, shuffleSeed) : rawHeadings;
        return /* @__PURE__ */ React.createElement("div", { key: sIdx, style: { marginBottom: 24 } }, sectionBanner, (sec.items || []).map((it, idx) => {
          const pickedK = ans[keyOf(it.n)];
          const correctOpt = rawHeadings.find((o) => String(o.k).toLowerCase() === String(it.c).toLowerCase());
          const pickedOpt = rawHeadings.find((o) => o.k === pickedK);
          const refList = correctOpt ? [correctOpt.de] : pickedOpt ? [pickedOpt.de] : rawHeadings.map((o) => o.de);
          const kwList = Array.isArray(it.keywords) && it.keywords.length > 0 ? it.keywords : getSahlaEvidenceKeywordsForText(it.de, refList);
          const sumKey = `${prefix}t1_${it.n}`;
          const isTransOpen = showTranslation || Boolean(openSummaries[sumKey]);
          const itemChanged = secMod && (secDiff.itemKeys.has(String(it.n)) || !secDiff.hasPairedBase && secDiff.itemKeys.size === 0);
          return /* @__PURE__ */ React.createElement("div", { key: it.n, className: "card", style: { padding: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 12, marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { className: "letter", style: { width: 34, height: 34, fontSize: "1rem", background: "var(--ink)", color: "var(--card)", borderColor: "var(--ink)" } }, idx + 1), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, itemChanged && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 5 } }, /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, labelKey: "item_modified_lbl", compact: true })), /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.75, fontSize: "1.02rem" } }, renderHighlightedText(it.de, kwList, showKeywords)), /* @__PURE__ */ React.createElement(
            "button",
            {
              type: "button",
              onClick: () => toggleSummary(sumKey),
              style: { marginTop: 8, display: "inline-flex", alignItems: "center", gap: 5, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 8, padding: "4px 10px", fontSize: "0.74rem", fontWeight: 800, color: "var(--ink)", cursor: "pointer" }
            },
            /* @__PURE__ */ React.createElement(Icon.Translate, { c: "var(--ink)", s: 13 }),
            /* @__PURE__ */ React.createElement("span", null, t("translate_btn", userLang))
          ), isTransOpen && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(SmartTrans, { obj: it, lang: userLang })))), headingsList.map((o) => {
            const oKwList = Array.isArray(o.keywords) && o.keywords.length > 0 ? o.keywords : getSahlaOptionKeywords(o.de);
            const isCorrectOpt = String(o.k).toLowerCase() === String(it.c).toLowerCase();
            const showCorrectKw = Boolean(showKeywords && isCorrectOpt);
            const optChanged = secMod && secDiff.optionKeys.has(`opt_${String(o.k).toLowerCase()}`);
            const btnStyle = showCorrectKw && done === null ? { padding: 13, background: "var(--okbg)", border: "1.5px dashed var(--okc)", color: "var(--okc)" } : { padding: 13 };
            const lStyle = showCorrectKw && done === null ? { background: "var(--okc)", color: "#FFFFFF", borderColor: "var(--okc)" } : letterBadgeStyle(it, o.k);
            return /* @__PURE__ */ React.createElement("button", { key: o.k, className: optClass(it, o.k), onClick: () => pick(it, o.k), disabled: done !== null, style: btnStyle }, /* @__PURE__ */ React.createElement("div", { className: "letter", style: lStyle }, o.k), /* @__PURE__ */ React.createElement("div", { className: "de", style: { flex: 1, fontSize: "0.92rem" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("span", null, renderHighlightedText(o.de, oKwList, showCorrectKw)), optChanged && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, labelKey: "item_modified_lbl", compact: true })), showTranslation && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(SmartTrans, { obj: o, lang: userLang }))));
          }), done !== null && (it.summaryAr || it.summary || it.explain) && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { borderColor: "var(--okc)", marginTop: 10 } }, /* @__PURE__ */ React.createElement(SmartTrans, { obj: it, lang: userLang })));
        }));
      }
      if (sec.type === "matching") {
        const baseAds = [
          ...sec.ads || [],
          ...(sec.items || []).some((it) => String(it.c).toUpperCase() === "X") ? [{ k: "X", t: "Keine passende Anzeige", de: "Für diese Situation gibt es keine passende Anzeige." }] : []
        ];
        const adsWithX = shuffleSeed > 0 ? shuffleWithSeed(baseAds, shuffleSeed) : baseAds;
        const adEvidenceKws = (ad) => {
          if (Array.isArray(ad.keywords) && ad.keywords.length > 0) return ad.keywords;
          const matchedSits = (sec.items || []).filter((it) => String(it.c).toUpperCase() === String(ad.k).toUpperCase()).map((it) => it.de);
          const refs = matchedSits.length > 0 ? matchedSits : (sec.items || []).map((it) => it.de);
          return getSahlaEvidenceKeywordsForText(`${ad.t || ""} ${ad.de || ""}`, refs);
        };
        const sitEvidenceKws = (it) => {
          if (Array.isArray(it.keywords) && it.keywords.length > 0) return it.keywords;
          const corrAd = baseAds.find((a) => String(a.k).toUpperCase() === String(it.c).toUpperCase());
          if (corrAd) {
            const ev = getSahlaEvidenceKeywordsForText(it.de, [`${corrAd.t || ""} ${corrAd.de || ""}`]);
            if (ev.length > 0) return ev;
          }
          return getSahlaOptionKeywords(it.de);
        };
        return /* @__PURE__ */ React.createElement("div", { key: sIdx, style: { marginBottom: 24 } }, sectionBanner, adsWithX.map((ad) => {
          const adKwList = adEvidenceKws(ad);
          const sumKey = `${prefix}ad_${ad.k}`;
          const isSumOpen = Boolean(openSummaries[sumKey]) || showTranslation;
          return /* @__PURE__ */ React.createElement("div", { key: ad.k, className: "card", style: { padding: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { borderBottom: "1px solid var(--line)", paddingBottom: 12, marginBottom: 12 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement("span", { className: "de", style: { color: "var(--ink)", fontWeight: 900, fontSize: "1.05rem" } }, "ANZEIGE ", ad.k), secMod && secDiff.adKeys?.has(String(ad.k).toUpperCase()) && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, labelKey: "item_modified_lbl", compact: true })), (ad.summary || ad.summaryAr || ad.ar) && /* @__PURE__ */ React.createElement(
            "button",
            {
              type: "button",
              onClick: () => toggleSummary(sumKey),
              style: { background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 8, padding: "4px 10px", fontSize: "0.74rem", fontWeight: 800, color: "var(--ink)", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 5 }
            },
            /* @__PURE__ */ React.createElement(Icon.Translate, { c: "var(--ink)", s: 13 }),
            /* @__PURE__ */ React.createElement("span", null, t("ad_summary", userLang))
          )), ad.t && /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, marginTop: 6 } }, ad.t), ad.de && /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.92rem", color: "var(--text)", marginTop: 4, lineHeight: 1.65, whiteSpace: "pre-wrap" } }, renderHighlightedText(ad.de, adKwList, showKeywords)), isSumOpen && (ad.summary || ad.summaryAr || ad.ar) && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(SmartTrans, { obj: ad, lang: userLang }))), (sec.items || []).map((it) => {
            const sitKey = keyOf(it.n);
            const isSel = ans[sitKey] === ad.k;
            const isElse = Boolean(ans[sitKey] && ans[sitKey] !== ad.k);
            const isExc = Boolean(excluded[sitKey]?.[ad.k]);
            const sitKwList = sitEvidenceKws(it);
            let st = {
              flex: 1,
              padding: 12,
              borderRadius: 12,
              background: "var(--surface)",
              opacity: 1,
              border: "1.5px solid var(--line)",
              marginBottom: 8,
              direction: "ltr",
              textAlign: "left",
              transition: "all 0.15s",
              cursor: done !== null || isExc ? "default" : "pointer"
            };
            if (isSel) {
              st.background = "var(--sel-bg)";
              st.borderColor = "var(--sel-border)";
              st.boxShadow = "inset 0 0 0 1px var(--sel-border)";
              st.color = "var(--sel-ink)";
            } else if (isExc) {
              st.opacity = 0.35;
              st.textDecoration = "line-through";
              st.pointerEvents = "none";
            } else if (isElse) {
              st.opacity = 0.65;
            }
            if (done !== null) {
              st.opacity = 1;
              st.pointerEvents = "none";
              if (String(ad.k).toUpperCase() === String(it.c).toUpperCase()) {
                st.background = "var(--okbg)";
                st.borderColor = "var(--okc)";
                st.color = "var(--okc)";
              } else if (isSel) {
                st.background = "var(--badbg)";
                st.borderColor = "var(--badc)";
                st.color = "var(--badc)";
              } else {
                st.opacity = 0.45;
              }
            }
            return /* @__PURE__ */ React.createElement("div", { key: it.n, style: { display: "flex", gap: 10, alignItems: "flex-start", direction: "ltr" } }, /* @__PURE__ */ React.createElement(
              "button",
              {
                type: "button",
                onClick: () => {
                  if (done !== null || isSel) return;
                  setExcluded((prev) => ({
                    ...prev,
                    [sitKey]: { ...prev[sitKey] || {}, [ad.k]: !isExc }
                  }));
                },
                style: {
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  border: `1px solid ${isExc ? "var(--badc)" : "var(--line)"}`,
                  marginTop: 10,
                  color: isExc ? "var(--badc)" : "var(--muted)",
                  background: isExc ? "var(--badbg)" : "var(--surface)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 900,
                  cursor: done !== null || isSel ? "default" : "pointer",
                  flexShrink: 0
                }
              },
              /* @__PURE__ */ React.createElement(Icon.X, { c: isExc ? "var(--badc)" : "var(--muted)", s: 14 })
            ), /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, marginTop: 12, width: 22, color: isSel ? "var(--sel-border)" : "var(--muted)", flexShrink: 0 } }, it.n), /* @__PURE__ */ React.createElement("div", { onClick: () => {
              if (!isExc && done === null) pick(it, ad.k);
            }, style: st }, secMod && secDiff.itemKeys.has(String(it.n)) && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 4 } }, /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, labelKey: "item_modified_lbl", compact: true })), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.92rem", lineHeight: 1.6 } }, renderHighlightedText(it.de, sitKwList, showKeywords)), showTranslation && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { marginTop: 8 } }, /* @__PURE__ */ React.createElement(SmartTrans, { obj: it, lang: userLang }))));
          }));
        }));
      }
      const sprachKeywords = getSahlaSprachKeywords(sec);
      const bankWords = shuffleSeed > 0 ? shuffleWithSeed(sec.wordBank || [], shuffleSeed) : sec.wordBank || [];
      return /* @__PURE__ */ React.createElement("div", { key: sIdx, style: { marginBottom: 24 } }, sectionBanner, sec.note && (!sec.items || sec.items.length === 0) && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 24, textAlign: "center", color: "var(--muted)", fontWeight: 900 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: sec.note, lang: userLang })), sec.text && /* @__PURE__ */ React.createElement("div", { className: "card", style: { fontSize: "1.06rem", lineHeight: 2.15, padding: 20 } }, secMod && (secDiff.textChanged || !secDiff.hasPairedBase || secDiff.itemKeys.size > 0) && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 8 } }, /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, labelKey: "item_modified_lbl", compact: true })), sec.note && sec.items && sec.items.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { background: "var(--badbg)", color: "var(--badc)", padding: 10, borderRadius: 8, marginBottom: 16, fontSize: "0.9rem", fontWeight: 800 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: sec.note, lang: userLang })), (sec.text || "").split(/(?:\.{3,}\s*|__)\s*\((\d+)\)\s*(?:\.{3,}|__)/g).map((part, i) => {
        if (i % 2 === 1) {
          const gapNum = parseInt(part, 10);
          const it = (sec.items || []).find((x) => x.n === gapNum) || {};
          const sel = ans[keyOf(gapNum)];
          let el = /* @__PURE__ */ React.createElement(
            "span",
            {
              className: "inline-gap",
              style: sel ? { borderColor: "var(--sel-border)", borderStyle: "solid", background: "var(--sel-bg)", color: "var(--sel-ink)" } : void 0,
              onClick: () => {
                if (done !== null) return;
                if (sec.type === "sprach2") setActiveGap({ n: gapNum, prefix, sec });
                else setModalGap({ n: gapNum, prefix, sec });
              }
            },
            sel || `(${gapNum})`
          );
          if (done !== null) {
            const ok = sel && String(sel).toLowerCase() === String(it.c).toLowerCase();
            if (ok) el = /* @__PURE__ */ React.createElement("span", { className: "sp1-correct" }, sel);
            else if (sel) el = /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", gap: 4 } }, /* @__PURE__ */ React.createElement("span", { className: "sp1-wrong" }, sel), /* @__PURE__ */ React.createElement("span", { className: "sp1-correct" }, it.c));
            else el = /* @__PURE__ */ React.createElement("span", { className: "sp1-correct" }, it.c);
          }
          return /* @__PURE__ */ React.createElement(React.Fragment, { key: i }, el);
        }
        return /* @__PURE__ */ React.createElement("span", { key: i, className: "de", style: { whiteSpace: "pre-wrap" } }, renderHighlightedText(part, sprachKeywords, showKeywords));
      }), showTranslation && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { marginTop: 18 } }, sec.transText ? /* @__PURE__ */ React.createElement(SmartTrans, { obj: sec.transText, lang: userLang }) : /* @__PURE__ */ React.createElement(AutoTrans, { text: (sec.text || "").replace(/(?:\.{3,}\s*|__)\s*\((\d+)\)\s*(?:\.{3,}|__)/g, " ___ "), lang: userLang }))), done !== null && (sec.items || []).some((it) => it.explain || it.exp) && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 16, marginTop: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.92rem", marginBottom: 10, color: "var(--ink)" } }, t("explanation", userLang)), (sec.items || []).map((it) => {
        const sel = ans[keyOf(it.n)];
        const ok = sel && String(sel).toLowerCase() === String(it.c).toLowerCase();
        return /* @__PURE__ */ React.createElement("div", { key: it.n, style: { padding: "10px 0", borderBottom: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, marginBottom: 4 } }, /* @__PURE__ */ React.createElement("span", { className: "letter", style: { borderColor: ok ? "var(--okc)" : "var(--badc)", color: "#FFFFFF", background: ok ? "var(--okc)" : "var(--badc)" } }, it.n), /* @__PURE__ */ React.createElement("span", { className: "de", style: { fontWeight: 900, color: "var(--okc)" } }, it.c), sel && !ok && /* @__PURE__ */ React.createElement("span", { className: "de", style: { color: "var(--badc)", textDecoration: "line-through", fontSize: "0.86rem" } }, sel)), (it.explain || it.exp) && /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.65 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: it.explain || it.exp, lang: userLang })));
      })), modalGap && modalGap.prefix === prefix && sec.type === "sprach1" && /* @__PURE__ */ React.createElement("div", { className: "overlay", onClick: () => setModalGap(null) }, /* @__PURE__ */ React.createElement("div", { className: "sheet", onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("h3", { style: { margin: "0 0 14px", fontWeight: 900 } }, t("gap_num", userLang), " (", modalGap.n, ")"), (sec.items.find((x) => x.n === modalGap.n)?.opts || []).map((opt, idx) => {
        const isSel = ans[keyOf(modalGap.n)] === opt;
        return /* @__PURE__ */ React.createElement(
          "button",
          {
            key: idx,
            className: `opt ${isSel ? "sel" : ""}`,
            onClick: () => pick(sec.items.find((x) => x.n === modalGap.n), opt),
            style: { padding: 13 }
          },
          /* @__PURE__ */ React.createElement("span", { className: "de", style: { fontWeight: 800, fontSize: "1rem" } }, opt)
        );
      }))), activeGap && activeGap.prefix === prefix && sec.type === "sprach2" && /* @__PURE__ */ React.createElement("div", { className: "overlay", onClick: () => setActiveGap(null) }, /* @__PURE__ */ React.createElement("div", { className: "sheet", onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 } }, /* @__PURE__ */ React.createElement("h3", { style: { margin: 0, fontWeight: 900 } }, t("choose_word_gap", userLang), " (", activeGap.n, ")"), ans[keyOf(activeGap.n)] && /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          onClick: () => {
            setAns((prev) => {
              const next = { ...prev };
              delete next[keyOf(activeGap.n)];
              return next;
            });
            setActiveGap(null);
          },
          style: { background: "var(--badbg)", color: "var(--badc)", border: "none", borderRadius: 8, padding: "6px 10px", fontWeight: 800, cursor: "pointer", fontSize: "0.8rem" }
        },
        t("reset_btn", userLang)
      )), /* @__PURE__ */ React.createElement("div", { className: "word-bank" }, bankWords.map((w) => {
        const isCurrent = ans[keyOf(activeGap.n)] === w.w;
        const isUsed = !isCurrent && Object.entries(ans).some(([k, v]) => k.startsWith(prefix) && v === w.w);
        return /* @__PURE__ */ React.createElement(
          "button",
          {
            key: w.k,
            type: "button",
            className: "word-btn" + (isUsed ? " used" : ""),
            onClick: () => pickSprach2(w.w),
            style: isCurrent ? { borderColor: "var(--sel-border)", background: "var(--sel-bg)", color: "var(--sel-ink)" } : void 0
          },
          /* @__PURE__ */ React.createElement("span", { className: "letter", style: { width: 22, height: 22, fontSize: "0.72rem" } }, w.k),
          /* @__PURE__ */ React.createElement("span", { className: "de" }, w.w)
        );
      })))));
    };
    const subbarTitle = currentSection?.type === "headings" ? t("headings_label", userLang).toUpperCase() : currentSection?.type === "matching" ? t("situations_label", userLang).toUpperCase() : currentSection?.sub || "TELC";
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("header", { className: "header" }, /* @__PURE__ */ React.createElement("div", { className: "brand" }, /* @__PURE__ */ React.createElement("button", { onClick: onBack, className: "btnI", "aria-label": t("back_btn", userLang) }, /* @__PURE__ */ React.createElement(Icon.Left, null)), /* @__PURE__ */ React.createElement("div", { className: "brand-text" }, /* @__PURE__ */ React.createElement("div", { className: "header-title de", style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: exam.title, lang: userLang }), modActive && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, compact: true })), /* @__PURE__ */ React.createElement("div", { className: "header-subtitle de" }, exam.level, " · ", exam.sub || "Exam"))), /* @__PURE__ */ React.createElement("div", { className: "header-actions" }, /* @__PURE__ */ React.createElement(ExamTimerPill, { timerSeconds, resetKey: `${exam.id}_${timerResetKey}`, paused: done !== null, onExpire: handleExpire }), onToggleDark && /* @__PURE__ */ React.createElement("button", { onClick: onToggleDark, className: "btnI", "aria-label": "Theme" }, dark ? /* @__PURE__ */ React.createElement(Icon.Sun, { s: 16 }) : /* @__PURE__ */ React.createElement(Icon.Moon, { s: 16 })))), /* @__PURE__ */ React.createElement("div", { className: "exam-subbar" }, /* @__PURE__ */ React.createElement("div", { className: "exam-subbar-inner" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, minWidth: 0 } }, /* @__PURE__ */ React.createElement("span", { dir: "ltr", className: "de", style: { fontSize: "0.74rem", fontWeight: 900, color: "var(--muted)", letterSpacing: "0.05em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, subbarTitle), /* @__PURE__ */ React.createElement("span", { dir: "ltr", className: "mono", style: { fontSize: "0.76rem", fontWeight: 900, color: "var(--ink)", padding: "3px 9px", borderRadius: 8, background: "var(--card)", border: "1px solid var(--line)", flexShrink: 0 } }, totalAnswered, " / ", totalItems)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0 } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => setShowKeywords((v) => !v),
        className: `btnI ${showKeywords ? "active" : ""}`,
        title: t("keywords_btn", userLang),
        "aria-label": t("keywords_btn", userLang),
        style: showKeywords ? { borderColor: "var(--sel-border)", background: "var(--sel-bg)", color: "var(--sel-ink)" } : void 0
      },
      /* @__PURE__ */ React.createElement(Icon.Highlighter, { c: showKeywords ? "var(--sel-ink)" : "var(--text)", s: 15 })
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => setShuffleSeed((s) => s + 1),
        className: "btnI",
        title: t("shuffle_btn", userLang),
        "aria-label": t("shuffle_btn", userLang)
      },
      /* @__PURE__ */ React.createElement(Icon.Shuffle, { c: "var(--text)", s: 15 })
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => setShowTranslation(!showTranslation),
        className: `btnI ${showTranslation ? "active" : ""}`,
        title: t("translate_btn", userLang),
        "aria-label": t("translate_btn", userLang)
      },
      /* @__PURE__ */ React.createElement(Icon.Translate, { c: "var(--text)", s: 15 })
    ), onRetryRandom && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onRetryRandom, className: "btnI", title: t("new_random", userLang), style: { borderColor: "var(--sel-border)", background: "var(--sel-bg)", color: "var(--sel-ink)" } }, /* @__PURE__ */ React.createElement(Icon.Spark, { c: "var(--sel-ink)", s: 15 }))))), /* @__PURE__ */ React.createElement("div", { className: "container-main" }, done !== null && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 20, borderColor: passed ? "var(--okc)" : "var(--badc)", background: "var(--card)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 16 } }, /* @__PURE__ */ React.createElement(ExamScoreRing, { score, max: total, color: passed ? "var(--okc)" : "var(--badc)" }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { display: "inline-block", padding: "4px 10px", borderRadius: 8, background: passed ? "var(--okbg)" : "var(--badbg)", color: passed ? "var(--okc)" : "var(--badc)", fontWeight: 900, fontSize: "0.78rem", marginBottom: 6 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: passed ? "ناجح (Bestanden)" : "يحتاج مراجعة (Nicht bestanden)", lang: userLang }), " · ", pct, "%"), /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "1.12rem" } }, t("score_report", userLang)), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontSize: "0.84rem", color: "var(--muted)", marginTop: 2 } }, Number.isInteger(score) ? score : score.toFixed(1), " / ", total, " Pkt"))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" } }, onRetryRandom && /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: onRetryRandom,
        className: "auth-btn gold-cta",
        style: { width: "auto", padding: "10px 16px" }
      },
      /* @__PURE__ */ React.createElement(Icon.Spark, { c: "var(--gold-btn-ink)", s: 16 }),
      /* @__PURE__ */ React.createElement("span", null, t("new_random", userLang))
    ))), /* @__PURE__ */ React.createElement(
      VoiceExplanationPlayer,
      {
        lessonTitle: stripVariantTitle(exam.title),
        level: exam.level || "B1",
        sectionType: exam.sub || "Lesen",
        userLang,
        score,
        max: total,
        items: voiceItems
      }
    ), exam._isFull && /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 8, marginTop: 16, paddingTop: 14, borderTop: "1px solid var(--line)" } }, sectionResults.map((r) => {
      const secPass = r.max > 0 && r.score / r.max >= 0.6;
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: r.sIdx,
          type: "button",
          onClick: () => setActiveSecIdx(r.sIdx),
          style: {
            padding: "10px 12px",
            borderRadius: 12,
            border: `1.5px solid ${activeSecIdx === r.sIdx ? themeColor : "var(--line)"}`,
            background: "var(--surface)",
            color: "var(--text)",
            textAlign: "left",
            cursor: "pointer"
          }
        },
        /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "0.8rem", color: "var(--muted)" } }, r.sec.sub || `Teil ${r.sIdx + 1}`),
        /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontWeight: 900, fontSize: "1rem", marginTop: 3, color: secPass ? "var(--okc)" : "var(--badc)" } }, Number.isInteger(r.score) ? r.score : r.score.toFixed(1), " / ", r.max, " Pkt")
      );
    }))), exam._isFull && sections.length > 1 && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, overflowX: "auto", padding: 6, borderRadius: 14, background: "var(--card)", border: "1px solid var(--line)", marginBottom: 14 } }, sectionResults.map((r) => {
      const active = r.sIdx === activeSecIdx;
      const tabMod = isModifiedVersion(r.sec);
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: r.sIdx,
          type: "button",
          onClick: () => {
            setActiveSecIdx(r.sIdx);
            setModalGap(null);
            setActiveGap(null);
            window.scrollTo({ top: 0, behavior: "smooth" });
          },
          style: {
            flex: "1 0 auto",
            padding: "9px 12px",
            borderRadius: 10,
            border: active ? "1.5px solid var(--ink)" : "1.5px solid transparent",
            background: active ? "var(--ink)" : "transparent",
            color: active ? "var(--card)" : "var(--text)",
            fontWeight: 900,
            fontSize: "0.82rem",
            cursor: "pointer",
            whiteSpace: "nowrap",
            display: "flex",
            alignItems: "center",
            gap: 6
          }
        },
        /* @__PURE__ */ React.createElement("span", { className: "de" }, r.sec.sub || `Teil ${r.sIdx + 1}`),
        tabMod && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, compact: true }),
        /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontSize: "0.72rem", opacity: 0.8 } }, done !== null ? `${r.score}/${r.max}` : `${r.answered}/${r.itemCount} · ${r.max}P`)
      );
    })), exam._isFull ? currentSection ? renderSection(currentSection, activeSecIdx) : null : sections.map((sec, idx) => renderSection(sec, idx))), /* @__PURE__ */ React.createElement("div", { className: "bottom-bar" }, /* @__PURE__ */ React.createElement("div", { className: "bottom-bar-inner" }, done !== null && /* @__PURE__ */ React.createElement("div", { style: { display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 10px", borderRadius: 10, background: "var(--surface)", border: "1px solid var(--line)", flexShrink: 0 } }, /* @__PURE__ */ React.createElement(Icon.Trophy, { c: passed ? "var(--okc)" : "var(--badc)", s: 16 }), /* @__PURE__ */ React.createElement("div", { dir: "ltr", className: "mono", style: { fontWeight: 900, fontSize: "0.86rem", color: passed ? "var(--okc)" : "var(--badc)" } }, formatScoreVal(score), "/", formatScoreVal(total))), exam._isFull && activeSecIdx > 0 ? /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => {
          setActiveSecIdx((i) => Math.max(0, i - 1));
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
        className: "btn-prev-bar"
      },
      /* @__PURE__ */ React.createElement(Icon.Left, { s: 16 })
    ) : prevExam && onOpenExam ? /* @__PURE__ */ React.createElement("button", { onClick: () => onOpenExam(prevExam), className: "btn-prev-bar", "aria-label": t("prev_lesson", userLang) }, /* @__PURE__ */ React.createElement(Icon.Left, { s: 16 })) : exam._isRandom ? /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onBack, className: "btn-prev-bar" }, /* @__PURE__ */ React.createElement(Icon.Left, { s: 16 })) : null, /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => {
          if (done !== null) {
            setAns({});
            setDone(null);
            setExcluded({});
            setShowKeywords(false);
            setTimerResetKey((k) => k + 1);
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else {
            triggerFinishExam();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        },
        className: "btn-correct-bar"
      },
      done !== null ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Icon.RotateCcw, { c: "var(--check-ink)", s: 16 }), /* @__PURE__ */ React.createElement("span", null, t("reset_btn", userLang))) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Icon.Check, { c: "var(--check-ink)", s: 16 }), /* @__PURE__ */ React.createElement("span", { className: "de" }, "Prüfen"))
    ), exam._isFull && activeSecIdx < sections.length - 1 ? /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => {
          setActiveSecIdx((i) => Math.min(sections.length - 1, i + 1));
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
        className: "btn-prev-bar"
      },
      /* @__PURE__ */ React.createElement("span", null, t("next_btn_short", userLang), " (", sections[activeSecIdx + 1]?.sub || `Teil ${activeSecIdx + 2}`, ")"),
      /* @__PURE__ */ React.createElement(Icon.Right, { s: 16 })
    ) : nextExam && onOpenExam ? /* @__PURE__ */ React.createElement("button", { onClick: () => onOpenExam(nextExam, examList, timerSeconds), className: "btn-prev-bar" }, /* @__PURE__ */ React.createElement("span", null, t("next_btn_short", userLang)), /* @__PURE__ */ React.createElement(Icon.Right, { s: 16 })) : onRetryRandom ? /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onRetryRandom, className: "btn-prev-bar gold-cta" }, /* @__PURE__ */ React.createElement(Icon.Spark, { c: "var(--gold-btn-ink)", s: 15 }), /* @__PURE__ */ React.createElement("span", null, t("new_random", userLang))) : null)));
  }
  var FULL_EXAM_PARTS = [
    { key: "teil1", label: "Teil 1", catRegSuffix: "_lesen_t1" },
    { key: "teil2", label: "Teil 2", catRegSuffix: "_lesen_t2" },
    { key: "teil3", label: "Teil 3", catRegSuffix: "_lesen_t3" },
    { key: "sprach1", label: "Sprachbaustein 1", catRegSuffix: "_sprach_1" },
    { key: "sprach2", label: "Sprachbaustein 2", catRegSuffix: "_sprach_2" }
  ];
  function buildNamedFullExams(level, rawLesenPool, catalogMap, hasAccess) {
    const isB2 = level === "B2";
    const pool = rawLesenPool || {};
    const pickPlainVer = (grp) => {
      const vers = grp?.versions || [];
      const plain = vers.find((v, i) => !isModifiedVersion(v, vers.slice(0, i + 1)));
      return plain || vers[0] || null;
    };
    const pickModVer = (grp) => {
      const vers = grp?.versions || [];
      return vers.find((v, i) => isModifiedVersion(v, vers.slice(0, i + 1))) || null;
    };
    const partGroups = {};
    for (const part of FULL_EXAM_PARTS) {
      const allArr = Array.isArray(pool[part.key]) ? pool[part.key] : [];
      const capped = hasAccess ? allArr : allArr.slice(0, FREE_PREVIEW_LIMIT);
      partGroups[part.key] = groupLessonsList(capped);
    }
    const unlocked = [];
    const locked = [];
    if (!isB2) {
      const topicMap = /* @__PURE__ */ new Map();
      for (const part of FULL_EXAM_PARTS) {
        for (const grp of partGroups[part.key]) {
          const key = grp.baseKey || normalizeTitle(grp.displayTitle);
          if (!key) continue;
          if (!topicMap.has(key)) {
            topicMap.set(key, {
              baseKey: key,
              displayTitle: grp.displayTitle,
              parts: {}
            });
          }
          const entry = topicMap.get(key);
          if (!entry.parts[part.key]) {
            entry.parts[part.key] = grp;
          }
        }
      }
      const completeKeys = /* @__PURE__ */ new Set();
      for (const entry of topicMap.values()) {
        const plainSections = FULL_EXAM_PARTS.map((p) => {
          const item = pickPlainVer(entry.parts[p.key]);
          return item ? { ...item, sub: p.label } : null;
        }).filter(Boolean);
        const isCompleteEnough = hasAccess ? plainSections.length >= 3 : plainSections.length === 5 || plainSections.length >= 4 && Boolean(entry.parts.teil1);
        if (isCompleteEnough) {
          completeKeys.add(entry.baseKey);
          const plainExam = {
            id: `full_b1_${entry.baseKey}`,
            baseKey: `full_b1_${entry.baseKey}`,
            title: entry.displayTitle,
            displayTitle: entry.displayTitle,
            sub: `${plainSections.length} Teile · 90 Min · 105 Pkt`,
            level: "B1",
            _isFull: true,
            _partCount: plainSections.length,
            sections: plainSections
          };
          const hasUnlockedModPart = FULL_EXAM_PARTS.some((p) => Boolean(pickModVer(entry.parts[p.key])));
          const versions = [plainExam];
          if (hasUnlockedModPart) {
            const modSections = FULL_EXAM_PARTS.map((p) => {
              const grp = entry.parts[p.key];
              const mVer = pickModVer(grp);
              const pVer = pickPlainVer(grp);
              if (mVer) return { ...mVer, _isModified: true, sub: p.label };
              return pVer ? { ...pVer, sub: p.label } : null;
            }).filter(Boolean);
            versions.push({
              id: `full_b1_${entry.baseKey}_mod`,
              baseKey: `full_b1_${entry.baseKey}`,
              title: `${entry.displayTitle} (معدل)`,
              displayTitle: `${entry.displayTitle} (معدل)`,
              sub: `${modSections.length} Teile · 90 Min · 105 Pkt`,
              level: "B1",
              _isFull: true,
              _isModified: true,
              _partCount: modSections.length,
              sections: modSections
            });
          }
          const primaryHasMod = isModifiedVersion(plainExam) || hasUnlockedModPart;
          unlocked.push({
            ...plainExam,
            hasMod: primaryHasMod,
            versions,
            lockedVersions: []
          });
        }
      }
      if (!hasAccess) {
        const catT1 = catalogMap?.b1_lesen_t1 || [];
        const catGroups = groupLessonsList(catT1.map((c) => ({ id: c.lesson_key, title: c.title, lesson_order: c.lesson_order })));
        for (const cg of catGroups) {
          const bk = cg.baseKey || normalizeTitle(cg.displayTitle);
          if (!bk) continue;
          const unlockedMatch = unlocked.find((u) => u.baseKey === `full_b1_${bk}`);
          const modCatalogVers = (cg.versions || []).filter((v, idx) => isModifiedVersion(v, cg.versions.slice(0, idx + 1)));
          if (unlockedMatch && modCatalogVers.length > 0) {
            for (const mv of modCatalogVers) {
              if (!unlockedMatch.versions.some((uv) => uv.id === `full_b1_${bk}_mod`)) {
                unlockedMatch.lockedVersions.push({
                  id: mv.id || `locked_full_b1_${bk}_mod`,
                  title: mv.title || `${cg.displayTitle} (معدل)`,
                  level: "B1",
                  _isLocked: true,
                  _isModified: true
                });
                unlockedMatch.hasMod = true;
              }
            }
            continue;
          }
          if (completeKeys.has(bk)) continue;
          completeKeys.add(bk);
          locked.push({
            id: `locked_full_b1_${bk}`,
            baseKey: `locked_full_b1_${bk}`,
            title: cg.displayTitle,
            displayTitle: cg.displayTitle,
            level: "B1",
            lesson_order: cg.versions?.[0]?.lesson_order,
            hasMod: cg.versions?.some((v, idx) => isModifiedVersion(v, cg.versions.slice(0, idx + 1))),
            _isLocked: true
          });
        }
      }
    } else {
      const minLen = Math.min(...FULL_EXAM_PARTS.map((p) => partGroups[p.key].length));
      for (let i = 0; i < minLen; i++) {
        const sections = FULL_EXAM_PARTS.map((p) => {
          const item = pickPlainVer(partGroups[p.key][i]);
          return item ? { ...item, sub: p.label } : null;
        }).filter(Boolean);
        if (sections.length >= 4) {
          const leadTitle = stripVariantTitle(partGroups.teil1[i]?.displayTitle || sections[0]?.title || `Prüfung ${i + 1}`);
          const examTitle = `B2 Prüfung ${i + 1} · ${leadTitle}`;
          const hasModInParts = FULL_EXAM_PARTS.some((p) => Boolean(pickModVer(partGroups[p.key][i])));
          const plainExam = {
            id: `full_b2_${i + 1}_${partGroups.teil1[i]?.baseKey || i}`,
            baseKey: `full_b2_${i + 1}`,
            title: examTitle,
            displayTitle: examTitle,
            sub: sections.map((s, idx) => `${idx + 1}. ${stripVariantTitle(s.title)}`).slice(0, 3).join(" · "),
            level: "B2",
            _isFull: true,
            _partCount: sections.length,
            sections
          };
          const versions = [plainExam];
          if (hasModInParts) {
            const modSections = FULL_EXAM_PARTS.map((p) => {
              const grp = partGroups[p.key][i];
              const mVer = pickModVer(grp);
              const pVer = pickPlainVer(grp);
              if (mVer) return { ...mVer, _isModified: true, sub: p.label };
              return pVer ? { ...pVer, sub: p.label } : null;
            }).filter(Boolean);
            versions.push({
              ...plainExam,
              id: `full_b2_${i + 1}_mod`,
              title: `${examTitle} (معدل)`,
              displayTitle: `${examTitle} (معدل)`,
              _isModified: true,
              sections: modSections
            });
          }
          unlocked.push({
            ...plainExam,
            hasMod: hasModInParts,
            versions,
            lockedVersions: []
          });
        }
      }
      if (!hasAccess) {
        const catT2 = catalogMap?.b2_lesen_t2 || [];
        const catT1 = catalogMap?.b2_lesen_t1 || [];
        const catGroups = groupLessonsList(catT1.map((c) => ({ id: c.lesson_key, title: c.title, lesson_order: c.lesson_order })));
        const totalLockedSets = Math.min(28, Math.max(catT2.length ? 26 : 0, catGroups.length));
        for (let i = minLen; i < totalLockedSets; i++) {
          const cg = catGroups[i];
          const leadTitle = cg ? stripVariantTitle(cg.displayTitle) : `Modelltest ${i + 1}`;
          locked.push({
            id: `locked_full_b2_${i + 1}`,
            baseKey: `locked_full_b2_${i + 1}`,
            title: `B2 Prüfung ${i + 1} · ${leadTitle}`,
            displayTitle: `B2 Prüfung ${i + 1} · ${leadTitle}`,
            level: "B2",
            lesson_order: i + 1,
            hasMod: cg?.versions?.some((v, idx) => isModifiedVersion(v, cg.versions.slice(0, idx + 1))),
            _isLocked: true
          });
        }
      }
    }
    return { unlocked, locked };
  }
  function LesenView({ level, onChangeLevel, userLang, hasAccess, catalogMap, onOpenExam, onGoPruefung, onUpgrade, bundleLoading, activeTabProp, onChangeTab }) {
    const isB2 = level === "B2";
    const [localActiveTab, setLocalActiveTab] = useState("Prüfungen");
    const activeTab = activeTabProp || localActiveTab;
    const setActiveTab = onChangeTab || setLocalActiveTab;
    const [search, setSearch] = useState("");
    const [sortMode, setSortMode] = useState("default");
    const [visibleCount, setVisibleCount] = useState(28);
    const [versionModal, setVersionModal] = useState(null);
    const progress = useProgressState();
    useEffect(() => {
      setVisibleCount(28);
    }, [activeTab, level, search]);
    const tabMap = [
      { id: "Prüfungen", key: "pruefungen", isFullTab: true, IconComp: Icon.Book },
      { id: "Teile 1", key: "teil1", reg: `${isB2 ? "b2" : "b1"}_lesen_t1`, IconComp: Icon.List },
      { id: "Teile 2", key: "teil2", reg: `${isB2 ? "b2" : "b1"}_lesen_t2`, IconComp: Icon.List },
      { id: "Teile 3", key: "teil3", reg: `${isB2 ? "b2" : "b1"}_lesen_t3`, IconComp: Icon.List },
      { id: "Sprach 1", key: "sprach1", reg: `${isB2 ? "b2" : "b1"}_sprach_${isB2 ? "1" : "t1"}`, IconComp: Icon.Layers },
      { id: "Sprach 2", key: "sprach2", reg: `${isB2 ? "b2" : "b1"}_sprach_${isB2 ? "2" : "t2"}`, IconComp: Icon.Layers }
    ];
    const isPruefungenTab = activeTab === "Prüfungen";
    const currentTabMeta = tabMap.find((x) => x.id === activeTab) || tabMap[1];
    const rawLesenPool = window.SAHLA_DATA?.[isB2 ? "b2" : "b1"]?.lesen || {};
    const allRawExams = !isPruefungenTab ? rawLesenPool[currentTabMeta.key] || [] : [];
    const rawExams = hasAccess ? allRawExams : allRawExams.slice(0, FREE_PREVIEW_LIMIT);
    const allCatalogForTab = !isPruefungenTab ? catalogMap[currentTabMeta.reg] || [] : [];
    const sectionSortKey = isPruefungenTab ? `lesen_${level}_full_exams` : `lesen_${level}_${currentTabMeta.key}`;
    const fullExamsData = useMemo(
      () => buildNamedFullExams(level, rawLesenPool, catalogMap, hasAccess),
      [level, rawLesenPool, catalogMap, hasAccess, bundleLoading]
    );
    const filteredFullUnlocked = useMemo(() => {
      const q = search.toLowerCase();
      const list = fullExamsData.unlocked.filter(
        (ex) => !q || String(ex.title || "").toLowerCase().includes(q) || String(ex.sub || "").toLowerCase().includes(q)
      );
      if (sortMode === "low" || sortMode === "high") {
        return [...list].sort((a, b) => {
          const pa = getGroupProgress(a, progress.scores) || progress.scores?.[String(a.id)];
          const pb = getGroupProgress(b, progress.scores) || progress.scores?.[String(b.id)];
          const ra = pa && pa.max > 0 ? pa.score / pa.max : sortMode === "low" ? 999 : -1;
          const rb = pb && pb.max > 0 ? pb.score / pb.max : sortMode === "low" ? 999 : -1;
          return sortMode === "low" ? ra - rb : rb - ra;
        });
      }
      if (sortMode === "custom") {
        const orderIds = getCustomOrderIds(sectionSortKey);
        if (orderIds.length > 0) {
          const idxMap = new Map(orderIds.map((id, i) => [id, i]));
          return [...list].sort((a, b) => (idxMap.has(a.baseKey) ? idxMap.get(a.baseKey) : 9999) - (idxMap.has(b.baseKey) ? idxMap.get(b.baseKey) : 9999));
        }
      }
      return list;
    }, [fullExamsData.unlocked, search, sortMode, progress.scores, sectionSortKey]);
    const filteredFullLocked = useMemo(() => {
      if (hasAccess) return [];
      const q = search.toLowerCase();
      return fullExamsData.locked.filter((ex) => !q || String(ex.title || "").toLowerCase().includes(q));
    }, [fullExamsData.locked, hasAccess, search]);
    const allGrouped = useMemo(() => groupLessonsList(rawExams), [rawExams]);
    const { enrichedUnlocked, lockedGroups } = useMemo(
      () => attachLockedCatalogMods(allGrouped, allCatalogForTab, hasAccess, level),
      [allGrouped, allCatalogForTab, hasAccess, level]
    );
    const totalTeilTopics = isPruefungenTab ? fullExamsData.unlocked.length + (hasAccess ? 0 : fullExamsData.locked.length) : countTotalTopicGroups(enrichedUnlocked, allCatalogForTab, hasAccess);
    const completedGroupsCount = isPruefungenTab ? fullExamsData.unlocked.filter((ex) => Boolean(getGroupProgress(ex, progress.scores) || progress.scores?.[String(ex.id)])).length : enrichedUnlocked.filter((g) => Boolean(getGroupProgress(g, progress.scores))).length;
    const groupedUnlocked = useMemo(() => {
      const q = search.toLowerCase();
      const filtered = enrichedUnlocked.filter(
        (g) => !q || g.displayTitle.toLowerCase().includes(q) || g.versions.some((v) => String(v.title || "").toLowerCase().includes(q))
      );
      return sortGroupedLessons(filtered, sortMode, progress.scores, sectionSortKey);
    }, [enrichedUnlocked, search, sortMode, progress.scores, sectionSortKey]);
    const filteredLockedGroups = useMemo(() => {
      if (hasAccess) return [];
      const q = search.toLowerCase();
      return lockedGroups.filter(
        (g) => !q || g.displayTitle.toLowerCase().includes(q) || g.versions.some((v) => String(v.title || "").toLowerCase().includes(q))
      );
    }, [lockedGroups, hasAccess, search]);
    const moveCustomGroup = (baseKey, dir) => {
      const curKeys = (isPruefungenTab ? filteredFullUnlocked : groupedUnlocked).map((g) => g.baseKey);
      const idx = curKeys.indexOf(baseKey);
      const target = idx + dir;
      if (idx < 0 || target < 0 || target >= curKeys.length) return;
      const next = [...curKeys];
      [next[idx], next[target]] = [next[target], next[idx]];
      saveCustomOrderIds(sectionSortKey, next);
    };
    const firstLockedCat = filteredLockedGroups[0]?.versions?.[0];
    const hideFirstLockedAfterTeaser = Boolean(firstLockedCat?.is_teaser && filteredLockedGroups[0]?.versions?.length === 1);
    return /* @__PURE__ */ React.createElement("div", { className: "container-main" }, /* @__PURE__ */ React.createElement("div", { className: "section-top-row" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement("h1", { className: "de", style: { fontSize: "1.7rem", fontWeight: 900, margin: 0 } }, "Lesen"), /* @__PURE__ */ React.createElement(ProgressCounterPill, { completed: completedGroupsCount, total: totalTeilTopics })), /* @__PURE__ */ React.createElement(LevelSwitcher, { level, onChange: onChangeLevel })), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, background: "var(--card)", padding: 8, borderRadius: 16, border: "1px solid var(--line)", marginBottom: 14 } }, tabMap.map((tb) => {
      const active = tb.id === activeTab;
      const TbIcon = tb.IconComp;
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: tb.id,
          onClick: () => setActiveTab(tb.id),
          style: {
            padding: "10px 6px",
            borderRadius: 12,
            border: active ? "1.5px solid var(--ink)" : "1.5px solid transparent",
            background: active ? "var(--ink)" : "transparent",
            color: active ? "var(--card)" : "var(--muted)",
            fontWeight: 900,
            fontSize: "0.82rem",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4
          }
        },
        /* @__PURE__ */ React.createElement(TbIcon, { c: active ? "var(--card)" : "var(--muted)", s: 16 }),
        /* @__PURE__ */ React.createElement("span", null, tb.id)
      );
    })), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "text",
        className: "auth-input",
        placeholder: t("search_ph", userLang),
        value: search,
        onChange: (e) => setSearch(e.target.value)
      }
    ), /* @__PURE__ */ React.createElement(SortDropdown, { sortMode, onChange: setSortMode, userLang }), bundleLoading && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 14, textAlign: "center", color: "var(--muted)" } }, t("loading_lessons", userLang)), isPruefungenTab ? /* @__PURE__ */ React.createElement(React.Fragment, null, onGoPruefung && /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "card",
        onClick: onGoPruefung,
        style: {
          padding: "12px 16px",
          cursor: "pointer",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 10,
          borderColor: "var(--gold-border)",
          background: "var(--gold-soft)"
        }
      },
      /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10, minWidth: 0 } }, /* @__PURE__ */ React.createElement(Icon.Grad, { c: "var(--gold)", s: 18 }), /* @__PURE__ */ React.createElement("div", { style: { minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.88rem", color: "var(--ink)" } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: `امتحان عشوائي فوري (${level})`, lang: userLang })), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.74rem", color: "var(--muted)" } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: "توليد امتحان عشوائي بجميع الأجزاء 1–5 مع توقيت 90 دقيقة", lang: userLang })))),
      /* @__PURE__ */ React.createElement(Icon.Right, { c: "var(--gold)", s: 16 })
    ), filteredFullUnlocked.slice(0, visibleCount).map((ex, idx) => {
      const rec = getGroupProgress(ex, progress.scores) || progress.scores?.[String(ex.id)];
      const totalVerCount = (ex.versions?.length || 1) + (ex.lockedVersions?.length || 0);
      const exHasMod = Boolean(ex.hasMod || (ex.versions || []).some((v, vi) => isModifiedVersion(v, (ex.versions || []).slice(0, vi + 1))) || (ex.lockedVersions || []).some((v) => isModifiedVersion(v)));
      return /* @__PURE__ */ React.createElement(
        "div",
        {
          key: ex.id || idx,
          className: "card",
          onClick: () => {
            if (totalVerCount > 1) setVersionModal(ex);
            else onOpenExam(ex.versions?.[0] || ex, filteredFullUnlocked, 5400);
          },
          style: { padding: "16px 18px", cursor: "pointer" }
        },
        /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement("div", { style: { minWidth: 0, flex: 1 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "1.08rem", color: "var(--ink)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: ex.displayTitle, lang: userLang })), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.78rem", color: "var(--muted)", marginTop: 3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, ex._partCount, " Teile · Teil 1 – Sprachbaustein 2")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0 } }, exHasMod && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, compact: true }), totalVerCount > 1 && /* @__PURE__ */ React.createElement("span", { className: "badge-mods" }, /* @__PURE__ */ React.createElement(Icon.Layers, { c: "var(--okc)", s: 12 }), /* @__PURE__ */ React.createElement("span", null, totalVerCount, " ", t("mods_short", userLang))), sortMode === "custom" && /* @__PURE__ */ React.createElement("div", { style: { display: "inline-flex", gap: 4, flexShrink: 0 }, onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => moveCustomGroup(ex.baseKey, -1), className: "btnI", style: { width: 28, height: 28 } }, /* @__PURE__ */ React.createElement(Icon.ArrowUp, { s: 13 })), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => moveCustomGroup(ex.baseKey, 1), className: "btnI", style: { width: 28, height: 28 } }, /* @__PURE__ */ React.createElement(Icon.ArrowDown, { s: 13 }))))),
        /* @__PURE__ */ React.createElement("div", { style: { borderTop: "1px solid var(--line)", marginTop: 11, paddingTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement("span", { className: "mono", style: { padding: "3px 9px", borderRadius: 8, background: "var(--okbg)", border: "1px solid rgba(5, 150, 105, 0.30)", fontSize: "0.75rem", fontWeight: 900, color: "var(--okc)" } }, level), /* @__PURE__ */ React.createElement("span", { dir: "ltr", className: "mono", style: { display: "inline-flex", alignItems: "center", gap: 4, fontSize: "0.8rem", fontWeight: 800, color: "var(--muted)" } }, /* @__PURE__ */ React.createElement(Icon.Clock, { c: "var(--muted)", s: 14 }), "90 Min")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement(ScoreBadge, { rec }), /* @__PURE__ */ React.createElement(Icon.Right, { c: "var(--muted)", s: 16 })))
      );
    }), filteredFullUnlocked.length > visibleCount && /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => setVisibleCount((c) => c + 28),
        className: "auth-btn secondary",
        style: { marginBottom: 14 }
      },
      /* @__PURE__ */ React.createElement(AutoTrans, { text: `عرض المزيد (${filteredFullUnlocked.length - visibleCount})`, lang: userLang })
    ), !hasAccess && filteredFullLocked.map((ex, idx) => /* @__PURE__ */ React.createElement(
      "div",
      {
        key: ex.id || idx,
        className: "card",
        onClick: onUpgrade,
        style: { padding: 16, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }
      },
      /* @__PURE__ */ React.createElement("div", { style: { minWidth: 0, flex: 1 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 800, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: ex.displayTitle, lang: userLang })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, fontSize: "0.78rem", color: "var(--muted)", marginTop: 4 } }, /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontWeight: 900, color: "var(--gold)" } }, level), /* @__PURE__ */ React.createElement("span", null, "·"), /* @__PURE__ */ React.createElement("span", { dir: "ltr", className: "mono" }, "90 Min"), /* @__PURE__ */ React.createElement("span", null, "·"), /* @__PURE__ */ React.createElement("span", null, t("pro_badge", userLang)))),
      /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0 } }, ex.hasMod && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, compact: true }), /* @__PURE__ */ React.createElement(Icon.Lock, { c: "var(--gold)" }))
    ))) : /* @__PURE__ */ React.createElement(React.Fragment, null, groupedUnlocked.slice(0, visibleCount).map((grp, idx) => {
      const grpScore = getGroupProgress(grp, progress.scores);
      const tabChipLabel = `Nur ${activeTab.replace("Teile", "Teil")}`;
      const totalVerCount = grp.versions.length + (grp.lockedVersions?.length || 0);
      const grpHasMod = grp.versions.some((v, vi) => isModifiedVersion(v, grp.versions.slice(0, vi + 1))) || (grp.lockedVersions || []).some((v) => isModifiedVersion(v));
      return /* @__PURE__ */ React.createElement(
        "div",
        {
          key: grp.baseKey || idx,
          className: "card",
          onClick: () => {
            if (totalVerCount > 1) setVersionModal(grp);
            else onOpenExam(grp.versions[0], rawExams);
          },
          style: { padding: "16px 18px", cursor: "pointer" }
        },
        /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "1.08rem", color: "var(--ink)", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: grp.displayTitle, lang: userLang })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0 } }, grpHasMod && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, compact: true }), totalVerCount > 1 && /* @__PURE__ */ React.createElement("span", { className: "badge-mods" }, /* @__PURE__ */ React.createElement(Icon.Layers, { c: "var(--okc)", s: 12 }), /* @__PURE__ */ React.createElement("span", null, totalVerCount, " ", t("mods_short", userLang))), sortMode === "custom" && /* @__PURE__ */ React.createElement("div", { style: { display: "inline-flex", gap: 4 }, onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => moveCustomGroup(grp.baseKey, -1), className: "btnI", style: { width: 28, height: 28 } }, /* @__PURE__ */ React.createElement(Icon.ArrowUp, { s: 13 })), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => moveCustomGroup(grp.baseKey, 1), className: "btnI", style: { width: 28, height: 28 } }, /* @__PURE__ */ React.createElement(Icon.ArrowDown, { s: 13 }))))),
        /* @__PURE__ */ React.createElement("div", { style: { borderTop: "1px solid var(--line)", marginTop: 11, paddingTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement("span", { className: "mono", style: { padding: "2px 8px", borderRadius: 7, background: "var(--surface)", border: "1px solid var(--line)", fontSize: "0.74rem", fontWeight: 900, color: "var(--ink)" } }, level), /* @__PURE__ */ React.createElement("span", { className: "de", style: { fontSize: "0.78rem", fontWeight: 700, color: "var(--muted)" } }, tabChipLabel)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement(ScoreBadge, { rec: grpScore }), /* @__PURE__ */ React.createElement(Icon.Right, { c: "var(--muted)", s: 16 })))
      );
    }), groupedUnlocked.length > visibleCount && /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => setVisibleCount((c) => c + 28),
        className: "auth-btn secondary",
        style: { marginBottom: 14 }
      },
      /* @__PURE__ */ React.createElement(AutoTrans, { text: `عرض المزيد (${groupedUnlocked.length - visibleCount})`, lang: userLang })
    ), !hasAccess && filteredLockedGroups.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, firstLockedCat?.is_teaser && /* @__PURE__ */ React.createElement(TeaserLockCard, { catalogItem: firstLockedCat, userLang, onUpgrade }), filteredLockedGroups.slice(hideFirstLockedAfterTeaser ? 1 : 0).map((grp, idx) => {
      const firstVer = grp.versions[0] || {};
      const verCount = grp.versions.length;
      const lockedHasMod = grp.versions.some((v, vi) => isModifiedVersion(v, grp.versions.slice(0, vi + 1)));
      return /* @__PURE__ */ React.createElement(
        "div",
        {
          key: grp.baseKey || firstVer.id || idx,
          className: "card",
          onClick: () => {
            if (verCount > 1) setVersionModal(grp);
            else onUpgrade();
          },
          style: { padding: 16, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }
        },
        /* @__PURE__ */ React.createElement("div", { style: { minWidth: 0, flex: 1 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 800, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: grp.displayTitle, lang: userLang })), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.78rem", color: "var(--muted)" } }, firstVer.lesson_order ? `#${firstVer.lesson_order} · ` : "", t("pro_badge", userLang))),
        /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, flexShrink: 0 } }, lockedHasMod && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, compact: true }), verCount > 1 && /* @__PURE__ */ React.createElement("span", { className: "badge-mods" }, /* @__PURE__ */ React.createElement(Icon.Layers, { c: "var(--okc)", s: 12 }), /* @__PURE__ */ React.createElement("span", null, verCount, " ", t("mods_short", userLang))), /* @__PURE__ */ React.createElement(Icon.Lock, { c: "var(--gold)" }))
      );
    }))), /* @__PURE__ */ React.createElement(
      VersionsModal,
      {
        group: versionModal,
        userLang,
        progressMap: progress.scores,
        onSelect: (v) => {
          if (v?._isFull) {
            onOpenExam(v, filteredFullUnlocked, 5400);
          } else {
            onOpenExam(v, rawExams);
          }
          setVersionModal(null);
        },
        onUpgrade,
        onClose: () => setVersionModal(null)
      }
    ));
  }
  var SfxEngine = /* @__PURE__ */ (() => {
    let ctx = null;
    let activeAmbience = null;
    const getCtx = () => {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!ctx) ctx = new AC();
        if (ctx.state === "suspended") ctx.resume().catch(() => {
        });
        return ctx;
      } catch {
        return null;
      }
    };
    const tone = (ac, freq, startOffset, dur, type = "sine", gainVal = 0.14) => {
      const t0 = ac.currentTime + startOffset;
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(1e-4, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(2e-4, gainVal), t0 + 0.018);
      g.gain.exponentialRampToValueAtTime(1e-4, t0 + Math.max(0.04, dur));
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.04);
    };
    const noiseBurst = (ac, startOffset, dur, filterFreq = 900, gainVal = 0.03) => {
      const sampleRate = ac.sampleRate || 44100;
      const len = Math.max(256, Math.floor(sampleRate * dur));
      const buf = ac.createBuffer(1, len, sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = ac.createBufferSource();
      src.buffer = buf;
      const filter = ac.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = filterFreq;
      filter.Q.value = 1.4;
      const g = ac.createGain();
      const t0 = ac.currentTime + startOffset;
      g.gain.setValueAtTime(1e-4, t0);
      g.gain.exponentialRampToValueAtTime(gainVal, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(1e-4, t0 + dur);
      src.connect(filter);
      filter.connect(g);
      g.connect(ac.destination);
      src.start(t0);
      src.stop(t0 + dur + 0.03);
    };
    const stopAmbience = () => {
      if (!activeAmbience) return;
      try {
        const { src, gain, ac } = activeAmbience;
        const now = ac.currentTime;
        gain.gain.cancelScheduledValues(now);
        gain.gain.setTargetAtTime(1e-4, now, 0.08);
        setTimeout(() => {
          try {
            src.stop();
          } catch {
          }
          try {
            src.disconnect();
          } catch {
          }
          try {
            gain.disconnect();
          } catch {
          }
        }, 220);
      } catch {
      }
      activeAmbience = null;
    };
    const startAmbience = (kind) => {
      stopAmbience();
      if (!kind) return;
      const ac = getCtx();
      if (!ac) return;
      try {
        const sampleRate = ac.sampleRate || 44100;
        const len = sampleRate * 2;
        const buf = ac.createBuffer(1, len, sampleRate);
        const data = buf.getChannelData(0);
        let b0 = 0;
        let b1 = 0;
        for (let i = 0; i < len; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.996 * b0 + white * 0.04;
          b1 = 0.96 * b1 + white * 0.09;
          data[i] = (b0 + b1) * 0.45;
        }
        const src = ac.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const filter = ac.createBiquadFilter();
        const gain = ac.createGain();
        if (kind === "station") {
          filter.type = "lowpass";
          filter.frequency.value = 540;
          gain.gain.setValueAtTime(0.016, ac.currentTime);
        } else if (kind === "phone") {
          filter.type = "bandpass";
          filter.frequency.value = 1180;
          filter.Q.value = 2;
          gain.gain.setValueAtTime(0.01, ac.currentTime);
        } else if (kind === "traffic") {
          filter.type = "lowpass";
          filter.frequency.value = 420;
          gain.gain.setValueAtTime(0.014, ac.currentTime);
        } else {
          filter.type = "bandpass";
          filter.frequency.value = 920;
          filter.Q.value = 0.9;
          gain.gain.setValueAtTime(9e-3, ac.currentTime);
        }
        src.connect(filter);
        filter.connect(gain);
        gain.connect(ac.destination);
        src.start();
        activeAmbience = { src, gain, ac };
      } catch {
      }
    };
    const play = (name) => {
      const ac = getCtx();
      if (!ac || !name) return Promise.resolve();
      let ms = 420;
      try {
        switch (name) {
          case "phone_beep":
            tone(ac, 425, 0, 0.16, "sine", 0.14);
            tone(ac, 440, 0, 0.16, "sine", 0.09);
            noiseBurst(ac, 0.19, 0.05, 1600, 0.045);
            tone(ac, 950, 0.27, 0.34, "sine", 0.19);
            ms = 660;
            break;
          case "phone_end":
            noiseBurst(ac, 0, 0.04, 1400, 0.04);
            tone(ac, 425, 0.04, 0.16, "sine", 0.13);
            tone(ac, 425, 0.25, 0.16, "sine", 0.13);
            tone(ac, 425, 0.46, 0.16, "sine", 0.11);
            ms = 660;
            break;
          case "dtmf_1":
            tone(ac, 697, 0, 0.14, "sine", 0.12);
            tone(ac, 1209, 0, 0.14, "sine", 0.12);
            ms = 170;
            break;
          case "dtmf_2":
            tone(ac, 697, 0, 0.14, "sine", 0.12);
            tone(ac, 1336, 0, 0.14, "sine", 0.12);
            ms = 170;
            break;
          case "train_chime":
            tone(ac, 523.25, 0, 0.34, "triangle", 0.18);
            tone(ac, 1046.5, 0, 0.22, "sine", 0.06);
            tone(ac, 659.25, 0.22, 0.34, "triangle", 0.18);
            tone(ac, 1318.5, 0.22, 0.22, "sine", 0.06);
            tone(ac, 783.99, 0.44, 0.54, "triangle", 0.2);
            tone(ac, 1567.98, 0.44, 0.34, "sine", 0.06);
            noiseBurst(ac, 0.5, 0.35, 620, 0.028);
            ms = 980;
            break;
          case "airport_chime":
            tone(ac, 587.33, 0, 0.3, "sine", 0.16);
            tone(ac, 1174.66, 0, 0.18, "sine", 0.05);
            tone(ac, 739.99, 0.22, 0.3, "sine", 0.16);
            tone(ac, 880, 0.44, 0.54, "sine", 0.18);
            tone(ac, 1760, 0.44, 0.32, "sine", 0.06);
            ms = 960;
            break;
          case "store_chime":
            tone(ac, 659.25, 0, 0.26, "sine", 0.16);
            tone(ac, 1318.5, 0, 0.16, "sine", 0.05);
            tone(ac, 523.25, 0.24, 0.44, "sine", 0.16);
            ms = 700;
            break;
          case "hotel_bell":
            tone(ac, 1318.5, 0, 0.65, "sine", 0.16);
            tone(ac, 2637, 0, 0.38, "sine", 0.06);
            tone(ac, 3951, 0, 0.22, "sine", 0.03);
            ms = 640;
            break;
          case "radio_tune":
            noiseBurst(ac, 0, 0.16, 1850, 0.055);
            tone(ac, 740, 0.14, 0.1, "sine", 0.12);
            noiseBurst(ac, 0.23, 0.12, 1350, 0.04);
            tone(ac, 987.77, 0.34, 0.18, "triangle", 0.15);
            ms = 550;
            break;
          case "radio_news":
            noiseBurst(ac, 0, 0.11, 1750, 0.045);
            tone(ac, 440, 0.08, 0.13, "triangle", 0.16);
            tone(ac, 554.37, 0.21, 0.13, "triangle", 0.16);
            tone(ac, 659.25, 0.34, 0.16, "triangle", 0.17);
            tone(ac, 880, 0.5, 0.34, "sine", 0.18);
            ms = 860;
            break;
          case "traffic_radio":
            noiseBurst(ac, 0, 0.1, 1700, 0.04);
            tone(ac, 2350, 0.1, 0.16, "sine", 0.12);
            tone(ac, 2350, 0.3, 0.16, "sine", 0.12);
            tone(ac, 587.33, 0.5, 0.14, "triangle", 0.15);
            tone(ac, 880, 0.64, 0.28, "sine", 0.17);
            ms = 940;
            break;
          case "theater_chime":
            noiseBurst(ac, 0, 0.1, 1600, 0.035);
            tone(ac, 523.25, 0.06, 0.28, "triangle", 0.16);
            tone(ac, 659.25, 0.24, 0.28, "triangle", 0.16);
            tone(ac, 783.99, 0.42, 0.32, "triangle", 0.16);
            tone(ac, 1046.5, 0.6, 0.45, "sine", 0.18);
            ms = 1040;
            break;
          case "radio_outro":
            tone(ac, 880, 0, 0.14, "sine", 0.13);
            tone(ac, 659.25, 0.14, 0.16, "sine", 0.13);
            tone(ac, 440, 0.3, 0.28, "triangle", 0.13);
            noiseBurst(ac, 0.56, 0.09, 1500, 0.03);
            ms = 680;
            break;
          case "ad_jingle":
            tone(ac, 523.25, 0, 0.15, "triangle", 0.16);
            tone(ac, 659.25, 0.14, 0.15, "triangle", 0.16);
            tone(ac, 783.99, 0.28, 0.15, "triangle", 0.16);
            tone(ac, 1046.5, 0.42, 0.36, "sine", 0.18);
            ms = 800;
            break;
          case "item_bell":
            tone(ac, 880, 0, 0.24, "sine", 0.13);
            tone(ac, 1760, 0, 0.14, "sine", 0.045);
            ms = 340;
            break;
          default:
            tone(ac, 660, 0, 0.22, "sine", 0.11);
            ms = 260;
        }
      } catch {
        ms = 200;
      }
      return new Promise((res) => setTimeout(res, ms));
    };
    return { play, unlock: getCtx, startAmbience, stopAmbience };
  })();
  function inferSegmentContext(segment, prevSegment) {
    const prevTxt = String(prevSegment?.text || "").toLowerCase();
    const curTxt = String(segment?.text || "").toLowerCase();
    const txt = `${prevTxt} ${curTxt}`;
    let role = segment?.voice || "";
    if (!role) {
      const p = Number(segment?.pitch);
      if (!Number.isNaN(p) && p >= 1.07) role = "female";
      else if (!Number.isNaN(p) && p > 0 && p <= 0.93) role = "male";
      else role = "narrator";
    }
    if (role !== "narrator" && /\b(kind|mädchen|junge|schüler|schülerin|tochter|sohn|10 jahre|11 jahre|12 jahre|kleine)\b/i.test(txt)) {
      role = "child";
    }
    let sfxStart = segment?.sfxStart || "";
    let sfxEnd = segment?.sfxEnd || "";
    if (!sfxStart) {
      const isMetaRepeat = /sie hören den text noch einmal|ende des|ende von teil/i.test(curTxt);
      if (!isMetaRepeat) {
        if (/\b(telefon|anruf|mailbox|ansage|nachricht auf|sie rufen|hinterlassen sie|hotline|kundenservice|apparat|rückruf|störungsdienst|anrufbeantworter)\b/i.test(curTxt)) {
          sfxStart = "phone_beep";
        } else if (/\b(verkehrsdurchsage|verkehrsfunk|verkehrsmeldungen|autobahn|stau|rückreiseverkehr)\b/i.test(txt) && role !== "narrator") {
          sfxStart = "traffic_radio";
        } else if (/\b(theater|aufführung|bühne|schauspiel|oper)\b/i.test(txt) && role !== "narrator") {
          sfxStart = "theater_chime";
        } else if (/\b(bahnhof|hauptbahnhof|zug|gleis|abfahrt|ankunft|s-bahn|u-bahn|intercity|regionalbahn|endstation|db)\b/i.test(txt) && role !== "narrator") {
          sfxStart = "train_chime";
        } else if (/\b(flughafen|abflug|flugnummer|gate|boarding|passagiere|fluggesellschaft)\b/i.test(txt) && role !== "narrator") {
          sfxStart = "airport_chime";
        } else if (/\b(supermarkt|kaufhaus|sonderangebot|kasse|geschäft|filiale|rabatt|einkaufszentrum|flohmarkt)\b/i.test(curTxt) && role !== "narrator") {
          sfxStart = "store_chime";
        } else if (/\b(hotel|rezeption|zimmerreservierung|empfang|praxis|arzttermin)\b/i.test(curTxt) && role !== "narrator") {
          sfxStart = "hotel_bell";
        } else if (/\b(die nachrichten|radio|wetterbericht|sendung|studio|herzlich willkommen zu unserer|aufruf)\b/i.test(curTxt)) {
          sfxStart = "radio_news";
        } else if (/\b(werbung|angebot der woche|jetzt neu|gewinnspiel)\b/i.test(curTxt) && role !== "narrator") {
          sfxStart = "ad_jingle";
        } else if (/^\s*nummer\s+\d+/i.test(curTxt)) {
          sfxStart = "item_bell";
        }
      }
    }
    if (!sfxEnd) {
      if (/\b(auf wiederhören|vielen dank für ihren anruf|wir kontaktieren sie so bald wie möglich)\b/i.test(curTxt)) {
        sfxEnd = "phone_end";
      } else if (role === "narrator" && /\b(im radio|radio|verkehrsdurchsage)\b/i.test(curTxt)) {
        sfxEnd = "radio_tune";
      }
    }
    let ambience = segment?.ambience || "";
    if (!ambience && role !== "narrator") {
      if (sfxStart === "phone_beep" || /\b(telefon|anruf|mailbox|anschluss|störungsdienst|anrufbeantworter)\b/i.test(txt)) {
        ambience = "phone";
      } else if (sfxStart === "traffic_radio" || /\b(verkehrsdurchsage|autobahn|stau)\b/i.test(txt)) {
        ambience = "traffic";
      } else if (sfxStart === "train_chime" || sfxStart === "airport_chime" || sfxStart === "store_chime") {
        ambience = "station";
      } else if (sfxStart === "radio_news" || sfxStart === "theater_chime" || /\b(radio|sendung|interview|moderator|wetterbericht)\b/i.test(txt)) {
        ambience = "radio";
      }
    }
    return { role, sfxStart, sfxEnd, ambience };
  }
  function splitGermanChunks(text, maxLen = 225) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return [];
    if (clean.length <= maxLen) return [clean];
    const isSentenceEnd = (w) => {
      if (!/[.!?]$/.test(w)) return false;
      if (/^\d+\.$/.test(w)) return false;
      if (/^(dr|prof|nr|ca|vgl|bzw|usw|etc|str|hr|fr|st|mio|mrd|tel|fax)\.?$/i.test(w)) return false;
      return true;
    };
    const words = clean.split(" ");
    const sentences = [];
    let sBuf = [];
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      sBuf.push(w);
      if (isSentenceEnd(w) || i === words.length - 1) {
        sentences.push(sBuf.join(" "));
        sBuf = [];
      }
    }
    const chunks = [];
    let pack = "";
    const flushPack = () => {
      if (pack) {
        chunks.push(pack);
        pack = "";
      }
    };
    for (const sent of sentences) {
      if (sent.length <= maxLen) {
        if (!pack) {
          pack = sent;
        } else if (pack.length + 1 + sent.length <= maxLen) {
          pack += " " + sent;
        } else {
          flushPack();
          pack = sent;
        }
        continue;
      }
      flushPack();
      const sWords = sent.split(" ");
      let cur = "";
      let lastClauseEndIdx = -1;
      let curWords = [];
      for (let i = 0; i < sWords.length; i++) {
        const w = sWords[i];
        const next = cur ? cur + " " + w : w;
        if (next.length <= maxLen) {
          cur = next;
          curWords.push(w);
          if (/[,;:]$/.test(w)) lastClauseEndIdx = curWords.length - 1;
        } else {
          if (lastClauseEndIdx >= 0 && lastClauseEndIdx < curWords.length - 1) {
            chunks.push(curWords.slice(0, lastClauseEndIdx + 1).join(" "));
            const leftover = curWords.slice(lastClauseEndIdx + 1);
            curWords = [...leftover, w];
            cur = curWords.join(" ");
            lastClauseEndIdx = /[,;:]$/.test(w) ? curWords.length - 1 : -1;
          } else {
            if (cur) chunks.push(cur);
            curWords = [w];
            cur = w;
            lastClauseEndIdx = /[,;:]$/.test(w) ? 0 : -1;
          }
        }
      }
      if (cur) chunks.push(cur);
    }
    flushPack();
    return chunks;
  }
  function pickGermanVoice(role) {
    if (!window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const deVoices = voices.filter((v) => /^de([-_]|$)/i.test(v.lang));
    if (deVoices.length === 0) return null;
    const isFemaleName = (n) => /hedda|katja|petra|anna|amelie|marlene|vicki|clara|female|woman|frau|gisela|anja|leonie/i.test(n);
    const isMaleName = (n) => /stefan|conrad|killian|markus|hans|daniel|yannick|male|man|mann|klaus|florian|christoph/i.test(n);
    if (role === "female" || role === "child") {
      const f = deVoices.find((v) => isFemaleName(v.name));
      if (f) return f;
    } else if (role === "male") {
      const m = deVoices.find((v) => isMaleName(v.name));
      if (m) return m;
    }
    return deVoices[0];
  }
  var HOREN_CHUNK_MAX_LEN = 95;
  function computeAudioTimeline(segments, passCount = 1) {
    if (!Array.isArray(segments) || segments.length === 0) return { totalSec: 0, entries: [], segs: [] };
    const passes = passCount >= 2 ? 2 : 1;
    let cursor = 0;
    const entries = [];
    const segs = [];
    for (let p = 0; p < passes; p++) {
      if (p > 0) {
        cursor += 1.4;
      }
      for (let i = 0; i < segments.length; i++) {
        const seg = segments[i];
        if (!seg?.text || seg.text === "Audio nicht verfügbar") {
          if (p === 0) segs.push({ segIdx: i, startSec: cursor, chunkStarts: [], endSec: cursor, skipped: true });
          continue;
        }
        const ctx = inferSegmentContext(seg, segments[i - 1]);
        const sfxStartDur = ctx.sfxStart ? 0.95 : 0;
        const sfxEndDur = ctx.sfxEnd ? 0.78 : 0;
        const baseRate = Number(seg.rate) || 0.98;
        const chunks = splitGermanChunks(seg.text, HOREN_CHUNK_MAX_LEN);
        const segStart = cursor;
        cursor += sfxStartDur;
        const chunkStarts = [];
        for (let c = 0; c < chunks.length; c++) {
          const ch = chunks[c];
          const chunkStartSec = cursor;
          chunkStarts.push(chunkStartSec);
          const words = ch.trim().split(/\s+/).filter(Boolean).length;
          const punctCount = (ch.match(/[.!?]/g) || []).length;
          const commaCount = (ch.match(/[,;:]/g) || []).length;
          const digitGroups = (ch.match(/\d+/g) || []).length;
          const speechSec = Math.max(
            1.35,
            words / (1.55 * Math.max(0.75, baseRate)) + 0.34 + punctCount * 0.36 + commaCount * 0.16 + digitGroups * 0.35
          );
          const chunkEndSec = chunkStartSec + speechSec;
          cursor = chunkEndSec;
          entries.push({
            passIdx: p,
            segIdx: i,
            chunkIdx: c,
            text: ch,
            role: ctx.role,
            pitch: seg.pitch,
            rate: seg.rate,
            sfxStart: c === 0 ? ctx.sfxStart : "",
            sfxEnd: c === chunks.length - 1 ? ctx.sfxEnd : "",
            ambience: ctx.ambience,
            isFirstChunkInSeg: c === 0,
            isLastChunkInSeg: c === chunks.length - 1,
            chunkStartSec,
            chunkEndSec
          });
        }
        cursor += sfxEndDur + (i < segments.length - 1 ? 0.42 : 0.2);
        if (p === 0) segs.push({ segIdx: i, startSec: segStart, chunkStarts, endSec: cursor, skipped: false });
      }
    }
    return { totalSec: Math.max(1, Math.round(cursor)), entries, segs };
  }
  function findEntryIndexAtSecond(timeline, targetSec) {
    const entries = timeline?.entries || [];
    if (entries.length === 0) return 0;
    const t2 = Math.max(0, Number(targetSec) || 0);
    for (let i = 0; i < entries.length; i++) {
      if (t2 < entries[i].chunkEndSec - 0.05) return i;
    }
    return entries.length - 1;
  }
  function formatMMSS(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }
  var CodeSvg = {
    CheckCircle: ({ c = "currentColor", s = 20 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "10" }), /* @__PURE__ */ React.createElement("path", { d: "m9 12 2 2 4-4" })),
    AlertCircle: ({ c = "currentColor", s = 20 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "10" }), /* @__PURE__ */ React.createElement("line", { x1: "12", x2: "12", y1: "8", y2: "12" }), /* @__PURE__ */ React.createElement("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })),
    XCircle: ({ c = "currentColor", s = 17 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "10" }), /* @__PURE__ */ React.createElement("path", { d: "m15 9-6 6" }), /* @__PURE__ */ React.createElement("path", { d: "m9 9 6 6" })),
    RotateCcw: ({ c = "currentColor", s = 17 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }), /* @__PURE__ */ React.createElement("path", { d: "M3 3v5h5" })),
    List: ({ c = "currentColor", s = 17 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M3 12h.01" }), /* @__PURE__ */ React.createElement("path", { d: "M3 18h.01" }), /* @__PURE__ */ React.createElement("path", { d: "M3 6h.01" }), /* @__PURE__ */ React.createElement("path", { d: "M8 12h13" }), /* @__PURE__ */ React.createElement("path", { d: "M8 18h13" }), /* @__PURE__ */ React.createElement("path", { d: "M8 6h13" })),
    Trophy: ({ c = "currentColor", s = 17 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978" }), /* @__PURE__ */ React.createElement("path", { d: "M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978" }), /* @__PURE__ */ React.createElement("path", { d: "M18 9h1.5a1 1 0 0 0 0-5H18" }), /* @__PURE__ */ React.createElement("path", { d: "M4 22h16" }), /* @__PURE__ */ React.createElement("path", { d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" }), /* @__PURE__ */ React.createElement("path", { d: "M6 9H4.5a1 1 0 0 1 0-5H6" }))
  };
  var HorenCard = React.memo(function HorenCard2({ exam, examList, userLang, showTranslation, isB2, hasAccess, onUpgrade, versionsCount, grpHasMod, scoreRec, onOpenVersions, customControls }) {
    const [ans, setAns] = useState({});
    const [done, setDone] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showStory, setShowStory] = useState(false);
    const [audioTime, setAudioTime] = useState(0);
    const [speakerLabel, setSpeakerLabel] = useState("");
    const [passCount, setPassCount] = useState(1);
    const playbackTokenRef = useRef(0);
    const audioInterval = useRef(null);
    const keepaliveInterval = useRef(null);
    const seekCommitTimer = useRef(null);
    const isPlayingRef = useRef(false);
    const entryIdxRef = useRef(0);
    const elapsedRef = useRef(0);
    const lastTickMsRef = useRef(0);
    const modActive = isModifiedVersion(exam, examList);
    const diffInfo = useMemo(() => getModifiedItemDiffSet(exam, examList), [exam, examList]);
    const pts = 5;
    const total = (exam.items?.length || 0) * pts;
    const score = (exam.items || []).filter((it) => ans[it.n] === it.c).length * pts;
    const themeColor = isB2 ? "var(--b2)" : "var(--primary)";
    const btnInk = themeInk(isB2);
    const timeline = useMemo(() => computeAudioTimeline(exam.audio || [], passCount), [exam.audio, passCount]);
    const estimatedTotalSec = timeline.totalSec;
    const timelineRef = useRef(timeline);
    timelineRef.current = timeline;
    const totalSecRef = useRef(estimatedTotalSec);
    totalSecRef.current = estimatedTotalSec;
    const persistCurrentPosition = useCallback(() => {
      if (!exam?.id) return;
      const curSec = Math.max(0, Number(elapsedRef.current || 0));
      const maxSec = Math.max(1, totalSecRef.current || 1);
      if (curSec > 0 && curSec < Math.max(1, maxSec - 0.5)) {
        writeHorenBookmark(exam.id, {
          segIdx: entryIdxRef.current || 0,
          chunkIdx: passCount,
          elapsedSec: curSec,
          totalSec: maxSec
        });
      }
    }, [exam?.id, passCount]);
    const stopPlayback = useCallback((opts = {}) => {
      const { resetPosition = false, saveBookmark = true } = opts;
      playbackTokenRef.current += 1;
      clearInterval(audioInterval.current);
      clearInterval(keepaliveInterval.current);
      clearTimeout(seekCommitTimer.current);
      SfxEngine.stopAmbience();
      try {
        if (window.speechSynthesis) window.speechSynthesis.cancel();
      } catch {
      }
      isPlayingRef.current = false;
      setIsPlaying(false);
      setSpeakerLabel("");
      if (resetPosition) {
        entryIdxRef.current = 0;
        elapsedRef.current = 0;
        setAudioTime(0);
        if (exam?.id) clearHorenBookmark(exam.id);
      } else if (saveBookmark) {
        persistCurrentPosition();
      }
    }, [exam?.id, persistCurrentPosition]);
    const stopPlaybackRef = useRef(stopPlayback);
    stopPlaybackRef.current = stopPlayback;
    const persistPosRef = useRef(persistCurrentPosition);
    persistPosRef.current = persistCurrentPosition;
    useEffect(() => {
      setAns({});
      setDone(false);
      setShowStory(false);
      const saved = readHorenBookmark(exam.id);
      const savedPass = saved?.chunkIdx === 2 ? 2 : 1;
      setPassCount(savedPass);
      const tl = computeAudioTimeline(exam.audio || [], savedPass);
      const maxSec = Math.max(1, tl.totalSec || totalSecRef.current || 1);
      if (saved && saved.elapsedSec > 0 && saved.elapsedSec < Math.max(1, maxSec - 0.5)) {
        const clamped = Math.min(maxSec, Number(saved.elapsedSec));
        elapsedRef.current = clamped;
        entryIdxRef.current = findEntryIndexAtSecond(tl, clamped);
        setAudioTime(Math.round(clamped));
      } else {
        entryIdxRef.current = 0;
        elapsedRef.current = 0;
        setAudioTime(0);
      }
      try {
        if (window.speechSynthesis) window.speechSynthesis.getVoices();
      } catch {
      }
      return () => {
        stopPlaybackRef.current({ resetPosition: false, saveBookmark: true });
      };
    }, [exam.id]);
    useEffect(() => {
      const onPauseOthers = (e) => {
        if (e?.detail?.exceptId !== exam.id && isPlayingRef.current) {
          stopPlaybackRef.current({ resetPosition: false, saveBookmark: true });
        }
      };
      const onVisChange = () => {
        if (document.visibilityState === "hidden") {
          persistPosRef.current();
          if (isPlayingRef.current) {
            stopPlaybackRef.current({ resetPosition: false, saveBookmark: true });
          }
        }
      };
      const onPageHide = () => {
        persistPosRef.current();
        if (isPlayingRef.current) {
          stopPlaybackRef.current({ resetPosition: false, saveBookmark: true });
        }
      };
      window.addEventListener("tz-horen-pause-others", onPauseOthers);
      document.addEventListener("visibilitychange", onVisChange);
      window.addEventListener("pagehide", onPageHide);
      return () => {
        window.removeEventListener("tz-horen-pause-others", onPauseOthers);
        document.removeEventListener("visibilitychange", onVisChange);
        window.removeEventListener("pagehide", onPageHide);
      };
    }, [exam.id]);
    const startClockLoop = useCallback(() => {
      clearInterval(audioInterval.current);
      lastTickMsRef.current = Date.now();
      audioInterval.current = setInterval(() => {
        if (!isPlayingRef.current) return;
        const now = Date.now();
        const dt = Math.min(1, Math.max(0.05, (now - lastTickMsRef.current) / 1e3));
        lastTickMsRef.current = now;
        const tl = timelineRef.current;
        const entries = tl.entries || [];
        const curEntry = entries[entryIdxRef.current];
        const maxForEntry = curEntry ? Math.max(curEntry.chunkStartSec, curEntry.chunkEndSec - 0.15) : tl.totalSec || 1;
        const next = Math.min(tl.totalSec || 1, Math.min(maxForEntry, elapsedRef.current + dt));
        if (next > elapsedRef.current) {
          elapsedRef.current = next;
          const rounded = Math.round(next);
          setAudioTime((prev) => prev === rounded ? prev : rounded);
          if (rounded % 4 === 0) persistPosRef.current();
        }
      }, 250);
    }, []);
    const playTimelineFrom = async (tl, startEntryIdx, preserveElapsedOnFirstEntry = true) => {
      const entries = tl?.entries || [];
      if (!window.speechSynthesis || entries.length === 0) {
        stopPlaybackRef.current({ resetPosition: false, saveBookmark: true });
        return;
      }
      SfxEngine.unlock();
      try {
        window.speechSynthesis.cancel();
      } catch {
      }
      const token = ++playbackTokenRef.current;
      await new Promise((r) => setTimeout(r, 115));
      if (playbackTokenRef.current !== token) return;
      clearInterval(keepaliveInterval.current);
      keepaliveInterval.current = setInterval(() => {
        if (playbackTokenRef.current !== token) return;
        try {
          if (window.speechSynthesis.speaking && window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          }
        } catch {
        }
      }, 2500);
      const speakChunk = (chunkText, role, basePitch, baseRate) => new Promise((resolve) => {
        if (playbackTokenRef.current !== token) return resolve();
        const u = new SpeechSynthesisUtterance(chunkText);
        u.lang = "de-DE";
        const voice = pickGermanVoice(role);
        if (voice) u.voice = voice;
        let effectiveRate = Number(baseRate) || 1;
        if (role === "child") {
          u.pitch = 1.28;
          effectiveRate = Math.min(1.12, (Number(baseRate) || 1.02) + 0.03);
          u.rate = effectiveRate;
        } else if (role === "female") {
          u.pitch = basePitch && basePitch > 1.04 ? basePitch : 1.13;
          effectiveRate = Number(baseRate) || 1.01;
          u.rate = effectiveRate;
        } else if (role === "male") {
          u.pitch = basePitch && basePitch < 0.96 ? basePitch : 0.87;
          effectiveRate = Number(baseRate) || 0.98;
          u.rate = effectiveRate;
        } else {
          u.pitch = Number(basePitch) || 1;
          effectiveRate = Number(baseRate) || 1;
          u.rate = effectiveRate;
        }
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          clearTimeout(watchdog);
          resolve();
        };
        const estMs = Math.max(9500, Math.round(chunkText.length / (3.6 * Math.max(0.65, effectiveRate)) * 1e3) + 8500);
        const watchdog = setTimeout(finish, estMs);
        u.onend = finish;
        u.onerror = finish;
        try {
          window.speechSynthesis.speak(u);
        } catch {
          finish();
        }
      });
      const safeStartIdx = Math.max(0, Math.min(entries.length - 1, startEntryIdx));
      let lastAmbience = null;
      for (let idx = safeStartIdx; idx < entries.length; idx++) {
        if (playbackTokenRef.current !== token) return;
        const entry = entries[idx];
        entryIdxRef.current = idx;
        const shouldSyncToStart = !(preserveElapsedOnFirstEntry && idx === safeStartIdx) || elapsedRef.current < entry.chunkStartSec;
        if (shouldSyncToStart && elapsedRef.current < entry.chunkStartSec) {
          elapsedRef.current = entry.chunkStartSec;
          setAudioTime(Math.round(entry.chunkStartSec));
        }
        persistPosRef.current();
        setSpeakerLabel(
          entry.role === "female" ? "Sprecherin" : entry.role === "male" ? "Sprecher" : entry.role === "child" ? "Kind / Jugend" : "Ansager"
        );
        if (entry.sfxStart && (idx === safeStartIdx ? elapsedRef.current <= entry.chunkStartSec + 0.8 : true)) {
          SfxEngine.stopAmbience();
          lastAmbience = null;
          await SfxEngine.play(entry.sfxStart);
          if (playbackTokenRef.current !== token) return;
        }
        if (entry.ambience !== lastAmbience) {
          if (entry.ambience) SfxEngine.startAmbience(entry.ambience);
          else SfxEngine.stopAmbience();
          lastAmbience = entry.ambience;
        }
        await speakChunk(entry.text, entry.role, entry.pitch, entry.rate);
        if (playbackTokenRef.current !== token) return;
        if (elapsedRef.current < entry.chunkEndSec) {
          elapsedRef.current = Math.min(tl.totalSec || entry.chunkEndSec, entry.chunkEndSec);
          setAudioTime(Math.round(elapsedRef.current));
        }
        if (/(?:drücken|wählen)\s+sie[^.!?]*\b1\b|ziffer\s*1\b/i.test(entry.text)) {
          await SfxEngine.play("dtmf_1");
        } else if (/(?:drücken|wählen)\s+sie[^.!?]*\b2\b|ziffer\s*2\b/i.test(entry.text)) {
          await SfxEngine.play("dtmf_2");
        }
        if (entry.sfxEnd) {
          SfxEngine.stopAmbience();
          lastAmbience = null;
          await SfxEngine.play(entry.sfxEnd);
          if (playbackTokenRef.current !== token) return;
        }
        if (entry.isLastChunkInSeg && idx < entries.length - 1) {
          await new Promise((r) => setTimeout(r, 120));
        }
      }
      if (playbackTokenRef.current === token) {
        stopPlaybackRef.current({ resetPosition: true, saveBookmark: false });
      }
    };
    const toggleAudio = () => {
      if (isPlaying) {
        stopPlayback({ resetPosition: false, saveBookmark: true });
        return;
      }
      window.dispatchEvent(new CustomEvent("tz-horen-pause-others", { detail: { exceptId: exam.id } }));
      const tl = timelineRef.current;
      const maxSec = Math.max(1, tl.totalSec || 1);
      const shouldRestart = elapsedRef.current >= Math.max(1, maxSec - 0.5);
      if (shouldRestart) {
        entryIdxRef.current = 0;
        elapsedRef.current = 0;
        setAudioTime(0);
      } else {
        entryIdxRef.current = findEntryIndexAtSecond(tl, elapsedRef.current);
      }
      isPlayingRef.current = true;
      setIsPlaying(true);
      startClockLoop();
      playTimelineFrom(tl, entryIdxRef.current, true);
    };
    const seekToSecond = (targetSec) => {
      const tl = timelineRef.current;
      const maxSec = Math.max(1, tl.totalSec || 1);
      const clamped = Math.max(0, Math.min(maxSec, Number(targetSec) || 0));
      const nextIdx = findEntryIndexAtSecond(tl, clamped);
      elapsedRef.current = clamped;
      entryIdxRef.current = nextIdx;
      setAudioTime(Math.round(clamped));
      if (clamped === 0 && exam?.id) {
        clearHorenBookmark(exam.id);
      } else {
        persistPosRef.current();
      }
      if (isPlayingRef.current) {
        playbackTokenRef.current += 1;
        try {
          if (window.speechSynthesis) window.speechSynthesis.cancel();
        } catch {
        }
        clearTimeout(seekCommitTimer.current);
        seekCommitTimer.current = setTimeout(() => {
          if (!isPlayingRef.current) return;
          startClockLoop();
          playTimelineFrom(timelineRef.current, entryIdxRef.current, true);
        }, 95);
      }
    };
    const handleTogglePassMode = () => {
      const nextPass = passCount === 1 ? 2 : 1;
      const wasPlaying = isPlayingRef.current;
      if (wasPlaying) {
        stopPlayback({ resetPosition: false, saveBookmark: true });
      }
      setPassCount(nextPass);
      const newTl = computeAudioTimeline(exam.audio || [], nextPass);
      const clamped = Math.min(newTl.totalSec || 1, elapsedRef.current);
      elapsedRef.current = clamped;
      entryIdxRef.current = findEntryIndexAtSecond(newTl, clamped);
      setAudioTime(Math.round(clamped));
      if (clamped > 0 && exam?.id) {
        writeHorenBookmark(exam.id, {
          segIdx: entryIdxRef.current,
          chunkIdx: nextPass,
          elapsedSec: clamped,
          totalSec: newTl.totalSec || 1
        });
      }
    };
    const pickHoren = (n, c) => {
      if (!done) setAns((prev) => ({ ...prev, [n]: prev[n] === c ? void 0 : c }));
    };
    const hasAudio = Array.isArray(exam.audio) && exam.audio.some((a) => a.text && a.text !== "Audio nicht verfügbar");
    const storyText = exam.story || exam.items?.[0]?.story;
    const pct = estimatedTotalSec > 0 ? Math.min(100, Math.max(0, audioTime / estimatedTotalSec * 100)) : 0;
    const activeTrackFill = !isPlaying && audioTime > 0 ? "var(--gold)" : themeColor;
    const horenVoiceItems = useMemo(() => {
      if (!done) return [];
      return (exam.items || []).map((it) => {
        const picked = ans[it.n] || "";
        const kws = Array.isArray(it.keywords) && it.keywords.length > 0 ? it.keywords : getSahlaOptionKeywords(it.de || "");
        return {
          n: it.n,
          de: it.de || "",
          picked,
          correct: it.c,
          isCorrect: picked === it.c,
          explain: it.explain || it.exp || storyText || "",
          keywords: kws
        };
      });
    }, [done, exam.items, ans, storyText]);
    return /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, gap: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, minWidth: 0, flex: 1 } }, /* @__PURE__ */ React.createElement("h3", { className: "de", style: { fontSize: "1.08rem", fontWeight: 900, margin: 0, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: exam.title, lang: userLang })), (modActive || grpHasMod) && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, compact: true }), versionsCount > 1 && onOpenVersions && /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: onOpenVersions,
        className: "badge-mods",
        style: { cursor: "pointer", flexShrink: 0 }
      },
      /* @__PURE__ */ React.createElement(Icon.Layers, { c: "var(--okc)", s: 12 }),
      /* @__PURE__ */ React.createElement("span", null, versionsCount, " ", t("mods_short", userLang))
    )), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0 } }, scoreRec && /* @__PURE__ */ React.createElement(ScoreBadge, { rec: scoreRec }), customControls, /* @__PURE__ */ React.createElement("span", { style: { fontSize: "0.78rem", fontWeight: 800, color: "var(--muted)" } }, exam.sub))), !hasAudio ? /* @__PURE__ */ React.createElement("div", { style: { background: "var(--surface)", padding: 12, borderRadius: 14, marginBottom: 16, color: "var(--muted)", fontWeight: 700, fontSize: "0.88rem" } }, t("no_audio", userLang)) : /* @__PURE__ */ React.createElement("div", { style: { background: "var(--surface)", padding: 12, borderRadius: 16, marginBottom: 16, border: `1px solid ${!isPlaying && audioTime > 0 ? "var(--gold-border)" : "var(--line)"}` } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: toggleAudio,
        "aria-label": isPlaying ? "Pause" : "Play",
        style: { width: 46, height: 46, borderRadius: "50%", flexShrink: 0, background: isPlaying ? "var(--badc)" : themeColor, color: isPlaying ? "#FFFFFF" : btnInk, display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }
      },
      isPlaying ? /* @__PURE__ */ React.createElement(Icon.Pause, { c: "#FFFFFF" }) : /* @__PURE__ */ React.createElement(Icon.Play, { c: btnInk })
    ), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: 800, color: "var(--muted)", fontSize: "0.82rem", marginBottom: 6, gap: 6 } }, /* @__PURE__ */ React.createElement("span", { dir: "ltr", className: "mono", style: { color: !isPlaying && audioTime > 0 ? "var(--gold)" : "var(--ink)", fontWeight: 900 } }, formatMMSS(audioTime), " / ", formatMMSS(estimatedTotalSec)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, minWidth: 0 } }, modActive && (diffInfo.audioChanged || !diffInfo.hasPairedBase && diffInfo.itemKeys.size === 0) && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, labelKey: "item_modified_lbl", compact: true }), /* @__PURE__ */ React.createElement("span", { className: "de", style: { color: isPlaying ? themeColor : !isPlaying && audioTime > 0 ? "var(--gold)" : "var(--muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: "0.78rem" } }, speakerLabel || (!isPlaying && audioTime > 0 ? `${t("audio_saved_pos", userLang)} ${formatMMSS(audioTime)}` : "DE Audio")))), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "range",
        className: "horen-range",
        dir: "ltr",
        min: 0,
        max: Math.max(1, estimatedTotalSec),
        step: 1,
        value: Math.min(Math.max(1, estimatedTotalSec), Math.round(audioTime)),
        onChange: (e) => seekToSecond(Number(e.target.value)),
        "aria-label": "Audio Seekbar",
        style: {
          "--horen-thumb": activeTrackFill,
          background: `linear-gradient(to right, ${activeTrackFill} ${pct}%, var(--line) ${pct}%)`
        }
      }
    ))), /* @__PURE__ */ React.createElement("div", { dir: "ltr", style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6, marginTop: 9, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 5 } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => seekToSecond(elapsedRef.current - 10),
        className: "btn-prev-bar mono",
        style: { padding: "4px 9px", fontSize: "0.74rem", borderRadius: 8 }
      },
      "-10s"
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => seekToSecond(elapsedRef.current + 10),
        className: "btn-prev-bar mono",
        style: { padding: "4px 9px", fontSize: "0.74rem", borderRadius: 8 }
      },
      "+10s"
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: handleTogglePassMode,
        className: "btn-prev-bar mono",
        style: {
          padding: "4px 9px",
          fontSize: "0.74rem",
          borderRadius: 8,
          background: passCount === 2 ? "var(--gold-soft)" : "var(--card)",
          color: passCount === 2 ? "var(--gold)" : "var(--muted)",
          borderColor: passCount === 2 ? "var(--gold-border)" : "var(--line)"
        },
        title: "Telc Replay"
      },
      "×",
      passCount
    )), audioTime > 0 && /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => stopPlayback({ resetPosition: true, saveBookmark: false }),
        className: "btn-prev-bar",
        style: { padding: "4px 9px", fontSize: "0.74rem", borderRadius: 8, display: "inline-flex", alignItems: "center", gap: 4 }
      },
      /* @__PURE__ */ React.createElement(Icon.RotateCcw, { c: "var(--text)", s: 13 }),
      /* @__PURE__ */ React.createElement("span", null, t("audio_restart_btn", userLang))
    ))), /* @__PURE__ */ React.createElement("div", { style: { border: "1px solid var(--line)", borderRadius: 14, overflow: "hidden", marginBottom: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", background: "var(--surface)", borderBottom: "1px solid var(--line)", fontWeight: 900, color: "var(--muted)", fontSize: "0.78rem", padding: "8px 0" } }, /* @__PURE__ */ React.createElement("div", { style: { width: 58, flexShrink: 0, textAlign: "center", lineHeight: 1.15 } }, /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontSize: "0.84rem", color: "var(--ink)" } }, "R"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.65rem", fontWeight: 800, color: "var(--okc)", marginTop: 2 } }, t("horen_r_lbl", userLang))), /* @__PURE__ */ React.createElement("div", { style: { width: 58, flexShrink: 0, textAlign: "center", lineHeight: 1.15 } }, /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontSize: "0.84rem", color: "var(--ink)" } }, "F"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.65rem", fontWeight: 800, color: "var(--badc)", marginTop: 2 } }, t("horen_f_lbl", userLang))), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0, paddingInline: 12 } }, t("horen_stmt_lbl", userLang))), (exam.items || []).map((it) => {
      const isR = ans[it.n] === "R";
      const isF = ans[it.n] === "F";
      const isCorrect = ans[it.n] === it.c;
      const itemChanged = modActive && (diffInfo.itemKeys.has(String(it.n)) || !diffInfo.hasPairedBase && diffInfo.itemKeys.size === 0);
      let rCls = "rf-circle";
      let fCls = "rf-circle";
      if (done) {
        if (it.c === "R") rCls += " good";
        else if (isR) rCls += " bad";
        else rCls += " faded";
        if (it.c === "F") fCls += " good";
        else if (isF) fCls += " bad";
        else fCls += " faded";
      } else {
        if (isR) rCls += " sel";
        if (isF) fCls += " sel";
      }
      return /* @__PURE__ */ React.createElement("div", { key: it.n, style: { display: "flex", alignItems: "center", borderBottom: "1px solid var(--line)", padding: "10px 0", background: done ? isCorrect ? "var(--okbg)" : "var(--badbg)" : isR || isF ? "var(--sel-bg)" : "var(--card)" } }, /* @__PURE__ */ React.createElement("div", { style: { width: 58, flexShrink: 0, display: "flex", justifyContent: "center" } }, /* @__PURE__ */ React.createElement("div", { className: rCls, onClick: () => pickHoren(it.n, "R") })), /* @__PURE__ */ React.createElement("div", { style: { width: 58, flexShrink: 0, display: "flex", justifyContent: "center" } }, /* @__PURE__ */ React.createElement("div", { className: fCls, onClick: () => pickHoren(it.n, "F") })), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0, fontSize: "0.92rem", lineHeight: 1.6, paddingInline: 12, color: !done && (isR || isF) ? "var(--sel-ink)" : "var(--text)" } }, itemChanged && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 4 } }, /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, labelKey: "item_modified_lbl", compact: true })), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { opacity: 0.65, fontWeight: 800, marginInlineEnd: 6 } }, it.n, "."), /* @__PURE__ */ React.createElement("span", { className: "de" }, renderHighlightedText(it.de, Array.isArray(it.keywords) && it.keywords.length > 0 ? it.keywords : getSahlaOptionKeywords(it.de || ""), done)), showTranslation && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { marginTop: 6 } }, /* @__PURE__ */ React.createElement(SmartTrans, { obj: it, lang: userLang }))));
    })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => setShowStory(!showStory),
        style: { display: "flex", alignItems: "center", gap: 6, background: "var(--surface)", border: "1px solid var(--line)", padding: "8px 12px", borderRadius: 10, fontWeight: 800, color: "var(--text)", cursor: "pointer", fontSize: "0.84rem" }
      },
      /* @__PURE__ */ React.createElement(Icon.Eye, { c: "var(--text)", s: 16 }),
      /* @__PURE__ */ React.createElement("span", null, t("story_memo", userLang))
    ), !done ? /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => {
          setDone(true);
          if (exam.id) {
            saveLessonProgress(exam.id, {
              score,
              max: total,
              passed: total > 0 && score / total >= 0.6,
              title: stripVariantTitle(exam.title),
              level: exam.level || (isB2 ? "B2" : "B1"),
              section: exam.sub || "Hören"
            });
          }
        },
        className: "btn-check-telc",
        style: { padding: "9px 18px", borderRadius: 10 }
      },
      /* @__PURE__ */ React.createElement("span", { className: "de" }, "Prüfen")
    ) : /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontWeight: 900, color: total > 0 && score / total >= 0.6 ? "var(--okc)" : "var(--badc)" } }, score, " / ", total), /* @__PURE__ */ React.createElement("button", { onClick: () => {
      setDone(false);
      setAns({});
    }, style: { background: "var(--surface)", border: "1px solid var(--line)", padding: "7px 12px", borderRadius: 8, fontWeight: 800, cursor: "pointer", color: "var(--text)" } }, t("reset_btn", userLang)))), done && /* @__PURE__ */ React.createElement(
      VoiceExplanationPlayer,
      {
        compact: true,
        lessonTitle: stripVariantTitle(exam.title),
        level: exam.level || (isB2 ? "B2" : "B1"),
        sectionType: exam.sub || "Hören",
        userLang,
        score,
        max: total,
        items: horenVoiceItems
      }
    ), showStory && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { marginTop: 12 } }, storyText ? /* @__PURE__ */ React.createElement(AutoTrans, { text: storyText, lang: userLang }) : /* @__PURE__ */ React.createElement(AutoTrans, { text: "لا توجد قصة مساعدة لهذا الدرس حالياً.", lang: userLang })));
  });
  function normalizeCodeNums(sol) {
    if (!Array.isArray(sol)) return [];
    return Array.from(new Set(sol.map((n) => Number(n)).filter((n) => !Number.isNaN(n)))).sort((a, b) => a - b);
  }
  function isCodeCardCorrect(pickedArr, solArr) {
    const a = normalizeCodeNums(pickedArr);
    const b = normalizeCodeNums(solArr);
    if (b.length === 0 || a.length !== b.length) return false;
    return a.every((v, idx) => v === b[idx]);
  }
  function HorenView({ level, onChangeLevel, userLang, hasAccess, catalogMap, onUpgrade, bundleLoading, activeTeilProp, onChangeTeil, modeProp, onChangeMode, codeTeilProp, onChangeCodeTeil }) {
    const isB2 = level === "B2";
    const themeColor = isB2 ? "var(--b2)" : "var(--primary)";
    const btnInk = themeInk(isB2);
    const softBg = themeSoft(isB2);
    const [localMode, setLocalMode] = useState("sentences");
    const [localActiveTeil, setLocalActiveTeil] = useState(null);
    const [localCodeTeil, setLocalCodeTeil] = useState("teil2");
    const mode = modeProp ?? localMode;
    const setMode = onChangeMode ?? setLocalMode;
    const activeTeil = activeTeilProp !== void 0 ? activeTeilProp : localActiveTeil;
    const setActiveTeil = onChangeTeil ?? setLocalActiveTeil;
    const codeTeil = codeTeilProp ?? localCodeTeil;
    const setCodeTeil = onChangeCodeTeil ?? setLocalCodeTeil;
    const [showTrans, setShowTrans] = useState(false);
    const [search, setSearch] = useState("");
    const [sortMode, setSortMode] = useState("default");
    const [visibleCount, setVisibleCount] = useState(12);
    const [versionModal, setVersionModal] = useState(null);
    const [selectedVerMap, setSelectedVerMap] = useState({});
    const [selectedCodes, setSelectedCodes] = useState({});
    const [codesChecked, setCodesChecked] = useState({ teil1: false, teil2: false, teil3: false });
    const [cardChecked, setCardChecked] = useState({});
    const progress = useProgressState();
    useEffect(() => {
      setVisibleCount(12);
    }, [activeTeil, level, search]);
    useEffect(() => {
      setSelectedCodes({});
      setCodesChecked({ teil1: false, teil2: false, teil3: false });
      setCardChecked({});
      setSelectedVerMap({});
    }, [level]);
    const effActiveTeil = activeTeil;
    const horenData = window.SAHLA_DATA?.[isB2 ? "b2" : "b1"]?.horen || {};
    if (mode === "codes") {
      const codes = horenData.codes || {};
      const rawT1 = isB2 && Array.isArray(codes.teil1?.items) ? codes.teil1.items : [];
      const rawT2 = Array.isArray(codes.teil2) ? codes.teil2 : [];
      const rawT3 = Array.isArray(codes.teil3?.items) ? codes.teil3.items : [];
      const visibleCodeTabs = [
        (isB2 || rawT1.length > 0) && { id: "teil1", label: "Teil 1" },
        { id: "teil2", label: "Teil 2" },
        (isB2 || rawT3.length > 0) && { id: "teil3", label: "Teil 3" }
      ].filter(Boolean);
      const activeTabValid = visibleCodeTabs.some((tb) => tb.id === codeTeil);
      const effCodeTeil = activeTabValid ? codeTeil : visibleCodeTabs[0]?.id || "teil2";
      const t1Codes = hasAccess ? rawT1 : rawT1.slice(0, FREE_PREVIEW_LIMIT);
      const t2Codes = hasAccess ? rawT2 : rawT2.slice(0, FREE_PREVIEW_LIMIT);
      const t3Codes = hasAccess ? rawT3 : rawT3.slice(0, FREE_PREVIEW_LIMIT);
      const t2Cat = !hasAccess ? catalogMap[`${isB2 ? "b2" : "b1"}_horen_codes_t2`] || [] : [];
      const t3Cat = !hasAccess && isB2 ? catalogMap[`${isB2 ? "b2" : "b1"}_horen_codes_t3`] || [] : [];
      const partOrder = visibleCodeTabs.map((x) => x.id);
      const partIdx = Math.max(0, partOrder.indexOf(effCodeTeil));
      const nextCodeTeil = partOrder[(partIdx + 1) % partOrder.length] || "teil2";
      const prevCodeTeil = partOrder[(partIdx + partOrder.length - 1) % partOrder.length] || "teil2";
      const activeItems = effCodeTeil === "teil1" ? t1Codes : effCodeTeil === "teil2" ? t2Codes : t3Codes;
      const activeCat = effCodeTeil === "teil2" ? t2Cat : effCodeTeil === "teil3" ? t3Cat : [];
      const activeWarn = effCodeTeil === "teil1" ? codes.teil1 : effCodeTeil === "teil3" ? codes.teil3 : null;
      const isChecked = Boolean(codesChecked[effCodeTeil]);
      const maxBtn = useMemoMaxDigit(activeItems, codeTeil === "teil2" ? 10 : 5);
      const numButtons = [];
      for (let n = 1; n <= maxBtn; n++) numButtons.push(n);
      const getCardKey = (c, idx) => `${level}_${codeTeil}_${c.id || idx}`;
      const toggleDigit = (cardKey, num) => {
        if (isChecked || cardChecked[cardKey]) return;
        setSelectedCodes((prev) => {
          const cur = Array.isArray(prev[cardKey]) ? prev[cardKey] : [];
          const exists = cur.includes(num);
          const next = exists ? cur.filter((x) => x !== num) : [...cur, num];
          return { ...prev, [cardKey]: next };
        });
      };
      const handleCheckSingleCard = (cardKey) => {
        const nextMap = { ...cardChecked, [cardKey]: true };
        setCardChecked(nextMap);
        const checkedNow = activeItems.filter((c, idx) => Boolean(isChecked || nextMap[getCardKey(c, idx)])).length;
        const correctNow = activeItems.filter((c, idx) => {
          const ck = getCardKey(c, idx);
          return Boolean(isChecked || nextMap[ck]) && isCodeCardCorrect(selectedCodes[ck], c.solution);
        }).length;
        if (activeItems.length > 0) {
          saveLessonProgress(`horen_codes_${level}_${codeTeil}`, {
            score: correctNow,
            completedCards: checkedNow,
            max: activeItems.length,
            passed: checkedNow > 0 && correctNow / Math.max(1, checkedNow) >= 0.6,
            title: `Hören ${level} ${codeTeil.toUpperCase()} (${t("codes_tag", userLang)})`,
            level,
            section: "Hören Codes"
          });
        }
      };
      const handleRetrySingleCard = (cardKey) => {
        setSelectedCodes((prev) => {
          const copy = { ...prev };
          delete copy[cardKey];
          return copy;
        });
        setCardChecked((prev) => {
          const copy = { ...prev };
          delete copy[cardKey];
          return copy;
        });
        if (codesChecked[codeTeil]) {
          setCodesChecked((prev) => ({ ...prev, [codeTeil]: false }));
        }
      };
      const handleCheckCodes = () => {
        setCardChecked((prev) => {
          const copy = { ...prev };
          activeItems.forEach((c, idx) => {
            copy[getCardKey(c, idx)] = true;
          });
          return copy;
        });
        setCodesChecked((prev) => ({ ...prev, [codeTeil]: true }));
        const nextCorrect = activeItems.filter((c, idx) => {
          const ck = getCardKey(c, idx);
          return isCodeCardCorrect(selectedCodes[ck], c.solution);
        }).length;
        if (activeItems.length > 0) {
          saveLessonProgress(`horen_codes_${level}_${codeTeil}`, {
            score: nextCorrect,
            completedCards: activeItems.length,
            max: activeItems.length,
            passed: nextCorrect / activeItems.length >= 0.6,
            title: `Hören ${level} ${codeTeil.toUpperCase()} (${t("codes_tag", userLang)})`,
            level,
            section: "Hören Codes"
          });
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
      const handleRetryCodes = () => {
        setSelectedCodes((prev) => {
          const copy = { ...prev };
          activeItems.forEach((c, idx) => {
            delete copy[getCardKey(c, idx)];
          });
          return copy;
        });
        setCardChecked((prev) => {
          const copy = { ...prev };
          activeItems.forEach((c, idx) => {
            delete copy[getCardKey(c, idx)];
          });
          return copy;
        });
        setCodesChecked((prev) => ({ ...prev, [codeTeil]: false }));
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
      const handleSwitchCodeTeil = (nextPart) => {
        setCodeTeil(nextPart);
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
      const totalCards = activeItems.length;
      const checkedCardCount = activeItems.filter((c, idx) => isChecked || Boolean(cardChecked[getCardKey(c, idx)])).length;
      const anyCardChecked = checkedCardCount > 0;
      const allCardsChecked = totalCards > 0 && checkedCardCount === totalCards;
      const correctCount = activeItems.filter((c, idx) => {
        const ck = getCardKey(c, idx);
        return (isChecked || cardChecked[ck]) && isCodeCardCorrect(selectedCodes[ck], c.solution);
      }).length;
      const scoreRatio = totalCards > 0 ? correctCount / totalCards : 0;
      const resultStatusKey = scoreRatio === 1 ? "codes_perfect" : scoreRatio >= 0.6 ? "codes_good_job" : "codes_needs_practice";
      const dirAttr = isRtlLang(userLang) ? "rtl" : "ltr";
      const totalCodesInTeil = hasAccess ? activeItems.length : activeItems.length + activeCat.length;
      const checkedInActiveTeil = activeItems.filter((c, idx) => {
        const ck = getCardKey(c, idx);
        return Boolean(isChecked || cardChecked[ck]);
      }).length;
      const savedCodesRec = progress.scores?.[`horen_codes_${level}_${codeTeil}`];
      const doneCodesDisplay = checkedInActiveTeil > 0 ? checkedInActiveTeil : savedCodesRec ? savedCodesRec.completedCards ?? savedCodesRec.score ?? 0 : 0;
      return /* @__PURE__ */ React.createElement("div", { className: "container-main", style: { paddingBottom: activeItems.length > 0 ? 116 : 90 } }, /* @__PURE__ */ React.createElement("div", { className: "section-top-row" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement("h1", { className: "de", style: { margin: 0, fontSize: "1.55rem", fontWeight: 900 } }, "Hören ", level, " · ", t("codes_tab", userLang)), /* @__PURE__ */ React.createElement(ProgressCounterPill, { completed: doneCodesDisplay, total: totalCodesInTeil })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, marginTop: 4, fontSize: "0.8rem", fontWeight: 800, color: "var(--muted)" } }, /* @__PURE__ */ React.createElement("span", { className: "de", style: { padding: "2px 8px", borderRadius: 6, background: softBg, color: themeColor } }, level), /* @__PURE__ */ React.createElement("span", null, "•"), /* @__PURE__ */ React.createElement("span", null, codeTeil === "teil1" ? "Teil 1" : codeTeil === "teil2" ? "Teil 2" : "Teil 3", " - ", t("codes_tag", userLang)))), /* @__PURE__ */ React.createElement(LevelSwitcher, { level, onChange: onChangeLevel })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, marginBottom: 14, background: "var(--card)", padding: 6, borderRadius: 14, border: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: () => setMode("sentences"),
          style: { flex: 1, padding: 11, borderRadius: 10, border: "none", fontWeight: 800, cursor: "pointer", background: "transparent", color: "var(--muted)" }
        },
        t("sentences_tab", userLang)
      ), /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: () => setMode("codes"),
          style: { flex: 1, padding: 11, borderRadius: 10, border: "none", fontWeight: 900, cursor: "pointer", background: themeColor, color: btnInk }
        },
        t("codes_tab", userLang)
      )), visibleCodeTabs.length > 1 && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "center", marginBottom: 18 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: `repeat(${visibleCodeTabs.length}, minmax(92px, 1fr))`, gap: 6, background: "var(--surface)", padding: 5, borderRadius: 999, border: "1px solid var(--line)", width: "100%", maxWidth: 420 } }, visibleCodeTabs.map((tb) => {
        const active = effCodeTeil === tb.id;
        const partDone = Boolean(codesChecked[tb.id]);
        return /* @__PURE__ */ React.createElement(
          "button",
          {
            key: tb.id,
            type: "button",
            onClick: () => handleSwitchCodeTeil(tb.id),
            style: {
              borderRadius: 999,
              border: active ? `1px solid ${themeColor}` : "1px solid transparent",
              background: active ? "var(--card)" : "transparent",
              color: active ? "var(--ink)" : "var(--muted)",
              padding: "8px 10px",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
              boxShadow: active ? "var(--shadow-sm)" : "none",
              transition: "all 0.2s"
            }
          },
          /* @__PURE__ */ React.createElement("span", { className: "de", style: { fontSize: "0.58rem", letterSpacing: 1.2, textTransform: "uppercase", opacity: 0.55, fontWeight: 800 } }, "Hören"),
          /* @__PURE__ */ React.createElement("span", { className: "de", style: { fontSize: "0.88rem", fontWeight: 900, display: "inline-flex", alignItems: "center", gap: 4 } }, /* @__PURE__ */ React.createElement("span", null, tb.label), partDone && /* @__PURE__ */ React.createElement(CodeSvg.CheckCircle, { c: "var(--okc)", s: 12 })),
          /* @__PURE__ */ React.createElement("span", { style: { fontSize: "0.68rem", opacity: 0.7, fontWeight: 700 } }, t("codes_tag", userLang))
        );
      }))), activeWarn?.message && isB2 && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 16, borderColor: "var(--gold-border)", background: "var(--gold-soft)", marginBottom: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, color: "var(--gold)", marginBottom: 6, fontSize: "0.96rem" } }, effCodeTeil === "teil1" ? "Teil 1" : "Teil 3", activeWarn.badge ? /* @__PURE__ */ React.createElement(React.Fragment, null, " · ", /* @__PURE__ */ React.createElement(AutoTrans, { text: activeWarn.badge, lang: userLang })) : null), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.9rem", lineHeight: 1.7 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: activeWarn.message, lang: userLang }))), (isChecked || allCardsChecked) && totalCards > 0 && /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "card",
          style: {
            padding: 20,
            marginBottom: 20,
            borderTop: `4px solid ${scoreRatio >= 0.6 ? "var(--okc)" : themeColor}`,
            boxShadow: "var(--shadow-md)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16
          }
        },
        /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { width: 58, height: 58, borderRadius: "50%", background: "var(--surface)", border: "1px solid var(--line)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 } }, /* @__PURE__ */ React.createElement(Icon.Headphones, { c: scoreRatio >= 0.6 ? "var(--okc)" : themeColor, s: 28 })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { dir: "ltr", className: "mono", style: { fontSize: "2rem", fontWeight: 900, lineHeight: 1.05, color: "var(--ink)" } }, correctCount, " ", /* @__PURE__ */ React.createElement("span", { style: { fontSize: "1.15rem", color: "var(--muted)", fontWeight: 600 } }, "/ ", totalCards)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, marginTop: 6, fontSize: "0.84rem", fontWeight: 800, color: scoreRatio >= 0.6 ? "var(--okc)" : "var(--muted)", textTransform: "uppercase", letterSpacing: 0.4 } }, scoreRatio >= 0.6 ? /* @__PURE__ */ React.createElement(CodeSvg.CheckCircle, { c: "var(--okc)", s: 16 }) : /* @__PURE__ */ React.createElement(CodeSvg.AlertCircle, { c: "var(--muted)", s: 16 }), /* @__PURE__ */ React.createElement("span", { className: "de" }, t(resultStatusKey, userLang))))),
        /* @__PURE__ */ React.createElement("div", { dir: dirAttr, style: { display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" } }, /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            onClick: () => handleSwitchCodeTeil(nextCodeTeil),
            style: { background: themeColor, color: btnInk, border: "none", borderRadius: 12, padding: "11px 18px", fontWeight: 900, fontSize: "0.88rem", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6 }
          },
          /* @__PURE__ */ React.createElement("span", null, t("codes_next_part", userLang)),
          /* @__PURE__ */ React.createElement(Icon.Right, { c: btnInk, s: 16 })
        ), /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            onClick: handleRetryCodes,
            style: { background: "var(--surface)", color: "var(--text)", border: "1px solid var(--line)", borderRadius: 12, padding: "11px 14px", fontWeight: 800, fontSize: "0.86rem", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6 }
          },
          /* @__PURE__ */ React.createElement(CodeSvg.RotateCcw, { c: "var(--text)", s: 16 }),
          /* @__PURE__ */ React.createElement("span", null, t("codes_retry", userLang))
        ), /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            onClick: () => {
              setMode("sentences");
              setActiveTeil(null);
            },
            style: { background: "var(--surface)", color: "var(--text)", border: "1px solid var(--line)", borderRadius: 12, padding: "11px 14px", fontWeight: 800, fontSize: "0.86rem", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6 }
          },
          /* @__PURE__ */ React.createElement(CodeSvg.List, { c: "var(--text)", s: 16 }),
          /* @__PURE__ */ React.createElement("span", null, t("codes_back_list", userLang))
        )),
        /* @__PURE__ */ React.createElement("div", { style: { width: "100%" } }, /* @__PURE__ */ React.createElement(
          VoiceExplanationPlayer,
          {
            compact: true,
            lessonTitle: `Hören ${level} ${codeTeil.toUpperCase()} Codes`,
            level,
            sectionType: "Hören Codes",
            userLang,
            score: correctCount,
            max: totalCards,
            items: activeItems.map((c, idx) => {
              const ck = getCardKey(c, idx);
              const p = Array.isArray(selectedCodes[ck]) ? selectedCodes[ck] : [];
              const s = normalizeCodeNums(c.solution);
              return {
                n: idx + 1,
                de: c.title || "",
                picked: p.join(", "),
                correct: s.join(", "),
                isCorrect: isCodeCardCorrect(p, s),
                explain: c.story || "",
                keywords: getSahlaOptionKeywords(c.title || "")
              };
            })
          }
        ))
      ), activeItems.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))", gap: 14, marginBottom: 16 } }, activeItems.map((c, idx) => {
        const cardKey = getCardKey(c, idx);
        const picked = Array.isArray(selectedCodes[cardKey]) ? selectedCodes[cardKey] : [];
        const solNums = normalizeCodeNums(c.solution);
        const isCardChecked = isChecked || Boolean(cardChecked[cardKey]);
        const isRight = isCardChecked && isCodeCardCorrect(picked, solNums);
        return /* @__PURE__ */ React.createElement(
          "div",
          {
            key: c.id || idx,
            className: "card",
            style: {
              marginBottom: 0,
              padding: 20,
              borderRadius: 20,
              borderColor: isCardChecked ? isRight ? "var(--okc)" : "var(--badc)" : "var(--line)"
            }
          },
          /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, marginBottom: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, minWidth: 0 } }, /* @__PURE__ */ React.createElement(
            "span",
            {
              className: "mono",
              style: {
                width: 32,
                height: 32,
                borderRadius: 9,
                background: themeColor,
                color: btnInk,
                fontWeight: 900,
                fontSize: "0.88rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0
              }
            },
            idx + 1
          ), /* @__PURE__ */ React.createElement("h3", { className: "de", style: { margin: 0, fontWeight: 900, fontSize: "1.05rem", lineHeight: 1.35, color: "var(--ink)" } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: c.title, lang: userLang }))), isCardChecked && /* @__PURE__ */ React.createElement("div", { style: { flexShrink: 0, marginTop: 2 } }, isRight ? /* @__PURE__ */ React.createElement(CodeSvg.CheckCircle, { c: "var(--okc)", s: 22 }) : /* @__PURE__ */ React.createElement(CodeSvg.AlertCircle, { c: "var(--badc)", s: 22 }))),
          /* @__PURE__ */ React.createElement("div", { dir: "ltr", style: { display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 14 } }, numButtons.map((num) => {
            const isSel = picked.includes(num);
            const inSol = solNums.includes(num);
            let bg = "var(--surface)";
            let fg = "var(--muted)";
            let brd = "2px solid transparent";
            let opacity = 1;
            if (!isCardChecked) {
              if (isSel) {
                bg = "var(--gold-btn-bg)";
                fg = "var(--gold-btn-ink)";
                brd = "2px solid var(--gold)";
              }
            } else {
              if (isSel && inSol) {
                bg = "var(--okbg)";
                fg = "var(--okc)";
                brd = "2px solid var(--okc)";
              } else if (isSel && !inSol) {
                bg = "var(--badbg)";
                fg = "var(--badc)";
                brd = "2px solid var(--badc)";
              } else if (!isSel && inSol) {
                bg = "var(--surface)";
                fg = "var(--okc)";
                brd = "2px dashed var(--okc)";
              } else {
                opacity = 0.45;
              }
            }
            return /* @__PURE__ */ React.createElement(
              "button",
              {
                key: num,
                type: "button",
                disabled: isCardChecked,
                onClick: () => toggleDigit(cardKey, num),
                className: "mono",
                style: {
                  width: 42,
                  height: 42,
                  borderRadius: "50%",
                  border: brd,
                  background: bg,
                  color: fg,
                  opacity,
                  fontWeight: 900,
                  fontSize: "0.94rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: isCardChecked ? "default" : "pointer",
                  transition: "all 0.16s ease"
                }
              },
              num
            );
          })),
          /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 8, marginBottom: isCardChecked ? 14 : 0 } }, !isCardChecked ? /* @__PURE__ */ React.createElement(
            "button",
            {
              type: "button",
              onClick: () => handleCheckSingleCard(cardKey),
              className: "btn-check-telc",
              style: {
                borderRadius: 10,
                padding: "7px 14px",
                fontSize: "0.82rem",
                display: "inline-flex",
                alignItems: "center",
                gap: 6
              }
            },
            /* @__PURE__ */ React.createElement(CodeSvg.CheckCircle, { c: "var(--check-ink)", s: 15 }),
            /* @__PURE__ */ React.createElement("span", { className: "de" }, "Prüfen")
          ) : /* @__PURE__ */ React.createElement(
            "button",
            {
              type: "button",
              onClick: () => handleRetrySingleCard(cardKey),
              style: {
                background: "var(--surface)",
                color: "var(--text)",
                border: "1px solid var(--line)",
                borderRadius: 10,
                padding: "6px 12px",
                fontWeight: 800,
                fontSize: "0.78rem",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 5
              }
            },
            /* @__PURE__ */ React.createElement(CodeSvg.RotateCcw, { c: "var(--text)", s: 14 }),
            /* @__PURE__ */ React.createElement("span", null, t("codes_retry", userLang))
          )),
          isCardChecked && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 10 } }, /* @__PURE__ */ React.createElement(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 8,
                padding: "10px 12px",
                borderRadius: 12,
                background: isRight ? "var(--okbg)" : "var(--badbg)",
                border: `1px solid ${isRight ? "var(--okc)" : "var(--badc)"}`
              }
            },
            /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement(
              "span",
              {
                dir: "ltr",
                className: "mono",
                style: {
                  background: "#111116",
                  color: "#FFFFFF",
                  padding: "4px 10px",
                  borderRadius: 8,
                  fontSize: "0.84rem",
                  fontWeight: 900
                }
              },
              solNums.join(", ")
            ), /* @__PURE__ */ React.createElement("span", { style: { fontSize: "0.84rem", fontWeight: 800, color: "var(--muted)" } }, t("codes_solution_lbl", userLang))),
            /* @__PURE__ */ React.createElement(
              "div",
              {
                dir: dirAttr,
                style: {
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontWeight: 900,
                  fontSize: "0.84rem",
                  color: isRight ? "var(--okc)" : "var(--badc)"
                }
              },
              isRight ? /* @__PURE__ */ React.createElement(CodeSvg.CheckCircle, { c: "var(--okc)", s: 16 }) : /* @__PURE__ */ React.createElement(CodeSvg.XCircle, { c: "var(--badc)", s: 16 }),
              /* @__PURE__ */ React.createElement("span", null, isRight ? t("codes_correct_ans", userLang) : t("codes_wrong_ans", userLang))
            )
          ), c.story && /* @__PURE__ */ React.createElement(
            "div",
            {
              dir: dirAttr,
              style: {
                background: "#18181B",
                color: "#F4F4F6",
                borderRadius: 14,
                padding: "12px 14px",
                borderInlineStart: "4px solid #FDE047",
                fontSize: "0.88rem",
                lineHeight: 1.65
              }
            },
            /* @__PURE__ */ React.createElement("span", { style: { color: "#FDE047", fontWeight: 900, marginInlineEnd: 8 } }, t("codes_story_lbl", userLang)),
            /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 600 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: c.story, lang: userLang }))
          ))
        );
      })), !hasAccess && activeCat.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 12 } }, activeCat[0]?.is_teaser && /* @__PURE__ */ React.createElement(TeaserLockCard, { catalogItem: activeCat[0], userLang, onUpgrade }), /* @__PURE__ */ React.createElement("div", { className: "card", onClick: onUpgrade, style: { padding: 14, textAlign: "center", color: "var(--muted)", fontWeight: 800, cursor: "pointer" } }, "+ ", activeCat.length, " ", t("pro_badge", userLang))), activeItems.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "bottom-bar" }, /* @__PURE__ */ React.createElement("div", { className: "bottom-bar-inner", style: { justifyContent: "space-between" } }, !(isChecked || allCardsChecked) ? /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          onClick: handleCheckCodes,
          className: "btn-correct-bar",
          style: { maxWidth: 260 }
        },
        /* @__PURE__ */ React.createElement(CodeSvg.CheckCircle, { c: "var(--check-ink)", s: 18 }),
        /* @__PURE__ */ React.createElement("span", { className: "de" }, "Prüfen")
      ) : /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement(
        "div",
        {
          style: {
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "6px 14px",
            borderRadius: 999,
            background: "var(--surface)",
            border: "1px solid var(--line)"
          }
        },
        /* @__PURE__ */ React.createElement(CodeSvg.Trophy, { c: "var(--gold)", s: 18 }),
        /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.62rem", fontWeight: 800, color: "var(--muted)", textTransform: "uppercase", lineHeight: 1 } }, t("codes_result_lbl", userLang)), /* @__PURE__ */ React.createElement("div", { dir: "ltr", className: "mono", style: { fontSize: "0.98rem", fontWeight: 900, lineHeight: 1.15 } }, correctCount, " ", /* @__PURE__ */ React.createElement("span", { style: { color: "var(--muted)", fontWeight: 600 } }, "/ ", totalCards)))
      )), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } }, anyCardChecked && /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          onClick: handleRetryCodes,
          className: "btn-prev-bar",
          style: { padding: "10px 12px" }
        },
        /* @__PURE__ */ React.createElement(CodeSvg.RotateCcw, { c: "var(--text)", s: 16 }),
        /* @__PURE__ */ React.createElement("span", null, t("codes_retry", userLang))
      ), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          onClick: () => handleSwitchCodeTeil(prevCodeTeil),
          className: "btn-prev-bar",
          "aria-label": "Previous Teil",
          style: { padding: "10px 12px" }
        },
        /* @__PURE__ */ React.createElement(Icon.Left, { c: "var(--text)", s: 16 })
      ), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          onClick: () => handleSwitchCodeTeil(nextCodeTeil),
          className: "btn-prev-bar",
          style: { background: themeColor, color: btnInk, borderColor: themeColor, padding: "10px 16px" }
        },
        /* @__PURE__ */ React.createElement("span", null, t("next_btn_short", userLang)),
        /* @__PURE__ */ React.createElement(Icon.Right, { c: btnInk, s: 16 })
      )))));
    }
    if (!effActiveTeil) {
      const visibleTeilNames = ["Teile 1", "Teile 2", "Teile 3"];
      const teilMetaList = visibleTeilNames.map((teil) => {
        const k = teil === "Teile 1" ? "teil1" : teil === "Teile 2" ? "teil2" : "teil3";
        const baseList = horenData[k] || [];
        const arr = hasAccess ? baseList : baseList.slice(0, FREE_PREVIEW_LIMIT);
        const grps = groupLessonsList(arr);
        const doneCnt = grps.filter((g) => Boolean(getGroupProgress(g, progress.scores))).length;
        const catList = catalogMap[`${isB2 ? "b2" : "b1"}_horen_${k === "teil1" ? "t1" : k === "teil2" ? "t2" : "t3"}`] || [];
        const totalCount = countTotalTopicGroups(grps, catList, hasAccess);
        return { teil, k, grps, doneCnt, totalCount };
      });
      const totalAllGroups = teilMetaList.reduce((acc, m) => acc + m.totalCount, 0);
      const totalAllDone = teilMetaList.reduce((acc, m) => acc + m.doneCnt, 0);
      return /* @__PURE__ */ React.createElement("div", { className: "container-main" }, /* @__PURE__ */ React.createElement("div", { className: "section-top-row" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement("h1", { className: "de", style: { fontSize: "1.7rem", fontWeight: 900, margin: 0 } }, "Hören"), /* @__PURE__ */ React.createElement(ProgressCounterPill, { completed: totalAllDone, total: totalAllGroups })), /* @__PURE__ */ React.createElement(LevelSwitcher, { level, onChange: onChangeLevel })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, marginBottom: 18, background: "var(--card)", padding: 6, borderRadius: 14, border: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("button", { onClick: () => setMode("sentences"), style: { flex: 1, padding: 11, borderRadius: 10, border: "none", fontWeight: 900, cursor: "pointer", background: "var(--ink)", color: "var(--card)" } }, t("sentences_tab", userLang)), /* @__PURE__ */ React.createElement("button", { onClick: () => setMode("codes"), style: { flex: 1, padding: 11, borderRadius: 10, border: "none", fontWeight: 800, cursor: "pointer", background: "transparent", color: "var(--muted)" } }, t("codes_tab", userLang))), teilMetaList.map((tm) => /* @__PURE__ */ React.createElement("div", { key: tm.teil, className: "card", style: { padding: 18, cursor: "pointer" }, onClick: () => setActiveTeil(tm.teil) }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { width: 46, height: 46, borderRadius: 14, background: "var(--surface)", border: "1px solid var(--line)", display: "flex", alignItems: "center", justifyContent: "center" } }, /* @__PURE__ */ React.createElement(Icon.Headphones, { c: "var(--ink)" })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "1.15rem" } }, tm.teil), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "var(--muted)", fontSize: "0.8rem", fontWeight: 700 } }, tm.totalCount, " · ", level))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement(ProgressCounterPill, { completed: tm.doneCnt, total: tm.totalCount }), /* @__PURE__ */ React.createElement(Icon.Right, { c: "var(--muted)" }))))));
    }
    const key = effActiveTeil === "Teile 1" ? "teil1" : effActiveTeil === "Teile 2" ? "teil2" : "teil3";
    const regId = `${isB2 ? "b2" : "b1"}_horen_${key === "teil1" ? "t1" : key === "teil2" ? "t2" : "t3"}`;
    const rawArr = horenData[key] || [];
    const allowedArr = hasAccess ? rawArr : rawArr.slice(0, FREE_PREVIEW_LIMIT);
    const sectionSortKey = `horen_${level}_${key}`;
    const allGrouped = groupLessonsList(allowedArr);
    const allCatForTeil = catalogMap[regId] || [];
    const { enrichedUnlocked, lockedGroups } = attachLockedCatalogMods(allGrouped, allCatForTeil, hasAccess, level);
    const totalTeilTopics = countTotalTopicGroups(enrichedUnlocked, allCatForTeil, hasAccess);
    const completedCount = enrichedUnlocked.filter((g) => Boolean(getGroupProgress(g, progress.scores))).length;
    const q = search.toLowerCase();
    const filteredGrouped = enrichedUnlocked.filter(
      (g) => !q || g.displayTitle.toLowerCase().includes(q) || g.versions.some((v) => String(v.title || "").toLowerCase().includes(q))
    );
    const examsGrouped = sortGroupedLessons(filteredGrouped, sortMode, progress.scores, sectionSortKey);
    const filteredLockedGroups = !hasAccess ? lockedGroups.filter(
      (g) => !q || g.displayTitle.toLowerCase().includes(q) || g.versions.some((v) => String(v.title || "").toLowerCase().includes(q))
    ) : [];
    const firstLockedCat = filteredLockedGroups[0]?.versions?.[0];
    const hideFirstLockedAfterTeaser = Boolean(firstLockedCat?.is_teaser && filteredLockedGroups[0]?.versions?.length === 1);
    const moveCustomGroup = (baseKey, dir) => {
      const curKeys = examsGrouped.map((g) => g.baseKey);
      const idx = curKeys.indexOf(baseKey);
      const target = idx + dir;
      if (idx < 0 || target < 0 || target >= curKeys.length) return;
      const next = [...curKeys];
      [next[idx], next[target]] = [next[target], next[idx]];
      saveCustomOrderIds(sectionSortKey, next);
    };
    return /* @__PURE__ */ React.createElement("div", { className: "container-main" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10, minWidth: 0, flex: 1 } }, /* @__PURE__ */ React.createElement("button", { onClick: () => setActiveTeil(null), className: "btnI" }, /* @__PURE__ */ React.createElement(Icon.Left, null)), /* @__PURE__ */ React.createElement("h2", { className: "de", style: { margin: 0, fontWeight: 900, fontSize: "1.15rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, effActiveTeil, " · ", level), /* @__PURE__ */ React.createElement(ProgressCounterPill, { completed: completedCount, total: totalTeilTopics })), /* @__PURE__ */ React.createElement("button", { onClick: () => setShowTrans(!showTrans), className: `btnI ${showTrans ? "active" : ""}` }, /* @__PURE__ */ React.createElement(Icon.Translate, { c: "var(--text)", s: 16 }), /* @__PURE__ */ React.createElement("span", null, t("translate_btn", userLang)))), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "text",
        className: "auth-input",
        placeholder: t("search_ph", userLang),
        value: search,
        onChange: (e) => setSearch(e.target.value)
      }
    ), /* @__PURE__ */ React.createElement(SortDropdown, { sortMode, onChange: setSortMode, userLang }), bundleLoading && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 14, textAlign: "center", color: "var(--muted)" } }, t("loading_lessons", userLang)), examsGrouped.slice(0, visibleCount).map((grp) => {
      const activeVer = selectedVerMap[grp.baseKey] || grp.versions[0];
      const grpScore = getGroupProgress(grp, progress.scores);
      const totalVerCount = grp.versions.length + (grp.lockedVersions?.length || 0);
      const allGrpVers = [...grp.versions, ...grp.lockedVersions || []];
      const grpHasMod = allGrpVers.some((v, idx) => isModifiedVersion(v, allGrpVers.slice(0, idx + 1)));
      const customCtrl = sortMode === "custom" ? /* @__PURE__ */ React.createElement("div", { style: { display: "inline-flex", gap: 3 } }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => moveCustomGroup(grp.baseKey, -1), className: "btnI", style: { width: 26, height: 26 } }, /* @__PURE__ */ React.createElement(Icon.ArrowUp, { s: 12 })), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => moveCustomGroup(grp.baseKey, 1), className: "btnI", style: { width: 26, height: 26 } }, /* @__PURE__ */ React.createElement(Icon.ArrowDown, { s: 12 }))) : null;
      return /* @__PURE__ */ React.createElement(
        HorenCard,
        {
          key: activeVer.id || grp.baseKey,
          exam: activeVer,
          examList: allowedArr,
          userLang,
          showTranslation: showTrans,
          isB2,
          hasAccess,
          onUpgrade,
          versionsCount: totalVerCount,
          grpHasMod,
          scoreRec: grpScore,
          customControls: customCtrl,
          onOpenVersions: () => setVersionModal(grp)
        }
      );
    }), examsGrouped.length > visibleCount && /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => setVisibleCount((c) => c + 12),
        className: "auth-btn secondary",
        style: { marginBottom: 14 }
      },
      /* @__PURE__ */ React.createElement(AutoTrans, { text: `عرض المزيد (${examsGrouped.length - visibleCount})`, lang: userLang })
    ), !hasAccess && filteredLockedGroups.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, firstLockedCat?.is_teaser && /* @__PURE__ */ React.createElement(TeaserLockCard, { catalogItem: firstLockedCat, userLang, onUpgrade }), filteredLockedGroups.slice(hideFirstLockedAfterTeaser ? 1 : 0).map((grp, idx) => {
      const firstVer = grp.versions[0] || {};
      const verCount = grp.versions.length;
      const lockedHasMod = grp.versions.some((v, vIdx) => isModifiedVersion(v, grp.versions.slice(0, vIdx + 1)));
      return /* @__PURE__ */ React.createElement(
        "div",
        {
          key: grp.baseKey || firstVer.id || idx,
          className: "card",
          onClick: () => {
            if (verCount > 1) setVersionModal(grp);
            else onUpgrade();
          },
          style: { padding: 16, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }
        },
        /* @__PURE__ */ React.createElement("div", { style: { minWidth: 0, flex: 1 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 800, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: grp.displayTitle, lang: userLang })), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.78rem", color: "var(--muted)" } }, firstVer.lesson_order ? `#${firstVer.lesson_order} · ` : "", t("pro_badge", userLang))),
        /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, flexShrink: 0 } }, lockedHasMod && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, compact: true }), verCount > 1 && /* @__PURE__ */ React.createElement("span", { className: "badge-mods" }, /* @__PURE__ */ React.createElement(Icon.Layers, { c: "var(--okc)", s: 12 }), /* @__PURE__ */ React.createElement("span", null, verCount, " ", t("mods_short", userLang))), /* @__PURE__ */ React.createElement(Icon.Lock, { c: "var(--gold)" }))
      );
    })), /* @__PURE__ */ React.createElement(
      VersionsModal,
      {
        group: versionModal,
        userLang,
        progressMap: progress.scores,
        onSelect: (v) => {
          if (versionModal?.baseKey) {
            setSelectedVerMap((prev) => ({ ...prev, [versionModal.baseKey]: v }));
          }
          setVersionModal(null);
        },
        onUpgrade,
        onClose: () => setVersionModal(null)
      }
    ));
  }
  function useMemoMaxDigit(items, fallback) {
    let max = fallback;
    if (Array.isArray(items)) {
      for (const c of items) {
        if (Array.isArray(c?.solution)) {
          for (const n of c.solution) {
            const val = Number(n);
            if (!Number.isNaN(val) && val > max) max = val;
          }
        }
      }
    }
    return max;
  }
  function UmlautToolbar({ textareaRef, value, onChange }) {
    const chars = ["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"];
    const insertChar = (ch) => {
      const el = textareaRef.current;
      if (!el) {
        onChange(value + ch);
        return;
      }
      const start = el.selectionStart ?? value.length;
      const end = el.selectionEnd ?? value.length;
      const next = value.slice(0, start) + ch + value.slice(end);
      onChange(next);
      setTimeout(() => {
        try {
          el.focus();
          el.setSelectionRange(start + ch.length, start + ch.length);
        } catch {
        }
      }, 0);
    };
    return /* @__PURE__ */ React.createElement("div", { className: "umlaut-bar", dir: "ltr" }, chars.map((ch) => /* @__PURE__ */ React.createElement("button", { key: ch, type: "button", className: "umlaut-key de", onClick: () => insertChar(ch) }, ch)));
  }
  function ScoreRing({ score, max = 45, color }) {
    const r = 38;
    const c = 2 * Math.PI * r;
    const pct = Math.max(0, Math.min(1, score / max));
    const offset = c * (1 - pct);
    return /* @__PURE__ */ React.createElement("div", { style: { position: "relative", width: 96, height: 96, flexShrink: 0 } }, /* @__PURE__ */ React.createElement("svg", { width: "96", height: "96", viewBox: "0 0 96 96", style: { transform: "rotate(-90deg)" } }, /* @__PURE__ */ React.createElement("circle", { cx: "48", cy: "48", r, fill: "none", stroke: "var(--line)", strokeWidth: "8" }), /* @__PURE__ */ React.createElement(
      "circle",
      {
        cx: "48",
        cy: "48",
        r,
        fill: "none",
        stroke: color,
        strokeWidth: "8",
        strokeDasharray: c,
        strokeDashoffset: offset,
        strokeLinecap: "round",
        style: { transition: "stroke-dashoffset 0.6s ease" }
      }
    )), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" } }, /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontSize: "1.35rem", fontWeight: 900, lineHeight: 1 } }, score), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontSize: "0.72rem", color: "var(--muted)", fontWeight: 700 } }, "/ ", max)));
  }
  var SchreibenTimerButton = React.memo(function SchreibenTimerButton2({ resetKey, themeColor }) {
    const [timerSec, setTimerSec] = useState(30 * 60);
    const [timerActive, setTimerActive] = useState(false);
    useEffect(() => {
      setTimerSec(30 * 60);
      setTimerActive(false);
    }, [resetKey]);
    useEffect(() => {
      if (!timerActive || timerSec <= 0) return;
      const id = setInterval(() => setTimerSec((s) => s > 0 ? s - 1 : 0), 1e3);
      return () => clearInterval(id);
    }, [timerActive, timerSec]);
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => setTimerActive((a) => !a),
        className: `btnI mono ${timerActive ? "active" : ""}`
      },
      /* @__PURE__ */ React.createElement(Icon.Clock, { c: timerActive ? themeColor : "var(--text)", s: 15 }),
      /* @__PURE__ */ React.createElement("span", null, Math.floor(timerSec / 60), ":", String(timerSec % 60).padStart(2, "0"))
    );
  });
  function SchreibenDetail({ lesson, onBack, userLang, lessonList, onOpenLesson, dark, onToggleDark, initialScrollY = 0 }) {
    const [draft, setDraft] = useState("");
    const [showTrans, setShowTrans] = useState(false);
    const [showSolution, setShowSolution] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [report, setReport] = useState(null);
    const [copied, setCopied] = useState(false);
    const taRef = useRef(null);
    const initScrollRef = useRef(true);
    useEffect(() => {
      setDraft("");
      setShowSolution(false);
      setReport(null);
      setAnalyzing(false);
      if (initScrollRef.current) {
        initScrollRef.current = false;
        const y = Number(initialScrollY || 0);
        if (y > 0) {
          requestAnimationFrame(() => {
            setTimeout(() => {
              try {
                window.scrollTo({ top: y, behavior: "auto" });
              } catch {
              }
            }, 40);
          });
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, [lesson.id]);
    const isB2 = lesson.level === "B2";
    const themeColor = isB2 ? "var(--b2)" : "var(--primary)";
    const btnInk = themeInk(isB2);
    const wordCount = draft.trim() ? draft.trim().split(/\s+/).length : 0;
    const solutionItems = Array.isArray(lesson.solution) ? lesson.solution : [];
    const solutionText = lesson.modelLetter ? lesson.modelLetter : typeof lesson.solution === "string" ? lesson.solution : "";
    const hasSolution = Boolean(solutionText || solutionItems.length > 0);
    const listArr = Array.isArray(lessonList) ? lessonList : [];
    const modActive = isModifiedVersion(lesson, listArr);
    const diffInfo = useMemo(() => getModifiedItemDiffSet(lesson, listArr), [lesson, listArr]);
    const curIdx = listArr.findIndex((x) => x.id === lesson.id);
    const prevLesson = curIdx > 0 ? listArr[curIdx - 1] : null;
    const nextLesson = curIdx >= 0 && curIdx < listArr.length - 1 ? listArr[curIdx + 1] : null;
    const runEvaluation = () => {
      if (!draft.trim()) return;
      setAnalyzing(true);
      setReport(null);
      setTimeout(() => {
        const res = evaluateWritingLocal(draft, lesson);
        setReport(res);
        setAnalyzing(false);
        if (lesson?.id && res) {
          saveLessonProgress(lesson.id, {
            score: res.total45,
            max: 45,
            passed: res.total45 >= 27,
            title: stripVariantTitle(lesson.title),
            level: lesson.level || "B1",
            section: "Schreiben"
          });
        }
      }, 120);
    };
    const copySubmitted = () => {
      if (!draft) return;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(draft).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2200);
        }).catch(() => {
        });
      }
    };
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("header", { className: "header no-print" }, /* @__PURE__ */ React.createElement("div", { className: "brand" }, /* @__PURE__ */ React.createElement("button", { onClick: onBack, className: "btnI" }, /* @__PURE__ */ React.createElement(Icon.Left, null)), /* @__PURE__ */ React.createElement("div", { className: "brand-text" }, /* @__PURE__ */ React.createElement("div", { className: "header-title de", style: { display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: lesson.title, lang: userLang }), modActive && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, compact: true })), /* @__PURE__ */ React.createElement("div", { className: "header-subtitle de" }, "Schreiben ", lesson.level, " · ", lesson.wordRange || (isB2 ? "150-180" : "80-120")))), /* @__PURE__ */ React.createElement("div", { className: "header-actions" }, /* @__PURE__ */ React.createElement(SchreibenTimerButton, { resetKey: lesson.id, themeColor }), /* @__PURE__ */ React.createElement("button", { onClick: () => setShowTrans(!showTrans), className: `btnI ${showTrans ? "active" : ""}` }, /* @__PURE__ */ React.createElement(Icon.Translate, { c: showTrans ? "var(--gold)" : "var(--text)" })), onToggleDark && /* @__PURE__ */ React.createElement("button", { onClick: onToggleDark, className: "btnI" }, dark ? /* @__PURE__ */ React.createElement(Icon.Sun, { s: 16 }) : /* @__PURE__ */ React.createElement(Icon.Moon, { s: 16 })))), /* @__PURE__ */ React.createElement("div", { className: "container-main" }, /* @__PURE__ */ React.createElement("div", { className: expanded ? "" : "split-grid" }, !expanded && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "0.84rem", color: themeColor, marginBottom: 8, display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement("span", null, "SITUATION / AUFGABE"), modActive && (diffInfo.textChanged || !diffInfo.hasPairedBase) && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, labelKey: "item_modified_lbl", compact: true })), /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.78, whiteSpace: "pre-wrap", fontSize: "0.96rem" } }, lesson.situation || lesson.text), lesson.aufgabeIntro && /* @__PURE__ */ React.createElement("div", { className: "de", style: { marginTop: 10, fontWeight: 800 } }, lesson.aufgabeIntro), showTrans && (lesson.situationAr || lesson.transText) && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, lesson.situationAr ? /* @__PURE__ */ React.createElement(AutoTrans, { text: lesson.situationAr, lang: userLang }) : /* @__PURE__ */ React.createElement(SmartTrans, { obj: lesson.transText, lang: userLang })), Array.isArray(lesson.punkte) && lesson.punkte.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "0.84rem", marginBottom: 8, color: themeColor, display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement("span", null, "PUNKTE"), modActive && (diffInfo.textChanged || !diffInfo.hasPairedBase) && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, labelKey: "item_modified_lbl", compact: true })), lesson.punkte.map((p, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "de", style: { padding: "4px 0", fontSize: "0.94rem", fontWeight: 700 } }, i + 1, ". ", typeof p === "string" ? p : p.de)), showTrans && lesson.punkteAr && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { whiteSpace: "pre-wrap" } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: lesson.punkteAr, lang: userLang })))), hasSolution && /* @__PURE__ */ React.createElement("div", { className: "card no-print", style: { padding: 16 } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => setShowSolution(!showSolution),
        className: "auth-btn secondary",
        style: { width: "100%" }
      },
      /* @__PURE__ */ React.createElement(Icon.Eye, { s: 17 }),
      /* @__PURE__ */ React.createElement("span", null, showSolution ? t("hide_solution", userLang) : t("show_solution", userLang))
    ), showSolution && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--line)" } }, lesson.solutionNote && /* @__PURE__ */ React.createElement("div", { style: { color: "var(--gold)", fontWeight: 800, marginBottom: 10 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: lesson.solutionNote, lang: userLang })), solutionItems.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: solutionText ? 14 : 0 } }, solutionItems.map((item, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { padding: "8px 0", borderBottom: "1px solid var(--line)" } }, typeof item === "string" ? /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.7 } }, item) : /* @__PURE__ */ React.createElement(React.Fragment, null, item.point && /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "0.88rem", color: themeColor, marginBottom: 4 } }, item.nr || idx + 1, ". ", item.point), /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.7 } }, item.answer || item.de))))), solutionText && /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.8, whiteSpace: "pre-wrap" } }, solutionText)))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "card no-print", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 } }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 900 } }, t("draft_title", userLang)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement("span", { dir: "ltr", className: "mono", style: { fontSize: "0.82rem", fontWeight: 900, color: wordCount >= (isB2 ? 140 : 75) ? "var(--okc)" : "var(--muted)" } }, wordCount, " / ", lesson.wordRange || (isB2 ? "150-180" : "80-120"), " ", t("words_word", userLang)), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setExpanded(!expanded), className: "btnI", style: { minWidth: 32, height: 32 } }, /* @__PURE__ */ React.createElement(Icon.Expand, { s: 15 })))), /* @__PURE__ */ React.createElement(UmlautToolbar, { textareaRef: taRef, value: draft, onChange: setDraft }), /* @__PURE__ */ React.createElement(
      "textarea",
      {
        ref: taRef,
        dir: "ltr",
        value: draft,
        onChange: (e) => setDraft(e.target.value),
        placeholder: t("write_placeholder", userLang),
        style: {
          width: "100%",
          minHeight: expanded ? 340 : 230,
          padding: 14,
          borderRadius: 12,
          border: "1px solid var(--line)",
          background: "var(--surface)",
          color: "var(--text)",
          lineHeight: 1.75,
          fontSize: "0.96rem"
        }
      }
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        disabled: analyzing || !draft.trim(),
        onClick: runEvaluation,
        className: "auth-btn btn-check-telc",
        style: { marginTop: 12 }
      },
      /* @__PURE__ */ React.createElement(Icon.Spark, { c: "var(--check-ink)", s: 17 }),
      /* @__PURE__ */ React.createElement("span", null, analyzing ? t("analyzing_txt", userLang) : t("analyze_btn", userLang))
    )), analyzing && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 24, textAlign: "center", color: "var(--muted)", fontWeight: 800 } }, t("analyzing_txt", userLang)), report && !analyzing && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14, marginBottom: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 14 } }, /* @__PURE__ */ React.createElement(ScoreRing, { score: report.total45, max: 45, color: report.total45 >= 27 ? "var(--okc)" : "var(--gold)" }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "1.1rem" } }, t("score_report", userLang)), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "var(--muted)", fontSize: "0.84rem", marginTop: 4 } }, report.pct, "% · ", report.wordCount, " ", t("words_word", userLang)))), /* @__PURE__ */ React.createElement("div", { className: "no-print", style: { display: "flex", gap: 6 } }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: copySubmitted, className: "btnI" }, /* @__PURE__ */ React.createElement(Icon.Copy, { s: 15 }), /* @__PURE__ */ React.createElement("span", null, copied ? t("copied_btn", userLang) : t("copy_btn", userLang))), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => window.print(), className: "btnI" }, /* @__PURE__ */ React.createElement(Icon.Print, { s: 15 }), /* @__PURE__ */ React.createElement("span", null, t("print_pdf", userLang))))), /* @__PURE__ */ React.createElement(
      VoiceExplanationPlayer,
      {
        lessonTitle: stripVariantTitle(lesson.title),
        level: lesson.level || "B1",
        sectionType: "Schreiben",
        userLang,
        score: report.total45,
        max: 45,
        report
      }
    ), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8, marginBottom: 16 } }, report.criteria.map((c) => /* @__PURE__ */ React.createElement("div", { key: c.key, style: { padding: 10, borderRadius: 12, background: "var(--surface)", border: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.78rem", fontWeight: 800, color: "var(--muted)" } }, c.label), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontSize: "1.05rem", fontWeight: 900, marginTop: 2, color: c.score >= 3 ? "var(--okc)" : "var(--gold)" } }, c.score, " / ", c.max)))), /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.88rem", marginBottom: 6 } }, t("your_text", userLang)), /* @__PURE__ */ React.createElement("div", { className: "de", style: { padding: 12, borderRadius: 12, background: "var(--surface)", border: "1px solid var(--line)", whiteSpace: "pre-wrap", lineHeight: 1.7, fontSize: "0.9rem" } }, draft)), Array.isArray(report.sentenceFeedback) && report.sentenceFeedback.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.88rem", marginBottom: 8, color: "var(--gold)" } }, t("sentence_fixes_title", userLang), " (", report.sentenceFeedback.length, ")"), report.sentenceFeedback.map((sf, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { padding: 12, borderRadius: 12, background: "var(--surface)", border: "1px solid var(--line)", marginBottom: 8 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.76rem", fontWeight: 900, color: "var(--gold)", marginBottom: 4 } }, sf.type), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.84rem", color: "var(--badc)", marginBottom: 4 } }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 800, marginInlineEnd: 6 } }, t("written_lbl", userLang), ":"), /* @__PURE__ */ React.createElement("span", { style: { textDecoration: "line-through", opacity: 0.9 } }, sf.original)), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.86rem", color: "var(--okc)", fontWeight: 800, marginBottom: 6 } }, /* @__PURE__ */ React.createElement("span", { style: { marginInlineEnd: 6 } }, t("better_lbl", userLang), ":"), /* @__PURE__ */ React.createElement("span", null, sf.better)), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.82rem", color: "var(--muted)", lineHeight: 1.55 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: sf.issue, lang: userLang }))))), report.mistakes.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.88rem", marginBottom: 8, color: "var(--badc)" } }, t("mistakes_title", userLang), " (", report.mistakes.length, ")"), report.mistakes.map((m, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { padding: 10, borderRadius: 12, background: "var(--badbg)", border: "1px solid var(--line)", marginBottom: 8 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "0.82rem", color: "var(--badc)" } }, m.type), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.88rem", marginTop: 2 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: m.issue, lang: userLang })), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.84rem", color: "var(--muted)", marginTop: 4 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: m.suggestion, lang: userLang }))))), Array.isArray(report.recommendedPhrases) && report.recommendedPhrases.length > 0 && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.88rem", marginBottom: 8, color: themeColor } }, t("recommended_phrases_lbl", userLang)), /* @__PURE__ */ React.createElement("div", { style: { padding: 12, borderRadius: 12, background: "var(--surface)", border: "1px solid var(--line)" } }, report.recommendedPhrases.map((p, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "de", style: { fontSize: "0.86rem", lineHeight: 1.65, padding: "4px 0", borderBottom: i < report.recommendedPhrases.length - 1 ? "1px solid var(--line)" : "none" } }, "• ", p)))))))), /* @__PURE__ */ React.createElement("div", { className: "bottom-bar no-print" }, /* @__PURE__ */ React.createElement("div", { className: "bottom-bar-inner" }, prevLesson && onOpenLesson && /* @__PURE__ */ React.createElement("button", { onClick: () => onOpenLesson(prevLesson), className: "btn-prev-bar" }, /* @__PURE__ */ React.createElement(Icon.Left, { s: 16 }), /* @__PURE__ */ React.createElement("span", null, t("prev_lesson", userLang))), /* @__PURE__ */ React.createElement("button", { onClick: onBack, className: "btn-correct-bar" }, t("back_btn", userLang), " ", curIdx >= 0 ? `(${curIdx + 1}/${listArr.length})` : ""), nextLesson && onOpenLesson && /* @__PURE__ */ React.createElement("button", { onClick: () => onOpenLesson(nextLesson), className: "btn-prev-bar" }, /* @__PURE__ */ React.createElement("span", null, t("next_lesson", userLang)), /* @__PURE__ */ React.createElement(Icon.Right, { s: 16 })))));
  }
  function SchreibenView({ level, onChangeLevel, userLang, hasAccess, catalogMap, onOpenSchreiben, onUpgrade, bundleLoading }) {
    const isB2 = level === "B2";
    const [search, setSearch] = useState("");
    const [sortMode, setSortMode] = useState("default");
    const [versionModal, setVersionModal] = useState(null);
    const progress = useProgressState();
    const allList = window.SAHLA_DATA?.[isB2 ? "b2" : "b1"]?.schreiben || [];
    const rawList = hasAccess ? allList : allList.slice(0, FREE_PREVIEW_LIMIT);
    const sectionSortKey = `schreiben_${level}`;
    const allGrouped = useMemo(() => groupLessonsList(rawList), [rawList]);
    const allCatalog = catalogMap[`${isB2 ? "b2" : "b1"}_schreiben`] || [];
    const { enrichedUnlocked, lockedGroups } = useMemo(
      () => attachLockedCatalogMods(allGrouped, allCatalog, hasAccess, level),
      [allGrouped, allCatalog, hasAccess, level]
    );
    const totalTopics = useMemo(() => countTotalTopicGroups(enrichedUnlocked, allCatalog, hasAccess), [enrichedUnlocked, allCatalog, hasAccess]);
    const completedCount = useMemo(
      () => enrichedUnlocked.filter((g) => Boolean(getGroupProgress(g, progress.scores))).length,
      [enrichedUnlocked, progress.scores]
    );
    const list = useMemo(() => {
      const q = search.toLowerCase();
      const filtered = enrichedUnlocked.filter(
        (g) => !q || g.displayTitle.toLowerCase().includes(q) || g.versions.some((v) => String(v.title || "").toLowerCase().includes(q))
      );
      return sortGroupedLessons(filtered, sortMode, progress.scores, sectionSortKey);
    }, [enrichedUnlocked, search, sortMode, progress.scores, sectionSortKey]);
    const filteredLockedGroups = useMemo(() => {
      if (hasAccess) return [];
      const q = search.toLowerCase();
      return lockedGroups.filter(
        (g) => !q || g.displayTitle.toLowerCase().includes(q) || g.versions.some((v) => String(v.title || "").toLowerCase().includes(q))
      );
    }, [lockedGroups, hasAccess, search]);
    const firstLockedCat = filteredLockedGroups[0]?.versions?.[0];
    const hideFirstLockedAfterTeaser = Boolean(firstLockedCat?.is_teaser && filteredLockedGroups[0]?.versions?.length === 1);
    const moveCustomGroup = (baseKey, dir) => {
      const curKeys = list.map((g) => g.baseKey);
      const idx = curKeys.indexOf(baseKey);
      const target = idx + dir;
      if (idx < 0 || target < 0 || target >= curKeys.length) return;
      const next = [...curKeys];
      [next[idx], next[target]] = [next[target], next[idx]];
      saveCustomOrderIds(sectionSortKey, next);
    };
    return /* @__PURE__ */ React.createElement("div", { className: "container-main" }, /* @__PURE__ */ React.createElement("div", { className: "section-top-row" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement("h1", { className: "de", style: { fontSize: "1.7rem", fontWeight: 900, margin: 0 } }, "Schreiben"), /* @__PURE__ */ React.createElement(ProgressCounterPill, { completed: completedCount, total: totalTopics })), /* @__PURE__ */ React.createElement(LevelSwitcher, { level, onChange: onChangeLevel })), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "text",
        className: "auth-input",
        placeholder: t("search_ph", userLang),
        value: search,
        onChange: (e) => setSearch(e.target.value)
      }
    ), /* @__PURE__ */ React.createElement(SortDropdown, { sortMode, onChange: setSortMode, userLang }), bundleLoading && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 14, textAlign: "center", color: "var(--muted)" } }, t("loading_lessons", userLang)), list.map((grp, idx) => {
      const first = grp.versions[0];
      const grpScore = getGroupProgress(grp, progress.scores);
      const totalVerCount = grp.versions.length + (grp.lockedVersions?.length || 0);
      const allGrpVers = [...grp.versions, ...grp.lockedVersions || []];
      const grpHasMod = allGrpVers.some((v, vIdx) => isModifiedVersion(v, allGrpVers.slice(0, vIdx + 1)));
      return /* @__PURE__ */ React.createElement(
        "div",
        {
          key: grp.baseKey || idx,
          className: "card",
          onClick: () => {
            if (totalVerCount > 1) setVersionModal(grp);
            else onOpenSchreiben(first, rawList);
          },
          style: { padding: "16px 18px", cursor: "pointer" }
        },
        /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "1.06rem", color: "var(--ink)", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: grp.displayTitle, lang: userLang })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0 } }, grpHasMod && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, compact: true }), totalVerCount > 1 && /* @__PURE__ */ React.createElement("span", { className: "badge-mods" }, /* @__PURE__ */ React.createElement(Icon.Layers, { c: "var(--okc)", s: 12 }), /* @__PURE__ */ React.createElement("span", null, totalVerCount, " ", t("mods_short", userLang))), sortMode === "custom" && /* @__PURE__ */ React.createElement("div", { style: { display: "inline-flex", gap: 4 }, onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => moveCustomGroup(grp.baseKey, -1), className: "btnI", style: { width: 28, height: 28 } }, /* @__PURE__ */ React.createElement(Icon.ArrowUp, { s: 13 })), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => moveCustomGroup(grp.baseKey, 1), className: "btnI", style: { width: 28, height: 28 } }, /* @__PURE__ */ React.createElement(Icon.ArrowDown, { s: 13 }))))),
        /* @__PURE__ */ React.createElement("div", { style: { borderTop: "1px solid var(--line)", marginTop: 10, paddingTop: 9, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement("span", { className: "mono", style: { padding: "2px 8px", borderRadius: 7, background: "var(--surface)", border: "1px solid var(--line)", fontSize: "0.74rem", fontWeight: 900 } }, level), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontSize: "0.76rem", color: "var(--muted)", fontWeight: 700 } }, first?.wordRange || (isB2 ? "150-180" : "80-120"))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement(ScoreBadge, { rec: grpScore }), /* @__PURE__ */ React.createElement(Icon.Right, { c: "var(--muted)", s: 16 })))
      );
    }), !hasAccess && filteredLockedGroups.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, firstLockedCat?.is_teaser && /* @__PURE__ */ React.createElement(TeaserLockCard, { catalogItem: firstLockedCat, userLang, onUpgrade }), filteredLockedGroups.slice(hideFirstLockedAfterTeaser ? 1 : 0).map((grp, idx) => {
      const firstVer = grp.versions[0] || {};
      const verCount = grp.versions.length;
      const lockedHasMod = grp.versions.some((v, vIdx) => isModifiedVersion(v, grp.versions.slice(0, vIdx + 1)));
      return /* @__PURE__ */ React.createElement(
        "div",
        {
          key: grp.baseKey || firstVer.id || idx,
          className: "card",
          onClick: () => {
            if (verCount > 1) setVersionModal(grp);
            else onUpgrade();
          },
          style: { padding: 16, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }
        },
        /* @__PURE__ */ React.createElement("div", { style: { minWidth: 0, flex: 1 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 800, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: grp.displayTitle, lang: userLang })), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.78rem", color: "var(--muted)" } }, firstVer.lesson_order ? `#${firstVer.lesson_order} · ` : "", t("pro_badge", userLang))),
        /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, flexShrink: 0 } }, lockedHasMod && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, compact: true }), verCount > 1 && /* @__PURE__ */ React.createElement("span", { className: "badge-mods" }, /* @__PURE__ */ React.createElement(Icon.Layers, { c: "var(--okc)", s: 12 }), /* @__PURE__ */ React.createElement("span", null, verCount, " ", t("mods_short", userLang))), /* @__PURE__ */ React.createElement(Icon.Lock, { c: "var(--gold)" }))
      );
    })), /* @__PURE__ */ React.createElement(
      VersionsModal,
      {
        group: versionModal,
        userLang,
        progressMap: progress.scores,
        onSelect: (v) => {
          onOpenSchreiben(v, rawList);
          setVersionModal(null);
        },
        onUpgrade,
        onClose: () => setVersionModal(null)
      }
    ));
  }
  var SAVED_FRIENDS_KEY = "tz_saved_friends_v1";
  function readSavedFriends() {
    try {
      const raw = localStorage.getItem(SAVED_FRIENDS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.filter((x) => x && x.friendCode) : [];
    } catch {
      return [];
    }
  }
  function saveFriendEntry(friendCode, username) {
    const cleanCode = String(friendCode || "").replace(/[^0-9A-Za-z]/g, "").trim();
    if (!cleanCode) return readSavedFriends();
    const prev = readSavedFriends().filter((x) => x.friendCode !== cleanCode);
    const next = [{ friendCode: cleanCode, username: String(username || "").trim(), addedAt: Date.now() }, ...prev].slice(0, 12);
    try {
      localStorage.setItem(SAVED_FRIENDS_KEY, JSON.stringify(next));
    } catch {
    }
    return next;
  }
  function removeSavedFriendEntry(friendCode) {
    const next = readSavedFriends().filter((x) => x.friendCode !== friendCode);
    try {
      localStorage.setItem(SAVED_FRIENDS_KEY, JSON.stringify(next));
    } catch {
    }
    return next;
  }
  function PeerSprechenPanel({ lesson, user, profile, initialPeerRoom, userLang, isB2, themeColor, btnInk }) {
    const [expanded, setExpanded] = useState(() => Boolean(initialPeerRoom?.room_code));
    const [savedFriends, setSavedFriends] = useState(() => readSavedFriends());
    const [friendIdInput, setFriendIdInput] = useState(() => {
      const saved = readSavedFriends();
      return saved[0]?.friendCode || "";
    });
    const [room, setRoom] = useState(() => initialPeerRoom || null);
    const [statusMsg, setStatusMsg] = useState("");
    const [errMsg, setErrMsg] = useState("");
    const [busy, setBusy] = useState(false);
    const [copiedId, setCopiedId] = useState(false);
    const [callActive, setCallActive] = useState(false);
    const [peerConnected, setPeerConnected] = useState(false);
    const [audioBlocked, setAudioBlocked] = useState(false);
    const [micMuted, setMicMuted] = useState(false);
    const [micLevel, setMicLevel] = useState(0);
    const [sttActive, setSttActive] = useState(false);
    const [interimText, setInterimText] = useState("");
    const [turnDraft, setTurnDraft] = useState("");
    const [transcript, setTranscript] = useState([]);
    const [grading, setGrading] = useState(false);
    const [aiReport, setAiReport] = useState(() => initialPeerRoom?.ai_report || null);
    const [playingAudioKey, setPlayingAudioKey] = useState(null);
    const [audioBusyKey, setAudioBusyKey] = useState(null);
    const channelRef = useRef(null);
    const pcRef = useRef(null);
    const localStreamRef = useRef(null);
    const remoteAudioRef = useRef(null);
    const sttRef = useRef(null);
    const iceQueueRef = useRef([]);
    const audioCtxRef = useRef(null);
    const levelIntervalRef = useRef(null);
    const reportAudioRef = useRef(null);
    const reportBlobUrlRef = useRef(null);
    const myRole = room && profile?.id ? room.host_user_id === profile.id ? "A" : "B" : "A";
    const myName = profile?.username || user?.username || (myRole === "A" ? "Partner A" : "Partner B");
    useEffect(() => {
      if (initialPeerRoom?.room_code) {
        setRoom(initialPeerRoom);
        setExpanded(true);
        if (initialPeerRoom.ai_report) setAiReport(initialPeerRoom.ai_report);
        if (profile?.id) {
          const otherCode = initialPeerRoom.host_user_id === profile.id ? initialPeerRoom.guest_friend_code : initialPeerRoom.host_friend_code;
          const otherName = initialPeerRoom.host_user_id === profile.id ? initialPeerRoom.guest_username : initialPeerRoom.host_username;
          if (otherCode) setSavedFriends(saveFriendEntry(otherCode, otherName));
        }
      }
    }, [initialPeerRoom, profile?.id]);
    const stopReportAudio = useCallback(() => {
      try {
        if (reportAudioRef.current) {
          reportAudioRef.current.pause();
          reportAudioRef.current.src = "";
          reportAudioRef.current = null;
        }
      } catch {
      }
      try {
        if (reportBlobUrlRef.current) {
          URL.revokeObjectURL(reportBlobUrlRef.current);
          reportBlobUrlRef.current = null;
        }
      } catch {
      }
      try {
        if (window.speechSynthesis) window.speechSynthesis.cancel();
      } catch {
      }
      setPlayingAudioKey(null);
      setAudioBusyKey(null);
    }, []);
    const stopCallAndStreams = useCallback(() => {
      if (levelIntervalRef.current) {
        clearInterval(levelIntervalRef.current);
        levelIntervalRef.current = null;
      }
      try {
        if (audioCtxRef.current) {
          audioCtxRef.current.close().catch(() => {
          });
          audioCtxRef.current = null;
        }
      } catch {
      }
      setMicLevel(0);
      try {
        if (sttRef.current) {
          sttRef.current.onend = null;
          sttRef.current.stop();
          sttRef.current = null;
        }
      } catch {
      }
      setSttActive(false);
      try {
        if (localStreamRef.current) {
          localStreamRef.current.getTracks().forEach((tr) => tr.stop());
          localStreamRef.current = null;
        }
      } catch {
      }
      try {
        if (pcRef.current) {
          pcRef.current.close();
          pcRef.current = null;
        }
      } catch {
      }
      iceQueueRef.current = [];
      setCallActive(false);
      setPeerConnected(false);
      setAudioBlocked(false);
      setMicMuted(false);
    }, []);
    useEffect(() => {
      return () => {
        stopReportAudio();
        stopCallAndStreams();
        if (channelRef.current) {
          try {
            sb.removeChannel(channelRef.current);
          } catch {
          }
          channelRef.current = null;
        }
      };
    }, [stopCallAndStreams, stopReportAudio]);
    useEffect(() => {
      if (!room?.id || room.status !== "pending") return;
      let alive = true;
      const poll = async () => {
        try {
          const { data } = await sb.rpc("rpc_peer_exam", { p_action: "poll_invites", p_payload: {} });
          if (!alive || !Array.isArray(data?.sessions)) return;
          const found = data.sessions.find((s) => s.id === room.id);
          if (found) {
            setRoom(found);
            if (found.status === "active") setStatusMsg("");
          } else {
            setRoom((prev) => prev ? { ...prev, status: "declined" } : prev);
          }
        } catch {
        }
      };
      const pid = setInterval(poll, 3e3);
      return () => {
        alive = false;
        clearInterval(pid);
      };
    }, [room?.id, room?.status]);
    useEffect(() => {
      if (!room?.room_code || !profile?.id || room.status !== "active") return;
      const roomCode = room.room_code;
      const isHost = room.host_user_id === profile.id;
      let alive = true;
      let offeredOnce = false;
      const chan = sb.channel(`peer_room_${roomCode}`, { config: { broadcast: { self: false } } });
      channelRef.current = chan;
      let readyResolve;
      const mediaReady = new Promise((res) => {
        readyResolve = res;
      });
      const flushIceQueue = async (pc) => {
        if (!pc.remoteDescription || iceQueueRef.current.length === 0) return;
        const queued = [...iceQueueRef.current];
        iceQueueRef.current = [];
        for (const cand of queued) {
          try {
            await pc.addIceCandidate(new RTCIceCandidate(cand));
          } catch {
          }
        }
      };
      const attachMicMeter = (stream) => {
        try {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          const ctx = new AC();
          audioCtxRef.current = ctx;
          const src = ctx.createMediaStreamSource(stream);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 128;
          src.connect(analyser);
          const buf = new Uint8Array(analyser.frequencyBinCount);
          levelIntervalRef.current = setInterval(() => {
            if (!alive) return;
            analyser.getByteFrequencyData(buf);
            let sum = 0;
            for (let i = 0; i < buf.length; i++) sum += buf[i];
            const avg = sum / Math.max(1, buf.length);
            setMicLevel(Math.min(100, Math.round(avg * 1.9)));
          }, 120);
        } catch {
        }
      };
      const createPeer = () => {
        if (pcRef.current) return pcRef.current;
        const pc = new RTCPeerConnection({
          iceServers: [
            { urls: "stun:stun.l.google.com:19302" },
            { urls: "stun:stun1.l.google.com:19302" },
            { urls: "stun:stun2.l.google.com:19302" }
          ]
        });
        pc.onicecandidate = (ev) => {
          if (ev.candidate && channelRef.current) {
            channelRef.current.send({
              type: "broadcast",
              event: "signal",
              payload: { kind: "ice", candidate: ev.candidate, from: profile.id }
            });
          }
        };
        pc.ontrack = (ev) => {
          if (remoteAudioRef.current && ev.streams?.[0]) {
            remoteAudioRef.current.srcObject = ev.streams[0];
            const playPromise = remoteAudioRef.current.play();
            if (playPromise && typeof playPromise.catch === "function") {
              playPromise.then(() => setAudioBlocked(false)).catch(() => setAudioBlocked(true));
            }
          }
        };
        pc.oniceconnectionstatechange = () => {
          const st = pc.iceConnectionState;
          if (st === "connected" || st === "completed") {
            setPeerConnected(true);
          } else if (st === "disconnected" || st === "failed" || st === "closed") {
            setPeerConnected(false);
          }
        };
        if (localStreamRef.current) {
          localStreamRef.current.getTracks().forEach((tr) => pc.addTrack(tr, localStreamRef.current));
        }
        pcRef.current = pc;
        return pc;
      };
      const initMediaAndSignal = async () => {
        try {
          if (navigator.mediaDevices?.getUserMedia) {
            const stream = await navigator.mediaDevices.getUserMedia({
              audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
            });
            if (!alive) {
              stream.getTracks().forEach((tr) => tr.stop());
              readyResolve();
              return;
            }
            localStreamRef.current = stream;
            setCallActive(true);
            attachMicMeter(stream);
          }
        } catch {
          if (alive) {
            setStatusMsg(isRtlLang(userLang) ? "تنبيه: يرجى السماح بصلاحية الميكروفون للمكالمة الصوتية، أو استخدم الإرسال المكتوب أسفله." : "Please allow microphone access for voice call or type turns below.");
          }
        } finally {
          readyResolve();
        }
        if (!alive) return;
        createPeer();
        chan.send({
          type: "broadcast",
          event: "signal",
          payload: { kind: "ready", from: profile.id }
        });
      };
      const readyPingInterval = setInterval(() => {
        if (!alive || !channelRef.current) return;
        const pc = pcRef.current;
        if (pc && (pc.iceConnectionState === "connected" || pc.iceConnectionState === "completed")) return;
        channelRef.current.send({
          type: "broadcast",
          event: "signal",
          payload: { kind: "ready", from: profile.id }
        });
      }, 2200);
      chan.on("broadcast", { event: "signal" }, async ({ payload }) => {
        if (!payload || payload.from === profile.id) return;
        await mediaReady;
        if (!alive) return;
        const pc = createPeer();
        try {
          if (payload.kind === "ready" && isHost) {
            if (pc.signalingState === "stable" && (!offeredOnce || !pc.remoteDescription)) {
              offeredOnce = true;
              const offer = await pc.createOffer();
              await pc.setLocalDescription(offer);
              chan.send({
                type: "broadcast",
                event: "signal",
                payload: { kind: "offer", sdp: offer, from: profile.id }
              });
            }
          } else if (payload.kind === "offer" && payload.sdp) {
            await pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
            await flushIceQueue(pc);
            const answer = await pc.createAnswer();
            await pc.setLocalDescription(answer);
            chan.send({
              type: "broadcast",
              event: "signal",
              payload: { kind: "answer", sdp: answer, from: profile.id }
            });
          } else if (payload.kind === "answer" && payload.sdp) {
            if (pc.signalingState !== "stable") {
              await pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
              await flushIceQueue(pc);
            }
          } else if (payload.kind === "ice" && payload.candidate) {
            if (pc.remoteDescription) {
              await pc.addIceCandidate(new RTCIceCandidate(payload.candidate));
            } else {
              iceQueueRef.current.push(payload.candidate);
            }
          }
        } catch {
        }
      }).on("broadcast", { event: "turn" }, ({ payload }) => {
        if (!payload?.text) return;
        setTranscript((prev) => {
          if (payload.id && prev.some((x) => x.id === payload.id)) return prev;
          return [...prev, payload];
        });
      }).on("broadcast", { event: "ai_report" }, ({ payload }) => {
        if (payload?.report) setAiReport(payload.report);
      }).on("broadcast", { event: "end_session" }, () => {
        stopCallAndStreams();
        setRoom((prev) => prev ? { ...prev, status: "finished" } : prev);
      }).subscribe((st) => {
        if (st === "SUBSCRIBED") {
          initMediaAndSignal();
        }
      });
      return () => {
        alive = false;
        clearInterval(readyPingInterval);
        stopCallAndStreams();
        try {
          sb.removeChannel(chan);
        } catch {
        }
        if (channelRef.current === chan) channelRef.current = null;
      };
    }, [room?.room_code, room?.status, room?.host_user_id, profile?.id, stopCallAndStreams, userLang]);
    const copyMyFriendCode = () => {
      const code = profile?.friend_code;
      if (!code || !navigator.clipboard?.writeText) return;
      navigator.clipboard.writeText(String(code)).then(() => {
        setCopiedId(true);
        setTimeout(() => setCopiedId(false), 2e3);
      }).catch(() => {
      });
    };
    const handleInviteFriend = async (e) => {
      e.preventDefault();
      const cleanCode = friendIdInput.replace(/[^0-9A-Za-z]/g, "").trim();
      if (!cleanCode) return;
      setSavedFriends(saveFriendEntry(cleanCode, ""));
      setBusy(true);
      setErrMsg("");
      setStatusMsg("");
      try {
        const { data, error } = await sb.rpc("rpc_peer_exam", {
          p_action: "create_invite",
          p_payload: {
            friendCode: cleanCode,
            lessonId: lesson.id,
            lessonLevel: lesson.level || "B1",
            lessonSub: lesson.sub || "Teil 1",
            lessonTitle: stripVariantTitle(lesson.title)
          }
        });
        if (error || !data?.ok) {
          const errCode = data?.error || error?.message || "INVITE_FAILED";
          setErrMsg(
            errCode === "FRIEND_NOT_FOUND" ? isRtlLang(userLang) ? "لم يتم العثور على مستخدم بهذا الـ ID" : "Friend ID not found" : errCode === "CANNOT_INVITE_SELF" ? isRtlLang(userLang) ? "لا يمكنك دعوة حسابك الشخصي" : "Cannot invite yourself" : errCode
          );
          return;
        }
        setSavedFriends(saveFriendEntry(cleanCode, data.session.guest_username || ""));
        setRoom(data.session);
        setTranscript([]);
        setAiReport(null);
        setStatusMsg(isRtlLang(userLang) ? `تم إرسال الدعوة إلى ${data.session.guest_username}، في انتظار القبول...` : `Invite sent to ${data.session.guest_username}, waiting...`);
      } catch (ex) {
        setErrMsg(ex?.message || "INVITE_FAILED");
      } finally {
        setBusy(false);
      }
    };
    const pushDialogueTurn = (rawText) => {
      const clean = String(rawText || "").trim();
      if (!clean) return;
      const item = {
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        speakerRole: myRole,
        speakerName: myName,
        text: clean
      };
      setTranscript((prev) => [...prev, item]);
      if (channelRef.current) {
        channelRef.current.send({ type: "broadcast", event: "turn", payload: item });
      }
    };
    const toggleMicMute = () => {
      if (!localStreamRef.current) return;
      const nextMuted = !micMuted;
      localStreamRef.current.getAudioTracks().forEach((tr) => {
        tr.enabled = !nextMuted;
      });
      setMicMuted(nextMuted);
    };
    const unlockRemoteAudio = () => {
      if (!remoteAudioRef.current) return;
      remoteAudioRef.current.muted = false;
      remoteAudioRef.current.play().then(() => setAudioBlocked(false)).catch(() => {
      });
    };
    const toggleGermanSpeechCapture = () => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        setErrMsg(isRtlLang(userLang) ? "المتصفح لا يدعم التعرف التلقائي على الصوت، اكتب جمل الحوار يدوياً أسفله." : "Speech recognition unavailable here; type your German dialogue turns below.");
        return;
      }
      if (sttActive && sttRef.current) {
        try {
          sttRef.current.onend = null;
          sttRef.current.stop();
        } catch {
        }
        sttRef.current = null;
        setSttActive(false);
        setInterimText("");
        return;
      }
      try {
        const rec = new SR();
        rec.lang = "de-DE";
        rec.continuous = true;
        rec.interimResults = true;
        rec.onresult = (ev) => {
          let interim = "";
          for (let i = ev.resultIndex; i < ev.results.length; i++) {
            const res = ev.results[i];
            if (res.isFinal) {
              pushDialogueTurn(res[0]?.transcript || "");
            } else {
              interim += res[0]?.transcript || "";
            }
          }
          setInterimText(interim);
        };
        rec.onerror = () => {
          setSttActive(false);
        };
        rec.onend = () => {
          if (sttRef.current === rec) {
            try {
              rec.start();
            } catch {
              setSttActive(false);
            }
          }
        };
        sttRef.current = rec;
        rec.start();
        setSttActive(true);
      } catch {
        setSttActive(false);
      }
    };
    const runInternalAiGrading = async () => {
      if (transcript.length === 0) {
        setErrMsg(isRtlLang(userLang) ? "سجل أو أضف الحوار بالألمانية أولاً ليصححه المصحح الذكي." : "Record or add German dialogue turns first.");
        return;
      }
      setGrading(true);
      setErrMsg("");
      try {
        const { data: sessData } = await sb.auth.getSession();
        const token = sessData?.session?.access_token;
        if (!token) {
          throw new Error(isRtlLang(userLang) ? "يرجى تسجيل الدخول لاستخدام التقييم الذكي." : "Sign-in required for AI evaluation.");
        }
        const res = await fetch(`${getApiBaseUrl()}/api/evaluate-peer-exam`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            lesson,
            userLang,
            speakerAName: room?.host_username || myName,
            speakerBName: room?.guest_username || "Partner B",
            transcript
          })
        });
        const rawText = await res.text();
        let json = null;
        try {
          json = JSON.parse(rawText);
        } catch {
        }
        if (!res.ok || !json?.ok || !json?.report) {
          const errHint = json?.error || `HTTP ${res.status}`;
          throw new Error(errHint);
        }
        setAiReport(json.report);
        if (room?.id) {
          sb.rpc("rpc_peer_exam", {
            p_action: "save_report",
            p_payload: { sessionId: room.id, aiReport: json.report, finish: false }
          }).catch(() => {
          });
        }
        if (channelRef.current) {
          channelRef.current.send({ type: "broadcast", event: "ai_report", payload: { report: json.report } });
        }
      } catch (ex) {
        setErrMsg(ex?.message || "AI evaluation unavailable");
      } finally {
        setGrading(false);
      }
    };
    const playReportAudio = async (key, text, voiceName = "Kore") => {
      if (playingAudioKey === key || audioBusyKey === key) {
        stopReportAudio();
        return;
      }
      stopReportAudio();
      const cleanText = String(text || "").trim();
      if (!cleanText) return;
      setAudioBusyKey(key);
      try {
        const { data: sessData } = await sb.auth.getSession();
        const token = sessData?.session?.access_token;
        if (token) {
          const res = await fetch(`${getApiBaseUrl()}/api/tts`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ text: cleanText, voiceName })
          });
          if (res.ok) {
            const json = await res.json();
            if (json?.ok && json.base64Audio) {
              const bin = atob(json.base64Audio);
              const bytes = new Uint8Array(bin.length);
              for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
              const blob = new Blob([bytes], { type: json.mimeType || "audio/wav" });
              const url = URL.createObjectURL(blob);
              reportBlobUrlRef.current = url;
              const audio = new Audio(url);
              reportAudioRef.current = audio;
              setAudioBusyKey(null);
              setPlayingAudioKey(key);
              audio.onended = () => stopReportAudio();
              audio.onerror = () => stopReportAudio();
              await audio.play();
              return;
            }
          }
        }
      } catch {
      }
      setAudioBusyKey(null);
      if (window.speechSynthesis) {
        setPlayingAudioKey(key);
        const u = new SpeechSynthesisUtterance(cleanText);
        u.lang = getSpeechLangTag(userLang);
        u.rate = 0.98;
        u.onend = () => setPlayingAudioKey(null);
        u.onerror = () => setPlayingAudioKey(null);
        try {
          window.speechSynthesis.speak(u);
        } catch {
          setPlayingAudioKey(null);
        }
      }
    };
    const endPeerSession = async () => {
      stopReportAudio();
      stopCallAndStreams();
      if (channelRef.current) {
        try {
          channelRef.current.send({ type: "broadcast", event: "end_session", payload: {} });
        } catch {
        }
      }
      if (room?.id) {
        try {
          await sb.rpc("rpc_peer_exam", {
            p_action: "save_report",
            p_payload: { sessionId: room.id, finish: true }
          });
        } catch {
        }
      }
      setRoom(null);
      setStatusMsg("");
    };
    const buildFallbackSpeakerSpeech = (sp) => {
      if (!sp) return "";
      if (sp.audioFeedback) return sp.audioFeedback;
      const m = Array.isArray(sp.mistakes) ? sp.mistakes.join(". ") : "";
      const corr = Array.isArray(sp.correctedSentences) ? sp.correctedSentences.join(". ") : "";
      return `${sp.name}: ${sp.score} / ${sp.max || 25}. ${m}. ${corr}`;
    };
    const buildFallbackFullSpeech = () => {
      if (!aiReport) return "";
      if (aiReport.fullAudioSummary) return aiReport.fullAudioSummary;
      return [
        `${aiReport.overallScore} / ${aiReport.maxScore || 75}.`,
        aiReport.overallSummary || "",
        buildFallbackSpeakerSpeech(aiReport.speakerA),
        buildFallbackSpeakerSpeech(aiReport.speakerB)
      ].filter(Boolean).join(" ");
    };
    return /* @__PURE__ */ React.createElement("div", { className: "card no-print", style: { padding: 16, borderColor: "var(--sel-border)", marginBottom: 14 } }, /* @__PURE__ */ React.createElement(
      "div",
      {
        onClick: () => setExpanded((v) => !v),
        style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, cursor: "pointer" }
      },
      /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 9, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { width: 34, height: 34, borderRadius: 10, background: themeSoft(isB2), display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 } }, /* @__PURE__ */ React.createElement(Icon.Users, { c: themeColor, s: 18 })), /* @__PURE__ */ React.createElement("div", { style: { minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.94rem", color: "var(--ink)" } }, t("friend_exam_title", userLang)), profile?.friend_code && /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontSize: "0.74rem", color: "var(--muted)", fontWeight: 800 } }, "ID: ", profile.friend_code))),
      /* @__PURE__ */ React.createElement(Icon.ChevronDown, { c: "var(--muted)", s: 17 })
    ), expanded && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 12, paddingTop: 12, borderTop: "1px solid var(--line)" } }, !user || user.isGuest || !profile?.friend_code ? /* @__PURE__ */ React.createElement("div", { style: { padding: 12, borderRadius: 12, background: "var(--surface)", border: "1px solid var(--line)", fontSize: "0.84rem", color: "var(--muted)", fontWeight: 700 } }, isRtlLang(userLang) ? "سجل الدخول لحسابك باش يبان رقم الـ ID الخاص بك وتقدر تدعو صديقك لامتحان المحادثة المباشر." : "Sign in to get your numeric Friend ID and invite a friend for a live speaking exam.") : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: "8px 11px", borderRadius: 10, background: "var(--surface)", border: "1px solid var(--line)", marginBottom: 10 } }, /* @__PURE__ */ React.createElement("span", { style: { fontSize: "0.8rem", fontWeight: 800, color: "var(--muted)" } }, t("your_friend_id", userLang)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement("span", { dir: "ltr", className: "mono", style: { fontWeight: 900, fontSize: "0.95rem", color: "var(--ink)" } }, profile.friend_code), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: copyMyFriendCode, className: "btnI", style: { height: 28, padding: "0 8px", fontSize: "0.74rem" } }, /* @__PURE__ */ React.createElement(Icon.Copy, { s: 13 }), /* @__PURE__ */ React.createElement("span", null, copiedId ? t("copied_btn", userLang) : t("copy_btn", userLang))))), (!room || room.status === "declined" || room.status === "finished") && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("form", { onSubmit: handleInviteFriend, style: { display: "flex", gap: 6, marginBottom: 8 } }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "text",
        dir: "ltr",
        inputMode: "numeric",
        value: friendIdInput,
        onChange: (e) => setFriendIdInput(e.target.value),
        placeholder: t("friend_id_ph", userLang),
        className: "auth-input",
        style: { marginBottom: 0, flex: 1, padding: "9px 11px", fontSize: "0.86rem" }
      }
    ), /* @__PURE__ */ React.createElement("button", { type: "submit", disabled: busy || !friendIdInput.trim(), className: "auth-btn btn-check-telc", style: { width: "auto", padding: "9px 12px", fontSize: "0.8rem" } }, /* @__PURE__ */ React.createElement(Icon.PhoneCall, { c: "var(--check-ink)", s: 15 }), /* @__PURE__ */ React.createElement("span", null, busy ? "..." : t("invite_friend_btn", userLang)))), savedFriends.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.74rem", fontWeight: 800, color: "var(--muted)", marginBottom: 5 } }, t("saved_friends_lbl", userLang)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 6 } }, savedFriends.map((sf) => {
      const isSel = friendIdInput.replace(/[^0-9A-Za-z]/g, "").trim() === sf.friendCode;
      return /* @__PURE__ */ React.createElement(
        "div",
        {
          key: sf.friendCode,
          style: {
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            padding: "4px 9px",
            borderRadius: 8,
            background: isSel ? "var(--sel-bg)" : "var(--surface)",
            border: `1px solid ${isSel ? "var(--sel-border)" : "var(--line)"}`,
            fontSize: "0.76rem",
            fontWeight: 800
          }
        },
        /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            onClick: () => setFriendIdInput(sf.friendCode),
            style: { background: "none", border: "none", color: "var(--ink)", fontWeight: 900, cursor: "pointer", padding: 0, display: "inline-flex", alignItems: "center", gap: 5 }
          },
          /* @__PURE__ */ React.createElement("span", { dir: "ltr", className: "mono" }, sf.friendCode),
          sf.username && /* @__PURE__ */ React.createElement("span", { style: { color: "var(--muted)", fontWeight: 700 } }, "(", sf.username, ")")
        ),
        /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            onClick: () => setSavedFriends(removeSavedFriendEntry(sf.friendCode)),
            style: { background: "none", border: "none", color: "var(--muted)", cursor: "pointer", padding: 0, display: "inline-flex" },
            "aria-label": "Remove saved friend"
          },
          /* @__PURE__ */ React.createElement(Icon.X, { s: 12, c: "var(--muted)" })
        )
      );
    })))), room && room.status === "pending" && /* @__PURE__ */ React.createElement("div", { style: { padding: 12, borderRadius: 12, background: "var(--sel-bg)", border: "1px solid var(--sel-border)", marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.84rem", fontWeight: 800, color: "var(--ink)" } }, isRtlLang(userLang) ? `في انتظار قبول ${room.guest_username} (#${room.guest_friend_code})...` : `Waiting for ${room.guest_username} (#${room.guest_friend_code})...`), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: endPeerSession, className: "btn-prev-bar", style: { padding: "5px 10px", fontSize: "0.76rem" } }, t("end_session_btn", userLang))), room && room.status === "active" && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 10 } }, /* @__PURE__ */ React.createElement("audio", { ref: remoteAudioRef, autoPlay: true, playsInline: true }), /* @__PURE__ */ React.createElement("div", { style: { padding: 11, borderRadius: 12, background: peerConnected ? "var(--okbg)" : "var(--surface)", border: `1.5px solid ${peerConnected ? "var(--okc)" : "var(--gold-border)"}`, display: "flex", flexDirection: "column", gap: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.84rem", fontWeight: 900, color: peerConnected ? "var(--okc)" : "var(--gold)" } }, room.host_username, " (A) & ", room.guest_username, " (B)"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.74rem", fontWeight: 800, color: peerConnected ? "var(--okc)" : "var(--muted)", marginTop: 2 } }, peerConnected ? t("call_connected", userLang) : t("call_connecting", userLang))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" } }, audioBlocked && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: unlockRemoteAudio, className: "gold-cta", style: { padding: "5px 10px", borderRadius: 8, fontSize: "0.75rem", display: "inline-flex", alignItems: "center", gap: 4 } }, /* @__PURE__ */ React.createElement(Icon.Volume, { c: "var(--gold-btn-ink)", s: 14 }), /* @__PURE__ */ React.createElement("span", null, t("call_enable_audio", userLang))), callActive && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: toggleMicMute, className: "btnI", style: { height: 32, fontSize: "0.75rem" } }, micMuted ? /* @__PURE__ */ React.createElement(Icon.MicOff, { c: "var(--badc)", s: 14 }) : /* @__PURE__ */ React.createElement(Icon.Mic, { c: "var(--okc)", s: 14 }), /* @__PURE__ */ React.createElement("span", null, micMuted ? t("mic_off", userLang) : t("mic_on", userLang))), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: toggleGermanSpeechCapture,
        className: "btnI",
        style: { height: 32, fontSize: "0.75rem", borderColor: sttActive ? "var(--okc)" : "var(--line)", color: sttActive ? "var(--okc)" : "var(--text)" }
      },
      /* @__PURE__ */ React.createElement(Icon.Mic, { c: sttActive ? "var(--okc)" : "var(--text)", s: 14 }),
      /* @__PURE__ */ React.createElement("span", null, sttActive ? "DE Live REC" : "DE Dictation")
    ), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: endPeerSession, className: "btn-prev-bar", style: { padding: "5px 9px", fontSize: "0.75rem", color: "var(--badc)" } }, t("end_session_btn", userLang)))), callActive && !micMuted && /* @__PURE__ */ React.createElement("div", { style: { height: 5, borderRadius: 4, background: "var(--line)", overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { style: { height: "100%", width: `${micLevel}%`, background: "var(--okc)", transition: "width 0.1s linear" } })))), statusMsg && /* @__PURE__ */ React.createElement("div", { style: { padding: 8, borderRadius: 9, background: "var(--surface)", color: "var(--muted)", fontSize: "0.8rem", fontWeight: 700, marginTop: 6 } }, statusMsg), errMsg && /* @__PURE__ */ React.createElement("div", { style: { padding: 8, borderRadius: 9, background: "var(--badbg)", color: "var(--badc)", fontSize: "0.8rem", fontWeight: 800, marginTop: 6 } }, errMsg), (room?.status === "active" || transcript.length > 0) && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 10 } }, /* @__PURE__ */ React.createElement("div", { style: { maxHeight: 170, overflowY: "auto", padding: 10, borderRadius: 12, background: "var(--surface)", border: "1px solid var(--line)", marginBottom: 8 } }, transcript.length === 0 ? /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.8rem", color: "var(--muted)" } }, isRtlLang(userLang) ? "ابدؤوا الحوار بالألمانية حول موضوع الدرس..." : "Start your German dialogue on this lesson topic...") : transcript.map((item) => /* @__PURE__ */ React.createElement("div", { key: item.id, className: "de", style: { fontSize: "0.84rem", padding: "5px 0", borderBottom: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("strong", { style: { color: item.speakerRole === "A" ? themeColor : "var(--gold)" } }, "[", item.speakerRole, "] ", item.speakerName, ":"), " ", /* @__PURE__ */ React.createElement("span", null, item.text))), interimText && /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.8rem", color: "var(--muted)", fontStyle: "italic", marginTop: 4 } }, "... ", interimText)), /* @__PURE__ */ React.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          if (!turnDraft.trim()) return;
          pushDialogueTurn(turnDraft);
          setTurnDraft("");
        },
        style: { display: "flex", gap: 6, marginBottom: 8 }
      },
      /* @__PURE__ */ React.createElement(
        "input",
        {
          type: "text",
          dir: "ltr",
          value: turnDraft,
          onChange: (e) => setTurnDraft(e.target.value),
          placeholder: "Deutsch Satz...",
          className: "auth-input",
          style: { marginBottom: 0, flex: 1, padding: "8px 10px", fontSize: "0.84rem" }
        }
      ),
      /* @__PURE__ */ React.createElement("button", { type: "submit", className: "auth-btn secondary", style: { width: "auto", padding: "8px 12px", fontSize: "0.78rem" } }, t("add_turn_btn", userLang))
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        disabled: grading || transcript.length === 0,
        onClick: runInternalAiGrading,
        className: "auth-btn btn-check-telc"
      },
      /* @__PURE__ */ React.createElement(Icon.Spark, { c: "var(--check-ink)", s: 16 }),
      /* @__PURE__ */ React.createElement("span", null, grading ? t("analyzing_txt", userLang) : t("ai_grade_peer_btn", userLang))
    )), aiReport && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 12, padding: 14, borderRadius: 12, background: "var(--surface)", border: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 8 } }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 900, fontSize: "0.96rem", color: aiReport.passed ? "var(--okc)" : "var(--gold)" } }, aiReport.overallScore, " / ", aiReport.maxScore || 75, " · ", aiReport.passed ? t("correct", userLang) : t("codes_needs_practice", userLang)), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => playReportAudio("full", buildFallbackFullSpeech(), "Kore"),
        className: "btn-prev-bar",
        style: {
          padding: "6px 11px",
          fontSize: "0.76rem",
          background: playingAudioKey === "full" ? "var(--badc)" : "var(--ink)",
          color: playingAudioKey === "full" ? "#FFFFFF" : "var(--card)",
          display: "inline-flex",
          alignItems: "center",
          gap: 6
        }
      },
      playingAudioKey === "full" ? /* @__PURE__ */ React.createElement(Icon.Pause, { c: "#FFFFFF", s: 14 }) : /* @__PURE__ */ React.createElement(Icon.Volume, { c: "var(--card)", s: 15 }),
      /* @__PURE__ */ React.createElement("span", null, audioBusyKey === "full" ? "..." : playingAudioKey === "full" ? t("stop_audio_btn", userLang) : t("listen_full_report", userLang))
    )), aiReport.overallSummary && /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.84rem", lineHeight: 1.6, marginBottom: 8 } }, aiReport.overallSummary), aiReport.topicAdherenceNote && /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.8rem", color: "var(--muted)", marginBottom: 10 } }, aiReport.topicAdherenceNote), [
      { key: "A", sp: aiReport.speakerA, voice: "Kore" },
      { key: "B", sp: aiReport.speakerB, voice: "Charon" }
    ].filter((x) => Boolean(x.sp)).map(({ key: spKey, sp, voice }) => /* @__PURE__ */ React.createElement("div", { key: spKey, style: { padding: 11, borderRadius: 10, background: "var(--card)", border: "1px solid var(--line)", marginTop: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6, marginBottom: 6 } }, /* @__PURE__ */ React.createElement("strong", { className: "de" }, sp.name), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => playReportAudio(spKey, buildFallbackSpeakerSpeech(sp), voice),
        className: "btn-prev-bar",
        style: {
          padding: "4px 9px",
          fontSize: "0.74rem",
          background: playingAudioKey === spKey ? "var(--badc)" : "var(--surface)",
          color: playingAudioKey === spKey ? "#FFFFFF" : "var(--ink)",
          borderColor: playingAudioKey === spKey ? "var(--badc)" : "var(--gold-border)",
          display: "inline-flex",
          alignItems: "center",
          gap: 5
        }
      },
      playingAudioKey === spKey ? /* @__PURE__ */ React.createElement(Icon.Pause, { c: "#FFFFFF", s: 12 }) : /* @__PURE__ */ React.createElement(Icon.Volume, { c: "var(--gold)", s: 13 }),
      /* @__PURE__ */ React.createElement("span", null, audioBusyKey === spKey ? "..." : playingAudioKey === spKey ? t("stop_audio_btn", userLang) : `${t("listen_speaker_report", userLang)} ${sp.name}`)
    ), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontWeight: 900, color: themeColor } }, sp.score, " / ", sp.max || 25))), sp.audioFeedback && /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.82rem", color: "var(--text)", lineHeight: 1.6, marginBottom: 6, padding: 8, borderRadius: 8, background: "var(--surface)" } }, sp.audioFeedback), Array.isArray(sp.mistakes) && sp.mistakes.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.8rem", color: "var(--badc)", marginBottom: 4 } }, sp.mistakes.map((m, j) => /* @__PURE__ */ React.createElement("div", { key: j }, "• ", m))), Array.isArray(sp.correctedSentences) && sp.correctedSentences.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.82rem", color: "var(--okc)", marginBottom: 4 } }, sp.correctedSentences.map((c, j) => /* @__PURE__ */ React.createElement("div", { key: j }, "→ ", c))), Array.isArray(sp.missingPoints) && sp.missingPoints.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.78rem", color: "var(--muted)" } }, sp.missingPoints.map((mp, j) => /* @__PURE__ */ React.createElement("div", { key: j }, "- ", mp)))))))));
  }
  function SprechenDetail({ lesson, onBack, userLang, lessonList, onOpenLesson, dark, onToggleDark, user, profile, initialPeerRoom, initialScrollY = 0 }) {
    const [showTrans, setShowTrans] = useState(false);
    const [showMuster, setShowMuster] = useState(false);
    const [checkedItems, setCheckedItems] = useState({});
    const [prepNotes, setPrepNotes] = useState("");
    const [prepExpanded, setPrepExpanded] = useState(false);
    const [prepResult, setPrepResult] = useState(null);
    const [prepAnalyzing, setPrepAnalyzing] = useState(false);
    const [prepCopied, setPrepCopied] = useState(false);
    const prepRef = useRef(null);
    const initScrollRef = useRef(true);
    useEffect(() => {
      setShowMuster(false);
      setCheckedItems({});
      setPrepNotes("");
      setPrepResult(null);
      setPrepAnalyzing(false);
      if (initScrollRef.current) {
        initScrollRef.current = false;
        const y = Number(initialScrollY || 0);
        if (y > 0) {
          requestAnimationFrame(() => {
            setTimeout(() => {
              try {
                window.scrollTo({ top: y, behavior: "auto" });
              } catch {
              }
            }, 40);
          });
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, [lesson.id]);
    const runPrepEvaluation = () => {
      if (!prepNotes.trim()) return;
      setPrepAnalyzing(true);
      setPrepResult(null);
      setTimeout(() => {
        const res = evaluateSpeakingPrep(prepNotes, lesson);
        setPrepResult(res);
        setPrepAnalyzing(false);
        if (lesson?.id && res) {
          saveLessonProgress(lesson.id, {
            score: res.total45,
            max: 45,
            passed: res.total45 >= 27,
            title: stripVariantTitle(lesson.title),
            level: lesson.level || "B1",
            section: lesson.sub || "Sprechen"
          });
        }
      }, 120);
    };
    const copyPrepNotes = () => {
      if (!prepNotes) return;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(prepNotes).then(() => {
          setPrepCopied(true);
          setTimeout(() => setPrepCopied(false), 2200);
        }).catch(() => {
        });
      }
    };
    const isB2 = lesson.level === "B2";
    const themeColor = isB2 ? "var(--b2)" : "var(--primary)";
    const btnInk = themeInk(isB2);
    const softBg = themeSoft(isB2);
    const listArr = Array.isArray(lessonList) ? lessonList : [];
    const modActive = isModifiedVersion(lesson, listArr);
    const diffInfo = useMemo(() => getModifiedItemDiffSet(lesson, listArr), [lesson, listArr]);
    const showPartMod = modActive && (diffInfo.textChanged || !diffInfo.hasPairedBase);
    const curIdx = listArr.findIndex((x) => x.id === lesson.id);
    const prevLesson = curIdx > 0 ? listArr[curIdx - 1] : null;
    const nextLesson = curIdx >= 0 && curIdx < listArr.length - 1 ? listArr[curIdx + 1] : null;
    const hasMuster = Boolean(
      lesson.musterloesung && (lesson.musterloesung.de || typeof lesson.musterloesung === "string") || lesson.text
    );
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("header", { className: "header" }, /* @__PURE__ */ React.createElement("div", { className: "brand" }, /* @__PURE__ */ React.createElement("button", { onClick: onBack, className: "btnI" }, /* @__PURE__ */ React.createElement(Icon.Left, null)), /* @__PURE__ */ React.createElement("div", { className: "brand-text" }, /* @__PURE__ */ React.createElement("div", { className: "header-title de", style: { display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: lesson.title, lang: userLang }), modActive && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, compact: true })), /* @__PURE__ */ React.createElement("div", { className: "header-subtitle de" }, lesson.level, " · ", lesson.sub, " ", lesson.duration ? `· ${lesson.duration}` : ""))), /* @__PURE__ */ React.createElement("div", { className: "header-actions" }, /* @__PURE__ */ React.createElement("button", { onClick: () => setShowTrans(!showTrans), className: `btnI ${showTrans ? "active" : ""}` }, /* @__PURE__ */ React.createElement(Icon.Translate, { c: showTrans ? "var(--gold)" : "var(--text)" })), onToggleDark && /* @__PURE__ */ React.createElement("button", { onClick: onToggleDark, className: "btnI" }, dark ? /* @__PURE__ */ React.createElement(Icon.Sun, { s: 16 }) : /* @__PURE__ */ React.createElement(Icon.Moon, { s: 16 })))), /* @__PURE__ */ React.createElement("div", { className: "container-main" }, /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18, display: "flex", alignItems: "center", gap: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { width: 52, height: 52, borderRadius: 16, background: softBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 } }, /* @__PURE__ */ React.createElement(Icon.Mic, { c: themeColor, s: 24 })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.78rem", fontWeight: 900, color: themeColor, display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement("span", null, lesson.level, " · ", lesson.sub), modActive && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, compact: true })), /* @__PURE__ */ React.createElement("h2", { className: "de", style: { margin: "2px 0 4px", fontSize: "1.25rem", fontWeight: 900 } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: lesson.title, lang: userLang })), (lesson.subtitleAr || lesson.titleAr) && /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.88rem", color: "var(--muted)" } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: lesson.subtitleAr || lesson.titleAr, lang: userLang })))), /* @__PURE__ */ React.createElement("div", { className: prepExpanded ? "" : "split-grid" }, !prepExpanded && /* @__PURE__ */ React.createElement("div", null, lesson.aufgabe && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "0.84rem", color: themeColor, marginBottom: 8, display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement("span", null, "AUFGABE"), showPartMod && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, labelKey: "item_modified_lbl", compact: true })), /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.75, whiteSpace: "pre-wrap" } }, lesson.aufgabe), (showTrans || isRtlLang(userLang)) && lesson.aufgabeAr && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(AutoTrans, { text: lesson.aufgabeAr, lang: userLang }))), (lesson.roleA || lesson.roleB) && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, marginBottom: 10, color: themeColor, display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement("span", null, "DIALOG (A & B)"), showPartMod && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, labelKey: "item_modified_lbl", compact: true })), [lesson.roleA, lesson.roleB].filter(Boolean).map((role, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { padding: 12, borderRadius: 12, background: "var(--surface)", marginBottom: 10, border: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, marginBottom: 4 } }, role.label || (idx === 0 ? "Person A" : "Person B")), /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.7 } }, role.focus || role.text), showTrans && role.focusAr && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(AutoTrans, { text: role.focusAr, lang: userLang }))))), (lesson.personA || lesson.personB) && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, [lesson.personA, lesson.personB].filter(Boolean).map((p, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, marginBottom: 4, color: themeColor } }, idx === 0 ? "Person A" : "Person B"), /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.75 } }, p.de || p), showTrans && p.ar && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(AutoTrans, { text: p.ar, lang: userLang }))))), lesson.textDe && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "0.84rem", marginBottom: 8, color: themeColor, display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement("span", null, "BASISTEXT"), showPartMod && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, labelKey: "item_modified_lbl", compact: true })), /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.8, whiteSpace: "pre-wrap" } }, lesson.textDe), showTrans && lesson.textAr && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { whiteSpace: "pre-wrap" } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: lesson.textAr, lang: userLang }))), Array.isArray(lesson.checkliste) && lesson.checkliste.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "0.84rem", marginBottom: 10, color: themeColor, display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement("span", null, "CHECKLISTE"), showPartMod && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, labelKey: "item_modified_lbl", compact: true })), lesson.checkliste.map((c, idx) => {
      const checked = Boolean(checkedItems[idx]);
      return /* @__PURE__ */ React.createElement(
        "div",
        {
          key: idx,
          onClick: () => setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] })),
          style: { display: "flex", alignItems: "flex-start", gap: 10, padding: "8px 0", borderBottom: "1px solid var(--line)", cursor: "pointer" }
        },
        /* @__PURE__ */ React.createElement("div", { style: { width: 22, height: 22, borderRadius: 6, border: `1.5px solid ${checked ? themeColor : "var(--line)"}`, background: checked ? themeColor : "var(--surface)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 } }, checked && /* @__PURE__ */ React.createElement(Icon.Check, { c: btnInk, s: 14 })),
        /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 700, textDecoration: checked ? "line-through" : "none", opacity: checked ? 0.65 : 1 } }, c.de || c), (showTrans || c.ar) && c.ar && /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.84rem", color: "var(--muted)", marginTop: 2 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: c.ar, lang: userLang })))
      );
    })), Array.isArray(lesson.sections) && lesson.sections.map((sec, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, marginBottom: 6 } }, sec.headingDe || sec.title), showTrans && sec.headingAr && /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.84rem", fontWeight: 800, color: themeColor, marginBottom: 6 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: sec.headingAr, lang: userLang })), /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.75, whiteSpace: "pre-wrap" } }, sec.de || sec.text), showTrans && (sec.ar || sec.textAr) && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(AutoTrans, { text: sec.ar || sec.textAr, lang: userLang })))), Array.isArray(lesson.leitfaden) && lesson.leitfaden.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, marginBottom: 8, color: themeColor } }, "LEITFADEN"), lesson.leitfaden.map((item, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { padding: "8px 0", borderBottom: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 800 } }, item.step || item.title), showTrans && item.stepAr && /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.82rem", fontWeight: 700, color: themeColor, marginBottom: 4 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: item.stepAr, lang: userLang })), /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.7 } }, item.de || item.text), showTrans && item.ar && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(AutoTrans, { text: item.ar, lang: userLang }))))), Array.isArray(lesson.punkte) && lesson.punkte.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, marginBottom: 8, color: themeColor } }, "PUNKTE"), lesson.punkte.map((p, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { padding: "6px 0" } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 700 } }, idx + 1, ". ", typeof p === "string" ? p : p.de), showTrans && typeof p === "object" && p.ar && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(AutoTrans, { text: p.ar, lang: userLang }))))), Array.isArray(lesson.redemittel) && lesson.redemittel.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, marginBottom: 8, color: themeColor } }, "REDEMITTEL"), lesson.redemittel.map((r, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { padding: "6px 0", borderBottom: "1px solid var(--line)" } }, typeof r === "object" && r.role && /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "0.82rem", color: themeColor, marginBottom: 2 } }, r.role, showTrans && r.roleAr ? /* @__PURE__ */ React.createElement(React.Fragment, null, " · ", /* @__PURE__ */ React.createElement(AutoTrans, { text: r.roleAr, lang: userLang })) : null), /* @__PURE__ */ React.createElement("div", { className: "de" }, typeof r === "string" ? r : r.de), showTrans && typeof r === "object" && r.ar && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(AutoTrans, { text: r.ar, lang: userLang }))))), hasMuster && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 16 } }, /* @__PURE__ */ React.createElement("button", { onClick: () => setShowMuster(!showMuster), className: "auth-btn secondary", style: { width: "100%" } }, /* @__PURE__ */ React.createElement(Icon.Eye, { s: 17 }), /* @__PURE__ */ React.createElement("span", null, showMuster ? t("hide_solution", userLang) : t("show_solution", userLang))), showMuster && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--line)" } }, lesson.musterloesung && (lesson.musterloesung.de || typeof lesson.musterloesung === "string") && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.85, whiteSpace: "pre-wrap" } }, lesson.musterloesung.de || lesson.musterloesung), showTrans && lesson.musterloesung.ar && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { whiteSpace: "pre-wrap" } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: lesson.musterloesung.ar, lang: userLang }))), lesson.text && /* @__PURE__ */ React.createElement("div", { style: { marginTop: lesson.musterloesung ? 12 : 0 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.85, whiteSpace: "pre-wrap" } }, lesson.text), showTrans && lesson.transText && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { whiteSpace: "pre-wrap" } }, /* @__PURE__ */ React.createElement(SmartTrans, { obj: lesson.transText, lang: userLang })))))), /* @__PURE__ */ React.createElement("div", { className: "split-sticky" }, /* @__PURE__ */ React.createElement(
      PeerSprechenPanel,
      {
        lesson,
        user,
        profile,
        initialPeerRoom,
        userLang,
        isB2,
        themeColor,
        btnInk
      }
    ), /* @__PURE__ */ React.createElement("div", { className: "card no-print", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 } }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 900 } }, t("prep_notes", userLang)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement("span", { dir: "ltr", className: "mono", style: { fontSize: "0.82rem", fontWeight: 900, color: (prepNotes.trim() ? prepNotes.trim().split(/\s+/).length : 0) >= (isB2 ? 65 : 45) ? "var(--okc)" : "var(--muted)" } }, prepNotes.trim() ? prepNotes.trim().split(/\s+/).length : 0, " / ", isB2 ? "75-150" : "55-110", " ", t("words_word", userLang)), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setPrepExpanded(!prepExpanded), className: "btnI", style: { minWidth: 32, height: 32 } }, /* @__PURE__ */ React.createElement(Icon.Expand, { s: 15 })))), /* @__PURE__ */ React.createElement(UmlautToolbar, { textareaRef: prepRef, value: prepNotes, onChange: setPrepNotes }), /* @__PURE__ */ React.createElement(
      "textarea",
      {
        ref: prepRef,
        dir: "ltr",
        value: prepNotes,
        onChange: (e) => setPrepNotes(e.target.value),
        placeholder: t("prep_placeholder", userLang),
        style: { width: "100%", minHeight: prepExpanded ? 320 : 210, padding: 12, borderRadius: 12, border: "1px solid var(--line)", background: "var(--surface)", color: "var(--text)", lineHeight: 1.7 }
      }
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        disabled: prepAnalyzing || !prepNotes.trim(),
        onClick: runPrepEvaluation,
        className: "auth-btn btn-check-telc",
        style: { marginTop: 12 }
      },
      /* @__PURE__ */ React.createElement(Icon.Spark, { c: "var(--check-ink)", s: 17 }),
      /* @__PURE__ */ React.createElement("span", null, prepAnalyzing ? t("analyzing_txt", userLang) : t("analyze_btn", userLang))
    )), prepAnalyzing && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 22, textAlign: "center", color: "var(--muted)", fontWeight: 800 } }, t("analyzing_txt", userLang)), prepResult && !prepAnalyzing && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14, marginBottom: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 14 } }, /* @__PURE__ */ React.createElement(ScoreRing, { score: prepResult.total45, max: 45, color: prepResult.total45 >= 27 ? "var(--okc)" : "var(--gold)" }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "1.08rem" } }, t("score_report", userLang)), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "var(--muted)", fontSize: "0.84rem", marginTop: 4 } }, prepResult.pct, "% · ", prepResult.wordCount, " ", t("words_word", userLang)))), /* @__PURE__ */ React.createElement("div", { className: "no-print", style: { display: "flex", gap: 6 } }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: copyPrepNotes, className: "btnI" }, /* @__PURE__ */ React.createElement(Icon.Copy, { s: 15 }), /* @__PURE__ */ React.createElement("span", null, prepCopied ? t("copied_btn", userLang) : t("copy_btn", userLang))), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => window.print(), className: "btnI" }, /* @__PURE__ */ React.createElement(Icon.Print, { s: 15 }), /* @__PURE__ */ React.createElement("span", null, t("print_pdf", userLang))))), /* @__PURE__ */ React.createElement(
      VoiceExplanationPlayer,
      {
        lessonTitle: stripVariantTitle(lesson.title),
        level: lesson.level || "B1",
        sectionType: lesson.sub || "Sprechen",
        userLang,
        score: prepResult.total45,
        max: 45,
        report: prepResult
      }
    ), Array.isArray(prepResult.criteria) && /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8, marginBottom: 14 } }, prepResult.criteria.map((c) => /* @__PURE__ */ React.createElement("div", { key: c.key, style: { padding: 10, borderRadius: 12, background: "var(--surface)", border: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.78rem", fontWeight: 800, color: "var(--muted)" } }, c.label), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontSize: "1.05rem", fontWeight: 900, marginTop: 2, color: c.score >= 3 ? "var(--okc)" : "var(--gold)" } }, c.score, " / ", c.max)))), Array.isArray(prepResult.sentenceFeedback) && prepResult.sentenceFeedback.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.88rem", marginBottom: 8, color: "var(--gold)" } }, t("sentence_fixes_title", userLang), " (", prepResult.sentenceFeedback.length, ")"), prepResult.sentenceFeedback.map((sf, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { padding: 12, borderRadius: 12, background: "var(--surface)", border: "1px solid var(--line)", marginBottom: 8 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.76rem", fontWeight: 900, color: "var(--gold)", marginBottom: 4 } }, sf.type), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.84rem", color: "var(--badc)", marginBottom: 4 } }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 800, marginInlineEnd: 6 } }, t("written_lbl", userLang), ":"), /* @__PURE__ */ React.createElement("span", { style: { textDecoration: "line-through", opacity: 0.9 } }, sf.original)), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.86rem", color: "var(--okc)", fontWeight: 800, marginBottom: 6 } }, /* @__PURE__ */ React.createElement("span", { style: { marginInlineEnd: 6 } }, t("better_lbl", userLang), ":"), /* @__PURE__ */ React.createElement("span", null, sf.better)), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.82rem", color: "var(--muted)", lineHeight: 1.55 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: sf.issue, lang: userLang }))))), Array.isArray(prepResult.mistakes) && prepResult.mistakes.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.88rem", marginBottom: 8, color: "var(--badc)" } }, t("mistakes_title", userLang), " (", prepResult.mistakes.length, ")"), prepResult.mistakes.map((m, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { padding: 10, borderRadius: 12, background: "var(--badbg)", border: "1px solid var(--line)", marginBottom: 8 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "0.82rem", color: "var(--badc)" } }, m.type), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.88rem", marginTop: 2 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: m.issue, lang: userLang })), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.84rem", color: "var(--muted)", marginTop: 4 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: m.suggestion, lang: userLang }))))), Array.isArray(prepResult.recommendedPhrases) && prepResult.recommendedPhrases.length > 0 && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.88rem", marginBottom: 8, color: themeColor } }, t("recommended_phrases_lbl", userLang)), /* @__PURE__ */ React.createElement("div", { style: { padding: 12, borderRadius: 12, background: "var(--surface)", border: "1px solid var(--line)" } }, prepResult.recommendedPhrases.map((p, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "de", style: { fontSize: "0.86rem", lineHeight: 1.65, padding: "4px 0", borderBottom: i < prepResult.recommendedPhrases.length - 1 ? "1px solid var(--line)" : "none" } }, "• ", p)))))))), /* @__PURE__ */ React.createElement("div", { className: "bottom-bar" }, /* @__PURE__ */ React.createElement("div", { className: "bottom-bar-inner" }, prevLesson && onOpenLesson && /* @__PURE__ */ React.createElement("button", { onClick: () => onOpenLesson(prevLesson), className: "btn-prev-bar" }, /* @__PURE__ */ React.createElement(Icon.Left, { s: 16 }), /* @__PURE__ */ React.createElement("span", null, t("prev_lesson", userLang))), /* @__PURE__ */ React.createElement("button", { onClick: onBack, className: "btn-correct-bar" }, t("back_btn", userLang), " ", curIdx >= 0 ? `(${curIdx + 1}/${listArr.length})` : ""), nextLesson && onOpenLesson && /* @__PURE__ */ React.createElement("button", { onClick: () => onOpenLesson(nextLesson), className: "btn-prev-bar" }, /* @__PURE__ */ React.createElement("span", null, t("next_lesson", userLang)), /* @__PURE__ */ React.createElement(Icon.Right, { s: 16 })))));
  }
  function SprechenView({ level, onChangeLevel, userLang, hasAccess, catalogMap, onOpenSprechen, onUpgrade, bundleLoading, tabProp, onChangeTab }) {
    const isB2 = level === "B2";
    const visibleSprechenTabs = isB2 ? ["Teil 1", "Teil 2", "Teil 3"] : ["Teil 2", "Teil 3"];
    const [localTab, setLocalTab] = useState(isB2 ? "Teil 1" : "Teil 2");
    const tab = tabProp ?? localTab;
    const setTab = onChangeTab ?? setLocalTab;
    useEffect(() => {
      if (!isB2 && tab === "Teil 1") {
        setTab("Teil 2");
      }
    }, [isB2, tab, setTab]);
    const effTab = !isB2 && tab === "Teil 1" ? "Teil 2" : tab;
    const [search, setSearch] = useState("");
    const [sortMode, setSortMode] = useState("default");
    const [versionModal, setVersionModal] = useState(null);
    const progress = useProgressState();
    const key = effTab === "Teil 1" ? "teil1" : effTab === "Teil 2" ? "teil2" : "teil3";
    const regId = `${isB2 ? "b2" : "b1"}_sprechen_${effTab === "Teil 1" ? "t1" : effTab === "Teil 2" ? "t2" : "t3"}`;
    const allList = window.SAHLA_DATA?.[isB2 ? "b2" : "b1"]?.sprechen?.[key] || [];
    const rawList = hasAccess ? allList : allList.slice(0, FREE_PREVIEW_LIMIT);
    const sectionSortKey = `sprechen_${level}_${key}`;
    const allGrouped = useMemo(() => groupLessonsList(rawList), [rawList]);
    const allCatalog = catalogMap[regId] || [];
    const { enrichedUnlocked, lockedGroups } = useMemo(
      () => attachLockedCatalogMods(allGrouped, allCatalog, hasAccess, level),
      [allGrouped, allCatalog, hasAccess, level]
    );
    const totalTeilTopics = useMemo(() => countTotalTopicGroups(enrichedUnlocked, allCatalog, hasAccess), [enrichedUnlocked, allCatalog, hasAccess]);
    const completedCount = useMemo(
      () => enrichedUnlocked.filter((g) => Boolean(getGroupProgress(g, progress.scores))).length,
      [enrichedUnlocked, progress.scores]
    );
    const list = useMemo(() => {
      const q = search.toLowerCase();
      const filtered = enrichedUnlocked.filter(
        (g) => !q || g.displayTitle.toLowerCase().includes(q) || g.versions.some((v) => String(v.title || "").toLowerCase().includes(q))
      );
      return sortGroupedLessons(filtered, sortMode, progress.scores, sectionSortKey);
    }, [enrichedUnlocked, search, sortMode, progress.scores, sectionSortKey]);
    const filteredLockedGroups = useMemo(() => {
      if (hasAccess) return [];
      const q = search.toLowerCase();
      return lockedGroups.filter(
        (g) => !q || g.displayTitle.toLowerCase().includes(q) || g.versions.some((v) => String(v.title || "").toLowerCase().includes(q))
      );
    }, [lockedGroups, hasAccess, search]);
    const firstLockedCat = filteredLockedGroups[0]?.versions?.[0];
    const hideFirstLockedAfterTeaser = Boolean(firstLockedCat?.is_teaser && filteredLockedGroups[0]?.versions?.length === 1);
    const moveCustomGroup = (baseKey, dir) => {
      const curKeys = list.map((g) => g.baseKey);
      const idx = curKeys.indexOf(baseKey);
      const target = idx + dir;
      if (idx < 0 || target < 0 || target >= curKeys.length) return;
      const next = [...curKeys];
      [next[idx], next[target]] = [next[target], next[idx]];
      saveCustomOrderIds(sectionSortKey, next);
    };
    return /* @__PURE__ */ React.createElement("div", { className: "container-main" }, /* @__PURE__ */ React.createElement("div", { className: "section-top-row" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement("h1", { className: "de", style: { fontSize: "1.7rem", fontWeight: 900, margin: 0 } }, "Sprechen"), /* @__PURE__ */ React.createElement(ProgressCounterPill, { completed: completedCount, total: totalTeilTopics })), /* @__PURE__ */ React.createElement(LevelSwitcher, { level, onChange: onChangeLevel })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, marginBottom: 14, background: "var(--card)", padding: 6, borderRadius: 14, border: "1px solid var(--line)" } }, visibleSprechenTabs.map((tb) => {
      const active = effTab === tb;
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: tb,
          onClick: () => setTab(tb),
          style: { flex: 1, padding: 10, borderRadius: 10, border: "none", fontWeight: 900, cursor: "pointer", background: active ? "var(--ink)" : "transparent", color: active ? "var(--card)" : "var(--muted)" }
        },
        tb
      );
    })), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "text",
        className: "auth-input",
        placeholder: t("search_ph", userLang),
        value: search,
        onChange: (e) => setSearch(e.target.value)
      }
    ), /* @__PURE__ */ React.createElement(SortDropdown, { sortMode, onChange: setSortMode, userLang }), bundleLoading && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 14, textAlign: "center", color: "var(--muted)" } }, t("loading_lessons", userLang)), list.map((grp, idx) => {
      const first = grp.versions[0];
      const grpScore = getGroupProgress(grp, progress.scores);
      const totalVerCount = grp.versions.length + (grp.lockedVersions?.length || 0);
      const allGrpVers = [...grp.versions, ...grp.lockedVersions || []];
      const grpHasMod = allGrpVers.some((v, vIdx) => isModifiedVersion(v, allGrpVers.slice(0, vIdx + 1)));
      return /* @__PURE__ */ React.createElement(
        "div",
        {
          key: grp.baseKey || idx,
          className: "card",
          onClick: () => {
            if (totalVerCount > 1) setVersionModal(grp);
            else onOpenSprechen(first, rawList);
          },
          style: { padding: "16px 18px", cursor: "pointer" }
        },
        /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "1.06rem", color: "var(--ink)", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: grp.displayTitle, lang: userLang })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0 } }, grpHasMod && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, compact: true }), totalVerCount > 1 && /* @__PURE__ */ React.createElement("span", { className: "badge-mods" }, /* @__PURE__ */ React.createElement(Icon.Layers, { c: "var(--okc)", s: 12 }), /* @__PURE__ */ React.createElement("span", null, totalVerCount, " ", t("mods_short", userLang))), sortMode === "custom" && /* @__PURE__ */ React.createElement("div", { style: { display: "inline-flex", gap: 4 }, onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => moveCustomGroup(grp.baseKey, -1), className: "btnI", style: { width: 28, height: 28 } }, /* @__PURE__ */ React.createElement(Icon.ArrowUp, { s: 13 })), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => moveCustomGroup(grp.baseKey, 1), className: "btnI", style: { width: 28, height: 28 } }, /* @__PURE__ */ React.createElement(Icon.ArrowDown, { s: 13 }))))),
        first?.titleAr && /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.82rem", color: "var(--muted)", marginTop: 4 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: first.titleAr, lang: userLang })),
        /* @__PURE__ */ React.createElement("div", { style: { borderTop: "1px solid var(--line)", marginTop: 10, paddingTop: 9, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement("span", { className: "mono", style: { padding: "2px 8px", borderRadius: 7, background: "var(--surface)", border: "1px solid var(--line)", fontSize: "0.74rem", fontWeight: 900 } }, level), /* @__PURE__ */ React.createElement("span", { className: "de", style: { fontSize: "0.78rem", fontWeight: 700, color: "var(--muted)" } }, "Nur ", tab)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement(ScoreBadge, { rec: grpScore }), /* @__PURE__ */ React.createElement(Icon.Right, { c: "var(--muted)", s: 16 })))
      );
    }), !hasAccess && filteredLockedGroups.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, firstLockedCat?.is_teaser && /* @__PURE__ */ React.createElement(TeaserLockCard, { catalogItem: firstLockedCat, userLang, onUpgrade }), filteredLockedGroups.slice(hideFirstLockedAfterTeaser ? 1 : 0).map((grp, idx) => {
      const firstVer = grp.versions[0] || {};
      const verCount = grp.versions.length;
      const lockedHasMod = grp.versions.some((v, vIdx) => isModifiedVersion(v, grp.versions.slice(0, vIdx + 1)));
      return /* @__PURE__ */ React.createElement(
        "div",
        {
          key: grp.baseKey || firstVer.id || idx,
          className: "card",
          onClick: () => {
            if (verCount > 1) setVersionModal(grp);
            else onUpgrade();
          },
          style: { padding: 16, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }
        },
        /* @__PURE__ */ React.createElement("div", { style: { minWidth: 0, flex: 1 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 800, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: grp.displayTitle, lang: userLang })), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.78rem", color: "var(--muted)" } }, firstVer.lesson_order ? `#${firstVer.lesson_order} · ` : "", t("pro_badge", userLang))),
        /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, flexShrink: 0 } }, lockedHasMod && /* @__PURE__ */ React.createElement(ModifiedBadge, { userLang, compact: true }), verCount > 1 && /* @__PURE__ */ React.createElement("span", { className: "badge-mods" }, /* @__PURE__ */ React.createElement(Icon.Layers, { c: "var(--okc)", s: 12 }), /* @__PURE__ */ React.createElement("span", null, verCount, " ", t("mods_short", userLang))), /* @__PURE__ */ React.createElement(Icon.Lock, { c: "var(--gold)" }))
      );
    })), /* @__PURE__ */ React.createElement(
      VersionsModal,
      {
        group: versionModal,
        userLang,
        progressMap: progress.scores,
        onSelect: (v) => {
          onOpenSprechen(v, rawList);
          setVersionModal(null);
        },
        onUpgrade,
        onClose: () => setVersionModal(null)
      }
    ));
  }
  var TELC_PART_SPECS = [
    { key: "teil1", titleDe: "Teil 1", subTitle: "العناوين (Globalverstehen)", timerSec: 1200, minLabel: "20 Min", maxPts: 25, accent: "var(--primary)", accentInk: "var(--primary-ink)", soft: "var(--primary-soft)", badgeInk: "var(--ink)" },
    { key: "teil2", titleDe: "Teil 2", subTitle: "فهم التفاصيل (Detailverstehen)", timerSec: 1500, minLabel: "25 Min", maxPts: 25, accent: "var(--gold-btn-bg)", accentInk: "var(--gold-btn-ink)", soft: "var(--gold-soft)", badgeInk: "var(--gold)" },
    { key: "teil3", titleDe: "Teil 3", subTitle: "الإعلانات (Selektives Verstehen)", timerSec: 1500, minLabel: "25 Min", maxPts: 25, accent: "var(--red)", accentInk: "#FFFFFF", soft: "var(--red-soft)", badgeInk: "var(--red)" },
    { key: "sprach1", titleDe: "Sprachbaustein 1", subTitle: "القواعد (Lückentext)", timerSec: 600, minLabel: "10 Min", maxPts: 15, accent: "var(--primary)", accentInk: "var(--primary-ink)", soft: "var(--primary-soft)", badgeInk: "var(--ink)" },
    { key: "sprach2", titleDe: "Sprachbaustein 2", subTitle: "المفردات (Wortbank)", timerSec: 600, minLabel: "10 Min", maxPts: 15, accent: "var(--gold-btn-bg)", accentInk: "var(--gold-btn-ink)", soft: "var(--gold-soft)", badgeInk: "var(--gold)" }
  ];
  function PruefungView({ level, onChangeLevel, userLang, hasAccess, onOpenExam, onUpgrade, ensureBundleLoaded }) {
    const isB2 = level === "B2";
    const themeColor = isB2 ? "var(--b2)" : "var(--primary)";
    const [busyMode, setBusyMode] = useState(null);
    const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const startRandomMode = async (modeKey) => {
      setBusyMode(modeKey);
      try {
        if (hasAccess && ensureBundleLoaded) {
          await ensureBundleLoaded(`${isB2 ? "b2" : "b1"}_lesen.json`);
        }
        const rawPool = window.SAHLA_DATA?.[isB2 ? "b2" : "b1"]?.lesen || {};
        const getCapList = (k) => {
          const arr = rawPool[k] || [];
          return hasAccess ? arr : arr.slice(0, FREE_PREVIEW_LIMIT);
        };
        const retryFn = () => startRandomMode(modeKey);
        if (modeKey === "full") {
          const sections = ["teil1", "teil2", "teil3", "sprach1", "sprach2"].map((k) => {
            const items = getCapList(k);
            return items.length ? pickRandom(items) : null;
          }).filter(Boolean);
          if (sections.length === 0) {
            onUpgrade();
            return;
          }
          onOpenExam({
            id: `full-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            title: `Zufällige Prüfung ${level}`,
            sub: `${level} · 105 Pkt`,
            level,
            _isFull: true,
            _isRandom: true,
            sections
          }, 5400, null, retryFn);
        } else {
          const spec = TELC_PART_SPECS.find((s) => s.key === modeKey) || TELC_PART_SPECS[0];
          const list = getCapList(modeKey);
          const chosen = list.length ? pickRandom(list) : null;
          if (!chosen) {
            onUpgrade();
            return;
          }
          onOpenExam({
            ...chosen,
            id: `${chosen.id}-rnd-${Date.now().toString(36)}`,
            _isRandom: true
          }, spec.timerSec, null, retryFn);
        }
      } finally {
        setBusyMode(null);
      }
    };
    return /* @__PURE__ */ React.createElement("div", { className: "container-main" }, /* @__PURE__ */ React.createElement("div", { className: "section-top-row" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h1", { className: "de", style: { fontSize: "1.65rem", fontWeight: 900, margin: 0 } }, "Zufällige Prüfungen · ", level), /* @__PURE__ */ React.createElement("div", { style: { color: "var(--muted)", fontSize: "0.84rem", marginTop: 4 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: "محاكاة رسمية للامتحان بتوقيت Telc المعتمد ومعامل التنقيط الحقيقي لكل قسم", lang: userLang }))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("span", { style: { background: "var(--gold-soft)", color: "var(--gold)", border: "1px solid var(--gold-border)", padding: "5px 10px", borderRadius: 10, fontSize: "0.75rem", fontWeight: 900 } }, hasAccess ? "PRO BANK" : t("guest_badge", userLang) + " (4)"), /* @__PURE__ */ React.createElement(LevelSwitcher, { level, onChange: onChangeLevel }))), /* @__PURE__ */ React.createElement("div", { className: "split-grid" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12, marginBottom: 14 } }, TELC_PART_SPECS.map((sp) => /* @__PURE__ */ React.createElement(
      "div",
      {
        key: sp.key,
        className: "card",
        onClick: () => startRandomMode(sp.key),
        style: {
          marginBottom: 0,
          padding: 16,
          cursor: "pointer",
          borderColor: "var(--line)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 12
        }
      },
      /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 } }, /* @__PURE__ */ React.createElement("span", { className: "de", style: { padding: "4px 10px", borderRadius: 8, background: sp.soft, color: sp.badgeInk, fontWeight: 900, fontSize: "0.78rem" } }, sp.titleDe), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontSize: "0.76rem", fontWeight: 800, color: "var(--muted)" } }, sp.minLabel, " · ", sp.maxPts, " Pkt")), /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 800, fontSize: "0.9rem", lineHeight: 1.45 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: sp.subTitle, lang: userLang }))),
      /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "auth-btn",
          style: { padding: "10px 12px", fontSize: "0.84rem", background: sp.accent, color: sp.accentInk }
        },
        busyMode === sp.key ? "..." : /* @__PURE__ */ React.createElement(AutoTrans, { text: "ابدأ التمرين", lang: userLang })
      )
    ))), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "card",
        onClick: () => startRandomMode("full"),
        style: {
          padding: 20,
          cursor: "pointer",
          background: "linear-gradient(135deg, #09090B 0%, #18181B 62%, #7F1D1D 100%)",
          color: "#FAFAFA",
          border: "1px solid var(--gold-border)"
        }
      },
      /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontSize: "0.78rem", fontWeight: 900, color: "#FEF08A", marginBottom: 4 } }, "90 MINUTEN · 105 PUNKTE · TELC ", level), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "1.2rem", fontWeight: 900 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: "امتحان كامل عشوائي (جميع الأقسام الـ 5)", lang: userLang })), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.86rem", color: "#D4D4D8", marginTop: 4 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: "تجميع تلقائي لأقسام القراءة والقواعد مع التنقل بينها وحساب النقطة النهائية من 105", lang: userLang }))), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "auth-btn gold-cta",
          style: { width: "auto", padding: "11px 20px", borderRadius: 12 }
        },
        busyMode === "full" ? "..." : /* @__PURE__ */ React.createElement(AutoTrans, { text: "ابدأ الامتحان الكامل", lang: userLang })
      ))
    )), /* @__PURE__ */ React.createElement("div", { className: "split-sticky" }, /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "1rem", marginBottom: 12, color: themeColor } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: "نظام التنقيط والتوقيت الرسمي", lang: userLang })), TELC_PART_SPECS.map((sp) => /* @__PURE__ */ React.createElement("div", { key: sp.key, style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid var(--line)", fontSize: "0.86rem" } }, /* @__PURE__ */ React.createElement("span", { className: "de", style: { fontWeight: 800 } }, sp.titleDe), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { color: "var(--muted)", fontWeight: 700 } }, sp.minLabel, " · ", sp.maxPts, " Pkt"))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 0 4px", fontWeight: 900, fontSize: "0.92rem" } }, /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement(AutoTrans, { text: "المجموع والنجاح (60%)", lang: userLang })), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { color: "var(--okc)" } }, "90 Min · 63 / 105 Pkt")), !hasAccess && /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: onUpgrade,
        className: "gold-cta",
        style: { width: "100%", padding: 12, borderRadius: 12, marginTop: 14 }
      },
      t("upgrade_gold", userLang)
    )))));
  }
  function SplashScreen() {
    return /* @__PURE__ */ React.createElement("div", { className: "splash-screen" }, /* @__PURE__ */ React.createElement(LogoImage, { size: 84 }), /* @__PURE__ */ React.createElement("h1", { className: "de", style: { fontSize: "1.85rem", fontWeight: 900, margin: "18px 0 6px", color: "var(--text)" } }, "Deutshflix"), /* @__PURE__ */ React.createElement("p", { className: "de", style: { color: "var(--muted)", fontSize: "0.92rem", margin: 0 } }, "Deutsch B1 & B2 · Telc Vorbereitung"), /* @__PURE__ */ React.createElement("div", { style: { width: 42, height: 4, borderRadius: 4, background: "var(--primary)", marginTop: 22, opacity: 0.85 } }));
  }
  function LanguageScreen({ onSelect, initialLang }) {
    return /* @__PURE__ */ React.createElement("div", { className: "auth-screen" }, /* @__PURE__ */ React.createElement("div", { className: "auth-card" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 18 } }, /* @__PURE__ */ React.createElement(LogoImage, { size: 46 }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "1.15rem" } }, "Deutshflix"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.84rem", color: "var(--muted)" } }, t("choose_lang", initialLang || "ma")))), /* @__PURE__ */ React.createElement("div", { className: "lang-grid" }, LANGS.map((l) => /* @__PURE__ */ React.createElement("button", { key: l.c, type: "button", onClick: () => onSelect(l.c), className: `lang-btn ${initialLang === l.c ? "active" : ""}` }, /* @__PURE__ */ React.createElement("span", { className: "letter", style: { width: 28, height: 28, fontSize: "0.72rem" } }, l.code), /* @__PURE__ */ React.createElement("span", { style: { fontSize: "0.88rem" } }, l.n))))));
  }
  function AuthScreen({ userLang, onAuth, onGuest, dark, onToggleDark }) {
    const env = useMemo(() => detectPlatformEnv(), []);
    const [mode, setMode] = useState("login");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [busy, setBusy] = useState(false);
    const [err, setErr] = useState("");
    const [installNote, setInstallNote] = useState("");
    const handleSubmit = async (e) => {
      e.preventDefault();
      setErr("");
      const clean = username.trim().toLowerCase().replace(/\s+/g, " ");
      if (!/^[a-z0-9_.\s-]{3,32}$/.test(clean) || clean.replace(/\s+/g, "").length < 3) {
        setErr(t("bad_username", userLang));
        return;
      }
      if (password.length < 6) {
        setErr(t("pass_ph", userLang));
        return;
      }
      if (mode === "signup") {
        const weakSet = /* @__PURE__ */ new Set(["123456", "1234567", "12345678", "123456789", "1234567890", "password", "qwerty", "111111", "000000", "abcdef", "azerty"]);
        if (password.length < 8 || weakSet.has(password.toLowerCase())) {
          setErr(
            isRtlLang(userLang) ? "لحماية حسابك، يجب أن تتكون كلمة السر عند التسجيل الجديد من 8 أحرف على الأقل وألا تكون كلمة سهلة التخمين." : "For your security, new passwords must be at least 8 characters and not trivial."
          );
          return;
        }
      }
      setBusy(true);
      try {
        await onAuth(clean, password, mode);
      } catch (e2) {
        setErr(e2?.message || (isRtlLang(userLang) ? "تعذر تسجيل الدخول، يرجى التحقق من البيانات" : "Authentication failed"));
      } finally {
        setBusy(false);
      }
    };
    return /* @__PURE__ */ React.createElement("div", { className: "auth-screen", style: { direction: isRtlLang(userLang) ? "rtl" : "ltr" } }, /* @__PURE__ */ React.createElement("div", { className: "auth-card" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement(LogoImage, { size: 44 }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { style: { margin: 0, fontWeight: 900, fontSize: "1.2rem" } }, t("welcome", userLang)), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.8rem", color: "var(--muted)" } }, t("auth_sub", userLang)))), onToggleDark && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onToggleDark, className: "btnI", "aria-label": "Theme" }, dark ? /* @__PURE__ */ React.createElement(Icon.Sun, { s: 16 }) : /* @__PURE__ */ React.createElement(Icon.Moon, { s: 16 }))), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onGuest, className: "auth-btn gold-cta", style: { marginBottom: 10, padding: "12px 14px" } }, /* @__PURE__ */ React.createElement(Icon.Eye, { c: "var(--gold-btn-ink)", s: 18 }), /* @__PURE__ */ React.createElement("span", null, t("preview_btn", userLang))), /* @__PURE__ */ React.createElement("div", { style: { padding: 12, borderRadius: 14, background: "var(--surface)", border: "1px solid var(--line)", marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 9 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 7, fontWeight: 900, fontSize: "0.84rem", color: "var(--ink)" } }, /* @__PURE__ */ React.createElement(Icon.Download, { c: "var(--gold)", s: 16 }), /* @__PURE__ */ React.createElement("span", null, t("install_title", userLang)))), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 7 } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => triggerDirectPlatformInstall("android", userLang, setInstallNote),
        style: {
          padding: "10px 6px",
          borderRadius: 11,
          border: env.isAndroid ? "1.5px solid var(--okc)" : "1px solid var(--line)",
          background: env.isAndroid ? "var(--okbg)" : "var(--card)",
          color: env.isAndroid ? "var(--okc)" : "var(--text)",
          fontWeight: 900,
          fontSize: "0.75rem",
          cursor: "pointer",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 5
        }
      },
      /* @__PURE__ */ React.createElement(Icon.Android, { c: env.isAndroid ? "var(--okc)" : "var(--ink)", s: 20 }),
      /* @__PURE__ */ React.createElement("span", null, "Android")
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => triggerDirectPlatformInstall("ios", userLang, setInstallNote),
        style: {
          padding: "10px 6px",
          borderRadius: 11,
          border: env.isIOS ? "1.5px solid var(--okc)" : "1px solid var(--line)",
          background: env.isIOS ? "var(--okbg)" : "var(--card)",
          color: env.isIOS ? "var(--okc)" : "var(--text)",
          fontWeight: 900,
          fontSize: "0.75rem",
          cursor: "pointer",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 5
        }
      },
      /* @__PURE__ */ React.createElement(Icon.Apple, { c: env.isIOS ? "var(--okc)" : "var(--ink)", s: 20 }),
      /* @__PURE__ */ React.createElement("span", null, "iPhone")
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => triggerDirectPlatformInstall("windows", userLang, setInstallNote),
        style: {
          padding: "10px 6px",
          borderRadius: 11,
          border: !env.isAndroid && !env.isIOS ? "1.5px solid var(--okc)" : "1px solid var(--line)",
          background: !env.isAndroid && !env.isIOS ? "var(--okbg)" : "var(--card)",
          color: !env.isAndroid && !env.isIOS ? "var(--okc)" : "var(--text)",
          fontWeight: 900,
          fontSize: "0.75rem",
          cursor: "pointer",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 5
        }
      },
      /* @__PURE__ */ React.createElement(Icon.Windows, { c: !env.isAndroid && !env.isIOS ? "var(--okc)" : "var(--ink)", s: 18 }),
      /* @__PURE__ */ React.createElement("span", null, "Windows")
    )), installNote && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 8, padding: "6px 10px", borderRadius: 8, background: "var(--okbg)", color: "var(--okc)", fontSize: "0.76rem", fontWeight: 800, textAlign: "center" } }, installNote)), /* @__PURE__ */ React.createElement("div", { style: { margin: "0 0 12px", textAlign: "center", fontSize: "0.78rem", fontWeight: 800, color: "var(--muted)" } }, t("or_txt", userLang)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, padding: 5, background: "var(--surface)", borderRadius: 12, marginBottom: 14 } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => {
          setMode("login");
          setErr("");
          setShowPassword(false);
        },
        style: {
          flex: 1,
          padding: "9px 10px",
          borderRadius: 9,
          border: "none",
          fontWeight: 900,
          cursor: "pointer",
          background: mode === "login" ? "var(--primary)" : "transparent",
          color: mode === "login" ? "var(--primary-ink)" : "var(--muted)"
        }
      },
      t("login_btn", userLang)
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => {
          setMode("signup");
          setErr("");
          setShowPassword(false);
        },
        style: {
          flex: 1,
          padding: "9px 10px",
          borderRadius: 9,
          border: "none",
          fontWeight: 900,
          cursor: "pointer",
          background: mode === "signup" ? "var(--primary)" : "transparent",
          color: mode === "signup" ? "var(--primary-ink)" : "var(--muted)"
        }
      },
      t("signup_btn", userLang)
    )), /* @__PURE__ */ React.createElement("form", { onSubmit: handleSubmit }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "text",
        dir: "ltr",
        value: username,
        onChange: (e) => setUsername(e.target.value),
        placeholder: t("username_ph", userLang),
        className: "auth-input",
        autoComplete: "username"
      }
    ), /* @__PURE__ */ React.createElement("div", { dir: "ltr", style: { position: "relative", marginBottom: 12 } }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: showPassword ? "text" : "password",
        dir: "ltr",
        value: password,
        onChange: (e) => setPassword(e.target.value),
        placeholder: t("pass_ph", userLang),
        className: "auth-input",
        style: { marginBottom: 0, paddingRight: 46 },
        autoComplete: mode === "login" ? "current-password" : "new-password"
      }
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => setShowPassword((prev) => !prev),
        "aria-label": showPassword ? "Hide password" : "Show password",
        style: {
          position: "absolute",
          right: 8,
          top: "50%",
          transform: "translateY(-50%)",
          width: 34,
          height: 34,
          border: "none",
          background: "transparent",
          color: "var(--muted)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          borderRadius: 8
        }
      },
      showPassword ? /* @__PURE__ */ React.createElement(Icon.EyeOff, { c: "var(--muted)", s: 18 }) : /* @__PURE__ */ React.createElement(Icon.Eye, { c: "var(--muted)", s: 18 })
    )), err && /* @__PURE__ */ React.createElement("div", { style: { padding: 10, borderRadius: 10, background: "var(--badbg)", color: "var(--badc)", fontSize: "0.84rem", fontWeight: 800, marginBottom: 12 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: err, lang: userLang })), /* @__PURE__ */ React.createElement("button", { type: "submit", disabled: busy, className: "auth-btn btn-check-telc" }, busy ? "..." : mode === "login" ? t("login_btn", userLang) : t("signup_btn", userLang))), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => openWhatsApp(`${t("wa_forgot_msg", userLang)} ${username || ""}`),
        style: { width: "100%", background: "none", border: "none", color: "var(--red)", fontWeight: 800, fontSize: "0.84rem", marginTop: 12, cursor: "pointer" }
      },
      t("forgot_pass", userLang)
    )));
  }
  function TeaserLockCard({ catalogItem, userLang, onUpgrade }) {
    return /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 16, borderColor: "var(--gold-border)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8, gap: 8 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "1rem", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: catalogItem.title, lang: userLang })), /* @__PURE__ */ React.createElement("span", { style: { background: "var(--gold-soft)", color: "var(--gold)", border: "1px solid var(--gold-border)", padding: "3px 10px", borderRadius: 8, fontSize: "0.75rem", fontWeight: 900, flexShrink: 0 } }, t("pro_badge", userLang))), catalogItem.teaser_snippet && /* @__PURE__ */ React.createElement("div", { className: "de blur-lock", style: { fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.6, marginBottom: 12 } }, catalogItem.teaser_snippet), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onUpgrade, className: "gold-cta", style: { width: "100%", padding: "11px 14px", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 } }, /* @__PURE__ */ React.createElement(Icon.Crown, { s: 17, c: "var(--gold-btn-ink)" }), /* @__PURE__ */ React.createElement("span", null, t("upgrade_gold", userLang))));
  }
  function NotificationsModal({ userLang, announcements, privateNotices = [], onRefreshAnnouncements, onClose }) {
    const progress = useProgressState();
    useEffect(() => {
      if (onRefreshAnnouncements) onRefreshAnnouncements();
    }, [onRefreshAnnouncements]);
    const mergedAnnouncements = Array.isArray(announcements) && announcements.length > 0 ? announcements : Array.isArray(progress.announcements) ? progress.announcements : [];
    return /* @__PURE__ */ React.createElement("div", { className: "overlay", onClick: onClose }, /* @__PURE__ */ React.createElement("div", { className: "sheet", style: { maxHeight: "88vh", overflowY: "auto" }, onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 9 } }, /* @__PURE__ */ React.createElement(Icon.Bell, { c: "var(--ink)", s: 20 }), /* @__PURE__ */ React.createElement("h2", { style: { margin: 0, fontWeight: 900, fontSize: "1.15rem" } }, t("notifications_title", userLang))), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onClose, className: "btnI", "aria-label": t("close_btn", userLang) }, /* @__PURE__ */ React.createElement(Icon.X, { s: 16 }))), Array.isArray(privateNotices) && privateNotices.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8, marginBottom: 12 } }, privateNotices.map((pn) => /* @__PURE__ */ React.createElement("div", { key: pn.id, className: "card", style: { padding: 14, marginBottom: 0, borderColor: "var(--gold-border)", background: "var(--gold-soft)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 6 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.96rem", color: "var(--ink)" } }, pn.title), /* @__PURE__ */ React.createElement("span", { style: { padding: "2px 8px", borderRadius: 7, background: "var(--check-bg)", color: "var(--check-ink)", fontSize: "0.7rem", fontWeight: 900, flexShrink: 0 } }, pn.sender_label || "رسالة خاصة من الإدارة")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.86rem", color: "var(--text)", lineHeight: 1.65 } }, pn.body), pn.created_at && /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontSize: "0.72rem", color: "var(--muted)", marginTop: 6 } }, String(pn.created_at).slice(0, 16).replace("T", " "))))), mergedAnnouncements.length === 0 && (!privateNotices || privateNotices.length === 0) ? /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18, textAlign: "center", color: "var(--muted)", fontSize: "0.88rem", marginBottom: 0 } }, t("no_notifications", userLang)) : mergedAnnouncements.length > 0 ? /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8 } }, mergedAnnouncements.map((item, idx) => /* @__PURE__ */ React.createElement("div", { key: item.id || idx, className: "card", style: { padding: 14, marginBottom: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 6 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.96rem", color: "var(--ink)" } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: item.title, lang: userLang })), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { padding: "2px 8px", borderRadius: 7, background: "var(--sel-bg)", color: "var(--sel-ink)", border: "1px solid var(--sel-border)", fontSize: "0.7rem", fontWeight: 900, flexShrink: 0 } }, item.level || "ALL")), item.body && /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.86rem", color: "var(--muted)", lineHeight: 1.65 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: item.body, lang: userLang })), item.date && /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontSize: "0.72rem", color: "var(--muted)", marginTop: 6 } }, item.date)))) : null));
  }
  function AdminPanelModal({ userLang, initialPricing, initialAnnouncements, onPricingUpdated, onAnnouncementsUpdated, onClose }) {
    const [tab, setTab] = useState("users");
    const [query, setQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [loading, setLoading] = useState(true);
    const [isOwner, setIsOwner] = useState(false);
    const [busyId, setBusyId] = useState("");
    const [err, setErr] = useState("");
    const [okMsg, setOkMsg] = useState("");
    const [stats, setStats] = useState({ totalUsers: 0, paidUsers: 0, freeUsers: 0, bannedUsers: 0, activeNow: 0, pendingPayments: 0, totalRevenueMad: 0 });
    const [users, setUsers] = useState([]);
    const [payments, setPayments] = useState([]);
    const [securityLogs, setSecurityLogs] = useState([]);
    const [directNotices, setDirectNotices] = useState([]);
    const [announcements, setAnnouncements] = useState(() => Array.isArray(initialAnnouncements) ? initialAnnouncements : []);
    const [annTitle, setAnnTitle] = useState("");
    const [annBody, setAnnBody] = useState("");
    const [annLevel, setAnnLevel] = useState("ALL");
    const [directTarget, setDirectTarget] = useState("");
    const [directTitle, setDirectTitle] = useState("");
    const [directBody, setDirectBody] = useState("");
    const [price15, setPrice15] = useState(String(initialPricing?.["15_days_mad"] || 30));
    const [price30, setPrice30] = useState(String(initialPricing?.monthly_mad || 50));
    const [resetLookup, setResetLookup] = useState("");
    const [customPw, setCustomPw] = useState("");
    const [resetResult, setResetResult] = useState(null);
    const [pwCopied, setPwCopied] = useState(false);
    const [customDaysByUser, setCustomDaysByUser] = useState({});
    const [openDrawers, setOpenDrawers] = useState({});
    const [confirmAction, setConfirmAction] = useState(null);
    const [payFilter, setPayFilter] = useState("all");
    const [promoDays, setPromoDays] = useState("15");
    const [standardDays, setStandardDays] = useState("2");
    const [noticeDraftUser, setNoticeDraftUser] = useState(null);
    const [noticeDraftTitle, setNoticeDraftTitle] = useState("");
    const [noticeDraftBody, setNoticeDraftBody] = useState("");
    const [aiInput, setAiInput] = useState("");
    const [aiBusy, setAiBusy] = useState(false);
    const [aiError, setAiError] = useState("");
    const [aiResponse, setAiResponse] = useState(null);
    const [showQuickPwBox, setShowQuickPwBox] = useState(false);
    const toggleDrawer = (uid, key) => {
      setOpenDrawers((prev) => ({ ...prev, [uid]: prev[uid] === key ? null : key }));
    };
    const formatLastSeenAr = (ts) => {
      if (!ts) return "";
      const ms = Date.now() - new Date(ts).getTime();
      if (!Number.isFinite(ms) || ms < 0) return "";
      const mins = Math.floor(ms / 6e4);
      if (mins < 2) return "منذ لحظات";
      if (mins < 60) return `منذ ${mins} د`;
      const hrs = Math.floor(mins / 60);
      if (hrs < 24) return `منذ ${hrs} س`;
      const days = Math.floor(hrs / 24);
      if (days <= 30) return `منذ ${days} ي`;
      return String(ts).slice(0, 10);
    };
    const showOk = (m) => {
      setOkMsg(m);
      setTimeout(() => setOkMsg(""), 4e3);
    };
    const translatePlatformAr = (p) => {
      if (p === "android_huawei") return "تطبيق الهاتف";
      if (p === "web_pwa") return "متصفح الويب";
      if (p === "ios_pwa") return "هاتف آيفون";
      if (p === "desktop_pwa") return "الحاسوب";
      return "غير محدد";
    };
    const translatePlanAr = (plan) => {
      if (plan === "lifetime") return "مدى الحياة";
      if (plan === "1_day") return "يوم واحد";
      if (plan === "7_days") return "سبعة أيام";
      if (plan === "15_days") return "خمسة عشر يوماً";
      if (plan === "monthly") return "شهر كامل";
      if (plan === "90_days") return "تسعون يوماً";
      if (plan === "trial") return "فترة تجريبية";
      if (plan === "free") return "مجاني غير دافع";
      if (String(plan || "").startsWith("custom_")) return `مدة مخصصة (${String(plan).replace("custom_", "").replace("d", "")} يوم)`;
      return "مجاني";
    };
    const translateEventAr = (ev) => {
      const map = {
        reserved_admin_impersonation_blocked: "منع محاولة انتحال اسم الحساب المحجوز",
        duplicate_trial_blocked: "منع تكرار التجربة المجانية على نفس الجهاز",
        admin_password_reset: "توليد كلمة سر جديدة من الإدارة",
        admin_device_reset: "فك قفل الجهاز من الإدارة",
        admin_session_kicked: "طرد الجلسة النشطة فوراً",
        admin_marked_unpaid: "إغلاق الاشتراك والتحويل إلى غير دافع",
        admin_plan_updated: "تعديل مدة الاشتراك",
        admin_direct_notice_sent: "إرسال إشعار خاص للمستخدم",
        admin_user_deleted: "حذف حساب مستخدم نهائياً من القاعدة",
        admin_banned_user: "حظر وتوقيف حساب مستخدم",
        admin_unbanned_user: "رفع الحظر عن حساب مستخدم",
        admin_bulk_expire_overdue: "تنظيف الاشتراكات المنتهية تلقائياً",
        admin_bulk_kick_sessions: "إغلاق الجلسات النشطة للأعضاء",
        admin_payment_deleted: "حذف سجل دفع من قاعدة البيانات",
        admin_trial_settings_updated: "تحديث مدة التجربة المجانية للحسابات الجديدة",
        unauthorized_admin_probe: "رصد محاولة دخول غير مصرح بها للوحة الإدارة",
        sub_admin_activity: "نشاط مشرف مفوّض في لوحة الإدارة",
        sub_admin_blocked_owner_probe: "رصد محاولة تعديل مقيدة من حساب مشرف",
        owner_granted_admin: "تفعيل صلاحية الإشراف لحساب",
        owner_revoked_admin: "سحب صلاحية الإشراف عن حساب"
      };
      return map[ev] || "حدث نظامي مسجل";
    };
    const translateErrorAr = (raw) => {
      const msg = String(raw || "");
      if (/ADMIN_ONLY|MISSING_AUTH/i.test(msg)) return "غير مصرح لك: يلزم صلاحية الإدارة وتفعيل التوكن الأمني.";
      if (/ACTION_UNAVAILABLE/i.test(msg)) return "هذه العملية غير متاحة حالياً.";
      if (/USER_NOT_FOUND|PAYMENT_NOT_FOUND/i.test(msg)) return "لم يتم العثور على السجل المطلوب، تأكد من الاسم أو المعرّف الرقمي.";
      if (/CANNOT_DELETE_ADMIN|CANNOT_BAN_OWNER|CANNOT_DELETE_SELF|CANNOT_BAN_SELF|CANNOT_KICK_SELF|CANNOT_RESET_OWNER_HERE|CANNOT_DOWNGRADE_OWNER/i.test(msg)) {
        return "عملية محمية: لا يمكن تنفيذ هذا الإجراء على هذا الحساب.";
      }
      if (/RATE_LIMIT_EXCEEDED/i.test(msg)) return "تم تجاوز الحد المسموح مؤقتاً، يرجى الانتظار قليلاً.";
      if (/PASSWORD_MIN_6_CHARS/i.test(msg)) return "يجب أن تتكون كلمة السر من 6 أحرف على الأقل.";
      if (/EMPTY_NOTICE_BODY/i.test(msg)) return "يرجى كتابة نص الرسالة قبل الإرسال.";
      if (/[A-Za-z]/.test(msg) && !/[\u0600-\u06FF]/.test(msg)) {
        return "تعذر تنفيذ العملية، يرجى التأكد من تحديث ملف القاعدة أو المحاولة مرة أخرى.";
      }
      return msg || "حدث خطأ غير متوقع، يرجى المحاولة مرة أخرى.";
    };
    const loadDashboard = async (q = "") => {
      setLoading(true);
      setErr("");
      try {
        const { data, error } = await sb.rpc("rpc_admin_action", {
          p_action: "dashboard",
          p_payload: { query: q }
        });
        if (error || !data?.ok) throw new Error(data?.error || error?.message || "ADMIN_ERR");
        setIsOwner(Boolean(data.isOwner));
        setStats(data.stats || { totalUsers: 0, paidUsers: 0, freeUsers: 0, bannedUsers: 0, activeNow: 0, pendingPayments: 0, totalRevenueMad: 0 });
        setUsers(data.users || []);
        setPayments(data.payments || []);
        if (Array.isArray(data.securityLogs)) setSecurityLogs(data.securityLogs);
        if (Array.isArray(data.directNotices)) setDirectNotices(data.directNotices);
        if (Array.isArray(data.announcements)) setAnnouncements(data.announcements);
        if (data.pricing) {
          setPrice15(String(data.pricing["15_days_mad"] || 30));
          setPrice30(String(data.pricing.monthly_mad || 50));
        }
        if (data.trialSettings) {
          setPromoDays(String(data.trialSettings.promo_days || 15));
          setStandardDays(String(data.trialSettings.standard_days || 2));
        }
      } catch (e) {
        setErr(translateErrorAr(e?.message));
      } finally {
        setLoading(false);
      }
    };
    useEffect(() => {
      loadDashboard("");
    }, []);
    const handleSetPlan = async (userId, days, freeGrant = false, paidStatus = "") => {
      setBusyId(userId);
      setErr("");
      try {
        const { data, error } = await sb.rpc("rpc_admin_action", {
          p_action: "set_plan",
          p_payload: { userId, days, freeGrant, paidStatus }
        });
        if (error || !data?.ok) throw new Error(data?.error || "ERR");
        await loadDashboard(query);
        if (paidStatus === "unpaid" || days <= 0) {
          showOk("تم إغلاق الاشتراك وتحويل الحساب إلى غير دافع بنجاح");
        } else {
          showOk(freeGrant ? `تم منح ${days >= 3650 ? "مدى الحياة" : `${days} يوم`} مجاناً بنجاح` : `تم اعتماد الدفع وتفعيل ${days >= 3650 ? "مدى الحياة" : `${days} يوم`} بنجاح`);
        }
      } catch (e) {
        setErr(translateErrorAr(e?.message));
      } finally {
        setBusyId("");
      }
    };
    const handleSendDirectNotice = async ({ userId, friendCode, title, body }) => {
      setBusyId(userId || "direct_notice");
      setErr("");
      try {
        const { data, error } = await sb.rpc("rpc_admin_action", {
          p_action: "send_direct_notice",
          p_payload: {
            userId: userId || "",
            friendCode: friendCode || "",
            title: title || "رسالة خاصة من الإدارة",
            body: body || ""
          }
        });
        if (error || !data?.ok) throw new Error(data?.error || "ERR");
        setNoticeDraftUser(null);
        setNoticeDraftTitle("");
        setNoticeDraftBody("");
        setDirectTarget("");
        setDirectTitle("");
        setDirectBody("");
        await loadDashboard(query);
        showOk(`تم إرسال الإشعار الخاص إلى ${data.username || "المستخدم"} فوراً`);
      } catch (e) {
        setErr(translateErrorAr(e?.message));
      } finally {
        setBusyId("");
      }
    };
    const handleDeleteDirectNotice = async (noticeId) => {
      setBusyId(noticeId);
      try {
        const { data, error } = await sb.rpc("rpc_admin_action", {
          p_action: "delete_direct_notice",
          p_payload: { noticeId }
        });
        if (error || !data?.ok) throw new Error(data?.error || "ERR");
        await loadDashboard(query);
        showOk("تم حذف الرسالة الخاصة من السجل");
      } catch (e) {
        setErr(translateErrorAr(e?.message));
      } finally {
        setBusyId("");
      }
    };
    const handleResetPassword = async ({ userId, friendCode, passwordOverride }) => {
      setBusyId(userId || "pw_gen");
      setErr("");
      try {
        const { data, error } = await sb.rpc("rpc_admin_action", {
          p_action: "reset_password",
          p_payload: {
            userId: userId || "",
            friendCode: friendCode || "",
            customPassword: passwordOverride || ""
          }
        });
        if (error || !data?.ok) throw new Error(data?.error || "RESET_PASSWORD_ERR");
        setResetResult({
          username: data.username,
          friendCode: data.friendCode,
          newPassword: data.newPassword
        });
        setCustomPw("");
        await loadDashboard(query);
        showOk("تم توليد كلمة السر الجديدة وإغلاق الجلسة السابقة");
      } catch (e) {
        setErr(translateErrorAr(e?.message));
      } finally {
        setBusyId("");
      }
    };
    const handleResetDevice = async (userId) => {
      setBusyId(userId);
      setErr("");
      try {
        const { data, error } = await sb.rpc("rpc_admin_action", { p_action: "reset_device", p_payload: { userId } });
        if (error || !data?.ok) throw new Error(data?.error || "ERR");
        await loadDashboard(query);
        showOk("تم فك قفل الجهاز بنجاح، يمكن للعضو الدخول من هاتف جديد");
      } catch (e) {
        setErr(translateErrorAr(e?.message));
      } finally {
        setBusyId("");
      }
    };
    const handleKickSession = async (userId) => {
      setBusyId(userId);
      setErr("");
      try {
        const { data, error } = await sb.rpc("rpc_admin_action", { p_action: "kick_session", p_payload: { userId } });
        if (error || !data?.ok) throw new Error(data?.error || "ERR");
        await loadDashboard(query);
        showOk("تم طرد المستخدم من جلسته الحالية فوراً");
      } catch (e) {
        setErr(translateErrorAr(e?.message));
      } finally {
        setBusyId("");
      }
    };
    const handleToggleBan = async (u) => {
      setBusyId(u.id);
      setErr("");
      try {
        const { data, error } = await sb.rpc("rpc_admin_action", { p_action: "toggle_ban", p_payload: { userId: u.id, isBanned: !u.is_banned } });
        if (error || !data?.ok) throw new Error(data?.error || "ERR");
        await loadDashboard(query);
        showOk(u.is_banned ? "تم رفع الحظر عن الحساب بنجاح" : "تم حظر الحساب وطرده من التطبيق فوراً");
      } catch (e) {
        setErr(translateErrorAr(e?.message));
      } finally {
        setBusyId("");
      }
    };
    const handleDeleteUser = async (userId) => {
      setBusyId(userId);
      setErr("");
      try {
        const { data, error } = await sb.rpc("rpc_admin_action", { p_action: "delete_user", p_payload: { userId } });
        if (error || !data?.ok) throw new Error(data?.error || "ERR");
        setConfirmAction(null);
        await loadDashboard(query);
        showOk(`تم حذف الحساب (${data.deletedUsername || ""}) نهائياً من التطبيق وقاعدة البيانات`);
      } catch (e) {
        setErr(translateErrorAr(e?.message));
      } finally {
        setBusyId("");
      }
    };
    const handleRevokeAdminRole = async (u) => {
      if (!isOwner || !u || u.is_owner || u.role !== "admin") return;
      setBusyId(u.id);
      setErr("");
      try {
        const { data, error } = await sb.rpc("rpc_admin_action", {
          p_action: "set_admin_role",
          p_payload: { userId: u.id, makeAdmin: false }
        });
        if (error || !data?.ok) throw new Error(data?.error || "ERR");
        await loadDashboard(query);
        showOk(`تم سحب صلاحية الإشراف وإغلاق جلسة (${u.username})`);
      } catch (e) {
        setErr(translateErrorAr(e?.message));
      } finally {
        setBusyId("");
      }
    };
    const handleBulkOp = async (op) => {
      setBusyId(op);
      setErr("");
      try {
        const { data, error } = await sb.rpc("rpc_admin_action", { p_action: "bulk_action", p_payload: { op } });
        if (error || !data?.ok) throw new Error(data?.error || "ERR");
        await loadDashboard(query);
        showOk(`تم تنفيذ العملية الجماعية على ${data.affected || 0} حساب`);
      } catch (e) {
        setErr(translateErrorAr(e?.message));
      } finally {
        setBusyId("");
      }
    };
    const handlePaymentAction = async (paymentId, action) => {
      setBusyId(paymentId);
      setErr("");
      try {
        const { data, error } = await sb.rpc("rpc_admin_action", { p_action: action, p_payload: { paymentId } });
        if (error || !data?.ok) throw new Error(data?.error || "ERR");
        await loadDashboard(query);
        showOk(
          action === "approve_payment" ? "تم تأكيد الدفع وتفعيل الاشتراك بنجاح" : action === "delete_payment" ? "تم حذف سجل الدفع بنجاح" : "تم رفض طلب الدفع"
        );
      } catch (e) {
        setErr(translateErrorAr(e?.message));
      } finally {
        setBusyId("");
      }
    };
    const handleSaveTrialSettings = async (e) => {
      e.preventDefault();
      const pDays = Math.max(1, Math.min(90, Number(promoDays) || 15));
      const sDays = Math.max(1, Math.min(30, Number(standardDays) || 2));
      setBusyId("trial_settings");
      setErr("");
      try {
        const { data, error } = await sb.rpc("rpc_admin_action", {
          p_action: "update_trial_settings",
          p_payload: { promo_days: pDays, standard_days: sDays }
        });
        if (error || !data?.ok) throw new Error(data?.error || "ERR");
        showOk("تم تحديث مدة الفترة التجريبية للحسابات الجديدة بنجاح");
      } catch (ex) {
        setErr(translateErrorAr(ex?.message));
      } finally {
        setBusyId("");
      }
    };
    const persistAnnouncements = async (nextList) => {
      setBusyId("announcements_save");
      setErr("");
      try {
        const { data, error } = await sb.rpc("rpc_admin_action", {
          p_action: "save_announcements",
          p_payload: { announcements: nextList }
        });
        if (error || !data?.ok) throw new Error(data?.error || error?.message || "ERR");
        setAnnouncements(nextList);
        const store = readProgressStore();
        store.announcements = nextList;
        writeProgressStore(store);
        if (onAnnouncementsUpdated) onAnnouncementsUpdated(nextList);
        showOk("تم نشر الإشعار العام في جرس جميع المستخدمين بنجاح");
      } catch (ex) {
        setErr(translateErrorAr(ex?.message || "ERR"));
      } finally {
        setBusyId("");
      }
    };
    const handleAddAnnouncement = async (e) => {
      e.preventDefault();
      if (!annTitle.trim() || !annBody.trim()) return;
      const item = {
        id: `ann_${Date.now().toString(36)}`,
        title: annTitle.trim(),
        body: annBody.trim(),
        level: annLevel,
        date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
      };
      const nextList = [item, ...announcements].slice(0, 25);
      setAnnTitle("");
      setAnnBody("");
      await persistAnnouncements(nextList);
    };
    const handleSavePricing = async (e) => {
      e.preventDefault();
      const p15 = Math.max(1, Number(price15) || 30);
      const p30 = Math.max(1, Number(price30) || 50);
      const nextPricing = { "15_days_mad": p15, monthly_mad: p30 };
      if (onPricingUpdated) onPricingUpdated(nextPricing);
      setErr("");
      try {
        const { data, error } = await sb.rpc("rpc_admin_action", {
          p_action: "update_pricing",
          p_payload: nextPricing
        });
        if (error || !data?.ok) throw new Error(data?.error || "ERR");
        showOk("تم حفظ الأسعار الجديدة وتعميمها بنجاح");
      } catch (ex) {
        setErr(translateErrorAr(ex?.message));
      }
    };
    const runAdminAiCommand = async (promptOverride) => {
      const promptTxt = (typeof promptOverride === "string" ? promptOverride : aiInput).trim();
      if (!promptTxt) return;
      if (typeof promptOverride === "string") setAiInput(promptOverride);
      setAiBusy(true);
      setAiError("");
      setAiResponse(null);
      try {
        const { data: sessData } = await sb.auth.getSession();
        let token = sessData?.session?.access_token;
        if (!token) {
          const { data: refData } = await sb.auth.refreshSession();
          token = refData?.session?.access_token;
        }
        if (!token) throw new Error("انتهت جلسة المصادقة، يرجى إعادة تسجيل الدخول");
        const compactUsers = (users || []).map((u) => ({
          id: u.id,
          username: u.username,
          friend_code: u.friend_code,
          role: u.role,
          is_paid: u.is_paid,
          plan_type: u.plan_type,
          paid_until: u.paid_until,
          is_banned: u.is_banned,
          has_active_session: u.has_active_session,
          device_count: u.device_count,
          created_at: u.created_at
        }));
        const apiUrl = `${getApiBaseUrl()}/api/admin-ai`;
        const callAi = (tk) => fetch(apiUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${tk}`
          },
          body: JSON.stringify({
            instruction: promptTxt,
            usersSummary: compactUsers,
            stats
          })
        });
        let res = await callAi(token);
        if (res.status === 401 || res.status === 403) {
          try {
            const { data: refData } = await sb.auth.refreshSession();
            const refreshedToken = refData?.session?.access_token;
            if (refreshedToken) {
              res = await callAi(refreshedToken);
            }
          } catch {
          }
        }
        const rawText = await res.text();
        let json = null;
        try {
          json = JSON.parse(rawText);
        } catch {
        }
        if (!res.ok || !json?.ok) {
          throw new Error(json?.error || `تعذر الاتصال بالمساعد الذكي (رمز ${res.status})`);
        }
        setAiResponse(json.result);
      } catch (ex) {
        const rawMsg = String(ex?.message || "");
        if (/Failed to fetch|NetworkError|Load failed/i.test(rawMsg)) {
          setAiError("تعذر الوصول إلى خادم الذكاء الاصطناعي حالياً، تحقق من الاتصال بالإنترنت ثم أعد المحاولة.");
        } else {
          setAiError(translateErrorAr(rawMsg));
        }
      } finally {
        setAiBusy(false);
      }
    };
    const executeAiProposedAction = async () => {
      const act = aiResponse?.proposedAction;
      if (!act || act.actionType === "NONE" || act.actionType === "FILTER_USERS") return;
      const tid = act.targetUserId;
      if (act.actionType === "EXPIRE_OVERDUE") {
        setConfirmAction({
          title: "تأكيد تنظيف الاشتراكات المنتهية",
          detail: "سيتم إغلاق جميع الاشتراكات التي انتهت مدتها تلقائياً. هل تريد المتابعة؟",
          dangerLabel: "نعم، نفّذ التنظيف",
          onConfirm: () => handleBulkOp("expire_overdue")
        });
        return;
      } else if (act.actionType === "GRANT_PRO" && tid) {
        await handleSetPlan(tid, act.days || 30, Boolean(act.freeGrant));
      } else if (act.actionType === "MARK_UNPAID" && tid) {
        setConfirmAction({
          title: "تأكيد إغلاق الاشتراك",
          detail: `سيتم تحويل حساب ${act.targetUsername || "المستخدم"} إلى غير دافع فوراً.`,
          dangerLabel: "نعم، أغلق الاشتراك",
          onConfirm: () => handleSetPlan(tid, 0, false, "unpaid")
        });
        return;
      } else if (act.actionType === "RESET_PASSWORD" && tid) {
        await handleResetPassword({ userId: tid });
      } else if (act.actionType === "SEND_NOTICE" && tid) {
        await handleSendDirectNotice({ userId: tid, title: act.noticeTitle || "رسالة من الإدارة", body: act.noticeBody || "" });
      } else if (act.actionType === "TOGGLE_BAN" && tid) {
        setConfirmAction({
          title: act.banState ? "تأكيد حظر الحساب" : "تأكيد فك الحظر",
          detail: `هل تريد ${act.banState ? "حظر وطرد" : "رفع الحظر عن"} حساب ${act.targetUsername || "المستخدم"}؟`,
          dangerLabel: act.banState ? "نعم، احظر الحساب" : "نعم، ارفع الحظر",
          onConfirm: () => handleToggleBan({ id: tid, is_banned: !act.banState })
        });
        return;
      } else if (act.actionType === "RESET_DEVICE" && tid) {
        await handleResetDevice(tid);
      } else if (act.actionType === "KICK_SESSION" && tid) {
        await handleKickSession(tid);
      } else if (act.actionType === "DELETE_USER" && tid) {
        const targetObj = users.find((u) => u.id === tid) || { id: tid, username: act.targetUsername || "" };
        setConfirmAction({
          title: "تأكيد الحذف النهائي للحساب",
          detail: `هل أنت متأكد من حذف حساب ${targetObj.username} نهائياً؟ سيتم مسح بياناته وأجهزته ومدفوعاته ولا يمكن التراجع.`,
          dangerLabel: "نعم، احذف الحساب نهائياً",
          onConfirm: () => handleDeleteUser(targetObj.id)
        });
        return;
      }
      setAiResponse((prev) => prev ? { ...prev, proposedAction: { ...prev.proposedAction, actionType: "NONE" } } : null);
    };
    const filteredUsers = useMemo(() => {
      const q = query.trim().toLowerCase();
      return users.filter((u) => {
        const isActivePaid = Boolean(u.is_paid) && (!u.paid_until || new Date(u.paid_until).getTime() > Date.now());
        const isFreeGrant = isActivePaid && Number(u.total_paid_mad || 0) === 0;
        if (statusFilter === "paid" && !isActivePaid) return false;
        if (statusFilter === "free_grant" && !isFreeGrant) return false;
        if (statusFilter === "unpaid" && (isActivePaid || u.is_banned)) return false;
        if (statusFilter === "banned" && !u.is_banned) return false;
        if (statusFilter === "online" && !u.has_active_session) return false;
        if (!q) return true;
        return String(u.username || "").toLowerCase().includes(q) || String(u.friend_code || "").toLowerCase().includes(q) || String(u.id || "").toLowerCase().includes(q);
      });
    }, [users, query, statusFilter]);
    const aiMatchedUsers = useMemo(() => {
      const ids = Array.isArray(aiResponse?.matchedUserIds) ? aiResponse.matchedUserIds : [];
      if (ids.length === 0) return [];
      const setIds = new Set(ids);
      return users.filter((u) => setIds.has(u.id));
    }, [aiResponse, users]);
    const renderUserCard = (u) => {
      const isPro = Boolean(u.is_paid) && (!u.paid_until || new Date(u.paid_until).getTime() > Date.now());
      const isFreeGrant = isPro && Number(u.total_paid_mad || 0) === 0;
      const isBusy = busyId === u.id;
      const regDate = u.created_at ? String(u.created_at).slice(0, 16).replace("T", " ") : "-";
      const expDate = !isPro ? "غير مفعّل" : u.paid_until ? String(u.paid_until).slice(0, 10) : "مدى الحياة";
      const platTxt = Array.isArray(u.platforms) && u.platforms.length > 0 ? u.platforms.map(translatePlatformAr).join("، ") : "غير محدد";
      const customDaysVal = customDaysByUser[u.id] ?? "";
      const activeDrawer = openDrawers[u.id] || null;
      const isProtectedTarget = Boolean(u.is_owner || u.is_self || !isOwner && u.role === "admin");
      const adminRoleBadge = isOwner ? u.is_owner ? "المشرف الأعلى" : "مشرف مفوّض" : "حساب مشرف";
      const isOnlineNow = Boolean(u.has_active_session);
      const lastSeenLabel = !isOnlineNow ? formatLastSeenAr(u.last_seen_at) : "";
      return /* @__PURE__ */ React.createElement(
        "div",
        {
          key: u.id,
          className: "admin-user-card",
          style: {
            borderColor: u.is_banned ? "var(--badc)" : isOnlineNow ? "var(--okc)" : isPro ? "var(--gold-border)" : "var(--line)"
          }
        },
        /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 8, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 7, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement(
          "span",
          {
            title: isOnlineNow ? "متصل الآن" : "غير متصل",
            style: {
              width: 9,
              height: 9,
              borderRadius: "50%",
              display: "inline-block",
              flexShrink: 0,
              background: isOnlineNow ? "#22c55e" : "var(--muted)",
              boxShadow: isOnlineNow ? "0 0 8px rgba(34,197,94,0.75)" : "none"
            }
          }
        ), /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 900, fontSize: "0.98rem", color: "var(--ink)" } }, u.username), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontSize: "0.74rem", padding: "2px 7px", borderRadius: 6, background: "var(--surface)", border: "1px solid var(--line)", fontWeight: 900, color: "var(--text)" } }, "ID: ", u.friend_code || "---"), u.role === "admin" && /* @__PURE__ */ React.createElement("span", { style: { fontSize: "0.7rem", padding: "2px 7px", borderRadius: 6, background: "var(--sel-bg)", color: "var(--sel-ink)", border: "1px solid var(--sel-border)", fontWeight: 900 } }, adminRoleBadge)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement(
          "span",
          {
            style: {
              fontSize: "0.72rem",
              fontWeight: 900,
              padding: "2px 8px",
              borderRadius: 6,
              background: isOnlineNow ? "var(--okbg)" : "var(--surface)",
              color: isOnlineNow ? "var(--okc)" : "var(--muted)",
              border: `1px solid ${isOnlineNow ? "var(--okc)" : "var(--line)"}`
            }
          },
          isOnlineNow ? "متصل الآن" : lastSeenLabel ? `خارج (${lastSeenLabel})` : "غير متصل"
        ), /* @__PURE__ */ React.createElement(
          "span",
          {
            style: {
              fontSize: "0.72rem",
              fontWeight: 900,
              padding: "2px 8px",
              borderRadius: 6,
              background: u.is_banned ? "var(--badbg)" : isPro ? "var(--okbg)" : "var(--surface)",
              color: u.is_banned ? "var(--badc)" : isPro ? "var(--okc)" : "var(--muted)",
              border: "1px solid var(--line)"
            }
          },
          u.is_banned ? "محظور" : isFreeGrant ? `منحة (${translatePlanAr(u.plan_type)})` : isPro ? `مفعّل (${translatePlanAr(u.plan_type)})` : "مجاني"
        ))),
        /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: "6px 14px", padding: "7px 10px", borderRadius: 8, background: "var(--surface)", fontSize: "0.74rem", color: "var(--muted)", marginBottom: 9 } }, /* @__PURE__ */ React.createElement("span", null, "التسجيل: ", /* @__PURE__ */ React.createElement("span", { dir: "ltr", className: "mono", style: { color: "var(--text)" } }, regDate.slice(0, 10))), /* @__PURE__ */ React.createElement("span", null, "الصلاحية: ", /* @__PURE__ */ React.createElement("span", { dir: "ltr", className: "mono", style: { color: "var(--text)" } }, expDate)), /* @__PURE__ */ React.createElement("span", null, "الأجهزة (", u.device_count || 0, "): ", /* @__PURE__ */ React.createElement("span", { style: { color: "var(--text)" } }, platTxt))),
        /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 6 } }, [
          { k: "plan", label: "الاشتراك" },
          { k: "password", label: "كلمة السر" },
          { k: "notice", label: "رسالة" },
          { k: "security", label: "الأمان" }
        ].map((btn) => {
          const isOpen = activeDrawer === btn.k;
          return /* @__PURE__ */ React.createElement(
            "button",
            {
              key: btn.k,
              type: "button",
              onClick: () => toggleDrawer(u.id, btn.k),
              className: "btn-prev-bar",
              style: {
                padding: "7px 6px",
                borderRadius: 9,
                fontSize: "0.75rem",
                fontWeight: 800,
                background: isOpen ? "var(--check-bg)" : "var(--surface)",
                color: isOpen ? "var(--check-ink)" : "var(--text)",
                borderColor: isOpen ? "var(--gold-border)" : "var(--line)"
              }
            },
            btn.label
          );
        })),
        activeDrawer === "plan" && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 10, padding: 11, borderRadius: 10, background: "var(--surface)", border: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.75rem", fontWeight: 900, color: "var(--muted)", marginBottom: 6 } }, "منح اشتراك مجاني سريع أو تمديد المدة:"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 9 } }, /* @__PURE__ */ React.createElement("button", { type: "button", disabled: isBusy, onClick: () => handleSetPlan(u.id, 1, true), className: "btn-prev-bar", style: { padding: "6px 9px", fontSize: "0.74rem" } }, "+ 1 يوم مجاناً"), /* @__PURE__ */ React.createElement("button", { type: "button", disabled: isBusy, onClick: () => handleSetPlan(u.id, 7, true), className: "btn-prev-bar", style: { padding: "6px 9px", fontSize: "0.74rem" } }, "+ 7 أيام مجاناً"), /* @__PURE__ */ React.createElement("button", { type: "button", disabled: isBusy, onClick: () => handleSetPlan(u.id, 15, true), className: "btn-prev-bar", style: { padding: "6px 9px", fontSize: "0.74rem" } }, "+ 15 يوماً مجاناً"), /* @__PURE__ */ React.createElement("button", { type: "button", disabled: isBusy, onClick: () => handleSetPlan(u.id, 30, true), className: "gold-cta", style: { padding: "6px 10px", borderRadius: 8, fontSize: "0.74rem" } }, "+ 30 يوماً مجاناً"), /* @__PURE__ */ React.createElement("button", { type: "button", disabled: isBusy, onClick: () => handleSetPlan(u.id, 90, true), className: "gold-cta", style: { padding: "6px 10px", borderRadius: 8, fontSize: "0.74rem" } }, "+ 90 يوماً مجاناً"), /* @__PURE__ */ React.createElement("button", { type: "button", disabled: isBusy, onClick: () => handleSetPlan(u.id, 3650, true), className: "btn-prev-bar", style: { padding: "6px 9px", fontSize: "0.74rem" } }, "مدى الحياة مجاناً")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center" } }, /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "number",
            min: "1",
            max: "3650",
            value: customDaysVal,
            onChange: (e) => setCustomDaysByUser((prev) => ({ ...prev, [u.id]: e.target.value })),
            placeholder: "عدد الأيام (مثلاً: 45)",
            className: "auth-input",
            style: { width: 145, marginBottom: 0, padding: "6px 9px", fontSize: "0.75rem" }
          }
        ), /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            disabled: isBusy,
            onClick: () => handleSetPlan(u.id, Math.max(1, Number(customDaysVal) || 30), true),
            className: "btn-prev-bar",
            style: { padding: "6px 10px", fontSize: "0.74rem", color: "var(--gold)" }
          },
          "تفعيل مجاني مخصص"
        ), /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            disabled: isBusy,
            onClick: () => handleSetPlan(u.id, Math.max(1, Number(customDaysVal) || 30), false),
            className: "btn-prev-bar",
            style: { padding: "6px 10px", fontSize: "0.74rem", color: "var(--okc)" }
          },
          "اعتماد كـ دافع"
        ), !isProtectedTarget && /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            disabled: isBusy,
            onClick: () => setConfirmAction({
              title: "تأكيد إغلاق الاشتراك",
              detail: `سيتم تحويل حساب ${u.username} (المعرّف: ${u.friend_code || "---"}) إلى غير دافع وإيقاف الدروس المدفوعة فوراً.`,
              dangerLabel: "نعم، أغلق الاشتراك الآن",
              onConfirm: () => handleSetPlan(u.id, 0, false, "unpaid")
            }),
            className: "btn-prev-bar",
            style: { padding: "6px 10px", fontSize: "0.74rem", color: "var(--badc)", borderColor: "var(--badc)" }
          },
          "إغلاق الاشتراك (غير دافع)"
        ))),
        activeDrawer === "password" && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 10, padding: 11, borderRadius: 10, background: "var(--surface)", border: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.76rem", color: "var(--muted)", lineHeight: 1.6, marginBottom: 8 } }, "سيتم إنشاء كلمة سر جديدة عشوائية وتغيير كلمة السر الحالية فوراً مع إغلاق أي جلسة مفتوحة لهذا العضو."), /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            disabled: isBusy || isProtectedTarget,
            onClick: () => setConfirmAction({
              title: "تأكيد توليد كلمة سر جديدة",
              detail: `سيتم تغيير كلمة سر حساب ${u.username} وطرد جلسته الحالية. هل تريد المتابعة؟`,
              dangerLabel: "نعم، ولّد كلمة سر جديدة",
              onConfirm: () => handleResetPassword({ userId: u.id })
            }),
            className: "gold-cta",
            style: { width: "100%", padding: "9px 12px", borderRadius: 9, fontSize: "0.8rem", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }
          },
          /* @__PURE__ */ React.createElement(Icon.Key, { c: "var(--gold-btn-ink)", s: 14 }),
          /* @__PURE__ */ React.createElement("span", null, "توليد كلمة سر جديدة لهذا الحساب")
        )),
        activeDrawer === "notice" && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 10, padding: 11, borderRadius: 10, background: "var(--surface)", border: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            disabled: isBusy,
            onClick: () => {
              setNoticeDraftUser(u);
              setNoticeDraftTitle("تنبيه خاص من الإدارة");
              setNoticeDraftBody("");
            },
            className: "gold-cta",
            style: { width: "100%", padding: "9px 12px", borderRadius: 9, fontSize: "0.8rem", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }
          },
          /* @__PURE__ */ React.createElement(Icon.Send, { c: "var(--gold-btn-ink)", s: 14 }),
          /* @__PURE__ */ React.createElement("span", null, "فتح محرر الرسالة الخاصة في الإشعارات")
        )),
        activeDrawer === "security" && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 10, padding: 11, borderRadius: 10, background: "var(--surface)", border: "1px solid var(--line)", display: "flex", flexWrap: "wrap", gap: 6 } }, /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            disabled: isBusy,
            onClick: () => setConfirmAction({
              title: "تأكيد فك قفل الجهاز",
              detail: `سيسمح هذا الإجراء لحساب ${u.username} بتسجيل الدخول من جهاز جديد وإعادة ضبط ربط الجهاز الحالي.`,
              dangerLabel: "نعم، فك قفل الجهاز",
              onConfirm: () => handleResetDevice(u.id)
            }),
            className: "btn-prev-bar",
            style: { padding: "7px 11px", fontSize: "0.76rem" }
          },
          "فك قفل الجهاز"
        ), !isProtectedTarget && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            disabled: isBusy,
            onClick: () => setConfirmAction({
              title: "تأكيد طرد الجلسة النشطة",
              detail: `سيتم تسجيل خروج ${u.username} فوراً من الجهاز المفتوح حالياً.`,
              dangerLabel: "نعم، اطرد الجلسة الآن",
              onConfirm: () => handleKickSession(u.id)
            }),
            className: "btn-prev-bar",
            style: { padding: "7px 11px", fontSize: "0.76rem" }
          },
          "طرد من الجلسة الآن"
        ), /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            disabled: isBusy,
            onClick: () => setConfirmAction({
              title: u.is_banned ? "تأكيد رفع الحظر" : "تأكيد حظر الحساب",
              detail: u.is_banned ? `سيتم إلغاء الحظر عن حساب ${u.username} والسماح له بالدخول مجدداً.` : `سيتم حظر حساب ${u.username} وطرده نهائياً من التطبيق حتى تقوم برفع الحظر.`,
              dangerLabel: u.is_banned ? "نعم، ارفع الحظر" : "نعم، احظر الحساب الآن",
              onConfirm: () => handleToggleBan(u)
            }),
            className: "btn-prev-bar",
            style: { padding: "7px 11px", fontSize: "0.76rem", color: u.is_banned ? "var(--okc)" : "var(--badc)", display: "inline-flex", alignItems: "center", gap: 4 }
          },
          /* @__PURE__ */ React.createElement(Icon.Ban, { c: u.is_banned ? "var(--okc)" : "var(--badc)", s: 12 }),
          /* @__PURE__ */ React.createElement("span", null, u.is_banned ? "فك الحظر" : "حظر الحساب")
        ), isOwner && !u.is_owner && u.role === "admin" && /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            disabled: isBusy,
            onClick: () => setConfirmAction({
              title: "تأكيد سحب صلاحية الإشراف",
              detail: `سيتم سحب صلاحية الإدارة عن ${u.username} وإغلاق جلسته فوراً.`,
              dangerLabel: "نعم، اسحب الصلاحية",
              onConfirm: () => handleRevokeAdminRole(u)
            }),
            className: "btn-prev-bar",
            style: { padding: "7px 11px", fontSize: "0.76rem", color: "var(--gold)", borderColor: "var(--gold-border)" }
          },
          "سحب صلاحية الإشراف"
        ), /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            disabled: isBusy,
            onClick: () => setConfirmAction({
              title: "تأكيد الحذف النهائي للحساب",
              detail: `تحذير خطير: سيتم حذف حساب ${u.username} (المعرّف: ${u.friend_code || "---"}) نهائياً من التطبيق وقاعدة البيانات مع مسح جميع أجهزته ومدفوعاته وجلسته ولا يمكن التراجع.`,
              dangerLabel: "نعم، احذف الحساب نهائياً الآن",
              onConfirm: () => handleDeleteUser(u.id)
            }),
            className: "btn-prev-bar",
            style: { padding: "7px 11px", fontSize: "0.76rem", color: "var(--badc)", borderColor: "var(--badc)", display: "inline-flex", alignItems: "center", gap: 4 }
          },
          /* @__PURE__ */ React.createElement(Icon.Trash, { c: "var(--badc)", s: 12 }),
          /* @__PURE__ */ React.createElement("span", null, "حذف نهائي")
        )))
      );
    };
    return /* @__PURE__ */ React.createElement("div", { className: "overlay", dir: "rtl", onClick: onClose }, /* @__PURE__ */ React.createElement("div", { className: "admin-sheet", style: { direction: "rtl" }, onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("div", { className: "admin-topbar" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 11, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { width: 38, height: 38, borderRadius: 11, background: "var(--surface)", border: "1px solid var(--gold-border)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 } }, /* @__PURE__ */ React.createElement(Icon.Shield, { c: "var(--gold)", s: 19 })), /* @__PURE__ */ React.createElement("div", { style: { minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("h2", { style: { margin: 0, fontWeight: 900, fontSize: "1.06rem", color: "var(--ink)" } }, "وحدة تحكم الإدارة"), /* @__PURE__ */ React.createElement("span", { style: { fontSize: "0.7rem", fontWeight: 800, color: "var(--gold)", padding: "2px 8px", borderRadius: 6, background: "var(--surface)", border: "1px solid var(--gold-border)" } }, isOwner ? "المشرف الأعلى" : "مشرف مفوّض")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.74rem", color: "var(--muted)", fontWeight: 700, marginTop: 2 } }, "إدارة الأعضاء، الجلسات الحية، الاشتراكات، الأمان، والمساعد الذكي"))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 7, flexShrink: 0 } }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => loadDashboard(query), className: "btnI", "aria-label": "تحديث", title: "تحديث البيانات" }, /* @__PURE__ */ React.createElement("span", { className: loading ? "spin" : "", style: { display: "inline-flex" } }, /* @__PURE__ */ React.createElement(Icon.Refresh, { s: 16 }))), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onClose, className: "btnI", "aria-label": "إغلاق" }, /* @__PURE__ */ React.createElement(Icon.X, { s: 16 })))), /* @__PURE__ */ React.createElement("div", { className: "admin-shell" }, /* @__PURE__ */ React.createElement("aside", { className: "admin-sidebar" }, [
      { id: "users", label: "الأعضاء", count: users.length, I: Icon.Users },
      { id: "ai", label: "المساعد الذكي", I: Icon.Spark },
      { id: "payments", label: "طلبات الدفع", count: stats.pendingPayments || 0, highlightCount: (stats.pendingPayments || 0) > 0, I: Icon.Crown },
      { id: "announcements", label: "الإشعارات", I: Icon.Bell },
      { id: "security", label: "سجل الأمان", I: Icon.Shield },
      { id: "settings", label: "الإعدادات", I: Icon.Gear }
    ].map((tb) => {
      const active = tab === tb.id;
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: tb.id,
          type: "button",
          onClick: () => setTab(tb.id),
          className: `admin-nav-btn ${active ? "active" : ""}`
        },
        /* @__PURE__ */ React.createElement(tb.I, { c: active ? "var(--gold)" : "var(--muted)", s: 15 }),
        /* @__PURE__ */ React.createElement("span", { style: { flex: 1, textAlign: "start" } }, tb.label),
        typeof tb.count === "number" && tb.count > 0 && /* @__PURE__ */ React.createElement(
          "span",
          {
            className: "mono",
            style: {
              fontSize: "0.7rem",
              fontWeight: 900,
              padding: "1px 6px",
              borderRadius: 6,
              background: tb.highlightCount ? "var(--gold-soft)" : "var(--surface)",
              color: tb.highlightCount ? "var(--gold)" : "var(--muted)",
              border: "1px solid var(--line)"
            }
          },
          tb.count
        )
      );
    })), /* @__PURE__ */ React.createElement("main", { className: "admin-main" }, /* @__PURE__ */ React.createElement("div", { className: "admin-kpi-grid" }, [
      { lbl: "إجمالي الأعضاء", val: stats.totalUsers || 0, c: "var(--ink)", act: () => {
        setTab("users");
        setStatusFilter("all");
      }, active: tab === "users" && statusFilter === "all" },
      { lbl: "متصلون الآن", val: stats.activeNow || 0, c: "#22c55e", dot: true, act: () => {
        setTab("users");
        setStatusFilter("online");
      }, active: tab === "users" && statusFilter === "online" },
      { lbl: "حسابات مفعّلة", val: stats.paidUsers || 0, c: "var(--okc)", act: () => {
        setTab("users");
        setStatusFilter("paid");
      }, active: tab === "users" && statusFilter === "paid" },
      { lbl: "غير دافعين", val: stats.freeUsers || 0, c: "var(--muted)", act: () => {
        setTab("users");
        setStatusFilter("unpaid");
      }, active: tab === "users" && statusFilter === "unpaid" },
      { lbl: "حسابات محظورة", val: stats.bannedUsers || 0, c: "var(--badc)", act: () => {
        setTab("users");
        setStatusFilter("banned");
      }, active: tab === "users" && statusFilter === "banned" },
      { lbl: "طلبات معلقة", val: stats.pendingPayments || 0, c: "var(--gold)", act: () => setTab("payments"), active: tab === "payments" }
    ].map((st, idx) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: idx,
        type: "button",
        onClick: st.act,
        className: `admin-kpi-card ${st.active ? "active" : ""}`
      },
      /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" } }, /* @__PURE__ */ React.createElement("span", { style: { fontSize: "0.7rem", color: "var(--muted)", fontWeight: 800 } }, st.lbl), st.dot && /* @__PURE__ */ React.createElement("span", { style: { width: 7, height: 7, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px rgba(34,197,94,0.8)" } })),
      /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontWeight: 900, fontSize: "1.25rem", color: st.c, lineHeight: 1.2 } }, st.val)
    ))), err && /* @__PURE__ */ React.createElement("div", { style: { padding: 11, borderRadius: 11, background: "var(--badbg)", color: "var(--badc)", fontSize: "0.84rem", fontWeight: 800, marginBottom: 12 } }, err), okMsg && /* @__PURE__ */ React.createElement("div", { style: { padding: 11, borderRadius: 11, background: "var(--okbg)", color: "var(--okc)", fontSize: "0.84rem", fontWeight: 800, marginBottom: 12 } }, okMsg), noticeDraftUser && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 14, marginBottom: 12, borderColor: "var(--gold-border)", background: "var(--gold-soft)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.92rem", color: "var(--ink)" } }, "إرسال رسالة خاصة إلى: ", noticeDraftUser.username, " (المعرّف: ", noticeDraftUser.friend_code || "---", ")"), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setNoticeDraftUser(null), className: "btnI", style: { width: 28, height: 28 } }, /* @__PURE__ */ React.createElement(Icon.X, { s: 14 }))), /* @__PURE__ */ React.createElement(
      "input",
      {
        value: noticeDraftTitle,
        onChange: (e) => setNoticeDraftTitle(e.target.value),
        placeholder: "عنوان الرسالة...",
        className: "auth-input",
        style: { marginBottom: 8 }
      }
    ), /* @__PURE__ */ React.createElement(
      "textarea",
      {
        value: noticeDraftBody,
        onChange: (e) => setNoticeDraftBody(e.target.value),
        placeholder: "اكتب نص الرسالة الخاصة التي ستظهر في جرس الإشعارات لهذا الشخص وحده...",
        style: { width: "100%", minHeight: 75, padding: 10, borderRadius: 10, border: "1px solid var(--line)", background: "var(--card)", color: "var(--text)", marginBottom: 8 }
      }
    ), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        disabled: busyId === noticeDraftUser.id || !noticeDraftBody.trim(),
        onClick: () => handleSendDirectNotice({ userId: noticeDraftUser.id, title: noticeDraftTitle, body: noticeDraftBody }),
        className: "gold-cta",
        style: { flex: 1, padding: 9, borderRadius: 10, fontSize: "0.84rem" }
      },
      "إرسال الرسالة الخاصة الآن"
    ), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setNoticeDraftUser(null), className: "btn-prev-bar", style: { padding: "9px 14px", fontSize: "0.82rem" } }, "إلغاء"))), confirmAction && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 14, marginBottom: 12, borderColor: "var(--badc)", background: "var(--badbg)" } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.95rem", color: "var(--badc)", marginBottom: 6 } }, confirmAction.title), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.84rem", color: "var(--text)", lineHeight: 1.65, marginBottom: 10 } }, confirmAction.detail), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        disabled: Boolean(busyId),
        onClick: async () => {
          const fn = confirmAction.onConfirm;
          setConfirmAction(null);
          if (fn) await fn();
        },
        className: "auth-btn",
        style: { flex: 1, background: "var(--badc)", color: "#fff", padding: "9px 12px", fontSize: "0.84rem" }
      },
      confirmAction.dangerLabel || "نعم، تأكيد التنفيذ"
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => setConfirmAction(null),
        className: "btn-prev-bar",
        style: { padding: "9px 14px", fontSize: "0.82rem" }
      },
      "تراجع وإلغاء"
    ))), resetResult && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 12, padding: 12, borderRadius: 12, background: "var(--okbg)", border: "1px solid var(--okc)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.84rem", fontWeight: 900, color: "var(--okc)" } }, "الحساب: ", resetResult.username, " (المعرّف: ", resetResult.friendCode || "---", ") · كلمة السر الجديدة:", " ", /* @__PURE__ */ React.createElement("span", { dir: "ltr", className: "mono", style: { padding: "2px 8px", borderRadius: 6, background: "var(--card)", border: "1px solid var(--line)" } }, resetResult.newPassword)), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => {
          if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(resetResult.newPassword).then(() => {
              setPwCopied(true);
              setTimeout(() => setPwCopied(false), 2500);
            }).catch(() => {
            });
          }
        },
        className: "btnI",
        style: { height: 30, padding: "0 10px", fontSize: "0.76rem", width: "auto", gap: 5 }
      },
      /* @__PURE__ */ React.createElement(Icon.Copy, { s: 13 }),
      /* @__PURE__ */ React.createElement("span", null, pwCopied ? "تم النسخ" : "نسخ كلمة السر")
    )), loading ? /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center", padding: 28, color: "var(--muted)", fontWeight: 800 } }, "جاري تحميل البيانات...") : tab === "users" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("form", { onSubmit: (e) => {
      e.preventDefault();
      loadDashboard(query);
    }, style: { display: "flex", gap: 6, marginBottom: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { position: "relative", flex: 1 } }, /* @__PURE__ */ React.createElement(
      "input",
      {
        value: query,
        onChange: (e) => setQuery(e.target.value),
        placeholder: "ابحث بالاسم أو رقم ID الفريد...",
        className: "auth-input",
        style: { marginBottom: 0, width: "100%", padding: "10px 36px 10px 12px", fontSize: "0.88rem" }
      }
    ), /* @__PURE__ */ React.createElement("span", { style: { position: "absolute", right: 11, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", opacity: 0.65 } }, /* @__PURE__ */ React.createElement(Icon.Search, { c: "var(--muted)", s: 16 }))), /* @__PURE__ */ React.createElement("button", { type: "submit", className: "auth-btn btn-check-telc", style: { width: "auto", padding: "8px 14px", borderRadius: 10 } }, "بحث"), query && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => {
      setQuery("");
      loadDashboard("");
    }, className: "btn-prev-bar", style: { padding: "8px 11px", fontSize: "0.78rem", borderRadius: 10 } }, "مسح")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6, marginBottom: 10 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 5 } }, [
      { id: "all", label: `الكل (${users.length})` },
      { id: "online", label: `متصل الآن (${stats.activeNow || 0})` },
      { id: "paid", label: "مفعّل" },
      { id: "free_grant", label: "منحة" },
      { id: "unpaid", label: "مجاني" },
      { id: "banned", label: "محظور" }
    ].map((flt) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: flt.id,
        type: "button",
        onClick: () => setStatusFilter(flt.id),
        className: "btn-prev-bar",
        style: {
          padding: "5px 10px",
          borderRadius: 8,
          fontSize: "0.74rem",
          background: statusFilter === flt.id ? "var(--check-bg)" : "var(--surface)",
          color: statusFilter === flt.id ? "var(--check-ink)" : "var(--text)",
          borderColor: statusFilter === flt.id ? "var(--gold-border)" : "var(--line)"
        }
      },
      flt.label
    ))), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => setShowQuickPwBox((v) => !v),
        className: "btn-prev-bar",
        style: { padding: "5px 10px", borderRadius: 8, fontSize: "0.74rem", display: "inline-flex", alignItems: "center", gap: 4 }
      },
      /* @__PURE__ */ React.createElement(Icon.Key, { c: "var(--gold)", s: 13 }),
      /* @__PURE__ */ React.createElement("span", null, showQuickPwBox ? "إخفاء أداة كلمة السر" : "توليد كلمة سر بـ ID")
    )), showQuickPwBox && /* @__PURE__ */ React.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          if (!resetLookup.trim()) return;
          handleResetPassword({ friendCode: resetLookup.trim(), passwordOverride: customPw.trim() });
        },
        className: "card",
        style: { padding: 12, marginBottom: 10, background: "var(--surface)" }
      },
      /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.84rem", marginBottom: 6 } }, "توليد كلمة سر جديدة فورية بالمعرّف الرقمي أو الاسم:"),
      /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 8 } }, /* @__PURE__ */ React.createElement(
        "input",
        {
          value: resetLookup,
          onChange: (e) => setResetLookup(e.target.value),
          placeholder: "المعرّف الرقمي أو اسم الحساب",
          className: "auth-input",
          style: { marginBottom: 0, padding: "8px 10px", fontSize: "0.8rem" }
        }
      ), /* @__PURE__ */ React.createElement(
        "input",
        {
          value: customPw,
          onChange: (e) => setCustomPw(e.target.value),
          placeholder: "كلمة سر مخصصة (اختياري)",
          className: "auth-input",
          style: { marginBottom: 0, padding: "8px 10px", fontSize: "0.8rem" }
        }
      )),
      /* @__PURE__ */ React.createElement("button", { type: "submit", disabled: busyId === "pw_gen" || !resetLookup.trim(), className: "gold-cta", style: { width: "100%", padding: "8px 12px", borderRadius: 9, fontSize: "0.8rem" } }, busyId === "pw_gen" ? "جاري التوليد..." : "توليد كلمة سر جديدة الآن")
    ), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 9 } }, filteredUsers.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 20, textAlign: "center", color: "var(--muted)" } }, "لا توجد حسابات مطابقة لهذا البحث أو التصفية.") : filteredUsers.map(renderUserCard))) : tab === "ai" ? /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 12 } }, /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 14, marginBottom: 0, background: "var(--surface)", borderColor: "var(--gold-border)" } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.96rem", color: "var(--ink)", marginBottom: 6, display: "flex", alignItems: "center", gap: 7 } }, /* @__PURE__ */ React.createElement(Icon.Spark, { c: "var(--gold)", s: 18 }), /* @__PURE__ */ React.createElement("span", null, "المساعد الذكي لإدارة الأعضاء والقاعدة")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.65, marginBottom: 10 } }, "اكتب أي طلب بالعربية أو الدارجة (بحث بالاسم أو ID، تفعيل مجاني، حظر، إشعار خاص، أو إحصائيات)."), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 } }, [
      "اعرض المتصلين الآن في التطبيق",
      "اعرض لي جميع الحسابات غير الدافعة والمجانية",
      "أعطني ملخصاً عن المسجلين والمدفوعين",
      "نظّف جميع الاشتراكات المنتهية صلاحيتها"
    ].map((qTxt, idx) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: idx,
        type: "button",
        onClick: () => runAdminAiCommand(qTxt),
        className: "btn-prev-bar",
        style: { padding: "6px 10px", fontSize: "0.74rem", borderRadius: 8 }
      },
      qTxt
    ))), /* @__PURE__ */ React.createElement("form", { onSubmit: (e) => {
      e.preventDefault();
      runAdminAiCommand();
    }, style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement(
      "input",
      {
        value: aiInput,
        onChange: (e) => setAiInput(e.target.value),
        placeholder: "مثال: امنح يحيى 30 يوماً مجاناً، أو ابحث عن ID...",
        className: "auth-input",
        style: { marginBottom: 0, flex: 1, padding: "10px 12px" }
      }
    ), /* @__PURE__ */ React.createElement("button", { type: "submit", disabled: aiBusy || !aiInput.trim(), className: "gold-cta", style: { padding: "10px 18px", borderRadius: 11, fontSize: "0.84rem" } }, aiBusy ? "جاري التحليل..." : "تنفيذ"))), aiError && /* @__PURE__ */ React.createElement("div", { style: { padding: 12, borderRadius: 11, background: "var(--badbg)", color: "var(--badc)", fontSize: "0.84rem", fontWeight: 800, lineHeight: 1.6, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("span", null, aiError), aiInput.trim() && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => runAdminAiCommand(), className: "btn-prev-bar", style: { padding: "5px 10px", fontSize: "0.76rem" } }, "إعادة المحاولة")), aiResponse && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 10 } }, /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 14, marginBottom: 0, borderColor: "var(--gold-border)" } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.86rem", color: "var(--gold)", marginBottom: 6 } }, "جواب المساعد الذكي:"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.9rem", lineHeight: 1.75, color: "var(--text)" } }, aiResponse.replyArabic)), aiResponse.proposedAction && aiResponse.proposedAction.actionType !== "NONE" && aiResponse.proposedAction.actionType !== "FILTER_USERS" && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 14, marginBottom: 0, borderColor: "var(--okc)", background: "var(--okbg)" } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.9rem", color: "var(--okc)", marginBottom: 6 } }, "أمر قاعدة البيانات الجاهز للتنفيذ:"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.86rem", color: "var(--text)", lineHeight: 1.65, marginBottom: 10 } }, aiResponse.proposedAction.confirmationArabic), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: executeAiProposedAction,
        className: "auth-btn btn-check-telc",
        style: { flex: 1, padding: "10px 14px", fontSize: "0.84rem" }
      },
      "تنفيذ الأمر الآن في قاعدة البيانات"
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => setAiResponse((prev) => prev ? { ...prev, proposedAction: { ...prev.proposedAction, actionType: "NONE" } } : null),
        className: "btn-prev-bar",
        style: { padding: "10px 14px", fontSize: "0.82rem" }
      },
      "إلغاء"
    ))), aiMatchedUsers.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.86rem", color: "var(--ink)" } }, "الحسابات المطابقة (", aiMatchedUsers.length, "):"), aiMatchedUsers.map(renderUserCard)))) : tab === "payments" ? /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 4 } }, [
      { id: "all", label: `الكل (${payments.length})` },
      { id: "pending", label: "قيد المراجعة" },
      { id: "completed", label: "مؤكد ومفعّل" },
      { id: "rejected", label: "مرفوض" }
    ].map((pf) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: pf.id,
        type: "button",
        onClick: () => setPayFilter(pf.id),
        className: "btn-prev-bar",
        style: {
          padding: "6px 11px",
          fontSize: "0.76rem",
          background: payFilter === pf.id ? "var(--check-bg)" : "var(--surface)",
          color: payFilter === pf.id ? "var(--check-ink)" : "var(--text)",
          borderColor: payFilter === pf.id ? "var(--gold-border)" : "var(--line)"
        }
      },
      pf.label
    ))), payments.filter((p) => payFilter === "all" || p.status === payFilter).length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 20, textAlign: "center", color: "var(--muted)" } }, "لا توجد طلبات دفع مطابقة حالياً.") : payments.filter((p) => payFilter === "all" || p.status === payFilter).map((p) => {
      const isBusy = busyId === p.id;
      const statusAr = p.status === "completed" ? "مؤكد ومفعّل" : p.status === "pending" ? "قيد المراجعة" : "مرفوض";
      return /* @__PURE__ */ React.createElement("div", { key: p.id, className: "card", style: { padding: 13, marginBottom: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 } }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 900 } }, p.username, " (المعرّف: ", p.friend_code || "---", ")"), /* @__PURE__ */ React.createElement("span", { style: { fontSize: "0.76rem", fontWeight: 900, color: p.status === "completed" ? "var(--okc)" : p.status === "pending" ? "var(--gold)" : "var(--badc)" } }, statusAr)), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.8rem", color: "var(--muted)", marginBottom: 8 } }, translatePlanAr(p.plan_type), " · ", p.amount, " درهم · ", p.notes || "طلب اشتراك"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" } }, p.status === "pending" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("button", { disabled: isBusy, onClick: () => handlePaymentAction(p.id, "approve_payment"), className: "gold-cta", style: { flex: 1, padding: 8, borderRadius: 8, fontSize: "0.78rem" } }, "قبول وتفعيل الاشتراك"), /* @__PURE__ */ React.createElement("button", { disabled: isBusy, onClick: () => handlePaymentAction(p.id, "reject_payment"), className: "btn-prev-bar", style: { flex: 1, padding: 8, fontSize: "0.78rem", color: "var(--badc)" } }, "رفض الطلب")), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          disabled: isBusy,
          onClick: () => setConfirmAction({
            title: "تأكيد حذف سجل الدفع",
            detail: `هل تريد حذف هذا السجل المالي الخاص بالحساب ${p.username}؟`,
            dangerLabel: "نعم، احذف السجل",
            onConfirm: () => handlePaymentAction(p.id, "delete_payment")
          }),
          className: "btn-prev-bar",
          style: { padding: "7px 11px", fontSize: "0.75rem", color: "var(--badc)" }
        },
        "حذف السجل"
      )));
    })) : tab === "announcements" ? /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 12 } }, /* @__PURE__ */ React.createElement("form", { onSubmit: handleAddAnnouncement, className: "card", style: { padding: 14, marginBottom: 0, borderColor: "var(--gold-border)" } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.96rem", marginBottom: 4, color: "var(--ink)" } }, "نشر إشعار عام يظهر في جرس جميع المستخدمين"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.78rem", color: "var(--muted)", marginBottom: 10 } }, "أي إشعار تكتبه هنا سيصل فوراً إلى أيقونة الجرس داخل التطبيق لدى جميع الحسابات."), /* @__PURE__ */ React.createElement(
      "input",
      {
        value: annTitle,
        onChange: (e) => setAnnTitle(e.target.value),
        placeholder: "عنوان الإشعار العام (مثال: تحديث مهم أو إضافة دروس جديدة)",
        className: "auth-input"
      }
    ), /* @__PURE__ */ React.createElement(
      "select",
      {
        value: annLevel,
        onChange: (e) => setAnnLevel(e.target.value),
        className: "auth-input"
      },
      /* @__PURE__ */ React.createElement("option", { value: "ALL" }, "جميع المستويات"),
      /* @__PURE__ */ React.createElement("option", { value: "B1" }, "المستوى الأول فقط"),
      /* @__PURE__ */ React.createElement("option", { value: "B2" }, "المستوى الثاني فقط")
    ), /* @__PURE__ */ React.createElement(
      "textarea",
      {
        value: annBody,
        onChange: (e) => setAnnBody(e.target.value),
        placeholder: "اكتب نص الإشعار الذي سيظهر لجميع المستخدمين في الجرس...",
        style: { width: "100%", minHeight: 82, padding: 12, borderRadius: 12, border: "1px solid var(--line)", background: "var(--surface)", color: "var(--text)", marginBottom: 10 }
      }
    ), /* @__PURE__ */ React.createElement("button", { type: "submit", disabled: busyId === "announcements_save", className: "auth-btn btn-check-telc" }, /* @__PURE__ */ React.createElement(Icon.Send, { c: "var(--check-ink)", s: 16 }), /* @__PURE__ */ React.createElement("span", null, busyId === "announcements_save" ? "جاري النشر..." : "نشر الإشعار في جرس الجميع الآن"))), /* @__PURE__ */ React.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          if (!directTarget.trim() || !directBody.trim()) return;
          handleSendDirectNotice({ friendCode: directTarget.trim(), title: directTitle.trim(), body: directBody.trim() });
        },
        className: "card",
        style: { padding: 14, marginBottom: 0 }
      },
      /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.94rem", marginBottom: 8, color: "var(--ink)" } }, "إرسال رسالة خاصة إلى شخص محدد في جرس الإشعارات"),
      /* @__PURE__ */ React.createElement(
        "input",
        {
          value: directTarget,
          onChange: (e) => setDirectTarget(e.target.value),
          placeholder: "المعرّف الرقمي أو اسم الحساب",
          className: "auth-input"
        }
      ),
      /* @__PURE__ */ React.createElement(
        "input",
        {
          value: directTitle,
          onChange: (e) => setDirectTitle(e.target.value),
          placeholder: "عنوان الرسالة الخاصة (مثال: تم تفعيل اشتراكك)",
          className: "auth-input"
        }
      ),
      /* @__PURE__ */ React.createElement(
        "textarea",
        {
          value: directBody,
          onChange: (e) => setDirectBody(e.target.value),
          placeholder: "محتوى الرسالة التي سيراها هذا المستخدم وحده في الجرس...",
          style: { width: "100%", minHeight: 75, padding: 12, borderRadius: 12, border: "1px solid var(--line)", background: "var(--surface)", color: "var(--text)", marginBottom: 10 }
        }
      ),
      /* @__PURE__ */ React.createElement("button", { type: "submit", disabled: busyId === "direct_notice", className: "gold-cta", style: { width: "100%", padding: 11, borderRadius: 11, fontSize: "0.86rem" } }, "إرسال الرسالة الخاصة الآن")
    ), directNotices.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.86rem", color: "var(--ink)" } }, "آخر الرسائل الخاصة المرسلة (", directNotices.length, "):"), directNotices.map((dn) => /* @__PURE__ */ React.createElement("div", { key: dn.id, className: "card", style: { padding: 11, marginBottom: 0, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.86rem" } }, "إلى: ", dn.username, " (", dn.friend_code || "---", ") · ", dn.title), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.8rem", color: "var(--muted)", marginTop: 2 } }, dn.body)), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => handleDeleteDirectNotice(dn.id), className: "btnI", style: { width: 28, height: 28, color: "var(--badc)", flexShrink: 0 } }, /* @__PURE__ */ React.createElement(Icon.Trash, { c: "var(--badc)", s: 13 }))))), announcements.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.86rem", color: "var(--ink)" } }, "الإعلانات العامة الحالية (", announcements.length, "):"), announcements.map((a, idx) => /* @__PURE__ */ React.createElement("div", { key: a.id || idx, className: "card", style: { padding: 12, marginBottom: 0, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 } }, /* @__PURE__ */ React.createElement("div", { style: { minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.9rem" } }, a.title, " (", a.level === "B1" ? "المستوى الأول" : a.level === "B2" ? "المستوى الثاني" : "الجميع", ")"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.8rem", color: "var(--muted)", marginTop: 2 } }, a.body)), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => persistAnnouncements(announcements.filter((_, i) => i !== idx)),
        className: "btnI",
        style: { width: 30, height: 30, color: "var(--badc)", flexShrink: 0 }
      },
      /* @__PURE__ */ React.createElement(Icon.X, { c: "var(--badc)", s: 14 })
    ))))) : tab === "security" ? /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 14, marginBottom: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.92rem", marginBottom: 10 } }, "سجل الأمان والعمليات الحساسة (", securityLogs.length, ")"), securityLogs.length === 0 ? /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.82rem", color: "var(--muted)" } }, "لا توجد أحداث أمنية مسجلة حتى الآن.") : /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } }, securityLogs.map((lg, i) => /* @__PURE__ */ React.createElement("div", { key: lg.id || i, style: { padding: 10, borderRadius: 10, background: "var(--surface)", border: "1px solid var(--line)", fontSize: "0.78rem" } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, color: lg.event_type === "reserved_admin_impersonation_blocked" || lg.event_type === "sub_admin_blocked_owner_probe" ? "var(--badc)" : lg.event_type === "sub_admin_activity" ? "var(--gold)" : "var(--ink)" } }, translateEventAr(lg.event_type), " · ", lg.username || lg.details?.actor || "مجهول"), lg.details?.summary && /* @__PURE__ */ React.createElement("div", { style: { color: "var(--text)", marginTop: 4, fontSize: "0.78rem", lineHeight: 1.55 } }, lg.details.summary), /* @__PURE__ */ React.createElement("div", { className: "mono", dir: "ltr", style: { color: "var(--muted)", marginTop: 3, fontSize: "0.74rem" } }, lg.created_at?.slice(0, 19).replace("T", " ")))))) : /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 12 } }, /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 14, marginBottom: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.92rem", marginBottom: 6 } }, "ملخص العائدات والصلاحيات الجماعية"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.84rem", color: "var(--okc)", fontWeight: 900, marginBottom: 10 } }, "إجمالي المدفوعات المؤكدة: ", stats.totalRevenueMad || 0, " درهم"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        disabled: busyId === "expire_overdue",
        onClick: () => setConfirmAction({
          title: "تأكيد تصفية الاشتراكات المنتهية",
          detail: "سيتم إغلاق جميع الاشتراكات التي تجاوزت تاريخ انتهائها وتحويل أصحابها إلى حساب مجاني.",
          dangerLabel: "نعم، نفّذ التصفية الآن",
          onConfirm: () => handleBulkOp("expire_overdue")
        }),
        className: "btn-prev-bar",
        style: { flex: 1, padding: "10px 12px", fontSize: "0.8rem" }
      },
      "تصفية وإغلاق الاشتراكات المنتهية صلاحيتها"
    ), isOwner && /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        disabled: busyId === "kick_all_non_admin",
        onClick: () => setConfirmAction({
          title: "تحذير: إغلاق جميع الجلسات المفتوحة",
          detail: "سيتم تسجيل خروج جميع الأعضاء العاديين المتصلين حالياً فوراً ما عدا حسابات الإدارة.",
          dangerLabel: "نعم، أغلق جميع الجلسات الآن",
          onConfirm: () => handleBulkOp("kick_all_non_admin")
        }),
        className: "btn-prev-bar",
        style: { flex: 1, padding: "10px 12px", fontSize: "0.8rem", color: "var(--badc)", borderColor: "var(--badc)" }
      },
      "إغلاق جميع جلسات الأعضاء العاديين فوراً"
    ))), isOwner && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("form", { onSubmit: handleSaveTrialSettings, className: "card", style: { padding: 14, marginBottom: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.92rem", marginBottom: 10 } }, "ضبط مدة التجربة المجانية للحسابات الجديدة (بالأيام)"), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { style: { fontSize: "0.78rem", color: "var(--muted)", fontWeight: 800 } }, "أيام التجربة في فترة الانطلاق"), /* @__PURE__ */ React.createElement("input", { type: "number", min: "1", max: "90", value: promoDays, onChange: (e) => setPromoDays(e.target.value), className: "auth-input", style: { marginBottom: 0, marginTop: 4 } })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { style: { fontSize: "0.78rem", color: "var(--muted)", fontWeight: 800 } }, "أيام التجربة الاعتيادية"), /* @__PURE__ */ React.createElement("input", { type: "number", min: "1", max: "30", value: standardDays, onChange: (e) => setStandardDays(e.target.value), className: "auth-input", style: { marginBottom: 0, marginTop: 4 } }))), /* @__PURE__ */ React.createElement("button", { type: "submit", disabled: busyId === "trial_settings", className: "gold-cta", style: { width: "100%", padding: "10px 14px", borderRadius: 11, fontSize: "0.84rem" } }, "حفظ مدة التجربة المجانية")), /* @__PURE__ */ React.createElement("form", { onSubmit: handleSavePricing, className: "card", style: { padding: 14, marginBottom: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.92rem", marginBottom: 10 } }, "تعديل أسعار الباقات (بالدرهم المغربي)"), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { style: { fontSize: "0.78rem", color: "var(--muted)", fontWeight: 800 } }, "سعر باقة 15 يوماً"), /* @__PURE__ */ React.createElement("input", { type: "number", value: price15, onChange: (e) => setPrice15(e.target.value), className: "auth-input", style: { marginBottom: 0, marginTop: 4 } })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { style: { fontSize: "0.78rem", color: "var(--muted)", fontWeight: 800 } }, "سعر الباقة الشهرية (30 يوماً)"), /* @__PURE__ */ React.createElement("input", { type: "number", value: price30, onChange: (e) => setPrice30(e.target.value), className: "auth-input", style: { marginBottom: 0, marginTop: 4 } }))), /* @__PURE__ */ React.createElement("button", { type: "submit", className: "auth-btn btn-check-telc" }, "حفظ الأسعار الجديدة"))))))));
  }
  function UpgradeModal({ env, userLang, pricing, billingStatus, onHuaweiPay, onPwaPay, onClose }) {
    return /* @__PURE__ */ React.createElement("div", { className: "overlay", onClick: onClose }, /* @__PURE__ */ React.createElement("div", { className: "sheet", onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement(Icon.Crown, { c: "var(--gold)", s: 22 }), /* @__PURE__ */ React.createElement("h2", { style: { margin: 0, fontWeight: 900, fontSize: "1.18rem" } }, t("upgrade_gold", userLang))), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onClose, className: "btnI" }, /* @__PURE__ */ React.createElement(Icon.X, null))), /* @__PURE__ */ React.createElement("p", { style: { color: "var(--muted)", fontSize: "0.88rem", lineHeight: 1.65, marginBottom: 16 } }, t("locked_desc", userLang)), billingStatus && /* @__PURE__ */ React.createElement("div", { style: { padding: 10, borderRadius: 10, background: "var(--gold-soft)", color: "var(--gold)", border: "1px solid var(--gold-border)", fontWeight: 800, fontSize: "0.84rem", marginBottom: 12 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: billingStatus, lang: userLang })), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr", gap: 10 } }, /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 16, marginBottom: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 } }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 900 } }, t("plan_15", userLang)), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontWeight: 900, color: "var(--ink)" } }, pricing["15_days_mad"] || 30, " MAD")), env.isCapacitor ? /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => onHuaweiPay("15_days"), className: "gold-cta", style: { width: "100%", padding: 11, borderRadius: 11 } }, t("pay_huawei", userLang)) : /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => onPwaPay("15_days"), className: "auth-btn" }, t("pay_whatsapp", userLang))), /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 16, marginBottom: 0, borderColor: "var(--gold-border)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 } }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 900 } }, t("plan_30", userLang)), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontWeight: 900, color: "var(--red)" } }, pricing.monthly_mad || 50, " MAD")), env.isCapacitor ? /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => onHuaweiPay("monthly"), className: "gold-cta", style: { width: "100%", padding: 11, borderRadius: 11 } }, t("pay_huawei", userLang)) : /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => onPwaPay("monthly"), className: "auth-btn gold-cta", style: { flex: 2 } }, t("pay_whatsapp", userLang)), /* @__PURE__ */ React.createElement(
      "a",
      {
        href: PAYPAL_ME_URL,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "auth-btn secondary",
        style: { flex: 1, textDecoration: "none" }
      },
      "PayPal"
    ))))));
  }
  function SettingsModal({ env, user, profile, userLang, level, onChangeLevel, appScale, onChangeScale, accessBadgeText, onChangeLang, onOpenAdmin, onOpenAuth, onUpgrade, onLogout, onClose }) {
    const [installNote, setInstallNote] = useState("");
    const progress = useProgressState();
    const [remEnabled, setRemEnabled] = useState(() => progress.remindersEnabled !== false);
    const [remStatus, setRemStatus] = useState("");
    const [reportSection, setReportSection] = useState("");
    const [reportText, setReportText] = useState("");
    const [reportNotice, setReportNotice] = useState("");
    const handleSendWhatsAppReport = (e) => {
      e.preventDefault();
      const issue = reportText.trim();
      if (!issue) return;
      const uname = profile?.username || user?.username || "زائر";
      const uidCode = profile?.friend_code ? ` (ID: ${profile.friend_code})` : "";
      const secLine = reportSection.trim() ? `
القسم/الدرس: ${reportSection.trim()}` : "";
      const msg = `تبليغ عن مشكلة في تطبيق Deutshflix
المستخدم: ${uname}${uidCode}
المستوى: ${level || "B1"}${secLine}
تفاصيل المشكلة:
${issue}`;
      openWhatsApp(msg);
      setReportText("");
      setReportSection("");
      setReportNotice("تم فتح واتساب لإرسال البلاغ للإدارة بنجاح.");
      setTimeout(() => setReportNotice(""), 3500);
    };
    useEffect(() => {
      setRemEnabled(progress.remindersEnabled !== false);
    }, [progress.remindersEnabled]);
    const toggleDailySystemReminder = async () => {
      const next = !remEnabled;
      const store = readProgressStore();
      store.remindersEnabled = next;
      writeProgressStore(store);
      setRemEnabled(next);
      await syncReminderStateToSw(store, userLang);
      if (next) {
        await scheduleDailySystemReminder(userLang);
        const ok = await triggerPhoneStudyNotification(userLang, true);
        setRemStatus(ok ? t("daily_reminder_on", userLang) : t("enable_reminders", userLang));
      } else {
        try {
          if (window.Capacitor?.Plugins?.LocalNotifications) {
            await window.Capacitor.Plugins.LocalNotifications.cancel({ notifications: [{ id: 77001 }, { id: 77002 }] });
          }
        } catch {
        }
        setRemStatus(t("daily_reminder_off", userLang));
      }
      setTimeout(() => setRemStatus(""), 3200);
    };
    const handleTestPhoneNotification = async () => {
      const ok = await triggerPhoneStudyNotification(userLang, true);
      setRemStatus(ok ? t("daily_reminder_on", userLang) : t("enable_reminders", userLang));
      setTimeout(() => setRemStatus(""), 3500);
    };
    const daysLeft = useMemo(() => {
      const dt = profile?.paid_until || profile?.trial_ends_at;
      if (!dt) return null;
      const diff = new Date(dt).getTime() - Date.now();
      return Math.max(0, Math.ceil(diff / 864e5));
    }, [profile]);
    const scalePct = Math.round((appScale || 1) * 100);
    return /* @__PURE__ */ React.createElement("div", { className: "overlay", onClick: onClose }, /* @__PURE__ */ React.createElement("div", { className: "sheet", style: { maxHeight: "88vh", overflowY: "auto" }, onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 } }, /* @__PURE__ */ React.createElement("h2", { style: { margin: 0, fontWeight: 900, fontSize: "1.15rem" } }, t("settings", userLang)), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onClose, className: "btnI" }, /* @__PURE__ */ React.createElement(Icon.X, null))), /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement("div", { style: { minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "1.05rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, profile?.username || user?.username || t("guest_badge", userLang)), profile?.friend_code && !user?.isGuest && /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => {
          if (navigator.clipboard?.writeText) navigator.clipboard.writeText(String(profile.friend_code)).catch(() => {
          });
        },
        className: "mono",
        style: { padding: "2px 8px", borderRadius: 7, background: "var(--surface)", border: "1px solid var(--line)", fontSize: "0.76rem", fontWeight: 900, color: "var(--ink)", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4 }
      },
      /* @__PURE__ */ React.createElement("span", null, "ID: ", profile.friend_code),
      /* @__PURE__ */ React.createElement(Icon.Copy, { s: 11, c: "var(--muted)" })
    )), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.82rem", color: "var(--red)", fontWeight: 800, marginTop: 2 } }, accessBadgeText, daysLeft !== null ? ` · ${t("days_left", userLang)}: ${daysLeft}` : "")), profile?.role === "admin" && !user?.isGuest && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => {
      onClose();
      onOpenAdmin();
    }, className: "gold-cta", style: { padding: "7px 12px", borderRadius: 10, fontSize: "0.8rem", display: "flex", alignItems: "center", gap: 5, flexShrink: 0 } }, /* @__PURE__ */ React.createElement(Icon.Shield, { c: "var(--gold-btn-ink)", s: 15 }), /* @__PURE__ */ React.createElement("span", null, t("admin_panel", userLang)))), !env?.isInstalled && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 12 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.86rem", color: "var(--ink)", marginBottom: 8, display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement(Icon.Download, { c: "var(--gold)", s: 15 }), /* @__PURE__ */ React.createElement("span", null, t("install_title", userLang))), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => triggerDirectPlatformInstall("android", userLang, setInstallNote),
        className: "btn-prev-bar",
        style: { padding: "8px 6px", fontSize: "0.74rem", display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }
      },
      /* @__PURE__ */ React.createElement(Icon.Android, { c: "var(--ink)", s: 15 }),
      /* @__PURE__ */ React.createElement("span", null, "Android")
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => triggerDirectPlatformInstall("ios", userLang, setInstallNote),
        className: "btn-prev-bar",
        style: { padding: "8px 6px", fontSize: "0.74rem", display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }
      },
      /* @__PURE__ */ React.createElement(Icon.Apple, { c: "var(--ink)", s: 15 }),
      /* @__PURE__ */ React.createElement("span", null, "iPhone")
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => triggerDirectPlatformInstall("windows", userLang, setInstallNote),
        className: "btn-prev-bar",
        style: { padding: "8px 6px", fontSize: "0.74rem", display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }
      },
      /* @__PURE__ */ React.createElement(Icon.Windows, { c: "var(--ink)", s: 14 }),
      /* @__PURE__ */ React.createElement("span", null, "Windows")
    )), installNote && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 7, fontSize: "0.74rem", fontWeight: 800, color: "var(--okc)", textAlign: "center" } }, installNote)), /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 13 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 6 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.88rem", color: "var(--ink)" } }, t("daily_reminder_title", userLang)), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: toggleDailySystemReminder,
        style: {
          padding: "4px 10px",
          borderRadius: 8,
          fontSize: "0.74rem",
          fontWeight: 900,
          cursor: "pointer",
          background: remEnabled ? "var(--okbg)" : "var(--surface)",
          color: remEnabled ? "var(--okc)" : "var(--muted)",
          border: `1.5px solid ${remEnabled ? "var(--okc)" : "var(--line)"}`
        }
      },
      remEnabled ? t("daily_reminder_on", userLang) : t("daily_reminder_off", userLang)
    )), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.78rem", color: "var(--muted)", lineHeight: 1.55, marginBottom: 9 } }, t("daily_reminder_desc", userLang)), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: handleTestPhoneNotification,
        className: "auth-btn secondary",
        style: { padding: "8px 12px", fontSize: "0.78rem" }
      },
      /* @__PURE__ */ React.createElement(Icon.Phone, { c: "var(--text)", s: 14 }),
      /* @__PURE__ */ React.createElement("span", null, t("test_reminder", userLang))
    ), remStatus && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 7, fontSize: "0.76rem", fontWeight: 800, color: "var(--okc)", textAlign: "center" } }, remStatus)), onChangeLevel && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 12, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 900, fontSize: "0.88rem" } }, t("level_label", userLang)), /* @__PURE__ */ React.createElement(LevelSwitcher, { level, onChange: onChangeLevel })), onChangeScale && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 13 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, gap: 8 } }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 900, fontSize: "0.88rem" } }, t("display_zoom_label", userLang)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontSize: "0.82rem", fontWeight: 900, color: "var(--red)", background: "var(--red-soft)", padding: "2px 8px", borderRadius: 7 } }, scalePct, "%"), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => onChangeScale(1),
        style: { padding: "3px 8px", borderRadius: 7, border: "1px solid var(--line)", background: "var(--surface)", color: "var(--text)", fontSize: "0.72rem", fontWeight: 800, cursor: "pointer" }
      },
      t("zoom_reset", userLang)
    ))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => onChangeScale(Math.max(0.85, Number(((appScale || 1) - 0.05).toFixed(2)))),
        className: "btnI",
        style: { width: 34, height: 34, fontWeight: 900, fontSize: "1.05rem", flexShrink: 0 },
        "aria-label": "Zoom out"
      },
      "-"
    ), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "range",
        min: "0.85",
        max: "1.30",
        step: "0.05",
        value: appScale || 1,
        onChange: (e) => onChangeScale(parseFloat(e.target.value)),
        style: { flex: 1, accentColor: "var(--red)", cursor: "pointer" }
      }
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => onChangeScale(Math.min(1.3, Number(((appScale || 1) + 0.05).toFixed(2)))),
        className: "btnI",
        style: { width: 34, height: 34, fontWeight: 900, fontSize: "1.05rem", flexShrink: 0 },
        "aria-label": "Zoom in"
      },
      "+"
    ))), (!user || user?.isGuest) && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => {
      onClose();
      onOpenAuth();
    }, className: "auth-btn", style: { marginBottom: 12 } }, /* @__PURE__ */ React.createElement(Icon.Shield, { c: "var(--primary-ink)", s: 17 }), /* @__PURE__ */ React.createElement("span", null, t("account_login_btn", userLang))), user && !user.isGuest && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => {
      onClose();
      onUpgrade();
    }, className: "gold-cta", style: { width: "100%", padding: 11, borderRadius: 12, marginBottom: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 7 } }, /* @__PURE__ */ React.createElement(Icon.Crown, { c: "var(--gold-btn-ink)", s: 17 }), /* @__PURE__ */ React.createElement("span", null, t("upgrade_gold", userLang))), /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.88rem", marginBottom: 8 } }, t("change_lang", userLang)), /* @__PURE__ */ React.createElement("div", { className: "lang-grid", style: { marginBottom: 16 } }, LANGS.map((l) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: l.c,
        type: "button",
        onClick: () => onChangeLang(l.c),
        className: `lang-btn ${userLang === l.c ? "active" : ""}`,
        style: { padding: "9px 10px" }
      },
      /* @__PURE__ */ React.createElement("span", { className: "letter", style: { width: 24, height: 24, fontSize: "0.68rem", borderColor: userLang === l.c ? "var(--primary)" : "var(--line)", color: userLang === l.c ? "var(--ink)" : "var(--muted)" } }, l.code),
      /* @__PURE__ */ React.createElement("span", { style: { fontSize: "0.82rem" } }, l.n)
    ))), /* @__PURE__ */ React.createElement("form", { onSubmit: handleSendWhatsAppReport, className: "card", style: { padding: 13, marginBottom: 14, borderColor: "var(--gold-border)" } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.88rem", color: "var(--ink)", marginBottom: 4, display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement(Icon.PhoneCall, { c: "var(--okc)", s: 15 }), /* @__PURE__ */ React.createElement("span", null, t("report_issue_title", userLang))), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.76rem", color: "var(--muted)", lineHeight: 1.55, marginBottom: 9 } }, t("report_issue_desc", userLang)), /* @__PURE__ */ React.createElement(
      "input",
      {
        value: reportSection,
        onChange: (e) => setReportSection(e.target.value),
        placeholder: t("report_issue_section_ph", userLang),
        className: "auth-input",
        style: { marginBottom: 8, padding: "8px 10px", fontSize: "0.8rem" }
      }
    ), /* @__PURE__ */ React.createElement(
      "textarea",
      {
        value: reportText,
        onChange: (e) => setReportText(e.target.value),
        placeholder: t("report_issue_ph", userLang),
        style: { width: "100%", minHeight: 68, padding: 10, borderRadius: 10, border: "1px solid var(--line)", background: "var(--surface)", color: "var(--text)", fontSize: "0.82rem", marginBottom: 8 }
      }
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "submit",
        disabled: !reportText.trim(),
        className: "auth-btn btn-check-telc",
        style: { padding: "9px 12px", fontSize: "0.8rem", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }
      },
      /* @__PURE__ */ React.createElement(Icon.Send, { c: "var(--check-ink)", s: 14 }),
      /* @__PURE__ */ React.createElement("span", null, t("report_issue_btn", userLang))
    ), reportNotice && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 7, fontSize: "0.75rem", fontWeight: 800, color: "var(--okc)", textAlign: "center" } }, reportNotice)), user && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => {
      onClose();
      onLogout();
    }, className: "auth-btn secondary", style: { color: "var(--badc)", borderColor: "var(--badc)" } }, /* @__PURE__ */ React.createElement(Icon.LogOut, { c: "var(--badc)", s: 17 }), /* @__PURE__ */ React.createElement("span", null, t("logout", userLang)))));
  }
  function App() {
    const env = useMemo(() => detectPlatformEnv(), []);
    const [isReady, setIsReady] = useState(false);
    const [showAuthScreen, setShowAuthScreen] = useState(false);
    const [userLang, setUserLang] = useState(() => detectInitialLang());
    const [langPicked, setLangPicked] = useState(() => Boolean(localStorage.getItem("tz_lang")));
    const [user, setUser] = useState(null);
    const [profile, setProfile] = useState(null);
    const [pricing, setPricing] = useState({ "15_days_mad": 30, monthly_mad: 50 });
    const [globalVersion, setGlobalVersion] = useState(1);
    const [sessionId, setSessionId] = useState(() => localStorage.getItem("tz_session_id") || "");
    const [catalogMap, setCatalogMap] = useState({});
    const [loadedBundles, setLoadedBundles] = useState({});
    const [bundleLoading, setBundleLoading] = useState(false);
    const savedWs = useMemo(() => readWorkspaceState(), []);
    const [view, setView] = useState(() => savedWs?.view || "lesen");
    const [level, setLevel] = useState(() => savedWs?.level || "B1");
    const [dark, setDark] = useState(() => localStorage.getItem("tz_dark") === "1");
    const [appScale, setAppScale] = useState(() => {
      try {
        const saved = parseFloat(localStorage.getItem("tz_app_scale") || "1.06");
        return Number.isFinite(saved) ? Math.min(1.3, Math.max(0.85, saved)) : 1.06;
      } catch {
        return 1.06;
      }
    });
    const [activeExam, setActiveExam] = useState(null);
    const [activeSchreiben, setActiveSchreiben] = useState(null);
    const [activeSprechen, setActiveSprechen] = useState(null);
    const [lesenTab, setLesenTab] = useState(() => savedWs?.lesenTab || "Prüfungen");
    const [horenTeil, setHorenTeil] = useState(() => savedWs?.horenTeil ?? null);
    const [horenMode, setHorenMode] = useState(() => savedWs?.horenMode || "sentences");
    const [horenCodeTeil, setHorenCodeTeil] = useState(() => savedWs?.horenCodeTeil || "teil2");
    const [sprechenTab, setSprechenTab] = useState(() => {
      const lvl = savedWs?.level || "B1";
      if (lvl !== "B2" && (!savedWs?.sprechenTab || savedWs.sprechenTab === "Teil 1")) return "Teil 2";
      return savedWs?.sprechenTab || (lvl === "B2" ? "Teil 1" : "Teil 2");
    });
    const [authSettled, setAuthSettled] = useState(false);
    const scrollRestoreRef = useRef(savedWs?.listScrollY || 0);
    const activeSecIdxRef = useRef(0);
    const activeExamRef = useRef(null);
    const activeSchreibenRef = useRef(null);
    const activeSprechenRef = useRef(null);
    const restoredOpenRef = useRef(false);
    const restoringOpenRef = useRef(false);
    const [incomingInvite, setIncomingInvite] = useState(null);
    const [activePeerRoom, setActivePeerRoom] = useState(null);
    const [upgradeModal, setUpgradeModal] = useState(false);
    const [settingsModal, setSettingsModal] = useState(false);
    const [adminModal, setAdminModal] = useState(false);
    const [notificationsModal, setNotificationsModal] = useState(false);
    const [announcements, setAnnouncements] = useState(() => readProgressStore().announcements || []);
    const [privateNotices, setPrivateNotices] = useState([]);
    const [kickedMessage, setKickedMessage] = useState("");
    const [billingStatus, setBillingStatus] = useState("");
    useEffect(() => {
      activeExamRef.current = activeExam;
    }, [activeExam]);
    useEffect(() => {
      activeSchreibenRef.current = activeSchreiben;
    }, [activeSchreiben]);
    useEffect(() => {
      activeSprechenRef.current = activeSprechen;
    }, [activeSprechen]);
    const restoreListScroll = useCallback(() => {
      const y = scrollRestoreRef.current || 0;
      requestAnimationFrame(() => {
        try {
          window.scrollTo({ top: y, behavior: "auto" });
        } catch {
        }
      });
    }, []);
    const buildOpenExamDescriptor = useCallback((ex, secs, lvlOverride, tabOverride, secIdx = 0, scrollY = 0) => {
      if (!ex) return null;
      const lvl = (lvlOverride || ex.level || level || "B1") === "B2" ? "B2" : "B1";
      const curLesenTab = tabOverride || lesenTab;
      const tabKeyMap = {
        "Teile 1": "teil1",
        "Teile 2": "teil2",
        "Teile 3": "teil3",
        "Sprach 1": "sprach1",
        "Sprach 2": "sprach2"
      };
      let tabKey = tabKeyMap[curLesenTab] || null;
      if (!tabKey && !ex._isFull) {
        const subStr = String(ex.sub || ex.type || "").toLowerCase();
        if (subStr.includes("sprachbaustein 2") || subStr.includes("sprach 2")) tabKey = "sprach2";
        else if (subStr.includes("sprachbaustein") || subStr.includes("sprach 1")) tabKey = "sprach1";
        else if (subStr.includes("teil 3") || subStr.includes("matching")) tabKey = "teil3";
        else if (subStr.includes("teil 2") || subStr.includes("mcq")) tabKey = "teil2";
        else tabKey = "teil1";
      }
      if (ex._isFull && ex._isRandom) {
        return {
          kind: "exam",
          level: lvl,
          lesenTab: curLesenTab,
          isFull: true,
          isRandom: true,
          sectionIds: Array.isArray(ex.sections) ? ex.sections.map((s) => String(s.id || "")) : [],
          timerSeconds: secs ?? 5400,
          secIdx: Number(secIdx || 0),
          scrollY: Number(scrollY || 0)
        };
      }
      return {
        kind: "exam",
        level: lvl,
        lesenTab: curLesenTab,
        tabKey,
        examId: String(ex.id || ""),
        baseId: ex._isRandom ? String(ex.id || "").replace(/-rnd-.*$/, "") : String(ex.id || ""),
        baseKey: String(ex.baseKey || ""),
        title: String(ex.title || ""),
        isFull: Boolean(ex._isFull),
        isRandom: Boolean(ex._isRandom),
        timerSeconds: secs ?? (ex._isFull ? 5400 : null),
        secIdx: Number(secIdx || 0),
        scrollY: Number(scrollY || 0)
      };
    }, [level, lesenTab]);
    useEffect(() => {
      document.documentElement.classList.toggle("dark", dark);
      localStorage.setItem("tz_dark", dark ? "1" : "0");
    }, [dark]);
    useEffect(() => {
      document.documentElement.style.fontSize = `${(16 * appScale).toFixed(2)}px`;
      try {
        localStorage.setItem("tz_app_scale", String(appScale));
      } catch {
      }
    }, [appScale]);
    const purgeProStateToFreeOnly = useCallback(() => {
      window.__ALLOW_PRO_MERGE = false;
      resetToFreeDataOnly();
      clearLockedIdbCache();
      setLoadedBundles({});
      setActiveExam(null);
      setActiveSchreiben(null);
      setActiveSprechen(null);
      setAdminModal(false);
      setUpgradeModal(false);
    }, []);
    const forceLogout = useCallback((msg, hardWipe = false) => {
      const prevSid = sessionId || (() => {
        try {
          return localStorage.getItem("tz_session_id") || "";
        } catch {
          return "";
        }
      })();
      if (prevSid) {
        try {
          sb.rpc("rpc_heartbeat", { p_session_id: prevSid, p_online: false }).catch(() => {
          });
        } catch {
        }
      }
      try {
        localStorage.removeItem("tz_session_id");
        localStorage.removeItem("tz_catalog_cache_v2");
        if (hardWipe) {
          localStorage.removeItem(PROGRESS_STORE_KEY);
          localStorage.removeItem(HOREN_POS_KEY);
          localStorage.removeItem(WORKSPACE_STATE_KEY);
        } else {
          writeWorkspaceState({ openItem: null, listScrollY: 0 });
        }
        sessionStorage.clear();
      } catch {
      }
      try {
        if (navigator.serviceWorker?.controller) {
          navigator.serviceWorker.controller.postMessage({ type: "PURGE_ALL_CACHES" });
        }
      } catch {
      }
      restoredOpenRef.current = false;
      setSessionId("");
      setUser(null);
      setProfile(null);
      setPrivateNotices([]);
      purgeProStateToFreeOnly();
      sb.auth.signOut().catch(() => {
      });
      if (msg) setKickedMessage(msg);
    }, [purgeProStateToFreeOnly, sessionId]);
    const startServerSession = useCallback(async (authUser) => {
      purgeProStateToFreeOnly();
      const fp = await getDeviceFingerprint(env.isCapacitor);
      const { data: json, error } = await sb.rpc("rpc_start_session", {
        p_fingerprint: fp,
        p_platform: env.platformName
      });
      if (error) throw new Error(error.message || "SESSION_ERROR");
      if (!json?.ok) throw new Error(json?.error || "SESSION_ERROR");
      try {
        localStorage.setItem("tz_session_id", json.sessionId);
      } catch {
      }
      const prof = json.profile;
      if (prof?.role === "admin" && !["owner_x7", "sub_admin_x3"].includes(authUser?.app_metadata?.role || "")) {
        await sb.auth.refreshSession().catch(() => {
        });
      }
      const now = Date.now();
      const allowed = Boolean(
        prof && (prof.is_paid && (!prof.paid_until || new Date(prof.paid_until).getTime() > now) || prof.trial_ends_at && new Date(prof.trial_ends_at).getTime() > now)
      );
      window.__ALLOW_PRO_MERGE = allowed;
      if (!allowed) resetToFreeDataOnly();
      setSessionId(json.sessionId);
      setProfile(prof);
      if (json.pricing) setPricing(json.pricing);
      if (json.contentGlobalVersion) setGlobalVersion(json.contentGlobalVersion);
      setUser({ id: authUser.id, username: prof?.username || authUser.email.split("@")[0], isGuest: false });
      setShowAuthScreen(false);
    }, [env, purgeProStateToFreeOnly]);
    const refreshAnnouncements = useCallback(async () => {
      try {
        const { data } = await sb.from("app_settings").select("key, value").in("key", ["pricing", "announcements"]);
        if (!Array.isArray(data)) return;
        for (const row of data) {
          if (row.key === "pricing" && row.value) setPricing(row.value);
          if (row.key === "announcements" && Array.isArray(row.value)) {
            setAnnouncements(row.value);
            const store = readProgressStore();
            store.announcements = row.value;
            writeProgressStore(store);
          }
        }
      } catch {
      }
    }, []);
    useEffect(() => {
      let mounted = true;
      const freeWait = window.__FREE_DATA_READY || Promise.resolve();
      Promise.resolve(freeWait).finally(() => {
        snapshotFreeDataOnce();
        if (!window.__ALLOW_PRO_MERGE) resetToFreeDataOnly();
        if (mounted) setIsReady(true);
      });
      try {
        const cachedCat = localStorage.getItem("tz_catalog_cache_v2");
        if (cachedCat) setCatalogMap(JSON.parse(cachedCat));
      } catch {
      }
      (async () => {
        try {
          const allRows = [];
          const pageSize = 1e3;
          for (let from = 0; from < 5e3; from += pageSize) {
            const { data, error } = await sb.from("lesson_catalog").select("registry_id, lesson_key, lesson_order, title, subtitle, is_teaser, teaser_snippet").order("registry_id", { ascending: true }).order("lesson_order", { ascending: true }).range(from, from + pageSize - 1);
            if (error || !Array.isArray(data) || data.length === 0) break;
            allRows.push(...data);
            if (data.length < pageSize) break;
          }
          if (mounted && allRows.length > 0) {
            const grouped = {};
            for (const row of allRows) {
              if (!grouped[row.registry_id]) grouped[row.registry_id] = [];
              grouped[row.registry_id].push(row);
            }
            setCatalogMap(grouped);
            try {
              localStorage.setItem("tz_catalog_cache_v2", JSON.stringify(grouped));
            } catch {
            }
          }
        } catch {
        }
      })();
      refreshAnnouncements();
      sb.auth.getSession().then(async ({ data }) => {
        if (mounted && data?.session?.user) {
          try {
            await startServerSession(data.session.user);
          } catch {
            resetToFreeDataOnly();
          }
        }
      }).catch(() => {
      }).finally(() => {
        if (mounted) setAuthSettled(true);
      });
      return () => {
        mounted = false;
      };
    }, [startServerSession, refreshAnnouncements]);
    useEffect(() => {
      const channel = sb.channel("public_announcements_watch").on(
        "postgres_changes",
        { event: "*", schema: "public", table: "app_settings", filter: "key=eq.announcements" },
        (payload) => {
          const val = payload?.new?.value;
          if (Array.isArray(val)) {
            setAnnouncements(val);
            const store = readProgressStore();
            store.announcements = val;
            writeProgressStore(store);
          }
        }
      ).subscribe();
      const onVisAnn = () => {
        if (document.visibilityState === "visible") refreshAnnouncements();
      };
      document.addEventListener("visibilitychange", onVisAnn);
      return () => {
        document.removeEventListener("visibilitychange", onVisAnn);
        sb.removeChannel(channel);
      };
    }, [refreshAnnouncements]);
    useEffect(() => {
      const checkDailyOsReminder = () => {
        const store = readProgressStore();
        if (store.remindersEnabled === false) return;
        const shouldSchedule = Boolean(env.isInstalled || store.appInstalled || store.lastLesson);
        if (!shouldSchedule) return;
        scheduleDailySystemReminder(userLang);
        const todayStr = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
        if (store.lastReminderDay === todayStr) return;
        const hasPerm = env.isCapacitor || typeof Notification !== "undefined" && Notification.permission === "granted";
        if (hasPerm) {
          triggerPhoneStudyNotification(userLang, false);
        }
      };
      const onAppInstalled = () => {
        const store = readProgressStore();
        store.appInstalled = true;
        store.remindersEnabled = true;
        writeProgressStore(store);
        scheduleDailySystemReminder(userLang);
        if (typeof Notification !== "undefined" && Notification.permission === "default") {
          Notification.requestPermission().then((p) => {
            if (p === "granted") triggerPhoneStudyNotification(userLang, false);
          }).catch(() => {
          });
        }
      };
      const tId = setTimeout(checkDailyOsReminder, 4e3);
      const onVis = () => {
        if (document.visibilityState === "visible") checkDailyOsReminder();
      };
      window.addEventListener("appinstalled", onAppInstalled);
      document.addEventListener("visibilitychange", onVis);
      return () => {
        clearTimeout(tId);
        window.removeEventListener("appinstalled", onAppInstalled);
        document.removeEventListener("visibilitychange", onVis);
      };
    }, [userLang, env.isInstalled, env.isCapacitor]);
    useEffect(() => {
      if (!profile?.id || !sessionId || user?.isGuest) return;
      const verifySession = async () => {
        try {
          const { data } = await sb.from("profiles").select("active_session_id, is_banned, is_paid, plan_type, paid_until, trial_ends_at, role, friend_code, created_at").eq("id", profile.id).single();
          if (!data) return;
          if (data.is_banned || data.active_session_id && data.active_session_id !== sessionId) {
            forceLogout(t("session_kicked", userLang), Boolean(data.is_banned));
            return;
          }
          if (profile?.role === "admin" && data.role !== "admin") {
            setAdminModal(false);
            sb.auth.refreshSession().catch(() => {
            });
          }
          setProfile((prev) => prev ? { ...prev, ...data } : prev);
        } catch {
        }
      };
      const channel = sb.channel(`session_watch_${profile.id}`).on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "profiles", filter: `id=eq.${profile.id}` },
        (payload) => {
          const next = payload?.new;
          if (!next) return;
          if (next.is_banned || next.active_session_id && next.active_session_id !== sessionId) {
            forceLogout(t("session_kicked", userLang), Boolean(next.is_banned));
          } else {
            if (profile?.role === "admin" && next.role !== "admin") {
              setAdminModal(false);
              sb.auth.refreshSession().catch(() => {
              });
            }
            setProfile((prev) => prev ? { ...prev, ...next } : prev);
          }
        }
      ).subscribe();
      let latestToken = "";
      sb.auth.getSession().then(({ data }) => {
        if (data?.session?.access_token) latestToken = data.session.access_token;
      }).catch(() => {
      });
      const sendHeartbeat = (onlineFlag = true) => {
        try {
          if (!onlineFlag) {
            if (!latestToken) return;
            fetch(`${SUPABASE_URL}/rest/v1/rpc/rpc_heartbeat`, {
              method: "POST",
              keepalive: true,
              headers: {
                "Content-Type": "application/json",
                apikey: SUPABASE_KEY,
                Authorization: `Bearer ${latestToken}`
              },
              body: JSON.stringify({ p_session_id: sessionId, p_online: false })
            }).catch(() => {
            });
            return;
          }
          if (document.visibilityState === "hidden") return;
          sb.auth.getSession().then(({ data }) => {
            if (data?.session?.access_token) latestToken = data.session.access_token;
          }).catch(() => {
          });
          sb.rpc("rpc_heartbeat", { p_session_id: sessionId, p_online: true }).catch(() => {
          });
        } catch {
        }
      };
      sendHeartbeat(true);
      const hbId = setInterval(() => sendHeartbeat(true), 2e4);
      const pollId = setInterval(verifySession, 12e3);
      const onFocus = () => {
        verifySession();
        sendHeartbeat(true);
      };
      const onVisibility = () => {
        if (document.visibilityState === "visible") {
          verifySession();
          sendHeartbeat(true);
        } else if (document.visibilityState === "hidden") {
          sendHeartbeat(false);
        }
      };
      const onPageHide = () => sendHeartbeat(false);
      window.addEventListener("focus", onFocus);
      window.addEventListener("pagehide", onPageHide);
      window.addEventListener("beforeunload", onPageHide);
      document.addEventListener("visibilitychange", onVisibility);
      return () => {
        clearInterval(hbId);
        clearInterval(pollId);
        window.removeEventListener("focus", onFocus);
        window.removeEventListener("pagehide", onPageHide);
        window.removeEventListener("beforeunload", onPageHide);
        document.removeEventListener("visibilitychange", onVisibility);
        sb.removeChannel(channel);
      };
    }, [profile?.id, sessionId, user?.isGuest, forceLogout, userLang]);
    useEffect(() => {
      if (!profile?.id || user?.isGuest) {
        setIncomingInvite(null);
        return;
      }
      const pollInvites = async () => {
        try {
          const { data } = await sb.rpc("rpc_peer_exam", { p_action: "poll_invites", p_payload: {} });
          if (!Array.isArray(data?.sessions)) return;
          const pendingForMe = data.sessions.find((s) => s.guest_user_id === profile.id && s.status === "pending");
          setIncomingInvite(pendingForMe || null);
        } catch {
        }
      };
      pollInvites();
      const invChan = sb.channel(`peer_invites_${profile.id}`).on(
        "postgres_changes",
        { event: "*", schema: "public", table: "peer_exam_sessions", filter: `guest_user_id=eq.${profile.id}` },
        (payload) => {
          const row = payload?.new;
          if (!row) return;
          if (row.status === "pending") setIncomingInvite(row);
          else if (incomingInvite?.id === row.id) setIncomingInvite(null);
        }
      ).subscribe();
      const pId = setInterval(pollInvites, 7e3);
      return () => {
        clearInterval(pId);
        sb.removeChannel(invChan);
      };
    }, [profile?.id, user?.isGuest, incomingInvite?.id]);
    useEffect(() => {
      if (!profile?.id || user?.isGuest) {
        setPrivateNotices([]);
        return;
      }
      const fetchNotices = async () => {
        try {
          const { data } = await sb.from("user_notifications").select("id, title, body, sender_label, created_at").eq("user_id", profile.id).order("created_at", { ascending: false }).limit(20);
          if (Array.isArray(data)) setPrivateNotices(data);
        } catch {
        }
      };
      fetchNotices();
      const nChan = sb.channel(`user_notices_${profile.id}`).on(
        "postgres_changes",
        { event: "*", schema: "public", table: "user_notifications", filter: `user_id=eq.${profile.id}` },
        () => fetchNotices()
      ).subscribe();
      return () => {
        sb.removeChannel(nChan);
      };
    }, [profile?.id, user?.isGuest]);
    const hasAccess = useMemo(() => {
      if (!profile || !user || user.isGuest) return false;
      const now = Date.now();
      if (profile.is_paid && (!profile.paid_until || new Date(profile.paid_until).getTime() > now)) return true;
      if (profile.trial_ends_at && new Date(profile.trial_ends_at).getTime() > now) return true;
      return false;
    }, [profile, user]);
    useEffect(() => {
      window.__ALLOW_PRO_MERGE = hasAccess;
      if (!hasAccess) {
        resetToFreeDataOnly();
        clearLockedIdbCache();
        setLoadedBundles((prev) => Object.keys(prev).length > 0 ? {} : prev);
      }
    }, [hasAccess]);
    const accessBadgeText = useMemo(() => {
      if (!user || user.isGuest) return t("guest_badge", userLang);
      if (!profile) return t("free_badge", userLang);
      if (profile.role === "admin") return "حساب الإدارة";
      const now = Date.now();
      if (profile.is_paid && (!profile.paid_until || new Date(profile.paid_until).getTime() > now)) return t("pro_badge", userLang);
      if (profile.trial_ends_at && new Date(profile.trial_ends_at).getTime() > now) {
        const days = Math.max(1, Math.ceil((new Date(profile.trial_ends_at).getTime() - now) / 864e5));
        return `${t("trial_badge", userLang)} (${days})`;
      }
      return t("free_badge", userLang);
    }, [profile, user, userLang]);
    const handleAuth = async (username, password, mode) => {
      const canonical = String(username || "").trim().toLowerCase().replace(/\s+/g, ".");
      const email = `${canonical}@torzuapp.com`;
      if (mode === "signup") {
        const { data, error } = await sb.auth.signUp({
          email,
          password,
          options: { data: { username: canonical } }
        });
        if (error) {
          const em = String(error.message || "");
          if (/USERNAME_RESERVED|Database error saving new user|already registered/i.test(em)) {
            throw new Error("هذا الاسم غير متاح أو محجوز أمنياً، يرجى اختيار اسم آخر.");
          }
          throw error;
        }
        if (!data.session) throw new Error("Please disable Confirm Email in Supabase Auth settings.");
        await startServerSession(data.user);
        setAuthSettled(true);
      } else {
        const { data, error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        await startServerSession(data.user);
        setAuthSettled(true);
      }
    };
    const handleGuest = () => {
      try {
        localStorage.removeItem("tz_session_id");
      } catch {
      }
      setSessionId("");
      setProfile(null);
      purgeProStateToFreeOnly();
      sb.auth.signOut().catch(() => {
      });
      setUser({ username: "Guest", isGuest: true });
      setAuthSettled(true);
      setShowAuthScreen(false);
    };
    const ensureBundleLoaded = useCallback(async (bundlePath) => {
      if (!hasAccess || !user || user.isGuest || !profile) {
        window.__ALLOW_PRO_MERGE = false;
        resetToFreeDataOnly();
        return false;
      }
      if (loadedBundles[bundlePath]) return true;
      const cacheKey = `${bundlePath}_v${globalVersion}`;
      setBundleLoading(true);
      try {
        window.__ALLOW_PRO_MERGE = true;
        const cached = await idbGetBundle(cacheKey);
        if (cached) {
          if (!window.__ALLOW_PRO_MERGE) return false;
          mergeLockedBundleIntoMemory(bundlePath, cached);
          setLoadedBundles((prev) => ({ ...prev, [bundlePath]: true }));
          return true;
        }
        const sid = localStorage.getItem("tz_session_id") || sessionId;
        if (!sid) return false;
        const { data: json, error } = await sb.rpc("rpc_get_lessons", {
          p_session_id: sid,
          p_bundle_path: bundlePath
        });
        if (json?.error === "SESSION_REPLACED" || json?.error === "ACCOUNT_BANNED") {
          forceLogout(t("session_kicked", userLang));
          return false;
        }
        if (error || !json?.ok) return false;
        const bundleJson = json.payload || null;
        const activeSidNow = localStorage.getItem("tz_session_id");
        if (!bundleJson || !window.__ALLOW_PRO_MERGE || !activeSidNow || activeSidNow !== sid) {
          resetToFreeDataOnly();
          return false;
        }
        await idbSetBundle(cacheKey, bundleJson);
        if (!window.__ALLOW_PRO_MERGE) {
          clearLockedIdbCache();
          resetToFreeDataOnly();
          return false;
        }
        mergeLockedBundleIntoMemory(bundlePath, bundleJson);
        setLoadedBundles((prev) => ({ ...prev, [bundlePath]: true }));
        return true;
      } catch {
        return false;
      } finally {
        setBundleLoading(false);
      }
    }, [hasAccess, user, profile, loadedBundles, globalVersion, sessionId, forceLogout, userLang]);
    useEffect(() => {
      if (!hasAccess || view === "pruefung") return;
      const lvlPrefix = level === "B2" ? "b2" : "b1";
      ensureBundleLoaded(`${lvlPrefix}_${view}.json`);
    }, [hasAccess, view, level, ensureBundleLoaded]);
    useEffect(() => {
      writeWorkspaceState({ view, level, lesenTab, horenTeil, horenMode, horenCodeTeil, sprechenTab });
    }, [view, level, lesenTab, horenTeil, horenMode, horenCodeTeil, sprechenTab]);
    useEffect(() => {
      let scrollTimer = null;
      const flushPosition = () => {
        const y = Math.max(0, Math.round(window.scrollY || 0));
        if (activeExamRef.current) {
          const cur = readWorkspaceState();
          if (cur?.openItem && cur.openItem.kind === "exam") {
            writeWorkspaceState({
              openItem: {
                ...cur.openItem,
                secIdx: activeSecIdxRef.current || 0,
                scrollY: y
              }
            });
          }
        } else if (activeSchreibenRef.current || activeSprechenRef.current) {
          const cur = readWorkspaceState();
          if (cur?.openItem) {
            writeWorkspaceState({ openItem: { ...cur.openItem, scrollY: y } });
          }
        } else {
          scrollRestoreRef.current = y;
          writeWorkspaceState({ listScrollY: y });
        }
      };
      const onScroll = () => {
        if (scrollTimer) clearTimeout(scrollTimer);
        scrollTimer = setTimeout(flushPosition, 160);
      };
      const onVis = () => {
        if (document.visibilityState === "hidden") flushPosition();
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("pagehide", flushPosition);
      document.addEventListener("visibilitychange", onVis);
      return () => {
        if (scrollTimer) clearTimeout(scrollTimer);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("pagehide", flushPosition);
        document.removeEventListener("visibilitychange", onVis);
      };
    }, []);
    useEffect(() => {
      if (!isReady || !authSettled || !langPicked || !user || restoredOpenRef.current || restoringOpenRef.current) return;
      const saved = readWorkspaceState();
      if (!saved?.openItem) {
        restoredOpenRef.current = true;
        if (saved?.listScrollY > 0) {
          requestAnimationFrame(() => {
            setTimeout(() => {
              try {
                window.scrollTo({ top: saved.listScrollY, behavior: "auto" });
              } catch {
              }
            }, 40);
          });
        }
        return;
      }
      restoringOpenRef.current = true;
      (async () => {
        try {
          const item = saved.openItem;
          const lvl = item.level === "B2" ? "B2" : "B1";
          const lvlKey = lvl === "B2" ? "b2" : "b1";
          if (item.kind === "exam") {
            if (hasAccess) {
              await ensureBundleLoaded(`${lvlKey}_lesen.json`);
            }
            const rawPool = window.SAHLA_DATA?.[lvlKey]?.lesen || {};
            const getCap = (k) => {
              const arr = Array.isArray(rawPool[k]) ? rawPool[k] : [];
              return hasAccess ? arr : arr.slice(0, FREE_PREVIEW_LIMIT);
            };
            let foundExam = null;
            let foundList = null;
            if (item.isFull && item.isRandom && Array.isArray(item.sectionIds) && item.sectionIds.length > 0) {
              const allParts = ["teil1", "teil2", "teil3", "sprach1", "sprach2"].flatMap((k) => getCap(k));
              const sections = item.sectionIds.map((sid) => allParts.find((x) => String(x.id) === String(sid))).filter(Boolean);
              if (sections.length > 0) {
                foundExam = {
                  id: item.examId || `full-${Date.now().toString(36)}`,
                  title: item.title || `Zufällige Prüfung ${lvl}`,
                  sub: `${lvl} · 105 Pkt`,
                  level: lvl,
                  _isFull: true,
                  _isRandom: true,
                  sections
                };
              }
            } else if (item.isFull) {
              const named = buildNamedFullExams(lvl, rawPool, catalogMap, hasAccess);
              const allFull = [];
              for (const u of named?.unlocked || []) {
                if (Array.isArray(u.versions) && u.versions.length > 0) allFull.push(...u.versions);
                else allFull.push(u);
              }
              foundExam = allFull.find((x) => String(x.id) === String(item.examId)) || allFull.find((x) => item.baseKey && String(x.baseKey) === String(item.baseKey)) || allFull.find((x) => item.title && normalizeTitle(x.title) === normalizeTitle(item.title)) || null;
            } else {
              const tryKeys = Array.from(new Set([item.tabKey, "teil1", "teil2", "teil3", "sprach1", "sprach2"].filter(Boolean)));
              const targetId = String(item.baseId || item.examId || "");
              for (const tk of tryKeys) {
                const capped = getCap(tk);
                const match = capped.find((x) => String(x.id) === targetId) || capped.find((x) => item.title && normalizeTitle(x.title) === normalizeTitle(item.title));
                if (match) {
                  foundExam = item.isRandom ? { ...match, id: item.examId || match.id, _isRandom: true } : match;
                  foundList = item.isRandom ? null : capped;
                  break;
                }
              }
            }
            if (foundExam) {
              const secIdx = Number(item.secIdx || 0);
              const scrollY = Number(item.scrollY || 0);
              activeSecIdxRef.current = secIdx;
              setActiveExam({
                exam: foundExam,
                timerSeconds: item.timerSeconds ?? (foundExam._isFull ? 5400 : null),
                examList: foundList,
                initialSecIdx: secIdx,
                initialScrollY: scrollY
              });
            } else {
              writeWorkspaceState({ openItem: null });
            }
          } else if (item.kind === "schreiben") {
            if (hasAccess) {
              await ensureBundleLoaded(`${lvlKey}_schreiben.json`);
            }
            const rawArr = Array.isArray(window.SAHLA_DATA?.[lvlKey]?.schreiben) ? window.SAHLA_DATA[lvlKey].schreiben : [];
            const capped = hasAccess ? rawArr : rawArr.slice(0, FREE_PREVIEW_LIMIT);
            const found = capped.find((x) => String(x.id) === String(item.lessonId)) || capped.find((x) => item.title && normalizeTitle(x.title) === normalizeTitle(item.title));
            if (found) {
              setActiveSchreiben({ lesson: found, lessonList: capped, initialScrollY: Number(item.scrollY || 0) });
            } else {
              writeWorkspaceState({ openItem: null });
            }
          } else if (item.kind === "sprechen") {
            if (hasAccess) {
              await ensureBundleLoaded(`${lvlKey}_sprechen.json`);
            }
            const sp = window.SAHLA_DATA?.[lvlKey]?.sprechen || {};
            const keys = Array.from(new Set([item.subKey, ...lvlKey === "b2" ? ["teil1", "teil2", "teil3"] : ["teil2", "teil3"]].filter(Boolean)));
            let found = null;
            let foundList = null;
            for (const sk of keys) {
              const arr = Array.isArray(sp[sk]) ? sp[sk] : [];
              const capped = hasAccess ? arr : arr.slice(0, FREE_PREVIEW_LIMIT);
              const match = capped.find((x) => String(x.id) === String(item.lessonId)) || capped.find((x) => item.title && normalizeTitle(x.title) === normalizeTitle(item.title));
              if (match) {
                found = match;
                foundList = capped;
                break;
              }
            }
            if (found) {
              setActiveSprechen({ lesson: found, lessonList: foundList, initialScrollY: Number(item.scrollY || 0) });
            } else {
              writeWorkspaceState({ openItem: null });
            }
          }
        } catch {
        } finally {
          restoringOpenRef.current = false;
          restoredOpenRef.current = true;
        }
      })();
    }, [isReady, authSettled, langPicked, user, hasAccess, ensureBundleLoaded, catalogMap]);
    const handlePwaManualPay = async (planType) => {
      setBillingStatus("جاري تسجيل طلب الاشتراك...");
      try {
        const { data: sessData } = await sb.auth.getSession();
        if (sessData?.session?.user) {
          await sb.rpc("rpc_submit_manual_payment", {
            p_plan_type: planType,
            p_provider: "whatsapp_manual",
            p_tx_id: `${user?.username || "user"}_${Date.now().toString(36)}`,
            p_notes: ""
          });
        }
        setBillingStatus("");
        openWhatsApp(`${t("wa_upgrade_msg", userLang)} ${user?.username || ""} (${planType})`);
      } catch {
        setBillingStatus("");
        openWhatsApp(`${t("wa_upgrade_msg", userLang)} ${user?.username || ""} (${planType})`);
      }
    };
    const handleHuaweiPurchase = async (planType) => {
      if (!window.HuaweiIAP?.purchase) {
        setBillingStatus("Huawei IAP initializing...");
        return;
      }
      setBillingStatus("Verifying purchase...");
      try {
        const iapRes = await window.HuaweiIAP.purchase(planType);
        const { data: sessData } = await sb.auth.getSession();
        const token = sessData?.session?.access_token;
        const res = await fetch(`${SUPABASE_URL}/functions/v1/validate-huawei-payment`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            apikey: SUPABASE_KEY
          },
          body: JSON.stringify({
            purchaseToken: iapRes.purchaseToken,
            productId: iapRes.productId,
            orderId: iapRes.orderId,
            planType
          })
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "PAYMENT_FAILED");
        await startServerSession({ id: user.id, email: `${user.username}@torzuapp.com` });
        setUpgradeModal(false);
        setBillingStatus("");
      } catch (e) {
        setBillingStatus(e?.message || "Purchase failed");
      }
    };
    const openUpgradeHandler = () => {
      if (!user || user.isGuest) {
        setShowAuthScreen(true);
        return;
      }
      setUpgradeModal(true);
    };
    const handleRespondInvite = async (accept) => {
      if (!incomingInvite?.id) return;
      const inv = incomingInvite;
      setIncomingInvite(null);
      try {
        const { data } = await sb.rpc("rpc_peer_exam", {
          p_action: "respond_invite",
          p_payload: { sessionId: inv.id, accept }
        });
        if (!accept || !data?.ok || !data?.session) return;
        const sess = data.session;
        const targetLvl = sess.lesson_level === "B2" ? "B2" : "B1";
        setLevel(targetLvl);
        setView("sprechen");
        if (sess.lesson_sub) setSprechenTab(sess.lesson_sub);
        if (hasAccess) {
          await ensureBundleLoaded(`${targetLvl.toLowerCase()}_sprechen.json`);
        }
        const sp = window.SAHLA_DATA?.[targetLvl.toLowerCase()]?.sprechen || {};
        const pool = [...targetLvl === "B2" ? sp.teil1 || [] : [], ...sp.teil2 || [], ...sp.teil3 || []];
        const found = pool.find((x) => String(x.id) === String(sess.lesson_id)) || {
          id: sess.lesson_id,
          level: targetLvl,
          sub: sess.lesson_sub || (targetLvl === "B2" ? "Teil 1" : "Teil 2"),
          title: sess.lesson_title || "Sprechen"
        };
        setActivePeerRoom(sess);
        setActiveExam(null);
        setActiveSchreiben(null);
        setActiveSprechen({ lesson: found, lessonList: pool });
      } catch {
      }
    };
    if (!isReady) return /* @__PURE__ */ React.createElement(SplashScreen, null);
    const inviteBanner = incomingInvite && !user?.isGuest ? /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", top: 14, left: 12, right: 12, zIndex: 9999, display: "flex", justifyContent: "center", pointerEvents: "none" } }, /* @__PURE__ */ React.createElement("div", { className: "card", style: { maxWidth: 460, width: "100%", padding: 14, borderColor: "var(--gold-border)", background: "var(--card)", boxShadow: "0 14px 36px rgba(0,0,0,0.32)", pointerEvents: "auto" } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.9rem", color: "var(--gold)", marginBottom: 4 } }, t("incoming_invite", userLang)), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 800, fontSize: "0.88rem", marginBottom: 10 } }, incomingInvite.host_username, " (#", incomingInvite.host_friend_code, ") · ", incomingInvite.lesson_level, " ", incomingInvite.lesson_sub, " · ", incomingInvite.lesson_title), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => handleRespondInvite(true), className: "auth-btn btn-check-telc", style: { flex: 1, padding: "8px 12px", fontSize: "0.82rem" } }, t("accept_invite", userLang)), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => handleRespondInvite(false), className: "btn-prev-bar", style: { flex: 1, padding: "8px 12px", fontSize: "0.82rem", color: "var(--badc)" } }, t("decline_invite", userLang))))) : null;
    const noticeModal = kickedMessage ? /* @__PURE__ */ React.createElement("div", { className: "overlay", onClick: () => setKickedMessage("") }, /* @__PURE__ */ React.createElement("div", { className: "sheet", onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("h3", { style: { margin: "0 0 10px", fontWeight: 900, color: "var(--badc)" } }, t("session_notice_title", userLang)), /* @__PURE__ */ React.createElement("p", { style: { lineHeight: 1.7, color: "var(--text)", marginBottom: 16 } }, kickedMessage), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setKickedMessage(""), className: "auth-btn" }, t("ok_btn", userLang)))) : null;
    if (!langPicked) {
      return /* @__PURE__ */ React.createElement(
        LanguageScreen,
        {
          initialLang: userLang,
          onSelect: (c) => {
            setUserLang(c);
            setLangPicked(true);
            try {
              localStorage.setItem("tz_lang", c);
            } catch {
            }
          }
        }
      );
    }
    if (showAuthScreen || !user) {
      return /* @__PURE__ */ React.createElement(React.Fragment, null, noticeModal, /* @__PURE__ */ React.createElement(
        AuthScreen,
        {
          userLang,
          onAuth: handleAuth,
          onGuest: handleGuest,
          dark,
          onToggleDark: () => setDark(!dark)
        }
      ));
    }
    if (activeExam) {
      return /* @__PURE__ */ React.createElement("div", { style: { direction: isRtlLang(userLang) ? "rtl" : "ltr" } }, noticeModal, inviteBanner, /* @__PURE__ */ React.createElement(
        ExamView,
        {
          exam: activeExam.exam,
          timerSeconds: activeExam.timerSeconds,
          examList: activeExam.examList,
          onRetryRandom: activeExam.onRetryRandom,
          initialSecIdx: activeExam.initialSecIdx ?? 0,
          initialScrollY: activeExam.initialScrollY ?? 0,
          onChangeSecIdx: (idx) => {
            activeSecIdxRef.current = idx;
            const cur = readWorkspaceState();
            if (cur?.openItem && cur.openItem.kind === "exam") {
              writeWorkspaceState({ openItem: { ...cur.openItem, secIdx: idx } });
            }
          },
          onOpenExam: (ex, list) => {
            activeSecIdxRef.current = 0;
            const nextList = list || activeExam.examList;
            writeWorkspaceState({ openItem: buildOpenExamDescriptor(ex, activeExam.timerSeconds, level, lesenTab, 0, 0) });
            setActiveExam({ exam: ex, timerSeconds: activeExam.timerSeconds, examList: nextList, onRetryRandom: activeExam.onRetryRandom, initialSecIdx: 0, initialScrollY: 0 });
          },
          onBack: () => {
            activeSecIdxRef.current = 0;
            writeWorkspaceState({ openItem: null });
            setActiveExam(null);
            restoreListScroll();
          },
          userLang,
          dark,
          onToggleDark: () => setDark(!dark)
        }
      ));
    }
    if (activeSchreiben) {
      return /* @__PURE__ */ React.createElement("div", { style: { direction: isRtlLang(userLang) ? "rtl" : "ltr" } }, noticeModal, inviteBanner, /* @__PURE__ */ React.createElement(
        SchreibenDetail,
        {
          lesson: activeSchreiben.lesson,
          lessonList: activeSchreiben.lessonList,
          initialScrollY: activeSchreiben.initialScrollY ?? 0,
          onOpenLesson: (les) => {
            writeWorkspaceState({ openItem: { kind: "schreiben", level: les?.level || level, lessonId: String(les?.id || ""), title: String(les?.title || ""), scrollY: 0 } });
            setActiveSchreiben({ lesson: les, lessonList: activeSchreiben.lessonList, initialScrollY: 0 });
          },
          onBack: () => {
            writeWorkspaceState({ openItem: null });
            setActiveSchreiben(null);
            restoreListScroll();
          },
          userLang,
          dark,
          onToggleDark: () => setDark(!dark)
        }
      ));
    }
    if (activeSprechen) {
      return /* @__PURE__ */ React.createElement("div", { style: { direction: isRtlLang(userLang) ? "rtl" : "ltr" } }, noticeModal, inviteBanner, /* @__PURE__ */ React.createElement(
        SprechenDetail,
        {
          lesson: activeSprechen.lesson,
          lessonList: activeSprechen.lessonList,
          initialScrollY: activeSprechen.initialScrollY ?? 0,
          onOpenLesson: (les) => {
            const subKey = String(les?.sub || sprechenTab || (level === "B2" ? "teil1" : "teil2")).toLowerCase().replace(/\s+/g, "");
            writeWorkspaceState({ openItem: { kind: "sprechen", level: les?.level || level, subKey, lessonId: String(les?.id || ""), title: String(les?.title || ""), scrollY: 0 } });
            setActiveSprechen({ lesson: les, lessonList: activeSprechen.lessonList, initialScrollY: 0 });
          },
          onBack: () => {
            writeWorkspaceState({ openItem: null });
            setActiveSprechen(null);
            setActivePeerRoom(null);
            restoreListScroll();
          },
          userLang,
          dark,
          onToggleDark: () => setDark(!dark),
          user,
          profile,
          initialPeerRoom: activePeerRoom
        }
      ));
    }
    const activeColor = level === "B2" ? "var(--b2)" : "var(--primary)";
    return /* @__PURE__ */ React.createElement("div", { style: { direction: isRtlLang(userLang) ? "rtl" : "ltr" } }, noticeModal, inviteBanner, /* @__PURE__ */ React.createElement("header", { className: "header" }, /* @__PURE__ */ React.createElement("div", { className: "brand" }, /* @__PURE__ */ React.createElement(LogoImage, { size: 38 }), /* @__PURE__ */ React.createElement("div", { className: "brand-text" }, /* @__PURE__ */ React.createElement("div", { className: "header-title de" }, "Deutshflix"), /* @__PURE__ */ React.createElement("div", { className: "header-subtitle" }, accessBadgeText, " · ", level))), /* @__PURE__ */ React.createElement("div", { className: "header-actions" }, profile?.role === "admin" && !user?.isGuest && /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "btnI",
        onClick: () => setAdminModal(true),
        "aria-label": t("admin_panel", userLang),
        style: { color: "var(--gold)", borderColor: "var(--gold-border)" }
      },
      /* @__PURE__ */ React.createElement(Icon.Shield, { c: "var(--gold)", s: 17 })
    ), !hasAccess && /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: openUpgradeHandler,
        className: "gold-cta",
        style: { padding: "7px 11px", borderRadius: 10, fontSize: "0.76rem", display: "flex", alignItems: "center", gap: 5 }
      },
      /* @__PURE__ */ React.createElement(Icon.Crown, { c: "var(--gold-btn-ink)", s: 14 }),
      /* @__PURE__ */ React.createElement("span", null, "PRO")
    ), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setDark(!dark), className: "btnI", "aria-label": "Theme" }, dark ? /* @__PURE__ */ React.createElement(Icon.Sun, { s: 17 }) : /* @__PURE__ */ React.createElement(Icon.Moon, { s: 17 })), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setNotificationsModal(true), className: "btnI", "aria-label": t("notifications_title", userLang), style: { position: "relative" } }, /* @__PURE__ */ React.createElement(Icon.Bell, { s: 17 }), announcements.length + privateNotices.length > 0 && /* @__PURE__ */ React.createElement("span", { style: { position: "absolute", top: 6, right: 7, width: 7, height: 7, borderRadius: "50%", background: "var(--red)" } })), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setSettingsModal(true), className: "btnI", "aria-label": t("settings", userLang) }, /* @__PURE__ */ React.createElement(Icon.Gear, { s: 17 })), user?.isGuest && /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => forceLogout(),
        className: "btnI",
        "aria-label": t("logout", userLang),
        title: t("logout", userLang),
        style: { color: "var(--badc)", borderColor: "rgba(239,68,68,0.35)" }
      },
      /* @__PURE__ */ React.createElement(Icon.LogOut, { c: "var(--badc)", s: 17 })
    ))), view === "lesen" && /* @__PURE__ */ React.createElement(
      LesenView,
      {
        level,
        onChangeLevel: setLevel,
        userLang,
        hasAccess,
        catalogMap,
        bundleLoading,
        activeTabProp: lesenTab,
        onChangeTab: setLesenTab,
        onGoPruefung: () => setView("pruefung"),
        onOpenExam: (ex, list, secs) => {
          scrollRestoreRef.current = window.scrollY || 0;
          const tSec = secs ?? (ex?._isFull ? 5400 : null);
          activeSecIdxRef.current = 0;
          writeWorkspaceState({ listScrollY: scrollRestoreRef.current, openItem: buildOpenExamDescriptor(ex, tSec, level, lesenTab, 0, 0) });
          setActiveExam({ exam: ex, timerSeconds: tSec, examList: list, initialSecIdx: 0, initialScrollY: 0 });
        },
        onUpgrade: openUpgradeHandler
      }
    ), view === "horen" && /* @__PURE__ */ React.createElement(
      HorenView,
      {
        level,
        onChangeLevel: setLevel,
        userLang,
        hasAccess,
        catalogMap,
        bundleLoading,
        activeTeilProp: horenTeil,
        onChangeTeil: setHorenTeil,
        modeProp: horenMode,
        onChangeMode: setHorenMode,
        codeTeilProp: horenCodeTeil,
        onChangeCodeTeil: setHorenCodeTeil,
        onUpgrade: openUpgradeHandler
      }
    ), view === "schreiben" && /* @__PURE__ */ React.createElement(
      SchreibenView,
      {
        level,
        onChangeLevel: setLevel,
        userLang,
        hasAccess,
        catalogMap,
        bundleLoading,
        onOpenSchreiben: (les, list) => {
          scrollRestoreRef.current = window.scrollY || 0;
          writeWorkspaceState({
            listScrollY: scrollRestoreRef.current,
            openItem: { kind: "schreiben", level: les?.level || level, lessonId: String(les?.id || ""), title: String(les?.title || ""), scrollY: 0 }
          });
          setActiveSchreiben({ lesson: les, lessonList: list, initialScrollY: 0 });
        },
        onUpgrade: openUpgradeHandler
      }
    ), view === "sprechen" && /* @__PURE__ */ React.createElement(
      SprechenView,
      {
        level,
        onChangeLevel: setLevel,
        userLang,
        hasAccess,
        catalogMap,
        bundleLoading,
        tabProp: sprechenTab,
        onChangeTab: setSprechenTab,
        onOpenSprechen: (les, list) => {
          scrollRestoreRef.current = window.scrollY || 0;
          const subKey = String(les?.sub || sprechenTab || (level === "B2" ? "teil1" : "teil2")).toLowerCase().replace(/\s+/g, "");
          writeWorkspaceState({
            listScrollY: scrollRestoreRef.current,
            openItem: { kind: "sprechen", level: les?.level || level, subKey, lessonId: String(les?.id || ""), title: String(les?.title || ""), scrollY: 0 }
          });
          setActiveSprechen({ lesson: les, lessonList: list, initialScrollY: 0 });
        },
        onUpgrade: openUpgradeHandler
      }
    ), view === "pruefung" && /* @__PURE__ */ React.createElement(
      PruefungView,
      {
        level,
        onChangeLevel: setLevel,
        userLang,
        hasAccess,
        ensureBundleLoaded,
        onOpenExam: (ex, secs, list, retryFn) => {
          scrollRestoreRef.current = window.scrollY || 0;
          activeSecIdxRef.current = 0;
          writeWorkspaceState({ listScrollY: scrollRestoreRef.current, openItem: buildOpenExamDescriptor(ex, secs, level, lesenTab, 0, 0) });
          setActiveExam({ exam: ex, timerSeconds: secs, examList: list, onRetryRandom: retryFn, initialSecIdx: 0, initialScrollY: 0 });
        },
        onUpgrade: openUpgradeHandler
      }
    ), /* @__PURE__ */ React.createElement("nav", { className: "nav" }, [
      { id: "lesen", label: "Lesen", I: Icon.Book },
      { id: "horen", label: "Hören", I: Icon.Headphones },
      { id: "schreiben", label: "Schreiben", I: Icon.Edit },
      { id: "sprechen", label: "Sprechen", I: Icon.Mic },
      { id: "pruefung", label: "Prüfungen", I: Icon.Grad }
    ].map(({ id, label, I }) => {
      const on = view === id;
      return /* @__PURE__ */ React.createElement("button", { key: id, type: "button", onClick: () => setView(id), className: on ? "on" : "", style: { color: on ? activeColor : "var(--muted)" } }, /* @__PURE__ */ React.createElement(I, { c: on ? activeColor : "var(--muted)", s: 21 }), /* @__PURE__ */ React.createElement("span", { className: "de", style: { textAlign: "center" } }, label));
    })), upgradeModal && /* @__PURE__ */ React.createElement(
      UpgradeModal,
      {
        env,
        userLang,
        pricing,
        billingStatus,
        onHuaweiPay: handleHuaweiPurchase,
        onPwaPay: handlePwaManualPay,
        onClose: () => setUpgradeModal(false)
      }
    ), settingsModal && /* @__PURE__ */ React.createElement(
      SettingsModal,
      {
        env,
        user,
        profile,
        userLang,
        level,
        onChangeLevel: setLevel,
        appScale,
        onChangeScale: setAppScale,
        accessBadgeText,
        onChangeLang: (c) => {
          setUserLang(c);
          try {
            localStorage.setItem("tz_lang", c);
          } catch {
          }
        },
        onOpenAdmin: () => setAdminModal(true),
        onOpenAuth: () => setShowAuthScreen(true),
        onUpgrade: openUpgradeHandler,
        onLogout: () => forceLogout(),
        onClose: () => setSettingsModal(false)
      }
    ), notificationsModal && /* @__PURE__ */ React.createElement(
      NotificationsModal,
      {
        userLang,
        announcements,
        privateNotices,
        onRefreshAnnouncements: refreshAnnouncements,
        onClose: () => setNotificationsModal(false)
      }
    ), adminModal && profile?.role === "admin" && !user?.isGuest && /* @__PURE__ */ React.createElement(
      AdminPanelModal,
      {
        userLang,
        initialPricing: pricing,
        initialAnnouncements: announcements,
        onPricingUpdated: (p) => setPricing(p),
        onAnnouncementsUpdated: (list) => setAnnouncements(list),
        onClose: () => setAdminModal(false)
      }
    ));
  }
  ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
})();
