/* 한끼백반 — 대문 → 지도·목록 → 상세 바텀시트 */
(function () {
  'use strict';

  var D = window.BAEKBAN;
  var places = D.places;
  var TELS = { 'jungang-lib': '031-705-0547', 'assembly-lib': '02-6788-4255', 'seohyeon-lib': '031-729-8700' };

  var state = {
    region: 'all',
    price: null,     // null | 6000 | 7000
    cat: null,       // null | public | staff | local
    openOnly: false,
    pos: null,       // {lat,lng}
    anchorName: '서현역',
    sel: null
  };

  var $ = function (id) { return document.getElementById(id); };
  var map = null, layer = null, markerById = {};

  /* ---------- 유틸 ---------- */
  function won(n) { return n.toLocaleString('ko-KR'); }
  function km(lat, lng) {
    var a = state.pos || D.base;
    var R = 6371, dLat = (lat - a.lat) * Math.PI / 180, dLng = (lng - a.lng) * Math.PI / 180;
    var la1 = a.lat * Math.PI / 180, la2 = lat * Math.PI / 180;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  function distText(kmv) {
    if (kmv < 1) return Math.round(kmv * 1000) + 'm';
    if (kmv < 100) return kmv.toFixed(kmv < 10 ? 1 : 0) + 'km';
    return Math.round(kmv) + 'km';
  }
  function catKey(p) {
    if (p.cat === '직원식당') return 'staff';
    if (p.cat.indexOf('동네') === 0) return 'local';
    return 'public';
  }
  function nowMin() { var d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
  function isOpenNow(p) {
    if (p.hoursUnknown || !p.lunch || !p.days || !p.days.length) return null;
    var d = new Date();
    if (p.days.indexOf(d.getDay()) === -1) return false;
    var m = nowMin();
    if (p.lunch[0] === 0 && p.lunch[1] >= 1439) return true;
    return m >= p.lunch[0] && m <= p.lunch[1];
  }
  function openText(p) {
    var o = isOpenNow(p);
    if (o === null) return '<span class="badge">영업시간 미확인</span>';
    return o ? '<span class="badge open">지금 식사가능</span>'
      : '<span class="badge closed">지금은 식사시간 아님</span>';
  }
  function match(p) {
    if (state.region !== 'all' && p.region !== state.region) return false;
    if (state.price && p.price > state.price) return false;
    if (state.cat && catKey(p) !== state.cat) return false;
    if (state.openOnly && isOpenNow(p) !== true) return false;
    return true;
  }
  function list() {
    return places.filter(match).map(function (p) {
      return { p: p, d: km(p.lat, p.lng) };
    }).sort(function (a, b) { return a.d - b.d; });
  }
  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'toast';
      t.style.cssText = 'position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:2000;' +
        'background:rgba(30,22,14,.9);color:#fff;font-size:13.5px;padding:11px 16px;border-radius:999px;' +
        'max-width:88vw;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.25);transition:opacity .25s';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = '1';
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.style.opacity = '0'; }, 2600);
  }

  /* ---------- 대문 ---------- */
  function renderWelcome() {
    $('stPlaces').textContent = places.length;
    $('wUpdated').textContent = D.updated.replace(/-/g, '.') + ' 기준';
    var wrap = $('wRegions');
    wrap.innerHTML = '';
    D.regions.filter(function (r) { return r.id !== 'all'; }).forEach(function (r) {
      var n = places.filter(function (p) { return p.region === r.id; }).length;
      var b = document.createElement('button');
      b.innerHTML = r.name + '<span class="cnt">' + n + '</span>';
      b.addEventListener('click', function () { enter(r.id); });
      wrap.appendChild(b);
    });
  }

  function enter(regionId) {
    state.region = regionId || 'all';
    $('welcome').hidden = true;
    $('app').hidden = false;
    window.scrollTo(0, 0);
    renderTabs();
    ensureMap();
    applyAll(false);
    if (history.replaceState) history.replaceState(null, '', '#' + state.region);
  }

  function renderTabs() {
    var tabs = $('tabs');
    tabs.innerHTML = '';
    D.regions.forEach(function (r) {
      var n = r.id === 'all' ? places.length : places.filter(function (p) { return p.region === r.id; }).length;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = state.region === r.id ? 'on' : '';
      b.textContent = r.name + ' ' + n;
      b.addEventListener('click', function () {
        state.region = r.id;
        renderTabs();
        applyAll(true);
        if (history.replaceState) history.replaceState(null, '', '#' + r.id);
      });
      tabs.appendChild(b);
    });
  }

  /* ---------- 지도 ---------- */
  function ensureMap() {
    if (map) return;
    map = L.map('map', { zoomControl: false, attributionControl: true, scrollWheelZoom: true });
    map.attributionControl.setPosition('bottomleft');
    map.setView([D.base.lat, D.base.lng], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap'
    }).addTo(map);
    layer = L.layerGroup().addTo(map);
    setTimeout(function () { map.invalidateSize(); }, 120);
  }

  function pinHtml(p, sel) {
    var label = won(p.price);
    var cls = 'price-pin' + (p.price <= 6000 ? ' cheap' : '') + (sel ? ' sel' : '');
    return '<div class="' + cls + '">' + label + '</div>';
  }

  function renderMarkers(rows) {
    if (!layer) return;
    layer.clearLayers();
    markerById = {};
    rows.forEach(function (r) {
      var p = r.p;
      var icon = L.divIcon({
        className: '', html: pinHtml(p, state.sel === p.id),
        iconSize: [46, 22], iconAnchor: [23, 11]
      });
      var m = L.marker([p.lat, p.lng], { icon: icon, title: p.name, keyboard: true })
        .on('click', function () { select(p, false); });
      m.addTo(layer);
      markerById[p.id] = m;
    });
  }

  function refreshPin(p) {
    var m = markerById[p.id];
    if (!m) return;
    m.setIcon(L.divIcon({ className: '', html: pinHtml(p, true), iconSize: [46, 22], iconAnchor: [23, 11] }));
  }
  function resetPins(rows) {
    rows.forEach(function (r) {
      var m = markerById[r.p.id];
      if (!m) return;
      m.setIcon(L.divIcon({ className: '', html: pinHtml(r.p, false), iconSize: [46, 22], iconAnchor: [23, 11] }));
    });
  }

  function focusRegion() {
    if (!map) return;
    if (state.region === 'all') {
      var rows = list();
      if (!rows.length) return;
      var bounds = L.latLngBounds(rows.map(function (r) { return [r.p.lat, r.p.lng]; }));
      map.fitBounds(bounds.pad(0.12), { maxZoom: 13 });
      return;
    }
    var r = D.regions.filter(function (x) { return x.id === state.region; })[0];
    if (r && r.center) map.setView(r.center, r.zoom || 11);
  }

  /* ---------- 목록 ---------- */
  function renderList() {
    var rows = list();
    $('listCount').textContent = rows.length + '곳';
    $('headCount').textContent = rows.length + '곳';
    var ul = $('list');
    ul.innerHTML = '';
    if (!rows.length) {
      ul.innerHTML = '<li class="card" style="display:block;text-align:center;color:#7C6A56;font-size:14.5px">' +
        '조건에 맞는 백반집이 없습니다.<br>필터를 하나 풀어 보세요.</li>';
    }
    rows.forEach(function (r) {
      var p = r.p;
      var li = document.createElement('li');
      li.className = 'card' + (state.sel === p.id ? ' sel' : '');
      li.setAttribute('role', 'button');
      li.tabIndex = 0;
      li.innerHTML =
        '<div class="card-left">' +
          '<div class="card-price">' + won(p.price) + '<span class="won">원</span></div>' +
          '<div class="card-dist">' + distText(r.d) + '</div>' +
        '</div>' +
        '<div class="card-main">' +
          '<div class="card-name">' + p.name + '</div>' +
          '<div class="card-sub">' + p.sub + '</div>' +
          '<div class="badges">' +
            '<span class="badge ' + catKey(p) + '">' + p.cat + '</span>' +
            (p.confirmed ? '<span class="badge lib">공식 확인</span>' : '') +
            openText(p) +
          '</div>' +
          '<div class="card-line"><span class="k">반찬</span><span class="v">' + p.banchan + '</span></div>' +
          '<div class="card-line"><span class="k">입장</span><span class="v">' + p.external + '</span></div>' +
          '<div class="card-line"><span class="k">휴무</span><span class="v">' + p.closed + '</span></div>' +
        '</div>';
      function go() { select(p, true); }
      li.addEventListener('click', go);
      li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      ul.appendChild(li);
    });
  }

  function applyAll(fit) {
    var rows = list();
    renderList();
    if (!map) return;
    renderMarkers(rows);
    if (fit) focusRegion();
    else focusRegion();
    $('headSub').textContent = state.anchorName + ' 기준 가까운 순';
    document.querySelectorAll('#filters .chip').forEach(function (c) {
      var f = c.dataset.f, v = c.dataset.v;
      var on = (f === 'price' && String(state.price) === v) ||
        (f === 'cat' && state.cat === v) ||
        (f === 'open' && state.openOnly);
      c.classList.toggle('on', !!on);
    });
  }

  /* ---------- 상세 시트 ---------- */
  function select(p, fromList) {
    resetPins(list());
    state.sel = p.id;
    refreshPin(p);
    renderList();
    openSheet(p);
    if (fromList && map) map.panTo([p.lat, p.lng], { animate: true });
    document.querySelectorAll('.card').forEach(function (c) {
      if (c.textContent.indexOf(p.name) === 0 || c.querySelector('.card-name') && c.querySelector('.card-name').textContent === p.name) {
        c.classList.add('sel');
      }
    });
  }

  function menuRows(p) {
    return p.menus.map(function (m) {
      return '<div class="menu-row"><span>' + m.n + '</span><b>' + won(m.p) + '원</b></div>';
    }).join('');
  }

  function openSheet(p) {
    var naver = 'https://map.naver.com/p/search/' + encodeURIComponent(p.name + ' ' + p.addr);
    var kakao = 'https://map.kakao.com/link/to/' + encodeURIComponent(p.name) + ',' + p.lat + ',' + p.lng;
    var tel = TELS[p.id];
    var html =
      '<div class="sh-top"><div>' +
        '<span class="sh-cat">' + p.cat + '</span>' +
        '<h2 class="sh-title">' + p.name + '</h2>' +
        '<div class="sh-sub">' + p.sub + ' · ' + distText(km(p.lat, p.lng)) + '</div>' +
      '</div><button class="sh-close" id="shClose" aria-label="닫기">✕</button></div>' +

      '<div class="sh-price">' +
        '<div class="now"><b>' + won(p.price) + '원</b><span>' + (p.confirmed ? '1식 기준 · 4찬+국' : '대표 메뉴 기준 · 구성 확인 필요') + '</span></div>' +
        menuRows(p) +
      '</div>' +

      '<div class="sec"><h3>반찬 · 건강 구성</h3><div class="panel">' +
        '<div class="kv"><span class="k">구성</span><span class="v">' + p.banchan + '</span></div>' +
        '<div class="kv"><span class="k">밥</span><span class="v">' + p.rice + '</span></div>' +
        '<div class="chips" style="margin-top:8px">' +
          p.tags.map(function (t) { return '<span class="tag">' + t + '</span>'; }).join('') +
        '</div>' +
      '</div></div>' +

      '<div class="sec"><h3>이용 안내</h3><div class="panel">' +
        '<div class="kv"><span class="k">운영시간</span><span class="v">' + p.hours + '</span></div>' +
        '<div class="kv"><span class="k">외부인</span><span class="v strong">' + p.external + '</span></div>' +
        '<div class="kv"><span class="k">정기 휴무</span><span class="v">' + p.closed + '</span></div>' +
        '<div class="kv"><span class="k">결제</span><span class="v">' + p.pay + '</span></div>' +
        '<div class="kv"><span class="k">주차</span><span class="v">' + p.parking + '</span></div>' +
      '</div></div>' +

      '<div class="sec"><h3>위치</h3><div class="panel">' +
        '<div class="kv"><span class="k">주소</span><span class="v">' + p.addr + '</span></div>' +
        (p.confirmed
          ? '<div class="kv"><span class="k">확인</span><span class="v">공식 안내로 확인 (2026-12)</span></div>'
          : '<div class="kv"><span class="k">확인</span><span class="v">공개 정보 기준 · 방문 전 확인 권장</span></div>') +
        (p.src ? '<div class="kv"><span class="k">출처</span><span class="v">' + p.src + '</span></div>' : '') +
        (p.src ? '<div class="kv"><span class="k">출처</span><span class="v">' + p.src + '</span></div>' : '') +
        (p.src ? '<div class="kv"><span class="k">출처</span><span class="v">' + p.src + '</span></div>' : '') +
      '</div></div>' +

      (p.note ? '<div class="sh-note">💡 ' + p.note + '</div>' : '') +

      '<div class="sh-actions">' +
        '<a class="btn-naver" href="' + naver + '" target="_blank" rel="noopener">네이버지도</a>' +
        '<a class="btn-kakao" href="' + kakao + '" target="_blank" rel="noopener">카카오맵 길찾기</a>' +
      '</div>' +
      '<div class="sh-actions2">' +
        '<button id="shCopy">주소 복사</button>' +
        (tel ? '<a href="tel:' + tel.replace(/-/g, '') + '">전화 ' + tel + '</a>' : '') +
        '<button id="shMap">지도에서 보기</button>' +
      '</div>' +
      '<p class="verified">가격·운영시간은 2026년 12월 기준 공개 정보이며, 기관·가게 사정으로 바뀔 수 있습니다. <a href="about.html">데이터 출처와 확인 방법</a></p>';

    var body = $('sheetBody');
    body.innerHTML = html;
    $('sheet').hidden = false;
    $('scrim').hidden = false;
    body.scrollTop = 0;
    document.body.style.overflow = 'hidden';

    $('shClose').addEventListener('click', closeSheet);
    var copy = $('shCopy');
    if (copy) copy.addEventListener('click', function () {
      var t = p.addr;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(t).then(function () { toast('주소를 복사했습니다'); },
          function () { toast('복사가 막혔습니다. 길게 눌러 복사하세요'); });
      } else { toast('주소: ' + t); }
    });
    var mb = $('shMap');
    if (mb) mb.addEventListener('click', function () {
      closeSheet();
      $('app').hidden = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (map) { map.setView([p.lat, p.lng], 16); }
    });
  }

  function closeSheet() {
    $('sheet').hidden = true;
    $('scrim').hidden = true;
    document.body.style.overflow = '';
  }

  /* ---------- 내 위치 ---------- */
  function locate() {
    var btn = $('locBtn');
    btn.textContent = '위치 찾는 중…';
    if (!navigator.geolocation) {
      btn.textContent = '📍 내 위치로';
      toast('이 브라우저에서는 위치를 쓸 수 없습니다');
      return;
    }
    navigator.geolocation.getCurrentPosition(function (pos) {
      state.pos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      state.anchorName = '내 위치';
      btn.textContent = '📍 내 위치 기준';
      btn.classList.add('on');
      applyAll(false);
      if (map) map.setView([state.pos.lat, state.pos.lng], 13);
      toast('내 위치에서 가까운 순으로 정렬했습니다');
    }, function () {
      btn.textContent = '📍 내 위치로';
      toast('위치를 받지 못해 서현역 기준으로 보여 드립니다');
    }, { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 });
  }

  /* ---------- 이벤트 ---------- */
  $('ctaStart').addEventListener('click', function () { enter('all'); });
  $('backHome').addEventListener('click', function () {
    $('app').hidden = true;
    $('welcome').hidden = false;
    window.scrollTo(0, 0);
  });
  $('locBtn').addEventListener('click', locate);
  $('scrim').addEventListener('click', closeSheet);
  $('sheetGrab').addEventListener('click', closeSheet);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });

  $('filters').addEventListener('click', function (e) {
    var c = e.target.closest('.chip');
    if (!c) return;
    var f = c.dataset.f, v = c.dataset.v;
    if (f === 'price') state.price = (String(state.price) === v) ? null : Number(v);
    if (f === 'cat') state.cat = (state.cat === v) ? null : v;
    if (f === 'open') state.openOnly = !state.openOnly;
    applyAll(false);
  });

  renderWelcome();

  // 주소로 바로 들어오기: /baekban/#seoul
  var h = (location.hash || '').replace('#', '');
  if (h && D.regions.some(function (r) { return r.id === h; })) enter(h);
})();
