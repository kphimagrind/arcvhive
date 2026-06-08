window.Hero = {
  render: function(config) {
    var hero = config.hero || {};
    var title = AppUtils.safe(hero.title || config.siteTitle);
    var subtitle = AppUtils.safe(hero.subtitle || config.siteDescription);
    var actions = (hero.cta || []).map(function(link) {
      return '<a class="button button-primary" href="' + AppUtils.resolveLink(link.href) + '">' + AppUtils.safe(link.label) + '</a>';
    }).join('');
    return '\n      <section class="hero hero-archive animate-fade">\n        <div class="hero-copy">\n          <span class="eyebrow">Arsip Kebijakan Publik</span>\n          <h1>' + title + '</h1>\n          <p>' + subtitle + '</p>\n          <div class="hero-actions">' + actions + '</div>\n        </div>\n        <div class="hero-visual">\n          <div class="hero-card">\n            <span>Portal Informasi</span>\n            <p>Temukan artikel, dokumen, dan data SIPETRA organisasi di satu tempat.</p>\n          </div>\n        </div>\n      </section>\n    ';
  }
};
