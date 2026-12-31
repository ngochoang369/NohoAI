/* mes-toast.js — thông báo kiểu điện thoại
   <button id="mes-Toast" class="btn-form-chat">  → nội dung "btn-form-chat"
   <button id="mes-Toast">                        → thông tin ứng dụng     */
(function () {
  'use strict';
  var styles = [
    '.mt-base{font-family:system-ui,-apple-system,Roboto,sans-serif;box-sizing:border-box;}',
    '.mt-pill{position: fixed;left: 50%;bottom: max(18px, env(safe-area-inset-bottom));z-index: 150;width: min(calc(100vw - 25px), 205px);height: 45px;padding: 2px 6px;border-radius: 999px;display: flex;align-items: center;gap: 6px;background: rgba(18, 18, 22, 0.4);color: #ffffff;backdrop-filter: blur(24px) saturate(180%);-webkit-backdrop-filter: blur(24px) saturate(180%);border: 1px solid rgba(255, 255, 255, 0.14);box-shadow: 0 18px 42px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.12);cursor: none;opacity: 0;transform: translate(-50%, 96px) scale(0.86);transition: transform 380ms var(--ease-ios), opacity 240ms ease;}',
    '.mt-pill-icon{display:flex;color:#fff;}',
    '.mt-card{position:fixed;top:calc(8px + env(safe-area-inset-top,0px));left:0;right:0;margin:0 auto;width:calc(100% - 20px);max-width:420px;display:flex;align-items:center;gap:12px;padding:14px;border-radius:24px;background:var(--theme-background-section);color:var(--line);border:0.1px solid var(--border-color);box-shadow:0 8px 24px rgba(0,0,0,.45);z-index:2147483647;touch-action:none;user-select:none;text-align:left;}',
    '.mt-icon{flex:none;width:32px;height:32px;border-radius:50%;background:#86d9c0;color:#0d3b2e;display:flex;align-items:center;justify-content:center;}',
    '.mt-body{flex:1;min-width:0;}',
    '.mt-head{display:flex;align-items:center;gap:6px;font-size:14px;line-height:20px;}',
    '.mt-title{font-weight:600;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;}',
    '.mt-time{flex:none;font-size:12px;color:#aaa;}',
    '.mt-line{font-size:14px;line-height:20px;color:#ccc;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;}',
    '.mt-more{flex:none;width:28px;height:28px;border:0;padding:0;border-radius:50%;background:#3a3a3a;color:#eee;display:flex;align-items:center;justify-content:center;cursor:pointer;}'
  ];
  var styleTag = document.createElement('style');
  styleTag.textContent = styles.join('\n');
  document.head.appendChild(styleTag);

  var APP = { title: 'Infomation', text: 'Version 1.0.0' };
  var MESSAGES = {
    'send-promptForm': { title: 'Notification', text: 'This feature is currently only in the testing phase.' },
    'mes-download': { title: 'Notification', text: 'Noho AI not yet publicly released and is still under development, with an expected release date soon.' },
    'maint-info': { title: 'Notification', text: 'The Noho App is temporarily undergoing maintenance to fix bugs. We apologize for the inconvenience.🥹' }
  };
  var DURATION = 5000;      // ms tự ẩn
  var SHOW_PILL = true;     // toast nhỏ phía dưới như trong video
  var PILL_TEXT = 'New announcement';

  var BELL = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22Zm7-6v-5a7 7 0 0 0-5.5-6.84V3.5a1.5 1.5 0 0 0-3 0v.66A7 7 0 0 0 5 11v5l-2 2v1h18v-1Z"/></svg>';
  var CHEVRON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  var current = null, pill = null, pillTimer;

  function el(tag, cls, parent) {
    var node = document.createElement(tag);
    node.className = 'mt-base ' + cls;
    if (parent) parent.appendChild(node);
    return node;
  }

  function animate(node, frames, ms, done) {
    if (!node.animate) { if (done) done(); return; }
    var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var a = node.animate(frames, { duration: calm ? 1 : ms, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });
    if (done) a.onfinish = done;
  }

  function close(card) {
    if (!card || card.closing) return;
    card.closing = true;
    clearTimeout(card.timer);
    if (current === card) current = null;
    animate(card, [{ transform: 'translateY(-130%)', opacity: 0 }], 250, function () { card.remove(); });
  }

  function showPill() {
    if (!pill) {
      pill = el('div', 'mt-pill', document.body);
      el('span', 'mt-pill-icon', pill).innerHTML = BELL;
      el('span', 'mt-pill-text', pill).textContent = PILL_TEXT;
    }
    clearTimeout(pillTimer);
    animate(pill, [{ opacity: 1 }], 200);
    pillTimer = setTimeout(function () {
      var old = pill; pill = null;
      animate(old, [{ opacity: 1 }, { opacity: 0 }], 250, function () { old.remove(); });
    }, 2000);
  }

  var audioCtx;
  function playSound() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = audioCtx || new AC();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    // Hai nốt "ting-ting"
    [880, 1318.5].forEach(function (freq, i) {
      var t = audioCtx.currentTime + i * 0.12;
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.25, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  }

  function notify(title, text) {
    var old = current;
    var card = el('div', 'mt-card', document.body);
    card.setAttribute('role', 'status');

    var icon = el('div', 'mt-icon', card);
    icon.innerHTML = BELL;

    var body = el('div', 'mt-body', card);
    var head = el('div', 'mt-head', body);
    el('b', 'mt-title', head).textContent = title;
    el('span', 'mt-time', head).textContent = '• Now';
    var line = el('div', 'mt-line', body);
    line.textContent = text;

    var more = el('button', 'mt-more', card);
    more.type = 'button';
    more.setAttribute('aria-label', 'Mở rộng thông báo');
    more.innerHTML = CHEVRON;

    function startTimer() { clearTimeout(card.timer); card.timer = setTimeout(function () { close(card); }, DURATION); }

    var open = false;
    more.addEventListener('click', function (e) {
      e.stopPropagation();
      open = !open;
      line.style.whiteSpace = open ? 'pre-line' : 'nowrap';
      more.style.transform = open ? 'rotate(180deg)' : '';
      if (open) clearTimeout(card.timer);
      else startTimer();
    });

    // Vuốt lên để tắt
    var startY = null;
    card.addEventListener('pointerdown', function (e) { startY = e.clientY; });
    card.addEventListener('pointerup', function (e) {
      if (startY !== null && startY - e.clientY > 30) close(card);
      startY = null;
    });
    card.addEventListener('pointercancel', function () { startY = null; });

    current = card;
    // Cái mới rơi đè lên cái cũ, giống video
    animate(card, [{ transform: 'translateY(-130%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], 350,
      function () { if (old) { clearTimeout(old.timer); old.remove(); } });
    if (!card.animate && old) old.remove();
    startTimer();
    if (SHOW_PILL) showPill();
  }

  document.addEventListener('click', function (e) {
    var target = e.target.closest && e.target.closest('[id="mes-Toast"]');
    if (!target) return;
    // Lấy class đầu tiên có trong MESSAGES, không có thì hiện thông tin ứng dụng
    var key = Array.prototype.filter.call(target.classList, function (c) {
      return Object.prototype.hasOwnProperty.call(MESSAGES, c);
    })[0];
    var msg = key ? MESSAGES[key] : APP;
    playSound();
    notify(msg.title, msg.text);
  }, true);

  window.mesToast = notify; // gọi tay: mesToast('Tiêu đề', 'Nội dung')
})();
