/*
 * ÖTS İÇ GİYİM - ESKİ ADRES YÖNLENDİRİCİSİ (ots-ana-sayfa-yorumlari.js)
 *
 * Ana sayfa müşteri yorumları artık anasayfa.js içindedir. Bu dosya yalnızca panelde
 * hâlâ eski adres duruyorsa anasayfa.min.js'i bir kez yükler; panelde
 * anasayfa.min.js etiketine geçildikten sonra silinebilir.
 */
(function () {
    'use strict';

    if (window.__otsAnasayfaLoaded || window.__otsAnasayfaRequested) return;
    if (document.querySelector('script[src*="/Ots-Ticimax-Tasarim@"][src*="/anasayfa."]')) return;
    window.__otsAnasayfaRequested = true;

    var script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/gh/tayyipemre/Ots-Ticimax-Tasarim@master/anasayfa.min.js';
    script.defer = true;
    (document.head || document.documentElement).appendChild(script);
}());
