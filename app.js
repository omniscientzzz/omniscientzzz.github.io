(() => {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const esc = (s = "") =>
    String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  // 1. Hydrate content
  function hydrate() {
    document.title = cfg.brand;
    document.getElementById("chromeBrand").textContent = cfg.brand;
    document.getElementById("enterTitle").textContent = cfg.name;
    document.getElementById("heroTitle").textContent = cfg.name;
    document.getElementById("heroRole").textContent = cfg.role;
    document.getElementById("heroMood").textContent = cfg.mood;

    const avatarHtml = `<img src="${esc(cfg.avatarUrl)}" alt="${esc(cfg.brand)}" />`;
    document.getElementById("heroAvatar").innerHTML = avatarHtml;
    document.getElementById("enterAvatar").innerHTML = avatarHtml;

    if (cfg.bgVideoUrl) {
      const v = document.getElementById("bgVideo");
      v.muted = true;
      v.defaultMuted = true;
      v.loop = true;
      v.playsInline = true;
      v.src = cfg.bgVideoUrl;
      v.classList.remove("hidden");
      v.load();
      v.play().catch(() => {});
    }

    // Panel 02: About
    document.getElementById("readmeFilename").textContent = cfg.about.filename;
    document.getElementById("readmeText").textContent = cfg.about.text;
    const lines = cfg.about.text.split("\n").length;
    document.getElementById("readmeStats").textContent = `${lines} LINES · UTF-8`;

    document.getElementById("traitRow").innerHTML = cfg.about.traits
      .map((t) => `<span class="trait-chip"># ${esc(t)}</span>`)
      .join("");

    document.getElementById("statusGrid").innerHTML = cfg.about.statusCards
      .map(
        (c) => `
        <div class="card stat-card">
          <span class="stat-label">${esc(c.label)}</span>
          <span class="stat-value">${esc(c.value)}</span>
        </div>
      `
      )
      .join("");

    // Panel 03: Permanently expanded profile.ts
    const rolesStr = cfg.codeProfile.roles.map((r) => `<span class="syn-s">"${esc(r)}"</span>`).join(", ");
    const langsStr = cfg.codeProfile.languages.map((l) => `<span class="syn-s">"${esc(l)}"</span>`).join(", ");
    const socialEntries = cfg.socials
      .map((s) => `    ${esc(s.platform.toLowerCase())}: <span class="syn-s">"${esc(s.handle)}"</span>`)
      .join(",\n");

    const codeHtml = [
      `<span class="syn-c">// identity snapshot</span>`,
      `<span class="syn-k">export interface</span> <span class="syn-t">Profile</span> {`,
      `  handle: <span class="syn-t">string</span>;`,
      `  role: <span class="syn-t">string</span>[];`,
      `  languages: <span class="syn-t">string</span>[];`,
      `}`,
      ``,
      `<span class="syn-k">export const</span> profile: <span class="syn-t">Profile</span> = {`,
      `  handle: <span class="syn-s">"${esc(cfg.handle)}"</span>,`,
      `  role: [${rolesStr}],`,
      `  languages: [${langsStr}],`,
      `  contact: {`,
      socialEntries,
      `  }`,
      `};`
    ].join("\n");

    document.getElementById("codeBody").innerHTML = codeHtml;
    document.getElementById("codeLines").textContent = `${codeHtml.split("\n").length} LINES`;
    document.getElementById("termTitle").textContent = `zsh — ${cfg.handle}`;

    document.getElementById("stackBody").innerHTML = cfg.skills
      .map(
        (g, gi) => `
        <div class="stack-group">
          <div class="stack-group-label">${esc(g.group)}</div>
          <div class="stack-pills">
            ${g.items
              .map((it, ii) => `<button type="button" class="skill-pill" data-gi="${gi}" data-ii="${ii}">${esc(it.name)}</button>`)
              .join("")}
          </div>
        </div>
      `
      )
      .join("");

    // Panel 04: Discord Bot Showcase + Interactive Feature Preview
    if (cfg.bot) {
      document.getElementById("botName").textContent = cfg.bot.name;
      document.getElementById("botBadge").textContent = cfg.bot.badge || "APP ✓";
      document.getElementById("botStatus").textContent = cfg.bot.status || "Online";
      document.getElementById("botTagline").textContent = cfg.bot.tagline;
      const inviteBtn = document.getElementById("botInviteBtn");
      inviteBtn.href = cfg.bot.inviteUrl || "#";

      const botAvEl = document.getElementById("botAvatar");
      const avMarkup = cfg.bot.avatarUrl
        ? `<img src="${esc(cfg.bot.avatarUrl)}" alt="${esc(cfg.bot.name)}" />`
        : `<span>☾</span>`;
      botAvEl.innerHTML = avMarkup;

      document.getElementById("botStats").innerHTML = cfg.bot.stats
        .map(
          (st) => `
          <div class="bot-stat-box">
            <span class="bot-stat-label">${esc(st.label)}</span>
            <span class="bot-stat-val">${esc(st.value)}</span>
          </div>
        `
        )
        .join("");

      const tabsEl = document.getElementById("botDemoTabs");
      const stageEl = document.getElementById("botDemoStage");
      const demos = cfg.bot.demos || [];
      let activeDemoIdx = 0;

      function renderBotDemo(idx) {
        activeDemoIdx = idx;
        const d = demos[idx];
        if (!d) return;

        tabsEl.innerHTML = demos
          .map(
            (item, i) =>
              `<button type="button" class="bot-demo-tab ${i === activeDemoIdx ? "active" : ""}" data-bot-demo="${i}">${esc(item.tab)}</button>`
          )
          .join("");

        stageEl.innerHTML = `
          <div class="dc-channel-row">
            <span>${esc(d.channel)}</span>
            <button type="button" class="dc-cmd-chip" data-copy-cmd="${esc(d.command)}" title="Click to copy command">${esc(d.command)} ⧉</button>
          </div>
          <div class="dc-msg-row">
            <div class="dc-mini-av">${avMarkup}</div>
            <div class="dc-msg-content">
              <div class="dc-msg-head">
                <span class="dc-msg-author">${esc(cfg.bot.name)}</span>
                <span class="bot-badge">${esc(cfg.bot.badge || "APP ✓")}</span>
                <span class="dc-msg-time">LIVE PREVIEW</span>
              </div>
              <div class="dc-embed">
                <div class="dc-embed-title">${esc(d.title)}</div>
                <p class="dc-embed-desc">${esc(d.desc)}</p>
                <div class="dc-embed-fields">
                  ${d.fields
                    .map(
                      (f) => `
                      <div>
                        <span class="dc-field-name">${esc(f.name)}</span>
                        <span class="dc-field-val">${esc(f.value)}</span>
                      </div>
                    `
                    )
                    .join("")}
                </div>
                <button type="button" class="dc-embed-btn" data-demo-action="${esc(d.title)}">${esc(d.ctaLabel)}</button>
              </div>
            </div>
          </div>
        `;
      }

      tabsEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-bot-demo]");
        if (btn) renderBotDemo(Number(btn.dataset.botDemo));
      });

      stageEl.addEventListener("click", (e) => {
        const act = e.target.closest("[data-demo-action]");
        if (act) showToast(`Preview: ${act.dataset.demoAction} ready on Discord`);
      });

      renderBotDemo(0);
    }

    // Panel 05: Connect
    document.getElementById("outroHeading").textContent = cfg.outro.heading;
    document.getElementById("endCopyright").textContent = cfg.outro.copyright;
    document.getElementById("socialsList").innerHTML = cfg.socials
      .map(
        (s) => `
        <a class="card social-card" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">
          <div>
            <div class="social-kicker">${esc(s.index)} / ${esc(s.platform)}</div>
            <div class="social-handle">${esc(s.handle)}</div>
          </div>
          <span class="social-cta">${esc(s.cta)} ↗</span>
        </a>
      `
      )
      .join("");

    const visitKey = "luoyue-site-visits";
    const visits = Number(localStorage.getItem(visitKey) || "1") + 1;
    localStorage.setItem(visitKey, String(visits));
    document.getElementById("visitorCount").textContent = String(visits).padStart(3, "0");
    document.getElementById("mTrack").textContent = cfg.music.title;
  }

  // 2. Live Clock
  function startClock() {
    const el = document.getElementById("chromeClock");
    const tick = () => {
      const t = new Intl.DateTimeFormat("en-GB", {
        timeZone: cfg.timezone || "Asia/Taipei",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }).format(new Date());
      el.textContent = `${cfg.timezoneCode || "TPE"} ${t}`;
    };
    tick();
    setInterval(tick, 1000);
  }

  // 3. Theme Toggle
  const THEME_KEY = "luoyue-theme";
  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
  document.getElementById("themeBtn").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    setTheme(cur === "dark" ? "light" : "dark");
  });

  // 4. Full-Width 100vw Horizontal Navigation
  const stage = document.getElementById("stage");
  const navBar = document.getElementById("navBar");
  const tabs = Array.from(document.querySelectorAll(".tab-btn"));
  const panels = Array.from(document.querySelectorAll(".panel"));

  function updateNav() {
    const max = Math.max(1, stage.scrollWidth - stage.clientWidth);
    const ratio = Math.min(1, Math.max(0, stage.scrollLeft / max));
    navBar.style.transform = `scaleX(${ratio})`;
    const activeIdx = Math.round(stage.scrollLeft / window.innerWidth);
    tabs.forEach((t, i) => t.classList.toggle("active", i === activeIdx));
  }

  let scrollRaf = false;
  stage.addEventListener(
    "scroll",
    () => {
      if (scrollRaf) return;
      scrollRaf = true;
      requestAnimationFrame(() => {
        updateNav();
        scrollRaf = false;
      });
    },
    { passive: true }
  );

  stage.addEventListener(
    "wheel",
    (e) => {
      if (e.target.closest(".term-output, .code-body")) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        stage.scrollLeft += e.deltaY * 1.1;
      }
    },
    { passive: false }
  );

  function goToPanel(idx) {
    const target = panels[idx];
    if (target) stage.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
  }

  document.addEventListener("click", (e) => {
    const gotoBtn = e.target.closest("[data-goto]");
    if (gotoBtn) {
      goToPanel(Number(gotoBtn.dataset.goto));
      return;
    }

    const cmdBtn = e.target.closest("[data-copy-cmd]");
    if (cmdBtn) {
      const cmd = cmdBtn.dataset.copyCmd;
      navigator.clipboard?.writeText(cmd).catch(() => {});
      showToast(`Copied command: ${cmd}`);
    }
  });

  window.addEventListener("keydown", (e) => {
    if (document.activeElement?.tagName === "INPUT") return;
    const cur = Math.round(stage.scrollLeft / window.innerWidth);
    if (e.key === "ArrowRight") goToPanel(Math.min(panels.length - 1, cur + 1));
    if (e.key === "ArrowLeft") goToPanel(Math.max(0, cur - 1));
  });

  // Copy Discord ID
  document.getElementById("copyDcIdBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(cfg.discordId);
      showToast(`Copied Discord ID: ${cfg.discordId}`);
    } catch {
      showToast(`Discord ID: ${cfg.discordId}`);
    }
  });

  // 5. Skill Detail Modal
  const skillModal = document.getElementById("skillModal");
  document.getElementById("stackBody").addEventListener("click", (e) => {
    const btn = e.target.closest(".skill-pill");
    if (!btn) return;
    const item = cfg.skills[btn.dataset.gi]?.items[btn.dataset.ii];
    if (!item) return;
    document.getElementById("modalFile").textContent = item.file;
    document.getElementById("modalCat").textContent = item.category;
    document.getElementById("modalTitle").textContent = item.name;
    document.getElementById("modalDesc").textContent = item.summary;
    skillModal.classList.remove("hidden");
  });
  const closeModal = () => skillModal.classList.add("hidden");
  document.getElementById("modalClose").addEventListener("click", closeModal);
  skillModal.addEventListener("click", (e) => {
    if (e.target === skillModal) closeModal();
  });

  // 6. Interactive Terminal
  const termForm = document.getElementById("termForm");
  const termInput = document.getElementById("termInput");
  const termOutput = document.getElementById("termOutput");

  function appendTerm(text, cls = "res") {
    const div = document.createElement("div");
    div.className = `term-line ${cls}`;
    div.textContent = text;
    termOutput.appendChild(div);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  termForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = termInput.value.trim();
    if (!raw) return;
    appendTerm(`❯ ${raw}`, "cmd");
    termInput.value = "";
    const [cmd, arg] = raw.toLowerCase().split(/\s+/);

    if (cmd === "help") {
      appendTerm("commands: help · whoami · skills · socials · music · theme [light|dark] · clear");
    } else if (cmd === "whoami") {
      appendTerm(`${cfg.name} — ${cfg.role} (mood: ${cfg.mood})`);
    } else if (cmd === "skills") {
      appendTerm(cfg.codeProfile.languages.join(" · "));
    } else if (cmd === "socials") {
      appendTerm(`Discord: ${cfg.socials[0].handle} (ID: ${cfg.discordId})`);
    } else if (cmd === "music") {
      toggleMusic();
      appendTerm(`audio ${isPlaying ? "playing" : "paused"}`);
    } else if (cmd === "theme" && (arg === "light" || arg === "dark")) {
      setTheme(arg);
      appendTerm(`switched to ${arg} theme`);
    } else if (cmd === "clear") {
      termOutput.innerHTML = "";
    } else {
      appendTerm(`zsh: command not found: ${cmd} (type "help")`);
    }
  });

  // 7. Music Player (Local MP3 priority -> Embeddable YouTube -> Clean error hint)
  const bgAudio = document.getElementById("bgAudio");
  const mPlay = document.getElementById("mPlay");
  const mMute = document.getElementById("mMute");
  const mVol = document.getElementById("mVol");
  const mStatus = document.getElementById("mStatus");
  const mTrack = document.getElementById("mTrack");
  const mMvBtn = document.getElementById("mMvBtn");
  const ytDock = document.getElementById("ytDock");
  const eqBars = document.getElementById("eqBars");

  const useLocalAudio = Boolean(cfg.music.audioUrl);
  const useAppleMusic = !useLocalAudio && Boolean(cfg.music.appleMusicUrl);
  const useBilibili = !useLocalAudio && !useAppleMusic && Boolean(cfg.music.bilibiliBvid);
  let useSynthFallback = false;
  let ytPlayer = null;
  let ytReady = false;
  let wantPlay = false;
  let isPlaying = false;
  let isMuted = false;
  let biliFrame = null;

  function mountAppleMusic() {
    const host = document.getElementById("ytPlayerHost");
    if (!host) return;
    if (!host.querySelector("iframe")) {
      const iframe = document.createElement("iframe");
      iframe.src = cfg.music.appleMusicUrl;
      iframe.allow = "autoplay *; encrypted-media *; fullscreen *; clipboard-write";
      iframe.setAttribute("frameborder", "0");
      iframe.setAttribute("sandbox", "allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation");
      iframe.style.width = "100%";
      iframe.style.height = "175px";
      iframe.style.overflow = "hidden";
      iframe.style.borderRadius = "12px";
      host.appendChild(iframe);
    }
    ytDock.classList.add("apple-mode", "open");
    mMvBtn.classList.add("active");
    mMvBtn.textContent = "PLAYER";
    isPlaying = true;
    eqBars.classList.add("playing");
    mStatus.textContent = "Apple Music";
  }

  function mountBilibili() {
    const host = document.getElementById("ytPlayerHost");
    if (!host) return;
    host.innerHTML = "";
    const iframe = document.createElement("iframe");
    iframe.src = `https://player.bilibili.com/player.html?bvid=${encodeURIComponent(cfg.music.bilibiliBvid)}&page=1&high_quality=1&danmaku=0&autoplay=1`;
    iframe.width = "240";
    iframe.height = "135";
    iframe.allow = "autoplay; fullscreen";
    iframe.setAttribute("frameborder", "0");
    iframe.setAttribute("scrolling", "no");
    iframe.setAttribute("referrerpolicy", "no-referrer");
    host.appendChild(iframe);
    biliFrame = iframe;
    isPlaying = true;
    eqBars.classList.add("playing");
    ytDock.classList.add("open");
    mMvBtn.classList.add("active");
    mStatus.textContent = "Bilibili Player";
  }

  function unmountBilibili() {
    const host = document.getElementById("ytPlayerHost");
    if (host) host.innerHTML = "";
    biliFrame = null;
    isPlaying = false;
    eqBars.classList.remove("playing");
    mStatus.textContent = "Paused";
  }

  // Built-in dark ambient synth fallback (activates automatically if YouTube blocks embedding)
  let audioCtx = null;
  let masterGain = null;
  let synthTimer = null;

  function startSynth() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = isMuted ? 0 : (Number(mVol.value) / 100) * 0.55;
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    if (synthTimer) return;

    const chords = [
      [146.83, 220.0, 261.63, 329.63], // Dm7
      [130.81, 196.0, 246.94, 293.66], // Cmaj7
      [116.54, 174.61, 220.0, 261.63], // Bbmaj7
      [110.0, 164.81, 196.0, 246.94]   // Am7
    ];
    let step = 0;

    const playChord = () => {
      if (!audioCtx || !masterGain) return;
      const now = audioCtx.currentTime;
      chords[step % chords.length].forEach((freq) => {
        const osc = audioCtx.createOscillator();
        const filter = audioCtx.createBiquadFilter();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now);
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(750, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.24, now + 0.9);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);
        osc.start(now);
        osc.stop(now + 4.0);
      });
      step++;
    };

    playChord();
    synthTimer = setInterval(playChord, 3800);
    isPlaying = true;
    eqBars.classList.add("playing");
    mStatus.textContent = isMuted ? "Muted" : "Ambient Synth (YT blocked)";
  }

  function stopSynth() {
    clearInterval(synthTimer);
    synthTimer = null;
    isPlaying = false;
    eqBars.classList.remove("playing");
    mStatus.textContent = "Paused";
  }

  mVol.value = String(cfg.music.defaultVolume ?? 50);

  if (useLocalAudio) {
    bgAudio.src = cfg.music.audioUrl;
    bgAudio.loop = true;
    bgAudio.volume = Number(mVol.value) / 100;
    mMvBtn.classList.add("hidden");
    ytDock.classList.add("hidden");
    mStatus.textContent = "Ready";
  } else if (useAppleMusic) {
    mVol.classList.add("hidden");
    mMute.classList.add("hidden");
    mMvBtn.textContent = "PLAYER";
    mStatus.textContent = "Apple Music · Click ▶";
  } else if (useBilibili) {
    mVol.classList.add("hidden");
    mMute.classList.add("hidden");
    mStatus.textContent = "Click to play (Bilibili)";
  }

  function initYT() {
    if (useLocalAudio || useAppleMusic || useBilibili || useSynthFallback || !cfg.music.youtubeId || !window.YT || !window.YT.Player || ytPlayer) return;
    ytPlayer = new window.YT.Player("ytPlayerHost", {
      width: "240",
      height: "135",
      videoId: cfg.music.youtubeId,
      playerVars: {
        autoplay: 0,
        controls: 1,
        loop: 1,
        playlist: cfg.music.youtubeId,
        playsinline: 1,
        rel: 0,
        origin: window.location.origin
      },
      events: {
        onReady(ev) {
          ytReady = true;
          ev.target.setVolume(Number(mVol.value));
          const title = ev.target.getVideoData?.()?.title;
          if (title) mTrack.textContent = title;
          if (wantPlay) {
            ev.target.unMute();
            ev.target.setVolume(Number(mVol.value));
            ev.target.playVideo();
          } else {
            mStatus.textContent = "Ready";
          }
        },
        onStateChange(ev) {
          const S = window.YT.PlayerState;
          if (ev.data === S.PLAYING) {
            isPlaying = true;
            wantPlay = false;
            eqBars.classList.add("playing");
            mStatus.textContent = isMuted ? "Muted" : "Playing";
          } else if (ev.data === S.PAUSED) {
            isPlaying = false;
            eqBars.classList.remove("playing");
            mStatus.textContent = "Paused";
          } else if (ev.data === S.BUFFERING) {
            mStatus.textContent = "Buffering...";
          } else if (ev.data === S.ENDED) {
            ev.target.playVideo();
          }
        },
        onError() {
          // YouTube blocked external embedding — seamlessly switch to built-in ambient synth
          useSynthFallback = true;
          ytDock.classList.remove("open");
          mMvBtn.classList.add("hidden");
          mTrack.textContent = "Crimson Ambient (Fallback)";
          startSynth();
        }
      }
    });
  }

  window.onYouTubeIframeAPIReady = initYT;
  if (window.YT && window.YT.Player) initYT();

  function toggleMusic(forcePlay = null) {
    const next = forcePlay !== null ? forcePlay : !isPlaying;

    if (useLocalAudio) {
      if (next) {
        bgAudio.muted = isMuted;
        bgAudio.volume = Number(mVol.value) / 100;
        bgAudio.play().then(() => {
          isPlaying = true;
          eqBars.classList.add("playing");
          mStatus.textContent = isMuted ? "Muted" : "Playing";
        }).catch(() => {
          mStatus.textContent = "Click play again";
        });
      } else {
        bgAudio.pause();
        isPlaying = false;
        eqBars.classList.remove("playing");
        mStatus.textContent = "Paused";
      }
      return;
    }

    if (useAppleMusic) {
      if (next) {
        mountAppleMusic();
      } else {
        ytDock.classList.remove("open");
        mMvBtn.classList.remove("active");
        isPlaying = false;
        eqBars.classList.remove("playing");
        mStatus.textContent = "Hidden";
      }
      return;
    }

    if (useBilibili) {
      if (next) mountBilibili();
      else unmountBilibili();
      return;
    }

    if (useSynthFallback) {
      if (next) startSynth();
      else stopSynth();
      return;
    }

    if (!ytPlayer) initYT();
    if (ytReady && ytPlayer) {
      if (next) {
        ytPlayer.unMute();
        ytPlayer.setVolume(Number(mVol.value));
        ytPlayer.playVideo();
        mStatus.textContent = "Starting...";
      } else {
        ytPlayer.pauseVideo();
      }
    } else if (next) {
      wantPlay = true;
      mStatus.textContent = "Loading...";
    }
  }

  mPlay.addEventListener("click", () => toggleMusic());

  mMute.addEventListener("click", () => {
    isMuted = !isMuted;
    mMute.classList.toggle("muted", isMuted);
    if (useLocalAudio) {
      bgAudio.muted = isMuted;
    } else if (useSynthFallback) {
      if (masterGain) masterGain.gain.value = isMuted ? 0 : (Number(mVol.value) / 100) * 0.55;
    } else if (ytReady && ytPlayer) {
      if (isMuted) ytPlayer.mute();
      else {
        ytPlayer.unMute();
        ytPlayer.setVolume(Number(mVol.value));
      }
    }
    if (isPlaying) mStatus.textContent = isMuted ? "Muted" : (useSynthFallback ? "Ambient Synth (YT blocked)" : "Playing");
  });

  mVol.addEventListener("input", () => {
    const v = Number(mVol.value);
    if (useLocalAudio) {
      bgAudio.volume = v / 100;
      if (v > 0 && isMuted) {
        isMuted = false;
        bgAudio.muted = false;
        mMute.classList.remove("muted");
      }
    } else if (useSynthFallback) {
      if (v > 0 && isMuted) {
        isMuted = false;
        mMute.classList.remove("muted");
      }
      if (masterGain) masterGain.gain.value = (v / 100) * 0.55;
    } else if (ytReady && ytPlayer) {
      if (v > 0 && isMuted) {
        isMuted = false;
        mMute.classList.remove("muted");
        ytPlayer.unMute();
      }
      ytPlayer.setVolume(v);
    }
  });

  mMvBtn.addEventListener("click", () => {
    const open = ytDock.classList.toggle("open");
    mMvBtn.classList.toggle("active", open);
  });

  // 8. Click-to-Enter
  const enterOverlay = document.getElementById("enterOverlay");
  const enterSite = () => {
    enterOverlay.classList.add("leaving");
    const v = document.getElementById("bgVideo");
    if (v && cfg.bgVideoUrl) {
      v.muted = true;
      v.play().catch(() => {});
    }
    toggleMusic(true);
  };

  document.getElementById("enterBtn").addEventListener("click", enterSite);
  enterOverlay.addEventListener("click", (e) => {
    if (e.target === enterOverlay) enterSite();
  });

  hydrate();
  startClock();
  updateNav();
})();
