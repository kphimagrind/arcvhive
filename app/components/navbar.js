window.Navbar = {
  render: function(config) {
    var menu = config.menu || [];
    var social = config.social || [];
    return '\n      <header class="site-header">\n        <div class="header-top">\n          <div class="brand">\n            <a href="' + AppUtils.resolveLink('index.html') + '">\n              <strong>' + AppUtils.safe(config.siteTitle) + '</strong>\n              <span>' + AppUtils.safe(config.siteDescription) + '</span>\n            </a>\n          </div>\n          <div class="social-inline">\n            ' + social.map(function(item) {
              return '<a class="social-link" href="' + item.href + '" target="_blank" rel="noreferrer">' + AppUtils.safe(item.label) + '</a>';
            }).join('') + '\n          </div>\n        </div>\n        <nav class="site-nav">\n          <ul class="nav-list">\n            ' + menu.map(function(item) {
              return '<li><a href="' + AppUtils.resolveLink(item.href) + '">' + AppUtils.safe(item.label) + '</a></li>';
            }).join('') + '\n          </ul>\n        </nav>\n      </header>\n    ';
  }
};
