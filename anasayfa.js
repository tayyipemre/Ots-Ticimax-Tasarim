/*
 * ÖTS İÇ GİYİM - ANA SAYFA MODÜLLERİ
 *
 * Yükleme adresi : https://cdn.jsdelivr.net/gh/tayyipemre/Ots-Ticimax-Tasarim@master/anasayfa.min.js
 * Çalıştığı yer  : Ana sayfa
 *
 * Yalnızca ana sayfada bulunan alanlara bağlanan modüller. Her bölüm kendi
 * alanını işaretler (data-ots-...); dosya iki kez yüklense de içerik bir kez
 * oluşturulur.
 *
 * Bölümler:
 *   1. Instagram videoları (.ots-instagram-videos)
 *   2. Müşteri yorumları (.customer-comments)
 *
 * Ürün kartları, vitrinler ve bannerlar ana sayfa dışında da (ürün detayı
 * vitrinleri, kampanya sayfaları) kullanıldığı için tumsayfalar.js içindedir.
 */

window.__otsAnasayfaLoaded = true;

/* Yorum alanı (.customer-comments) panelde yoksa script etiketinin hemen
 * ardına oluşturulur. Instagram şeridi de bu alanın önüne yerleşir; böylece
 * panelde yalnızca anasayfa.min.js etiketinin bulunması yeterlidir. */
(function () {
    'use strict';

    var script = document.currentScript;
    if (document.querySelector('.customer-comments')) return;
    if (!script || !script.parentNode || !document.body || !document.body.contains(script)) return;

    var host = document.createElement('div');
    host.className = 'customer-comments';
    script.parentNode.insertBefore(host, script.nextSibling);
}());

/* ========================================================================
 * BÖLÜM 1: INSTAGRAM VİDEOLARI
 *
 * Instagram öne çıkan videolarını yatay kaydırılabilir şerit olarak gösterir.
 * Video listesi veri/instagram.json dosyasından okunur.
 * ====================================================================== */
(function () {
    'use strict';

    var SELECTOR = '.ots-instagram-videos';
    var STYLE_ID = 'otsInstagramVideosStyle';
    var HIGHLIGHT_URL = 'https://www.instagram.com/stories/highlights/17994209442115512/';
    // Liste veri/instagram.json'dadır; master'a gönderildiğinde purge Action'ı
    // jsDelivr önbelleğini temizler, yeni liste dakikalar içinde yayına girer.
    var MANIFEST_URL = 'https://cdn.jsdelivr.net/gh/tayyipemre/Ots-Ticimax-Tasarim@master/veri/instagram.json';
    var cleanupArrows = null;

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function safeUrl(value) {
        if (!value || typeof value !== 'string') return '';
        try {
            var url = new URL(value, window.location.href);
            if (url.protocol === 'https:' || url.origin === window.location.origin) return url.href;
        } catch (error) {
            return '';
        }
        return '';
    }

    function normalize(item, index) {
        if (!item || typeof item !== 'object') return null;
        if (item.media_type && item.media_type !== 'VIDEO') return null;
        var src = safeUrl(item.src || item.video || item.media_url);
        if (!src) return null;
        return {
            src: src,
            poster: safeUrl(item.poster || item.thumbnail || item.thumbnail_url),
            title: String(item.title || item.caption || 'ÖTS videosu ' + (index + 1)).trim()
        };
    }

    function styles() {
        if (document.getElementById(STYLE_ID)) return;
        var style = el('style');
        style.id = STYLE_ID;
        style.textContent = [
            '.ots-instagram-videos{box-sizing:border-box;position:relative;left:50%;width:100vw;max-width:none;margin:0 0 0 -50vw;padding:38px clamp(16px,2.5vw,48px) 52px;color:#0c154c;font-family:inherit}',
            '.ots-instagram-videos[hidden]{display:none!important}',
            '.ots-instagram-videos *{box-sizing:border-box}',
            '.ots-instagram-videos [hidden]{display:none!important}',
            '.ots-instagram-videos__head{display:flex;align-items:end;justify-content:space-between;gap:24px;margin:0 0 22px}',
            '.ots-instagram-videos__eyebrow{display:block;margin:0 0 8px;color:#e13c50;font-size:11px;font-weight:700;letter-spacing:.13em;text-transform:uppercase}',
            '.ots-instagram-videos__title{margin:0;color:#0c154c;font-size:clamp(22px,2.7vw,34px);font-weight:600;letter-spacing:-.035em;line-height:1.2}',
            '.ots-instagram-videos__link{flex:none;color:#0c154c;font-size:13px;font-weight:600;text-decoration:none;border-bottom:1px solid currentColor;padding-bottom:3px}',
            '.ots-instagram-videos__link:hover{color:#e13c50}',
            '.ots-instagram-videos__viewport{position:relative}',
            '.ots-instagram-videos__track{--ots-video-gap:16px;display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 4 * var(--ots-video-gap))/5);gap:var(--ots-video-gap);overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}',
            '.ots-instagram-videos__track::-webkit-scrollbar{display:none}',
            '.ots-instagram-videos__card{position:relative;display:block;width:100%;aspect-ratio:9/16;overflow:hidden;border:0;border-radius:17px;background:linear-gradient(145deg,#1e2a57,#090f2d);color:#fff;cursor:pointer;scroll-snap-align:start;text-align:left}',
            '.ots-instagram-videos__poster{display:block;width:100%;height:100%;object-fit:cover}',
            '.ots-instagram-videos__play{position:absolute;top:50%;left:50%;z-index:1;display:grid;place-items:center;width:58px;height:58px;border:1px solid rgba(255,255,255,.72);border-radius:50%;background:rgba(12,21,76,.43);backdrop-filter:blur(5px);transform:translate(-50%,-50%);transition:transform .2s,background .2s}',
            '.ots-instagram-videos__play svg{width:22px;height:22px;margin-left:3px;fill:#fff}',
            '.ots-instagram-videos__card:hover .ots-instagram-videos__play{background:rgba(12,21,76,.82);transform:translate(-50%,-50%) scale(1.08)}',
            '.ots-instagram-videos__controls{display:flex;justify-content:flex-end;gap:9px;margin-top:18px}',
            '.ots-instagram-videos__arrow{display:grid;place-items:center;width:42px;height:42px;border:1px solid #d9dfea;border-radius:50%;background:#fff;color:#0c154c;cursor:pointer}',
            '.ots-instagram-videos__arrow:hover:not(:disabled){border-color:#0c154c;background:#f5f7fb}',
            '.ots-instagram-videos__arrow:disabled{opacity:.38;cursor:default}',
            '.ots-instagram-videos__arrow svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2}',
            '.ots-instagram-videos button:focus-visible,.ots-instagram-videos__link:focus-visible{outline:3px solid #e13c50;outline-offset:3px}',
            '.ots-instagram-video-modal{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(4,8,25,.92)}',
            '.ots-instagram-video-modal__panel{position:relative;display:flex;align-items:center;justify-content:center;width:min(100%,440px);max-height:100%}',
            '.ots-instagram-video-modal__video{display:block;max-width:100%;max-height:calc(100vh - 40px);aspect-ratio:9/16;border-radius:12px;background:#000}',
            '.ots-instagram-video-modal__close{position:fixed;top:18px;right:18px;display:grid;place-items:center;width:44px;height:44px;padding:0;border:1px solid rgba(255,255,255,.35);border-radius:50%;background:#fff;color:#0c154c;font-size:29px;line-height:1;cursor:pointer}',
            '.ots-instagram-video-modal__close:focus-visible{outline:3px solid #fff;outline-offset:3px}',
            '@media(max-width:1279px){.ots-instagram-videos__track{grid-auto-columns:calc((100% - 2 * var(--ots-video-gap))/3)}}',
            '@media(max-width:900px){.ots-instagram-videos__track{grid-auto-columns:calc((100% - var(--ots-video-gap))/2)}}',
            '@media(max-width:620px){.ots-instagram-videos{padding:28px 14px 38px}.ots-instagram-videos__head{align-items:start;flex-direction:column;gap:12px}.ots-instagram-videos__track{grid-auto-columns:82%}.ots-instagram-videos__controls{margin-top:14px}}',
            '@media(prefers-reduced-motion:reduce){.ots-instagram-videos__play{transition:none}}'
        ].join('\n');
        document.head.appendChild(style);
    }

    function openVideo(item, opener) {
        var overlay = el('div', 'ots-instagram-video-modal');
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', item.title);
        var panel = el('div', 'ots-instagram-video-modal__panel');
        var video = el('video', 'ots-instagram-video-modal__video');
        video.src = item.src;
        if (item.poster) video.poster = item.poster;
        video.controls = true;
        video.playsInline = true;
        video.preload = 'metadata';
        var close = el('button', 'ots-instagram-video-modal__close', '×');
        close.type = 'button';
        close.setAttribute('aria-label', 'Videoyu kapat');
        panel.appendChild(video);
        overlay.appendChild(close);
        overlay.appendChild(panel);
        var previousOverflow = document.body.style.overflow;
        function dismiss() {
            document.removeEventListener('keydown', onKeydown);
            video.pause();
            video.removeAttribute('src');
            video.load();
            overlay.remove();
            document.body.style.overflow = previousOverflow;
            opener.focus();
        }
        function onKeydown(event) {
            if (event.key === 'Escape') dismiss();
            if (event.key === 'Tab') {
                var first = close;
                var last = video;
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        }
        close.addEventListener('click', dismiss);
        overlay.addEventListener('click', function (event) {
            if (event.target === overlay) dismiss();
        });
        document.addEventListener('keydown', onKeydown);
        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';
        close.focus();
        var playback = video.play();
        if (playback && playback.catch) playback.catch(function () {});
    }

    function render(root, videos) {
        if (cleanupArrows) cleanupArrows();
        if (!videos.length) {
            root.hidden = true;
            root.replaceChildren();
            return;
        }
        styles();
        root.hidden = false;
        root.setAttribute('aria-label', 'ÖTS Instagram videoları');
        var head = el('div', 'ots-instagram-videos__head');
        var copy = el('div');
        copy.appendChild(el('span', 'ots-instagram-videos__eyebrow', 'ÖTS × Instagram'));
        copy.appendChild(el('h2', 'ots-instagram-videos__title', 'ÖTS ile paylaşılan anlar'));
        var link = el('a', 'ots-instagram-videos__link', 'Instagram’da gör ↗');
        link.href = HIGHLIGHT_URL;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        head.appendChild(copy);
        head.appendChild(link);
        var viewport = el('div', 'ots-instagram-videos__viewport');
        var track = el('div', 'ots-instagram-videos__track');
        track.setAttribute('aria-label', 'Instagram videoları');
        videos.forEach(function (item, index) {
            var card = el('button', 'ots-instagram-videos__card');
            card.type = 'button';
            card.setAttribute('aria-label', item.title + ' videosunu oynat');
            if (item.poster) {
                var poster = el('img', 'ots-instagram-videos__poster');
                poster.src = item.poster;
                poster.alt = '';
                poster.loading = index < 5 ? 'eager' : 'lazy';
                card.appendChild(poster);
            }
            var play = el('span', 'ots-instagram-videos__play');
            play.setAttribute('aria-hidden', 'true');
            play.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 3.5 21 12 6 20.5z"/></svg>';
            card.appendChild(play);
            card.addEventListener('click', function () { openVideo(item, card); });
            track.appendChild(card);
        });
        viewport.appendChild(track);
        var controls = el('div', 'ots-instagram-videos__controls');
        function arrow(label, path) {
            var button = el('button', 'ots-instagram-videos__arrow');
            button.type = 'button';
            button.setAttribute('aria-label', label);
            button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>';
            return button;
        }
        var previous = arrow('Önceki videolar', 'm15 5-7 7 7 7');
        var next = arrow('Sonraki videolar', 'm9 5 7 7-7 7');
        function updateArrows() {
            previous.disabled = track.scrollLeft < 2;
            next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
        }
        function move(direction) {
            var card = track.querySelector('.ots-instagram-videos__card');
            if (!card) return;
            var gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
            var distance = (card.getBoundingClientRect().width + gap) * direction;
            track.scrollBy({ left: distance, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        }
        previous.addEventListener('click', function () { move(-1); });
        next.addEventListener('click', function () { move(1); });
        track.addEventListener('scroll', updateArrows, { passive: true });
        window.addEventListener('resize', updateArrows);
        cleanupArrows = function () { window.removeEventListener('resize', updateArrows); };
        controls.appendChild(previous);
        controls.appendChild(next);
        root.replaceChildren(head, viewport, controls);
        updateArrows();
    }

    function mount() {
        var root = document.querySelector(SELECTOR);
        if (!root) {
            var comments = document.querySelector('.customer-comments');
            if (comments && comments.parentNode) {
                root = el('section', 'ots-instagram-videos');
                comments.parentNode.insertBefore(root, comments);
            }
        }
        if (!root) return false;
        var inline = window.OTS_INSTAGRAM_VIDEOS;
        var url = safeUrl(root.getAttribute('data-videos-url') || MANIFEST_URL);
        var sourceId = Array.isArray(inline) ? 'inline' : url;
        var replacing = root.getAttribute('data-ots-instagram-ready') === 'true';
        if (replacing && root.getAttribute('data-ots-instagram-source') === sourceId) return true;
        root.setAttribute('data-ots-instagram-ready', 'true');
        root.setAttribute('data-ots-instagram-source', sourceId);
        if (!replacing) root.hidden = true;
        var api = {
            setVideos: function (items, force) {
                // Eski scriptin geç tamamlanan isteği güncel listeyi ezmesin.
                if (!Array.isArray(items) || (replacing && force !== true)) return;
                render(root, items.map(normalize).filter(Boolean));
            }
        };
        window.OTSInstagramVideos = api;
        var source = Array.isArray(inline) ? Promise.resolve(inline) :
            (url ? fetch(url, { cache: 'no-cache' }).then(function (response) {
                if (!response.ok) throw new Error('Video listesi yüklenemedi');
                return response.json();
            }) : Promise.resolve([]));
        source.then(function (items) {
            if (!Array.isArray(items) || window.OTSInstagramVideos !== api) return;
            if (replacing) {
                var previousStyle = document.getElementById(STYLE_ID);
                if (previousStyle) previousStyle.remove();
            }
            render(root, items.map(normalize).filter(Boolean));
        }).catch(function () {
            // Video listesi yüklenemezse sayfanın geri kalanı etkilenmez.
        });
        return true;
    }

    function init() {
        if (mount() || !document.documentElement || !window.MutationObserver) return;
        var observer = new MutationObserver(function () {
            if (mount()) observer.disconnect();
        });
        observer.observe(document.documentElement, { childList: true, subtree: true });
        window.setTimeout(function () { observer.disconnect(); }, 15000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
}());

/* ========================================================================
 * BÖLÜM 2: MÜŞTERİ YORUMLARI
 *
 * Trendyol mağaza yorumlarını (yorumlar.json) kart ızgarası, sıralama,
 * fotoğraflı filtresi ve fotoğraf büyütme penceresiyle gösterir.
 * ====================================================================== */
(function () {
    'use strict';

    var SELECTOR = '.customer-comments';
    var STYLE_ID = 'ots-home-reviews-style';
    var DEFAULT_URL = 'https://cdn.jsdelivr.net/gh/tayyipemre/Ots-Ticimax-Tasarim@master/veri/yorumlar.json';
    var INITIAL_SIZE = 15;
    var LOAD_SIZE = 10;
    var state = {
        root: null,
        reviews: [],
        visible: 0,
        sort: 'newest',
        photosOnly: false
    };

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    /* --- ORTAK YORUM KURALLARI ---------------------------------------------
     * Bu blok ana sayfa (anasayfa.js Bölüm 2), ürün detayı (urundetay.js
     * Bölüm 15) ve müşteri yorumları sayfasında (sayfalar/yorumlar.js) birebir
     * aynıdır. Dosyalar farklı sayfalarda ayrı ayrı yüklendiği için her biri
     * kendi kopyasını taşır; bir kuralı değiştirirken üç dosyayı birlikte
     * güncelleyin.
     *  - 3 yıldız altı ve metinsiz yorumlar gösterilmez.
     *  - Aynı yorum tekrar gelirse tek kart olur, fotoğrafları birleştirilir.
     *  - Sıralama: en yeni yorum önce, tarihi okunamayanlar en sonda.
     *  - Tarih gg.aa.yyyy, isim yoksa "ÖTS müşterisi" gösterilir.
     *  - Yalnızca https görseller ve bağlantılar kabul edilir.
     * -------------------------------------------------------------------- */
    var REVIEW_MIN_RATE = 3;
    var REVIEW_AUTHOR_FALLBACK = 'ÖTS müşterisi';

    function reviewClean(value) {
        return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
    }

    function reviewHttpsUrl(value) {
        var url = reviewClean(value);
        return /^https:\/\/[^\s]+$/i.test(url) ? url : '';
    }

    function reviewProductUrl(value) {
        var url = reviewClean(value);
        if (!url) return '';
        if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return reviewHttpsUrl(url);
        return 'https://www.trendyol.com' + (url.charAt(0) === '/' ? url : '/' + url);
    }

    function normalizeReview(raw) {
        raw = raw || {};
        var product = raw.product || {};
        var files = [];
        if (raw.mediaFile) files.push(raw.mediaFile);
        if (Array.isArray(raw.mediaFiles)) files = files.concat(raw.mediaFiles);
        var rate = Number(raw.rate != null ? raw.rate : raw.rating);
        var text = reviewClean(raw.comment || raw.review || raw.text);
        var author = reviewClean(raw.userFullName || raw.userName || raw.user) || REVIEW_AUTHOR_FALLBACK;
        var date = reviewClean(raw.date || raw.commentDateISOType);
        return {
            id: reviewClean(raw.id || raw.reviewId) || (author + '|' + date + '|' + text),
            text: text,
            author: author,
            date: date,
            rate: isFinite(rate) ? Math.max(0, Math.min(5, rate)) : 0,
            productTitle: reviewClean(product.title || raw.productName),
            productUrl: reviewProductUrl(product.link || product.url || raw.url),
            images: files.map(function (file) {
                if (!file || (file.mediaType && file.mediaType !== 'IMAGE')) return null;
                var original = reviewHttpsUrl(file.url || file.mobileUrl || file.thumbnailUrl);
                if (!original) return null;
                return {
                    original: original,
                    thumb: reviewHttpsUrl(file.thumbnailUrl || file.mobileUrl) || original,
                    preview: reviewHttpsUrl(file.mobileUrl || file.thumbnailUrl) || original
                };
            }).filter(Boolean)
        };
    }

    function reviewDateValue(value) {
        var match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value || '');
        return match ? Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])) : NaN;
    }

    function compareReviewsNewest(a, b) {
        var dateA = reviewDateValue(a.date);
        var dateB = reviewDateValue(b.date);
        if (!isFinite(dateA)) return isFinite(dateB) ? 1 : 0;
        if (!isFinite(dateB)) return -1;
        return dateB - dateA;
    }

    function prepareReviews(rawList) {
        var byId = Object.create(null);
        var list = [];
        (Array.isArray(rawList) ? rawList : []).forEach(function (raw) {
            var review = normalizeReview(raw);
            if (!review.text || review.rate < REVIEW_MIN_RATE) return;
            var existing = byId[review.id];
            if (!existing) {
                byId[review.id] = review;
                list.push(review);
                return;
            }
            review.images.forEach(function (image) {
                var known = existing.images.some(function (current) { return current.original === image.original; });
                if (!known) existing.images.push(image);
            });
        });
        return list.sort(compareReviewsNewest);
    }

    function formatReviewDate(value) {
        var match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value || '');
        return match ? match[3] + '.' + match[2] + '.' + match[1] : reviewClean(value);
    }

    function appendReviewStars(target, rate, emptyClass) {
        var filled = Math.max(0, Math.min(5, Math.round(rate)));
        target.appendChild(document.createTextNode('★'.repeat(filled)));
        var empty = document.createElement('span');
        if (emptyClass) empty.className = emptyClass;
        empty.textContent = '★'.repeat(5 - filled);
        target.appendChild(empty);
        return target;
    }
    /* --- ORTAK YORUM KURALLARI SONU --- */

    function initials(name) {
        var words = name.replace(/\*/g, '').split(/\s+/).filter(Boolean);
        return (words.length > 1 ? words[0].charAt(0) + words[1].charAt(0) :
            (words[0] || 'Ö').slice(0, 2)).toLocaleUpperCase('tr-TR');
    }

    function injectStyles() {
        if (document.getElementById(STYLE_ID)) return;
        var style = el('style');
        style.id = STYLE_ID;
        style.textContent = [
            '.customer-comments.ots-home-reviews{box-sizing:border-box;position:relative;left:50%;width:100vw;max-width:none;margin:0 0 0 -50vw;padding:28px clamp(16px,2.5vw,48px) 48px;color:#28333d;font-family:inherit}',
            '.customer-comments.ots-home-reviews *{box-sizing:border-box}',
            '.ots-home-reviews [hidden]{display:none!important}',
            '.ots-home-reviews .ots-review-intro{position:relative;display:flex;align-items:center;justify-content:space-between;gap:32px;overflow:hidden;margin-bottom:30px;padding:36px 42px;border-radius:22px;background:radial-gradient(circle at 78% 10%,#263a78 0%,#0c154c 49%,#091136 100%);color:#fff}',
            '.ots-home-reviews .ots-review-intro:after{content:"";position:absolute;right:-80px;bottom:-180px;width:360px;height:360px;border:1px solid rgba(255,255,255,.12);border-radius:50%;pointer-events:none}',
            '.ots-home-reviews .ots-review-intro-copy{position:relative;z-index:1}',
            '.ots-home-reviews .ots-review-eyebrow{display:flex;align-items:center;gap:10px;margin:0 0 15px;color:#cdd6f5;font-size:12px;font-weight:700;letter-spacing:.15em;text-transform:uppercase}',
            '.ots-home-reviews .ots-review-eyebrow:before{content:"";display:block;width:27px;height:3px;border-radius:3px;background:#ff4658}',
            '.ots-home-reviews .ots-review-intro h2{max-width:710px;margin:0;color:#fff;font-size:clamp(28px,3.4vw,44px);font-weight:700;letter-spacing:-.035em;line-height:1.13}',
            '.ots-home-reviews .ots-review-intro-desc{max-width:630px;margin:15px 0 0;color:#d9e0f2;font-size:16px;line-height:1.55}',
            '.ots-home-reviews .ots-review-toolbar{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:0 0 20px}',
            '.ots-home-reviews .ots-review-sort{min-width:158px;height:50px;padding:0 42px 0 17px;border:2px solid #288a35;border-radius:10px;background:#fff;color:#18222c;font:inherit;font-size:16px;cursor:pointer}',
            '.ots-home-reviews .ots-review-photo{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:8px 14px;border:1px solid #e2e5e8;border-radius:9px;background:#fff;color:#28333d;font:inherit;font-size:15px;cursor:pointer;transition:background .2s,border-color .2s}',
            '.ots-home-reviews .ots-review-photo:hover,.ots-home-reviews .ots-review-photo[aria-pressed="true"]{border-color:#288a35;background:#f1f8f2}',
            '.ots-home-reviews .ots-review-photo svg{width:19px;height:19px;flex:none;fill:currentColor}',
            '.ots-home-reviews .ots-review-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px}',
            '.ots-home-reviews .ots-review-card{min-width:0;min-height:260px;padding:20px;border:1px solid #dce5de;border-radius:18px;background:#fff;box-shadow:0 7px 25px rgba(29,48,40,.035)}',
            '.ots-home-reviews .ots-review-head{display:flex;align-items:center;justify-content:space-between;gap:12px;min-width:0}',
            '.ots-home-reviews .ots-review-person{display:flex;align-items:center;gap:10px;min-width:0}',
            '.ots-home-reviews .ots-review-person>div{min-width:0}',
            '.ots-home-reviews .ots-review-avatar{display:grid;place-items:center;flex:none;width:38px;height:38px;border-radius:50%;background:#f4f5f7;color:#9da4b0;font-size:15px;font-weight:700}',
            '.ots-home-reviews .ots-review-author{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;font-weight:700;line-height:1.25}',
            '.ots-home-reviews .ots-review-date{display:block;margin-top:3px;color:#97a1ae;font-size:12px;line-height:1.25}',
            '.ots-home-reviews .ots-review-rating{display:flex;align-items:center;gap:5px;flex:none;white-space:nowrap;font-size:14px;font-weight:700}',
            '.ots-home-reviews .ots-review-stars{color:#ffa313;letter-spacing:0;font-size:17px;line-height:1}',
            '.ots-home-reviews .ots-review-stars .ots-review-empty-star{color:#d8dce1}',
            '.ots-home-reviews .ots-review-text{margin:17px 0 0;white-space:pre-line;overflow-wrap:anywhere;font-size:15px;line-height:1.6}',
            '.ots-home-reviews .ots-review-images{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}',
            '.ots-home-reviews .ots-review-images button{display:block;width:66px;height:66px;overflow:hidden;padding:0;border:1px solid #e5e8e9;border-radius:8px;background:#fff;cursor:zoom-in}',
            '.ots-home-reviews .ots-review-images img{width:100%;height:100%;object-fit:cover}',
            '.ots-home-reviews .ots-review-more{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;min-height:56px;margin-top:22px;border:2px solid #075dcb;border-radius:13px;background:#fff;color:#28333d;font:inherit;font-size:17px;cursor:pointer;transition:background .2s,color .2s}',
            '.ots-home-reviews .ots-review-more:hover{background:#f0f6ff}',
            '.ots-home-reviews .ots-review-more svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2}',
            '.ots-home-reviews .ots-review-message{padding:36px 16px;text-align:center;color:#687583;font-size:16px}',
            '.ots-home-reviews .ots-review-sort:focus{outline:none!important;box-shadow:none!important}',
            '.ots-home-reviews .ots-review-sort:focus-visible{background:#f4faf5}',
            '.ots-home-reviews button:focus-visible{outline:3px solid #075dcb;outline-offset:3px}',
            '.ots-home-review-modal{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;overflow:auto;padding:24px;background:rgba(7,14,38,.89)}',
            '.ots-home-review-modal__panel{position:relative;display:flex;align-items:center;justify-content:center;max-width:100%;max-height:100%;margin:auto}',
            '.ots-home-review-modal__image{display:block;max-width:100%;max-height:calc(100vh - 48px);object-fit:contain;border-radius:5px}',
            '.ots-home-review-modal__close{position:fixed;top:16px;right:16px;display:grid;place-items:center;width:42px;height:42px;padding:0;border:1px solid rgba(255,255,255,.35);border-radius:50%;background:#fff;color:#0c154c;font-size:29px;line-height:1;cursor:pointer}',
            '.ots-home-review-modal__close:focus-visible{outline:3px solid #fff;outline-offset:3px}',
            '@media(max-width:1279px){.ots-home-reviews .ots-review-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}',
            '@media(max-width:899px){.ots-home-reviews .ots-review-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}',
            '@media(max-width:619px){.customer-comments.ots-home-reviews{padding:20px 14px 38px}.ots-home-reviews .ots-review-intro{margin-bottom:24px;padding:28px 23px;border-radius:17px}.ots-home-reviews .ots-review-intro-desc{font-size:14px}.ots-home-reviews .ots-review-grid{grid-template-columns:1fr;gap:14px}.ots-home-reviews .ots-review-card{min-height:0;padding:20px}.ots-home-reviews .ots-review-sort{min-width:0;width:52%;font-size:14px}.ots-home-reviews .ots-review-photo{font-size:14px}.ots-home-reviews .ots-review-text{font-size:16px}.ots-home-reviews .ots-review-rating{font-size:15px}.ots-home-reviews .ots-review-stars{font-size:17px}}',
            '@media(prefers-reduced-motion:reduce){.ots-home-reviews .ots-review-photo,.ots-home-reviews .ots-review-more{transition:none}}'
        ].join('\n');
        document.head.appendChild(style);
    }

    function showImage(image, opener) {
        var overlay = el('div', 'ots-home-review-modal');
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', 'Müşteri yorumu fotoğrafı');
        var panel = el('div', 'ots-home-review-modal__panel');
        var close = el('button', 'ots-home-review-modal__close', '×');
        close.type = 'button';
        close.setAttribute('aria-label', 'Fotoğrafı kapat');
        var large = el('img', 'ots-home-review-modal__image');
        large.src = image.original;
        large.alt = 'Müşteri yorumu fotoğrafı';
        panel.appendChild(large);
        overlay.appendChild(panel);
        overlay.appendChild(close);
        var previousOverflow = document.body.style.overflow;
        function dismiss() {
            document.removeEventListener('keydown', onKeydown);
            document.body.style.overflow = previousOverflow;
            overlay.remove();
            opener.focus();
        }
        function onKeydown(event) {
            if (event.key === 'Escape') dismiss();
            if (event.key === 'Tab') {
                event.preventDefault();
                close.focus();
            }
        }
        close.addEventListener('click', dismiss);
        overlay.addEventListener('click', function (event) {
            if (event.target === overlay) dismiss();
        });
        document.addEventListener('keydown', onKeydown);
        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';
        close.focus();
    }

    function filteredReviews() {
        var list = state.reviews.filter(function (review) {
            return !state.photosOnly || review.images.length > 0;
        }).slice();
        list.sort(function (a, b) {
            var dates = (reviewDateValue(b.date) || 0) - (reviewDateValue(a.date) || 0);
            if (state.sort === 'oldest') return -dates;
            if (state.sort === 'highest') return b.rate - a.rate || dates;
            if (state.sort === 'lowest') return a.rate - b.rate || dates;
            return dates;
        });
        return list;
    }

    function card(review) {
        var article = el('article', 'ots-review-card');
        var head = el('div', 'ots-review-head');
        var person = el('div', 'ots-review-person');
        var avatar = el('span', 'ots-review-avatar', initials(review.author));
        avatar.setAttribute('aria-hidden', 'true');
        var details = el('div');
        details.appendChild(el('strong', 'ots-review-author', review.author));
        if (review.date) details.appendChild(el('time', 'ots-review-date', formatReviewDate(review.date)));
        person.appendChild(avatar);
        person.appendChild(details);
        var rating = el('div', 'ots-review-rating');
        rating.setAttribute('aria-label', '5 üzerinden ' + review.rate + ' yıldız');
        var stars = el('span', 'ots-review-stars');
        stars.setAttribute('aria-hidden', 'true');
        appendReviewStars(stars, review.rate, 'ots-review-empty-star');
        rating.appendChild(stars);
        rating.appendChild(el('span', '', review.rate.toFixed(1)));
        head.appendChild(person);
        head.appendChild(rating);
        article.appendChild(head);
        article.appendChild(el('p', 'ots-review-text', review.text));
        if (review.images.length) {
            var gallery = el('div', 'ots-review-images');
            review.images.forEach(function (image, index) {
                var button = el('button');
                button.type = 'button';
                button.setAttribute('aria-label', 'Yorum fotoğrafını büyüt ' + (index + 1));
                var img = el('img');
                img.src = image.thumb;
                img.alt = 'Müşteri yorumu fotoğrafı ' + (index + 1);
                img.loading = 'lazy';
                button.appendChild(img);
                button.addEventListener('click', function () { showImage(image, button); });
                gallery.appendChild(button);
            });
            article.appendChild(gallery);
        }
        return article;
    }

    function updateMore(total) {
        var button = state.root.querySelector('.ots-review-more');
        var remaining = total - state.visible;
        button.hidden = remaining <= 0;
        button.querySelector('.ots-review-more-label').textContent =
            'Devamını Göster (' + remaining + ')';
    }

    function appendPage() {
        var list = filteredReviews();
        var grid = state.root.querySelector('.ots-review-grid');
        var end = Math.min(state.visible + (state.visible ? LOAD_SIZE : INITIAL_SIZE), list.length);
        for (var i = state.visible; i < end; i += 1) grid.appendChild(card(list[i]));
        state.visible = end;
        updateMore(list.length);
    }

    function resetList() {
        state.visible = 0;
        var grid = state.root.querySelector('.ots-review-grid');
        grid.replaceChildren();
        var empty = state.root.querySelector('.ots-review-message');
        var hasReviews = filteredReviews().length > 0;
        empty.hidden = hasReviews;
        if (!hasReviews) {
            empty.textContent = state.photosOnly ? 'Fotoğraflı yorum bulunamadı.' : 'Henüz yorum bulunamadı.';
        }
        appendPage();
    }

    function renderShell(root) {
        var intro = el('section', 'ots-review-intro');
        intro.setAttribute('aria-labelledby', 'ots-review-intro-title');
        var introCopy = el('div', 'ots-review-intro-copy');
        introCopy.appendChild(el('p', 'ots-review-eyebrow', 'ÖTS müşteri deneyimleri'));
        var title = el('h2', '', 'Konforu yaşayanlar anlatıyor.');
        title.id = 'ots-review-intro-title';
        introCopy.appendChild(title);
        introCopy.appendChild(el('p', 'ots-review-intro-desc',
            'ÖTS’i tercih eden müşterilerimizin Trendyol’da paylaştığı deneyimleri keşfedin.'));
        intro.appendChild(introCopy);
        root.appendChild(intro);
        var toolbar = el('div', 'ots-review-toolbar');
        var sort = el('select', 'ots-review-sort');
        sort.setAttribute('aria-label', 'Yorum sıralaması');
        [['newest', 'Sıralama'], ['newest', 'En yeni'], ['oldest', 'En eski'], ['highest', 'En yüksek puan'],
            ['lowest', 'En düşük puan']].forEach(function (item) {
            var option = el('option', '', item[1]);
            option.value = item[0];
            sort.appendChild(option);
        });
        sort.addEventListener('change', function () {
            state.sort = sort.value;
            resetList();
        });
        var photo = el('button', 'ots-review-photo');
        photo.type = 'button';
        photo.setAttribute('aria-pressed', 'false');
        photo.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h18a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V5a2 2 0 0 1 2-2Zm0 2v13l5-5 3 3 4-5 5 6V5H3Zm4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/></svg><span>Fotoğraflı</span>';
        photo.addEventListener('click', function () {
            state.photosOnly = !state.photosOnly;
            photo.setAttribute('aria-pressed', String(state.photosOnly));
            resetList();
        });
        toolbar.appendChild(sort);
        toolbar.appendChild(photo);
        root.appendChild(toolbar);
        var grid = el('div', 'ots-review-grid');
        grid.setAttribute('aria-live', 'polite');
        root.appendChild(grid);
        var message = el('p', 'ots-review-message', 'Yorumlar yükleniyor...');
        message.setAttribute('role', 'status');
        root.appendChild(message);
        var more = el('button', 'ots-review-more');
        more.type = 'button';
        more.hidden = true;
        more.appendChild(el('span', 'ots-review-more-label'));
        more.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg>');
        more.addEventListener('click', appendPage);
        root.appendChild(more);
    }

    function mount() {
        var root = document.querySelector(SELECTOR);
        if (!root || root.getAttribute('data-ots-home-reviews') === 'ready') return false;
        root.setAttribute('data-ots-home-reviews', 'ready');
        root.classList.add('ots-home-reviews');
        root.setAttribute('aria-label', 'Müşteri yorumları');
        state.root = root;
        injectStyles();
        root.replaceChildren();
        renderShell(root);
        var url = root.getAttribute('data-reviews-url') || DEFAULT_URL;
        var type = root.getAttribute('data-review-type') === 'product' ? 'product' : 'store';
        fetch(url, { cache: 'no-cache' }).then(function (response) {
            if (!response.ok) throw new Error('Yorum isteği başarısız');
            return response.json();
        }).then(function (data) {
            var raw = data && data[type] && data[type].reviews;
            if (!Array.isArray(raw)) throw new Error('Yorum verisi geçersiz');
            state.reviews = prepareReviews(raw);
            resetList();
        }).catch(function () {
            var message = root.querySelector('.ots-review-message');
            message.textContent = 'Yorumlar şu anda yüklenemedi. Lütfen daha sonra tekrar deneyin.';
            message.hidden = false;
        });
        return true;
    }

    function init() {
        if (mount() || !document.documentElement || !window.MutationObserver) return;
        var observer = new MutationObserver(function () {
            if (mount()) observer.disconnect();
        });
        observer.observe(document.documentElement, { childList: true, subtree: true });
        window.setTimeout(function () { observer.disconnect(); }, 15000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
}());
