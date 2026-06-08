window.Templates = window.Templates || {};
window.Templates.cardSipetra = function(item) {
  return '\n    <article class="card card-sipetra animate-fade">\n      <a class="card-link" href="' + AppUtils.resolveLink('pages/sipetra.html?id=' + encodeURIComponent(item.id)) + '">\n        <div class="card-body">\n          <span class="card-tag sheet">SIPETRA</span>\n          <h3>' + AppUtils.safe(item.title) + '</h3>\n          <p>' + AppUtils.safe(item.category) + '</p>\n        </div>\n      </a>\n    </article>\n  ';
};
