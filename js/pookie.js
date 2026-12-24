/* Vidhi Tagde ♡ My Territory — pookie birthday engine */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* ── music: browsers block sound-autoplay, so the gate tap starts it ── */
  var song = $("#hbdSong"), musicBtn = $("#musicBtn");
  function setMusicUI(playing) {
    musicBtn.classList.toggle("playing", playing);
    musicBtn.classList.toggle("muted", !playing);
    musicBtn.textContent = playing ? "♪" : "✕";
    musicBtn.title = playing ? "Song playing — tap to pause" : "Tap to play the birthday song";
  }
  function playSong() {
    var p = song.play();
    if (p && p.catch) p.catch(function () { /* still blocked: gate tap will fix it */ });
    setMusicUI(true);
  }
  playSong(); /* attempt: works only if the browser already allows sound */
  setMusicUI(false);
  musicBtn.addEventListener("click", function () {
    if (song.paused) { playSong(); } else { song.pause(); setMusicUI(false); }
  });

  /* ── floating hearts background ── */
  var bg = $("#bgCanvas"), bctx = bg.getContext("2d"), hearts = [];
  function sizeBg() { bg.width = innerWidth; bg.height = innerHeight; }
  sizeBg(); addEventListener("resize", sizeBg);
  function drawHeart(ctx, x, y, s, color, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color;
    ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.bezierCurveTo(-11, -4, -6, -13, 0, -6);
    ctx.bezierCurveTo(6, -13, 11, -4, 0, 6);
    ctx.fill(); ctx.restore();
  }
  var COLORS = ["#ff5da2", "#ff8fbf", "#ffc46b", "#c99bff", "#ff7ab0"];
  var HEART_COUNT = innerWidth < 700 ? 18 : 36; /* lighter on phones */
  for (var i = 0; i < HEART_COUNT; i++) hearts.push({
    x: Math.random(), y: Math.random(), s: 0.7 + Math.random() * 1.5,
    v: 0.0004 + Math.random() * 0.0012, w: Math.random() * 6.28,
    c: COLORS[i % COLORS.length]
  });
  (function bgLoop() {
    bctx.clearRect(0, 0, bg.width, bg.height);
    hearts.forEach(function (h) {
      h.y -= h.v; h.w += 0.01;
      if (h.y < -0.05) { h.y = 1.05; h.x = Math.random(); }
      drawHeart(bctx, h.x * bg.width + Math.sin(h.w) * 14, h.y * bg.height, h.s, h.c, 0.5);
    });
    requestAnimationFrame(bgLoop);
  })();

  /* ── confetti cannon ── */
  var conf = $("#confettiCanvas"), cctx = conf.getContext("2d"), pieces = [];
  function sizeConf() { conf.width = innerWidth; conf.height = innerHeight; }
  sizeConf(); addEventListener("resize", sizeConf);
  function burst(x, y, n) {
    for (var i = 0; i < (n || 90); i++) {
      var a = Math.random() * Math.PI * 2, sp = 2 + Math.random() * 7;
      pieces.push({
        x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 3,
        s: 5 + Math.random() * 8, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.3,
        c: COLORS[(Math.random() * COLORS.length) | 0], life: 1,
        heart: Math.random() < 0.35
      });
    }
  }
  function rain() {
    for (var i = 0; i < 130; i++) pieces.push({
      x: Math.random() * conf.width, y: -20 - Math.random() * conf.height * 0.5,
      vx: (Math.random() - 0.5) * 1.5, vy: 2 + Math.random() * 3,
      s: 6 + Math.random() * 9, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.2,
      c: COLORS[(Math.random() * COLORS.length) | 0], life: 1, heart: Math.random() < 0.5
    });
  }
  (function confLoop() {
    if (pieces.length) {
      cctx.clearRect(0, 0, conf.width, conf.height);
      pieces = pieces.filter(function (p) { return p.life > 0 && p.y < conf.height + 30; });
      pieces.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.045; p.r += p.vr; p.life -= 0.004;
        if (p.heart) drawHeart(cctx, p.x, p.y, p.s / 9, p.c, Math.max(0, p.life));
        else {
          cctx.save(); cctx.globalAlpha = Math.max(0, p.life); cctx.fillStyle = p.c;
          cctx.translate(p.x, p.y); cctx.rotate(p.r);
          cctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); cctx.restore();
        }
      });
    }
    requestAnimationFrame(confLoop);
  })();
  function centerOf(el) { var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }

  /* ── pulsing heart made of sparkles (crisp on retina/mobile) ── */
  var hc = $("#heartCanvas"), hctx = hc.getContext("2d");
  function sizeHeart() {
    var w = hc.clientWidth || 300;
    hc.width = w * 2; hc.height = w * 2 * 0.83;
  }
  sizeHeart(); addEventListener("resize", sizeHeart);
  (function heartLoop(t) {
    var W = hc.width || 600, H = hc.height || 500;
    hctx.clearRect(0, 0, W, H);
    var cx = W / 2, cy = H / 2 + H * 0.04;
    var scale = (W / 360) * 8.2 * (1 + Math.sin(t / 450) * 0.045);
    for (var a = 0; a < Math.PI * 2; a += 0.055) {
      var x = 16 * Math.pow(Math.sin(a), 3);
      var y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a);
      var tw = 0.55 + 0.45 * Math.sin(t / 300 + a * 6);
      hctx.globalAlpha = tw; hctx.fillStyle = a % 0.4 < 0.2 ? "#ffc46b" : "#ff5da2";
      hctx.beginPath(); hctx.arc(cx + x * scale, cy - y * scale, (W / 360) * 2.1, 0, 6.29); hctx.fill();
    }
    hctx.globalAlpha = 1;
    requestAnimationFrame(heartLoop);
  })(0);

  /* ── the gate: one tap → music + magic ── */
  var gate = $("#gate");
  $("#openBtn").addEventListener("click", function () {
    playSong();
    gate.classList.add("opened");
    $("#page").classList.remove("hidden");
    setTimeout(function () { gate.style.display = "none"; }, 750);
    burst(innerWidth / 2, innerHeight * 0.35, 140);
    setTimeout(rain, 350);
    initReveal();
    watchCode();
    sizeHeart();
  });

  /* ── typewriter: the original full-page code animation, line by line ── */
  var LINES = [
    '<span class="c">/**</span>',
    '<span class="c"> * Today, the 23rd of September, is your birthday.</span>',
    '<span class="c"> * So I created a webpage to celebrate this special day.</span>',
    '<span class="c"> */</span>',
    'girl u = <span class="k">new</span> Girl(<span class="s">"Vidhi Tagde"</span>);',
    '<span class="c">// 23 September — the day my territory was born</span>',
    'u.nickname = <span class="s">"My Pookie"</span>;',
    'u.territory = <span class="s">"Forever Mine"</span>;',
    '<span class="c">// My best wishes will be with you simultaneously.</span>',
    '<span class="k">new</span> Thread() {',
    '  <span class="k">@Override</span>',
    '  <span class="c">// Forever and ever. I wish</span>',
    '  <span class="k">while</span> (<span class="k">true</span>) {',
    '    <span class="c">// luckiness,</span>',
    '    u.fortune ++;',
    '    <span class="c">// happiness,</span>',
    '    u.happiness ++;',
    '    <span class="c">// and everything you wish can be achieved.</span>',
    '    myLove.forVidhi ++;',
    '  }',
    '}.start();',
    '<span class="c">// The last thing I wanna say:</span>',
    'System.out.println(<span class="s">"Happy Birthday, Vidhi! 💗"</span>);'
  ];
  var typeTimer = null, typeRun = 0;
  function typeCode() {
    var el = $("#typedCode");
    el.classList.remove("done");
    var run = ++typeRun;
    if (typeTimer) { clearTimeout(typeTimer); typeTimer = null; }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.innerHTML = LINES.join("\n"); el.classList.add("done"); return; }
    var speed = innerWidth < 700 ? 20 : 30;
    var li = 0, ci = 0, doneHtml = "";
    el.innerHTML = '<span class="cursor">▌</span>';
    (function step() {
      if (run !== typeRun) return; /* replay superseded this run */
      if (li >= LINES.length) {
        el.innerHTML = LINES.join("\n");
        el.classList.add("done");
        var card = $("#codeSection");
        if (card) { var p = centerOf(card.querySelector(".code-card") || card); burst(p.x, p.y, 60); }
        return;
      }
      var line = LINES[li];
      if (ci < line.length) {
        ci = line[ci] === "<" ? line.indexOf(">", ci) + 1 : ci + 1;
        el.innerHTML = (doneHtml ? doneHtml + "\n" : "") + line.substring(0, ci) + '<span class="cursor">▌</span>';
        typeTimer = setTimeout(step, speed);
      } else {
        doneHtml += (doneHtml ? "\n" : "") + line;
        li++; ci = 0;
        typeTimer = setTimeout(step, li === LINES.length ? 0 : 150);
      }
    })();
  }
  /* start typing when the code block scrolls into view (like the original) */
  var codeStarted = false;
  function watchCode() {
    var sec = $("#codeSection");
    if (!sec) return;
    if (!("IntersectionObserver" in window)) { typeCode(); return; }
    var io = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting && !codeStarted) { codeStarted = true; typeCode(); io.disconnect(); }
    }, { threshold: 0.25 });
    io.observe(sec);
  }
  var replayBtn = $("#replayBtn");
  if (replayBtn) replayBtn.addEventListener("click", function () { typeCode(); });

  /* ── countdown to next 23 September ── */
  function nextBirthday() {
    var now = new Date(), y = now.getFullYear();
    var b = new Date(y, 8, 23, 0, 0, 0); /* month 8 = September */
    if (now > new Date(y, 8, 24, 0, 0, 0)) b = new Date(y + 1, 8, 23, 0, 0, 0);
    return b;
  }
  function tickCountdown() {
    var now = new Date(), end = nextBirthday(), diff = Math.max(0, end - now);
    var isToday = now.getMonth() === 8 && now.getDate() === 23;
    $("#countTitle").textContent = isToday
      ? "🎉 It's TODAY — 23 September! Happy Birthday, Vidhi! 🎉"
      : "⏳ Counting down to your next 23 September…";
    var d = diff / 864e5;
    $("#cdD").textContent = isToday ? "🎂" : Math.floor(d);
    $("#cdH").textContent = ("0" + Math.floor(d % 1 * 24)).slice(-2);
    $("#cdM").textContent = ("0" + Math.floor(diff / 6e4) % 60).slice(-2);
    $("#cdS").textContent = ("0" + Math.floor(diff / 1e3) % 60).slice(-2);
  }
  tickCountdown(); setInterval(tickCountdown, 1000);

  /* ── scroll reveal ── */
  function initReveal() {
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach(function (e) { e.classList.add("shown"); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("shown"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    $$(".reveal").forEach(function (e) { io.observe(e); });
  }

  /* ── love button ── */
  var love = 0;
  $("#loveBtn").addEventListener("click", function (e) {
    love++; $("#loveCount").textContent = love;
    var p = centerOf(e.currentTarget); burst(p.x, p.y, 26);
  });
  $("#rainBtn").addEventListener("click", function () { rain(); });

  /* ── cake candles ── */
  var blown = false;
  $("#wishBtn").addEventListener("click", function (e) {
    blown = !blown;
    $("#cakeWrap").classList.toggle("blown", blown);
    $("#wishMsg").textContent = blown
      ? "✨ Wish locked in, Vidhi! May every dream of my territory come true 💗"
      : "🕯️ Candles relit — make another wish, birthday girl!";
    e.currentTarget.textContent = blown ? "Relight the Candles 🔥" : "Blow the Candles & Make a Wish 🕯️✨";
    if (blown) { var p = centerOf($("#cakeWrap")); burst(p.x, p.y, 130); setTimeout(rain, 250); }
  });

  /* ── poppable balloons with secrets ── */
  var SECRETS = [
    "You're my favourite notification 💬💗",
    "Pookie, your smile > everything 😍",
    "23 September = best day ever 🎂",
    "Officially: you're my territory 👑",
    "Warning: extremely hug-worthy 🤗",
    "To many many more birthdays with you ♾️💕"
  ];
  var GRADS = ["#ff5da2,#ff8f3d", "#9b59ff,#ff5da2", "#ff7ab0,#ffc46b", "#5da2ff,#9b59ff", "#2ecc71,#1abc9c", "#ff8f3d,#ff5f57"];
  var popped = 0, holder = $("#balloons");
  GRADS.forEach(function (g, idx) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "balloon"; b.textContent = "♡";
    b.style.background = "radial-gradient(circle at 35% 30%, #ffffff55, transparent 45%), linear-gradient(160deg," + g + ")";
    b.style.borderRadius = "50% 50% 50% 50% / 55% 55% 45% 45%";
    b.style.animationDelay = (idx * -0.5) + "s";
    b.setAttribute("aria-label", "Pop balloon " + (idx + 1));
    b.addEventListener("click", function () {
      if (b.classList.contains("popped")) return;
      b.classList.add("popped"); popped++;
      var p = centerOf(b); burst(p.x, p.y, 34);
      $("#balloonMsg").textContent = "🎈 " + SECRETS[idx] + (popped === 6 ? "  — you popped them all, that’s my girl! 👑💗" : "  (" + popped + "/6)");
    });
    holder.appendChild(b);
  });

  /* ── coupons ── */
  $$(".coupon").forEach(function (c) {
    c.addEventListener("click", function () {
      c.classList.add("redeemed");
      c.querySelector(".stamp").textContent = "Redeemed ♡";
      var p = centerOf(c); burst(p.x, p.y, 45);
    });
  });
})();
