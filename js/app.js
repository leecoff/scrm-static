var NAV_TREE = [
  { title: '项目说明', expanded: true, items: [
    { hash: 'dashboard', label: '仪表盘', file: 'dashboard.html' }
  ]},
  { title: '企微营销', expanded: true, items: [
    { hash: 'account-list', label: '企微号管理', file: 'account-list.html' },
    { hash: 'friend-list', label: '企微好友管理', file: 'friend-list.html' },
    { hash: 'mass-task', label: '客户触达', file: 'mass-task.html' },
    { hash: 'ai-role', label: 'AI角色设置', file: 'ai-role.html' }
  ]},
  { title: '微信营销', expanded: false, items: [
    { hash: 'moments', label: '朋友圈营销', file: 'placeholder.html' },
    { hash: 'user-mgmt', label: '用户管理', file: 'placeholder.html' },
    { hash: 'org-task', label: '组织任务管理', file: 'placeholder.html' },
    { hash: 'meeting-query', label: '参会到款关联查询', file: 'placeholder.html' },
    { hash: 'data-stats', label: '数据统计', file: 'placeholder.html' }
  ]},
  { title: '物料中心', expanded: false, items: [
    { hash: 'qa-settings', label: '问答设置', file: 'placeholder.html' },
    { hash: 'material-mgmt', label: '物料管理', file: 'placeholder.html' },
    { hash: 'welcome-config', label: '由创欢迎语配置', file: 'placeholder.html' },
    { hash: 'qa-private', label: '问答设置(私域)', file: 'placeholder.html' },
    { hash: 'material-private', label: '物料管理(私域)', file: 'placeholder.html' }
  ]},
  { title: '企微官方数据同步', expanded: false, items: [
    { hash: 'wechat-friends', label: '企微好友管理', file: 'wechat-friends.html' },
    { hash: 'tag-list', label: '企微标签管理', file: 'tag-list.html' },
    { hash: 'employee-list', label: '企微员工管理', file: 'employee-list.html' }
  ]}
];

NAV_TREE.forEach(function(group) {
  group.items.forEach(function(item) { Router.on(item.hash, item.file); });
});

function renderSidebar() {
  var nav = document.getElementById('sidebarNav'), html = '';
  NAV_TREE.forEach(function(group) {
    var cls = group.expanded ? '' : 'collapsed';
    html += '<div class="nav-group ' + cls + '">';
    html += '<div class="nav-group-title">' + group.title + '<span class="arrow">▼</span></div>';
    html += '<div class="nav-sub">';
    group.items.forEach(function(item) {
      var badge = item.file === 'placeholder.html' ? '<span class="badge">规划</span>' : '';
      html += '<a class="nav-item" data-hash="' + item.hash + '" href="#' + item.hash + '">' + item.label + badge + '</a>';
    });
    html += '</div></div>';
  });
  nav.innerHTML = html;
  nav.querySelectorAll('.nav-group-title').forEach(function(title) {
    title.addEventListener('click', function() { this.parentElement.classList.toggle('collapsed'); });
  });
}

document.addEventListener('DOMContentLoaded', function() {
  renderSidebar();
  Router.init();
});
