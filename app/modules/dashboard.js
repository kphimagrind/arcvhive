window.Dashboard = {
  init: async function(config) {
    var artikel = await ArtikelService.getAll();
    var dokumen = await DokumenService.getAll();
    var sipetra = await SipetraService.getAll();
    var featured = artikel.slice(0, 4);
    var docs = dokumen.slice(0, 3);
    var sheets = sipetra.slice(0, 3);
    var categoryLinks = (config.categories || []).map(function(item) {
      return '<a class="category-pill" href="' + AppUtils.resolveLink('pages/kategori.html?slug=' + item.slug) + '">' + AppUtils.safe(item.name) + '</a>';
    }).join('');
    var html = Hero.render(config) +
      Searchbox.render('') +
      '<section class="content-panel animate-fade">' +
        '<div class="section-header"><h2>Artikel Terbaru</h2><p>Koleksi artikel informatif untuk kebijakan publik.</p></div>' +
        '<div class="grid-list">' + featured.map(function(item) { return Templates.cardArtikel(item); }).join('') + '</div>' +
      '</section>' +
      '<section class="content-panel animate-fade">' +
        '<div class="section-header"><h2>Dokumen Terbaru</h2><p>PDF terbaru yang masuk ke arsip kebijakan.</p></div>' +
        '<div class="grid-list">' + docs.map(function(item) { return Templates.cardDokumen(item); }).join('') + '</div>' +
      '</section>' +
      '<section class="content-panel animate-fade">' +
        '<div class="section-header"><h2>SIPETRA Terbaru</h2><p>Data spreadsheet yang terekam dalam sistem.</p></div>' +
        '<div class="grid-list">' + sheets.map(function(item) { return Templates.cardSipetra(item); }).join('') + '</div>' +
      '</section>' +
      '<section class="content-panel animate-fade">' +
        '<div class="section-header"><h2>Kategori Cepat</h2><p>Pilih kategori untuk mempersempit pencarian.</p></div>' +
        '<div class="category-row">' + categoryLinks + '</div>' +
      '</section>';
    document.getElementById('page-content').innerHTML = html;
  }
};
