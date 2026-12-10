/*
 * ÖTS İÇ GİYİM - ÜRÜN DETAYI TRENDYOL YORUMLARI (YÖNLENDİRİCİ)
 *
 * Bu dosyanın asıl kodu urundetay.js Bölüm 15'e taşındı; kod tekrarını önlemek
 * için burada ikinci bir kopya tutulmaz.
 *
 * Bu dosya bir sayfada hâlâ çağrılıyorsa:
 *  - urundetay.js zaten yüklendiyse hiçbir şey yapmaz (yorumlar oradan gelir);
 *  - ürün detay sayfasındaysa ve urundetay.js yüklenmediyse onu yükler.
 * Ürün detayı dışındaki sayfalarda hiçbir şey yapmaz.
 */
(function () {
    'use strict';

    var SOURCE_URL = 'https://cdn.jsdelivr.net/gh/tayyipemre/Ots-Ticimax-Tasarim@master/urundetay.min.js';

    function isProductPage() {
        return !!(window.productDetailModel || document.querySelector('#divUrunOzellikAlani'));
    }

    function alreadyRequested() {
        return window.__otsUrunDetayLoaded ||
            document.querySelector('script[src*="/urundetay.min.js"], script[src*="/urundetay.js"]');
    }

    function load() {
        if (alreadyRequested() || !isProductPage()) return;
        var script = document.createElement('script');
        script.src = SOURCE_URL;
        script.defer = true;
        document.head.appendChild(script);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', load, { once: true });
    } else {
        load();
    }
}());
