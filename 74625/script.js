(function () {
  "use strict";

  var STORAGE_KEY = "botanical_birthday_config_v2";

  var DEFAULT_CONFIG = {
    recipient: "Fulon",
    date: "FOR YOUR SPECIAL DAY",
    title: "お誕生日おめでとう",
    whisper: "誰かが綴った物語の、新しい一行目が今日からはじまる。",
    letter:
      "お誕生日おめでとうございます。\nあなたの毎日が、柔らかな光と穏やかな幸せに包まれますように。\nもし叶うなら、この季節の優しい記憶とともに、今日という日がいつまでも温かく心に残りますように。\nこれからの一年にも、たくさんの祝福が降り注ぎますように。",
    sender: "心からの祝福を込めて",
  };

  var currentConfig = Object.assign({}, DEFAULT_CONFIG);

  // =========================================
  // 1. 初期化＆設定の読み込み（URL / localStorage）
  // =========================================
  function encodeConfigToParam(cfg) {
    var json = JSON.stringify(cfg);
    var bytes = new TextEncoder().encode(json);
    var bin = "";
    for (var i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodeConfigFromParam(param) {
    var base64 = param.replace(/-/g, "+").replace(/_/g, "/");
    while (base64.length % 4) {
      base64 += "=";
    }
    var bin = atob(base64);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    var json = new TextDecoder().decode(bytes);
    return JSON.parse(json);
  }

  function loadInitialConfig() {
    try {
      var params = new URLSearchParams(window.location.search);
      var shared = params.get("b");
      if (shared) {
        var parsedShared = decodeConfigFromParam(shared);
        currentConfig = sanitizeConfig(parsedShared);
        return;
      }
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        currentConfig = sanitizeConfig(JSON.parse(saved));
      }
    } catch (e) {
      currentConfig = Object.assign({}, DEFAULT_CONFIG);
    }
  }

  function sanitizeConfig(raw) {
    var merged = Object.assign({}, DEFAULT_CONFIG);
    if (!raw || typeof raw !== "object") return merged;
    Object.keys(DEFAULT_CONFIG).forEach(function (key) {
      if (typeof raw[key] === "string" && raw[key].trim() !== "") {
        merged[key] = raw[key].trim();
      }
    });
    return merged;
  }

  function applyConfigToDOM(cfg) {
    document.getElementById("display-recipient").textContent = cfg.recipient;
    document.getElementById("display-date").textContent = cfg.date;
    document.getElementById("display-title").textContent = cfg.title;
    document.getElementById("display-whisper").textContent = cfg.whisper;
    document.getElementById("display-sender").textContent = cfg.sender;

    var letterRecipient = document.getElementById("letter-recipient-line");
    if (letterRecipient) {
      letterRecipient.textContent = "Dear " + cfg.recipient + ",";
    }

    var letterContainer = document.getElementById("display-letter");
    letterContainer.innerHTML = "";
    cfg.letter.split(/\n+/).forEach(function (line) {
      var trimmed = line.trim();
      if (!trimmed) return;
      var p = document.createElement("p");
      p.textContent = trimmed;
      letterContainer.appendChild(p);
    });

    document.title = cfg.title + " — Happybirthday " + cfg.recipient;
  }

  // =========================================
  // 2. ボタニカルSVGと7曜日の描画
  // =========================================
  function mountArtworks() {
    var heroDiamond = document.querySelector('[data-diamond-frame="hero"]');
    if (heroDiamond) {
      heroDiamond.innerHTML = window.BotanicalArt.createDiamondFrameSVG({
        strokeWidth: 1.05,
      });
    }

    var heroFlower = document.getElementById("hero-flower-mount");
    if (heroFlower) {
      heroFlower.innerHTML = window.BotanicalArt.createHeroFlowerSVG();
    }

    var letterCrest = document.getElementById("letter-crest-mount");
    if (letterCrest) {
      letterCrest.innerHTML = window.BotanicalArt.createLetterCrestSVG();
    }

    var grid = document.getElementById("days-grid");
    if (!grid) return;

    window.BotanicalArt.DAYS_DATA.forEach(function (item, idx) {
      var card = document.createElement("button");
      card.type = "button";
      card.className =
        "day-card reveal" + (item.isCenterPoem ? " day-card--sunday" : "");
      card.style.transitionDelay = idx * 70 + "ms";
      card.setAttribute(
        "aria-label",
        item.day + " — " + item.flowerJp + " のメッセージを開く"
      );

      var stage = document.createElement("div");
      stage.className = "day-stage";

      var frame = document.createElement("div");
      frame.className = "diamond-frame";
      frame.setAttribute("aria-hidden", "true");
      frame.innerHTML = window.BotanicalArt.createDiamondFrameSVG({
        strokeWidth: 1.15,
      });

      var label = document.createElement("h3");
      label.className = "day-label";
      label.textContent = item.day;

      var poemEl = document.createElement("div");
      poemEl.className = item.isCenterPoem ? "day-poem-center" : "day-poem-slant";
      poemEl.setAttribute("aria-hidden", "true");
      item.romajiLines.forEach(function (line) {
        var span = document.createElement("span");
        span.textContent = line;
        poemEl.appendChild(span);
      });

      var botanical = document.createElement("div");
      botanical.className = "day-botanical";
      botanical.setAttribute("aria-hidden", "true");
      botanical.innerHTML = item.svg();

      stage.appendChild(frame);
      stage.appendChild(label);
      stage.appendChild(botanical);
      stage.appendChild(poemEl);

      var caption = document.createElement("div");
      caption.className = "day-caption";

      var flowerName = document.createElement("span");
      flowerName.className = "day-flower-jp";
      flowerName.textContent = item.flowerJp;

      var openHint = document.createElement("span");
      openHint.className = "day-open-hint";
      openHint.textContent = "OPEN MESSAGE";

      caption.appendChild(flowerName);
      caption.appendChild(openHint);

      card.appendChild(stage);
      card.appendChild(caption);

      card.addEventListener("click", function () {
        openDayModal(item);
      });

      grid.appendChild(card);
    });
  }

  // =========================================
  // 3. スクロール連動表示
  // =========================================
  function setupScrollReveal() {
    var targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  // =========================================
  // 4. 背景の浮遊する光の粒子（Canvas）
  // =========================================
  function startAmbientParticles() {
    var canvas = document.getElementById("light-particles");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var width = 0;
    var height = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    var particles = [];
    var count = 34;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createParticle() {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.4 + Math.random() * 6.5,
        vy: -(0.12 + Math.random() * 0.25),
        vx: (Math.random() - 0.5) * 0.16,
        alpha: 0.14 + Math.random() * 0.42,
        phase: Math.random() * Math.PI * 2,
        tint:
          Math.random() > 0.72
            ? "247, 236, 206"
            : Math.random() > 0.5
            ? "245, 226, 224"
            : "255, 255, 255",
      };
    }

    resize();
    for (var i = 0; i < count; i++) {
      particles.push(createParticle());
    }
    window.addEventListener("resize", resize);

    function tick() {
      ctx.clearRect(0, 0, width, height);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.phase += 0.012;
        p.x += p.vx + Math.sin(p.phase) * 0.15;
        p.y += p.vy;

        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        var pulse = p.alpha * (0.7 + 0.3 * Math.sin(p.phase * 1.4));
        var grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.2);
        grad.addColorStop(0, "rgba(" + p.tint + ", " + pulse.toFixed(3) + ")");
        grad.addColorStop(1, "rgba(" + p.tint + ", 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }

    tick();
  }

  // =========================================
  // 5. 光の祝福シャワー（ボタン押下エフェクト）
  // =========================================
  var burstCanvas = document.getElementById("blessing-burst");
  var burstCtx = burstCanvas ? burstCanvas.getContext("2d") : null;
  var burstItems = [];
  var burstRunning = false;

  function resizeBurstCanvas() {
    if (!burstCanvas || !burstCtx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    burstCanvas.width = window.innerWidth * dpr;
    burstCanvas.height = window.innerHeight * dpr;
    burstCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function triggerBlessingBurst(originX, originY) {
    if (!burstCanvas || !burstCtx) return;
    resizeBurstCanvas();

    var cx = typeof originX === "number" ? originX : window.innerWidth / 2;
    var cy = typeof originY === "number" ? originY : window.innerHeight / 2;

    var palette = [
      "rgba(255, 253, 245, ",
      "rgba(246, 232, 198, ",
      "rgba(242, 217, 218, ",
      "rgba(227, 234, 213, ",
    ];

    for (var i = 0; i < 65; i++) {
      var angle = Math.random() * Math.PI * 2;
      var speed = 1.1 + Math.random() * 4.4;
      burstItems.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.4,
        size: 2.5 + Math.random() * 5.2,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.06,
        life: 1,
        decay: 0.0055 + Math.random() * 0.0045,
        isFluff: Math.random() > 0.52,
        colorPrefix: palette[Math.floor(Math.random() * palette.length)],
      });
    }

    if (!burstRunning) {
      burstRunning = true;
      requestAnimationFrame(stepBurst);
    }
  }

  function triggerDandelionFluffBurst(originX, originY) {
    if (!burstCanvas || !burstCtx) return;
    resizeBurstCanvas();

    var cx = typeof originX === "number" ? originX : window.innerWidth / 2;
    var cy = typeof originY === "number" ? originY : window.innerHeight / 2;

    for (var i = 0; i < 36; i++) {
      var angle = Math.random() * Math.PI * 2;
      var dist = Math.random() * 34;
      var speed = 0.7 + Math.random() * 2.4;
      burstItems.push({
        kind: "dandelion",
        x: cx + Math.cos(angle) * dist,
        y: cy + Math.sin(angle) * dist - 8,
        vx: Math.cos(angle) * speed + 0.35 + Math.random() * 0.6,
        vy: Math.sin(angle) * speed * 0.7 - (1.0 + Math.random() * 1.4),
        wind: 0.008 + Math.random() * 0.014,
        swayPhase: Math.random() * Math.PI * 2,
        size: 6.5 + Math.random() * 5.5,
        rot: (Math.random() - 0.5) * 0.7,
        vRot: (Math.random() - 0.5) * 0.02,
        life: 1,
        decay: 0.0038 + Math.random() * 0.0028,
      });
    }

    if (!burstRunning) {
      burstRunning = true;
      requestAnimationFrame(stepBurst);
    }
  }

  function stepBurst() {
    if (!burstCtx) return;
    burstCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (var i = burstItems.length - 1; i >= 0; i--) {
      var b = burstItems[i];

      if (b.kind === "dandelion") {
        b.swayPhase += 0.045;
        b.vx = b.vx * 0.992 + b.wind;
        b.vy = b.vy * 0.992 - 0.01;
        b.x += b.vx + Math.sin(b.swayPhase) * 0.45;
        b.y += b.vy + Math.cos(b.swayPhase * 0.7) * 0.18;
        b.rot += b.vRot + Math.sin(b.swayPhase) * 0.006;
        b.life -= b.decay;
      } else {
        b.vx *= 0.985;
        b.vy = b.vy * 0.985 + 0.025;
        b.x += b.vx + Math.sin(b.life * 8) * 0.35;
        b.y += b.vy;
        b.rot += b.vRot;
        b.life -= b.decay;
      }

      if (b.life <= 0) {
        burstItems.splice(i, 1);
        continue;
      }

      burstCtx.save();
      burstCtx.translate(b.x, b.y);
      burstCtx.rotate(b.rot);
      var alpha = Math.min(1, b.life * 1.35);

      if (b.kind === "dandelion") {
        // 本物のたんぽぽの綿毛（種＋細い柄＋扇状の繊毛）
        var stemLen = b.size * 1.45;
        burstCtx.strokeStyle = "rgba(255, 253, 245, " + (alpha * 0.85).toFixed(2) + ")";
        burstCtx.lineWidth = 0.85;
        burstCtx.beginPath();
        burstCtx.moveTo(0, 0);
        burstCtx.lineTo(0, stemLen);
        burstCtx.stroke();

        // 下端の小さな種
        burstCtx.fillStyle = "rgba(244, 226, 186, " + (alpha * 0.92).toFixed(2) + ")";
        burstCtx.beginPath();
        burstCtx.ellipse(0, stemLen + 1.8, 1.3, 2.6, 0, 0, Math.PI * 2);
        burstCtx.fill();

        // 上部のパラシュート状冠毛（9本）
        burstCtx.strokeStyle = "rgba(255, 254, 249, " + (alpha * 0.92).toFixed(2) + ")";
        burstCtx.lineWidth = 0.75;
        for (var p = -4; p <= 4; p++) {
          var pa = -Math.PI / 2 + p * 0.25;
          var plen = b.size * (1 - Math.abs(p) * 0.05);
          var px = Math.cos(pa) * plen;
          var py = Math.sin(pa) * plen;
          burstCtx.beginPath();
          burstCtx.moveTo(0, 0);
          burstCtx.lineTo(px, py);
          burstCtx.stroke();
        }

        // 中心のほのかな光
        burstCtx.fillStyle = "rgba(255, 253, 244, " + (alpha * 0.75).toFixed(2) + ")";
        burstCtx.beginPath();
        burstCtx.arc(0, 0, 1.5, 0, Math.PI * 2);
        burstCtx.fill();
      } else if (b.isFluff) {
        // たんぽぽの綿毛風の放射光
        burstCtx.strokeStyle = b.colorPrefix + alpha.toFixed(2) + ")";
        burstCtx.lineWidth = 0.9;
        for (var k = 0; k < 6; k++) {
          var a = (Math.PI * 2 * k) / 6;
          burstCtx.beginPath();
          burstCtx.moveTo(0, 0);
          burstCtx.lineTo(Math.cos(a) * b.size * 1.4, Math.sin(a) * b.size * 1.4);
          burstCtx.stroke();
        }
      } else {
        // 柔らかな花びら形
        burstCtx.fillStyle = b.colorPrefix + (alpha * 0.85).toFixed(2) + ")";
        burstCtx.beginPath();
        burstCtx.ellipse(0, 0, b.size * 1.2, b.size * 0.65, 0, 0, Math.PI * 2);
        burstCtx.fill();
      }
      burstCtx.restore();
    }

    if (burstItems.length > 0) {
      requestAnimationFrame(stepBurst);
    } else {
      burstRunning = false;
      burstCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  // =========================================
  // 6. BGM再生（「今はいいんだよ。.mp3」・PC/スマホ共通で1/5の極小音量＆確実停止）
  // =========================================
  var BGM_VOLUME = 0.016;
  var BGM_SOURCES = ["今はいいんだよ。.mp3", "../今はいいんだよ。.mp3"];
  var audioState = {
    element: document.getElementById("bgm-audio"),
    playing: false,
    desiredPlaying: false,
    userMuted: false,
    loading: false,
    sourceIndex: 0,
    ctx: null,
    gainNode: null,
    buffer: null,
    bufferSource: null,
    startedAt: 0,
    pausedAt: 0,
    useElementFallback: false,
  };

  function canUseBufferAudio() {
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    return (
      !audioState.useElementFallback &&
      window.location.protocol !== "file:" &&
      typeof window.fetch === "function" &&
      !!AudioCtx
    );
  }

  function updateAudioButtonUI(isPlaying, customText) {
    var btn = document.getElementById("audio-toggle");
    if (!btn) return;
    var label = btn.querySelector(".pill-label");
    if (isPlaying) {
      btn.classList.add("is-playing");
      if (label) label.textContent = customText || "Sound On";
    } else {
      btn.classList.remove("is-playing");
      if (label) label.textContent = customText || "Sound Off";
    }
  }

  function ensureWebAudioContext(unlockFromGesture) {
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioState.ctx) {
      audioState.ctx = new AudioCtx();
    }
    if (!audioState.gainNode) {
      audioState.gainNode = audioState.ctx.createGain();
      audioState.gainNode.gain.value = BGM_VOLUME;
      audioState.gainNode.connect(audioState.ctx.destination);
    }
    if (unlockFromGesture) {
      if (audioState.ctx.state === "suspended") {
        audioState.ctx.resume();
      }
      // iOS Safari 等で非同期デコード後にも確実に再生できるよう 1 サンプル無音でアンロック
      try {
        var silentBuf = audioState.ctx.createBuffer(1, 1, 22050);
        var silentSrc = audioState.ctx.createBufferSource();
        silentSrc.buffer = silentBuf;
        silentSrc.connect(audioState.ctx.destination);
        silentSrc.start(0);
      } catch (e) {}
    }
    return audioState.ctx;
  }

  function decodeAudioCompat(ctx, arrayBuffer) {
    return new Promise(function (resolve, reject) {
      var maybePromise = ctx.decodeAudioData(
        arrayBuffer,
        function (decoded) {
          resolve(decoded);
        },
        function (err) {
          reject(err || new Error("decode failed"));
        }
      );
      if (maybePromise && typeof maybePromise.then === "function") {
        maybePromise.then(resolve).catch(reject);
      }
    });
  }

  function fetchAndDecodeBgm(idx) {
    if (idx >= BGM_SOURCES.length) {
      return Promise.reject(new Error("No BGM source available"));
    }
    return fetch(BGM_SOURCES[idx])
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.arrayBuffer();
      })
      .then(function (arrayBuf) {
        var ctx = ensureWebAudioContext(false);
        if (!ctx) throw new Error("No AudioContext");
        return decodeAudioCompat(ctx, arrayBuf);
      })
      .catch(function () {
        return fetchAndDecodeBgm(idx + 1);
      });
  }

  function stopBufferSource() {
    if (audioState.bufferSource) {
      try {
        audioState.bufferSource.stop(0);
      } catch (e) {}
      try {
        audioState.bufferSource.disconnect();
      } catch (e) {}
      audioState.bufferSource = null;
    }
    if (audioState.ctx && audioState.buffer && audioState.playing) {
      var elapsed = audioState.ctx.currentTime - audioState.startedAt;
      audioState.pausedAt =
        ((elapsed % audioState.buffer.duration) + audioState.buffer.duration) %
        audioState.buffer.duration;
    }
    if (audioState.ctx && audioState.ctx.state === "running") {
      try {
        audioState.ctx.suspend();
      } catch (e) {}
    }
    audioState.playing = false;
    updateAudioButtonUI(false);
  }

  function playDecodedBuffer(fromUserAction) {
    var ctx = ensureWebAudioContext(fromUserAction);
    if (!ctx || !audioState.buffer || !audioState.desiredPlaying) return;

    // 既存ソースがあれば必ず先に破棄（二重再生を完全防止）
    if (audioState.bufferSource) {
      try {
        audioState.bufferSource.stop(0);
      } catch (e) {}
      try {
        audioState.bufferSource.disconnect();
      } catch (e) {}
      audioState.bufferSource = null;
    }

    var startAfterResume = function () {
      if (!audioState.desiredPlaying || !audioState.buffer) return;
      var source = ctx.createBufferSource();
      source.buffer = audioState.buffer;
      source.loop = true;
      source.connect(audioState.gainNode);
      audioState.gainNode.gain.setValueAtTime(BGM_VOLUME, ctx.currentTime);

      var offset = audioState.pausedAt % audioState.buffer.duration;
      source.start(0, offset);
      audioState.startedAt = ctx.currentTime - offset;
      audioState.bufferSource = source;
      audioState.playing = true;
      updateAudioButtonUI(true);
    };

    if (ctx.state === "suspended") {
      if (!fromUserAction) {
        audioState.desiredPlaying = false;
        audioState.playing = false;
        updateAudioButtonUI(false);
        return;
      }
      ctx
        .resume()
        .then(startAfterResume)
        .catch(function () {
          audioState.desiredPlaying = false;
          audioState.playing = false;
          updateAudioButtonUI(false);
        });
    } else {
      startAfterResume();
    }
  }

  function tryPlayElementSource(idx, fromUserAction) {
    var bgm = audioState.element;
    if (!bgm || idx >= BGM_SOURCES.length) {
      audioState.desiredPlaying = false;
      audioState.playing = false;
      updateAudioButtonUI(false, fromUserAction ? "Audio Error" : "Sound Off");
      return;
    }

    audioState.sourceIndex = idx;
    var targetSrc = BGM_SOURCES[idx];
    if (bgm.getAttribute("src") !== targetSrc) {
      bgm.setAttribute("src", targetSrc);
      bgm.load();
    }
    bgm.muted = false;
    bgm.volume = BGM_VOLUME;

    var playPromise = bgm.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(function () {
          if (!audioState.desiredPlaying) {
            bgm.pause();
            return;
          }
          audioState.playing = true;
          updateAudioButtonUI(true);
        })
        .catch(function (err) {
          if (err && err.name === "NotAllowedError" && !fromUserAction) {
            audioState.desiredPlaying = false;
            audioState.playing = false;
            updateAudioButtonUI(false);
            return;
          }
          if (idx + 1 < BGM_SOURCES.length) {
            tryPlayElementSource(idx + 1, fromUserAction);
          } else {
            audioState.desiredPlaying = false;
            audioState.playing = false;
            updateAudioButtonUI(false, fromUserAction ? "Audio Error" : "Sound Off");
          }
        });
    } else {
      audioState.playing = !bgm.paused;
      updateAudioButtonUI(audioState.playing);
    }
  }

  function startBgm(fromUserAction) {
    audioState.desiredPlaying = true;

    if (canUseBufferAudio()) {
      ensureWebAudioContext(fromUserAction);
      if (audioState.buffer) {
        playDecodedBuffer(fromUserAction);
        return;
      }
      if (audioState.loading) {
        if (fromUserAction) updateAudioButtonUI(false, "Loading...");
        return;
      }
      audioState.loading = true;
      if (fromUserAction) updateAudioButtonUI(false, "Loading...");

      fetchAndDecodeBgm(0)
        .then(function (decoded) {
          audioState.loading = false;
          audioState.buffer = decoded;
          if (audioState.desiredPlaying) {
            playDecodedBuffer(fromUserAction);
          }
        })
        .catch(function () {
          audioState.loading = false;
          audioState.useElementFallback = true;
          if (audioState.desiredPlaying) {
            tryPlayElementSource(0, fromUserAction);
          }
        });
      return;
    }

    tryPlayElementSource(audioState.sourceIndex, fromUserAction);
  }

  function stopBgm() {
    audioState.desiredPlaying = false;
    stopBufferSource();

    var bgm = audioState.element;
    if (bgm) {
      bgm.pause();
      bgm.muted = true;
    }
    audioState.playing = false;
    updateAudioButtonUI(false);
  }

  function toggleAudio() {
    if (audioState.playing || audioState.desiredPlaying) {
      audioState.userMuted = true;
      stopBgm();
    } else {
      audioState.userMuted = false;
      audioState.sourceIndex = 0;
      startBgm(true);
    }
  }

  function setupAudioEvents() {
    var bgm = audioState.element;
    if (bgm) {
      bgm.setAttribute("src", BGM_SOURCES[0]);
      bgm.volume = BGM_VOLUME;
      bgm.addEventListener("playing", function () {
        if (audioState.useElementFallback || window.location.protocol === "file:") {
          audioState.playing = true;
          updateAudioButtonUI(true);
        }
      });
      bgm.addEventListener("pause", function () {
        if (audioState.useElementFallback || window.location.protocol === "file:") {
          audioState.playing = false;
          updateAudioButtonUI(false);
        }
      });
    }

    // サーバー配信時はデコード済みバッファだけ先読みして初回タップ時の遅延を減らす
    if (canUseBufferAudio() && !audioState.buffer && !audioState.loading) {
      audioState.loading = true;
      fetchAndDecodeBgm(0)
        .then(function (decoded) {
          audioState.loading = false;
          audioState.buffer = decoded;
          if (audioState.desiredPlaying) {
            playDecodedBuffer(false);
          }
        })
        .catch(function () {
          audioState.loading = false;
          audioState.useElementFallback = true;
        });
    }
  }

  // =========================================
  // 7. モーダル制御（曜日詳細・カスタマイズ）
  // =========================================
  var dayModal = document.getElementById("day-modal");
  var modalDayVisual = document.getElementById("modal-day-visual");
  var modalDayHint = document.getElementById("modal-day-hint");
  var activeModalDay = null;
  // var customizeModal = document.getElementById("customize-modal");

  function openDayModal(item) {
    activeModalDay = item.day;
    modalDayVisual.innerHTML = item.svg();
    modalDayVisual.classList.remove("is-puffing");

    if (item.day === "THURSDAY") {
      modalDayVisual.classList.add("is-dandelion");
      modalDayVisual.removeAttribute("aria-hidden");
      modalDayVisual.setAttribute("role", "button");
      modalDayVisual.setAttribute("tabindex", "0");
      modalDayVisual.setAttribute("aria-label", "たんぽぽに触れて綿毛を飛ばす");
      if (modalDayHint) modalDayHint.hidden = false;
    } else {
      modalDayVisual.classList.remove("is-dandelion");
      modalDayVisual.setAttribute("aria-hidden", "true");
      modalDayVisual.removeAttribute("role");
      modalDayVisual.removeAttribute("tabindex");
      modalDayVisual.removeAttribute("aria-label");
      if (modalDayHint) modalDayHint.hidden = true;
    }

    document.getElementById("modal-day-name").textContent = item.day;
    document.getElementById("modal-day-romaji").textContent = item.romajiFull;
    document.getElementById("modal-day-flower").textContent = item.flowerJp;
    document.getElementById("modal-day-message").textContent = item.message;
    dayModal.hidden = false;
    document.getElementById("day-modal-close").focus();
  }

  function puffModalDandelion() {
    if (activeModalDay !== "THURSDAY" || !modalDayVisual) return;
    modalDayVisual.classList.remove("is-puffing");
    void modalDayVisual.offsetWidth;
    modalDayVisual.classList.add("is-puffing");

    var rect = modalDayVisual.getBoundingClientRect();
    triggerDandelionFluffBurst(
      rect.left + rect.width * 0.48,
      rect.top + rect.height * 0.42
    );
  }

  function closeDayModal() {
    activeModalDay = null;
    if (modalDayVisual) {
      modalDayVisual.classList.remove("is-dandelion", "is-puffing");
    }
    if (modalDayHint) modalDayHint.hidden = true;
    dayModal.hidden = true;
  }

  /* カスタマイズ機能はいったんコメントアウト
  function openCustomizeModal() {
    document.getElementById("input-recipient").value = currentConfig.recipient;
    document.getElementById("input-date").value = currentConfig.date;
    document.getElementById("input-title").value = currentConfig.title;
    document.getElementById("input-whisper").value = currentConfig.whisper;
    document.getElementById("input-letter").value = currentConfig.letter;
    document.getElementById("input-sender").value = currentConfig.sender;
    document.getElementById("share-feedback").textContent = "";
    customizeModal.hidden = false;
    document.getElementById("input-recipient").focus();
  }

  function closeCustomizeModal() {
    customizeModal.hidden = true;
  }

  function readFormConfig() {
    return sanitizeConfig({
      recipient: document.getElementById("input-recipient").value,
      date: document.getElementById("input-date").value,
      title: document.getElementById("input-title").value,
      whisper: document.getElementById("input-whisper").value,
      letter: document.getElementById("input-letter").value,
      sender: document.getElementById("input-sender").value,
    });
  }
  */

  function bindEvents() {
    window.addEventListener("resize", resizeBurstCanvas);

    var blessBtn = document.getElementById("bless-trigger");
    blessBtn.addEventListener("click", function () {
      if (!audioState.playing && !audioState.desiredPlaying && !audioState.userMuted) {
        startBgm(true);
      }
      var rect = blessBtn.getBoundingClientRect();
      triggerBlessingBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
      setTimeout(function () {
        var target = document.getElementById("seven-days");
        if (target) target.scrollIntoView({ behavior: "smooth" });
      }, 650);
    });

    var candleBtn = document.getElementById("candle-wish-btn");
    candleBtn.addEventListener("click", function () {
      var rect = candleBtn.getBoundingClientRect();
      triggerBlessingBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    });

    document.getElementById("audio-toggle").addEventListener("click", toggleAudio);

    document
      .getElementById("day-modal-close")
      .addEventListener("click", closeDayModal);
    dayModal.addEventListener("click", function (e) {
      if (e.target === dayModal) closeDayModal();
    });

    if (modalDayVisual) {
      modalDayVisual.addEventListener("click", puffModalDandelion);
      modalDayVisual.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          puffModalDandelion();
        }
      });
    }

    /* カスタマイズ用イベントはいったんコメントアウト
    document
      .getElementById("customize-open")
      .addEventListener("click", openCustomizeModal);
    document
      .getElementById("customize-close")
      .addEventListener("click", closeCustomizeModal);
    customizeModal.addEventListener("click", function (e) {
      if (e.target === customizeModal) closeCustomizeModal();
    });
    */

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (!dayModal.hidden) closeDayModal();
        // if (customizeModal && !customizeModal.hidden) closeCustomizeModal();
      }
    });

    /*
    document
      .getElementById("customize-form")
      .addEventListener("submit", function (e) {
        e.preventDefault();
        currentConfig = readFormConfig();
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(currentConfig));
        } catch (err) {}
        applyConfigToDOM(currentConfig);
        closeCustomizeModal();
        triggerBlessingBurst(window.innerWidth / 2, window.innerHeight * 0.35);
      });

    document
      .getElementById("copy-share-url")
      .addEventListener("click", function () {
        currentConfig = readFormConfig();
        applyConfigToDOM(currentConfig);
        var encoded = encodeConfigToParam(currentConfig);
        var url = window.location.href.split(/[?#]/)[0] + "?b=" + encoded;

        var feedback = document.getElementById("share-feedback");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(url)
            .then(function () {
              feedback.textContent = "共有URLをクリップボードにコピーしました。";
            })
            .catch(function () {
              feedback.textContent = "URL: " + url;
            });
        } else {
          feedback.textContent = "URL: " + url;
        }
      });

    document
      .getElementById("reset-defaults")
      .addEventListener("click", function () {
        currentConfig = Object.assign({}, DEFAULT_CONFIG);
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch (err) {}
        applyConfigToDOM(currentConfig);
        openCustomizeModal();
        document.getElementById("share-feedback").textContent =
          "初期のメッセージに戻しました。";
      });
    */
  }

  // =========================================
  // 起動
  // =========================================
  loadInitialConfig();
  applyConfigToDOM(currentConfig);
  mountArtworks();
  setupScrollReveal();
  startAmbientParticles();
  setupAudioEvents();
  bindEvents();
  startBgm(false);
})();
