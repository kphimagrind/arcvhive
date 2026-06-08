window.Templates = window.Templates || {};
window.Templates.cardDokumen = function(item) {
  return '\n    <article class="card card-dokumen animate-fade">\n      <a class="card-link" href="' + AppUtils.resolveLink('pages/viewer.html?id=' + encodeURIComponent(item.id)) + '">\n        <div class="card-body">\n          <span class="card-tag doc">PDF</span>\n          <h3>' + AppUtils.safe(item.title) + '</h3>\n          <p>' + AppUtils.safe(item.category) + ' · ' + AppUtils.formatDate(item.date) + '</p>\n        </div>\n      </a>\n    </article>\n  ';
};
