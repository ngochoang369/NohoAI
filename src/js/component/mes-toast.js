/* mes-toast.js — thông báo kiểu điện thoại
   <button id="mes-Toast" class="btn-form-chat">  → nội dung "btn-form-chat"
   <button id="mes-Toast">                        → thông tin ứng dụng     */
(function () {
  'use strict';
  var styles = `
    .mt-card,.mt-card *,.mt-pill,.mt-pill *{box-sizing:border-box;font-family:system-ui,-apple-system,Roboto,sans-serif}
    .mt-card {
      position: fixed;
      top: calc(8px + env(safe-area-inset-top, 0px));
      left: 0;
      right: 0;
      z-index: 2147483647;
      width: calc(100% - 20px);
      max-width: 420px;
      margin: 0 auto;
      padding: 14px;
      display: flex;
      align-items: center;
      gap: 12px;
      border-radius: 24px;
      border: 0.1px solid var(--border-color);
      background: var(--theme-background-section);
      color: var(--line);
      box-shadow: 0 8px 24px rgba(0, 0, 0, .45);
      text-align: left;
      touch-action: none;
      user-select: none;
    }
    .mt-icon {
      flex: none;
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      background: #86d9c0;
      color: #0d3b2e;
    }
    .mt-body { flex: 1; min-width: 0; }
    .mt-head {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 14px;
      line-height: 20px;
    }
    .mt-title, .mt-line {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    .mt-title { font-weight: 600; }
    .mt-time { flex: none; font-size: 12px; color: #aaa; }
    .mt-line { font-size: 14px; line-height: 20px; color: #ccc; }
    .mt-more {
      flex: none;
      width: 28px;
      height: 28px;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 0;
      border-radius: 50%;
      background: #3a3a3a;
      color: #eee;
      cursor: pointer;
    }
    .mt-card.open .mt-line { white-space: pre-line; }
    .mt-card.open .mt-more { transform: rotate(180deg); }
    .mt-pill {
      position: fixed;
      left: 50%;
      bottom: max(18px, env(safe-area-inset-bottom));
      z-index: 2147483646;
      width: 135px;
      height: 34px;
      padding: 2px 5px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, .14);
      background: rgba(18, 18, 22, .4);
      font-size: 0.55rem;
      color: #fff;
      -webkit-backdrop-filter: blur(24px) saturate(180%);
      backdrop-filter: blur(24px) saturate(180%);
      box-shadow: 0 18px 42px rgba(0, 0, 0, .28), inset 0 1px 0 rgba(255, 255, 255, .12);
      /* trạng thái ẩn */
      opacity: 0;
      pointer-events: none;
      transform: translate(-50%, 96px) scale(.86);
      transition: transform 380ms var(--ease-ios, cubic-bezier(.32, .72, 0, 1)), opacity 240ms ease;
    }
    .mt-pill.show {
      opacity: 1;
      pointer-events: auto;
      transform: translate(-50%, 0) scale(1);
    }
    .mt-pill-icon { display: flex; }
  `;
  var styleTag = document.createElement('style');
  styleTag.textContent = styles;
  document.head.appendChild(styleTag);

  var APP = { title: 'Thông báo', text: 'Phiên bản 1.0.0' };
  var MESSAGES = {
    'send-promptForm': { title: 'Thông báo', text: 'Tính năng này hiện đang trong giai đoạn thử nghiệm.' },
    'mes-download': { title: 'Thông báo', text: 'Noho AI chưa được phát hành công khai và vẫn đang trong quá trình phát triển, dự kiến sẽ ra mắt trong thời gian tới.' },
    'maint-info': { title: 'Thông báo', text: 'Ứng dụng Noho đang tạm thời bảo trì để sửa lỗi. Chúng tôi thành thật xin lỗi vì sự bất tiện này.🥹' }
  };
  var DURATION = 5000;
  var SHOW_PILL = true;
  var PILL_TEXT = 'Tin nhắn mới';

  var BELL = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22Zm7-6v-5a7 7 0 0 0-5.5-6.84V3.5a1.5 1.5 0 0 0-3 0v.66A7 7 0 0 0 5 11v5l-2 2v1h18v-1Z"/></svg>';
  var CHEVRON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  var CARD_HTML = `
    <div class="mt-card" role="status">
      <div class="mt-icon">${BELL}</div>
      <div class="mt-body">
        <div class="mt-head">
          <b class="mt-title"></b>
          <span class="mt-time">• Now</span>
        </div>
        <div class="mt-line"></div>
      </div>
      <button type="button" class="mt-more" aria-label="Mở rộng thông báo">${CHEVRON}</button>
    </div>
  `;
  var PILL_HTML = `<div class="mt-pill"><span class="mt-pill-icon">${BELL}</span><span class="mt-pill-text"></span></div>`;

  var current = null, pill = null, pillTimer;
  function render(html) {
    var box = document.createElement('div');
    box.innerHTML = html.trim();
    return document.body.appendChild(box.firstChild);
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
      pill = render(PILL_HTML);
      pill.querySelector('.mt-pill-text').textContent = PILL_TEXT;
      pill.offsetWidth;
    }
    pill.classList.add('show');
    clearTimeout(pillTimer);
    pillTimer = setTimeout(function () { pill.classList.remove('show'); }, 2000);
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
    var card = render(CARD_HTML);
    var more = card.querySelector('.mt-more');
    card.querySelector('.mt-title').textContent = title;
    card.querySelector('.mt-line').textContent = text;

    function startTimer() { clearTimeout(card.timer); card.timer = setTimeout(function () { close(card); }, DURATION); }

    more.addEventListener('click', function (e) {
      e.stopPropagation();
      if (card.classList.toggle('open')) clearTimeout(card.timer);
      else startTimer();
    });
    var startY = null;
    card.addEventListener('pointerdown', function (e) { startY = e.clientY; });
    card.addEventListener('pointerup', function (e) {
      if (startY !== null && startY - e.clientY > 30) close(card);
      startY = null;
    });
    card.addEventListener('pointercancel', function () { startY = null; });

    current = card;
    animate(card, [{ transform: 'translateY(-130%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], 350,
      function () { if (old) { clearTimeout(old.timer); old.remove(); } });
    if (!card.animate && old) old.remove();
    startTimer();
    if (SHOW_PILL) showPill();
  }

  document.addEventListener('click', function (e) {
    var target = e.target.closest && e.target.closest('[id="mes-Toast"]');
    if (!target) return;
    var key = Array.prototype.filter.call(target.classList, function (c) {
      return Object.prototype.hasOwnProperty.call(MESSAGES, c);
    })[0];
    var msg = key ? MESSAGES[key] : APP;
    playSound();
    notify(msg.title, msg.text);
  }, true);
  window.mesToast = notify;
})();
