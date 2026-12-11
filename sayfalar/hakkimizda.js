/*
 * ÖTS İÇ GİYİM - HAKKIMIZDA SAYFASI
 *
 * Yükleme adresi : https://cdn.jsdelivr.net/gh/tayyipemre/Ots-Ticimax-Tasarim@master/sayfalar/hakkimizda.min.js
 * Çalıştığı yer  : Hakkımızda sayfası
 *
 * Sayfanın içeriği ve görünümü buradan yönetilir; panelde yalnızca script
 * etiketi bulunur.
 *
 * Bölümler:
 *  1. Kurumsal görsel düzen
 *  2. Sayfa içeriği
 */

/* ========================================================================
 * BÖLÜM 1: KURUMSAL GÖRSEL DÜZEN
 *
 * Hakkımızda sayfasının tipografi, renk ve responsive düzenini ekler.
 * Tek bir stil etiketi kullandığı için aynı dosya tekrar yüklense bile stili
 * yeniden eklemez.
 * ====================================================================== */
(function () {
    "use strict";

    if (document.getElementById("otsAboutStyles")) return;

    if (!document.querySelector('link[href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&family=Manrope:wght@400;500;600;700;800;900&display=swap"]')) {
        var fontLink = document.createElement("link");
        fontLink.rel = "stylesheet";
        fontLink.href = "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&family=Manrope:wght@400;500;600;700;800;900&display=swap";
        fontLink.setAttribute("data-ots-about-fonts", "true");
        document.head.appendChild(fontLink);
    }

    var style = document.createElement("style");
    style.id = "otsAboutStyles";
    style.textContent = "    .ots-about,\n    .ots-about * {\n        box-sizing: border-box;\n    }\n\n    .ots-about {\n        --ots-about-blue: #0c154c;\n        --ots-about-blue-2: #1a2357;\n        --ots-about-ink: #11110f;\n        --ots-about-muted: #62645f;\n        --ots-about-paper: #f4f1eb;\n        --ots-about-soft: #fbfaf7;\n        --ots-about-line: #dfdbd1;\n        --ots-about-accent: #d58a6a;\n        color: var(--ots-about-ink);\n        background: var(--ots-about-paper);\n        font-family: \"DM Sans\", \"Manrope\", \"Segoe UI\", sans-serif;\n        overflow: hidden;\n    }\n\n    .ots-about a {\n        color: inherit;\n    }\n\n    .ots-about-shell {\n        width: min(1180px, calc(100% - 32px));\n        margin: 0 auto;\n    }\n\n    .ots-about-hero {\n        position: relative;\n        min-height: clamp(390px, 46vw, 610px);\n        display: grid;\n        align-items: center;\n        isolation: isolate;\n        overflow: hidden;\n        background:\n            linear-gradient(90deg, rgba(244,241,235,.98) 0%, rgba(244,241,235,.82) 42%, rgba(244,241,235,.20) 72%),\n            radial-gradient(circle at 72% 42%, rgba(255,255,255,.58), transparent 30%),\n            linear-gradient(135deg, #e7dfd2 0%, #f8f3ea 47%, #c9c0b5 100%);\n    }\n\n    /* HERO GÖRSEL SLOTU:\n       Kumaş yakın plan görseli yüklendikten sonra aşağıdaki background-image değiştirilebilir.\n       Örn: background-image: linear-gradient(...), url(\"KUMAS-GORSEL-URL\");\n    */\n    .ots-about-hero::before {\n        content: \"\";\n        position: absolute;\n        inset: 0;\n        z-index: -2;\n        opacity: .62;\n        background:\n            repeating-linear-gradient(115deg, rgba(12,21,76,.045) 0 2px, transparent 2px 15px),\n            radial-gradient(ellipse at 78% 18%, rgba(12,21,76,.10), transparent 34%);\n        mix-blend-mode: multiply;\n    }\n\n    .ots-about-hero::after {\n        content: \"\";\n        position: absolute;\n        right: -12%;\n        bottom: -34%;\n        z-index: -1;\n        width: min(820px, 82vw);\n        aspect-ratio: 1;\n        border: 1px solid rgba(12,21,76,.16);\n        border-radius: 50%;\n        box-shadow: 0 0 0 78px rgba(12,21,76,.035), 0 0 0 156px rgba(12,21,76,.02);\n    }\n\n    .ots-about-hero-content {\n        width: min(1180px, calc(100% - 32px));\n        margin: 0 auto;\n        padding: clamp(54px, 8vw, 110px) 0;\n    }\n\n    .ots-about-kicker {\n        display: inline-flex;\n        align-items: center;\n        gap: 12px;\n        margin-bottom: 18px;\n        color: var(--ots-about-blue);\n        font-size: 12px;\n        font-weight: 800;\n        letter-spacing: .16em;\n        text-transform: uppercase;\n    }\n\n    .ots-about-kicker::before {\n        content: \"\";\n        width: 34px;\n        height: 2px;\n        background: var(--ots-about-accent);\n    }\n\n    .ots-about-hero h1 {\n        max-width: 610px;\n        margin: 0;\n        color: var(--ots-about-blue);\n        font-family: \"Manrope\", \"DM Sans\", sans-serif;\n        font-size: clamp(42px, 7vw, 86px);\n        font-weight: 800;\n        line-height: .96;\n        letter-spacing: -.06em;\n    }\n\n    .ots-about-hero p {\n        max-width: 470px;\n        margin: 28px 0 0;\n        color: #314057;\n        font-size: clamp(16px, 1.8vw, 20px);\n        line-height: 1.8;\n    }\n\n    .ots-about-section {\n        padding: clamp(54px, 7vw, 92px) 0;\n    }\n\n    .ots-about-comfort {\n        display: grid;\n        grid-template-columns: minmax(0, .95fr) minmax(360px, 1.05fr);\n        gap: clamp(32px, 5vw, 72px);\n        align-items: center;\n    }\n\n    .ots-about-section-title {\n        margin: 0 0 18px;\n        color: var(--ots-about-blue);\n        font-family: \"Manrope\", \"DM Sans\", sans-serif;\n        font-size: clamp(30px, 4vw, 48px);\n        font-weight: 800;\n        line-height: 1.05;\n        letter-spacing: -.045em;\n    }\n\n    .ots-about-lead {\n        margin: 0 0 22px;\n        color: var(--ots-about-accent);\n        font-size: 17px;\n        font-weight: 800;\n        line-height: 1.5;\n    }\n\n    .ots-about-text {\n        margin: 0 0 18px;\n        color: var(--ots-about-muted);\n        font-size: 15px;\n        line-height: 1.9;\n    }\n\n    .ots-about-visual-card {\n        position: relative;\n        min-height: 420px;\n    }\n\n    .ots-about-image {\n        min-height: 330px;\n        overflow: hidden;\n        border-radius: 24px;\n        background:\n            linear-gradient(135deg, rgba(12,21,76,.20), rgba(12,21,76,.02)),\n            linear-gradient(135deg, #d9d1c6, #b6aea4);\n        box-shadow: 0 24px 60px rgba(12,21,76,.16);\n    }\n\n    /* FABRİKA / ÜRETİM GÖRSEL SLOTU:\n       .ots-about-image--factory için background-image URL eklenebilir. */\n    .ots-about-image--factory {\n        background:\n            linear-gradient(135deg, rgba(12,21,76,.36), rgba(12,21,76,.04)),\n            linear-gradient(135deg, #d8d0c4, #9e958b);\n    }\n\n    .ots-about-feature-panel {\n        position: relative;\n        z-index: 2;\n        width: min(520px, calc(100% - 34px));\n        margin: -78px auto 0;\n        display: grid;\n        grid-template-columns: repeat(2, minmax(0, 1fr));\n        gap: 12px;\n        padding: 26px;\n        border: 1px solid rgba(12,21,76,.10);\n        border-radius: 20px;\n        background: rgba(255,255,255,.92);\n        box-shadow: 0 22px 50px rgba(12,21,76,.14);\n        backdrop-filter: blur(10px);\n    }\n\n    .ots-about-feature {\n        display: grid;\n        grid-template-columns: 30px 1fr;\n        gap: 10px;\n        align-items: center;\n        color: var(--ots-about-blue);\n        font-size: 13px;\n        font-weight: 800;\n        line-height: 1.35;\n    }\n\n    .ots-about-icon {\n        width: 30px;\n        height: 30px;\n        display: grid;\n        place-items: center;\n        color: var(--ots-about-blue);\n        border: 1px solid rgba(12,21,76,.18);\n        border-radius: 50%;\n    }\n\n    .ots-about-values {\n        background: var(--ots-about-soft);\n        border-block: 1px solid var(--ots-about-line);\n    }\n\n    .ots-about-center {\n        text-align: center;\n    }\n\n    .ots-about-center .ots-about-section-title {\n        margin-bottom: 12px;\n    }\n\n    .ots-about-title-mark {\n        width: 42px;\n        height: 3px;\n        margin: 0 auto 38px;\n        background: var(--ots-about-accent);\n    }\n\n    .ots-about-value-grid {\n        display: grid;\n        grid-template-columns: repeat(4, minmax(0, 1fr));\n        gap: 0;\n    }\n\n    .ots-about-value {\n        min-height: 230px;\n        padding: 18px 28px;\n        border-right: 1px solid var(--ots-about-line);\n    }\n\n    .ots-about-value:last-child {\n        border-right: 0;\n    }\n\n    .ots-about-value .ots-about-icon {\n        width: 58px;\n        height: 58px;\n        margin: 0 auto 18px;\n        border-color: rgba(12,21,76,.34);\n    }\n\n    .ots-about-value h3 {\n        margin: 0 0 10px;\n        color: var(--ots-about-blue);\n        font-size: 20px;\n        font-weight: 900;\n    }\n\n    .ots-about-value p {\n        margin: 0;\n        color: var(--ots-about-muted);\n        font-size: 14px;\n        line-height: 1.7;\n    }\n\n    .ots-about-vision-mission {\n        display: grid;\n        grid-template-columns: repeat(2, minmax(0, 1fr));\n    }\n\n    .ots-about-vm {\n        position: relative;\n        min-height: 260px;\n        display: grid;\n        grid-template-columns: 90px 1fr;\n        gap: 24px;\n        align-items: center;\n        padding: clamp(32px, 5vw, 66px);\n        overflow: hidden;\n    }\n\n    .ots-about-vm:first-child {\n        background: linear-gradient(135deg, rgba(12,21,76,.10), rgba(12,21,76,.02)), #e7ebdf;\n    }\n\n    .ots-about-vm:last-child {\n        background: linear-gradient(135deg, rgba(213,138,106,.16), rgba(213,138,106,.04)), #f3e5dd;\n    }\n\n    .ots-about-vm::after {\n        content: \"\";\n        position: absolute;\n        left: -8%;\n        bottom: -28%;\n        width: 70%;\n        aspect-ratio: 2.8 / 1;\n        border-radius: 50%;\n        background: rgba(12,21,76,.10);\n    }\n\n    .ots-about-vm-icon {\n        position: relative;\n        z-index: 1;\n        color: var(--ots-about-blue);\n    }\n\n    .ots-about-vm h3 {\n        margin: 0 0 10px;\n        color: var(--ots-about-blue);\n        font-size: 24px;\n        font-weight: 900;\n    }\n\n    .ots-about-vm p {\n        position: relative;\n        z-index: 1;\n        margin: 0;\n        color: #30394a;\n        font-size: 16px;\n        font-weight: 650;\n        line-height: 1.72;\n    }\n\n    .ots-about-numbers {\n        background: var(--ots-about-soft);\n    }\n\n    .ots-about-number-copy {\n        max-width: 620px;\n        margin: 0 auto 44px;\n        color: var(--ots-about-muted);\n        font-size: 15px;\n        line-height: 1.75;\n        text-align: center;\n    }\n\n    .ots-about-number-grid {\n        display: grid;\n        grid-template-columns: repeat(4, minmax(0, 1fr));\n        gap: 0;\n    }\n\n    .ots-about-number {\n        padding: 12px 22px;\n        text-align: center;\n        border-right: 1px solid var(--ots-about-line);\n    }\n\n    .ots-about-number:last-child {\n        border-right: 0;\n    }\n\n    .ots-about-number svg {\n        margin-bottom: 14px;\n        color: var(--ots-about-blue);\n    }\n\n    .ots-about-number strong {\n        display: block;\n        color: var(--ots-about-blue);\n        font-family: \"Manrope\", \"DM Sans\", sans-serif;\n        font-size: clamp(28px, 4vw, 44px);\n        font-weight: 900;\n        line-height: 1;\n        letter-spacing: -.045em;\n    }\n\n    .ots-about-number span {\n        display: block;\n        margin-top: 8px;\n        color: var(--ots-about-muted);\n        font-size: 14px;\n        font-weight: 800;\n    }\n\n    .ots-about-sustain {\n        display: grid;\n        grid-template-columns: minmax(340px, .82fr) minmax(0, 1.18fr);\n        min-height: 620px;\n        color: #fff;\n        background: var(--ots-about-blue-2);\n    }\n\n    .ots-about-sustain-copy {\n        padding: clamp(42px, 6vw, 82px);\n        background:\n            radial-gradient(circle at 0% 0%, rgba(255,255,255,.10), transparent 34%),\n            var(--ots-about-blue-2);\n    }\n\n    .ots-about-sustain h2 {\n        margin: 0 0 22px;\n        color: #fff;\n        font-family: \"Manrope\", \"DM Sans\", sans-serif;\n        font-size: clamp(34px, 4vw, 54px);\n        font-weight: 900;\n        letter-spacing: -.045em;\n    }\n\n    .ots-about-sustain .ots-about-title-mark {\n        margin: 0 0 34px;\n    }\n\n    .ots-about-sustain-list {\n        display: grid;\n        gap: 22px;\n        margin: 0;\n        padding: 0;\n        list-style: none;\n    }\n\n    .ots-about-sustain-list li {\n        display: grid;\n        grid-template-columns: 44px 1fr;\n        gap: 16px;\n        color: rgba(255,255,255,.84);\n        font-size: 15px;\n        line-height: 1.72;\n    }\n\n    .ots-about-sustain-list .ots-about-icon {\n        width: 44px;\n        height: 44px;\n        color: #fff;\n        border-color: rgba(255,255,255,.26);\n    }\n\n    .ots-about-sustain-image {\n        min-height: 520px;\n        background:\n            linear-gradient(90deg, rgba(26,35,87,.28), rgba(26,35,87,0)),\n            linear-gradient(135deg, #bfc7cc, #e6e0d5 48%, #9da9ad);\n        clip-path: ellipse(96% 78% at 72% 50%);\n    }\n\n    /* SÜRDÜRÜLEBİLİRLİK / GÜNEŞ PANELİ GÖRSEL SLOTU:\n       .ots-about-sustain-image için background-image URL eklenebilir. */\n\n    @media (max-width: 900px) {\n        .ots-about-shell,\n        .ots-about-hero-content {\n            width: min(100% - 24px, 680px);\n        }\n\n        .ots-about-comfort,\n        .ots-about-sustain {\n            grid-template-columns: 1fr;\n        }\n\n        .ots-about-value-grid,\n        .ots-about-number-grid {\n            grid-template-columns: repeat(2, minmax(0, 1fr));\n        }\n\n        .ots-about-value:nth-child(2),\n        .ots-about-number:nth-child(2) {\n            border-right: 0;\n        }\n\n        .ots-about-value {\n            border-bottom: 1px solid var(--ots-about-line);\n        }\n\n        .ots-about-vision-mission {\n            grid-template-columns: 1fr;\n        }\n\n        .ots-about-sustain-image {\n            clip-path: none;\n            min-height: 360px;\n            order: -1;\n        }\n    }\n\n    @media (max-width: 560px) {\n        .ots-about-hero {\n            min-height: 450px;\n        }\n\n        .ots-about-feature-panel,\n        .ots-about-value-grid,\n        .ots-about-number-grid {\n            grid-template-columns: 1fr;\n        }\n\n        .ots-about-value,\n        .ots-about-number {\n            border-right: 0;\n            border-bottom: 1px solid var(--ots-about-line);\n        }\n\n        .ots-about-value:last-child,\n        .ots-about-number:last-child {\n            border-bottom: 0;\n        }\n\n        .ots-about-vm {\n            grid-template-columns: 1fr;\n        }\n    }";
    style.textContent += "\n\n    #mainHolder_divDesign .t-vw-3 .ticiContainer {\n        width: 100% !important;\n        max-width: none !important;\n        padding-left: 0 !important;\n        padding-right: 0 !important;\n    }\n\n    .ots-about {\n        width: 100%;\n    }\n\n    .ots-about-hero {\n        background:\n            linear-gradient(90deg, rgba(244,241,235,.98) 0%, rgba(244,241,235,.86) 38%, rgba(244,241,235,.36) 68%, rgba(244,241,235,.08) 100%),\n            radial-gradient(circle at 72% 42%, rgba(255,255,255,.42), transparent 30%),\n            url(\"https://static.ticimax.cloud/30662/uploads/editoruploads/hakkimizda/fabrika-1.jpg\") center / cover no-repeat !important;\n    }\n\n    .ots-about-image--factory {\n        background:\n            linear-gradient(135deg, rgba(12,21,76,.26), rgba(12,21,76,.04)),\n            url(\"https://static.ticimax.cloud/30662/uploads/editoruploads/hakkimizda/1.jpg\") center / cover no-repeat !important;\n    }\n\n    .ots-about-sustain-image {\n        background:\n            linear-gradient(90deg, rgba(26,35,87,.32), rgba(26,35,87,.06)),\n            url(\"https://static.ticimax.cloud/30662/uploads/editoruploads/hakkimizda/su-rdu-ru-lebilirlik-1200x760.jpg\") center / cover no-repeat !important;\n    }\n\n    @media (max-width: 900px) {\n        .ots-about-hero {\n            background:\n                linear-gradient(180deg, rgba(244,241,235,.98) 0%, rgba(244,241,235,.88) 52%, rgba(244,241,235,.34) 100%),\n                url(\"https://static.ticimax.cloud/30662/uploads/editoruploads/hakkimizda/fabrika-1.jpg\") center / cover no-repeat !important;\n        }\n    }";
    document.head.appendChild(style);
}());

/* ========================================================================
 * BÖLÜM 2: SAYFA İÇERİĞİ
 *
 * Hakkımızda metinleri ve bölümleri buradan üretilir; panelde yalnızca script
 * etiketi bulunur. Metni değiştirmek için aşağıdaki PAGE_HTML satırlarını
 * düzenleyip GitHub'a göndermek yeterlidir. Sayfa, script etiketinin hemen
 * ardına kurulur; panelde eski içerik kaldıysa onun yerine geçer.
 * ====================================================================== */
(function () {
    "use strict";

    var SCRIPT = document.currentScript;
    var PAGE_HTML = [
        '<section aria-label="ÖTS Hakkımızda" class="ots-about" data-ots-about-page="ready">',
        '<header class="ots-about-hero">',
        '<div class="ots-about-hero-content"><span class="ots-about-kicker">ÖTS İç Giyim</span>',
        '<h1>Her Gün İçin Doğru İç Giyim</h1>',
        '',
        '<p>Günlük kullanımda konforu, kaliteyi ve ulaşılabilirliği bir araya getiriyoruz.</p>',
        '</div>',
        '</header>',
        '',
        '<section class="ots-about-section">',
        '<div class="ots-about-shell ots-about-comfort">',
        '<div><span class="ots-about-kicker">1980’den günümüze</span>',
        '',
        '<h2 class="ots-about-section-title">ÖTS konforu</h2>',
        '',
        '<p class="ots-about-lead">İç giyiminde değeri ve önemi geliştiriyoruz.</p>',
        '',
        '<p class="ots-about-text">Günün en görünmeyen ama en çok hissedilen giyim parçası iç giyimdir. ÖTS olarak, ürünlerimizi yalnızca tasarıma göre değil, gün içinde nasıl hissettirdiğine, bedene nasıl uyum sağladığına ve uzun saatler kullanımında üst düzey konfor odağına göre üretiyoruz.</p>',
        '',
        '<p class="ots-about-text">Böylece, sizlere kendiniz ve aileniz için doğru ürünü kolayca bulabileceğiniz bir alışveriş deneyimi sunuyoruz.</p>',
        '',
        '<p class="ots-about-text">Mevcut faaliyetlerimize ek olarak devam eden Ar-Ge süreçlerimiz ile gelişen teknoloji ve üretim metotlarını kullanarak ürün gruplarımızı daha modern hale getiriyoruz.</p>',
        '</div>',
        '',
        '<div class="ots-about-visual-card">',
        '<div aria-label="ÖTS üretim ve fabrika görsel alanı" class="ots-about-image ots-about-image--factory" role="img">&nbsp;</div>',
        '',
        '<div aria-label="Ürün geliştirme odağı" class="ots-about-feature-panel">',
        '<div class="ots-about-feature"><span class="ots-about-icon">◇</span><span>Daha iyi kalıp</span></div>',
        '',
        '<div class="ots-about-feature"><span class="ots-about-icon">✕</span><span>Kullanım ve yıkama dayanıklılığı</span></div>',
        '',
        '<div class="ots-about-feature"><span class="ots-about-icon">⌁</span><span>Daha yumuşak kumaş</span></div>',
        '',
        '<div class="ots-about-feature"><span class="ots-about-icon">↺</span><span>Dikiş ve lastik konforu</span></div>',
        '',
        '<div class="ots-about-feature"><span class="ots-about-icon">≋</span><span>Nefes alabilir yapı</span></div>',
        '',
        '<div class="ots-about-feature"><span class="ots-about-icon">◎</span><span>İhtiyaç bazlı ürün geliştirme</span></div>',
        '</div>',
        '</div>',
        '</div>',
        '</section>',
        '',
        '<section class="ots-about-section ots-about-values">',
        '<div class="ots-about-shell">',
        '<div class="ots-about-center">',
        '<h2 class="ots-about-section-title">Önceliklendirdiğimiz Değerler</h2>',
        '',
        '<div aria-hidden="true" class="ots-about-title-mark">&nbsp;</div>',
        '</div>',
        '',
        '<div class="ots-about-value-grid">',
        '<article class="ots-about-value"><span class="ots-about-icon">♡</span>',
        '',
        '<h3>Güven</h3>',
        '',
        '<p>İç giyimde kalitenin hassas olduğu bilinciyle hareket ediyoruz. Kendinize ve sevdiklerinize en doğru seçimi yapmanızı istiyoruz.</p>',
        '</article>',
        '',
        '<article class="ots-about-value"><span class="ots-about-icon">⌁</span>',
        '',
        '<h3>Konfor</h3>',
        '',
        '<p>Günlük kullanımda bedeni rahatsız etmeyen, hareketi kolaylaştıran ve gün boyu rahatlık sağlayan ürünlere odaklanıyoruz.</p>',
        '</article>',
        '',
        '<article class="ots-about-value"><span class="ots-about-icon">✦</span>',
        '',
        '<h3>Özen</h3>',
        '',
        '<p>Kumaştan kalıba, çocuk ürünlerinden yetişkin alışverişe kadar her detayda sizi düşünüyoruz.</p>',
        '</article>',
        '',
        '<article class="ots-about-value"><span class="ots-about-icon">✓</span>',
        '',
        '<h3>Ulaşılabilir Kalite</h3>',
        '',
        '<p>Kalite ve değeri lüksleştirmeden, düzenli olarak tercih edebileceğiniz ulaşılabilir fiyatlarla sunuyoruz.</p>',
        '</article>',
        '</div>',
        '</div>',
        '</section>',
        '',
        '<section aria-label="Vizyon ve Misyon" class="ots-about-vision-mission">',
        '<article class="ots-about-vm">',
        '<div aria-hidden="true" class="ots-about-vm-icon"><svg fill="none" height="82" viewbox="0 0 82 82" width="82"><path d="M7 41s12-20 34-20 34 20 34 20-12 20-34 20S7 41 7 41Z" stroke="currentColor" stroke-width="3"></path><circle cx="41" cy="41" r="10" stroke="currentColor" stroke-width="3"></circle></svg></div>',
        '',
        '<div>',
        '<h3>Vizyon</h3>',
        '',
        '<p>İç giyimde doğru seçimin modern standardını oluşturmak.</p>',
        '</div>',
        '</article>',
        '',
        '<article class="ots-about-vm">',
        '<div aria-hidden="true" class="ots-about-vm-icon"><svg fill="none" height="82" viewbox="0 0 82 82" width="82"><circle cx="41" cy="41" r="30" stroke="currentColor" stroke-width="3"></circle><circle cx="41" cy="41" r="17" stroke="currentColor" stroke-width="3"></circle><path d="M41 41l22-22M62 19h-13M62 19v13" stroke="currentColor" stroke-linecap="round" stroke-width="3"></path></svg></div>',
        '',
        '<div>',
        '<h3>Misyon</h3>',
        '',
        '<p>Her gün tene temas eden ürünlerde seçim karmaşasını azaltarak; tüketicinin kendisi ve ailesi için doğru iç giyime güvenli ve özenli bir deneyimle ulaşmasını sağlamak.</p>',
        '</div>',
        '</article>',
        '</section>',
        '',
        '<section class="ots-about-section ots-about-numbers">',
        '<div class="ots-about-shell">',
        '<div class="ots-about-center">',
        '<h2 class="ots-about-section-title">Rakamlarla ÖTS</h2>',
        '',
        '<p class="ots-about-number-copy">ÖTS’nin üretim gücünün arkasında, büyük çoğunluğu kadınlardan oluşan deneyimli bir ekip bulunuyor.</p>',
        '</div>',
        '',
        '<div class="ots-about-number-grid">',
        '<div class="ots-about-number"><svg fill="none" height="48" viewbox="0 0 48 48" width="48"><path d="M6 40h36M10 40V22h9v18M19 40V12h10v28M29 40V26h9v14" stroke="currentColor" stroke-width="2"></path></svg> <strong>15.000 m²</strong> <span>Üretim Alanı</span></div>',
        '',
        '<div class="ots-about-number"><svg fill="none" height="48" viewbox="0 0 48 48" width="48"><circle cx="17" cy="16" r="6" stroke="currentColor" stroke-width="2"></circle><circle cx="31" cy="16" r="6" stroke="currentColor" stroke-width="2"></circle><path d="M7 38c2-8 8-12 17-12s15 4 17 12" stroke="currentColor" stroke-width="2"></path></svg> <strong>250+</strong> <span>Çalışan</span></div>',
        '',
        '<div class="ots-about-number"><svg fill="none" height="48" viewbox="0 0 48 48" width="48"><path d="M24 25c7 0 12-5 12-12H12c0 7 5 12 12 12ZM12 42c1-9 5-14 12-14s11 5 12 14" stroke="currentColor" stroke-width="2"></path></svg> <strong>%80</strong> <span>Kadın Çalışan Oranı</span></div>',
        '',
        '<div class="ots-about-number"><svg fill="none" height="48" viewbox="0 0 48 48" width="48"><circle cx="24" cy="24" r="18" stroke="currentColor" stroke-width="2"></circle><path d="M6 24h36M24 6c6 6 9 12 9 18s-3 12-9 18c-6-6-9-12-9-18s3-12 9-18Z" stroke="currentColor" stroke-width="2"></path></svg> <strong>50+</strong> <span>Ülkeye İhracat</span></div>',
        '</div>',
        '</div>',
        '</section>',
        '',
        '<section aria-label="Sürdürülebilirlik" class="ots-about-sustain">',
        '<div class="ots-about-sustain-copy">',
        '<h2>Sürdürülebilirlik</h2>',
        '',
        '<div aria-hidden="true" class="ots-about-title-mark">&nbsp;</div>',
        '',
        '<ul class="ots-about-sustain-list">',
        '	<li><span class="ots-about-icon">☼</span><span>2024 yılından itibaren tüm üretim enerji ihtiyacımızı kendi bünyemizde ürettiğimiz güneş enerjisi ile sağlıyoruz.</span></li>',
        '	<li><span class="ots-about-icon">♻</span><span>Sıfır atık ilkemiz, etkin atık yönetimimiz ve sürdürülebilir üretim anlayışımızla geleceğe değer katan ve doğaya saygılı üretim anlayışına sahibiz.</span></li>',
        '	<li><span class="ots-about-icon">⌁</span><span>İnsan sağlığına ve ekolojik dengeye zarar vermeyen, uluslararası standartlara uygun üretim malzemeleri kullanıyoruz. EAC ve ISO sertifikalarına sahibiz.</span></li>',
        '	<li><span class="ots-about-icon">◎</span><span>Çalışan haklarına ve çevreye verdiğimiz değeri, uluslararası Sedex standartları ve denetlemesiyle güvence altına alıyoruz.</span></li>',
        '	<li><span class="ots-about-icon">✦</span><span>Tüm çalışanlarımıza ve paydaşlarımıza enerji verimliliği, su tasarrufu ve çevre duyarlılığı konusunda farkındalık eğitimleri ve programları düzenliyoruz.</span></li>',
        '</ul>',
        '</div>',
        '',
        '<div aria-label="ÖTS güneş paneli ve sürdürülebilir üretim görsel alanı" class="ots-about-sustain-image" role="img">&nbsp;</div>',
        '</section>',
        '</section>'
    ].join("\n");

    function mount() {
        var existing = document.querySelector(".ots-about");
        if (existing && existing.getAttribute("data-ots-about-page") === "ready") return true;

        var holder = document.getElementById("mainHolder_divDesign");
        if (!existing && !holder) return false;

        var template = document.createElement("div");
        template.innerHTML = PAGE_HTML;
        var page = template.firstElementChild;

        if (existing) {
            existing.parentNode.replaceChild(page, existing);
        } else if (SCRIPT && SCRIPT.parentNode && document.body && document.body.contains(SCRIPT)) {
            SCRIPT.parentNode.insertBefore(page, SCRIPT.nextSibling);
        } else {
            holder.insertBefore(page, holder.firstChild);
        }
        return true;
    }

    if (mount()) return;
    document.addEventListener("DOMContentLoaded", mount, { once: true });
}());
