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

  // Panel 04 — Discord Bot Showcase (edit your bot info here!)
  bot: {
    name: "LuoYue Bot",
    badge: "APP ✓",
    status: "Online · 24/7",
    avatarUrl: "",
    tagline: "A fast, lightweight Discord bot built with Python for server utility, moderation, and custom commands.",
    inviteUrl: "https://discord.com/users/1340667322020397116",
    stats: [
      { label: "STACK", value: "Python / discord.py" },
      { label: "COMMANDS", value: "Slash (/)" },
      { label: "UPTIME", value: "99.9%" }
    ],
    features: [
      { title: "Slash Commands", desc: "Clean native /commands with autocomplete and fast response." },
      { title: "Server Utility", desc: "Auto-roles, welcome cards, and quick moderation tools." },
      { title: "Custom Modules", desc: "Modular cogs built to add new features without downtime." },
      { title: "Low Latency", desc: "Optimized async Python event loop for instant feedback." }
    ],
    commands: [
      { cmd: "/help", desc: "Show all available commands" },
      { cmd: "/ping", desc: "Check bot latency & status" },
      { cmd: "/userinfo", desc: "Inspect a member profile" },
      { cmd: "/clear", desc: "Bulk delete recent messages" }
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
