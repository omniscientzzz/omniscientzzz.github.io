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
    tagline: "Modular Discord community & security bot built with Python and discord.py.",
    inviteUrl: "https://discord.com/oauth2/authorize?client_id=1567209827011395644&permissions=8&integration_type=0&scope=bot",
    stats: [
      { label: "STACK", value: "Python 3" },
      { label: "MODULES", value: "13 Cogs" },
      { label: "UI", value: "Comp V2" }
    ],
    // Interactive feature preview tabs (shown as live Discord-style cards)
    demos: [
      {
        id: "ticket",
        tab: "Ticket",
        command: "/ticket setup",
        channel: "#support-desk",
        title: "Support Ticket Center",
        desc: "Multi-panel ticket system (up to 3 panels per server) with staff role access, anti-spam cooldowns, and automatic HTML transcript archiving on close.",
        fields: [
          { name: "Panels", value: "Up to 3 independent panels" },
          { name: "Archive", value: "Auto HTML transcript export" }
        ],
        ctaLabel: "Open Ticket"
      },
      {
        id: "antinuke",
        tab: "Anti-Nuke",
        command: "/autoban setup",
        channel: "#security-logs",
        title: "Anti-Nuke & Honeypot Sentinel",
        desc: "Real-time raid defense with honeypot trap channels, automatic role stripping on suspicious mass actions, and structured incident reports.",
        fields: [
          { name: "Honeypot", value: "Instant ban on trap channel triggers" },
          { name: "Recovery", value: "Stripped-role log & incident vault" }
        ],
        ctaLabel: "Guard Active"
      },
      {
        id: "giveaway",
        tab: "Giveaway",
        command: "/giveaway reroll",
        channel: "#giveaways",
        title: "Weighted Giveaways Engine",
        desc: "Activity-gated giveaways that count messages only after start, with proportional message-weighted odds and anti-spam batched winner mentions.",
        fields: [
          { name: "Fairness", value: "Weighted by live chat activity" },
          { name: "Persistence", value: "Auto-resumes after bot restart" }
        ],
        ctaLabel: "Join Giveaway"
      },
      {
        id: "music",
        tab: "Music",
        command: "/play",
        channel: "#music-room",
        title: "High-Quality Music Player",
        desc: "Powered by yt-dlp supporting YouTube playlists & Bilibili streams, featuring a clean button panel (50%/100%/150% volume, loop) and auto-leave idle saver.",
        fields: [
          { name: "Sources", value: "YouTube · Playlists · Bilibili" },
          { name: "Controls", value: "Loop · Skip · Volume · Hot Cookies" }
        ],
        ctaLabel: "Now Playing"
      }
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
