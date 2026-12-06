(function () {
  var pages = [
    { href: 'neufire-lucky-infinite-route.html', label: '放学地图' },
    { href: 'neufire-learning-dungeon.html', label: '学习副本' },
    { href: 'neufire-buddy-space.html', label: '我的搭子' },
    { href: 'neufire-learning-profile.html', label: '学习画像' },
    { href: 'neufire-message-center.html', label: '消息中心' },
    { href: 'neufire-assistant.html', label: 'AI 助手' },
    { href: 'neufire-profile-center.html', label: '个人中心' }
  ];
  var current = decodeURIComponent((location.pathname.split('/').pop() || 'neufire-lucky-infinite-route.html'));

  var house = document.createElement('button');
  house.type = 'button';
  house.className = 'hn-house';
  house.setAttribute('aria-label', '打开导航');
  house.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true">' +
    '<path d="M4.5 15.5L16 5.5l11.5 10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M7.5 14v12h17V14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M13 26v-7h6v7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>' +
    '</svg><span>导航</span>';

  var mask = document.createElement('div');
  mask.className = 'hn-mask';

  var drawer = document.createElement('aside');
  drawer.className = 'hn-drawer';
  drawer.innerHTML = '<div class="hn-head">' +
    '<div class="hn-logo">N</div>' +
    '<div class="hn-brand"><b>NeuMeta</b><small>WITH LUCKY · 手账地图</small></div>' +
    '<button class="hn-close" type="button" aria-label="关闭">×</button>' +
    '</div><div class="hn-sec">页面导航</div>';

  var links = document.createElement('nav');
  links.className = 'hn-links';
  pages.forEach(function (p) {
    var a = document.createElement('a');
    a.className = 'hn-link' + (p.href === current ? ' hn-current' : '');
    a.href = p.href;
    a.innerHTML = '<i></i>' + p.label;
    links.appendChild(a);
  });
  drawer.appendChild(links);

  var foot = document.createElement('div');
  foot.className = 'hn-foot';
  foot.textContent = "LUCKY'S MAP · 隐藏页眉 · 手账导航";
  drawer.appendChild(foot);

  function setOpen(open) {
    drawer.classList.toggle('hn-show', open);
    mask.classList.toggle('hn-show', open);
    house.classList.toggle('hn-on', open);
  }
  house.addEventListener('click', function () { setOpen(!drawer.classList.contains('hn-show')); });
  mask.addEventListener('click', function () { setOpen(false); });
  drawer.querySelector('.hn-close').addEventListener('click', function () { setOpen(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });

  document.body.classList.add('hn-active');
  document.body.appendChild(house);
  document.body.appendChild(mask);
  document.body.appendChild(drawer);
})();
