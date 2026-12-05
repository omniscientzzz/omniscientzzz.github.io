/**
 * Personal Site Configuration (config.js)
 */
window.SITE_CONFIG = {
  brand: "undefined.lol",
  name: "𝓾𝓷𝓭𝓮𝓯𝓲𝓷𝓮𝓭/洛玥",
  handle: "𝓾𝓷𝓭𝓮𝓯𝓲𝓷𝓮𝓭",
  role: "𝓭𝓲𝓼𝓬𝓸𝓻𝓭 𝓫𝓸𝓽 𝓭𝓮𝓿𝓮𝓵𝓸𝓹𝓮𝓻 & 𝓯𝓹𝓼 𝓰𝓪𝓶𝓮𝓻",
  mood: "𝓵𝓪𝔃𝔂",
  timezone: "Asia/Taipei",
  timezoneCode: "UTC+8",

  // Avatar & background video
  avatarUrl: "./assets/avatar.jpg",
  bgVideoUrl: "./assets/bg.mp4",
  bgImageUrl: "",

  // Music player (direct Apple Music official audio stream — pure audio, looping, volume control, no embed card)
  music: {
    title: "LOADED (Sped Up) — Hkmk",
    audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/41/c1/03/41c1035d-b2ae-333a-3fae-af733fef8332/mzaf_11618541632494503538.plus.aac.p.m4a",
    appleMusicUrl: "",
    bilibiliBvid: "",
    youtubeId: "",
    defaultVolume: 20
  },

  // Panel 02 — About & Status Cards
  about: {
    filename: "ABOUT.MD",
    text: "𝓯𝔁𝔁𝓴𝓲𝓷𝓰 𝓽𝓲𝓻𝓮𝓭",
    traits: ["Discord Bot Dev", "FPS Gamer", "Night Owl", "Minimalist"],
    statusCards: [
      { label: "CURRENT MOOD", value: "𝓵𝓪𝔃𝔂" },
      { label: "FOCUS", value: "Discord Bot / FPS" },
      { label: "NOW PLAYING", value: "Loaded (Sped Up)" },
      { label: "TIMEZONE", value: "UTC+8" }
    ]
  },

  // Panel 03 — Code & Tech Stack (profile.ts stays permanently expanded)
  codeProfile: {
    roles: ["discord bot developer", "fps gamer"],
    languages: ["Python", "Lua", "Java", "C++"]
  },
  skills: [
    {
      group: "01 · Bot & Scripting",
      items: [
        {
          name: "Python",
          category: "Scripting",
          file: "stack/python.md",
          summary: "Primary language for Discord bot architecture, slash commands, and automation scripts."
        },
        {
          name: "Lua",
          category: "Scripting",
          file: "stack/lua.md",
          summary: "Lightweight scripting for game mods, plugins, and embedded logic."
        }
      ]
    },
    {
      group: "02 · Application & Systems",
      items: [
        {
          name: "Java",
          category: "Application",
          file: "stack/java.md",
          summary: "Object-oriented backend services, game server plugins, and cross-platform tools."
        },
        {
          name: "C++",
          category: "Systems",
          file: "stack/cpp.md",
          summary: "High-performance logic, algorithms, and low-level systems programming."
        }
      ]
    }
  ],

  // Panel 04 — Discord Bot Showcase (Xiaoyue / 小玥)
  bot: {
    name: "Xiaoyue (小玥)",
    badge: "APP ✓",
    status: "13 Cogs · Python 3",
    avatarUrl: "./assets/xiaoyue.jpg",
    tagline: "A high-performance, modular Discord community & security bot built with Python and discord.py — featuring tickets, anti-nuke protection, weighted giveaways, music, and Components V2.",
    inviteUrl: "https://discord.com/oauth2/authorize?client_id=1567209827011395644&permissions=8&integration_type=0&scope=bot",
    stats: [
      { label: "STACK", value: "Python / discord.py" },
      { label: "MODULES", value: "13 Cogs + SQLite" },
      { label: "ENGINE", value: "yt-dlp · Comp V2" }
    ],
    features: [
      { title: "Ticket Center & Transcripts", desc: "Multi-panel support tickets with cooldowns, staff roles, and auto HTML transcript archiving." },
      { title: "Anti-Nuke & Honeypot", desc: "Auto-Ban trap channels, raid defense, incident reports, and automatic binding/memory cleanup." },
      { title: "Weighted Giveaways & Roles", desc: "Message-gated weighted raffles plus persistent self-role panels synced with live server roles." },
      { title: "Music & Components V2", desc: "YouTube/Bilibili audio player via yt-dlp alongside borderless Components V2 announcement cards." }
    ],
    commands: [
      { cmd: "/send card", desc: "Borderless Components V2 panel" },
      { cmd: "/giveaway reroll", desc: "Weighted community giveaways" },
      { cmd: "/music_cookies", desc: "Hot-reload audio player cookies" },
      { cmd: "/help", desc: "Browse all 13 bot modules" }
    ]
  },

  // Panel 05 — Social Links
  discordId: "1340667322020397116",
  socials: [
    {
      index: "01",
      platform: "Discord",
      handle: "ルオ・ユエ ★☾",
      cta: "open profile",
      url: "https://discord.com/users/1340667322020397116"
    }
  ],

  outro: {
    heading: "See you under the crimson moon.",
    copyright: "© 2026 𝓾𝓷𝓭𝓮𝓯𝓲𝓷𝓮𝓭/洛玥"
  }
};
