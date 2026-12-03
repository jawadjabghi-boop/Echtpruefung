const { useState, useEffect, useRef, useMemo, useCallback } = React;
const SUPABASE_URL = "https://ldatleskngsvoxwbiqtd.supabase.co";
const SUPABASE_KEY = "sb_publishable_6UXiEWOS8YkGZTiT2jQRlA_K7HgONtL";
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const WHATSAPP_NUMBER = "212680193427";
const PAYPAL_ME_URL = "https://paypal.me/torzudeutschland";
const HUAWEI_APPGALLERY_URL = "";
const ANDROID_APK_URL = "";
const IOS_APPSTORE_URL = "";
const WINDOWS_INSTALLER_URL = "";
const FREE_PREVIEW_LIMIT = 4;
window.__ALLOW_PRO_MERGE = false;
const openWhatsApp = (msg) => {
  const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
  const a = document.createElement("a");
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};
const LANGS = [
  { c: "ma", code: "MA", n: "\u0627\u0644\u062F\u0627\u0631\u062C\u0629 \u0627\u0644\u0645\u063A\u0631\u0628\u064A\u0629" },
  { c: "ar", code: "AR", n: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0641\u0635\u062D\u0649" },
  { c: "en", code: "EN", n: "English" },
  { c: "fr", code: "FR", n: "Fran\xE7ais" },
  { c: "de", code: "DE", n: "Deutsch" },
  { c: "hi", code: "HI", n: "\u0939\u093F\u0928\u094D\u0926\u0940" },
  { c: "id", code: "ID", n: "Indonesia" },
  { c: "tl", code: "TL", n: "Filipino" },
  { c: "fa", code: "FA", n: "\u0641\u0627\u0631\u0633\u06CC" },
  { c: "sw", code: "SW", n: "Kiswahili" },
  { c: "uz", code: "UZ", n: "O'zbek" },
  { c: "ne", code: "NE", n: "\u0928\u0947\u092A\u093E\u0932\u0940" }
];
const UI_TEXTS = {
  ar: {
    app_name: "Deutshflix",
    app_sub: "\u0627\u0644\u062A\u062D\u0636\u064A\u0631 \u0627\u0644\u0634\u0627\u0645\u0644 \u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629 B1 \u0648 B2",
    choose_lang: "\u0627\u062E\u062A\u0631 \u0644\u063A\u0629 \u0627\u0644\u0648\u0627\u062C\u0647\u0629",
    welcome: "\u0645\u0631\u062D\u0628\u0627\u064B \u0628\u0643",
    auth_sub: "\u0633\u062C\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0623\u0648 \u0623\u0646\u0634\u0626 \u062D\u0633\u0627\u0628\u0627\u064B \u0641\u0631\u064A\u062F\u0627\u064B \u0644\u0644\u0645\u062A\u0627\u0628\u0639\u0629",
    username_ph: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 (\u062D\u0631\u0648\u0641 \u0648\u0623\u0631\u0642\u0627\u0645 \u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629)",
    pass_ph: "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 (6 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644)",
    login_btn: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644",
    signup_btn: "\u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628 \u062C\u062F\u064A\u062F",
    or_txt: "\u0623\u0648",
    guest_btn: "\u0645\u0639\u0627\u064A\u0646\u0629 4 \u062F\u0631\u0648\u0633 \u0645\u062C\u0627\u0646\u064A\u0629",
    forgot_pass: "\u0646\u0633\u064A\u062A \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631\u061F \u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628",
    lesen: "\u0627\u0644\u0642\u0631\u0627\u0621\u0629",
    horen: "\u0627\u0644\u0627\u0633\u062A\u0645\u0627\u0639",
    schreiben: "\u0627\u0644\u0643\u062A\u0627\u0628\u0629",
    sprechen: "\u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629",
    pruefung: "\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A",
    search_ph: "\u0627\u0628\u062D\u062B \u0639\u0646 \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062F\u0631\u0633...",
    upgrade_gold: "\u0627\u0644\u062A\u0631\u0642\u064A\u0629 \u0625\u0644\u0649 \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629",
    pro_badge: "PRO",
    trial_badge: "\u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629",
    free_badge: "\u0645\u062C\u0627\u0646\u064A",
    guest_badge: "\u0632\u0627\u0626\u0631",
    check_btn: "\u062A\u0635\u062D\u064A\u062D \u0627\u0644\u0625\u062C\u0627\u0628\u0627\u062A",
    reset_btn: "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629",
    back_btn: "\u0631\u062C\u0648\u0639",
    prev_lesson: "\u0627\u0644\u062F\u0631\u0633 \u0627\u0644\u0633\u0627\u0628\u0642",
    next_lesson: "\u0627\u0644\u062F\u0631\u0633 \u0627\u0644\u062A\u0627\u0644\u064A",
    gap_num: "\u0627\u062E\u062A\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0644\u0644\u0641\u0631\u0627\u063A \u0631\u0642\u0645",
    choose_word_gap: "\u0627\u062E\u062A\u0631 \u0627\u0644\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0644\u0641\u0631\u0627\u063A \u0631\u0642\u0645",
    story_memo: "\u0627\u0644\u0642\u0635\u0629 \u0627\u0644\u0645\u0633\u0627\u0639\u062F\u0629 \u0644\u0644\u062D\u0641\u0638",
    codes_tab: "\u0627\u0644\u0623\u0643\u0648\u0627\u062F",
    sentences_tab: "\u0627\u0644\u062C\u0645\u0644",
    correct: "\u0635\u062D\u064A\u062D",
    wrong: "\u062E\u0637\u0623",
    no_audio: "\u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0635\u0648\u062A\u064A \u063A\u064A\u0631 \u0645\u062A\u0648\u0641\u0631 \u062D\u0627\u0644\u064A\u0627\u064B",
    locked_title: "\u0645\u062D\u062A\u0648\u0649 \u0645\u062E\u0635\u0635 \u0644\u0644\u0645\u0634\u062A\u0631\u0643\u064A\u0646",
    locked_desc: "\u0642\u0645 \u0628\u062A\u0631\u0642\u064A\u0629 \u062D\u0633\u0627\u0628\u0643 \u0644\u0641\u062A\u062D \u062C\u0645\u064A\u0639 \u0627\u0644\u062F\u0631\u0648\u0633 \u0648\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0648\u0627\u0644\u062D\u0644\u0648\u0644 \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A\u0629.",
    install_title: "\u062A\u062D\u0645\u064A\u0644 \u062A\u0637\u0628\u064A\u0642 Deutshflix",
    install_desc: "\u0644\u0627 \u064A\u0645\u0643\u0646 \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u0623\u0648 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u0639\u0628\u0631 \u0627\u0644\u0645\u062A\u0635\u0641\u062D. \u0642\u0645 \u0628\u062A\u062D\u0645\u064A\u0644 \u0648\u062A\u062B\u0628\u064A\u062A \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643 \u0623\u0648\u0644\u0627\u064B\u060C \u062B\u0645 \u0627\u0641\u062A\u062D\u0647 \u0645\u0646 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0644\u0644\u062F\u062E\u0648\u0644 \u0648\u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629.",
    install_android: "\u062A\u062D\u0645\u064A\u0644 \u0644\u0644\u0623\u0646\u062F\u0631\u0648\u064A\u062F",
    install_ios: "\u062A\u062D\u0645\u064A\u0644 \u0644\u0644\u0622\u064A\u0641\u0648\u0646",
    install_windows: "\u062A\u062D\u0645\u064A\u0644 \u0644\u0644\u0648\u064A\u0646\u062F\u0648\u0632",
    install_btn: "\u062A\u062D\u0645\u064A\u0644 \u0648\u062A\u062B\u0628\u064A\u062A \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u0622\u0646",
    install_required_badge: "\u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u0645\u062B\u0628\u062A \u0641\u0642\u0637",
    install_terms_title: "\u0634\u0631\u0648\u0637 \u0627\u0644\u062A\u062D\u0645\u064A\u0644 \u0648\u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645",
    install_terms_1: "\u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u0623\u0648 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u0639\u0628\u0631 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D\u0629\u061B \u064A\u062C\u0628 \u062A\u062B\u0628\u064A\u062A \u062A\u0637\u0628\u064A\u0642 Deutshflix \u0623\u0648\u0644\u0627\u064B.",
    install_terms_2: "\u064A\u0639\u0645\u0644 \u0627\u0644\u062D\u0633\u0627\u0628 \u0628\u062C\u0644\u0633\u0629 \u0648\u0627\u062D\u062F\u0629 \u0646\u0634\u0637\u0629 \u0644\u0643\u0644 \u062C\u0647\u0627\u0632 \u0644\u0636\u0645\u0627\u0646 \u0627\u0644\u062D\u0645\u0627\u064A\u0629 \u0628\u0628\u0635\u0645\u0629 \u0627\u0644\u0647\u0627\u062A\u0641.",
    install_terms_3: "\u0628\u0639\u062F \u0627\u0644\u062A\u062B\u0628\u064A\u062A \u0639\u0644\u0649 \u0623\u0646\u062F\u0631\u0648\u064A\u062F \u0623\u0648 \u0622\u064A\u0641\u0648\u0646 \u0623\u0648 \u0648\u064A\u0646\u062F\u0648\u0632\u060C \u0627\u0641\u062A\u062D \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0645\u0646 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0644\u0644\u0645\u0634\u0627\u0631\u0643\u0629.",
    accept_terms_label: "\u0623\u0648\u0627\u0641\u0642 \u0639\u0644\u0649 \u0627\u0644\u0634\u0631\u0648\u0637 \u0648\u0623\u062A\u0639\u0647\u062F \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u0645\u062B\u0628\u062A \u0641\u0642\u0637",
    accept_terms_err: "\u064A\u0631\u062C\u0649 \u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0629 \u0639\u0644\u0649 \u0634\u0631\u0648\u0637 \u0627\u0644\u062A\u062D\u0645\u064A\u0644 \u0648\u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0623\u0648\u0644\u0627\u064B.",
    download_word: "\u062A\u062D\u0645\u064A\u0644",
    installing_now: "\u062C\u0627\u0631\u064A \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u062A\u062B\u0628\u064A\u062A \u0627\u0644\u0645\u0628\u0627\u0634\u0631...",
    install_success_msg: "\u062A\u0645 \u062A\u062B\u0628\u064A\u062A \u062A\u0637\u0628\u064A\u0642 Deutshflix \u0628\u0646\u062C\u0627\u062D! \u0627\u0641\u062A\u062D\u0647 \u0627\u0644\u0622\u0646 \u0645\u0646 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629.",
    install_fallback_note: "\u0627\u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637 \u0641\u064A \u0645\u062A\u0635\u0641\u062D Chrome \u0623\u0648 Edge \u0648\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u062A\u062B\u0628\u064A\u062A \u0644\u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u0623\u064A\u0642\u0648\u0646\u0629 \u0645\u0628\u0627\u0634\u0631\u0629.",
    ios_share_note: '\u062A\u0645 \u0641\u062A\u062D \u0642\u0627\u0626\u0645\u0629 iPhone \u2014 \u0627\u062E\u062A\u0631 "\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629" (Add to Home Screen).',
    download_app_btn: "\u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642",
    browser_preview_only_title: "\u0648\u0636\u0639 \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u0641\u0642\u0637 (4 \u062F\u0631\u0648\u0633 \u0645\u062C\u0627\u0646\u064A\u0629)",
    browser_preview_only_desc: "\u0644\u0627 \u064A\u0645\u0643\u0646 \u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628 \u0623\u0648 \u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u062A\u0635\u0641\u062D. \u0642\u0645 \u0628\u062A\u062D\u0645\u064A\u0644 \u0648\u062A\u062B\u0628\u064A\u062A \u062A\u0637\u0628\u064A\u0642 Deutshflix \u0623\u0648\u0644\u0627\u064B \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643 \u0644\u0644\u0645\u062A\u0627\u0628\u0639\u0629.",
    go_download_btn: "\u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u0622\u0646",
    display_zoom_label: "\u062A\u0643\u0628\u064A\u0631 \u0648\u062A\u0635\u063A\u064A\u0631 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0648\u0627\u0644\u062E\u0637",
    zoom_reset: "\u0627\u0641\u062A\u0631\u0627\u0636\u064A",
    preview_btn: "\u0645\u0639\u0627\u064A\u0646\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 (4 \u062F\u0631\u0648\u0633 \u0644\u0643\u0644 \u0642\u0633\u0645)",
    account_login_btn: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u062D\u0633\u0627\u0628\u0643",
    session_kicked: "\u062A\u0645 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0625\u0644\u0649 \u062D\u0633\u0627\u0628\u0643 \u0645\u0646 \u0647\u0627\u062A\u0641 \u0623\u0648 \u062C\u0644\u0633\u0629 \u0623\u062E\u0631\u0649. \u0644\u062D\u0645\u0627\u064A\u0629 \u062D\u0633\u0627\u0628\u0643 \u0648\u0628\u0635\u0645\u0629 \u0627\u0644\u062C\u0647\u0627\u0632\u060C \u062A\u0645 \u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u062C\u0644\u0633\u0629 \u0627\u0644\u0642\u062F\u064A\u0645\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B.",
    session_notice_title: "\u062A\u0646\u0628\u064A\u0647 \u0627\u0644\u0623\u0645\u0627\u0646 \u0648\u0627\u0644\u062C\u0644\u0633\u0629",
    ok_btn: "\u062D\u0633\u0646\u0627\u064B",
    days_left: "\u0627\u0644\u0623\u064A\u0627\u0645 \u0627\u0644\u0645\u062A\u0628\u0642\u064A\u0629",
    settings: "\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0648\u0627\u0644\u062D\u0633\u0627\u0628",
    logout: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062E\u0631\u0648\u062C",
    change_lang: "\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0644\u063A\u0629",
    keywords_btn: "\u0627\u0644\u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0645\u0641\u062A\u0627\u062D\u064A\u0629",
    translate_btn: "\u0627\u0644\u062A\u0631\u062C\u0645\u0629",
    ad_summary: "\u0645\u0644\u062E\u0635 \u0627\u0644\u0625\u0639\u0644\u0627\u0646",
    explanation: "\u0627\u0644\u062A\u0648\u0636\u064A\u062D",
    click_slot_hint: "\u0627\u0646\u0642\u0631 \u0647\u0646\u0627 \u062B\u0645 \u0627\u062E\u062A\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629",
    no_match_x: "\u0644\u0627 \u064A\u0648\u062C\u062F \u0625\u0639\u0644\u0627\u0646 \u0645\u0646\u0627\u0633\u0628 (X)",
    headings_label: "\u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646",
    situations_label: "\u0627\u0644\u062D\u0627\u0644\u0627\u062A",
    words_label: "\u0628\u0646\u0643 \u0627\u0644\u0643\u0644\u0645\u0627\u062A",
    modified_ver: "\u0627\u0644\u0645\u0639\u062F\u0644",
    versions_count: "\u0646\u0633\u062E",
    loading_lessons: "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062F\u0631\u0648\u0633 \u0627\u0644\u0643\u0627\u0645\u0644\u0629...",
    write_placeholder: "\u0627\u0643\u062A\u0628 \u0631\u0633\u0627\u0644\u062A\u0643 \u0628\u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629 \u0647\u0646\u0627...",
    draft_title: "\u0645\u0633\u0648\u062F\u0629 \u0627\u0644\u0631\u0633\u0627\u0644\u0629",
    words_word: "\u0643\u0644\u0645\u0629",
    analyze_btn: "\u062A\u062D\u0644\u064A\u0644 \u0648\u062A\u0635\u062D\u064A\u062D \u0627\u0644\u0631\u0633\u0627\u0644\u0629",
    analyzing_txt: "\u062C\u0627\u0631\u064A \u0641\u062D\u0635 \u0627\u0644\u0646\u0635 \u0648\u0627\u0644\u0642\u0648\u0627\u0639\u062F \u0648\u0627\u0644\u0645\u0647\u0627\u0645...",
    score_report: "\u062A\u0642\u0631\u064A\u0631 \u0627\u0644\u062A\u0642\u064A\u064A\u0645 \u0627\u0644\u0634\u0627\u0645\u0644",
    your_text: "\u0627\u0644\u0646\u0635 \u0627\u0644\u0630\u064A \u0643\u062A\u0628\u062A\u0647",
    copy_btn: "\u0646\u0633\u062E \u0627\u0644\u0646\u0635",
    copied_btn: "\u062A\u0645 \u0627\u0644\u0646\u0633\u062E",
    print_pdf: "\u0637\u0628\u0627\u0639\u0629 / PDF",
    mistakes_title: "\u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0648\u0627\u0644\u0623\u062E\u0637\u0627\u0621 \u0627\u0644\u0645\u0643\u062A\u0634\u0641\u0629",
    model_solution: "\u0627\u0644\u062D\u0644 \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A (Musterl\xF6sung)",
    hide_solution: "\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u062D\u0644 \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A",
    show_solution: "\u0639\u0631\u0636 \u0627\u0644\u062D\u0644 \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A",
    prep_notes: "\u0645\u0633\u0648\u062F\u0629 \u0627\u0644\u062A\u062D\u0636\u064A\u0631 \u0644\u0644\u0645\u062D\u0627\u062F\u062B\u0629",
    prep_placeholder: "\u0627\u0643\u062A\u0628 \u0623\u0641\u0643\u0627\u0631\u0643 \u0648\u062C\u0645\u0644\u0643 \u0644\u0644\u0639\u0631\u0636 \u0623\u0648 \u0627\u0644\u062D\u0648\u0627\u0631...",
    check_prep: "\u062A\u062D\u0644\u064A\u0644 \u0627\u0644\u062C\u0627\u0647\u0632\u064A\u0629",
    checklist_title: "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0647\u0627\u0645",
    admin_panel: "\u0644\u0648\u062D\u0629 \u0627\u0644\u0623\u062F\u0645\u0646",
    plan_15: "\u0628\u0627\u0642\u0629 15 \u064A\u0648\u0645\u0627\u064B",
    plan_30: "\u0627\u0644\u0628\u0627\u0642\u0629 \u0627\u0644\u0634\u0647\u0631\u064A\u0629 (30 \u064A\u0648\u0645\u0627\u064B)",
    pay_whatsapp: "\u062A\u0641\u0639\u064A\u0644 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628",
    pay_huawei: "\u0634\u0631\u0627\u0621 \u0639\u0628\u0631 Huawei IAP",
    wa_upgrade_msg: "\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u062A\u0641\u0639\u064A\u0644 \u0627\u0634\u062A\u0631\u0627\u0643 Deutshflix \u0644\u062D\u0633\u0627\u0628\u064A: ",
    wa_forgot_msg: "\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0646\u0633\u064A\u062A \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0644\u062D\u0633\u0627\u0628\u064A \u0641\u064A Deutshflix. \u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645: ",
    bad_username: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u064A\u062C\u0628 \u0623\u0646 \u064A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 3 \u0625\u0644\u0649 24 \u062D\u0631\u0641\u0627\u064B \u0623\u0648 \u0631\u0642\u0645\u0627\u064B \u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0627\u064B.",
    new_random: "\u0627\u0645\u062A\u062D\u0627\u0646 \u0639\u0634\u0648\u0627\u0626\u064A \u062C\u062F\u064A\u062F",
    level_label: "\u0627\u0644\u0645\u0633\u062A\u0648\u0649 (B1 / B2)",
    codes_check_btn: "\u062A\u0635\u062D\u064A\u062D",
    codes_next_part: "\u0627\u0644\u062C\u0632\u0621 \u0627\u0644\u062A\u0627\u0644\u064A",
    codes_retry: "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629",
    codes_back_list: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0642\u0627\u0626\u0645\u0629",
    codes_solution_lbl: "\u0627\u0644\u062D\u0644",
    codes_correct_ans: "\u0625\u062C\u0627\u0628\u0629 \u0635\u062D\u064A\u062D\u0629",
    codes_wrong_ans: "\u0625\u062C\u0627\u0628\u0629 \u062E\u0627\u0637\u0626\u0629",
    codes_story_lbl: "\u0642\u0635\u0629 \u0633\u0647\u0644\u0629 \u0644\u0644\u062D\u0641\u0638 :",
    codes_result_lbl: "Ergebnis",
    codes_needs_practice: "Braucht mehr \xDCbung",
    codes_good_job: "Gut gemacht",
    codes_perfect: "Perfekt",
    next_btn_short: "\u0627\u0644\u062A\u0627\u0644\u064A",
    codes_tag: "\u0623\u0643\u0648\u0627\u062F",
    horen_r_lbl: "\u0635\u062D\u064A\u062D",
    horen_f_lbl: "\u062E\u0637\u0623",
    horen_stmt_lbl: "\u0627\u0644\u062C\u0645\u0644\u0629",
    codes_check_item: "\u062A\u0635\u062D\u064A\u062D",
    sentence_fixes_title: "\u062A\u0635\u062D\u064A\u062D \u0627\u0644\u062C\u0645\u0644 \u0648\u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A \u0627\u0644\u062A\u062D\u0633\u064A\u0646",
    written_lbl: "\u0627\u0644\u062C\u0645\u0644\u0629 \u0627\u0644\u0645\u0643\u062A\u0648\u0628\u0629",
    better_lbl: "\u0627\u0644\u0635\u064A\u0627\u063A\u0629 \u0627\u0644\u0635\u062D\u064A\u062D\u0629 / \u0627\u0644\u0623\u0641\u0636\u0644",
    recommended_phrases_lbl: "\u0639\u0628\u0627\u0631\u0627\u062A \u0645\u0642\u062A\u0631\u062D\u0629 \u0644\u0644\u0627\u0645\u062A\u062D\u0627\u0646 (Redemittel)"
  },
  ma: {
    app_name: "Deutshflix",
    app_sub: "\u0627\u0644\u062A\u062D\u0636\u064A\u0631 \u0627\u0644\u0634\u0627\u0645\u0644 \u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629 B1 \u0648 B2",
    choose_lang: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0644\u063A\u0629 \u062F\u064A\u0627\u0644\u0643",
    welcome: "\u0645\u0631\u062D\u0628\u0627 \u0628\u064A\u0643",
    auth_sub: "\u062F\u062E\u0644 \u0644\u062D\u0633\u0627\u0628\u0643 \u0648\u0644\u0627 \u0635\u0627\u0648\u0628 \u062D\u0633\u0627\u0628 \u0641\u0631\u064A\u062F \u062C\u062F\u064A\u062F",
    username_ph: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 (\u062D\u0631\u0648\u0641 \u0648\u0623\u0631\u0642\u0627\u0645 \u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629)",
    pass_ph: "\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 (6 \u062D\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644)",
    login_btn: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644",
    signup_btn: "\u0641\u062A\u062D \u062D\u0633\u0627\u0628 \u062C\u062F\u064A\u062F",
    or_txt: "\u0623\u0648",
    guest_btn: "\u0645\u0639\u0627\u064A\u0646\u0629 4 \u062F\u0631\u0648\u0633 \u0645\u062C\u0627\u0646\u064A\u0629",
    forgot_pass: "\u0646\u0633\u064A\u062A\u064A \u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631\u061F \u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0627\u0646\u0627 \u0641 \u0648\u0627\u062A\u0633\u0627\u0628",
    lesen: "\u0627\u0644\u0642\u0631\u0627\u0621\u0629",
    horen: "\u0627\u0644\u0627\u0633\u062A\u0645\u0627\u0639",
    schreiben: "\u0627\u0644\u0643\u062A\u0627\u0628\u0629",
    sprechen: "\u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629",
    pruefung: "\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A",
    search_ph: "\u0642\u0644\u0628 \u0639\u0644\u0649 \u0633\u0645\u064A\u0629 \u0627\u0644\u062F\u0631\u0633...",
    upgrade_gold: "\u062A\u0631\u0642\u064A\u0629 \u0627\u0644\u062D\u0633\u0627\u0628 (Upgrade to Pro)",
    pro_badge: "PRO",
    trial_badge: "\u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629",
    free_badge: "\u0645\u062C\u0627\u0646\u064A",
    guest_badge: "\u0632\u0627\u0626\u0631",
    check_btn: "\u0635\u062D\u062D \u0627\u0644\u0625\u062C\u0627\u0628\u0627\u062A",
    reset_btn: "\u0639\u0627\u0648\u062F \u0645\u0646 \u0627\u0644\u0623\u0648\u0644",
    back_btn: "\u0631\u062C\u0648\u0639",
    prev_lesson: "\u0627\u0644\u062F\u0631\u0633 \u0627\u0644\u0633\u0627\u0628\u0642",
    next_lesson: "\u0627\u0644\u062F\u0631\u0633 \u0627\u0644\u062A\u0627\u0644\u064A",
    gap_num: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u062C\u0648\u0627\u0628 \u0644\u0644\u0641\u0631\u0627\u063A \u0631\u0642\u0645",
    choose_word_gap: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0643\u0644\u0645\u0629 \u0644\u0644\u0641\u0631\u0627\u063A \u0631\u0642\u0645",
    story_memo: "\u0627\u0644\u0642\u0635\u0629 \u0628\u0627\u0634 \u062A\u0639\u0642\u0644",
    codes_tab: "\u0627\u0644\u0623\u0643\u0648\u0627\u062F",
    sentences_tab: "\u0627\u0644\u062C\u0645\u0644",
    correct: "\u0635\u062D\u064A\u062D",
    wrong: "\u063A\u0644\u0637",
    no_audio: "\u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0635\u0648\u062A\u064A \u0645\u0627 \u0643\u0627\u064A\u0646\u0634 \u062F\u0627\u0628\u0627",
    locked_title: "\u0647\u0627\u062F \u0627\u0644\u062F\u0631\u0633 \u0645\u0642\u0641\u0648\u0644",
    locked_desc: "\u062F\u064A\u0631 \u0627\u0644\u062A\u0631\u0642\u064A\u0629 \u0628\u0627\u0634 \u062A\u0641\u062A\u062D \u0643\u0627\u0639 \u0627\u0644\u062F\u0631\u0648\u0633 \u0648\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0648\u0627\u0644\u062D\u0644\u0648\u0644.",
    install_title: "\u062A\u062D\u0645\u064A\u0644 \u062A\u0637\u0628\u064A\u0642 Deutshflix",
    install_desc: "\u0645\u0645\u0646\u0648\u0639 \u0627\u0644\u062A\u0635\u0641\u062D \u0623\u0648 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u0641\u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u0645\u0646 \u0627\u0644\u0645\u062A\u0635\u0641\u062D. \u062E\u0627\u0635\u0643 \u062A\u062D\u0645\u0651\u0644 \u0648\u062A\u062B\u0628\u062A \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0641\u0627\u0644\u062A\u064A\u0644\u064A\u0641\u0648\u0646 \u0623\u0648 \u0627\u0644\u0628\u064A\u0633\u064A \u0639\u0627\u062F \u062A\u0642\u062F\u0631 \u062A\u0641\u062A\u062D\u0648 \u0648\u062A\u0634\u0627\u0631\u0643 \u0641\u064A\u0647.",
    install_android: "\u062A\u062D\u0645\u064A\u0644 \u0644\u0644\u0623\u0646\u062F\u0631\u0648\u064A\u062F",
    install_ios: "\u062A\u062D\u0645\u064A\u0644 \u0644\u0644\u0622\u064A\u0641\u0648\u0646",
    install_windows: "\u062A\u062D\u0645\u064A\u0644 \u0644\u0644\u0648\u064A\u0646\u062F\u0648\u0632",
    install_btn: "\u062A\u062D\u0645\u064A\u0644 \u0648\u062A\u062B\u0628\u064A\u062A \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u062F\u0627\u0628\u0627",
    install_required_badge: "\u0645\u0633\u0645\u0648\u062D \u0641\u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u0645\u062B\u0628\u062A \u0641\u0642\u0637",
    install_terms_title: "\u0634\u0631\u0648\u0637 \u0627\u0644\u062A\u062D\u0645\u064A\u0644 \u0648\u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645",
    install_terms_1: "\u0645\u0645\u0646\u0648\u0639 \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u0623\u0648 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u0641\u0627\u0644\u0645\u062A\u0635\u0641\u062D\u061B \u062E\u0627\u0635 \u0627\u0644\u062A\u062D\u0645\u064A\u0644 \u0648\u0627\u0644\u062A\u062B\u0628\u064A\u062A \u0623\u0648\u0644\u0627.",
    install_terms_2: "\u0627\u0644\u062D\u0633\u0627\u0628 \u0645\u062D\u0645\u064A \u0628\u0628\u0635\u0645\u0629 \u0627\u0644\u062C\u0647\u0627\u0632 \u0643\u064A\u062E\u062F\u0645 \u0641 \u062C\u0647\u0627\u0632 \u0648\u0627\u062D\u062F \u0641\u0642\u0637.",
    install_terms_3: "\u0645\u0646 \u0628\u0639\u062F \u0627\u0644\u062A\u062B\u0628\u064A\u062A \u0639\u0644\u0649 \u0623\u0646\u062F\u0631\u0648\u064A\u062F \u0623\u0648 \u0622\u064A\u0641\u0648\u0646 \u0623\u0648 \u0648\u064A\u0646\u062F\u0648\u0632\u060C \u0627\u0641\u062A\u062D Deutshflix \u0645\u0646 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629.",
    accept_terms_label: "\u0645\u0648\u0627\u0641\u0642 \u0639\u0644\u0649 \u0627\u0644\u0634\u0631\u0648\u0637 \u0648\u0628\u063A\u064A\u062A \u0646\u062D\u0645\u0651\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642",
    accept_terms_err: "\u0639\u0627\u0641\u0627\u0643 \u0648\u0627\u0641\u0642 \u0639\u0644\u0649 \u0634\u0631\u0648\u0637 \u0627\u0644\u062A\u062D\u0645\u064A\u0644 \u0623\u0648\u0644\u0627 \u0628\u0627\u0634 \u064A\u062E\u062F\u0645 \u0627\u0644\u062A\u062D\u0645\u064A\u0644.",
    download_word: "\u062A\u062D\u0645\u064A\u0644",
    installing_now: "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644 \u0648\u0627\u0644\u062A\u062B\u0628\u064A\u062A \u0627\u0644\u0645\u0628\u0627\u0634\u0631...",
    install_success_msg: "\u062A\u062B\u0628\u0651\u062A \u062A\u0637\u0628\u064A\u0642 Deutshflix \u0628\u0646\u062C\u0627\u062D! \u0627\u0641\u062A\u062D\u0648 \u062F\u0627\u0628\u0627 \u0645\u0646 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629.",
    install_fallback_note: "\u0627\u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637 \u0645\u0628\u0627\u0634\u0631\u0629 \u0641\u064A Chrome \u0623\u0648 Edge \u0628\u0627\u0634 \u062A\u0637\u0644\u0639 \u0646\u0627\u0641\u0630\u0629 \u0627\u0644\u062A\u062B\u0628\u064A\u062A \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A.",
    ios_share_note: '\u062A\u0641\u062A\u062D\u0627\u062A \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0622\u064A\u0641\u0648\u0646 \u2014 \u0627\u062E\u062A\u0627\u0631 "Add to Home Screen" \u0628\u0627\u0634 \u064A\u0628\u0627\u0646 \u0627\u0644\u062A\u0637\u0628\u064A\u0642.',
    download_app_btn: "\u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642",
    browser_preview_only_title: "\u0648\u0636\u0639 \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u0641\u0642\u0637 (4 \u062F\u0631\u0648\u0633 \u0645\u062C\u0627\u0646\u064A\u0629)",
    browser_preview_only_desc: "\u0645\u0627 \u062A\u0642\u062F\u0631\u0634 \u062A\u0635\u0627\u0648\u0628 \u062D\u0633\u0627\u0628 \u0648\u0644\u0627 \u062A\u0631\u0642\u064A \u0644\u0628\u0631\u0648 \u0641\u0627\u0644\u0645\u062A\u0635\u0641\u062D. \u062E\u0627\u0635\u0643 \u062A\u062D\u0645\u0651\u0644 \u0648\u062A\u062B\u0628\u062A \u062A\u0637\u0628\u064A\u0642 Deutshflix \u0641 \u062C\u0647\u0627\u0632\u0643 \u0639\u0627\u062F \u062A\u0642\u062F\u0631 \u062A\u0633\u062C\u0644 \u0648\u062A\u0631\u0642\u064A.",
    go_download_btn: "\u0645\u0634\u064A \u0646\u062D\u0645\u0651\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642",
    display_zoom_label: "\u062A\u0642\u0631\u064A\u0628 \u0648\u062A\u0643\u0628\u064A\u0631 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0648\u0627\u0644\u062E\u0637",
    zoom_reset: "\u0639\u0627\u062F\u064A",
    preview_btn: "\u0645\u0639\u0627\u064A\u0646\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 (4 \u062F\u0631\u0648\u0633 \u0641 \u0643\u0644 \u0642\u0633\u0645)",
    account_login_btn: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u062D\u0633\u0627\u0628\u0643",
    session_kicked: "\u062A\u0645 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u062D\u0633\u0627\u0628\u0643 \u0645\u0646 \u062A\u064A\u0644\u064A\u0641\u0648\u0646 \u0623\u0648 \u062C\u0644\u0633\u0629 \u0623\u062E\u0631\u0649. \u0644\u062D\u0645\u0627\u064A\u0629 \u0627\u0644\u062D\u0633\u0627\u0628 \u0628\u0628\u0635\u0645\u0629 \u0627\u0644\u0647\u0627\u062A\u0641\u060C \u062A\u0645 \u0625\u062E\u0631\u0627\u062C \u0647\u0627\u062F \u0627\u0644\u062C\u0644\u0633\u0629 \u0623\u0648\u062A\u0648\u0645\u0627\u062A\u064A\u0643\u064A\u0627\u064B.",
    session_notice_title: "\u062A\u0646\u0628\u064A\u0647 \u0627\u0644\u062C\u0644\u0633\u0629 \u0648\u0627\u0644\u0623\u0645\u0627\u0646",
    ok_btn: "\u0648\u0627\u062E\u0627",
    days_left: "\u0627\u0644\u0623\u064A\u0627\u0645 \u0627\u0644\u0644\u064A \u0628\u0642\u0627\u062A",
    settings: "\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0648\u0627\u0644\u062D\u0633\u0627\u0628",
    logout: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062E\u0631\u0648\u062C",
    change_lang: "\u0628\u062F\u0644 \u0627\u0644\u0644\u063A\u0629",
    keywords_btn: "\u0627\u0644\u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0645\u0641\u062A\u0627\u062D\u064A\u0629",
    translate_btn: "\u0627\u0644\u062A\u0631\u062C\u0645\u0629",
    ad_summary: "\u0645\u0644\u062E\u0635 \u0627\u0644\u0625\u0639\u0644\u0627\u0646",
    explanation: "\u0627\u0644\u0634\u0631\u062D \u0648\u0627\u0644\u062A\u0648\u0636\u064A\u062D",
    click_slot_hint: "\u0643\u0644\u064A\u0643\u064A \u0647\u0646\u0627 \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u062C\u0648\u0627\u0628 \u0627\u0644\u0645\u0646\u0627\u0633\u0628",
    no_match_x: "\u0645\u0627 \u0643\u0627\u064A\u0646 \u062D\u062A\u0649 \u0625\u0639\u0644\u0627\u0646 \u0645\u0646\u0627\u0633\u0628 (X)",
    headings_label: "\u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646",
    situations_label: "\u0627\u0644\u062D\u0627\u0644\u0627\u062A",
    words_label: "\u0627\u0644\u0643\u0644\u0645\u0627\u062A",
    modified_ver: "\u0627\u0644\u0645\u0639\u062F\u0644",
    versions_count: "\u0646\u0633\u062E",
    loading_lessons: "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0643\u0627\u0639 \u0627\u0644\u062F\u0631\u0648\u0633...",
    write_placeholder: "\u0643\u062A\u0628 \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0628\u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629 \u0647\u0646\u0627...",
    draft_title: "\u0645\u0633\u0648\u062F\u0629 \u0627\u0644\u0631\u0633\u0627\u0644\u0629",
    words_word: "\u0643\u0644\u0645\u0629",
    analyze_btn: "\u0635\u062D\u062D \u0648\u062D\u0644\u0644 \u0627\u0644\u0631\u0633\u0627\u0644\u0629",
    analyzing_txt: "\u062C\u0627\u0631\u064A \u0641\u062D\u0635 \u0627\u0644\u0646\u0635 \u0648\u0627\u0644\u0642\u0648\u0627\u0639\u062F...",
    score_report: "\u062A\u0642\u0631\u064A\u0631 \u0627\u0644\u062A\u0646\u0642\u064A\u0637 \u0648\u0627\u0644\u062A\u0635\u062D\u064A\u062D",
    your_text: "\u0627\u0644\u0646\u0635 \u062F\u064A\u0627\u0644\u0643",
    copy_btn: "\u0646\u0633\u062E \u0627\u0644\u0646\u0635",
    copied_btn: "\u062A\u0646\u0633\u062E \u0627\u0644\u0646\u0635",
    print_pdf: "\u062D\u0641\u0638 PDF / \u0637\u0628\u0627\u0639\u0629",
    mistakes_title: "\u0627\u0644\u0623\u062E\u0637\u0627\u0621 \u0648\u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0627\u062A",
    model_solution: "\u0627\u0644\u062D\u0644 \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A (Musterl\xF6sung)",
    hide_solution: "\u062E\u0628\u064A \u0627\u0644\u062D\u0644 \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A",
    show_solution: "\u0634\u0648\u0641 \u0627\u0644\u062D\u0644 \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A",
    prep_notes: "\u0627\u0644\u062A\u062D\u0636\u064A\u0631 \u0644\u0644\u0645\u062D\u0627\u062F\u062B\u0629",
    prep_placeholder: "\u0643\u062A\u0628 \u0627\u0644\u0623\u0641\u0643\u0627\u0631 \u0648\u0627\u0644\u062C\u0645\u0644 \u062F\u064A\u0627\u0644\u0643 \u0647\u0646\u0627...",
    check_prep: "\u0641\u062D\u0635 \u0627\u0644\u062C\u0627\u0647\u0632\u064A\u0629",
    checklist_title: "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0646\u0642\u0627\u0637",
    admin_panel: "\u0644\u0648\u062D\u0629 \u0627\u0644\u0623\u062F\u0645\u0646",
    plan_15: "\u0639\u0631\u0636 15 \u064A\u0648\u0645",
    plan_30: "\u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0634\u0647\u0631\u064A (30 \u064A\u0648\u0645)",
    pay_whatsapp: "\u062A\u0641\u0639\u064A\u0644 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628",
    pay_huawei: "\u0634\u0631\u0627\u0621 \u0639\u0628\u0631 Huawei IAP",
    wa_upgrade_msg: "\u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064A\u0643\u0645\u060C \u0628\u063A\u064A\u062A \u0646\u0641\u0639\u0644 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0641\u064A Deutshflix. \u0627\u0644\u062D\u0633\u0627\u0628 \u062F\u064A\u0627\u0644\u064A: ",
    wa_forgot_msg: "\u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064A\u0643\u0645\u060C \u0646\u0633\u064A\u062A \u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u0641\u064A Deutshflix. \u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645: ",
    bad_username: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u062E\u0627\u0635 \u064A\u0643\u0648\u0646 \u0641\u064A\u0647 \u0645\u0646 3 \u0644\u0640 24 \u062D\u0631\u0641 \u0648\u0644\u0627 \u0631\u0642\u0645 \u0628\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629.",
    new_random: "\u0639\u0634\u0648\u0627\u0626\u064A \u062C\u062F\u064A\u062F",
    level_label: "\u0627\u0644\u0645\u0633\u062A\u0648\u0649 (B1 / B2)",
    codes_check_btn: "\u062A\u0635\u062D\u064A\u062D",
    codes_next_part: "\u0627\u0644\u062C\u0632\u0621 \u0627\u0644\u062A\u0627\u0644\u064A",
    codes_retry: "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629",
    codes_back_list: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0642\u0627\u0626\u0645\u0629",
    codes_solution_lbl: "\u0627\u0644\u062D\u0644",
    codes_correct_ans: "\u0625\u062C\u0627\u0628\u0629 \u0635\u062D\u064A\u062D\u0629",
    codes_wrong_ans: "\u0625\u062C\u0627\u0628\u0629 \u062E\u0627\u0637\u0626\u0629",
    codes_story_lbl: "\u0642\u0635\u0629 \u0633\u0647\u0644\u0629 \u0644\u0644\u062D\u0641\u0638 :",
    codes_result_lbl: "Ergebnis",
    codes_needs_practice: "Braucht mehr \xDCbung",
    codes_good_job: "Gut gemacht",
    codes_perfect: "Perfekt",
    next_btn_short: "\u0627\u0644\u062A\u0627\u0644\u064A",
    codes_tag: "\u0623\u0643\u0648\u0627\u062F",
    horen_r_lbl: "\u0635\u062D\u064A\u062D",
    horen_f_lbl: "\u063A\u0644\u0637",
    horen_stmt_lbl: "\u0627\u0644\u062C\u0645\u0644\u0629",
    codes_check_item: "\u062A\u0635\u062D\u064A\u062D",
    sentence_fixes_title: "\u062A\u0635\u062D\u064A\u062D \u0627\u0644\u062C\u0645\u0644 \u0648\u0627\u0642\u062A\u0631\u0627\u062D \u0635\u064A\u0627\u063A\u0629 \u0623\u062D\u0633\u0646",
    written_lbl: "\u0627\u0644\u062C\u0645\u0644\u0629 \u062F\u064A\u0627\u0644\u0643",
    better_lbl: "\u0627\u0644\u0635\u064A\u0627\u063A\u0629 \u0627\u0644\u0635\u062D\u064A\u062D\u0629 \u0648\u0627\u0644\u0623\u062D\u0633\u0646",
    recommended_phrases_lbl: "\u0639\u0628\u0627\u0631\u0627\u062A \u0632\u0648\u064A\u0646\u0629 \u0644\u0644\u0627\u0645\u062A\u062D\u0627\u0646 (Redemittel)"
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
    check_btn: "Check Answers",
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
    codes_check_btn: "Check",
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
    codes_check_item: "Check",
    sentence_fixes_title: "Sentence Corrections & Better Formulations",
    written_lbl: "Your Sentence",
    better_lbl: "Corrected / Better Version",
    recommended_phrases_lbl: "Recommended Exam Phrases (Redemittel)"
  },
  fr: {
    app_name: "Deutshflix",
    app_sub: "Pr\xE9paration compl\xE8te B1 & B2 en Allemand",
    choose_lang: "Choisir la langue",
    welcome: "Bienvenue",
    auth_sub: "Connectez-vous ou cr\xE9ez un compte unique",
    username_ph: "Nom d utilisateur",
    pass_ph: "Mot de passe (min. 6 caract\xE8res)",
    login_btn: "Se connecter",
    signup_btn: "Cr\xE9er un compte",
    or_txt: "ou",
    guest_btn: "Aper\xE7u gratuit (4 le\xE7ons)",
    forgot_pass: "Mot de passe oubli\xE9 ? Support WhatsApp",
    lesen: "Lecture",
    horen: "\xC9coute",
    schreiben: "\xC9criture",
    sprechen: "Expression",
    pruefung: "Examens",
    search_ph: "Rechercher une le\xE7on...",
    upgrade_gold: "Passer \xE0 Pro",
    pro_badge: "PRO",
    trial_badge: "Essai gratuit",
    free_badge: "Gratuit",
    guest_badge: "Invit\xE9",
    check_btn: "V\xE9rifier",
    reset_btn: "Recommencer",
    back_btn: "Retour",
    prev_lesson: "Pr\xE9c\xE9dent",
    next_lesson: "Suivant",
    gap_num: "Choisir pour le trou",
    choose_word_gap: "Choisir le mot",
    story_memo: "Histoire m\xE9mo",
    codes_tab: "Codes",
    sentences_tab: "Audio",
    correct: "Correct",
    wrong: "Faux",
    no_audio: "Audio indisponible",
    locked_title: "Contenu Pro verrouill\xE9",
    locked_desc: "Passez \xE0 Pro pour d\xE9bloquer toutes les le\xE7ons et examens.",
    install_title: "T\xE9l\xE9charger Deutshflix",
    install_desc: "L'aper\xE7u dans le navigateur est d\xE9sactiv\xE9. T\xE9l\xE9chargez et installez Deutshflix sur votre appareil pour participer.",
    install_android: "T\xE9l\xE9charger Android",
    install_ios: "T\xE9l\xE9charger iPhone",
    install_windows: "T\xE9l\xE9charger Windows",
    install_btn: "T\xE9l\xE9charger et installer",
    install_required_badge: "Application install\xE9e uniquement",
    install_terms_title: "Conditions de t\xE9l\xE9chargement",
    install_terms_1: "L'utilisation dans le navigateur n'est pas autoris\xE9e ; l'installation est obligatoire.",
    install_terms_2: "Protection \xE0 appareil unique activ\xE9e pour chaque compte.",
    install_terms_3: "Ouvrez Deutshflix depuis votre \xE9cran d'accueil apr\xE8s installation.",
    accept_terms_label: "J'accepte les conditions d'utilisation",
    accept_terms_err: "Veuillez d'abord accepter les conditions.",
    download_word: "T\xE9l\xE9charger",
    installing_now: "Installation directe en cours...",
    install_success_msg: "Deutshflix est install\xE9 ! Ouvrez-le depuis votre \xE9cran d'accueil.",
    install_fallback_note: "Ouvrez cette page dans Chrome ou Edge pour lancer l\u2019installation directe.",
    ios_share_note: 'Choisissez "Sur l\u2019\xE9cran d\u2019accueil" dans le menu iPhone ouvert.',
    download_app_btn: "T\xE9l\xE9charger",
    browser_preview_only_title: "Mode Aper\xE7u Uniquement (4 le\xE7ons)",
    browser_preview_only_desc: "La cr\xE9ation de compte et le passage \xE0 Pro sont d\xE9sactiv\xE9s dans le navigateur. T\xE9l\xE9chargez et installez l'application Deutshflix d'abord.",
    go_download_btn: "T\xE9l\xE9charger l'application",
    display_zoom_label: "Taille et zoom de texte",
    zoom_reset: "D\xE9faut",
    preview_btn: "Aper\xE7u gratuit (4 le\xE7ons)",
    account_login_btn: "Connexion au compte",
    session_kicked: "Une connexion a \xE9t\xE9 d\xE9tect\xE9e sur un autre appareil. Cette session a \xE9t\xE9 ferm\xE9e automatiquement.",
    session_notice_title: "Alerte de session",
    ok_btn: "OK",
    days_left: "Jours restants",
    settings: "Param\xE8tres & Compte",
    logout: "D\xE9connexion",
    change_lang: "Changer de langue",
    keywords_btn: "Mots-cl\xE9s",
    translate_btn: "Traduction",
    ad_summary: "R\xE9sum\xE9",
    explanation: "Explication",
    click_slot_hint: "Cliquez ici puis choisissez un titre",
    no_match_x: "Aucune annonce (X)",
    headings_label: "Titres",
    situations_label: "Situations",
    words_label: "Mots",
    modified_ver: "Modifi\xE9",
    versions_count: "versions",
    loading_lessons: "Chargement des le\xE7ons...",
    write_placeholder: "R\xE9digez votre lettre en allemand...",
    draft_title: "Votre brouillon",
    words_word: "mots",
    analyze_btn: "Corriger et \xE9valuer",
    analyzing_txt: "Analyse de la grammaire et des points...",
    score_report: "Rapport d \xE9valuation",
    your_text: "Votre texte",
    copy_btn: "Copier",
    copied_btn: "Copi\xE9",
    print_pdf: "Imprimer / PDF",
    mistakes_title: "Remarques et corrections",
    model_solution: "Solution mod\xE8le",
    hide_solution: "Masquer la solution",
    show_solution: "Voir la solution",
    prep_notes: "Notes de pr\xE9paration",
    prep_placeholder: "Pr\xE9parez vos id\xE9es en allemand...",
    check_prep: "V\xE9rifier la pr\xE9paration",
    checklist_title: "Checklist",
    admin_panel: "Panneau Admin",
    plan_15: "Offre 15 jours",
    plan_30: "Offre mensuelle (30 jours)",
    pay_whatsapp: "Activer via WhatsApp",
    pay_huawei: "Acheter via Huawei IAP",
    wa_upgrade_msg: "Bonjour, je souhaite activer Deutshflix Pro. Utilisateur: ",
    wa_forgot_msg: "Bonjour, j ai oubli\xE9 mon mot de passe. Utilisateur: ",
    bad_username: "Le nom d'utilisateur doit contenir entre 3 et 24 caract\xE8res ou chiffres.",
    new_random: "Nouveau al\xE9atoire",
    level_label: "Niveau (B1 / B2)",
    codes_check_btn: "Corriger",
    codes_next_part: "Partie suivante",
    codes_retry: "R\xE9essayer",
    codes_back_list: "Retour \xE0 la liste",
    codes_solution_lbl: "Solution",
    codes_correct_ans: "Bonne r\xE9ponse",
    codes_wrong_ans: "Mauvaise r\xE9ponse",
    codes_story_lbl: "Histoire m\xE9mo :",
    codes_result_lbl: "R\xE9sultat",
    codes_needs_practice: "\xC0 retravailler",
    codes_good_job: "Bien jou\xE9",
    codes_perfect: "Parfait",
    next_btn_short: "Suivant",
    codes_tag: "Codes",
    horen_r_lbl: "Vrai",
    horen_f_lbl: "Faux",
    horen_stmt_lbl: "Affirmation",
    codes_check_item: "V\xE9rifier",
    sentence_fixes_title: "Corrections de phrases et am\xE9liorations",
    written_lbl: "Votre phrase",
    better_lbl: "Version corrig\xE9e / am\xE9lior\xE9e",
    recommended_phrases_lbl: "Expressions recommand\xE9es (Redemittel)"
  },
  de: {
    app_name: "Deutshflix",
    app_sub: "Pr\xFCfungsvorbereitung Deutsch B1 & B2",
    choose_lang: "Sprache w\xE4hlen",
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
    horen: "H\xF6ren",
    schreiben: "Schreiben",
    sprechen: "Sprechen",
    pruefung: "Pr\xFCfungen",
    search_ph: "Thema suchen...",
    upgrade_gold: "Upgrade auf Pro",
    pro_badge: "PRO",
    trial_badge: "Testphase",
    free_badge: "Kostenlos",
    guest_badge: "Gast",
    check_btn: "Antworten pr\xFCfen",
    reset_btn: "Zur\xFCcksetzen",
    back_btn: "Zur\xFCck",
    prev_lesson: "Vorherige",
    next_lesson: "N\xE4chste",
    gap_num: "L\xFCcke Nummer",
    choose_word_gap: "Wort f\xFCr L\xFCcke w\xE4hlen",
    story_memo: "Merkhilfe",
    codes_tab: "Codes",
    sentences_tab: "H\xF6rtexte",
    correct: "Richtig",
    wrong: "Falsch",
    no_audio: "Audio derzeit nicht verf\xFCgbar",
    locked_title: "Pro-Inhalt gesperrt",
    locked_desc: "Upgrade auf Pro f\xFCr alle Lektionen und Pr\xFCfungen.",
    install_title: "Deutshflix App herunterladen",
    install_desc: "Die Nutzung im Browser ist nicht m\xF6glich. Bitte laden Sie Deutshflix zuerst auf Ihr Ger\xE4t herunter.",
    install_android: "F\xFCr Android laden",
    install_ios: "F\xFCr iPhone laden",
    install_windows: "F\xFCr Windows laden",
    install_btn: "App jetzt herunterladen",
    install_required_badge: "Nur als App",
    install_terms_title: "Nutzungs- & Downloadbedingungen",
    install_terms_1: "Vorschau und Teilnahme im Browser sind gesperrt; zuerst App installieren.",
    install_terms_2: "Einzelger\xE4t-Schutz gilt f\xFCr jedes Konto.",
    install_terms_3: "\xD6ffnen Sie Deutshflix nach der Installation vom Startbildschirm.",
    accept_terms_label: "Ich akzeptiere die Nutzungsbedingungen",
    accept_terms_err: "Bitte akzeptieren Sie zuerst die Bedingungen.",
    download_word: "Download",
    installing_now: "Direkte Installation l\xE4uft...",
    install_success_msg: "Deutshflix wurde installiert! \xD6ffnen Sie die App vom Startbildschirm.",
    install_fallback_note: "\xD6ffnen Sie diese Seite direkt in Chrome oder Edge f\xFCr die Installation.",
    ios_share_note: 'W\xE4hlen Sie "Zum Home-Bildschirm" im ge\xF6ffneten iPhone-Men\xFC.',
    download_app_btn: "App laden",
    browser_preview_only_title: "Nur Browser-Vorschau (4 Lektionen)",
    browser_preview_only_desc: "Registrierung und Pro-Upgrade sind im Browser deaktiviert. Laden Sie zuerst die Deutshflix-App herunter.",
    go_download_btn: "Zum App-Download",
    display_zoom_label: "App- & Schriftgr\xF6\xDFe",
    zoom_reset: "Standard",
    preview_btn: "Kostenlose Vorschau (4 Lektionen)",
    account_login_btn: "Mit Konto anmelden",
    session_kicked: "Anmeldung auf einem anderen Ger\xE4t erkannt. Diese Sitzung wurde aus Sicherheitsgr\xFCnden beendet.",
    session_notice_title: "Sitzungshinweis",
    ok_btn: "Verstanden",
    days_left: "Verbleibende Tage",
    settings: "Einstellungen & Konto",
    logout: "Abmelden",
    change_lang: "Sprache \xE4ndern",
    keywords_btn: "Schl\xFCsselw\xF6rter",
    translate_btn: "\xDCbersetzung",
    ad_summary: "Zusammenfassung",
    explanation: "Erkl\xE4rung",
    click_slot_hint: "Hier klicken und \xDCberschrift w\xE4hlen",
    no_match_x: "Keine passende Anzeige (X)",
    headings_label: "\xDCberschriften",
    situations_label: "Situationen",
    words_label: "W\xF6rter",
    modified_ver: "Ge\xE4ndert",
    versions_count: "Versionen",
    loading_lessons: "Lektionen werden geladen...",
    write_placeholder: "Schreiben Sie Ihren Brief hier...",
    draft_title: "Ihr Entwurf",
    words_word: "W\xF6rter",
    analyze_btn: "Brief pr\xFCfen & bewerten",
    analyzing_txt: "Grammatik und Aufgabenpunkte werden gepr\xFCft...",
    score_report: "Bewertungsbericht",
    your_text: "Ihr geschriebener Text",
    copy_btn: "Kopieren",
    copied_btn: "Kopiert",
    print_pdf: "Drucken / PDF",
    mistakes_title: "Hinweise & Korrekturen",
    model_solution: "Musterl\xF6sung",
    hide_solution: "L\xF6sung ausblenden",
    show_solution: "Musterl\xF6sung zeigen",
    prep_notes: "Vorbereitungsnotizen",
    prep_placeholder: "Notieren Sie Stichpunkte f\xFCr Ihre Pr\xE4sentation...",
    check_prep: "Vorbereitung pr\xFCfen",
    checklist_title: "Checkliste",
    admin_panel: "Admin-Bereich",
    plan_15: "15-Tage-Paket",
    plan_30: "Monatspaket (30 Tage)",
    pay_whatsapp: "Per WhatsApp aktivieren",
    pay_huawei: "\xDCber Huawei IAP kaufen",
    wa_upgrade_msg: "Hallo, ich m\xF6chte Deutshflix Pro aktivieren. Benutzername: ",
    wa_forgot_msg: "Hallo, ich habe mein Passwort vergessen. Benutzername: ",
    bad_username: "Der Benutzername muss 3 bis 24 englische Buchstaben oder Zahlen enthalten.",
    new_random: "Neu mischen",
    level_label: "Stufe (B1 / B2)",
    codes_check_btn: "Pr\xFCfen",
    codes_next_part: "N\xE4chster Teil",
    codes_retry: "Erneut versuchen",
    codes_back_list: "Zur\xFCck zur Liste",
    codes_solution_lbl: "L\xF6sung",
    codes_correct_ans: "Richtige Antwort",
    codes_wrong_ans: "Falsche Antwort",
    codes_story_lbl: "Merkgeschichte:",
    codes_result_lbl: "Ergebnis",
    codes_needs_practice: "Braucht mehr \xDCbung",
    codes_good_job: "Gut gemacht",
    codes_perfect: "Perfekt",
    next_btn_short: "Weiter",
    codes_tag: "Codes",
    horen_r_lbl: "Richtig",
    horen_f_lbl: "Falsch",
    horen_stmt_lbl: "Aussage",
    codes_check_item: "Pr\xFCfen",
    sentence_fixes_title: "Satzkorrekturen & bessere Formulierungen",
    written_lbl: "Ihr Satz",
    better_lbl: "Korrigierte / bessere Version",
    recommended_phrases_lbl: "Empfohlene Redemittel"
  },
  fa: {
    lesen: "\u062E\u0648\u0627\u0646\u062F\u0646",
    horen: "\u0634\u0646\u06CC\u062F\u0646",
    schreiben: "\u0646\u0648\u0634\u062A\u0646",
    sprechen: "\u0635\u062D\u0628\u062A \u06A9\u0631\u062F\u0646",
    pruefung: "\u0622\u0632\u0645\u0648\u0646\u200C\u0647\u0627",
    preview_btn: "\u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 \u0631\u0627\u06CC\u06AF\u0627\u0646 (\u06F4 \u062F\u0631\u0633)",
    session_kicked: "\u062D\u0633\u0627\u0628 \u0634\u0645\u0627 \u062F\u0631 \u062F\u0633\u062A\u06AF\u0627\u0647 \u062F\u06CC\u06AF\u0631\u06CC \u0628\u0627\u0632 \u0634\u062F \u0648 \u0627\u06CC\u0646 \u0646\u0634\u0633\u062A \u0628\u0631\u0627\u06CC \u0627\u0645\u0646\u06CC\u062A \u0628\u0633\u062A\u0647 \u0634\u062F.",
    keywords_btn: "\u06A9\u0644\u06CC\u062F\u0648\u0627\u0698\u0647\u200C\u0647\u0627",
    prev_lesson: "\u0642\u0628\u0644\u06CC",
    next_lesson: "\u0628\u0639\u062F\u06CC",
    analyze_btn: "\u0628\u0631\u0631\u0633\u06CC \u0648 \u0646\u0645\u0631\u0647\u200C\u062F\u0647\u06CC",
    codes_check_btn: "\u0628\u0631\u0631\u0633\u06CC",
    codes_next_part: "\u0628\u062E\u0634 \u0628\u0639\u062F\u06CC",
    codes_retry: "\u062A\u0644\u0627\u0634 \u0645\u062C\u062F\u062F",
    codes_back_list: "\u0628\u0627\u0632\u06AF\u0634\u062A \u0628\u0647 \u0641\u0647\u0631\u0633\u062A",
    codes_solution_lbl: "\u067E\u0627\u0633\u062E",
    codes_correct_ans: "\u067E\u0627\u0633\u062E \u062F\u0631\u0633\u062A",
    codes_wrong_ans: "\u067E\u0627\u0633\u062E \u0627\u0634\u062A\u0628\u0627\u0647",
    codes_story_lbl: "\u062F\u0627\u0633\u062A\u0627\u0646 \u06A9\u0645\u06A9\u06CC :",
    codes_result_lbl: "\u0646\u062A\u06CC\u062C\u0647",
    codes_needs_practice: "\u0646\u06CC\u0627\u0632 \u0628\u0647 \u062A\u0645\u0631\u06CC\u0646 \u0628\u06CC\u0634\u062A\u0631",
    codes_good_job: "\u0639\u0627\u0644\u06CC \u0628\u0648\u062F",
    codes_perfect: "\u0641\u0648\u0642\u200C\u0627\u0644\u0639\u0627\u062F\u0647",
    next_btn_short: "\u0628\u0639\u062F\u06CC",
    codes_tag: "\u06A9\u062F\u0647\u0627",
    horen_r_lbl: "\u062F\u0631\u0633\u062A",
    horen_f_lbl: "\u0646\u0627\u062F\u0631\u0633\u062A",
    horen_stmt_lbl: "\u062C\u0645\u0644\u0647",
    codes_check_item: "\u0628\u0631\u0631\u0633\u06CC",
    sentence_fixes_title: "\u0627\u0635\u0644\u0627\u062D \u062C\u0645\u0644\u0627\u062A \u0648 \u067E\u06CC\u0634\u0646\u0647\u0627\u062F\u0647\u0627\u06CC \u0628\u0647\u062A\u0631",
    written_lbl: "\u062C\u0645\u0644\u0647 \u0634\u0645\u0627",
    better_lbl: "\u0646\u0633\u062E\u0647 \u0635\u062D\u06CC\u062D / \u0628\u0647\u062A\u0631",
    recommended_phrases_lbl: "\u0639\u0628\u0627\u0631\u0627\u062A \u067E\u06CC\u0634\u0646\u0647\u0627\u062F\u06CC \u0627\u0645\u062A\u062D\u0627\u0646 (Redemittel)"
  },
  hi: {
    lesen: "\u092A\u0922\u093C\u0928\u093E",
    horen: "\u0938\u0941\u0928\u0928\u093E",
    schreiben: "\u0932\u093F\u0916\u0928\u093E",
    sprechen: "\u092C\u094B\u0932\u0928\u093E",
    pruefung: "\u092A\u0930\u0940\u0915\u094D\u0937\u093E\u090F\u0902",
    preview_btn: "\u092E\u0941\u092B\u094D\u0924 \u092A\u0942\u0930\u094D\u0935\u093E\u0935\u0932\u094B\u0915\u0928 (4 \u092A\u093E\u0920)",
    session_kicked: "\u0926\u0942\u0938\u0930\u0947 \u0921\u093F\u0935\u093E\u0907\u0938 \u0938\u0947 \u0932\u0949\u0917\u093F\u0928 \u0939\u0941\u0906, \u0938\u0941\u0930\u0915\u094D\u0937\u093E \u0915\u0947 \u0932\u093F\u090F \u092F\u0939 \u0938\u0924\u094D\u0930 \u092C\u0902\u0926 \u0939\u094B \u0917\u092F\u093E \u0939\u0948\u0964",
    keywords_btn: "\u092E\u0941\u0916\u094D\u092F \u0936\u092C\u094D\u0926",
    prev_lesson: "\u092A\u093F\u091B\u0932\u093E",
    next_lesson: "\u0905\u0917\u0932\u093E",
    analyze_btn: "\u091C\u093E\u0902\u091A\u0947\u0902 \u0914\u0930 \u0905\u0902\u0915 \u092A\u093E\u090F\u0902",
    codes_check_btn: "\u091C\u093E\u0902\u091A\u0947\u0902",
    codes_next_part: "\u0905\u0917\u0932\u093E \u092D\u093E\u0917",
    codes_retry: "\u092A\u0941\u0928\u0903 \u092A\u094D\u0930\u092F\u093E\u0938 \u0915\u0930\u0947\u0902",
    codes_back_list: "\u0938\u0942\u091A\u0940 \u092A\u0930 \u0932\u094C\u091F\u0947\u0902",
    codes_solution_lbl: "\u0909\u0924\u094D\u0924\u0930",
    codes_correct_ans: "\u0938\u0939\u0940 \u0909\u0924\u094D\u0924\u0930",
    codes_wrong_ans: "\u0917\u0932\u0924 \u0909\u0924\u094D\u0924\u0930",
    codes_story_lbl: "\u092F\u093E\u0926 \u0930\u0916\u0928\u0947 \u0915\u0940 \u0915\u0939\u093E\u0928\u0940:",
    codes_result_lbl: "\u092A\u0930\u093F\u0923\u093E\u092E",
    codes_needs_practice: "\u0905\u0927\u093F\u0915 \u0905\u092D\u094D\u092F\u093E\u0938 \u0915\u0940 \u0906\u0935\u0936\u094D\u092F\u0915\u0924\u093E",
    codes_good_job: "\u092C\u0939\u0941\u0924 \u092C\u0922\u093C\u093F\u092F\u093E",
    codes_perfect: "\u0909\u0924\u094D\u0915\u0943\u0937\u094D\u091F",
    next_btn_short: "\u0905\u0917\u0932\u093E",
    codes_tag: "\u0915\u094B\u0921\u094D\u0938",
    horen_r_lbl: "\u0938\u0939\u0940",
    horen_f_lbl: "\u0917\u0932\u0924",
    horen_stmt_lbl: "\u0915\u0925\u0928",
    codes_check_item: "\u091C\u093E\u0902\u091A\u0947\u0902",
    sentence_fixes_title: "\u0935\u093E\u0915\u094D\u092F \u0938\u0941\u0927\u093E\u0930 \u0914\u0930 \u092C\u0947\u0939\u0924\u0930 \u0938\u0941\u091D\u093E\u0935",
    written_lbl: "\u0906\u092A\u0915\u093E \u0935\u093E\u0915\u094D\u092F",
    better_lbl: "\u0938\u0939\u0940 / \u092C\u0947\u0939\u0924\u0930 \u0935\u093E\u0915\u094D\u092F",
    recommended_phrases_lbl: "\u0905\u0928\u0941\u0936\u0902\u0938\u093F\u0924 \u0935\u093E\u0915\u094D\u092F\u093E\u0902\u0936 (Redemittel)"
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
    codes_check_btn: "Periksa",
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
    codes_check_item: "Periksa",
    sentence_fixes_title: "Koreksi Kalimat & Saran Lebih Baik",
    written_lbl: "Kalimat Anda",
    better_lbl: "Versi Benar / Lebih Baik",
    recommended_phrases_lbl: "Frasa Disarankan (Redemittel)"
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
    codes_check_btn: "Suriin",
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
    codes_check_item: "Suriin",
    sentence_fixes_title: "Mga Pagwawasto ng Pangungusap",
    written_lbl: "Pangungusap Mo",
    better_lbl: "Mas Maayos na Bersyon",
    recommended_phrases_lbl: "Inirerekomendang Parirala (Redemittel)"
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
    codes_check_btn: "Sahihisha",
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
    codes_check_item: "Sahihisha",
    sentence_fixes_title: "Marekebisho ya Sentensi",
    written_lbl: "Sentensi Yako",
    better_lbl: "Toleo Sahihi / Bora",
    recommended_phrases_lbl: "Misemo Iliyopendekezwa (Redemittel)"
  },
  uz: {
    lesen: "O'qish",
    horen: "Tinglash",
    schreiben: "Yozish",
    sprechen: "Gapirish",
    pruefung: "Imtihonlar",
    preview_btn: "Bepul ko\u2018rish (4 dars)",
    session_kicked: "Boshqa qurilmadan kirildi. Xavfsizlik uchun ushbu seans yakunlandi.",
    keywords_btn: "Kalit so\u2018zlar",
    prev_lesson: "Oldingi",
    next_lesson: "Keyingi",
    analyze_btn: "Tekshirish va Baholash",
    codes_check_btn: "Tekshirish",
    codes_next_part: "Keyingi qism",
    codes_retry: "Qayta urinish",
    codes_back_list: "Ro\u2018yxatga qaytish",
    codes_solution_lbl: "Yechim",
    codes_correct_ans: "To\u2018g\u2018ri javob",
    codes_wrong_ans: "Noto\u2018g\u2018ri javob",
    codes_story_lbl: "Eslab qolish hikoyasi:",
    codes_result_lbl: "Natija",
    codes_needs_practice: "Ko\u2018proq mashq kerak",
    codes_good_job: "Yaxshi bajarildi",
    codes_perfect: "Mukammal",
    next_btn_short: "Keyingi",
    codes_tag: "Kodlar",
    horen_r_lbl: "To\u2018g\u2018ri",
    horen_f_lbl: "Noto\u2018g\u2018ri",
    horen_stmt_lbl: "Gap",
    codes_check_item: "Tekshirish",
    sentence_fixes_title: "Gaplarni tuzatish va tavsiyalar",
    written_lbl: "Sizning gapingiz",
    better_lbl: "To\u2018g\u2018ri / yaxshiroq shakl",
    recommended_phrases_lbl: "Tavsiya etilgan iboralar (Redemittel)"
  },
  ne: {
    lesen: "\u092A\u0922\u093E\u0907",
    horen: "\u0938\u0941\u0928\u093E\u0907",
    schreiben: "\u0932\u0947\u0916\u093E\u0907",
    sprechen: "\u092C\u094B\u0932\u093E\u0907",
    pruefung: "\u092A\u0930\u0940\u0915\u094D\u0937\u093E\u0939\u0930\u0942",
    preview_btn: "\u0928\u093F:\u0936\u0941\u0932\u094D\u0915 \u092A\u0942\u0930\u094D\u0935\u093E\u0935\u0932\u094B\u0915\u0928 (\u096A \u092A\u093E\u0920)",
    session_kicked: "\u0905\u0930\u094D\u0915\u094B \u0921\u093F\u092D\u093E\u0907\u0938\u092C\u093E\u091F \u0932\u0917\u0907\u0928 \u092D\u092F\u094B\u0964 \u092F\u094B \u0938\u0924\u094D\u0930 \u0938\u094D\u0935\u0924\u0903 \u092C\u0928\u094D\u0926 \u092D\u092F\u094B\u0964",
    keywords_btn: "\u092E\u0941\u0916\u094D\u092F \u0936\u092C\u094D\u0926\u0939\u0930\u0942",
    prev_lesson: "\u0905\u0918\u093F\u0932\u094D\u0932\u094B",
    next_lesson: "\u0905\u0930\u094D\u0915\u094B",
    analyze_btn: "\u091C\u093E\u0901\u091A \u0930 \u092E\u0942\u0932\u094D\u092F\u093E\u0919\u094D\u0915\u0928",
    codes_check_btn: "\u091C\u093E\u0901\u091A \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D",
    codes_next_part: "\u0905\u0930\u094D\u0915\u094B \u092D\u093E\u0917",
    codes_retry: "\u092B\u0947\u0930\u093F \u092A\u094D\u0930\u092F\u093E\u0938 \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D",
    codes_back_list: "\u0938\u0942\u091A\u0940\u092E\u093E \u092B\u0930\u094D\u0915\u0928\u0941\u0939\u094B\u0938\u094D",
    codes_solution_lbl: "\u0909\u0924\u094D\u0924\u0930",
    codes_correct_ans: "\u0938\u0939\u0940 \u0909\u0924\u094D\u0924\u0930",
    codes_wrong_ans: "\u0917\u0932\u0924 \u0909\u0924\u094D\u0924\u0930",
    codes_story_lbl: "\u0938\u092E\u094D\u091D\u0928\u0947 \u0915\u0925\u093E:",
    codes_result_lbl: "\u0928\u0924\u093F\u091C\u093E",
    codes_needs_practice: "\u0925\u092A \u0905\u092D\u094D\u092F\u093E\u0938 \u0906\u0935\u0936\u094D\u092F\u0915 \u091B",
    codes_good_job: "\u0927\u0947\u0930\u0948 \u0930\u093E\u092E\u094D\u0930\u094B",
    codes_perfect: "\u0909\u0924\u094D\u0915\u0943\u0937\u094D\u091F",
    next_btn_short: "\u0905\u0930\u094D\u0915\u094B",
    codes_tag: "\u0915\u094B\u0921\u0939\u0930\u0942",
    horen_r_lbl: "\u0938\u0939\u0940",
    horen_f_lbl: "\u0917\u0932\u0924",
    horen_stmt_lbl: "\u0915\u0925\u0928",
    codes_check_item: "\u091C\u093E\u0901\u091A \u0917\u0930\u094D\u0928\u0941\u0939\u094B\u0938\u094D",
    sentence_fixes_title: "\u0935\u093E\u0915\u094D\u092F \u0938\u0941\u0927\u093E\u0930 \u0930 \u0930\u093E\u092E\u094D\u0930\u094B \u0938\u0941\u091D\u093E\u0935",
    written_lbl: "\u0924\u092A\u093E\u0908\u0902\u0915\u094B \u0935\u093E\u0915\u094D\u092F",
    better_lbl: "\u0938\u0939\u0940 / \u0930\u093E\u092E\u094D\u0930\u094B \u0930\u0942\u092A",
    recommended_phrases_lbl: "\u0938\u0941\u091D\u093E\u0935 \u0917\u0930\u093F\u090F\u0915\u093E \u0935\u093E\u0915\u094D\u092F\u093E\u0902\u0936 (Redemittel)"
  }
};
const t = (key, lang) => UI_TEXTS?.[lang]?.[key] || UI_TEXTS?.en?.[key] || UI_TEXTS?.ar?.[key] || key;
const isRtlLang = (lang) => lang === "ar" || lang === "ma" || lang === "fa";
const hasArabicChars = (s) => /[\u0600-\u06FF]/.test(String(s || ""));
const normalizeTitle = (s) => (s || "").toString().toLowerCase().replace(/\(\s*\d*\s*معدل\s*\)|معدل|إضافي/g, "").replace(/[\s\-_/.]+/g, "").trim();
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
const IDB_NAME = "tz_content_cache";
const IDB_STORE = "bundles";
let __FREE_SAHLA_SNAPSHOT = null;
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
        if (Array.isArray(src[lv].horen[k])) src[lv].horen[k] = cap(src[lv].horen[k]);
      }
      if (src[lv].horen.codes) {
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
      for (const k of ["teil1", "teil2", "teil3"]) {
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
      if (data.codes.teil3Items) {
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
    for (const k of ["teil1", "teil2", "teil3"]) {
      window.SAHLA_DATA[lvl].sprechen[k] = mergeArr(window.SAHLA_DATA[lvl].sprechen[k], data[k]);
    }
  }
}
const TRANS_CACHE = {};
const TRANS_INFLIGHT = /* @__PURE__ */ new Map();
const TRANS_TTL_MS = 30 * 86400 * 1e3;
const TRANS_QUEUE = [];
let transActive = 0;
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
const AutoTrans = React.memo(function AutoTrans2({ text, lang, forceTranslateArabic }) {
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
const LessonTitle = React.memo(function LessonTitle2({ title, lang }) {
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
const SmartTrans = React.memo(function SmartTrans2({ obj, lang }) {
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
const Icon = {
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
  LogOut: ({ c = "currentColor", s = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }), /* @__PURE__ */ React.createElement("polyline", { points: "16 17 21 12 16 7" }), /* @__PURE__ */ React.createElement("line", { x1: "21", y1: "12", x2: "9", y2: "12" }))
};
const themeInk = (isB2) => isB2 ? "var(--b2-ink)" : "var(--primary-ink)";
const themeSoft = (isB2) => isB2 ? "var(--b2-soft)" : "var(--primary-soft)";
const LogoImage = ({ size = 44 }) => /* @__PURE__ */ React.createElement(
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
const DE_STOPWORDS = /* @__PURE__ */ new Set([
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
  "f\xFCr",
  "\xFCber",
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
  "k\xF6nnen",
  "muss",
  "m\xFCssen",
  "soll",
  "sollen",
  "will",
  "wollen",
  "m\xF6chte",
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
const UMLAUT_ASCII_MAP = [
  [/\bfur\b/g, "f\xFCr"],
  [/\bFur\b/g, "F\xFCr"],
  [/\buber\b/g, "\xFCber"],
  [/\bUber\b/g, "\xDCber"],
  [/\bmochte\b/g, "m\xF6chte"],
  [/\bMochte\b/g, "M\xF6chte"],
  [/\bmochten\b/g, "m\xF6chten"],
  [/\bkonnen\b/g, "k\xF6nnen"],
  [/\bkonnte\b/g, "k\xF6nnte"],
  [/\bmussen\b/g, "m\xFCssen"],
  [/\bmusste\b/g, "m\xFCsste"],
  [/\bware\b/g, "w\xE4re"],
  [/\bgrusse\b/gi, "Gr\xFC\xDFe"],
  [/\bgruesse\b/gi, "Gr\xFC\xDFe"],
  [/\bstrasse\b/gi, "Stra\xDFe"],
  [/\bgross\b/g, "gro\xDF"],
  [/\bgrosse\b/g, "gro\xDFe"],
  [/\bweiss\b/g, "wei\xDF"],
  [/\bheisst\b/g, "hei\xDFt"],
  [/\bverstandnis\b/gi, "Verst\xE4ndnis"],
  [/\bmoglich\b/g, "m\xF6glich"],
  [/\bnaturlich\b/g, "nat\xFCrlich"],
  [/\bbeschaftigt\b/g, "besch\xE4ftigt"],
  [/\bpunktlich\b/g, "p\xFCnktlich"],
  [/\bwunsche\b/g, "w\xFCnsche"],
  [/\bfruher\b/g, "fr\xFCher"],
  [/\bspater\b/g, "sp\xE4ter"],
  [/\bgrosser\b/g, "gr\xF6\xDFer"],
  [/\bglucklich\b/g, "gl\xFCcklich"],
  [/\blosen\b/g, "l\xF6sen"],
  [/\bhoren\b/g, "h\xF6ren"],
  [/\bprufung\b/gi, "Pr\xFCfung"],
  [/\bmit freundlichen grussen\b/gi, "Mit freundlichen Gr\xFC\xDFen"]
];
const COMMON_NOUNS_LOWER = [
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
  "pr\xFCfung",
  "brief",
  "antwort",
  "l\xF6sung",
  "vorteil",
  "nachteil",
  "grund",
  "beispiel",
  "frage",
  "idee",
  "m\xF6glichkeit",
  "information",
  "rechnung",
  "fehler",
  "service",
  "beschwerde",
  "vertrag",
  "kosten",
  "preis",
  "qualit\xE4t",
  "angebot"
];
const GRAMMAR_PATTERNS = [
  {
    re: /\b(ich)\s+(habe|hatte)\b([^,.;!?]*?)\b(gegangen|gefahren|gekommen|geblieben|gestorben|gewesen|aufgestanden|eingeschlafen|angekommen|abgereist)\b/gi,
    fixFn: (m, p1, p2, mid, p3) => `${p1 === "Ich" ? "Ich" : "ich"} ${p2.toLowerCase() === "hatte" ? "war" : "bin"}${mid}${p3}`,
    explain: "Bewegungs- und Zustandsverben wie \u201Egehen/fahren/kommen/bleiben/sein\u201C bilden das Perfekt mit \u201Esein\u201C, nicht mit \u201Ehaben\u201C.",
    type: "Grammatik (Perfekt)"
  },
  {
    re: /\b(ich)\s+(gehen|fahren|kommen|arbeiten|wohnen|lernen|machen|brauchen|denken|glauben|finden|sagen|haben|müssen|können|wollen)\b/gi,
    fixFn: (_m, p1, verb) => {
      const low = verb.toLowerCase();
      const map = { gehen: "gehe", fahren: "fahre", kommen: "komme", arbeiten: "arbeite", wohnen: "wohne", lernen: "lerne", machen: "mache", brauchen: "brauche", denken: "denke", glauben: "glaube", finden: "finde", sagen: "sage", haben: "habe", m\u00FCssen: "muss", k\u00F6nnen: "kann", wollen: "will" };
      return `${p1} ${map[low] || verb}`;
    },
    explain: "Konjugationsfehler bei \u201Eich\u201C: Das Verb braucht die 1.-Person-Singular-Endung (z. B. \u201Eich gehe / ich habe / ich kann\u201C).",
    type: "Konjugation"
  },
  {
    re: /\b(wir|sie|Sie)\s+(geht|macht|braucht|arbeitet|lernt|hat|ist|kann|muss|will)\b/g,
    fixFn: (_m, p1, verb) => {
      const map = { geht: "gehen", macht: "machen", braucht: "brauchen", arbeitet: "arbeiten", lernt: "lernen", hat: "haben", ist: "sind", kann: "k\xF6nnen", muss: "m\xFCssen", will: "wollen" };
      return `${p1} ${map[verb] || verb}`;
    },
    explain: "Plural / H\xF6flichkeitsform (\u201Ewir/sie/Sie\u201C) verlangt die Infinitiv-Endung (-en / sind / haben).",
    type: "Konjugation"
  },
  {
    re: /\b(weil|dass|obwohl|wenn)\s+(ich|wir|er|sie|es|man|du)\s+(habe|bin|kann|muss|will|möchte|gehe|mache|finde|ist|hat|sind|haben)\s+([^,.;!?]+)/gi,
    fixFn: (_m, conj, subj, verb, rest) => `${conj} ${subj} ${rest.trim()} ${verb}`,
    explain: "Nebensatz-Wortstellung: Nach \u201Eweil / dass / obwohl / wenn\u201C steht das konjugierte Verb am Ende des Nebensatzes.",
    type: "Satzbau (Nebensatz)"
  },
  {
    re: /\b(deshalb|deswegen|trotzdem|außerdem|dann|danach)\s+(ich|wir|er|sie|es|man)\s+([a-zäöüß]+)/gi,
    fixFn: (_m, adv, subj, verb) => `${adv} ${verb} ${subj}`,
    explain: "Inversion (Position 1): Nach Konjunktionaladverbien wie \u201Edeshalb / au\xDFerdem / trotzdem\u201C kommt zuerst das Verb (Position 2), dann das Subjekt.",
    type: "Satzbau (Inversion)"
  },
  {
    re: /\bwegen\s+(dem|einem)\s+([a-zäöüß]+)/gi,
    fixFn: (_m, art, noun) => `wegen ${art === "dem" ? "des" : "eines"} ${noun.charAt(0).toUpperCase() + noun.slice(1)}s`,
    explain: "Standardsprache B2: Die Pr\xE4position \u201Ewegen\u201C wird bevorzugt mit dem Genitiv verwendet (\u201Ewegen des ...\u201C).",
    type: "Kasus (Genitiv)"
  }
];
const UPGRADE_PHRASES = [
  {
    re: /\bich\s+(denke|glaube)\s*,?\s*dass\b/gi,
    replaceWith: "Meiner Meinung nach ... / Ich bin der Ansicht, dass",
    fixInline: "Ich bin der Ansicht, dass",
    reason: "Gehobenere B1/B2-Ausdrucksweise statt einfachem \u201Eich denke/glaube\u201C."
  },
  {
    re: /\bdas ist sehr gut\b/gi,
    replaceWith: "Das bietet einen gro\xDFen Vorteil / Das halte ich f\xFCr sehr sinnvoll",
    fixInline: "das halte ich f\xFCr sehr sinnvoll",
    reason: "Differenziertere Bewertung f\xFCr Telc B1/B2 statt \u201Esehr gut\u201C."
  },
  {
    re: /\bdas ist schlecht\b/gi,
    replaceWith: "Das sehe ich kritisch / Das bringt leider Nachteile mit sich",
    fixInline: "das sehe ich eher kritisch",
    reason: "Pr\xE4zisere Formulierung f\xFCr Vor- und Nachteile."
  },
  {
    re: /\bich will\b/gi,
    replaceWith: "ich m\xF6chte / ich w\xFCrde gerne",
    fixInline: "ich m\xF6chte gerne",
    reason: "H\xF6flichere und pr\xFCfungsangemessene Ausdrucksweise (\u201Em\xF6chte\u201C statt \u201Ewill\u201C)."
  },
  {
    re: /\bich bin einverstanden\b(?!\s+mit|\s*,?\s*dass)/gi,
    replaceWith: "Damit bin ich v\xF6llig einverstanden / Dem stimme ich zu",
    fixInline: "Damit bin ich v\xF6llig einverstanden",
    reason: "Typische Redewendung f\xFCr Dialog & Diskussion im Telc-Format."
  }
];
function extractGermanKeywords(item, contextArr = []) {
  if (Array.isArray(item?.keywords) && item.keywords.length > 0) {
    return item.keywords.filter(Boolean).slice(0, 8);
  }
  const sourceParts = [];
  if (item?.de) sourceParts.push(item.de);
  if (item?.explain) sourceParts.push(item.explain);
  if (item?.exp) sourceParts.push(item.exp);
  if (item?.summary) sourceParts.push(item.summary);
  if (Array.isArray(contextArr)) {
    contextArr.forEach((c) => {
      if (c?.de) sourceParts.push(c.de);
    });
  }
  const tokens = sourceParts.join(" ").replace(/[.,!?;:"'()\[\]]/g, " ").split(/\s+/).map((w) => w.trim()).filter((w) => w.length >= 4 && !DE_STOPWORDS.has(w.toLowerCase()));
  const unique = [];
  const seen = /* @__PURE__ */ new Set();
  for (const w of tokens) {
    const low = w.toLowerCase();
    if (!seen.has(low)) {
      seen.add(low);
      unique.push(w);
    }
    if (unique.length >= 6) break;
  }
  return unique;
}
function renderHighlightedText(text, keywords, enabled) {
  const str = String(text || "");
  if (!enabled || !Array.isArray(keywords) || keywords.length === 0) {
    return str;
  }
  const valid = keywords.map((k) => String(k || "").trim()).filter((k) => k.length >= 3).sort((a, b) => b.length - a.length).slice(0, 12);
  if (valid.length === 0) return str;
  const escaped = valid.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(${escaped.join("|")})`, "gi");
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
    notes.push("Am Satzanfang wird das erste Wort gro\xDFgeschrieben.");
    types.add("Gro\xDF-/Kleinschreibung");
  }
  for (const noun of COMMON_NOUNS_LOWER) {
    const re = new RegExp(`\\b(der|die|das|ein|eine|einen|einem|einer|mein|meine|meinen|meinem|dein|deine|dieser|diese|dieses|kein|keine|keinen|viele|neue|gute|wichtige)\\s+(${noun})\\b`, "g");
    if (re.test(fixed)) {
      fixed = fixed.replace(re, (_m, art, n) => `${art} ${n.charAt(0).toUpperCase() + n.slice(1)}`);
      notes.push("Nomen im Deutschen werden immer gro\xDFgeschrieben.");
      types.add("Rechtschreibung");
    }
  }
  for (const [re, rep] of UMLAUT_ASCII_MAP) {
    if (re.test(fixed)) {
      fixed = fixed.replace(re, rep);
      notes.push(`Umlaute/\xDF korrigiert (\u201E${rep}\u201C).`);
      types.add("Umlaute & \xDF");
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
    notes.push("Satzende mit einem Punkt (.) oder Fragezeichen (?) abschlie\xDFen.");
    types.add("Zeichensetzung");
  }
  if (/^[a-zäöüß]/.test(fixed)) {
    fixed = fixed.charAt(0).toUpperCase() + fixed.slice(1);
  }
  if (notes.length === 0 && fixed === orig) return null;
  return {
    original: orig,
    better: fixed,
    type: Array.from(types).slice(0, 2).join(" \xB7 ") || "Korrektur",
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
    "Zusammenfassend l\xE4sst sich sagen, dass wir eine gemeinsame L\xF6sung finden sollten."
  ] : [
    "Ich schreibe Ihnen, weil ich mich \xFCber ... informieren / beschweren m\xF6chte.",
    "Dar\xFCber hinaus m\xF6chte ich betonen, dass ...",
    "Aus diesem Grund schlage ich vor, dass ...",
    "F\xFCr eine baldige R\xFCckmeldung w\xE4re ich Ihnen sehr dankbar."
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
      issue: "Fehlende oder unvollst\xE4ndige Anrede am Briefanfang.",
      suggestion: "Beginnen Sie z. B. mit \u201ESehr geehrte Damen und Herren,\u201C oder \u201ELiebe/r ...,\u201C."
    });
  }
  if (!hasClosing) {
    mistakes.push({
      type: "Struktur",
      issue: "Fehlende Gru\xDFformel am Ende des Briefes.",
      suggestion: "Beenden Sie den Text passend mit \u201EMit freundlichen Gr\xFC\xDFen\u201C oder \u201EViele Gr\xFC\xDFe\u201C."
    });
  }
  if (wordCount < Math.round(minW * 0.65)) {
    mistakes.push({
      type: "Umfang",
      issue: `Der Text ist zu kurz (${wordCount} W\xF6rter, empfohlen: ${minW}-${maxW}).`,
      suggestion: "Erweitern Sie Ihre Argumente und f\xFCgen Sie konkrete Beispiele zu jedem Leitpunkt hinzu."
    });
  } else if (wordCount > maxW + 55) {
    mistakes.push({
      type: "Umfang",
      issue: `Der Text ist etwas zu lang (${wordCount} W\xF6rter).`,
      suggestion: "Formulieren Sie Ihre S\xE4tze kompakter und konzentrieren Sie sich auf die Aufgabenpunkte."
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
      issue: `M\xF6glicherweise fehlen Details zu ${missingPoints.length} Aufgabenpunkt(en):`,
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
  const connectors = ["weil", "obwohl", "deshalb", "au\xDFerdem", "zudem", "jedoch", "allerdings", "dar\xFCber hinaus", "zun\xE4chst", "schlie\xDFlich", "erstens", "zweitens", "trotzdem", "denn", "damit"];
  const usedConnectors = connectors.filter((c) => new RegExp(`\\b${c}\\b`, "i").test(text));
  if (usedConnectors.length < 2 && wordCount >= 35) {
    mistakes.push({
      type: "Wortschatz & Verkn\xFCpfung",
      issue: "Es wurden wenige Konnektoren verwendet.",
      suggestion: "Nutzen Sie Satzverbindungen wie \u201Edeshalb\u201C, \u201Eau\xDFerdem\u201C, \u201Eobwohl\u201C, \u201Edar\xFCber hinaus\u201C oder \u201Eallerdings\u201C."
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
      { key: "task", label: "Aufgabenbew\xE4ltigung", score: taskScore, max: 5 },
      { key: "language", label: "Sprache & Korrektheit", score: langScore, max: 5 },
      { key: "vocab", label: "Wortschatz & Koh\xE4renz", score: vocabScore, max: 5 }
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
    "dar\xFCber hinaus",
    "au\xDFerdem",
    "deshalb",
    "weil",
    "obwohl",
    "ich schlage vor",
    "was h\xE4ltst du",
    "wie finden sie",
    "zusammenfassend",
    "erstens",
    "zweitens",
    "schlie\xDFlich"
  ];
  const usedPhrases = connectors.filter((p) => lower.includes(p));
  const hasIntro = /(guten tag|hallo|mein thema|heute möchte ich|ich spreche über|wir sollen|lass uns)/i.test(text.slice(0, 180));
  const hasConclusion = /(zusammenfassend|vielen dank|was meinst du|wie siehst du|einverstanden|abgemacht|schluss)/i.test(text.slice(-200));
  const mistakes = [];
  if (!hasIntro && wordCount >= 10) {
    mistakes.push({
      type: "Einstieg / Struktur",
      issue: "Fehlende Begr\xFC\xDFung oder klare Themeneinf\xFChrung am Anfang.",
      suggestion: "Beginnen Sie z. B. mit \u201EHallo / Guten Tag, heute m\xF6chte ich \xFCber ... sprechen.\u201C"
    });
  }
  if (!hasConclusion && wordCount >= 25) {
    mistakes.push({
      type: "Abschluss / Interaktion",
      issue: "Fehlende Schlussfolgerung oder R\xFCckfrage an den Gespr\xE4chspartner.",
      suggestion: "Schlie\xDFen Sie passend ab, z. B. \u201EZusammenfassend l\xE4sst sich sagen ...\u201C oder \u201EWas meinst du dazu?\u201C"
    });
  }
  if (wordCount < Math.round(minW * 0.65)) {
    mistakes.push({
      type: "Umfang",
      issue: `Ihre Notizen/S\xE4tze sind noch kurz (${wordCount} W\xF6rter, Ziel: ${minW}-${maxW}).`,
      suggestion: "Formulieren Sie 4\u20136 vollst\xE4ndige S\xE4tze mit Begr\xFCndung (\u201Eweil / deshalb\u201C) und einem konkreten Beispiel."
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
      suggestion: "Nutzen Sie Ausdr\xFCcke wie \u201EMeiner Meinung nach\u201C, \u201EEinerseits ... andererseits\u201C, \u201EAu\xDFerdem\u201C oder \u201EIch schlage vor, dass ...\u201C."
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
      { key: "task", label: "Aufgabenbew\xE4ltigung", score: taskScore, max: 5 },
      { key: "interaction", label: "Struktur & Interaktion", score: interactionScore, max: 5 },
      { key: "vocab", label: "Wortschatz & Redemittel", score: vocabScore, max: 5 },
      { key: "grammar", label: "Sprache & Korrektheit", score: grammarScore, max: 5 }
    ],
    mistakes,
    sentenceFeedback,
    recommendedPhrases: buildRecommendedPhrases(lesson, "sprechen", lower)
  };
}
function SplashScreen() {
  return /* @__PURE__ */ React.createElement("div", { className: "splash-screen" }, /* @__PURE__ */ React.createElement(LogoImage, { size: 84 }), /* @__PURE__ */ React.createElement("h1", { className: "de", style: { fontSize: "1.85rem", fontWeight: 900, margin: "18px 0 6px", color: "var(--text)" } }, "Deutshflix"), /* @__PURE__ */ React.createElement("p", { className: "de", style: { color: "var(--muted)", fontSize: "0.92rem", margin: 0 } }, "Deutsch B1 & B2 \xB7 Telc Vorbereitung"), /* @__PURE__ */ React.createElement("div", { style: { width: 42, height: 4, borderRadius: 4, background: "var(--primary)", marginTop: 22, opacity: 0.85 } }));
}
function LanguageScreen({ onSelect, initialLang }) {
  return /* @__PURE__ */ React.createElement("div", { className: "auth-screen" }, /* @__PURE__ */ React.createElement("div", { className: "auth-card" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 18 } }, /* @__PURE__ */ React.createElement(LogoImage, { size: 46 }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "1.15rem" } }, "Deutshflix"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.84rem", color: "var(--muted)" } }, t("choose_lang", initialLang || "ma")))), /* @__PURE__ */ React.createElement("div", { className: "lang-grid" }, LANGS.map((l) => /* @__PURE__ */ React.createElement("button", { key: l.c, type: "button", onClick: () => onSelect(l.c), className: `lang-btn ${initialLang === l.c ? "active" : ""}` }, /* @__PURE__ */ React.createElement("span", { className: "letter", style: { width: 28, height: 28, fontSize: "0.72rem" } }, l.code), /* @__PURE__ */ React.createElement("span", { style: { fontSize: "0.88rem" } }, l.n))))));
}
function AuthScreen({ userLang, onAuth, onGuest, dark, onToggleDark }) {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    const clean = username.trim().toLowerCase();
    if (!/^[a-z0-9_.-]{3,24}$/.test(clean)) {
      setErr(t("bad_username", userLang));
      return;
    }
    if (password.length < 6) {
      setErr(t("pass_ph", userLang));
      return;
    }
    setBusy(true);
    try {
      await onAuth(clean, password, mode);
    } catch (e2) {
      setErr(e2?.message || "Auth Error");
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ React.createElement("div", { className: "auth-screen", style: { direction: isRtlLang(userLang) ? "rtl" : "ltr" } }, /* @__PURE__ */ React.createElement("div", { className: "auth-card" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement(LogoImage, { size: 44 }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { style: { margin: 0, fontWeight: 900, fontSize: "1.2rem" } }, t("welcome", userLang)), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.8rem", color: "var(--muted)" } }, t("auth_sub", userLang)))), onToggleDark && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onToggleDark, className: "btnI", "aria-label": "Theme" }, dark ? /* @__PURE__ */ React.createElement(Icon.Sun, { s: 16 }) : /* @__PURE__ */ React.createElement(Icon.Moon, { s: 16 }))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, padding: 5, background: "var(--surface)", borderRadius: 12, marginBottom: 16 } }, /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      onClick: () => {
        setMode("login");
        setErr("");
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
  ), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "password",
      dir: "ltr",
      value: password,
      onChange: (e) => setPassword(e.target.value),
      placeholder: t("pass_ph", userLang),
      className: "auth-input",
      autoComplete: mode === "login" ? "current-password" : "new-password"
    }
  ), err && /* @__PURE__ */ React.createElement("div", { style: { padding: 10, borderRadius: 10, background: "var(--badbg)", color: "var(--badc)", fontSize: "0.84rem", fontWeight: 800, marginBottom: 12 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: err, lang: userLang })), /* @__PURE__ */ React.createElement("button", { type: "submit", disabled: busy, className: "auth-btn" }, busy ? "..." : mode === "login" ? t("login_btn", userLang) : t("signup_btn", userLang))), /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      onClick: () => openWhatsApp(`${t("wa_forgot_msg", userLang)} ${username || ""}`),
      style: { width: "100%", background: "none", border: "none", color: "var(--red)", fontWeight: 800, fontSize: "0.84rem", marginTop: 12, cursor: "pointer" }
    },
    t("forgot_pass", userLang)
  ), /* @__PURE__ */ React.createElement("div", { style: { margin: "14px 0", textAlign: "center", fontSize: "0.8rem", color: "var(--muted)" } }, t("or_txt", userLang)), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onGuest, className: "auth-btn guest" }, /* @__PURE__ */ React.createElement(Icon.Eye, { s: 17 }), /* @__PURE__ */ React.createElement("span", null, t("guest_btn", userLang)))));
}
function TeaserLockCard({ catalogItem, userLang, onUpgrade }) {
  return /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 16, borderColor: "var(--gold-border)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8, gap: 8 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "1rem", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: catalogItem.title, lang: userLang })), /* @__PURE__ */ React.createElement("span", { style: { background: "var(--gold-soft)", color: "var(--gold)", border: "1px solid var(--gold-border)", padding: "3px 10px", borderRadius: 8, fontSize: "0.75rem", fontWeight: 900, flexShrink: 0 } }, t("pro_badge", userLang))), catalogItem.teaser_snippet && /* @__PURE__ */ React.createElement("div", { className: "de blur-lock", style: { fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.6, marginBottom: 12 } }, catalogItem.teaser_snippet), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onUpgrade, className: "gold-cta", style: { width: "100%", padding: "11px 14px", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 } }, /* @__PURE__ */ React.createElement(Icon.Crown, { s: 17, c: "var(--gold-btn-ink)" }), /* @__PURE__ */ React.createElement("span", null, t("upgrade_gold", userLang))));
}
function AdminPanelModal({ userLang, onClose }) {
  const [tab, setTab] = useState("users");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [err, setErr] = useState("");
  const [stats, setStats] = useState({ totalUsers: 0, paidUsers: 0, pendingPayments: 0 });
  const [users, setUsers] = useState([]);
  const [payments, setPayments] = useState([]);
  const loadDashboard = async (q = "") => {
    setLoading(true);
    setErr("");
    try {
      const { data, error } = await sb.rpc("rpc_admin_action", {
        p_action: "dashboard",
        p_payload: { query: q }
      });
      if (error || !data?.ok) throw new Error(data?.error || error?.message || "ADMIN_ERR");
      setStats(data.stats || { totalUsers: 0, paidUsers: 0, pendingPayments: 0 });
      setUsers(data.users || []);
      setPayments(data.payments || []);
    } catch (e) {
      setErr(e?.message || "Failed to load admin data");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadDashboard("");
  }, []);
  const handleSetPlan = async (userId, days) => {
    setBusyId(userId);
    try {
      const { data, error } = await sb.rpc("rpc_admin_action", { p_action: "set_plan", p_payload: { userId, days } });
      if (error || !data?.ok) throw new Error(data?.error || "ERR");
      await loadDashboard(query);
    } catch (e) {
      setErr(e?.message || "ERR");
    } finally {
      setBusyId("");
    }
  };
  const handleToggleBan = async (u) => {
    setBusyId(u.id);
    try {
      const { data, error } = await sb.rpc("rpc_admin_action", { p_action: "toggle_ban", p_payload: { userId: u.id, isBanned: !u.is_banned } });
      if (error || !data?.ok) throw new Error(data?.error || "ERR");
      await loadDashboard(query);
    } catch (e) {
      setErr(e?.message || "ERR");
    } finally {
      setBusyId("");
    }
  };
  const handlePaymentAction = async (paymentId, action) => {
    setBusyId(paymentId);
    try {
      const { data, error } = await sb.rpc("rpc_admin_action", { p_action: action, p_payload: { paymentId } });
      if (error || !data?.ok) throw new Error(data?.error || "ERR");
      await loadDashboard(query);
    } catch (e) {
      setErr(e?.message || "ERR");
    } finally {
      setBusyId("");
    }
  };
  return /* @__PURE__ */ React.createElement("div", { className: "overlay", onClick: onClose }, /* @__PURE__ */ React.createElement("div", { className: "sheet", style: { maxHeight: "88vh", overflowY: "auto" }, onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement(Icon.Shield, { c: "var(--gold)", s: 22 }), /* @__PURE__ */ React.createElement("h2", { style: { margin: 0, fontWeight: 900, fontSize: "1.15rem" } }, t("admin_panel", userLang))), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onClose, className: "btnI" }, /* @__PURE__ */ React.createElement(Icon.X, null))), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 12 } }, /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 10, marginBottom: 0, textAlign: "center" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.75rem", color: "var(--muted)" } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: "\u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u0648\u0646", lang: userLang })), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontWeight: 900, fontSize: "1.1rem" } }, stats.totalUsers)), /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 10, marginBottom: 0, textAlign: "center" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.75rem", color: "var(--muted)" } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: "\u0627\u0644\u0645\u0634\u062A\u0631\u0643\u0648\u0646", lang: userLang })), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontWeight: 900, fontSize: "1.1rem", color: "var(--okc)" } }, stats.paidUsers)), /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 10, marginBottom: 0, textAlign: "center" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.75rem", color: "var(--muted)" } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: "\u0637\u0644\u0628\u0627\u062A \u0645\u0639\u0644\u0642\u0629", lang: userLang })), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontWeight: 900, fontSize: "1.1rem", color: "var(--gold)" } }, stats.pendingPayments))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, marginBottom: 12 } }, /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      onClick: () => setTab("users"),
      className: "auth-btn",
      style: { flex: 1, padding: 9, background: tab === "users" ? "var(--primary)" : "var(--surface)", color: tab === "users" ? "var(--primary-ink)" : "var(--text)", border: "1px solid var(--line)" }
    },
    /* @__PURE__ */ React.createElement(AutoTrans, { text: "\u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u0648\u0646", lang: userLang })
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      onClick: () => setTab("payments"),
      className: "auth-btn",
      style: { flex: 1, padding: 9, background: tab === "payments" ? "var(--primary)" : "var(--surface)", color: tab === "payments" ? "var(--primary-ink)" : "var(--text)", border: "1px solid var(--line)" }
    },
    /* @__PURE__ */ React.createElement(AutoTrans, { text: "\u0627\u0644\u0645\u062F\u0641\u0648\u0639\u0627\u062A", lang: userLang }),
    " (",
    stats.pendingPayments,
    ")"
  )), tab === "users" && /* @__PURE__ */ React.createElement("form", { onSubmit: (e) => {
    e.preventDefault();
    loadDashboard(query);
  }, style: { display: "flex", gap: 6, marginBottom: 12 } }, /* @__PURE__ */ React.createElement(
    "input",
    {
      value: query,
      onChange: (e) => setQuery(e.target.value),
      placeholder: t("username_ph", userLang),
      className: "auth-input",
      style: { marginBottom: 0, flex: 1, padding: "8px 12px" }
    }
  ), /* @__PURE__ */ React.createElement("button", { type: "submit", className: "auth-btn", style: { width: "auto", padding: "8px 14px" } }, "OK")), err && /* @__PURE__ */ React.createElement("div", { style: { padding: 10, borderRadius: 10, background: "var(--badbg)", color: "var(--badc)", fontSize: "0.84rem", fontWeight: 800, marginBottom: 10 } }, err), loading ? /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center", padding: 24, color: "var(--muted)" } }, "...") : tab === "users" ? /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8 } }, users.map((u) => {
    const isPro = Boolean(u.is_paid) && (!u.paid_until || new Date(u.paid_until).getTime() > Date.now());
    const isBusy = busyId === u.id;
    return /* @__PURE__ */ React.createElement("div", { key: u.id, className: "card", style: { padding: 12, marginBottom: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("span", { className: "de", style: { fontWeight: 900 } }, u.username), u.role === "admin" && /* @__PURE__ */ React.createElement("span", { style: { marginInlineStart: 6, fontSize: "0.7rem", padding: "2px 6px", borderRadius: 6, background: "var(--gold-soft)", color: "var(--gold)", fontWeight: 900 } }, "ADMIN")), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontSize: "0.75rem", fontWeight: 900, color: u.is_banned ? "var(--badc)" : isPro ? "var(--okc)" : "var(--muted)" } }, u.is_banned ? "BANNED" : isPro ? `PRO (${u.plan_type})` : u.plan_type || "free")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 6 } }, /* @__PURE__ */ React.createElement("button", { disabled: isBusy, onClick: () => handleSetPlan(u.id, 15), className: "btn-prev-bar", style: { padding: "5px 9px", fontSize: "0.75rem" } }, "+15d"), /* @__PURE__ */ React.createElement("button", { disabled: isBusy, onClick: () => handleSetPlan(u.id, 30), className: "gold-cta", style: { padding: "5px 9px", borderRadius: 8, fontSize: "0.75rem" } }, "+30d"), /* @__PURE__ */ React.createElement("button", { disabled: isBusy, onClick: () => handleSetPlan(u.id, 3650), className: "btn-prev-bar", style: { padding: "5px 9px", fontSize: "0.75rem" } }, "Lifetime"), isPro && /* @__PURE__ */ React.createElement("button", { disabled: isBusy, onClick: () => handleSetPlan(u.id, 0), className: "btn-prev-bar", style: { padding: "5px 9px", fontSize: "0.75rem", color: "var(--badc)" } }, "Revoke"), u.role !== "admin" && /* @__PURE__ */ React.createElement("button", { disabled: isBusy, onClick: () => handleToggleBan(u), className: "btn-prev-bar", style: { padding: "5px 9px", fontSize: "0.75rem", color: u.is_banned ? "var(--okc)" : "var(--badc)" } }, u.is_banned ? "Unban" : "Ban")));
  })) : /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8 } }, payments.map((p) => {
    const isBusy = busyId === p.id;
    return /* @__PURE__ */ React.createElement("div", { key: p.id, className: "card", style: { padding: 12, marginBottom: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 } }, /* @__PURE__ */ React.createElement("span", { className: "de", style: { fontWeight: 900 } }, p.username), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontSize: "0.75rem", fontWeight: 900, color: p.status === "completed" ? "var(--okc)" : p.status === "pending" ? "var(--gold)" : "var(--badc)" } }, p.status)), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontSize: "0.8rem", color: "var(--muted)", marginBottom: 8 } }, p.plan_type, " \xB7 ", p.amount, " ", p.currency, " \xB7 ", p.provider), p.status === "pending" && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6 } }, /* @__PURE__ */ React.createElement("button", { disabled: isBusy, onClick: () => handlePaymentAction(p.id, "approve_payment"), className: "gold-cta", style: { flex: 1, padding: 7, borderRadius: 8, fontSize: "0.78rem" } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: "\u062A\u0641\u0639\u064A\u0644", lang: userLang })), /* @__PURE__ */ React.createElement("button", { disabled: isBusy, onClick: () => handlePaymentAction(p.id, "reject_payment"), className: "btn-prev-bar", style: { flex: 1, padding: 7, fontSize: "0.78rem", color: "var(--badc)" } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: "\u0631\u0641\u0636", lang: userLang }))));
  }))));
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
function SettingsModal({ user, profile, userLang, level, onChangeLevel, appScale, onChangeScale, accessBadgeText, onChangeLang, onOpenAdmin, onOpenAuth, onUpgrade, onLogout, onClose }) {
  const daysLeft = useMemo(() => {
    const dt = profile?.paid_until || profile?.trial_ends_at;
    if (!dt) return null;
    const diff = new Date(dt).getTime() - Date.now();
    return Math.max(0, Math.ceil(diff / 864e5));
  }, [profile]);
  const scalePct = Math.round((appScale || 1) * 100);
  return /* @__PURE__ */ React.createElement("div", { className: "overlay", onClick: onClose }, /* @__PURE__ */ React.createElement("div", { className: "sheet", style: { maxHeight: "88vh", overflowY: "auto" }, onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 } }, /* @__PURE__ */ React.createElement("h2", { style: { margin: 0, fontWeight: 900, fontSize: "1.15rem" } }, t("settings", userLang)), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onClose, className: "btnI" }, /* @__PURE__ */ React.createElement(Icon.X, null))), /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement("div", { style: { minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "1.05rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, profile?.username || user?.username || t("guest_badge", userLang)), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.82rem", color: "var(--red)", fontWeight: 800, marginTop: 2 } }, accessBadgeText, daysLeft !== null ? ` \xB7 ${t("days_left", userLang)}: ${daysLeft}` : "")), profile?.role === "admin" && !user?.isGuest && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => {
    onClose();
    onOpenAdmin();
  }, className: "gold-cta", style: { padding: "7px 12px", borderRadius: 10, fontSize: "0.8rem", display: "flex", alignItems: "center", gap: 5, flexShrink: 0 } }, /* @__PURE__ */ React.createElement(Icon.Shield, { c: "var(--gold-btn-ink)", s: 15 }), /* @__PURE__ */ React.createElement("span", null, t("admin_panel", userLang)))), onChangeLevel && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 12, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 900, fontSize: "0.88rem" } }, t("level_label", userLang)), /* @__PURE__ */ React.createElement(LevelSwitcher, { level, onChange: onChangeLevel })), onChangeScale && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 13 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, gap: 8 } }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 900, fontSize: "0.88rem" } }, t("display_zoom_label", userLang)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontSize: "0.82rem", fontWeight: 900, color: "var(--red)", background: "var(--red-soft)", padding: "2px 8px", borderRadius: 7 } }, scalePct, "%"), /* @__PURE__ */ React.createElement(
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
  ))), user && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => {
    onClose();
    onLogout();
  }, className: "auth-btn secondary", style: { color: "var(--badc)", borderColor: "var(--badc)" } }, /* @__PURE__ */ React.createElement(Icon.LogOut, { c: "var(--badc)", s: 17 }), /* @__PURE__ */ React.createElement("span", null, t("logout", userLang)))));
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
const ExamTimerPill = React.memo(function ExamTimerPill2({ timerSeconds, resetKey, paused, onExpire }) {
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
function ExamView({ exam, onBack, userLang, timerSeconds, examList, onOpenExam, onRetryRandom, dark, onToggleDark }) {
  const [ans, setAns] = useState({});
  const [done, setDone] = useState(null);
  const [timerResetKey, setTimerResetKey] = useState(0);
  const [activeSecIdx, setActiveSecIdx] = useState(0);
  const [modalGap, setModalGap] = useState(null);
  const [activeGap, setActiveGap] = useState(null);
  const [showTranslation, setShowTranslation] = useState(false);
  const [showKeywords, setShowKeywords] = useState(false);
  const [openSummaries, setOpenSummaries] = useState({});
  const [excluded, setExcluded] = useState({});
  useEffect(() => {
    setAns({});
    setDone(null);
    setTimerResetKey((k) => k + 1);
    setActiveSecIdx(0);
    setModalGap(null);
    setActiveGap(null);
    setOpenSummaries({});
    setExcluded({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [exam.id, timerSeconds]);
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
  const isB2 = exam.level === "B2";
  const themeColor = isB2 ? "var(--b2)" : "var(--primary)";
  const btnInk = themeInk(isB2);
  const softBg = themeSoft(isB2);
  const handleExpire = useCallback(() => setDone(score), [score]);
  const listArr = Array.isArray(examList) ? examList : [];
  const currentIdx = listArr.findIndex((x) => x.id === exam.id);
  const prevExam = !exam._isFull && currentIdx > 0 ? listArr[currentIdx - 1] : null;
  const nextExam = !exam._isFull && currentIdx >= 0 && currentIdx < listArr.length - 1 ? listArr[currentIdx + 1] : null;
  const currentSection = sections[activeSecIdx] || sections[0];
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
    const sectionBanner = exam._isFull ? /* @__PURE__ */ React.createElement("div", { style: { padding: "10px 14px", borderRadius: 12, background: "var(--card)", color: "var(--ink)", border: "1px solid var(--line)", borderInlineStart: `4px solid ${themeColor}`, fontWeight: 900, marginBottom: 12 }, className: "de" }, sec.sub, " \xB7 ", /* @__PURE__ */ React.createElement(LessonTitle, { title: sec.title, lang: userLang })) : null;
    if (sec.type === "mcq") {
      const allItemKeywords = (sec.items || []).flatMap((it) => extractGermanKeywords(it, it.opts || it.options));
      return /* @__PURE__ */ React.createElement("div", { key: sIdx, style: { marginBottom: 24 } }, sectionBanner, /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 20 } }, (sec.paragraphs || []).map((p, idx) => {
        const pDe = typeof p === "string" ? p : p.de;
        const pAr = typeof p === "object" ? p.ar || p.ma : null;
        const sumKey = `${prefix}p_${idx}`;
        const isOpen = showTranslation || Boolean(openSummaries[sumKey]);
        return /* @__PURE__ */ React.createElement("div", { key: idx, style: { marginBottom: 16, paddingBottom: idx < sec.paragraphs.length - 1 ? 14 : 0, borderBottom: idx < sec.paragraphs.length - 1 ? "1px solid var(--line)" : "none" } }, /* @__PURE__ */ React.createElement("p", { className: "de", style: { lineHeight: 1.85, fontSize: "1.03rem", margin: 0 } }, renderHighlightedText(pDe, allItemKeywords, showKeywords)), /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            onClick: () => toggleSummary(sumKey),
            style: { marginTop: 8, display: "inline-flex", alignItems: "center", gap: 5, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 8, padding: "4px 10px", fontSize: "0.76rem", fontWeight: 800, color: themeColor, cursor: "pointer" }
          },
          /* @__PURE__ */ React.createElement(Icon.Translate, { c: themeColor, s: 14 }),
          /* @__PURE__ */ React.createElement("span", null, t("translate_btn", userLang))
        ), isOpen && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { borderColor: themeColor } }, pAr && (userLang === "ar" || userLang === "ma") ? pAr : /* @__PURE__ */ React.createElement(AutoTrans, { text: pDe, lang: userLang })));
      })), (sec.items || []).map((it, idx) => /* @__PURE__ */ React.createElement("div", { key: it.n, className: "card", style: { padding: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 12, marginBottom: 12 } }, /* @__PURE__ */ React.createElement("div", { className: "letter", style: { width: 34, height: 34, fontSize: "1rem", background: softBg, color: themeColor, borderColor: themeColor } }, idx + 1), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.65, fontSize: "1.02rem", fontWeight: 700 } }, renderHighlightedText(it.q, extractGermanKeywords(it), showKeywords)), showTranslation && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(SmartTrans, { obj: { de: it.q, ar: it.ar || it.qar, ma: it.qma }, lang: userLang })))), (it.opts || it.options || []).map((o) => {
        const isSel = ans[keyOf(it.n)] === o.k && done === null;
        return /* @__PURE__ */ React.createElement("button", { key: o.k, className: optClass(it, o.k), onClick: () => pick(it, o.k), disabled: done !== null, style: { padding: 13 } }, /* @__PURE__ */ React.createElement("div", { className: "letter", style: { background: isSel ? "var(--gold-btn-bg)" : "var(--card)", color: isSel ? "var(--gold-btn-ink)" : "var(--text)", borderColor: isSel ? "var(--gold)" : "var(--line)" } }, o.k), /* @__PURE__ */ React.createElement("div", { className: "de", style: { flex: 1, fontSize: "0.93rem" } }, /* @__PURE__ */ React.createElement("div", null, renderHighlightedText(o.de, extractGermanKeywords(o), showKeywords)), showTranslation && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(SmartTrans, { obj: o, lang: userLang }))));
      }), (done !== null || showTranslation) && (it.explain || it.exp || it.summaryAr || it.summary || it.story) && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { borderColor: "var(--okc)" } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: it.explain || it.exp || it.summaryAr || it.summary || it.story, lang: userLang })))));
    }
    if (sec.type === "headings") {
      const headingsList = sec.options || [];
      const allHeadingKeywords = headingsList.flatMap((o) => extractGermanKeywords(o));
      return /* @__PURE__ */ React.createElement("div", { key: sIdx, style: { marginBottom: 24 } }, sectionBanner, (sec.items || []).map((it, idx) => {
        const pickedK = ans[keyOf(it.n)];
        const pickedOpt = headingsList.find((o) => o.k === pickedK);
        const correctOpt = headingsList.find((o) => o.k === it.c);
        const kwList = extractGermanKeywords(it, pickedOpt ? [pickedOpt] : correctOpt ? [correctOpt] : allHeadingKeywords);
        return /* @__PURE__ */ React.createElement("div", { key: it.n, className: "card", style: { padding: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 12, marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { className: "letter", style: { width: 34, height: 34, fontSize: "1rem", background: softBg, color: themeColor, borderColor: themeColor } }, idx + 1), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.75, fontSize: "1.02rem" } }, renderHighlightedText(it.de, kwList, showKeywords)), showTranslation && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(SmartTrans, { obj: it, lang: userLang })))), headingsList.map((o) => {
          const isSel = pickedK === o.k && done === null;
          const oKwList = extractGermanKeywords(o);
          return /* @__PURE__ */ React.createElement("button", { key: o.k, className: optClass(it, o.k), onClick: () => pick(it, o.k), disabled: done !== null, style: { padding: 13 } }, /* @__PURE__ */ React.createElement("div", { className: "letter", style: { background: isSel ? "var(--gold-btn-bg)" : "var(--card)", color: isSel ? "var(--gold-btn-ink)" : "var(--text)", borderColor: isSel ? "var(--gold)" : "var(--line)" } }, o.k), /* @__PURE__ */ React.createElement("div", { className: "de", style: { flex: 1, fontSize: "0.92rem" } }, /* @__PURE__ */ React.createElement("div", null, renderHighlightedText(o.de, oKwList, showKeywords)), showTranslation && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(SmartTrans, { obj: o, lang: userLang }))));
        }), done !== null && (it.summaryAr || it.summary || it.explain) && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { borderColor: "var(--okc)", marginTop: 10 } }, /* @__PURE__ */ React.createElement(SmartTrans, { obj: it, lang: userLang })));
      }));
    }
    if (sec.type === "matching") {
      const adsWithX = [
        ...sec.ads || [],
        ...(sec.items || []).some((it) => String(it.c).toUpperCase() === "X") ? [{ k: "X", t: "Keine passende Anzeige", de: "F\xFCr diese Situation gibt es keine passende Anzeige." }] : []
      ];
      return /* @__PURE__ */ React.createElement("div", { key: sIdx, style: { marginBottom: 24 } }, sectionBanner, adsWithX.map((ad) => {
        const adKwList = extractGermanKeywords(ad);
        const sumKey = `${prefix}ad_${ad.k}`;
        const isSumOpen = Boolean(openSummaries[sumKey]) || showTranslation;
        return /* @__PURE__ */ React.createElement("div", { key: ad.k, className: "card", style: { padding: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { borderBottom: "1px solid var(--line)", paddingBottom: 12, marginBottom: 12 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement("span", { className: "de", style: { color: themeColor, fontWeight: 900, fontSize: "1.08rem" } }, "ANZEIGE ", ad.k), (ad.summary || ad.summaryAr || ad.ar) && /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            onClick: () => toggleSummary(sumKey),
            style: { background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 8, padding: "3px 9px", fontSize: "0.74rem", fontWeight: 800, color: themeColor, cursor: "pointer" }
          },
          t("ad_summary", userLang)
        )), ad.t && /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, marginTop: 6 } }, ad.t), ad.de && /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.92rem", color: "var(--muted)", marginTop: 4, lineHeight: 1.6, whiteSpace: "pre-wrap" } }, renderHighlightedText(ad.de, adKwList, showKeywords)), isSumOpen && (ad.summary || ad.summaryAr || ad.ar) && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(SmartTrans, { obj: ad, lang: userLang }))), (sec.items || []).map((it) => {
          const sitKey = keyOf(it.n);
          const isSel = ans[sitKey] === ad.k;
          const isElse = Boolean(ans[sitKey] && ans[sitKey] !== ad.k);
          const isExc = Boolean(excluded[sitKey]?.[ad.k]);
          const sitKwList = extractGermanKeywords(it);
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
            st.background = "var(--gold-soft)";
            st.borderColor = "var(--gold)";
            st.boxShadow = "inset 0 0 0 1px var(--gold)";
            st.color = "var(--ink)";
          } else if (isExc) {
            st.opacity = 0.35;
            st.textDecoration = "line-through";
            st.pointerEvents = "none";
          } else if (isElse) {
            st.opacity = 0.72;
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
          ), /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, marginTop: 12, width: 22, color: isSel ? "var(--gold)" : "var(--muted)", flexShrink: 0 } }, it.n), /* @__PURE__ */ React.createElement("div", { onClick: () => {
            if (!isExc && done === null) pick(it, ad.k);
          }, style: st }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.92rem", lineHeight: 1.6 } }, renderHighlightedText(it.de, sitKwList, showKeywords)), showTranslation && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { marginTop: 8 } }, /* @__PURE__ */ React.createElement(SmartTrans, { obj: it, lang: userLang }))));
        }));
      }));
    }
    const sprachKeywords = extractGermanKeywords(sec, sec.items || []);
    return /* @__PURE__ */ React.createElement("div", { key: sIdx, style: { marginBottom: 24 } }, sectionBanner, sec.note && (!sec.items || sec.items.length === 0) && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 24, textAlign: "center", color: "var(--muted)", fontWeight: 900 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: sec.note, lang: userLang })), sec.text && /* @__PURE__ */ React.createElement("div", { className: "card", style: { fontSize: "1.06rem", lineHeight: 2.15, padding: 20 } }, sec.note && sec.items && sec.items.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { background: "var(--badbg)", color: "var(--badc)", padding: 10, borderRadius: 8, marginBottom: 16, fontSize: "0.9rem", fontWeight: 800 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: sec.note, lang: userLang })), (sec.text || "").split(/(?:\.{3,}\s*|__)\s*\((\d+)\)\s*(?:\.{3,}|__)/g).map((part, i) => {
      if (i % 2 === 1) {
        const gapNum = parseInt(part, 10);
        const it = (sec.items || []).find((x) => x.n === gapNum) || {};
        const sel = ans[keyOf(gapNum)];
        let el = /* @__PURE__ */ React.createElement(
          "span",
          {
            className: "inline-gap",
            style: sel ? { borderColor: "var(--gold)", borderStyle: "solid", background: "var(--gold-soft)", color: "var(--ink)" } : void 0,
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
    }), showTranslation && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { marginTop: 18, borderColor: themeColor } }, sec.transText ? /* @__PURE__ */ React.createElement(SmartTrans, { obj: sec.transText, lang: userLang }) : /* @__PURE__ */ React.createElement(AutoTrans, { text: (sec.text || "").replace(/(?:\.{3,}\s*|__)\s*\((\d+)\)\s*(?:\.{3,}|__)/g, " ___ "), lang: userLang }))), done !== null && (sec.items || []).some((it) => it.explain || it.exp) && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 16, marginTop: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.92rem", marginBottom: 10, color: themeColor } }, t("explanation", userLang)), (sec.items || []).map((it) => {
      const sel = ans[keyOf(it.n)];
      const ok = sel && String(sel).toLowerCase() === String(it.c).toLowerCase();
      return /* @__PURE__ */ React.createElement("div", { key: it.n, style: { padding: "10px 0", borderBottom: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, marginBottom: 4 } }, /* @__PURE__ */ React.createElement("span", { className: "letter", style: { borderColor: ok ? "var(--okc)" : "var(--badc)", color: ok ? "var(--okc)" : "var(--badc)" } }, it.n), /* @__PURE__ */ React.createElement("span", { className: "de", style: { fontWeight: 900, color: "var(--okc)" } }, it.c), sel && !ok && /* @__PURE__ */ React.createElement("span", { className: "de", style: { color: "var(--badc)", textDecoration: "line-through", fontSize: "0.86rem" } }, sel)), (it.explain || it.exp) && /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.65 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: it.explain || it.exp, lang: userLang })));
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
    )), /* @__PURE__ */ React.createElement("div", { className: "word-bank" }, (sec.wordBank || []).map((w) => {
      const isCurrent = ans[keyOf(activeGap.n)] === w.w;
      const isUsed = !isCurrent && Object.entries(ans).some(([k, v]) => k.startsWith(prefix) && v === w.w);
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: w.k,
          type: "button",
          className: "word-btn" + (isUsed ? " used" : ""),
          onClick: () => pickSprach2(w.w),
          style: isCurrent ? { borderColor: "var(--gold)", background: "var(--gold-soft)", color: "var(--ink)" } : void 0
        },
        /* @__PURE__ */ React.createElement("span", { className: "letter", style: { width: 22, height: 22, fontSize: "0.72rem" } }, w.k),
        /* @__PURE__ */ React.createElement("span", { className: "de" }, w.w)
      );
    })))));
  };
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("header", { className: "header" }, /* @__PURE__ */ React.createElement("div", { className: "brand" }, /* @__PURE__ */ React.createElement("button", { onClick: onBack, className: "btnI", "aria-label": t("back_btn", userLang) }, /* @__PURE__ */ React.createElement(Icon.Left, null)), /* @__PURE__ */ React.createElement("div", { className: "brand-text" }, /* @__PURE__ */ React.createElement("div", { className: "header-title de" }, /* @__PURE__ */ React.createElement(LessonTitle, { title: exam.title, lang: userLang })), /* @__PURE__ */ React.createElement("div", { className: "header-subtitle de" }, exam.level, " \xB7 ", exam.sub || "Exam"))), /* @__PURE__ */ React.createElement("div", { className: "header-actions" }, /* @__PURE__ */ React.createElement(ExamTimerPill, { timerSeconds, resetKey: `${exam.id}_${timerResetKey}`, paused: done !== null, onExpire: handleExpire }), onToggleDark && /* @__PURE__ */ React.createElement("button", { onClick: onToggleDark, className: "btnI", "aria-label": "Theme" }, dark ? /* @__PURE__ */ React.createElement(Icon.Sun, { s: 16 }) : /* @__PURE__ */ React.createElement(Icon.Moon, { s: 16 })))), /* @__PURE__ */ React.createElement("div", { className: "exam-subbar" }, /* @__PURE__ */ React.createElement("div", { className: "exam-subbar-inner" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, minWidth: 0 } }, /* @__PURE__ */ React.createElement("span", { dir: "ltr", className: "mono", style: { fontSize: "0.76rem", fontWeight: 900, color: "var(--ink)", padding: "4px 9px", borderRadius: 8, background: "var(--card)", border: "1px solid var(--line)", flexShrink: 0 } }, totalAnswered, "/", totalItems), exam._isFull && currentSection && /* @__PURE__ */ React.createElement("span", { className: "de", style: { fontSize: "0.78rem", fontWeight: 800, color: themeColor, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, currentSection.sub)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0 } }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setShowKeywords(!showKeywords), className: `btnI ${showKeywords ? "active" : ""}`, title: t("keywords_btn", userLang) }, /* @__PURE__ */ React.createElement(Icon.Spark, { c: showKeywords ? "var(--gold)" : "var(--text)", s: 15 }), /* @__PURE__ */ React.createElement("span", null, t("keywords_btn", userLang))), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setShowTranslation(!showTranslation), className: `btnI ${showTranslation ? "active" : ""}`, title: t("translate_btn", userLang) }, /* @__PURE__ */ React.createElement(Icon.Translate, { c: showTranslation ? "var(--gold)" : "var(--text)", s: 15 })), onRetryRandom && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onRetryRandom, className: "btnI", title: t("new_random", userLang), style: { borderColor: "var(--gold-border)", background: "var(--gold-soft)", color: "var(--gold)" } }, /* @__PURE__ */ React.createElement(Icon.Spark, { c: "var(--gold)", s: 15 }))))), /* @__PURE__ */ React.createElement("div", { className: "container-main" }, done !== null && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 20, borderColor: passed ? "var(--okc)" : "var(--badc)", background: "var(--card)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 16 } }, /* @__PURE__ */ React.createElement(ExamScoreRing, { score, max: total, color: passed ? "var(--okc)" : "var(--badc)" }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { display: "inline-block", padding: "4px 10px", borderRadius: 8, background: passed ? "var(--okbg)" : "var(--badbg)", color: passed ? "var(--okc)" : "var(--badc)", fontWeight: 900, fontSize: "0.78rem", marginBottom: 6 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: passed ? "\u0646\u0627\u062C\u062D (Bestanden)" : "\u064A\u062D\u062A\u0627\u062C \u0645\u0631\u0627\u062C\u0639\u0629 (Nicht bestanden)", lang: userLang }), " \xB7 ", pct, "%"), /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "1.12rem" } }, t("score_report", userLang)), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontSize: "0.84rem", color: "var(--muted)", marginTop: 2 } }, Number.isInteger(score) ? score : score.toFixed(1), " / ", total, " Pkt"))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" } }, onRetryRandom && /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      onClick: onRetryRandom,
      className: "auth-btn gold-cta",
      style: { width: "auto", padding: "10px 16px" }
    },
    /* @__PURE__ */ React.createElement(Icon.Spark, { c: "var(--gold-btn-ink)", s: 16 }),
    /* @__PURE__ */ React.createElement("span", null, t("new_random", userLang))
  ))), exam._isFull && /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 8, marginTop: 16, paddingTop: 14, borderTop: "1px solid var(--line)" } }, sectionResults.map((r) => {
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
      /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontWeight: 900, fontSize: "1rem", marginTop: 3, color: secPass ? "var(--okc)" : "var(--gold)" } }, Number.isInteger(r.score) ? r.score : r.score.toFixed(1), " / ", r.max, " Pkt")
    );
  }))), exam._isFull && sections.length > 1 && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, overflowX: "auto", padding: 6, borderRadius: 14, background: "var(--card)", border: "1px solid var(--line)", marginBottom: 14 } }, sectionResults.map((r) => {
    const active = r.sIdx === activeSecIdx;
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
          border: active ? `1.5px solid ${themeColor}` : "1.5px solid transparent",
          background: active ? isB2 ? "var(--b2-soft)" : "var(--primary-soft)" : "transparent",
          color: active ? themeColor : "var(--text)",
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
      /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontSize: "0.72rem", color: done !== null ? "var(--okc)" : "var(--muted)" } }, done !== null ? `${r.score}/${r.max}` : `${r.answered}/${r.itemCount} \xB7 ${r.max}P`)
    );
  })), exam._isFull ? currentSection ? renderSection(currentSection, activeSecIdx) : null : sections.map((sec, idx) => renderSection(sec, idx))), /* @__PURE__ */ React.createElement("div", { className: "bottom-bar" }, /* @__PURE__ */ React.createElement("div", { className: "bottom-bar-inner" }, exam._isFull && activeSecIdx > 0 ? /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      onClick: () => {
        setActiveSecIdx((i) => Math.max(0, i - 1));
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
      className: "btn-prev-bar"
    },
    /* @__PURE__ */ React.createElement(Icon.Left, { s: 16 }),
    /* @__PURE__ */ React.createElement("span", null, t("prev_lesson", userLang))
  ) : prevExam && onOpenExam ? /* @__PURE__ */ React.createElement("button", { onClick: () => onOpenExam(prevExam), className: "btn-prev-bar" }, /* @__PURE__ */ React.createElement(Icon.Left, { s: 16 }), /* @__PURE__ */ React.createElement("span", null, t("prev_lesson", userLang))) : exam._isRandom ? /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onBack, className: "btn-prev-bar" }, /* @__PURE__ */ React.createElement(Icon.Left, { s: 16 }), /* @__PURE__ */ React.createElement("span", null, t("back_btn", userLang))) : null, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        if (done !== null) {
          setAns({});
          setDone(null);
          setExcluded({});
          setTimerResetKey((k) => k + 1);
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          setDone(score);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      },
      className: "btn-correct-bar",
      style: { background: themeColor, color: btnInk }
    },
    done !== null ? `${Number.isInteger(score) ? score : score.toFixed(1)} / ${total} \xB7 ${t("reset_btn", userLang)}` : t("check_btn", userLang)
  ), exam._isFull && activeSecIdx < sections.length - 1 ? /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      onClick: () => {
        setActiveSecIdx((i) => Math.min(sections.length - 1, i + 1));
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
      className: "btn-prev-bar",
      style: { borderColor: themeColor, color: themeColor }
    },
    /* @__PURE__ */ React.createElement("span", null, t("next_lesson", userLang)),
    /* @__PURE__ */ React.createElement(Icon.Right, { s: 16 })
  ) : nextExam && onOpenExam ? /* @__PURE__ */ React.createElement("button", { onClick: () => onOpenExam(nextExam), className: "btn-prev-bar" }, /* @__PURE__ */ React.createElement("span", null, t("next_lesson", userLang)), /* @__PURE__ */ React.createElement(Icon.Right, { s: 16 })) : onRetryRandom ? /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onRetryRandom, className: "btn-prev-bar gold-cta" }, /* @__PURE__ */ React.createElement(Icon.Spark, { c: "var(--gold-btn-ink)", s: 15 }), /* @__PURE__ */ React.createElement("span", null, t("new_random", userLang))) : null)));
}
function LesenView({ level, onChangeLevel, userLang, hasAccess, catalogMap, onOpenExam, onUpgrade, bundleLoading }) {
  const isB2 = level === "B2";
  const themeColor = isB2 ? "var(--b2)" : "var(--primary)";
  const [activeTab, setActiveTab] = useState("Teile 1");
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(24);
  const [versionModal, setVersionModal] = useState(null);
  useEffect(() => {
    setVisibleCount(24);
  }, [activeTab, level, search]);
  const tabMap = [
    { id: "Teile 1", key: "teil1", reg: `${isB2 ? "b2" : "b1"}_lesen_t1` },
    { id: "Teile 2", key: "teil2", reg: `${isB2 ? "b2" : "b1"}_lesen_t2` },
    { id: "Teile 3", key: "teil3", reg: `${isB2 ? "b2" : "b1"}_lesen_t3` },
    { id: "Sprach 1", key: "sprach1", reg: `${isB2 ? "b2" : "b1"}_sprach_${isB2 ? "1" : "t1"}` },
    { id: "Sprach 2", key: "sprach2", reg: `${isB2 ? "b2" : "b1"}_sprach_${isB2 ? "2" : "t2"}` }
  ];
  const currentTabMeta = tabMap.find((x) => x.id === activeTab) || tabMap[0];
  const allRawExams = window.SAHLA_DATA?.[isB2 ? "b2" : "b1"]?.lesen?.[currentTabMeta.key] || [];
  const rawExams = hasAccess ? allRawExams : allRawExams.slice(0, FREE_PREVIEW_LIMIT);
  const catalogItems = !hasAccess ? catalogMap[currentTabMeta.reg] || [] : [];
  const groupedUnlocked = useMemo(() => {
    const groups = /* @__PURE__ */ new Map();
    for (const ex of rawExams) {
      const base = normalizeTitle(ex.baseTitle || ex.modGroup || ex.title);
      if (!groups.has(base)) {
        groups.set(base, {
          baseKey: base,
          displayTitle: String(ex.title || "").replace(/\s*\(\s*\d*\s*معدل\s*\)/g, "").replace(" \u0627\u0644\u0645\u0639\u062F\u0644", ""),
          versions: []
        });
      }
      groups.get(base).versions.push(ex);
    }
    return Array.from(groups.values()).filter(
      (g) => !search || g.displayTitle.toLowerCase().includes(search.toLowerCase())
    );
  }, [rawExams, search]);
  const unlockedNormSet = useMemo(() => new Set(groupedUnlocked.map((g) => g.baseKey)), [groupedUnlocked]);
  const filteredLocked = useMemo(() => {
    return catalogItems.filter((c) => {
      if (unlockedNormSet.has(normalizeTitle(c.title))) return false;
      return !search || c.title.toLowerCase().includes(search.toLowerCase());
    });
  }, [catalogItems, unlockedNormSet, search]);
  return /* @__PURE__ */ React.createElement("div", { className: "container-main" }, /* @__PURE__ */ React.createElement("div", { className: "section-top-row" }, /* @__PURE__ */ React.createElement("h1", { className: "de", style: { fontSize: "1.7rem", fontWeight: 900, margin: 0 } }, "Lesen ", level), /* @__PURE__ */ React.createElement(LevelSwitcher, { level, onChange: onChangeLevel })), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(96px, 1fr))", gap: 8, background: "var(--card)", padding: 8, borderRadius: 16, border: "1px solid var(--line)", marginBottom: 14 } }, tabMap.map((tb) => {
    const active = tb.id === activeTab;
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        key: tb.id,
        onClick: () => setActiveTab(tb.id),
        style: {
          padding: "10px 6px",
          borderRadius: 11,
          border: active ? `1.5px solid ${themeColor}` : "1.5px solid transparent",
          background: active ? themeSoft(isB2) : "transparent",
          color: active ? themeColor : "var(--muted)",
          fontWeight: 900,
          fontSize: "0.84rem",
          cursor: "pointer",
          whiteSpace: "nowrap"
        }
      },
      tb.id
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
  ), bundleLoading && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 14, textAlign: "center", color: "var(--muted)" } }, t("loading_lessons", userLang)), groupedUnlocked.slice(0, visibleCount).map((grp, idx) => /* @__PURE__ */ React.createElement(
    "div",
    {
      key: grp.baseKey || idx,
      className: "card",
      onClick: () => {
        if (grp.versions.length > 1) setVersionModal(grp);
        else onOpenExam(grp.versions[0], rawExams);
      },
      style: { padding: 18, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }
    },
    /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "1.06rem" } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: grp.displayTitle, lang: userLang })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, marginTop: 6, fontSize: "0.78rem", color: "var(--muted)", fontWeight: 700 } }, /* @__PURE__ */ React.createElement("span", null, activeTab), grp.versions.length > 1 && /* @__PURE__ */ React.createElement("span", { style: { color: themeColor } }, "\xB7 ", grp.versions.length, " ", t("versions_count", userLang)))),
    /* @__PURE__ */ React.createElement(Icon.Right, { c: themeColor })
  )), groupedUnlocked.length > visibleCount && /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      onClick: () => setVisibleCount((c) => c + 24),
      className: "auth-btn secondary",
      style: { marginBottom: 14 }
    },
    /* @__PURE__ */ React.createElement(AutoTrans, { text: `\u0639\u0631\u0636 \u0627\u0644\u0645\u0632\u064A\u062F (${groupedUnlocked.length - visibleCount})`, lang: userLang })
  ), !hasAccess && filteredLocked.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, filteredLocked[0].is_teaser && /* @__PURE__ */ React.createElement(TeaserLockCard, { catalogItem: filteredLocked[0], userLang, onUpgrade }), filteredLocked.slice(filteredLocked[0].is_teaser ? 1 : 0).map((cat) => /* @__PURE__ */ React.createElement(
    "div",
    {
      key: cat.lesson_key,
      className: "card",
      onClick: onUpgrade,
      style: { padding: 16, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }
    },
    /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 800 } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: cat.title, lang: userLang })), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.78rem", color: "var(--muted)" } }, "#", cat.lesson_order, " \xB7 ", t("pro_badge", userLang))),
    /* @__PURE__ */ React.createElement(Icon.Lock, { c: "var(--gold)" })
  ))), versionModal && /* @__PURE__ */ React.createElement("div", { className: "overlay", onClick: () => setVersionModal(null) }, /* @__PURE__ */ React.createElement("div", { className: "sheet", onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("h3", { style: { margin: "0 0 14px", fontWeight: 900 } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: versionModal.displayTitle, lang: userLang })), versionModal.versions.map((v, i) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: v.id || i,
      className: "opt",
      onClick: () => {
        onOpenExam(v, rawExams);
        setVersionModal(null);
      }
    },
    /* @__PURE__ */ React.createElement("div", { className: "letter" }, i + 1),
    /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 800 } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: v.title, lang: userLang }), " ", v.isModified || v.modNote ? `(${t("modified_ver", userLang)})` : "")
  )))));
}
const SfxEngine = /* @__PURE__ */ (() => {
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
        filter.frequency.value = 520;
        gain.gain.setValueAtTime(0.011, ac.currentTime);
      } else if (kind === "phone") {
        filter.type = "bandpass";
        filter.frequency.value = 1150;
        filter.Q.value = 1.8;
        gain.gain.setValueAtTime(6e-3, ac.currentTime);
      } else {
        filter.type = "lowpass";
        filter.frequency.value = 780;
        gain.gain.setValueAtTime(5e-3, ac.currentTime);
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
          tone(ac, 425, 0, 0.18, "sine", 0.13);
          tone(ac, 440, 0, 0.18, "sine", 0.08);
          noiseBurst(ac, 0.22, 0.05, 1600, 0.04);
          tone(ac, 950, 0.3, 0.36, "sine", 0.17);
          ms = 700;
          break;
        case "phone_end":
          noiseBurst(ac, 0, 0.04, 1400, 0.035);
          tone(ac, 425, 0.04, 0.16, "sine", 0.12);
          tone(ac, 425, 0.26, 0.16, "sine", 0.12);
          tone(ac, 425, 0.48, 0.16, "sine", 0.1);
          ms = 680;
          break;
        case "train_chime":
          tone(ac, 523.25, 0, 0.34, "triangle", 0.16);
          tone(ac, 1046.5, 0, 0.22, "sine", 0.05);
          tone(ac, 659.25, 0.23, 0.34, "triangle", 0.16);
          tone(ac, 1318.5, 0.23, 0.22, "sine", 0.05);
          tone(ac, 783.99, 0.46, 0.52, "triangle", 0.18);
          tone(ac, 1567.98, 0.46, 0.34, "sine", 0.05);
          ms = 980;
          break;
        case "airport_chime":
          tone(ac, 587.33, 0, 0.3, "sine", 0.15);
          tone(ac, 1174.66, 0, 0.18, "sine", 0.04);
          tone(ac, 739.99, 0.22, 0.3, "sine", 0.15);
          tone(ac, 880, 0.44, 0.54, "sine", 0.17);
          tone(ac, 1760, 0.44, 0.32, "sine", 0.05);
          ms = 960;
          break;
        case "store_chime":
          tone(ac, 659.25, 0, 0.26, "sine", 0.15);
          tone(ac, 1318.5, 0, 0.16, "sine", 0.05);
          tone(ac, 523.25, 0.24, 0.44, "sine", 0.15);
          ms = 700;
          break;
        case "hotel_bell":
          tone(ac, 1318.5, 0, 0.65, "sine", 0.14);
          tone(ac, 2637, 0, 0.38, "sine", 0.055);
          tone(ac, 3951, 0, 0.22, "sine", 0.025);
          ms = 640;
          break;
        case "radio_news":
          tone(ac, 440, 0, 0.13, "triangle", 0.14);
          tone(ac, 554.37, 0.13, 0.13, "triangle", 0.14);
          tone(ac, 659.25, 0.26, 0.16, "triangle", 0.15);
          tone(ac, 880, 0.44, 0.34, "sine", 0.16);
          ms = 820;
          break;
        case "radio_outro":
          tone(ac, 880, 0, 0.15, "sine", 0.12);
          tone(ac, 659.25, 0.15, 0.18, "sine", 0.12);
          tone(ac, 440, 0.33, 0.32, "triangle", 0.12);
          ms = 660;
          break;
        case "ad_jingle":
          tone(ac, 523.25, 0, 0.15, "triangle", 0.14);
          tone(ac, 659.25, 0.14, 0.15, "triangle", 0.14);
          tone(ac, 783.99, 0.28, 0.15, "triangle", 0.14);
          tone(ac, 1046.5, 0.42, 0.36, "sine", 0.16);
          ms = 800;
          break;
        case "item_bell":
          tone(ac, 880, 0, 0.24, "sine", 0.11);
          tone(ac, 1760, 0, 0.14, "sine", 0.035);
          ms = 340;
          break;
        default:
          tone(ac, 660, 0, 0.22, "sine", 0.1);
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
      if (/\b(telefon|anruf|mailbox|ansage|nachricht auf|sie rufen|hinterlassen sie|hotline|kundenservice|apparat|rückruf)\b/i.test(curTxt)) {
        sfxStart = "phone_beep";
      } else if (/\b(bahnhof|hauptbahnhof|zug|gleis|abfahrt|ankunft|s-bahn|u-bahn|intercity|regionalbahn|db)\b/i.test(txt) && role !== "narrator") {
        sfxStart = "train_chime";
      } else if (/\b(flughafen|abflug|flugnummer|gate|boarding|passagiere|fluggesellschaft)\b/i.test(txt) && role !== "narrator") {
        sfxStart = "airport_chime";
      } else if (/\b(supermarkt|kaufhaus|sonderangebot|kasse|geschäft|filiale|rabatt|einkaufszentrum)\b/i.test(curTxt) && role !== "narrator") {
        sfxStart = "store_chime";
      } else if (/\b(hotel|rezeption|zimmerreservierung|empfang|praxis|arzttermin)\b/i.test(curTxt) && role !== "narrator") {
        sfxStart = "hotel_bell";
      } else if (/\b(die nachrichten|radio|wetterbericht|verkehrsfunk|verkehrsmeldungen|stau|sendung|studio|herzlich willkommen zu unserer)\b/i.test(curTxt)) {
        sfxStart = "radio_news";
      } else if (/\b(werbung|angebot der woche|jetzt neu|gewinnspiel)\b/i.test(curTxt) && role !== "narrator") {
        sfxStart = "ad_jingle";
      } else if (/^\s*nummer\s+\d+/i.test(curTxt)) {
        sfxStart = "item_bell";
      }
    }
  }
  if (!sfxEnd && /\b(auf wiederhören|vielen dank für ihren anruf)\b/i.test(curTxt)) {
    sfxEnd = "phone_end";
  }
  let ambience = "";
  if (role !== "narrator") {
    if (sfxStart === "phone_beep" || /\b(telefon|anruf|mailbox|anschluss)\b/i.test(txt)) {
      ambience = "phone";
    } else if (sfxStart === "train_chime" || sfxStart === "airport_chime" || sfxStart === "store_chime") {
      ambience = "station";
    } else if (sfxStart === "radio_news" || /\b(radio|sendung|interview|moderator|wetterbericht)\b/i.test(txt)) {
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
function estimateAudioDuration(segments) {
  if (!Array.isArray(segments) || segments.length === 0) return 0;
  let totalSec = 0;
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    if (!seg?.text || seg.text === "Audio nicht verf\xFCgbar") continue;
    const words = seg.text.trim().split(/\s+/).length;
    const rate = seg.rate || 0.99;
    const speechSec = Math.max(1.1, words / (2.4 * rate));
    const ctx = inferSegmentContext(seg, segments[i - 1]);
    const sfxSec = (ctx.sfxStart ? 0.72 : 0) + (ctx.sfxEnd ? 0.62 : 0);
    totalSec += speechSec + sfxSec + 0.08;
  }
  return Math.max(1, Math.round(totalSec));
}
function formatMMSS(sec) {
  const s = Math.max(0, Math.round(sec || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
const CodeSvg = {
  CheckCircle: ({ c = "currentColor", s = 20 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "10" }), /* @__PURE__ */ React.createElement("path", { d: "m9 12 2 2 4-4" })),
  AlertCircle: ({ c = "currentColor", s = 20 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "10" }), /* @__PURE__ */ React.createElement("line", { x1: "12", x2: "12", y1: "8", y2: "12" }), /* @__PURE__ */ React.createElement("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })),
  XCircle: ({ c = "currentColor", s = 17 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "10" }), /* @__PURE__ */ React.createElement("path", { d: "m15 9-6 6" }), /* @__PURE__ */ React.createElement("path", { d: "m9 9 6 6" })),
  RotateCcw: ({ c = "currentColor", s = 17 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }), /* @__PURE__ */ React.createElement("path", { d: "M3 3v5h5" })),
  List: ({ c = "currentColor", s = 17 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M3 12h.01" }), /* @__PURE__ */ React.createElement("path", { d: "M3 18h.01" }), /* @__PURE__ */ React.createElement("path", { d: "M3 6h.01" }), /* @__PURE__ */ React.createElement("path", { d: "M8 12h13" }), /* @__PURE__ */ React.createElement("path", { d: "M8 18h13" }), /* @__PURE__ */ React.createElement("path", { d: "M8 6h13" })),
  Trophy: ({ c = "currentColor", s = 17 }) => /* @__PURE__ */ React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978" }), /* @__PURE__ */ React.createElement("path", { d: "M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978" }), /* @__PURE__ */ React.createElement("path", { d: "M18 9h1.5a1 1 0 0 0 0-5H18" }), /* @__PURE__ */ React.createElement("path", { d: "M4 22h16" }), /* @__PURE__ */ React.createElement("path", { d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" }), /* @__PURE__ */ React.createElement("path", { d: "M6 9H4.5a1 1 0 0 1 0-5H6" }))
};
const HorenCard = React.memo(function HorenCard2({ exam, userLang, showTranslation, isB2, hasAccess, onUpgrade }) {
  const [ans, setAns] = useState({});
  const [done, setDone] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showStory, setShowStory] = useState(false);
  const [audioTime, setAudioTime] = useState(0);
  const [speakerLabel, setSpeakerLabel] = useState("");
  const playbackTokenRef = useRef(0);
  const audioInterval = useRef(null);
  const keepaliveInterval = useRef(null);
  const pts = 5;
  const total = (exam.items?.length || 0) * pts;
  const score = (exam.items || []).filter((it) => ans[it.n] === it.c).length * pts;
  const themeColor = isB2 ? "var(--b2)" : "var(--primary)";
  const btnInk = themeInk(isB2);
  const estimatedTotalSec = useMemo(() => estimateAudioDuration(exam.audio || []), [exam]);
  const stopPlayback = useCallback(() => {
    playbackTokenRef.current += 1;
    clearInterval(audioInterval.current);
    clearInterval(keepaliveInterval.current);
    SfxEngine.stopAmbience();
    try {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    } catch {
    }
    setIsPlaying(false);
    setSpeakerLabel("");
  }, []);
  useEffect(() => {
    try {
      if (window.speechSynthesis) window.speechSynthesis.getVoices();
    } catch {
    }
    return () => stopPlayback();
  }, [stopPlayback, exam.id]);
  const playHorenAudio = async (segments) => {
    if (!window.speechSynthesis) {
      stopPlayback();
      return;
    }
    SfxEngine.unlock();
    try {
      window.speechSynthesis.cancel();
    } catch {
    }
    const token = ++playbackTokenRef.current;
    await new Promise((r) => setTimeout(r, 55));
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
      const estMs = Math.max(9e3, Math.round(chunkText.length / (4.2 * Math.max(0.65, effectiveRate)) * 1e3) + 8500);
      const watchdog = setTimeout(finish, estMs);
      u.onend = finish;
      u.onerror = finish;
      try {
        window.speechSynthesis.speak(u);
      } catch {
        finish();
      }
    });
    for (let i = 0; i < segments.length; i++) {
      if (playbackTokenRef.current !== token) return;
      const seg = segments[i];
      if (!seg?.text || seg.text === "Audio nicht verf\xFCgbar") continue;
      const ctx = inferSegmentContext(seg, segments[i - 1]);
      setSpeakerLabel(
        ctx.role === "female" ? "Sprecherin" : ctx.role === "male" ? "Sprecher" : ctx.role === "child" ? "Kind / Jugend" : "Ansager"
      );
      if (ctx.sfxStart) {
        SfxEngine.stopAmbience();
        await SfxEngine.play(ctx.sfxStart);
        if (playbackTokenRef.current !== token) return;
      }
      if (ctx.ambience) {
        SfxEngine.startAmbience(ctx.ambience);
      } else {
        SfxEngine.stopAmbience();
      }
      const chunks = splitGermanChunks(seg.text, 225);
      for (let c = 0; c < chunks.length; c++) {
        if (playbackTokenRef.current !== token) return;
        await speakChunk(chunks[c], ctx.role, seg.pitch, seg.rate);
        if (playbackTokenRef.current !== token) return;
      }
      if (ctx.sfxEnd) {
        SfxEngine.stopAmbience();
        await SfxEngine.play(ctx.sfxEnd);
        if (playbackTokenRef.current !== token) return;
      }
      if (i < segments.length - 1) {
        await new Promise((r) => setTimeout(r, 45));
      }
    }
    if (playbackTokenRef.current === token) {
      stopPlayback();
    }
  };
  const toggleAudio = () => {
    if (isPlaying) {
      stopPlayback();
      return;
    }
    setIsPlaying(true);
    setAudioTime(0);
    clearInterval(audioInterval.current);
    audioInterval.current = setInterval(() => {
      setAudioTime((prev) => prev < estimatedTotalSec ? prev + 1 : prev);
    }, 1e3);
    playHorenAudio(exam.audio || []);
  };
  const pickHoren = (n, c) => {
    if (!done) setAns((prev) => ({ ...prev, [n]: prev[n] === c ? void 0 : c }));
  };
  const hasAudio = Array.isArray(exam.audio) && exam.audio.some((a) => a.text && a.text !== "Audio nicht verf\xFCgbar");
  const storyText = exam.story || exam.items?.[0]?.story;
  const pct = estimatedTotalSec > 0 ? Math.min(100, Math.round(audioTime / estimatedTotalSec * 100)) : 0;
  return /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, gap: 8 } }, /* @__PURE__ */ React.createElement("h3", { className: "de", style: { fontSize: "1.08rem", fontWeight: 900, margin: 0, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: exam.title, lang: userLang })), /* @__PURE__ */ React.createElement("span", { style: { fontSize: "0.78rem", fontWeight: 800, color: "var(--muted)", flexShrink: 0 } }, exam.sub)), !hasAudio ? /* @__PURE__ */ React.createElement("div", { style: { background: "var(--surface)", padding: 12, borderRadius: 14, marginBottom: 16, color: "var(--muted)", fontWeight: 700, fontSize: "0.88rem" } }, t("no_audio", userLang)) : /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, background: "var(--surface)", padding: 12, borderRadius: 16, marginBottom: 16, border: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: toggleAudio,
      "aria-label": isPlaying ? "Pause" : "Play",
      style: { width: 46, height: 46, borderRadius: "50%", flexShrink: 0, background: isPlaying ? "var(--badc)" : themeColor, color: isPlaying ? "#FFFFFF" : btnInk, display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }
    },
    isPlaying ? /* @__PURE__ */ React.createElement(Icon.Pause, { c: "#FFFFFF" }) : /* @__PURE__ */ React.createElement(Icon.Play, { c: btnInk })
  ), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", fontWeight: 800, color: "var(--muted)", fontSize: "0.82rem", marginBottom: 6 } }, /* @__PURE__ */ React.createElement("span", { dir: "ltr", className: "mono" }, formatMMSS(audioTime), " / ", formatMMSS(estimatedTotalSec)), /* @__PURE__ */ React.createElement("span", { className: "de", style: { color: isPlaying ? themeColor : "var(--muted)" } }, speakerLabel || "DE Audio")), /* @__PURE__ */ React.createElement("div", { style: { height: 6, background: "var(--line)", borderRadius: 99, overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { style: { height: "100%", width: `${pct}%`, background: themeColor, transition: "width 0.9s linear" } })))), /* @__PURE__ */ React.createElement("div", { style: { border: "1px solid var(--line)", borderRadius: 14, overflow: "hidden", marginBottom: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", background: "var(--surface)", borderBottom: "1px solid var(--line)", fontWeight: 900, color: "var(--muted)", fontSize: "0.78rem", padding: "8px 0" } }, /* @__PURE__ */ React.createElement("div", { style: { width: 58, flexShrink: 0, textAlign: "center", lineHeight: 1.15 } }, /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontSize: "0.84rem", color: "var(--ink)" } }, "R"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.65rem", fontWeight: 800, color: "var(--okc)", marginTop: 2 } }, t("horen_r_lbl", userLang))), /* @__PURE__ */ React.createElement("div", { style: { width: 58, flexShrink: 0, textAlign: "center", lineHeight: 1.15 } }, /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontSize: "0.84rem", color: "var(--ink)" } }, "F"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.65rem", fontWeight: 800, color: "var(--badc)", marginTop: 2 } }, t("horen_f_lbl", userLang))), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0, paddingInline: 12 } }, t("horen_stmt_lbl", userLang))), (exam.items || []).map((it) => {
    const isR = ans[it.n] === "R";
    const isF = ans[it.n] === "F";
    const isCorrect = ans[it.n] === it.c;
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
    return /* @__PURE__ */ React.createElement("div", { key: it.n, style: { display: "flex", alignItems: "center", borderBottom: "1px solid var(--line)", padding: "10px 0", background: done ? isCorrect ? "var(--okbg)" : "var(--badbg)" : isR || isF ? "var(--gold-soft)" : "var(--card)" } }, /* @__PURE__ */ React.createElement("div", { style: { width: 58, flexShrink: 0, display: "flex", justifyContent: "center" } }, /* @__PURE__ */ React.createElement("div", { className: rCls, onClick: () => pickHoren(it.n, "R") })), /* @__PURE__ */ React.createElement("div", { style: { width: 58, flexShrink: 0, display: "flex", justifyContent: "center" } }, /* @__PURE__ */ React.createElement("div", { className: fCls, onClick: () => pickHoren(it.n, "F") })), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0, fontSize: "0.92rem", lineHeight: 1.6, paddingInline: 12 } }, /* @__PURE__ */ React.createElement("span", { className: "mono", style: { opacity: 0.55, fontWeight: 800, marginInlineEnd: 6 } }, it.n, "."), /* @__PURE__ */ React.createElement("span", { className: "de" }, it.de), showTranslation && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { marginTop: 6 } }, /* @__PURE__ */ React.createElement(SmartTrans, { obj: it, lang: userLang }))));
  })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setShowStory(!showStory),
      style: { display: "flex", alignItems: "center", gap: 6, background: "var(--surface)", border: "1px solid var(--line)", padding: "8px 12px", borderRadius: 10, fontWeight: 800, color: "var(--text)", cursor: "pointer", fontSize: "0.84rem" }
    },
    /* @__PURE__ */ React.createElement(Icon.Eye, { c: "var(--text)", s: 16 }),
    /* @__PURE__ */ React.createElement("span", null, t("story_memo", userLang))
  ), !done ? /* @__PURE__ */ React.createElement("button", { onClick: () => setDone(true), style: { background: themeColor, color: btnInk, padding: "9px 18px", borderRadius: 10, fontWeight: 900, border: "none", cursor: "pointer" } }, t("check_btn", userLang)) : /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontWeight: 900, color: score === total ? "var(--okc)" : "var(--badc)" } }, score, " / ", total), /* @__PURE__ */ React.createElement("button", { onClick: () => {
    setDone(false);
    setAns({});
  }, style: { background: "var(--surface)", border: "1px solid var(--line)", padding: "7px 12px", borderRadius: 8, fontWeight: 800, cursor: "pointer", color: "var(--text)" } }, t("reset_btn", userLang)))), showStory && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { marginTop: 12 } }, storyText ? /* @__PURE__ */ React.createElement(AutoTrans, { text: storyText, lang: userLang }) : /* @__PURE__ */ React.createElement(AutoTrans, { text: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0642\u0635\u0629 \u0645\u0633\u0627\u0639\u062F\u0629 \u0644\u0647\u0630\u0627 \u0627\u0644\u062F\u0631\u0633 \u062D\u0627\u0644\u064A\u0627\u064B.", lang: userLang })));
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
function HorenView({ level, onChangeLevel, userLang, hasAccess, catalogMap, onUpgrade, bundleLoading }) {
  const isB2 = level === "B2";
  const themeColor = isB2 ? "var(--b2)" : "var(--primary)";
  const btnInk = themeInk(isB2);
  const softBg = themeSoft(isB2);
  const [mode, setMode] = useState("sentences");
  const [activeTeil, setActiveTeil] = useState(null);
  const [showTrans, setShowTrans] = useState(false);
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(12);
  const [codeTeil, setCodeTeil] = useState("teil2");
  const [selectedCodes, setSelectedCodes] = useState({});
  const [codesChecked, setCodesChecked] = useState({ teil1: false, teil2: false, teil3: false });
  const [cardChecked, setCardChecked] = useState({});
  useEffect(() => {
    setVisibleCount(12);
  }, [activeTeil, level, search]);
  useEffect(() => {
    setSelectedCodes({});
    setCodesChecked({ teil1: false, teil2: false, teil3: false });
    setCardChecked({});
  }, [level]);
  const horenData = window.SAHLA_DATA?.[isB2 ? "b2" : "b1"]?.horen || {};
  if (mode === "codes") {
    const codes = horenData.codes || {};
    const rawT1 = Array.isArray(codes.teil1?.items) ? codes.teil1.items : [];
    const rawT2 = Array.isArray(codes.teil2) ? codes.teil2 : [];
    const rawT3 = Array.isArray(codes.teil3?.items) ? codes.teil3.items : [];
    const t1Codes = hasAccess ? rawT1 : rawT1.slice(0, FREE_PREVIEW_LIMIT);
    const t2Codes = hasAccess ? rawT2 : rawT2.slice(0, FREE_PREVIEW_LIMIT);
    const t3Codes = hasAccess ? rawT3 : rawT3.slice(0, FREE_PREVIEW_LIMIT);
    const t2Cat = !hasAccess ? catalogMap[`${isB2 ? "b2" : "b1"}_horen_codes_t2`] || [] : [];
    const t3Cat = !hasAccess ? catalogMap[`${isB2 ? "b2" : "b1"}_horen_codes_t3`] || [] : [];
    const partOrder = ["teil1", "teil2", "teil3"];
    const partIdx = partOrder.indexOf(codeTeil);
    const nextCodeTeil = partOrder[(partIdx + 1) % partOrder.length];
    const prevCodeTeil = partOrder[(partIdx + partOrder.length - 1) % partOrder.length];
    const activeItems = codeTeil === "teil1" ? t1Codes : codeTeil === "teil2" ? t2Codes : t3Codes;
    const activeCat = codeTeil === "teil2" ? t2Cat : codeTeil === "teil3" ? t3Cat : [];
    const activeWarn = codeTeil === "teil1" ? codes.teil1 : codeTeil === "teil3" ? codes.teil3 : null;
    const isChecked = Boolean(codesChecked[codeTeil]);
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
      setCardChecked((prev) => ({ ...prev, [cardKey]: true }));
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
    return /* @__PURE__ */ React.createElement("div", { className: "container-main", style: { paddingBottom: activeItems.length > 0 ? 116 : 90 } }, /* @__PURE__ */ React.createElement("div", { className: "section-top-row" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h1", { className: "de", style: { margin: 0, fontSize: "1.55rem", fontWeight: 900 } }, "H\xF6ren ", level, " \xB7 ", t("codes_tab", userLang)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, marginTop: 4, fontSize: "0.8rem", fontWeight: 800, color: "var(--muted)" } }, /* @__PURE__ */ React.createElement("span", { className: "de", style: { padding: "2px 8px", borderRadius: 6, background: softBg, color: themeColor } }, level), /* @__PURE__ */ React.createElement("span", null, "\u2022"), /* @__PURE__ */ React.createElement("span", null, codeTeil === "teil1" ? "Teil 1" : codeTeil === "teil2" ? "Teil 2" : "Teil 3", " - ", t("codes_tag", userLang)))), /* @__PURE__ */ React.createElement(LevelSwitcher, { level, onChange: onChangeLevel })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, marginBottom: 14, background: "var(--card)", padding: 6, borderRadius: 14, border: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement(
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
    )), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "center", marginBottom: 18 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(92px, 1fr))", gap: 6, background: "var(--surface)", padding: 5, borderRadius: 999, border: "1px solid var(--line)", width: "100%", maxWidth: 420 } }, [
      { id: "teil1", label: "Teil 1" },
      { id: "teil2", label: "Teil 2" },
      { id: "teil3", label: "Teil 3" }
    ].map((tb) => {
      const active = codeTeil === tb.id;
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
        /* @__PURE__ */ React.createElement("span", { className: "de", style: { fontSize: "0.58rem", letterSpacing: 1.2, textTransform: "uppercase", opacity: 0.55, fontWeight: 800 } }, "H\xF6ren"),
        /* @__PURE__ */ React.createElement("span", { className: "de", style: { fontSize: "0.88rem", fontWeight: 900, display: "inline-flex", alignItems: "center", gap: 4 } }, /* @__PURE__ */ React.createElement("span", null, tb.label), partDone && /* @__PURE__ */ React.createElement(CodeSvg.CheckCircle, { c: "var(--okc)", s: 12 })),
        /* @__PURE__ */ React.createElement("span", { style: { fontSize: "0.68rem", opacity: 0.7, fontWeight: 700 } }, t("codes_tag", userLang))
      );
    }))), activeWarn?.message && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 16, borderColor: "var(--gold-border)", background: "var(--gold-soft)", marginBottom: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, color: "var(--gold)", marginBottom: 6, fontSize: "0.96rem" } }, codeTeil === "teil1" ? "Teil 1" : "Teil 3", activeWarn.badge ? /* @__PURE__ */ React.createElement(React.Fragment, null, " \xB7 ", /* @__PURE__ */ React.createElement(AutoTrans, { text: activeWarn.badge, lang: userLang })) : null), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.9rem", lineHeight: 1.7 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: activeWarn.message, lang: userLang }))), (isChecked || allCardsChecked) && totalCards > 0 && /* @__PURE__ */ React.createElement(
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
            style: {
              background: picked.length > 0 ? themeColor : "var(--surface)",
              color: picked.length > 0 ? btnInk : "var(--text)",
              border: `1px solid ${picked.length > 0 ? themeColor : "var(--line)"}`,
              borderRadius: 10,
              padding: "7px 14px",
              fontWeight: 900,
              fontSize: "0.82rem",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: 6
            }
          },
          /* @__PURE__ */ React.createElement(CodeSvg.CheckCircle, { c: picked.length > 0 ? btnInk : "var(--text)", s: 15 }),
          /* @__PURE__ */ React.createElement("span", null, t("codes_check_item", userLang))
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
        style: { background: themeColor, color: btnInk, maxWidth: 260 }
      },
      /* @__PURE__ */ React.createElement(CodeSvg.CheckCircle, { c: btnInk, s: 18 }),
      /* @__PURE__ */ React.createElement("span", null, t("codes_check_btn", userLang))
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
  if (!activeTeil) {
    return /* @__PURE__ */ React.createElement("div", { className: "container-main" }, /* @__PURE__ */ React.createElement("div", { className: "section-top-row" }, /* @__PURE__ */ React.createElement("h1", { className: "de", style: { fontSize: "1.7rem", fontWeight: 900, margin: 0 } }, "H\xF6ren ", level), /* @__PURE__ */ React.createElement(LevelSwitcher, { level, onChange: onChangeLevel })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, marginBottom: 18, background: "var(--card)", padding: 6, borderRadius: 14, border: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("button", { onClick: () => setMode("sentences"), style: { flex: 1, padding: 11, borderRadius: 10, border: "none", fontWeight: 900, cursor: "pointer", background: themeColor, color: btnInk } }, t("sentences_tab", userLang)), /* @__PURE__ */ React.createElement("button", { onClick: () => setMode("codes"), style: { flex: 1, padding: 11, borderRadius: 10, border: "none", fontWeight: 800, cursor: "pointer", background: "transparent", color: "var(--muted)" } }, t("codes_tab", userLang))), ["Teile 1", "Teile 2", "Teile 3"].map((teil) => {
      const key2 = teil === "Teile 1" ? "teil1" : teil === "Teile 2" ? "teil2" : "teil3";
      const rawCount = (horenData[key2] || []).length;
      const count = hasAccess ? rawCount : Math.min(rawCount, FREE_PREVIEW_LIMIT);
      const catCount = (catalogMap[`${isB2 ? "b2" : "b1"}_horen_${key2 === "teil1" ? "t1" : key2 === "teil2" ? "t2" : "t3"}`] || []).length;
      const total = hasAccess ? count : count + catCount;
      return /* @__PURE__ */ React.createElement("div", { key: teil, className: "card", style: { padding: 18, cursor: "pointer" }, onClick: () => setActiveTeil(teil) }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { width: 46, height: 46, borderRadius: 14, background: softBg, display: "flex", alignItems: "center", justifyContent: "center" } }, /* @__PURE__ */ React.createElement(Icon.Headphones, { c: themeColor })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "1.15rem" } }, teil), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "var(--muted)", fontSize: "0.8rem", fontWeight: 700 } }, total, " \xB7 ", level))), /* @__PURE__ */ React.createElement(Icon.Right, { c: "var(--muted)" })));
    }));
  }
  const key = activeTeil === "Teile 1" ? "teil1" : activeTeil === "Teile 2" ? "teil2" : "teil3";
  const regId = `${isB2 ? "b2" : "b1"}_horen_${key === "teil1" ? "t1" : key === "teil2" ? "t2" : "t3"}`;
  const rawArr = horenData[key] || [];
  const allowedArr = hasAccess ? rawArr : rawArr.slice(0, FREE_PREVIEW_LIMIT);
  const exams = allowedArr.filter((e) => !search || e.title?.toLowerCase().includes(search.toLowerCase()));
  const catalogLocked = !hasAccess ? (catalogMap[regId] || []).filter((c) => !search || c.title?.toLowerCase().includes(search.toLowerCase())) : [];
  return /* @__PURE__ */ React.createElement("div", { className: "container-main" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10, minWidth: 0, flex: 1 } }, /* @__PURE__ */ React.createElement("button", { onClick: () => setActiveTeil(null), className: "btnI" }, /* @__PURE__ */ React.createElement(Icon.Left, null)), /* @__PURE__ */ React.createElement("h2", { className: "de", style: { margin: 0, fontWeight: 900, fontSize: "1.15rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, activeTeil, " \xB7 ", level)), /* @__PURE__ */ React.createElement("button", { onClick: () => setShowTrans(!showTrans), className: `btnI ${showTrans ? "active" : ""}` }, /* @__PURE__ */ React.createElement(Icon.Translate, { c: showTrans ? "var(--gold)" : "var(--text)", s: 16 }), /* @__PURE__ */ React.createElement("span", null, t("translate_btn", userLang)))), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "text",
      className: "auth-input",
      placeholder: t("search_ph", userLang),
      value: search,
      onChange: (e) => setSearch(e.target.value)
    }
  ), bundleLoading && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 14, textAlign: "center", color: "var(--muted)" } }, t("loading_lessons", userLang)), exams.slice(0, visibleCount).map((ex) => /* @__PURE__ */ React.createElement(HorenCard, { key: ex.id, exam: ex, userLang, showTranslation: showTrans, isB2, hasAccess, onUpgrade })), exams.length > visibleCount && /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      onClick: () => setVisibleCount((c) => c + 12),
      className: "auth-btn secondary",
      style: { marginBottom: 14 }
    },
    /* @__PURE__ */ React.createElement(AutoTrans, { text: `\u0639\u0631\u0636 \u0627\u0644\u0645\u0632\u064A\u062F (${exams.length - visibleCount})`, lang: userLang })
  ), !hasAccess && catalogLocked.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, catalogLocked[0].is_teaser && /* @__PURE__ */ React.createElement(TeaserLockCard, { catalogItem: catalogLocked[0], userLang, onUpgrade }), catalogLocked.slice(catalogLocked[0].is_teaser ? 1 : 0).map((cat) => /* @__PURE__ */ React.createElement("div", { key: cat.lesson_key, className: "card", onClick: onUpgrade, style: { padding: 16, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 800 } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: cat.title, lang: userLang })), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.78rem", color: "var(--muted)" } }, "#", cat.lesson_order, " \xB7 ", t("pro_badge", userLang))), /* @__PURE__ */ React.createElement(Icon.Lock, { c: "var(--gold)" })))));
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
  const chars = ["\xE4", "\xF6", "\xFC", "\xDF", "\xC4", "\xD6", "\xDC"];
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
const SchreibenTimerButton = React.memo(function SchreibenTimerButton2({ resetKey, themeColor }) {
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
function SchreibenDetail({ lesson, onBack, userLang, lessonList, onOpenLesson, dark, onToggleDark }) {
  const [draft, setDraft] = useState("");
  const [showTrans, setShowTrans] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [report, setReport] = useState(null);
  const [copied, setCopied] = useState(false);
  const taRef = useRef(null);
  useEffect(() => {
    setDraft("");
    setShowSolution(false);
    setReport(null);
    setAnalyzing(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [lesson.id]);
  const isB2 = lesson.level === "B2";
  const themeColor = isB2 ? "var(--b2)" : "var(--primary)";
  const btnInk = themeInk(isB2);
  const wordCount = draft.trim() ? draft.trim().split(/\s+/).length : 0;
  const solutionItems = Array.isArray(lesson.solution) ? lesson.solution : [];
  const solutionText = lesson.modelLetter ? lesson.modelLetter : typeof lesson.solution === "string" ? lesson.solution : "";
  const hasSolution = Boolean(solutionText || solutionItems.length > 0);
  const listArr = Array.isArray(lessonList) ? lessonList : [];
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
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("header", { className: "header no-print" }, /* @__PURE__ */ React.createElement("div", { className: "brand" }, /* @__PURE__ */ React.createElement("button", { onClick: onBack, className: "btnI" }, /* @__PURE__ */ React.createElement(Icon.Left, null)), /* @__PURE__ */ React.createElement("div", { className: "brand-text" }, /* @__PURE__ */ React.createElement("div", { className: "header-title de" }, /* @__PURE__ */ React.createElement(LessonTitle, { title: lesson.title, lang: userLang })), /* @__PURE__ */ React.createElement("div", { className: "header-subtitle de" }, "Schreiben ", lesson.level, " \xB7 ", lesson.wordRange || (isB2 ? "150-180" : "80-120")))), /* @__PURE__ */ React.createElement("div", { className: "header-actions" }, /* @__PURE__ */ React.createElement(SchreibenTimerButton, { resetKey: lesson.id, themeColor }), /* @__PURE__ */ React.createElement("button", { onClick: () => setShowTrans(!showTrans), className: `btnI ${showTrans ? "active" : ""}` }, /* @__PURE__ */ React.createElement(Icon.Translate, { c: showTrans ? "var(--gold)" : "var(--text)" })), onToggleDark && /* @__PURE__ */ React.createElement("button", { onClick: onToggleDark, className: "btnI" }, dark ? /* @__PURE__ */ React.createElement(Icon.Sun, { s: 16 }) : /* @__PURE__ */ React.createElement(Icon.Moon, { s: 16 })))), /* @__PURE__ */ React.createElement("div", { className: "container-main" }, /* @__PURE__ */ React.createElement("div", { className: expanded ? "" : "split-grid" }, !expanded && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "0.84rem", color: themeColor, marginBottom: 8 } }, "SITUATION / AUFGABE"), /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.78, whiteSpace: "pre-wrap", fontSize: "0.96rem" } }, lesson.situation || lesson.text), lesson.aufgabeIntro && /* @__PURE__ */ React.createElement("div", { className: "de", style: { marginTop: 10, fontWeight: 800 } }, lesson.aufgabeIntro), showTrans && (lesson.situationAr || lesson.transText) && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, lesson.situationAr ? /* @__PURE__ */ React.createElement(AutoTrans, { text: lesson.situationAr, lang: userLang }) : /* @__PURE__ */ React.createElement(SmartTrans, { obj: lesson.transText, lang: userLang })), Array.isArray(lesson.punkte) && lesson.punkte.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "0.84rem", marginBottom: 8, color: themeColor } }, "PUNKTE"), lesson.punkte.map((p, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "de", style: { padding: "4px 0", fontSize: "0.94rem", fontWeight: 700 } }, i + 1, ". ", typeof p === "string" ? p : p.de)), showTrans && lesson.punkteAr && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { whiteSpace: "pre-wrap" } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: lesson.punkteAr, lang: userLang })))), hasSolution && /* @__PURE__ */ React.createElement("div", { className: "card no-print", style: { padding: 16 } }, /* @__PURE__ */ React.createElement(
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
      className: "auth-btn",
      style: { marginTop: 12, background: themeColor, color: btnInk }
    },
    /* @__PURE__ */ React.createElement(Icon.Spark, { c: btnInk, s: 17 }),
    /* @__PURE__ */ React.createElement("span", null, analyzing ? t("analyzing_txt", userLang) : t("analyze_btn", userLang))
  )), analyzing && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 24, textAlign: "center", color: "var(--muted)", fontWeight: 800 } }, t("analyzing_txt", userLang)), report && !analyzing && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14, marginBottom: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 14 } }, /* @__PURE__ */ React.createElement(ScoreRing, { score: report.total45, max: 45, color: report.total45 >= 27 ? "var(--okc)" : "var(--gold)" }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "1.1rem" } }, t("score_report", userLang)), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "var(--muted)", fontSize: "0.84rem", marginTop: 4 } }, report.pct, "% \xB7 ", report.wordCount, " ", t("words_word", userLang)))), /* @__PURE__ */ React.createElement("div", { className: "no-print", style: { display: "flex", gap: 6 } }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: copySubmitted, className: "btnI" }, /* @__PURE__ */ React.createElement(Icon.Copy, { s: 15 }), /* @__PURE__ */ React.createElement("span", null, copied ? t("copied_btn", userLang) : t("copy_btn", userLang))), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => window.print(), className: "btnI" }, /* @__PURE__ */ React.createElement(Icon.Print, { s: 15 }), /* @__PURE__ */ React.createElement("span", null, t("print_pdf", userLang))))), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8, marginBottom: 16 } }, report.criteria.map((c) => /* @__PURE__ */ React.createElement("div", { key: c.key, style: { padding: 10, borderRadius: 12, background: "var(--surface)", border: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.78rem", fontWeight: 800, color: "var(--muted)" } }, c.label), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontSize: "1.05rem", fontWeight: 900, marginTop: 2, color: c.score >= 3 ? "var(--okc)" : "var(--gold)" } }, c.score, " / ", c.max)))), /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.88rem", marginBottom: 6 } }, t("your_text", userLang)), /* @__PURE__ */ React.createElement("div", { className: "de", style: { padding: 12, borderRadius: 12, background: "var(--surface)", border: "1px solid var(--line)", whiteSpace: "pre-wrap", lineHeight: 1.7, fontSize: "0.9rem" } }, draft)), Array.isArray(report.sentenceFeedback) && report.sentenceFeedback.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.88rem", marginBottom: 8, color: "var(--gold)" } }, t("sentence_fixes_title", userLang), " (", report.sentenceFeedback.length, ")"), report.sentenceFeedback.map((sf, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { padding: 12, borderRadius: 12, background: "var(--surface)", border: "1px solid var(--line)", marginBottom: 8 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.76rem", fontWeight: 900, color: "var(--gold)", marginBottom: 4 } }, sf.type), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.84rem", color: "var(--badc)", marginBottom: 4 } }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 800, marginInlineEnd: 6 } }, t("written_lbl", userLang), ":"), /* @__PURE__ */ React.createElement("span", { style: { textDecoration: "line-through", opacity: 0.9 } }, sf.original)), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.86rem", color: "var(--okc)", fontWeight: 800, marginBottom: 6 } }, /* @__PURE__ */ React.createElement("span", { style: { marginInlineEnd: 6 } }, t("better_lbl", userLang), ":"), /* @__PURE__ */ React.createElement("span", null, sf.better)), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.82rem", color: "var(--muted)", lineHeight: 1.55 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: sf.issue, lang: userLang }))))), report.mistakes.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.88rem", marginBottom: 8, color: "var(--badc)" } }, t("mistakes_title", userLang), " (", report.mistakes.length, ")"), report.mistakes.map((m, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { padding: 10, borderRadius: 12, background: "var(--badbg)", border: "1px solid var(--line)", marginBottom: 8 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "0.82rem", color: "var(--badc)" } }, m.type), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.88rem", marginTop: 2 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: m.issue, lang: userLang })), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.84rem", color: "var(--muted)", marginTop: 4 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: m.suggestion, lang: userLang }))))), Array.isArray(report.recommendedPhrases) && report.recommendedPhrases.length > 0 && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.88rem", marginBottom: 8, color: themeColor } }, t("recommended_phrases_lbl", userLang)), /* @__PURE__ */ React.createElement("div", { style: { padding: 12, borderRadius: 12, background: "var(--surface)", border: "1px solid var(--line)" } }, report.recommendedPhrases.map((p, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "de", style: { fontSize: "0.86rem", lineHeight: 1.65, padding: "4px 0", borderBottom: i < report.recommendedPhrases.length - 1 ? "1px solid var(--line)" : "none" } }, "\u2022 ", p)))))))), /* @__PURE__ */ React.createElement("div", { className: "bottom-bar no-print" }, /* @__PURE__ */ React.createElement("div", { className: "bottom-bar-inner" }, prevLesson && onOpenLesson && /* @__PURE__ */ React.createElement("button", { onClick: () => onOpenLesson(prevLesson), className: "btn-prev-bar" }, /* @__PURE__ */ React.createElement(Icon.Left, { s: 16 }), /* @__PURE__ */ React.createElement("span", null, t("prev_lesson", userLang))), /* @__PURE__ */ React.createElement("button", { onClick: onBack, className: "btn-correct-bar", style: { background: themeColor, color: btnInk } }, t("back_btn", userLang), " ", curIdx >= 0 ? `(${curIdx + 1}/${listArr.length})` : ""), nextLesson && onOpenLesson && /* @__PURE__ */ React.createElement("button", { onClick: () => onOpenLesson(nextLesson), className: "btn-prev-bar" }, /* @__PURE__ */ React.createElement("span", null, t("next_lesson", userLang)), /* @__PURE__ */ React.createElement(Icon.Right, { s: 16 })))));
}
function SchreibenView({ level, onChangeLevel, userLang, hasAccess, catalogMap, onOpenSchreiben, onUpgrade, bundleLoading }) {
  const isB2 = level === "B2";
  const themeColor = isB2 ? "var(--b2)" : "var(--primary)";
  const [search, setSearch] = useState("");
  const allList = window.SAHLA_DATA?.[isB2 ? "b2" : "b1"]?.schreiben || [];
  const rawList = hasAccess ? allList : allList.slice(0, FREE_PREVIEW_LIMIT);
  const list = rawList.filter((item) => !search || item.title?.toLowerCase().includes(search.toLowerCase()));
  const cat = !hasAccess ? (catalogMap[`${isB2 ? "b2" : "b1"}_schreiben`] || []).filter(
    (c) => !search || c.title?.toLowerCase().includes(search.toLowerCase())
  ) : [];
  return /* @__PURE__ */ React.createElement("div", { className: "container-main" }, /* @__PURE__ */ React.createElement("div", { className: "section-top-row" }, /* @__PURE__ */ React.createElement("h1", { className: "de", style: { fontSize: "1.7rem", fontWeight: 900, margin: 0 } }, "Schreiben ", level), /* @__PURE__ */ React.createElement(LevelSwitcher, { level, onChange: onChangeLevel })), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "text",
      className: "auth-input",
      placeholder: t("search_ph", userLang),
      value: search,
      onChange: (e) => setSearch(e.target.value)
    }
  ), bundleLoading && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 14, textAlign: "center", color: "var(--muted)" } }, t("loading_lessons", userLang)), list.map((item) => /* @__PURE__ */ React.createElement("div", { key: item.id, className: "card", onClick: () => onOpenSchreiben(item, rawList), style: { padding: 18, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "1.05rem" } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: item.title, lang: userLang })), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontSize: "0.78rem", color: "var(--muted)", marginTop: 4 } }, level, " \xB7 ", item.wordRange || (isB2 ? "150-180" : "80-120"))), /* @__PURE__ */ React.createElement(Icon.Right, { c: themeColor }))), !hasAccess && cat.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, cat[0].is_teaser && /* @__PURE__ */ React.createElement(TeaserLockCard, { catalogItem: cat[0], userLang, onUpgrade }), cat.slice(cat[0].is_teaser ? 1 : 0).map((c) => /* @__PURE__ */ React.createElement("div", { key: c.lesson_key, className: "card", onClick: onUpgrade, style: { padding: 16, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 800 } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: c.title, lang: userLang })), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.78rem", color: "var(--muted)" } }, "#", c.lesson_order, " \xB7 ", t("pro_badge", userLang))), /* @__PURE__ */ React.createElement(Icon.Lock, { c: "var(--gold)" })))));
}
function SprechenDetail({ lesson, onBack, userLang, lessonList, onOpenLesson, dark, onToggleDark }) {
  const [showTrans, setShowTrans] = useState(false);
  const [showMuster, setShowMuster] = useState(false);
  const [checkedItems, setCheckedItems] = useState({});
  const [prepNotes, setPrepNotes] = useState("");
  const [prepExpanded, setPrepExpanded] = useState(false);
  const [prepResult, setPrepResult] = useState(null);
  const [prepAnalyzing, setPrepAnalyzing] = useState(false);
  const [prepCopied, setPrepCopied] = useState(false);
  const prepRef = useRef(null);
  useEffect(() => {
    setShowMuster(false);
    setCheckedItems({});
    setPrepNotes("");
    setPrepResult(null);
    setPrepAnalyzing(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [lesson.id]);
  const runPrepEvaluation = () => {
    if (!prepNotes.trim()) return;
    setPrepAnalyzing(true);
    setPrepResult(null);
    setTimeout(() => {
      const res = evaluateSpeakingPrep(prepNotes, lesson);
      setPrepResult(res);
      setPrepAnalyzing(false);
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
  const curIdx = listArr.findIndex((x) => x.id === lesson.id);
  const prevLesson = curIdx > 0 ? listArr[curIdx - 1] : null;
  const nextLesson = curIdx >= 0 && curIdx < listArr.length - 1 ? listArr[curIdx + 1] : null;
  const hasMuster = Boolean(
    lesson.musterloesung && (lesson.musterloesung.de || typeof lesson.musterloesung === "string") || lesson.text
  );
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("header", { className: "header" }, /* @__PURE__ */ React.createElement("div", { className: "brand" }, /* @__PURE__ */ React.createElement("button", { onClick: onBack, className: "btnI" }, /* @__PURE__ */ React.createElement(Icon.Left, null)), /* @__PURE__ */ React.createElement("div", { className: "brand-text" }, /* @__PURE__ */ React.createElement("div", { className: "header-title de" }, /* @__PURE__ */ React.createElement(LessonTitle, { title: lesson.title, lang: userLang })), /* @__PURE__ */ React.createElement("div", { className: "header-subtitle de" }, lesson.level, " \xB7 ", lesson.sub, " ", lesson.duration ? `\xB7 ${lesson.duration}` : ""))), /* @__PURE__ */ React.createElement("div", { className: "header-actions" }, /* @__PURE__ */ React.createElement("button", { onClick: () => setShowTrans(!showTrans), className: `btnI ${showTrans ? "active" : ""}` }, /* @__PURE__ */ React.createElement(Icon.Translate, { c: showTrans ? "var(--gold)" : "var(--text)" })), onToggleDark && /* @__PURE__ */ React.createElement("button", { onClick: onToggleDark, className: "btnI" }, dark ? /* @__PURE__ */ React.createElement(Icon.Sun, { s: 16 }) : /* @__PURE__ */ React.createElement(Icon.Moon, { s: 16 })))), /* @__PURE__ */ React.createElement("div", { className: "container-main" }, /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18, display: "flex", alignItems: "center", gap: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { width: 52, height: 52, borderRadius: 16, background: softBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 } }, /* @__PURE__ */ React.createElement(Icon.Mic, { c: themeColor, s: 24 })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.78rem", fontWeight: 900, color: themeColor } }, lesson.level, " \xB7 ", lesson.sub), /* @__PURE__ */ React.createElement("h2", { className: "de", style: { margin: "2px 0 4px", fontSize: "1.25rem", fontWeight: 900 } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: lesson.title, lang: userLang })), (lesson.subtitleAr || lesson.titleAr) && /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.88rem", color: "var(--muted)" } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: lesson.subtitleAr || lesson.titleAr, lang: userLang })))), /* @__PURE__ */ React.createElement("div", { className: prepExpanded ? "" : "split-grid" }, !prepExpanded && /* @__PURE__ */ React.createElement("div", null, lesson.aufgabe && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "0.84rem", color: themeColor, marginBottom: 8 } }, "AUFGABE"), /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.75, whiteSpace: "pre-wrap" } }, lesson.aufgabe), (showTrans || isRtlLang(userLang)) && lesson.aufgabeAr && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(AutoTrans, { text: lesson.aufgabeAr, lang: userLang }))), (lesson.roleA || lesson.roleB) && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, marginBottom: 10, color: themeColor } }, "DIALOG (A & B)"), [lesson.roleA, lesson.roleB].filter(Boolean).map((role, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { padding: 12, borderRadius: 12, background: "var(--surface)", marginBottom: 10, border: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, marginBottom: 4 } }, role.label || (idx === 0 ? "Person A" : "Person B")), /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.7 } }, role.focus || role.text), showTrans && role.focusAr && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(AutoTrans, { text: role.focusAr, lang: userLang }))))), (lesson.personA || lesson.personB) && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, [lesson.personA, lesson.personB].filter(Boolean).map((p, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, marginBottom: 4, color: themeColor } }, idx === 0 ? "Person A" : "Person B"), /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.75 } }, p.de || p), showTrans && p.ar && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(AutoTrans, { text: p.ar, lang: userLang }))))), lesson.textDe && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "0.84rem", marginBottom: 8, color: themeColor } }, "BASISTEXT"), /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.8, whiteSpace: "pre-wrap" } }, lesson.textDe), showTrans && lesson.textAr && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { whiteSpace: "pre-wrap" } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: lesson.textAr, lang: userLang }))), Array.isArray(lesson.checkliste) && lesson.checkliste.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "0.84rem", marginBottom: 10, color: themeColor } }, "CHECKLISTE"), lesson.checkliste.map((c, idx) => {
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
  })), Array.isArray(lesson.sections) && lesson.sections.map((sec, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, marginBottom: 6 } }, sec.headingDe || sec.title), showTrans && sec.headingAr && /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.84rem", fontWeight: 800, color: themeColor, marginBottom: 6 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: sec.headingAr, lang: userLang })), /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.75, whiteSpace: "pre-wrap" } }, sec.de || sec.text), showTrans && (sec.ar || sec.textAr) && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(AutoTrans, { text: sec.ar || sec.textAr, lang: userLang })))), Array.isArray(lesson.leitfaden) && lesson.leitfaden.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, marginBottom: 8, color: themeColor } }, "LEITFADEN"), lesson.leitfaden.map((item, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { padding: "8px 0", borderBottom: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 800 } }, item.step || item.title), showTrans && item.stepAr && /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.82rem", fontWeight: 700, color: themeColor, marginBottom: 4 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: item.stepAr, lang: userLang })), /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.7 } }, item.de || item.text), showTrans && item.ar && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(AutoTrans, { text: item.ar, lang: userLang }))))), Array.isArray(lesson.punkte) && lesson.punkte.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, marginBottom: 8, color: themeColor } }, "PUNKTE"), lesson.punkte.map((p, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { padding: "6px 0" } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 700 } }, idx + 1, ". ", typeof p === "string" ? p : p.de), showTrans && typeof p === "object" && p.ar && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(AutoTrans, { text: p.ar, lang: userLang }))))), Array.isArray(lesson.redemittel) && lesson.redemittel.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, marginBottom: 8, color: themeColor } }, "REDEMITTEL"), lesson.redemittel.map((r, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { padding: "6px 0", borderBottom: "1px solid var(--line)" } }, typeof r === "object" && r.role && /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "0.82rem", color: themeColor, marginBottom: 2 } }, r.role, showTrans && r.roleAr ? /* @__PURE__ */ React.createElement(React.Fragment, null, " \xB7 ", /* @__PURE__ */ React.createElement(AutoTrans, { text: r.roleAr, lang: userLang })) : null), /* @__PURE__ */ React.createElement("div", { className: "de" }, typeof r === "string" ? r : r.de), showTrans && typeof r === "object" && r.ar && /* @__PURE__ */ React.createElement("div", { className: "t2-ar" }, /* @__PURE__ */ React.createElement(AutoTrans, { text: r.ar, lang: userLang }))))), hasMuster && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 16 } }, /* @__PURE__ */ React.createElement("button", { onClick: () => setShowMuster(!showMuster), className: "auth-btn secondary", style: { width: "100%" } }, /* @__PURE__ */ React.createElement(Icon.Eye, { s: 17 }), /* @__PURE__ */ React.createElement("span", null, showMuster ? t("hide_solution", userLang) : t("show_solution", userLang))), showMuster && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--line)" } }, lesson.musterloesung && (lesson.musterloesung.de || typeof lesson.musterloesung === "string") && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.85, whiteSpace: "pre-wrap" } }, lesson.musterloesung.de || lesson.musterloesung), showTrans && lesson.musterloesung.ar && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { whiteSpace: "pre-wrap" } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: lesson.musterloesung.ar, lang: userLang }))), lesson.text && /* @__PURE__ */ React.createElement("div", { style: { marginTop: lesson.musterloesung ? 12 : 0 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { lineHeight: 1.85, whiteSpace: "pre-wrap" } }, lesson.text), showTrans && lesson.transText && /* @__PURE__ */ React.createElement("div", { className: "t2-ar", style: { whiteSpace: "pre-wrap" } }, /* @__PURE__ */ React.createElement(SmartTrans, { obj: lesson.transText, lang: userLang })))))), /* @__PURE__ */ React.createElement("div", { className: "split-sticky" }, /* @__PURE__ */ React.createElement("div", { className: "card no-print", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 } }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 900 } }, t("prep_notes", userLang)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement("span", { dir: "ltr", className: "mono", style: { fontSize: "0.82rem", fontWeight: 900, color: (prepNotes.trim() ? prepNotes.trim().split(/\s+/).length : 0) >= (isB2 ? 65 : 45) ? "var(--okc)" : "var(--muted)" } }, prepNotes.trim() ? prepNotes.trim().split(/\s+/).length : 0, " / ", isB2 ? "75-150" : "55-110", " ", t("words_word", userLang)), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setPrepExpanded(!prepExpanded), className: "btnI", style: { minWidth: 32, height: 32 } }, /* @__PURE__ */ React.createElement(Icon.Expand, { s: 15 })))), /* @__PURE__ */ React.createElement(UmlautToolbar, { textareaRef: prepRef, value: prepNotes, onChange: setPrepNotes }), /* @__PURE__ */ React.createElement(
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
      className: "auth-btn",
      style: { marginTop: 12, background: themeColor, color: btnInk }
    },
    /* @__PURE__ */ React.createElement(Icon.Spark, { c: btnInk, s: 17 }),
    /* @__PURE__ */ React.createElement("span", null, prepAnalyzing ? t("analyzing_txt", userLang) : t("analyze_btn", userLang))
  )), prepAnalyzing && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 22, textAlign: "center", color: "var(--muted)", fontWeight: 800 } }, t("analyzing_txt", userLang)), prepResult && !prepAnalyzing && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14, marginBottom: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 14 } }, /* @__PURE__ */ React.createElement(ScoreRing, { score: prepResult.total45, max: 45, color: prepResult.total45 >= 27 ? "var(--okc)" : "var(--gold)" }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "1.08rem" } }, t("score_report", userLang)), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "var(--muted)", fontSize: "0.84rem", marginTop: 4 } }, prepResult.pct, "% \xB7 ", prepResult.wordCount, " ", t("words_word", userLang)))), /* @__PURE__ */ React.createElement("div", { className: "no-print", style: { display: "flex", gap: 6 } }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: copyPrepNotes, className: "btnI" }, /* @__PURE__ */ React.createElement(Icon.Copy, { s: 15 }), /* @__PURE__ */ React.createElement("span", null, prepCopied ? t("copied_btn", userLang) : t("copy_btn", userLang))), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => window.print(), className: "btnI" }, /* @__PURE__ */ React.createElement(Icon.Print, { s: 15 }), /* @__PURE__ */ React.createElement("span", null, t("print_pdf", userLang))))), Array.isArray(prepResult.criteria) && /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8, marginBottom: 14 } }, prepResult.criteria.map((c) => /* @__PURE__ */ React.createElement("div", { key: c.key, style: { padding: 10, borderRadius: 12, background: "var(--surface)", border: "1px solid var(--line)" } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.78rem", fontWeight: 800, color: "var(--muted)" } }, c.label), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontSize: "1.05rem", fontWeight: 900, marginTop: 2, color: c.score >= 3 ? "var(--okc)" : "var(--gold)" } }, c.score, " / ", c.max)))), Array.isArray(prepResult.sentenceFeedback) && prepResult.sentenceFeedback.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.88rem", marginBottom: 8, color: "var(--gold)" } }, t("sentence_fixes_title", userLang), " (", prepResult.sentenceFeedback.length, ")"), prepResult.sentenceFeedback.map((sf, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { padding: 12, borderRadius: 12, background: "var(--surface)", border: "1px solid var(--line)", marginBottom: 8 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.76rem", fontWeight: 900, color: "var(--gold)", marginBottom: 4 } }, sf.type), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.84rem", color: "var(--badc)", marginBottom: 4 } }, /* @__PURE__ */ React.createElement("span", { style: { fontWeight: 800, marginInlineEnd: 6 } }, t("written_lbl", userLang), ":"), /* @__PURE__ */ React.createElement("span", { style: { textDecoration: "line-through", opacity: 0.9 } }, sf.original)), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.86rem", color: "var(--okc)", fontWeight: 800, marginBottom: 6 } }, /* @__PURE__ */ React.createElement("span", { style: { marginInlineEnd: 6 } }, t("better_lbl", userLang), ":"), /* @__PURE__ */ React.createElement("span", null, sf.better)), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.82rem", color: "var(--muted)", lineHeight: 1.55 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: sf.issue, lang: userLang }))))), Array.isArray(prepResult.mistakes) && prepResult.mistakes.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.88rem", marginBottom: 8, color: "var(--badc)" } }, t("mistakes_title", userLang), " (", prepResult.mistakes.length, ")"), prepResult.mistakes.map((m, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { padding: 10, borderRadius: 12, background: "var(--badbg)", border: "1px solid var(--line)", marginBottom: 8 } }, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "0.82rem", color: "var(--badc)" } }, m.type), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.88rem", marginTop: 2 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: m.issue, lang: userLang })), /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontSize: "0.84rem", color: "var(--muted)", marginTop: 4 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: m.suggestion, lang: userLang }))))), Array.isArray(prepResult.recommendedPhrases) && prepResult.recommendedPhrases.length > 0 && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "0.88rem", marginBottom: 8, color: themeColor } }, t("recommended_phrases_lbl", userLang)), /* @__PURE__ */ React.createElement("div", { style: { padding: 12, borderRadius: 12, background: "var(--surface)", border: "1px solid var(--line)" } }, prepResult.recommendedPhrases.map((p, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "de", style: { fontSize: "0.86rem", lineHeight: 1.65, padding: "4px 0", borderBottom: i < prepResult.recommendedPhrases.length - 1 ? "1px solid var(--line)" : "none" } }, "\u2022 ", p)))))))), /* @__PURE__ */ React.createElement("div", { className: "bottom-bar" }, /* @__PURE__ */ React.createElement("div", { className: "bottom-bar-inner" }, prevLesson && onOpenLesson && /* @__PURE__ */ React.createElement("button", { onClick: () => onOpenLesson(prevLesson), className: "btn-prev-bar" }, /* @__PURE__ */ React.createElement(Icon.Left, { s: 16 }), /* @__PURE__ */ React.createElement("span", null, t("prev_lesson", userLang))), /* @__PURE__ */ React.createElement("button", { onClick: onBack, className: "btn-correct-bar", style: { background: themeColor, color: btnInk } }, t("back_btn", userLang), " ", curIdx >= 0 ? `(${curIdx + 1}/${listArr.length})` : ""), nextLesson && onOpenLesson && /* @__PURE__ */ React.createElement("button", { onClick: () => onOpenLesson(nextLesson), className: "btn-prev-bar" }, /* @__PURE__ */ React.createElement("span", null, t("next_lesson", userLang)), /* @__PURE__ */ React.createElement(Icon.Right, { s: 16 })))));
}
function SprechenView({ level, onChangeLevel, userLang, hasAccess, catalogMap, onOpenSprechen, onUpgrade, bundleLoading }) {
  const isB2 = level === "B2";
  const themeColor = isB2 ? "var(--b2)" : "var(--primary)";
  const btnInk = themeInk(isB2);
  const [tab, setTab] = useState("Teil 1");
  const [search, setSearch] = useState("");
  const key = tab === "Teil 1" ? "teil1" : tab === "Teil 2" ? "teil2" : "teil3";
  const regId = `${isB2 ? "b2" : "b1"}_sprechen_${tab === "Teil 1" ? "t1" : tab === "Teil 2" ? "t2" : "t3"}`;
  const allList = window.SAHLA_DATA?.[isB2 ? "b2" : "b1"]?.sprechen?.[key] || [];
  const rawList = hasAccess ? allList : allList.slice(0, FREE_PREVIEW_LIMIT);
  const list = rawList.filter((item) => !search || item.title?.toLowerCase().includes(search.toLowerCase()));
  const cat = !hasAccess ? (catalogMap[regId] || []).filter(
    (c) => !search || c.title?.toLowerCase().includes(search.toLowerCase())
  ) : [];
  return /* @__PURE__ */ React.createElement("div", { className: "container-main" }, /* @__PURE__ */ React.createElement("div", { className: "section-top-row" }, /* @__PURE__ */ React.createElement("h1", { className: "de", style: { fontSize: "1.7rem", fontWeight: 900, margin: 0 } }, "Sprechen ", level), /* @__PURE__ */ React.createElement(LevelSwitcher, { level, onChange: onChangeLevel })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, marginBottom: 14, background: "var(--card)", padding: 6, borderRadius: 14, border: "1px solid var(--line)" } }, ["Teil 1", "Teil 2", "Teil 3"].map((tb) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: tb,
      onClick: () => setTab(tb),
      style: { flex: 1, padding: 10, borderRadius: 10, border: "none", fontWeight: 900, cursor: "pointer", background: tab === tb ? themeColor : "transparent", color: tab === tb ? btnInk : "var(--muted)" }
    },
    tb
  ))), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "text",
      className: "auth-input",
      placeholder: t("search_ph", userLang),
      value: search,
      onChange: (e) => setSearch(e.target.value)
    }
  ), bundleLoading && /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 14, textAlign: "center", color: "var(--muted)" } }, t("loading_lessons", userLang)), list.map((item) => /* @__PURE__ */ React.createElement("div", { key: item.id, className: "card", onClick: () => onOpenSprechen(item, rawList), style: { padding: 18, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 900, fontSize: "1.05rem" } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: item.title, lang: userLang })), item.titleAr && /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.82rem", color: "var(--muted)", marginTop: 4 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: item.titleAr, lang: userLang }))), /* @__PURE__ */ React.createElement(Icon.Right, { c: themeColor }))), !hasAccess && cat.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, cat[0].is_teaser && /* @__PURE__ */ React.createElement(TeaserLockCard, { catalogItem: cat[0], userLang, onUpgrade }), cat.slice(cat[0].is_teaser ? 1 : 0).map((c) => /* @__PURE__ */ React.createElement("div", { key: c.lesson_key, className: "card", onClick: onUpgrade, style: { padding: 16, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "de", style: { fontWeight: 800 } }, /* @__PURE__ */ React.createElement(LessonTitle, { title: c.title, lang: userLang })), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.78rem", color: "var(--muted)" } }, "#", c.lesson_order, " \xB7 ", t("pro_badge", userLang))), /* @__PURE__ */ React.createElement(Icon.Lock, { c: "var(--gold)" })))));
}
const TELC_PART_SPECS = [
  { key: "teil1", titleDe: "Teil 1", subTitle: "\u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 (Globalverstehen)", timerSec: 1200, minLabel: "20 Min", maxPts: 25, accent: "var(--primary)", accentInk: "var(--primary-ink)", soft: "var(--primary-soft)", badgeInk: "var(--ink)" },
  { key: "teil2", titleDe: "Teil 2", subTitle: "\u0641\u0647\u0645 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 (Detailverstehen)", timerSec: 1500, minLabel: "25 Min", maxPts: 25, accent: "var(--gold-btn-bg)", accentInk: "var(--gold-btn-ink)", soft: "var(--gold-soft)", badgeInk: "var(--gold)" },
  { key: "teil3", titleDe: "Teil 3", subTitle: "\u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A (Selektives Verstehen)", timerSec: 1500, minLabel: "25 Min", maxPts: 25, accent: "var(--red)", accentInk: "#FFFFFF", soft: "var(--red-soft)", badgeInk: "var(--red)" },
  { key: "sprach1", titleDe: "Sprachbaustein 1", subTitle: "\u0627\u0644\u0642\u0648\u0627\u0639\u062F (L\xFCckentext)", timerSec: 600, minLabel: "10 Min", maxPts: 15, accent: "var(--primary)", accentInk: "var(--primary-ink)", soft: "var(--primary-soft)", badgeInk: "var(--ink)" },
  { key: "sprach2", titleDe: "Sprachbaustein 2", subTitle: "\u0627\u0644\u0645\u0641\u0631\u062F\u0627\u062A (Wortbank)", timerSec: 600, minLabel: "10 Min", maxPts: 15, accent: "var(--gold-btn-bg)", accentInk: "var(--gold-btn-ink)", soft: "var(--gold-soft)", badgeInk: "var(--gold)" }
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
          title: `Zuf\xE4llige Pr\xFCfung ${level}`,
          sub: `${level} \xB7 105 Pkt`,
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
  return /* @__PURE__ */ React.createElement("div", { className: "container-main" }, /* @__PURE__ */ React.createElement("div", { className: "section-top-row" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h1", { className: "de", style: { fontSize: "1.65rem", fontWeight: 900, margin: 0 } }, "Zuf\xE4llige Pr\xFCfungen \xB7 ", level), /* @__PURE__ */ React.createElement("div", { style: { color: "var(--muted)", fontSize: "0.84rem", marginTop: 4 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: "\u0645\u062D\u0627\u0643\u0627\u0629 \u0631\u0633\u0645\u064A\u0629 \u0644\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0628\u062A\u0648\u0642\u064A\u062A Telc \u0627\u0644\u0645\u0639\u062A\u0645\u062F \u0648\u0645\u0639\u0627\u0645\u0644 \u0627\u0644\u062A\u0646\u0642\u064A\u0637 \u0627\u0644\u062D\u0642\u064A\u0642\u064A \u0644\u0643\u0644 \u0642\u0633\u0645", lang: userLang }))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("span", { style: { background: "var(--gold-soft)", color: "var(--gold)", border: "1px solid var(--gold-border)", padding: "5px 10px", borderRadius: 10, fontSize: "0.75rem", fontWeight: 900 } }, hasAccess ? "PRO BANK" : t("guest_badge", userLang) + " (4)"), /* @__PURE__ */ React.createElement(LevelSwitcher, { level, onChange: onChangeLevel }))), /* @__PURE__ */ React.createElement("div", { className: "split-grid" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12, marginBottom: 14 } }, TELC_PART_SPECS.map((sp) => /* @__PURE__ */ React.createElement(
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
    /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 } }, /* @__PURE__ */ React.createElement("span", { className: "de", style: { padding: "4px 10px", borderRadius: 8, background: sp.soft, color: sp.badgeInk, fontWeight: 900, fontSize: "0.78rem" } }, sp.titleDe), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { fontSize: "0.76rem", fontWeight: 800, color: "var(--muted)" } }, sp.minLabel, " \xB7 ", sp.maxPts, " Pkt")), /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 800, fontSize: "0.9rem", lineHeight: 1.45 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: sp.subTitle, lang: userLang }))),
    /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "auth-btn",
        style: { padding: "10px 12px", fontSize: "0.84rem", background: sp.accent, color: sp.accentInk }
      },
      busyMode === sp.key ? "..." : /* @__PURE__ */ React.createElement(AutoTrans, { text: "\u0627\u0628\u062F\u0623 \u0627\u0644\u062A\u0645\u0631\u064A\u0646", lang: userLang })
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
    /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontSize: "0.78rem", fontWeight: 900, color: "#FEF08A", marginBottom: 4 } }, "90 MINUTEN \xB7 105 PUNKTE \xB7 TELC ", level), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "1.2rem", fontWeight: 900 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: "\u0627\u0645\u062A\u062D\u0627\u0646 \u0643\u0627\u0645\u0644 \u0639\u0634\u0648\u0627\u0626\u064A (\u062C\u0645\u064A\u0639 \u0627\u0644\u0623\u0642\u0633\u0627\u0645 \u0627\u0644\u0640 5)", lang: userLang })), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "0.86rem", color: "#D4D4D8", marginTop: 4 } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: "\u062A\u062C\u0645\u064A\u0639 \u062A\u0644\u0642\u0627\u0626\u064A \u0644\u0623\u0642\u0633\u0627\u0645 \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0648\u0627\u0644\u0642\u0648\u0627\u0639\u062F \u0645\u0639 \u0627\u0644\u062A\u0646\u0642\u0644 \u0628\u064A\u0646\u0647\u0627 \u0648\u062D\u0633\u0627\u0628 \u0627\u0644\u0646\u0642\u0637\u0629 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 \u0645\u0646 105", lang: userLang }))), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "auth-btn gold-cta",
        style: { width: "auto", padding: "11px 20px", borderRadius: 12 }
      },
      busyMode === "full" ? "..." : /* @__PURE__ */ React.createElement(AutoTrans, { text: "\u0627\u0628\u062F\u0623 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0627\u0644\u0643\u0627\u0645\u0644", lang: userLang })
    ))
  )), /* @__PURE__ */ React.createElement("div", { className: "split-sticky" }, /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: 18 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 900, fontSize: "1rem", marginBottom: 12, color: themeColor } }, /* @__PURE__ */ React.createElement(AutoTrans, { text: "\u0646\u0638\u0627\u0645 \u0627\u0644\u062A\u0646\u0642\u064A\u0637 \u0648\u0627\u0644\u062A\u0648\u0642\u064A\u062A \u0627\u0644\u0631\u0633\u0645\u064A", lang: userLang })), TELC_PART_SPECS.map((sp) => /* @__PURE__ */ React.createElement("div", { key: sp.key, style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid var(--line)", fontSize: "0.86rem" } }, /* @__PURE__ */ React.createElement("span", { className: "de", style: { fontWeight: 800 } }, sp.titleDe), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { color: "var(--muted)", fontWeight: 700 } }, sp.minLabel, " \xB7 ", sp.maxPts, " Pkt"))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 0 4px", fontWeight: 900, fontSize: "0.92rem" } }, /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement(AutoTrans, { text: "\u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u0648\u0627\u0644\u0646\u062C\u0627\u062D (60%)", lang: userLang })), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { color: "var(--okc)" } }, "90 Min \xB7 63 / 105 Pkt")), !hasAccess && /* @__PURE__ */ React.createElement(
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
  const [view, setView] = useState("lesen");
  const [level, setLevel] = useState("B1");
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
  const [upgradeModal, setUpgradeModal] = useState(false);
  const [settingsModal, setSettingsModal] = useState(false);
  const [adminModal, setAdminModal] = useState(false);
  const [kickedMessage, setKickedMessage] = useState("");
  const [billingStatus, setBillingStatus] = useState("");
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
  const forceLogout = useCallback((msg) => {
    try {
      localStorage.removeItem("tz_session_id");
    } catch {
    }
    setSessionId("");
    setUser(null);
    setProfile(null);
    purgeProStateToFreeOnly();
    sb.auth.signOut().catch(() => {
    });
    if (msg) setKickedMessage(msg);
  }, [purgeProStateToFreeOnly]);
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
  useEffect(() => {
    let mounted = true;
    const freeWait = window.__FREE_DATA_READY || Promise.resolve();
    Promise.resolve(freeWait).finally(() => {
      snapshotFreeDataOnce();
      if (!window.__ALLOW_PRO_MERGE) resetToFreeDataOnly();
      if (mounted) setIsReady(true);
    });
    try {
      const cachedCat = localStorage.getItem("tz_catalog_cache_v1");
      if (cachedCat) setCatalogMap(JSON.parse(cachedCat));
    } catch {
    }
    sb.from("lesson_catalog").select("registry_id, lesson_key, lesson_order, title, subtitle, is_teaser, teaser_snippet").order("lesson_order", { ascending: true }).then(({ data }) => {
      if (mounted && Array.isArray(data)) {
        const grouped = {};
        for (const row of data) {
          if (!grouped[row.registry_id]) grouped[row.registry_id] = [];
          grouped[row.registry_id].push(row);
        }
        setCatalogMap(grouped);
        try {
          localStorage.setItem("tz_catalog_cache_v1", JSON.stringify(grouped));
        } catch {
        }
      }
    }).catch(() => {
    });
    sb.auth.getSession().then(({ data }) => {
      if (mounted && data?.session?.user) {
        startServerSession(data.session.user).catch(() => {
          resetToFreeDataOnly();
        });
      }
    }).catch(() => {
    });
    return () => {
      mounted = false;
    };
  }, [startServerSession]);
  useEffect(() => {
    if (!profile?.id || !sessionId || user?.isGuest) return;
    const verifySession = async () => {
      try {
        const { data } = await sb.from("profiles").select("active_session_id, is_banned, is_paid, plan_type, paid_until, trial_ends_at, role").eq("id", profile.id).single();
        if (!data) return;
        if (data.is_banned || data.active_session_id && data.active_session_id !== sessionId) {
          forceLogout(t("session_kicked", userLang));
          return;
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
          forceLogout(t("session_kicked", userLang));
        } else {
          setProfile((prev) => prev ? { ...prev, ...next } : prev);
        }
      }
    ).subscribe();
    const pollId = setInterval(verifySession, 12e3);
    const onFocus = () => verifySession();
    const onVisibility = () => {
      if (document.visibilityState === "visible") verifySession();
    };
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearInterval(pollId);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
      sb.removeChannel(channel);
    };
  }, [profile?.id, sessionId, user?.isGuest, forceLogout, userLang]);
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
    if (profile.role === "admin") return "ADMIN";
    const now = Date.now();
    if (profile.is_paid && (!profile.paid_until || new Date(profile.paid_until).getTime() > now)) return t("pro_badge", userLang);
    if (profile.trial_ends_at && new Date(profile.trial_ends_at).getTime() > now) {
      const days = Math.max(1, Math.ceil((new Date(profile.trial_ends_at).getTime() - now) / 864e5));
      return `${t("trial_badge", userLang)} (${days})`;
    }
    return t("free_badge", userLang);
  }, [profile, user, userLang]);
  const handleAuth = async (username, password, mode) => {
    const email = `${username}@torzuapp.com`;
    if (mode === "signup") {
      const { data, error } = await sb.auth.signUp({
        email,
        password,
        options: { data: { username } }
      });
      if (error) throw error;
      if (!data.session) throw new Error("Please disable Confirm Email in Supabase Auth settings.");
      await startServerSession(data.user);
    } else {
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      await startServerSession(data.user);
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
  const handlePwaManualPay = async (planType) => {
    setBillingStatus("\u062C\u0627\u0631\u064A \u062A\u0633\u062C\u064A\u0644 \u0637\u0644\u0628 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643...");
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
  if (!isReady) return /* @__PURE__ */ React.createElement(SplashScreen, null);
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
    return /* @__PURE__ */ React.createElement("div", { style: { direction: isRtlLang(userLang) ? "rtl" : "ltr" } }, noticeModal, /* @__PURE__ */ React.createElement(
      ExamView,
      {
        exam: activeExam.exam,
        timerSeconds: activeExam.timerSeconds,
        examList: activeExam.examList,
        onRetryRandom: activeExam.onRetryRandom,
        onOpenExam: (ex, list) => setActiveExam({ exam: ex, timerSeconds: activeExam.timerSeconds, examList: list || activeExam.examList, onRetryRandom: activeExam.onRetryRandom }),
        onBack: () => setActiveExam(null),
        userLang,
        dark,
        onToggleDark: () => setDark(!dark)
      }
    ));
  }
  if (activeSchreiben) {
    return /* @__PURE__ */ React.createElement("div", { style: { direction: isRtlLang(userLang) ? "rtl" : "ltr" } }, noticeModal, /* @__PURE__ */ React.createElement(
      SchreibenDetail,
      {
        lesson: activeSchreiben.lesson,
        lessonList: activeSchreiben.lessonList,
        onOpenLesson: (les) => setActiveSchreiben({ lesson: les, lessonList: activeSchreiben.lessonList }),
        onBack: () => setActiveSchreiben(null),
        userLang,
        dark,
        onToggleDark: () => setDark(!dark)
      }
    ));
  }
  if (activeSprechen) {
    return /* @__PURE__ */ React.createElement("div", { style: { direction: isRtlLang(userLang) ? "rtl" : "ltr" } }, noticeModal, /* @__PURE__ */ React.createElement(
      SprechenDetail,
      {
        lesson: activeSprechen.lesson,
        lessonList: activeSprechen.lessonList,
        onOpenLesson: (les) => setActiveSprechen({ lesson: les, lessonList: activeSprechen.lessonList }),
        onBack: () => setActiveSprechen(null),
        userLang,
        dark,
        onToggleDark: () => setDark(!dark)
      }
    ));
  }
  const activeColor = level === "B2" ? "var(--b2)" : "var(--primary)";
  return /* @__PURE__ */ React.createElement("div", { style: { direction: isRtlLang(userLang) ? "rtl" : "ltr" } }, noticeModal, /* @__PURE__ */ React.createElement("header", { className: "header" }, /* @__PURE__ */ React.createElement("div", { className: "brand" }, /* @__PURE__ */ React.createElement(LogoImage, { size: 38 }), /* @__PURE__ */ React.createElement("div", { className: "brand-text" }, /* @__PURE__ */ React.createElement("div", { className: "header-title de" }, "Deutshflix"), /* @__PURE__ */ React.createElement("div", { className: "header-subtitle" }, accessBadgeText, " \xB7 ", level))), /* @__PURE__ */ React.createElement("div", { className: "header-actions" }, profile?.role === "admin" && !user?.isGuest && /* @__PURE__ */ React.createElement(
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
  ), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setDark(!dark), className: "btnI", "aria-label": "Theme" }, dark ? /* @__PURE__ */ React.createElement(Icon.Sun, { s: 17 }) : /* @__PURE__ */ React.createElement(Icon.Moon, { s: 17 })), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setSettingsModal(true), className: "btnI", "aria-label": t("settings", userLang) }, /* @__PURE__ */ React.createElement(Icon.Gear, { s: 17 })), user?.isGuest && /* @__PURE__ */ React.createElement(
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
      onOpenExam: (ex, list) => setActiveExam({ exam: ex, timerSeconds: null, examList: list }),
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
      onOpenSchreiben: (les, list) => setActiveSchreiben({ lesson: les, lessonList: list }),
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
      onOpenSprechen: (les, list) => setActiveSprechen({ lesson: les, lessonList: list }),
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
      onOpenExam: (ex, secs, list, retryFn) => setActiveExam({ exam: ex, timerSeconds: secs, examList: list, onRetryRandom: retryFn }),
      onUpgrade: openUpgradeHandler
    }
  ), /* @__PURE__ */ React.createElement("nav", { className: "nav" }, [
    { id: "lesen", label: t("lesen", userLang), I: Icon.Book },
    { id: "horen", label: t("horen", userLang), I: Icon.Headphones },
    { id: "schreiben", label: t("schreiben", userLang), I: Icon.Edit },
    { id: "sprechen", label: t("sprechen", userLang), I: Icon.Mic },
    { id: "pruefung", label: t("pruefung", userLang), I: Icon.Grad }
  ].map(({ id, label, I }) => {
    const on = view === id;
    return /* @__PURE__ */ React.createElement("button", { key: id, type: "button", onClick: () => setView(id), className: on ? "on" : "", style: { color: on ? activeColor : "var(--muted)" } }, /* @__PURE__ */ React.createElement(I, { c: on ? activeColor : "var(--muted)", s: 21 }), /* @__PURE__ */ React.createElement("span", null, label));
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
  ), adminModal && profile?.role === "admin" && !user?.isGuest && /* @__PURE__ */ React.createElement(
    AdminPanelModal,
    {
      userLang,
      onClose: () => setAdminModal(false)
    }
  ));
}
ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
