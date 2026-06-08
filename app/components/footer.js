window.Footer = {
  render: function(config) {
    return '\n      <footer class="site-footer">\n        <div class="footer-inner">\n          <p><strong>' + AppUtils.safe(config.siteTitle) + '</strong> &bull; Arsip Kebijakan Publik.</p>\n          <p>Dioperasikan tanpa backend, data diambil dari JSON. Desain berbasis portal arsip dan publikasi.</p>\n        </div>\n      </footer>\n    ';
  }
};
