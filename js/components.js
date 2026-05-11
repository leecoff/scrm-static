var UI = {
  toast: function(message, type, duration) {
    type = type || 'info'; duration = duration || 3500;
    var c = document.getElementById('toastContainer');
    var el = document.createElement('div');
    el.className = 'toast toast-' + type;
    el.innerHTML = '<span>' + message + '</span>';
    c.appendChild(el);
    setTimeout(function() { el.classList.add('hiding'); setTimeout(function() { el.remove(); }, 200); }, duration);
  },

  modal: function(title, bodyHTML, footerHTML, options) {
    options = options || {};
    var c = document.getElementById('modalContainer');
    var overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = '<div class="modal" style="max-width:' + (options.width || '560px') + '"><div class="modal-header"><h3>' + title + '</h3><button class="modal-close">&times;</button></div><div class="modal-body">' + bodyHTML + '</div><div class="modal-footer">' + (footerHTML || '') + '</div></div>';
    c.appendChild(overlay);
    var close = function() { overlay.classList.add('closing'); setTimeout(function() { overlay.remove(); }, 200); };
    overlay.querySelector('.modal-close').addEventListener('click', close);
    if (options.closeOnOverlay !== false) { overlay.addEventListener('click', function(e) { if (e.target === overlay) close(); }); }
    return { overlay: overlay, close: close };
  },

  buildFilters: function(config, containerSelector) {
    var c = document.querySelector(containerSelector); if (!c) return;
    var h = '<div class="filter-card"><div class="filter-row">';
    config.forEach(function(f) {
      h += '<div class="filter-item">';
      h += '<label class="filter-label">' + f.label + '</label>';
      if (f.type === 'select') {
        h += '<select class="form-select filter-select" name="' + f.name + '"><option value="">' + (f.placeholder || '全部') + '</option>';
        (f.options || []).forEach(function(o) { h += '<option value="' + o.value + '">' + o.label + '</option>'; });
        h += '</select>';
      } else if (f.type === 'date-range') {
        h += '<div class="filter-date-range"><input type="date" class="form-input filter-input" name="' + f.name + '_start" placeholder="开始日期"><span class="date-sep">至</span><input type="date" class="form-input filter-input" name="' + f.name + '_end" placeholder="结束日期"></div>';
      } else {
        h += '<div class="filter-input-wrap"><svg class="filter-input-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg><input type="' + (f.type || 'text') + '" class="form-input filter-input filter-input-has-icon" name="' + f.name + '" placeholder="' + (f.placeholder || '') + '"></div>';
      }
      h += '</div>';
    });
    h += '<div class="filter-item filter-actions"><label class="filter-label">&nbsp;</label><div class="filter-btn-group"><button class="btn btn-primary btn-filter" onclick="if(window.doFilter)window.doFilter()"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>查询</button><button class="btn btn-secondary btn-filter" onclick="if(window.doReset)window.doReset()"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>重置</button></div></div>';
    h += '</div></div>';
    c.innerHTML = h;
  },

  buildTable: function(config, data, containerSelector) {
    var c = document.querySelector(containerSelector); if (!c) return;
    var h = '<div class="table-wrap"><table class="data-table"><thead><tr>';
    if (config.selectable) h += '<th style="width:40px"><input type="checkbox" class="select-all"></th>';
    config.columns.forEach(function(col) { h += '<th style="' + (col.width ? 'width:' + col.width : '') + '">' + col.title + '</th>'; });
    h += '</tr></thead><tbody>';
    data.forEach(function(row, i) {
      h += '<tr>';
      if (config.selectable) h += '<td><input type="checkbox" value="' + i + '"></td>';
      config.columns.forEach(function(col) { h += '<td>' + (col.render ? col.render(row, i) : (row[col.key] || '')) + '</td>'; });
      h += '</tr>';
    });
    h += '</tbody></table></div><div class="pagination"><span class="result-count">共 ' + data.length + ' 条</span></div>';
    c.innerHTML = h;
  },

  buildTabs: function(tabs, activeIndex, containerSelector) {
    var c = document.querySelector(containerSelector); if (!c) return;
    var h = '<div class="tabs">';
    tabs.forEach(function(tab, i) { h += '<button class="tab' + (i === activeIndex ? ' active' : '') + '" data-tab="' + i + '">' + tab.label + '</button>'; });
    h += '</div><div class="tab-content" id="tabContent"></div>';
    c.innerHTML = h;
    c.querySelectorAll('.tab').forEach(function(tab) {
      tab.addEventListener('click', function() {
        c.querySelectorAll('.tab').forEach(function(t) { t.classList.remove('active'); });
        this.classList.add('active');
        var idx = parseInt(this.getAttribute('data-tab'));
        if (tabs[idx] && tabs[idx].onActivate) tabs[idx].onActivate();
      });
    });
    if (tabs[activeIndex] && tabs[activeIndex].onActivate) tabs[activeIndex].onActivate();
  },

  buildSteps: function(steps, activeIndex) {
    var container = document.createElement('div');
    container.className = 'steps';
    var h = '';
    steps.forEach(function(title, i) {
      var state = i < activeIndex ? 'completed' : (i === activeIndex ? 'active' : 'pending');
      var circleContent = i < activeIndex
        ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>'
        : (i + 1);
      h += '<div class="step-item ' + state + '">';
      h += '<div class="step-circle ' + state + '">' + circleContent + '</div>';
      h += '<span class="step-title">' + title + '</span>';
      h += '</div>';
      if (i < steps.length - 1) {
        var lineState = i < activeIndex ? 'completed' : 'pending';
        h += '<div class="step-line ' + lineState + '"></div>';
      }
    });
    container.innerHTML = h;
    return container;
  }
};
