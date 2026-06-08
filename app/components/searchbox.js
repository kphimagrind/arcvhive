window.Searchbox = {
  render: function(query) {
    var value = AppUtils.safe(query || '');
    return '\n      <form class="search-panel" action="' + AppUtils.resolveLink('pages/search.html') + '" method="get">\n        <input class="search-input" type="search" name="q" value="' + value + '" placeholder="Cari artikel, dokumen, atau SIPETRA..." aria-label="Pencarian">\n        <button class="search-button" type="submit">Cari</button>\n      </form>\n    ';
  }
};
