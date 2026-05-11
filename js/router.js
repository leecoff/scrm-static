const Router = {
  currentPage: null,
  routes: {},
  basePath: './pages/',

  on(hash, file) { this.routes[hash] = file; },

  navigate(hash) {
    if (location.hash.substring(1) !== hash) { location.hash = hash; }
    else { this.loadPage(hash); }
  },

  async loadPage(hash) {
    var contentEl = document.getElementById('mainContent');
    var file = this.routes[hash];
    if (!file || this.currentPage === hash) return;
    this.currentPage = hash;
    contentEl.innerHTML = '<div class="page-loading">加载中...</div>';
    try {
      var resp = await fetch(this.basePath + file + '?_t=' + Date.now());
      if (!resp.ok) throw new Error('Page not found');
      var html = await resp.text();
      // Extract scripts before setting innerHTML
      var scripts = [];
      var div = document.createElement('div');
      div.innerHTML = html;
      var scriptEls = div.querySelectorAll('script');
      scriptEls.forEach(function(el) {
        scripts.push(el.textContent);
        el.remove();
      });
      contentEl.innerHTML = div.innerHTML;
      // Execute scripts by creating new script elements
      scripts.forEach(function(code) {
        var s = document.createElement('script');
        s.textContent = code;
        contentEl.appendChild(s);
      });
      this.updateActiveNav(hash);
      if (typeof window.onPageLoad === 'function') { window.onPageLoad(hash); }
    } catch (e) {
      contentEl.innerHTML = '<div class="page-error"><h3>页面加载失败</h3><p>' + e.message + '</p></div>';
    }
  },

  updateActiveNav: function(hash) {
    document.querySelectorAll('.nav-item').forEach(function(el) {
      var h = el.getAttribute('data-hash');
      el.classList.toggle('active', h === hash);
      if (h === hash) { var g = el.closest('.nav-group'); if (g) g.classList.remove('collapsed'); }
    });
  },

  init: function() {
    var self = this;
    window.addEventListener('hashchange', function() { self.loadPage(location.hash.substring(1) || 'dashboard'); });
    self.loadPage(location.hash.substring(1) || 'dashboard');
  }
};
