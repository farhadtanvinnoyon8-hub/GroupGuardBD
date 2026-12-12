```javascript
/**
 * ============================================================================
 *  🛡️ GROUP GUARD — Full Rose+ Telegram Group Management Bot
 *  Platform : Cloudflare Workers + KV Storage (BOT_KV) + GitHub Auto-Deploy
 *  Features : Funny Mention+Quote Replies, Colored Buttons, Mini App Dashboard,
 *             13 Modules (No Anime/Photo spam), Force Sub, Night Mode, Feds.
 * ============================================================================
 */

const BOT_NAME = "Group Guard";

// ─── Default Funny Bengali Replies (Editable per-group via /setfunny or Dashboard) ───
const DEFAULT_FUNNY = {
  warn: "⚠️ ওয়ার্ন ({count}/{limit})! বেশি স্মার্টগিরি দেখাইও না, লিমিট পূর্ণ হলেই কিন্তু সোজা মঙ্গল গ্রহের রকেটে তুলে দেব!",
  warn_limit: "🚨 {count}/{limit} ওয়ার্ন কমপ্লিট! ধৈর্যের বাঁধ ভেঙে গেছে—এবার সোজা গ্রুপের বাইরে চালান ({action})!",
  ban: "🔨 অ্যাডমিন স্যারের হাতুড়ি পড়েছে! ডানে-বাঁয়ে না তাকিয়ে সোজা রাস্তা মাপো—বাই বাই!",
  unban: "🕊️ যাক, দয়া করে মুক্তি দেওয়া হলো! এবার ভদ্র হয়ে থেকো, নইলে আবার জেল!",
  kick: "🥾 বসের অর্ডারে আলতো করে লাথি মারা হলো! চাইলে আবার আসতে পারো, তবে ভদ্র হয়ে!",
  mute: "🤐 মুখে কসটেপ লাগিয়ে দেওয়া হলো! এখন শুধু চুপচাপ সবার গল্প পড়ো, কথা বলার পারমিশন নেই।",
  unmute: "🔊 মুখের কসটেপ খুলে দেওয়া হলো! এখন আবার বকবক করতে পারো।",
  purge: "🧹 ঝাড়ু মেরে {count}টি ময়লা (মেসেজ) সাফ করে দিয়েছি! গ্রুপ এখন চকচকে।",
  admin_vs_admin: "😂 গদি উল্টানোর স্বপ্ন দেখছ নাকি? {target} তো তোমার মতোই বস—এনার গায়ে হাত দেওয়ার পাওয়ার তোমার নেই!",
  not_admin: "🤨 অ্যাডমিন হওয়ার এত শখ? আগে বসদের মন জয় করে অ্যাডমিন হও, তারপর অর্ডার দিও!",
  self_action: "🤦‍♂️ নিজেকে নিজেই শাস্তি দেবে? ভাই, তোমার কি মাথা ঠিক আছে? যাও একটু ঠান্ডা পানি খাও!",
  target_bot: "😎 আমাকেই ধরতে এসেছ? আমি এই গ্রুপের পাহারাদার—আমাকে হাত দেওয়ার আগে দুবার ভেবো!",
  lock_links: "🚫 এই গ্রুপে লিংক ছড়ানো নিষেধ! লিংকটা ডাস্টবিনে ফেলে দিলাম, আগে নিয়ম শেখো!",
  lock_generic: "🔒 এখানে এখন {type} পাঠানো লক করা আছে—লুকিয়ে পাঠিয়ে লাভ নেই, আমার চোখ খুব তীক্ষ্ণ!",
  blacklist: "🧼 মুখের ভাষা খারাপ হচ্ছে! মেসেজ ডিলিট করে মুখে সাবান মেখে দিলাম—ভদ্রভাবে কথা বলো।",
  flood: "🌊 থামো ভাই থামো! মেসেজের বন্যা বইয়ে দিচ্ছ কেন? একটু শ্বাস নাও, শাস্তি ({action}) পেয়ে গেলে!",
  fsub: "📢 আগে আমাদের চ্যানেলে জয়েন করে আসো বস, তারপর এখানে আড্ডা দিও! নিচের বাটনে চাপ দাও।",
  nightmode: "🌙 এখন ঘুমের সময়! গ্রুপে নাইট মোড চলছে—সকাল হলে আবার কথা বলো, গুড নাইট!",
  captcha_ask: "🤖 ওয়েট! তুমি মানুষ নাকি রোবট? মানুষ হলে নিচের বাটনে চাপ দিয়ে প্রমাণ দাও!",
  captcha_pass: "✅ বাহ, আসল মানুষ পাওয়া গেছে! গ্রুপে স্বাগতম—এবার মন খুলে আড্ডা দাও!",
  welcome: "🎉 আরে {mention} চলে এসেছে! চা-নাস্তার ব্যবস্থা করো সবাই—{group}-এ স্বাগতম!",
  goodbye: "👋 {mention} আমাদের ছেড়ে চলে গেল... কী আর করা, ভালো থেকো বন্ধু!",
  afk_set: "😴 {mention} এখন ঘুমে/ব্যস্ত আছে (কারণ: {reason})। বিরক্ত কোরো না, ফিরে এলে কথা বলবে!",
  afk_back: "☀️ ওয়েলকাম ব্যাক {mention}! ঘুম/কাজ শেষ করে অবশেষে ফিরে এলে!",
  afk_mention: "💤 {target} এখন AFK আছে (কারণ: {reason})। একটু পরে কথা বোলো!",
  report: "🚨 লাল বাতি জ্বলে উঠেছে! অ্যাডমিনরা তাড়াতাড়ি আসো, এখানে একটা ঝামেলা হয়েছে!",
  rules_head: "📜 গ্রুপের সংবিধান নিচে দেওয়া হলো—না মানলে কিন্তু আমার হাতুড়ি রেডি আছে!"
};

const LOCK_TYPES = [
  "links", "forward", "photo", "video", "sticker",
  "gif", "voice", "audio", "document", "poll", "bots", "all"
];

const FUN_DATA = {
  roasts: [
    "তোমার বুদ্ধি আর আমার ফ্রি ইন্টারনেট—দুটোই খুব স্লো!",
    "তুমি কথা বললে গুগলও কনফিউজড হয়ে যায়, কী সার্চ করছ!",
    "তোমার মুখ দেখলে ওয়াইফাই সিগন্যালও লজ্জায় লাল হয়ে যায়!",
    "তুমি এতটাই ইউনিক যে, চায়ের কাপে চিনি না দিয়ে লবণ দিলেও বুঝবে না!",
    "ভাই, তুমি কি জন্ম থেকেই এত ফানি নাকি আলাদা কোচিং করেছ?"
  ],
  compliments: [
    "তুমি এই গ্রুপের আসল প্রাণ—তোমাকে ছাড়া আড্ডা জমেই না! ✨",
    "তোমার সেন্স অব হিউমার একদম ১০/১০! 🔥",
    "তুমি থাকলে গ্রুপের ভাইবটাই বদলে যায়—বস লেভেল মানুষ! 👑",
    "তোমার মতো পজিটিভ মানুষ সব গ্রুপে একজন থাকা উচিত! 🌟"
  ],
  truths: [
    "জীবনে সবচেয়ে বড় কোন মিথ্যা কথাটা বন্ধুদের বলেছ?",
    "এই গ্রুপে তোমার সবচেয়ে পছন্দের মানুষ কে?",
    "ফোনের গ্যালারিতে সবচেয়ে অদ্ভুত ছবি কোনটা আছে?",
    "স্কুল/কলেজে কখনো ক্লাস ফাঁকি দিয়ে ধরা পড়েছ?"
  ],
  dares: [
    "গ্রুপে এখনই একটা ফানি ভয়েস নোট পাঠাও!",
    "পরের ৩টা মেসেজ শুধু ইমোজি দিয়ে লিখবে!",
    "গ্রুপের একজন অ্যাডমিনকে প্রশংসা করে ৩ লাইন লেখো!",
    "নিজের নামের উল্টো বানান লিখে চ্যাটে পাঠাও!"
  ],
  wyr: [
    "সারা জীবন ফ্রি বিরিয়ানি খাবে, নাকি সারা জীবন ফ্রি আনলিমিটেড ইন্টারনেট?",
    "অদৃশ্য হওয়ার পাওয়ার চাই, নাকি মানুষের মনের কথা পড়ার পাওয়ার?",
    "ভবিষ্যতে যেতে চাও, নাকি অতীতে গিয়ে একটা ভুল ঠিক করতে চাও?"
  ],
  jokes: [
    "শিক্ষক: বলো তো, পৃথিবী কেন ঘোরে? ছাত্র: স্যার, এক জায়গায় দাঁড়িয়ে থাকতে থাকতে পা ব্যথা হয়ে যায় তাই!",
    "বন্ধু ১: ভাই, আমার ফোনে চার্জ থাকে না! বন্ধু ২: ফোনে চার্জার না লাগিয়ে চার্জে বসলে তো থাকবেই না!",
    "ডাক্তার: আপনি কি দিনে ঘুমের ওষুধ খান? রোগী: না স্যার, রাতে খাই—দিনে খেলে অফিসের বস আমাকে ঘুমে পাঠিয়ে দেবে!"
  ],
  facts: [
    "অক্টোপাসের ৩টি হৃদপিণ্ড এবং নীল রঙের রক্ত থাকে!",
    "মধু কখনোই নষ্ট হয় না—হাজার বছর পরও তা খাওয়া যায়!",
    "শুক্র গ্রহে একটি দিন তার একটি বছরের চেয়েও বড়!",
    "মানুষের মস্তিষ্ক প্রতিদিন প্রায় ৫০,০০০ থেকে ৭০,০০০ চিন্তা তৈরি করে!"
  ],
  eightball: [
    "হ্যাঁ, ১০০% নিশ্চিত! ✅", "খুব সম্ভবত হ্যাঁ! 👍", "এখনই বলা যাচ্ছে না, পরে আবার জিজ্ঞেস করো 🔮",
    "আমার মনে হয় না ❌", "স্বপ্নেও না ভাই! 😂", "অবশ্যই হবে, এগিয়ে যাও! 🚀"
  ]
};

// ─── Helper Utilities ───
function escHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function userMention(user) {
  if (!user) return "কেউ একজন";
  const name = escHtml([user.first_name, user.last_name].filter(Boolean).join(" ") || user.username || "User");
  return `<a href="tg://user?id=${user.id}">${name}</a>`;
}

function formatQuote(title, body, footer = "") {
  let text = `◈ <b>${title}</b>\n<blockquote>${body}</blockquote>`;
  if (footer) text += `\n<i>— ${footer}</i>`;
  return text;
}

function fillVars(template, vars = {}) {
  let out = template || "";
  for (const [k, v] of Object.entries(vars)) {
    out = out.replaceAll(`{${k}}`, String(v ?? ""));
  }
  return out;
}

function parseDuration(str) {
  if (!str) return null;
  const m = String(str).trim().match(/^(\d+)(s|m|h|d|w)$/i);
  if (!m) return null;
  const n = parseInt(m[1], 10);
  const unit = m[2].toLowerCase();
  const mult = { s: 1, m: 60, h: 3600, d: 86400, w: 604800 }[unit];
  return n * mult;
}

function parseButtons(rawText) {
  // Syntax: [Button Text](https://example.com)
  const buttons = [];
  const cleanText = rawText.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, label, url) => {
    buttons.push({ text: label.trim(), url: url.trim(), style: "primary" });
    return "";
  }).trim();
  const rows = [];
  for (let i = 0; i < buttons.length; i += 2) {
    rows.push(buttons.slice(i, i + 2));
  }
  return { text: cleanText, rows };
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ─── Telegram API Wrapper ───
async function tg(env, method, payload = {}) {
  const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  try {
    return await res.json();
  } catch {
    return { ok: false };
  }
}

async function sendQuotedReply(env, chatId, replyToId, title, body, opts = {}) {
  const payload = {
    chat_id: chatId,
    text: formatQuote(title, body, opts.footer || ""),
    parse_mode: "HTML",
    link_preview_options: { is_disabled: true },
    ...(replyToId ? { reply_parameters: { message_id: replyToId, allow_sending_without_reply: true } } : {}),
    ...(opts.reply_markup ? { reply_markup: opts.reply_markup } : {})
  };
  return tg(env, "sendMessage", payload);
}

async function deleteLater(env, ctx, chatId, messageId, seconds) {
  if (!messageId || !seconds || seconds <= 0) return;
  const waitMs = Math.min(seconds, 25) * 1000;
  ctx.waitUntil(
    new Promise((r) => setTimeout(r, waitMs)).then(() =>
      tg(env, "deleteMessage", { chat_id: chatId, message_id: messageId })
    )
  );
}

// ─── KV Storage Helpers ───
function defaultGroupConfig(chatId, title = "Group") {
  return {
    id: chatId,
    title,
    welcome: { enabled: true, text: DEFAULT_FUNNY.welcome, media: null, mediaType: null, buttons: [], cleanLast: true, lastMsgId: null, autoDelete: 0 },
    goodbye: { enabled: true, text: DEFAULT_FUNNY.goodbye, autoDelete: 0 },
    captcha: { enabled: false, mode: "button", timeout: 60 },
    locks: { links: false, forward: false, photo: false, video: false, sticker: false, gif: false, voice: false, audio: false, document: false, poll: false, bots: false, all: false },
    blacklist: [],
    flood: { limit: 0, mode: "mute" },
    antiraid: false,
    warnLimit: 3,
    warnMode: "ban",
    warns: {},
    approved: [],
    notes: {},
    filters: {},
    rules: "",
    cleanService: true,
    cleanCommand: false,
    logChannel: null,
    fsub: "",
    nightMode: { enabled: false, start: 0, end: 6 },
    fedId: null,
    funny: {},
    stats: {},
    karma: {}
  };
}

async function getGroup(env, chatId, title) {
  const raw = await env.BOT_KV.get(`grp:${chatId}`, "json");
  if (!raw) return defaultGroupConfig(chatId, title);
  if (title && raw.title !== title) raw.title = title;
  // Backfill any missing keys cleanly
  const def = defaultGroupConfig(chatId, raw.title);
  return {
    ...def,
    ...raw,
    welcome: { ...def.welcome, ...(raw.welcome || {}) },
    goodbye: { ...def.goodbye, ...(raw.goodbye || {}) },
    captcha: { ...def.captcha, ...(raw.captcha || {}) },
    locks: { ...def.locks, ...(raw.locks || {}) },
    flood: { ...def.flood, ...(raw.flood || {}) },
    nightMode: { ...def.nightMode, ...(raw.nightMode || {}) },
    funny: { ...(raw.funny || {}) }
  };
}

async function saveGroup(env, chatId, cfg) {
  await env.BOT_KV.put(`grp:${chatId}`, JSON.stringify(cfg));
  // Register group in index for Owner stats/broadcast & Dashboard
  const index = (await env.BOT_KV.get("meta:groups", "json")) || {};
  if (!index[chatId] || index[chatId] !== cfg.title) {
    index[chatId] = cfg.title || String(chatId);
    await env.BOT_KV.put("meta:groups", JSON.stringify(index));
  }
}

function getFunny(cfg, key, vars = {}) {
  const tpl = (cfg.funny && cfg.funny[key]) || DEFAULT_FUNNY[key] || "";
  return fillVars(tpl, vars);
}

async function cacheUser(env, user) {
  if (!user || !user.id) return;
  if (user.username) {
    await env.BOT_KV.put(`uname:${user.username.toLowerCase()}`, JSON.stringify({
      id: user.id,
      first_name: user.first_name || "",
      last_name: user.last_name || "",
      username: user.username
    }), { expirationTtl: 86400 * 30 });
  }
}

async function resolveTarget(env, msg, arg) {
  if (msg.reply_to_message && msg.reply_to_message.from) {
    return msg.reply_to_message.from;
  }
  if (!arg) return null;
  const clean = arg.trim();
  if (/^\d+$/.test(clean)) {
    const res = await tg(env, "getChatMember", { chat_id: msg.chat.id, user_id: Number(clean) });
    if (res.ok && res.result?.user) return res.result.user;
    return { id: Number(clean), first_name: `User ${clean}` };
  }
  if (clean.startsWith("@")) {
    const cached = await env.BOT_KV.get(`uname:${clean.slice(1).toLowerCase()}`, "json");
    if (cached) return cached;
  }
  return null;
}

async function getMemberStatus(env, chatId, userId) {
  const res = await tg(env, "getChatMember", { chat_id: chatId, user_id: userId });
  if (!res.ok) return null;
  return res.result?.status || null;
}

function isAdminStatus(status) {
  return status === "creator" || status === "administrator";
}

async function logAction(env, cfg, text) {
  if (!cfg.logChannel) return;
  await tg(env, "sendMessage", {
    chat_id: cfg.logChannel,
    text: formatQuote(`📋 ${BOT_NAME} Log — ${escHtml(cfg.title)}`, text),
    parse_mode: "HTML"
  });
}

// ─── Command Center UI (Rozex-style Floating 3-Column Grid + Colored Buttons) ───
const MODULES = {
  admin: {
    title: "Admin & Group Setup",
    body: [
      "› <code>/adminlist</code> · <code>/staff</code> — অ্যাডমিন লিস্ট দেখো",
      "› <code>/promote</code> · <code>/demote</code> — অ্যাডমিন বানাও/সরাও",
      "› <code>/title &lt;text&gt;</code> — অ্যাডমিন টাইটেল সেট করো",
      "› <code>/setgtitle</code> · <code>/setgdesc</code> · <code>/invitelink</code>",
      "› <code>/setfunny &lt;key&gt; &lt;text&gt;</code> — ফানি রিপ্লাই এডিট"
    ].join("\n")
  },
  bans: {
    title: "Bans, Mutes & Kicks",
    body: [
      "› <code>/ban</code> · <code>/dban</code> · <code>/sban</code> · <code>/tban 10m</code>",
      "› <code>/unban</code> — ব্যান থেকে মুক্তি দাও",
      "› <code>/mute</code> · <code>/dmute</code> · <code>/smute</code> · <code>/tmute 1h</code>",
      "› <code>/unmute</code> — মুখের কসটেপ খোলো",
      "› <code>/kick</code> · <code>/dkick</code> · <code>/skick</code> · <code>/softban</code> · <code>/kickme</code>",
      "<i>Reply, @username বা numeric ID সাপোর্ট করে।</i>"
    ].join("\n")
  },
  warns: {
    title: "Warnings & Approvals",
    body: [
      "› <code>/warn</code> · <code>/dwarn</code> · <code>/swarn</code> · <code>/warns</code>",
      "› <code>/rmwarn</code> · <code>/unwarn</code> · <code>/resetwarn</code> · <code>/resetallwarns</code>",
      "› <code>/warnlimit &lt;n&gt;</code> · <code>/warnmode ban|mute|kick</code>",
      "› <code>/approve</code> · <code>/unapprove</code> · <code>/approved</code> — হোয়াইটলিস্ট"
    ].join("\n")
  },
  greetings: {
    title: "Greetings & CAPTCHA",
    body: [
      "› <code>/welcome on|off</code> · <code>/setwelcome</code> · <code>/resetwelcome</code>",
      "› <code>/welcomedelete &lt;sec&gt;</code> — অটো-ডিলিট টাইমার",
      "› <code>/goodbye on|off</code> · <code>/setgoodbye</code> · <code>/resetgoodbye</code>",
      "› <code>/captcha on|off</code> · <code>/captchamode button|math|emoji</code>",
      "<i>Welcome-এ ছবি/ভিডিও রিপ্লাই ও [Button](url) সাপোর্ট করে।</i>"
    ].join("\n")
  },
  locks: {
    title: "Locks, Blocklists & Night Mode",
    body: [
      "› <code>/lock &lt;type&gt;</code> · <code>/unlock &lt;type&gt;</code> · <code>/locks</code> · <code>/locktypes</code>",
      "› <code>/lockall</code> · <code>/unlockall</code> — এক ক্লিকে সব লক/আনলক",
      "› <code>/addblocklist &lt;word&gt;</code> · <code>/rmblocklist</code> · <code>/blacklist</code>",
      "› <code>/fsub @channel|off</code> — Force Subscribe চালু/বন্ধ",
      "› <code>/nightmode on|off [0 6]</code> — রাতের অটো গ্রুপ লক (BD Time)"
    ].join("\n")
  },
  flood: {
    title: "Anti-Flood & Anti-Raid",
    body: [
      "› <code>/flood</code> — ফ্লাড সেটিংস দেখো",
      "› <code>/setflood &lt;n|off&gt;</code> — একটানা মেসেজ লিমিট",
      "› <code>/floodmode mute|ban|kick|warn</code> — স্প্যাম শাস্তি",
      "› <code>/antiraid on|off</code> — হঠাৎ রেইড হলে নতুন জয়েন আটকানো"
    ].join("\n")
  },
  feds: {
    title: "Federations (Multi-Group Ban)",
    body: [
      "› <code>/newfed &lt;name&gt;</code> · <code>/delfed</code> — নতুন ফেড বানাও",
      "› <code>/joinfed &lt;fed_id&gt;</code> · <code>/leavefed</code> · <code>/fedinfo</code>",
      "› <code>/fban</code> · <code>/unfban</code> — একসাথে সব যুক্ত গ্রুপে গ্লোবাল ব্যান"
    ].join("\n")
  },
  notes: {
    title: "Notes, Filters & Rules",
    body: [
      "› <code>/save &lt;name&gt; &lt;text&gt;</code> · <code>/get &lt;name&gt;</code> · <code>#name</code>",
      "› <code>/notes</code> · <code>/clear &lt;name&gt;</code>",
      "› <code>/filter &lt;word&gt; &lt;reply&gt;</code> · <code>/stop &lt;word&gt;</code> · <code>/filters</code>",
      "› <code>/rules</code> · <code>/setrules &lt;text&gt;</code> · <code>/clearrules</code>"
    ].join("\n")
  },
  cleaning: {
    title: "Purges, Pins & Cleaning",
    body: [
      "› <code>/del</code> · <code>/purge</code> — একসাথে অনেক মেসেজ ডিলিট",
      "› <code>/pin</code> · <code>/unpin</code> · <code>/unpinall</code>",
      "› <code>/cleanservice on|off</code> — Join/Leave মেসেজ অটো-ডিলিট",
      "› <code>/cleancommand on|off</code> — কমান্ড মেসেজ অটো-ডিলিট"
    ].join("\n")
  },
  logs: {
    title: "Logs, Connections & Reports",
    body: [
      "› <code>/setlog &lt;channel_id&gt;</code> · <code>/unsetlog</code> · <code>/logchannel</code>",
      "› <code>/connect &lt;group_id&gt;</code> · <code>/disconnect</code> · <code>/mygroups</code>",
      "› <code>/report</code> · <code>@admin</code> — অ্যাডমিনদের জরুরি রিপোর্ট"
    ].join("\n")
  },
  stats: {
    title: "Stats, Karma & Panel",
    body: [
      "› <code>/top</code> · <code>/leaderboard</code> — সেরা অ্যাক্টিভ মেম্বার",
      "› <code>/profile</code> · <code>/stats</code> · <code>/karma</code>",
      "› কারও মেসেজে <code>+</code> বা <code>thanks</code> রিপ্লাই দিলে Karma +1",
      "› <code>/panel</code> · <code>/dashboard</code> — সেটিংস ও Mini App"
    ].join("\n")
  },
  utils: {
    title: "Utils, AFK & Backup",
    body: [
      "› <code>/afk [reason]</code> — ব্যস্ত থাকা জানাও",
      "› <code>/id</code> · <code>/info</code> · <code>/chatinfo</code> · <code>/ping</code>",
      "› <code>/export</code> — গ্রুপের সব সেটিংস JSON ব্যাকআপ",
      "› <code>/dice</code> · <code>/dart</code> · <code>/basketball</code> · <code>/football</code> · <code>/slot</code>"
    ].join("\n")
  },
  fun: {
    title: "Fun, Roasts & Guide",
    body: [
      "› <code>/roast</code> · <code>/compliment</code> · <code>/joke</code> · <code>/fact</code>",
      "› <code>/truth</code> · <code>/dare</code> · <code>/wyr</code> · <code>/8ball</code> · <code>/coin</code> · <code>/choose</code>",
      "› <code>/ship</code> · <code>/iq</code> · <code>/aura</code> · <code>/rate</code>",
      "› <code>/slap</code> · <code>/hug</code> · <code>/pat</code> · <code>/bonk</code>"
    ].join("\n")
  }
};

function buildModuleKeyboard(activeKey = "") {
  const lbl = (k, text) => (k === activeKey ? `· ${text} ·` : text);
  return {
    inline_keyboard: [
      [
        { text: lbl("admin", "Admin"), callback_data: "mod:admin" },
        { text: lbl("bans", "Bans & Mutes"), callback_data: "mod:bans" },
        { text: lbl("warns", "Warns"), callback_data: "mod:warns" }
      ],
      [
        { text: lbl("greetings", "Greetings"), callback_data: "mod:greetings" },
        { text: lbl("locks", "Locks"), callback_data: "mod:locks" },
        { text: lbl("flood", "Flood / Raid"), callback_data: "mod:flood" }
      ],
      [
        { text: lbl("feds", "Federations"), callback_data: "mod:feds" },
        { text: lbl("notes", "Notes / Filters"), callback_data: "mod:notes" },
        { text: lbl("cleaning", "Cleaning"), callback_data: "mod:cleaning" }
      ],
      [
        { text: lbl("logs", "Topics / Logs"), callback_data: "mod:logs" },
        { text: lbl("stats", "Stats / Karma"), callback_data: "mod:stats" },
        { text: lbl("utils", "Utils / AFK"), callback_data: "mod:utils" }
      ],
      [
        { text: lbl("fun", "Fun & Guide"), callback_data: "mod:fun" },
        { text: "Home", callback_data: "mod:home", style: "primary" },
        { text: "Close", callback_data: "mod:close", style: "danger" }
      ]
    ]
  };
}

function buildHomePayload(botUsername, origin) {
  const body = [
    `স্বাগতম <b>${BOT_NAME}</b>-এ — দ্রুত, ক্লিন ও ফানি ফুল গ্রুপ ম্যানেজমেন্ট বট!`,
    "├ অটো-মডারেশন, ব্যান, মিউট, কিক ও ওয়ার্ন",
    "├ স্মার্ট লক, ব্লকলিস্ট, অ্যান্টি-ফ্লাড ও নাইট মোড",
    "├ ওয়েলকাম, ক্যাপচা, ফিল্টার, নোটস ও ফেডারেশন",
    "└ লাইভ Mini App ড্যাশবোর্ড ও কাস্টম ফানি রিপ্লাই"
  ].join("\n");

  const kb = {
    inline_keyboard: [
      [
        {
          text: "+ Add to Group",
          url: `https://t.me/${botUsername}?startgroup=true`,
          style: "primary"
        }
      ],
      [
        {
          text: "Open Dashboard",
          web_app: { url: `${origin}/dashboard` },
          style: "success"
        },
        {
          text: "Commands",
          callback_data: "mod:menu",
          style: "primary"
        }
      ]
    ]
  };

  return {
    text: formatQuote(`${BOT_NAME} — Smart Group Security`, body, "Cloudflare 24/7 · Tap below to start"),
    reply_markup: kb
  };
}

function buildGroupPanelKeyboard(cfg, origin) {
  const onOff = (val) => (val ? "ON ✅" : "OFF ❌");
  const st = (val) => (val ? "success" : "danger");
  const cid = cfg.id;
  return {
    inline_keyboard: [
      [
        { text: `Welcome: ${onOff(cfg.welcome.enabled)}`, callback_data: `cfg:${cid}:welcome`, style: st(cfg.welcome.enabled) },
        { text: `Goodbye: ${onOff(cfg.goodbye.enabled)}`, callback_data: `cfg:${cid}:goodbye`, style: st(cfg.goodbye.enabled) }
      ],
      [
        { text: `Captcha: ${onOff(cfg.captcha.enabled)}`, callback_data: `cfg:${cid}:captcha`, style: st(cfg.captcha.enabled) },
        { text: `Clean Join: ${onOff(cfg.cleanService)}`, callback_data: `cfg:${cid}:cleanservice`, style: st(cfg.cleanService) }
      ],
      [
        { text: `Link Lock: ${onOff(cfg.locks.links)}`, callback_data: `cfg:${cid}:lock_links`, style: st(cfg.locks.links) },
        { text: `Fwd Lock: ${onOff(cfg.locks.forward)}`, callback_data: `cfg:${cid}:lock_forward`, style: st(cfg.locks.forward) }
      ],
      [
        { text: `Anti-Raid: ${onOff(cfg.antiraid)}`, callback_data: `cfg:${cid}:antiraid`, style: st(cfg.antiraid) },
        { text: `Night Mode: ${onOff(cfg.nightMode.enabled)}`, callback_data: `cfg:${cid}:nightmode`, style: st(cfg.nightMode.enabled) }
      ],
      [
        { text: "🎛️ Open Full Mini App", url: `${origin}/dashboard`, style: "primary" }
      ],
      [
        { text: "Close", callback_data: "mod:close", style: "danger" }
      ]
    ]
  };
}

// ─── Main Update Router ───
async function handleUpdate(update, env, ctx, origin) {
  if (update.callback_query) {
    return handleCallback(update.callback_query, env, ctx, origin);
  }
  if (update.chat_member) {
    return handleChatMember(update.chat_member, env, ctx);
  }
  const msg = update.message;
  if (!msg) return;

  if (msg.from) await cacheUser(env, msg.from);

  // Service Messages (Join / Leave)
  if (msg.new_chat_members || msg.left_chat_member) {
    return handleServiceMessage(msg, env, ctx);
  }

  const chat = msg.chat;
  const isGroup = chat.type === "group" || chat.type === "supergroup";
  const text = (msg.text || msg.caption || "").trim();

  // Check AFK return or mentions in group
  if (isGroup && msg.from && !msg.from.is_bot) {
    await handleGroupPassiveChecks(msg, env, ctx);
  }

  // Handle commands
  if (text.startsWith("/") || text.startsWith("#") || text.toLowerCase().includes("@admin")) {
    return handleCommandOrTrigger(msg, env, ctx, origin);
  }

  // Group Auto-Moderation (Locks, Blacklist, Flood, FSub, Night Mode, Filters, Karma)
  if (isGroup && msg.from && !msg.from.is_bot) {
    return handleGroupMessageGuards(msg, env, ctx);
  }
}

// ─── Service Messages: Welcome, Goodbye, Captcha, Anti-Raid, CleanService ───
async function handleServiceMessage(msg, env, ctx) {
  const chatId = msg.chat.id;
  const cfg = await getGroup(env, chatId, msg.chat.title);

  if (cfg.cleanService) {
    await tg(env, "deleteMessage", { chat_id: chatId, message_id: msg.message_id });
  }

  // New Members Joined
  if (msg.new_chat_members) {
    for (const member of msg.new_chat_members) {
      if (member.is_bot) {
        if (cfg.locks.bots) {
          const adderStatus = await getMemberStatus(env, chatId, msg.from.id);
          if (!isAdminStatus(adderStatus)) {
            await tg(env, "banChatMember", { chat_id: chatId, user_id: member.id });
          }
        }
        continue;
      }

      // Check Federation Ban
      if (cfg.fedId) {
        const fed = await env.BOT_KV.get(`fed:${cfg.fedId}`, "json");
        if (fed && fed.banned && fed.banned[member.id]) {
          await tg(env, "banChatMember", { chat_id: chatId, user_id: member.id });
          await sendQuotedReply(env, chatId, null, "🌐 Federation Ban",
            `${userMention(member)} — এই ইউজার ফেডারেশন (<b>${escHtml(fed.name)}</b>) থেকে গ্লোবালি ব্যানড! সাথে সাথে বের করে দেওয়া হলো।`);
          continue;
        }
      }

      // Anti-Raid Check
      if (cfg.antiraid) {
        await tg(env, "banChatMember", { chat_id: chatId, user_id: member.id, until_date: Math.floor(Date.now() / 1000) + 3600 });
        continue;
      }

      // Captcha Check
      if (cfg.captcha.enabled) {
        await tg(env, "restrictChatMember", {
          chat_id: chatId,
          user_id: member.id,
          permissions: { can_send_messages: false }
        });

        let promptText = getFunny(cfg, "captcha_ask");
        let buttons = [];
        if (cfg.captcha.mode === "math") {
          const a = Math.floor(Math.random() * 9) + 1;
          const b = Math.floor(Math.random() * 9) + 1;
          const ans = a + b;
          const wrong1 = ans + 1;
          const wrong2 = Math.max(1, ans - 2);
          const opts = [ans, wrong1, wrong2].sort(() => Math.random() - 0.5);
          promptText += `\n\n🧮 হিসাব করো: <b>${a} + ${b} = ?</b>`;
          buttons = [opts.map((v) => ({
            text: String(v),
            callback_data: `cap:${member.id}:${v === ans ? "ok" : "no"}`,
            style: "primary"
          }))];
        } else if (cfg.captcha.mode === "emoji") {
          const emojis = ["🍎", "🚗", "🐶", "⚽"];
          const target = pickRandom(emojis);
          promptText += `\n\n🎯 নিচের কোনটি ${target} — চাপ দাও:`;
          buttons = [emojis.map((e) => ({
            text: e,
            callback_data: `cap:${member.id}:${e === target ? "ok" : "no"}`,
            style: "primary"
          }))];
        } else {
          buttons = [[{
            text: "✅ আমি মানুষ (Verify)",
            callback_data: `cap:${member.id}:ok`,
            style: "success"
          }]];
        }

        const sent = await sendQuotedReply(env, chatId, null, "🛡️ হিউম্যান ভেরিফিকেশন",
          `${userMention(member)} — ${promptText}`, {
            reply_markup: { inline_keyboard: buttons }
          });
        if (sent.ok && sent.result?.message_id) {
          deleteLater(env, ctx, chatId, sent.result.message_id, 25);
        }
        continue;
      }

      // Welcome Message
      if (cfg.welcome.enabled) {
        if (cfg.welcome.cleanLast && cfg.welcome.lastMsgId) {
          await tg(env, "deleteMessage", { chat_id: chatId, message_id: cfg.welcome.lastMsgId });
        }
        const welcomeBody = fillVars(cfg.welcome.text || DEFAULT_FUNNY.welcome, {
          mention: userMention(member),
          name: escHtml(member.first_name || "বন্ধু"),
          group: escHtml(msg.chat.title || "Group")
        });
        const formatted = formatQuote(`🎉 স্বাগতম — ${escHtml(msg.chat.title || "Group")}`, welcomeBody);
        const reply_markup = cfg.welcome.buttons?.length ? { inline_keyboard: cfg.welcome.buttons } : undefined;

        let sent;
        if (cfg.welcome.media && cfg.welcome.mediaType === "photo") {
          sent = await tg(env, "sendPhoto", { chat_id: chatId, photo: cfg.welcome.media, caption: formatted, parse_mode: "HTML", reply_markup });
        } else if (cfg.welcome.media && cfg.welcome.mediaType === "video") {
          sent = await tg(env, "sendVideo", { chat_id: chatId, video: cfg.welcome.media, caption: formatted, parse_mode: "HTML", reply_markup });
        } else {
          sent = await tg(env, "sendMessage", { chat_id: chatId, text: formatted, parse_mode: "HTML", reply_markup });
        }

        if (sent?.ok && sent.result?.message_id) {
          cfg.welcome.lastMsgId = sent.result.message_id;
          await saveGroup(env, chatId, cfg);
          if (cfg.welcome.autoDelete > 0) {
            deleteLater(env, ctx, chatId, sent.result.message_id, cfg.welcome.autoDelete);
          }
        }
      }
    }
  }

  // Member Left
  if (msg.left_chat_member && !msg.left_chat_member.is_bot && cfg.goodbye.enabled) {
    const byeBody = fillVars(cfg.goodbye.text || DEFAULT_FUNNY.goodbye, {
      mention: userMention(msg.left_chat_member),
      name: escHtml(msg.left_chat_member.first_name || "বন্ধু"),
      group: escHtml(msg.chat.title || "Group")
    });
    const sent = await sendQuotedReply(env, chatId, null, "👋 বিদায়!", byeBody);
    if (sent.ok && cfg.goodbye.autoDelete > 0) {
      deleteLater(env, ctx, chatId, sent.result.message_id, cfg.goodbye.autoDelete);
    }
  }
}

async function handleChatMember() {
  // Handled cleanly via service message or member updates
}

// ─── Passive Checks: AFK, Stats, Karma ───
async function handleGroupPassiveChecks(msg, env, ctx) {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const text = (msg.text || "").trim();

  // Check if sender was AFK
  const afkKey = `afk:${userId}`;
  const senderAfk = await env.BOT_KV.get(afkKey, "json");
  if (senderAfk && !text.startsWith("/afk")) {
    await env.BOT_KV.delete(afkKey);
    const cfg = await getGroup(env, chatId, msg.chat.title);
    await sendQuotedReply(env, chatId, msg.message_id, "☀️ AFK শেষ!",
      getFunny(cfg, "afk_back", { mention: userMention(msg.from) }));
  }

  // Check if replying to an AFK user
  if (msg.reply_to_message?.from && msg.reply_to_message.from.id !== userId) {
    const targetAfk = await env.BOT_KV.get(`afk:${msg.reply_to_message.from.id}`, "json");
    if (targetAfk) {
      const cfg = await getGroup(env, chatId, msg.chat.title);
      await sendQuotedReply(env, chatId, msg.message_id, "💤 ইউজার ব্যস্ত (AFK)",
        getFunny(cfg, "afk_mention", {
          target: userMention(msg.reply_to_message.from),
          reason: escHtml(targetAfk.reason || "বলে যায়নি")
        }));
    }

    // Karma +1 trigger
    if (/^(\+|thanks|thank you|thx|ধন্যবাদ|ধন্যবাদ ভাই|❤️|🔥)$/i.test(text) && !msg.reply_to_message.from.is_bot) {
      const cfg = await getGroup(env, chatId, msg.chat.title);
      const tid = String(msg.reply_to_message.from.id);
      cfg.karma[tid] = (cfg.karma[tid] || 0) + 1;
      await saveGroup(env, chatId, cfg);
      await sendQuotedReply(env, chatId, msg.message_id, "⭐ Karma +1",
        `${userMention(msg.reply_to_message.from)} — তোমার Karma এখন <b>${cfg.karma[tid]}</b>! (দিয়েছে: ${userMention(msg.from)})`);
    }
  }
}

// ─── Group Guards: Night Mode, FSub, Locks, Blacklist, Flood, Filters ───
async function handleGroupMessageGuards(msg, env, ctx) {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const cfg = await getGroup(env, chatId, msg.chat.title);

  // Track simple message stats (lightweight)
  const uid = String(userId);
  const uname = msg.from.first_name || "User";
  if (!cfg.stats[uid]) cfg.stats[uid] = { n: uname, c: 0 };
  cfg.stats[uid].c += 1;
  cfg.stats[uid].n = uname;
  if (cfg.stats[uid].c % 5 === 1) {
    ctx.waitUntil(saveGroup(env, chatId, cfg));
  }

  // Exempt admins & approved users from guards
  const status = await getMemberStatus(env, chatId, userId);
  const isExempt = isAdminStatus(status) || cfg.approved.includes(userId);

  if (!isExempt) {
    // 1. Night Mode (Bangladesh Time UTC+6)
    if (cfg.nightMode.enabled) {
      const bdHour = (new Date().getUTCHours() + 6) % 24;
      const { start, end } = cfg.nightMode;
      const inNight = start < end ? (bdHour >= start && bdHour < end) : (bdHour >= start || bdHour < end);
      if (inNight) {
        await tg(env, "deleteMessage", { chat_id: chatId, message_id: msg.message_id });
        const sent = await sendQuotedReply(env, chatId, null, "🌙 নাইট মোড চালু",
          `${userMention(msg.from)} — ${getFunny(cfg, "nightmode")}`);
        if (sent.ok) deleteLater(env, ctx, chatId, sent.result.message_id, 10);
        return;
      }
    }

    // 2. Force Subscribe
    if (cfg.fsub) {
      const subRes = await tg(env, "getChatMember", { chat_id: cfg.fsub, user_id: userId });
      const subStatus = subRes.ok ? subRes.result?.status : null;
      if (!subStatus || subStatus === "left" || subStatus === "kicked") {
        await tg(env, "deleteMessage", { chat_id: chatId, message_id: msg.message_id });
        const chName = cfg.fsub.replace(/^@/, "");
        const sent = await sendQuotedReply(env, chatId, null, "📢 চ্যানেল জয়েন বাধ্যতামূলক",
          `${userMention(msg.from)} — ${getFunny(cfg, "fsub")}`, {
            reply_markup: {
              inline_keyboard: [[{ text: "📢 চ্যানেলে জয়েন করো", url: `https://t.me/${chName}`, style: "primary" }]]
            }
          });
        if (sent.ok) deleteLater(env, ctx, chatId, sent.result.message_id, 15);
        return;
      }
    }

    // 3. Locks
    const text = msg.text || msg.caption || "";
    const hasLink = /(https?:\/\/|t\.me\/|www\.)/i.test(text) ||
      (msg.entities || []).some((e) => e.type === "url" || e.type === "text_link");

    let violatedLock = null;
    if (cfg.locks.all) violatedLock = "সব মেসেজ";
    else if (cfg.locks.links && hasLink) violatedLock = "links";
    else if (cfg.locks.forward && (msg.forward_origin || msg.forward_from || msg.forward_from_chat)) violatedLock = "ফরোয়ার্ড মেসেজ";
    else if (cfg.locks.photo && msg.photo) violatedLock = "ছবি";
    else if (cfg.locks.video && msg.video) violatedLock = "ভিডিও";
    else if (cfg.locks.sticker && msg.sticker) violatedLock = "স্টিকার";
    else if (cfg.locks.gif && msg.animation) violatedLock = "GIF";
    else if (cfg.locks.voice && msg.voice) violatedLock = "ভয়েস";
    else if (cfg.locks.audio && msg.audio) violatedLock = "অডিও";
    else if (cfg.locks.document && msg.document) violatedLock = "ফাইল/ডকুমেন্ট";
    else if (cfg.locks.poll && msg.poll) violatedLock = "পোল";

    if (violatedLock) {
      await tg(env, "deleteMessage", { chat_id: chatId, message_id: msg.message_id });
      const body = violatedLock === "links"
        ? getFunny(cfg, "lock_links")
        : getFunny(cfg, "lock_generic", { type: violatedLock });
      const sent = await sendQuotedReply(env, chatId, null, "🔒 লক অ্যাক্টিভ!",
        `${userMention(msg.from)} — ${body}`);
      if (sent.ok) deleteLater(env, ctx, chatId, sent.result.message_id, 10);
      return;
    }

    // 4. Blacklist / Bad Words
    if (cfg.blacklist.length && text) {
      const lower = text.toLowerCase();
      const matched = cfg.blacklist.find((w) => lower.includes(w.toLowerCase()));
      if (matched) {
        await tg(env, "deleteMessage", { chat_id: chatId, message_id: msg.message_id });
        const sent = await sendQuotedReply(env, chatId, null, "🧼 নিষিদ্ধ শব্দ!",
          `${userMention(msg.from)} — ${getFunny(cfg, "blacklist")}`);
        if (sent.ok) deleteLater(env, ctx, chatId, sent.result.message_id, 10);
        return;
      }
    }

    // 5. Anti-Flood
    if (cfg.flood.limit > 0) {
      const fk = `fl:${chatId}:${userId}`;
      const count = Number((await env.BOT_KV.get(fk)) || "0") + 1;
      await env.BOT_KV.put(fk, String(count), { expirationTtl: 60 });
      if (count >= cfg.flood.limit) {
        await env.BOT_KV.delete(fk);
        const mode = cfg.flood.mode || "mute";
        if (mode === "ban") {
          await tg(env, "banChatMember", { chat_id: chatId, user_id: userId });
        } else if (mode === "kick") {
          await tg(env, "banChatMember", { chat_id: chatId, user_id: userId });
          await tg(env, "unbanChatMember", { chat_id: chatId, user_id: userId });
        } else {
          await tg(env, "restrictChatMember", {
            chat_id: chatId, user_id: userId,
            permissions: { can_send_messages: false },
            until_date: Math.floor(Date.now() / 1000) + 300
          });
        }
        await sendQuotedReply(env, chatId, msg.message_id, "🌊 অ্যান্টি-ফ্লাড অ্যাকশন!",
          `${userMention(msg.from)} — ${getFunny(cfg, "flood", { action: mode.toUpperCase() })}`);
        return;
      }
    }
  }

  // 6. Custom Filters (Auto Reply)
  const textLower = (msg.text || "").toLowerCase();
  if (textLower && Object.keys(cfg.filters).length > 0) {
    for (const [trigger, replyRaw] of Object.entries(cfg.filters)) {
      if (textLower.includes(trigger.toLowerCase())) {
        const { text: clean, rows } = parseButtons(replyRaw);
        await sendQuotedReply(env, chatId, msg.message_id, `💬 ${escHtml(trigger)}`,
          `${userMention(msg.from)} — ${escHtml(clean)}`,
          rows.length ? { reply_markup: { inline_keyboard: rows } } : {});
        break;
      }
    }
  }
}

// ─── Commands & Triggers Handler ───
async function handleCommandOrTrigger(msg, env, ctx, origin) {
  const chatId = msg.chat.id;
  const isGroup = msg.chat.type === "group" || msg.chat.type === "supergroup";
  const raw = (msg.text || msg.caption || "").trim();

  // Handle #notename shortcut
  if (raw.startsWith("#") && isGroup) {
    const noteName = raw.slice(1).split(/\s+/)[0].toLowerCase();
    const cfg = await getGroup(env, chatId, msg.chat.title);
    if (cfg.notes[noteName]) {
      const { text: clean, rows } = parseButtons(cfg.notes[noteName]);
      return sendQuotedReply(env, chatId, msg.message_id, `📝 নোট: #${escHtml(noteName)}`,
        `${userMention(msg.from)} — ${escHtml(clean)}`,
        rows.length ? { reply_markup: { inline_keyboard: rows } } : {});
    }
    return;
  }

  // Handle @admin report
  if (raw.toLowerCase().includes("@admin") && isGroup) {
    const cfg = await getGroup(env, chatId, msg.chat.title);
    await logAction(env, cfg, `🚨 রিপোর্ট করেছে: ${userMention(msg.from)}`);
    return sendQuotedReply(env, chatId, msg.message_id, "🚨 অ্যাডমিন অ্যালার্ট!",
      `${userMention(msg.from)} — ${getFunny(cfg, "report")}`);
  }

  // Parse slash command
  const parts = raw.split(/\s+/);
  const cmd = parts[0].split("@")[0].toLowerCase().slice(1);
  const args = parts.slice(1);
  const argText = raw.slice(parts[0].length).trim();

  // Bot identity
  const meRes = await tg(env, "getMe");
  const botId = meRes.result?.id;
  const botUsername = meRes.result?.username || "GroupGuardBot";

  // ── Basic / Start / Help / Guide ──
  if (cmd === "start") {
    const home = buildHomePayload(botUsername, origin);
    return tg(env, "sendMessage", {
      chat_id: chatId,
      text: home.text,
      parse_mode: "HTML",
      reply_markup: home.reply_markup
    });
  }

  if (cmd === "help" || cmd === "guide") {
    return tg(env, "sendMessage", {
      chat_id: chatId,
      text: formatQuote(
        `${BOT_NAME} — Command Center`,
        "নিচের যেকোনো মডিউলে ট্যাপ করে কমান্ড লিস্ট দেখো।\nইন্টারঅ্যাক্টিভ সেটিংসের জন্য <code>/panel</code> অথবা Mini App-এর জন্য <code>/dashboard</code> ব্যবহার করো।",
        "13 Modules · Tap any category"
      ),
      parse_mode: "HTML",
      reply_markup: buildModuleKeyboard("")
    });
  }

  if (cmd === "dashboard") {
    return sendQuotedReply(env, chatId, msg.message_id, `🎛️ ${BOT_NAME} Dashboard`,
      `${userMention(msg.from)} — নিচের বাটনে চাপ দিয়ে সরাসরি Mini App ড্যাশবোর্ড ওপেন করো!`, {
        reply_markup: {
          inline_keyboard: [[{ text: "🎛️ Open Dashboard", web_app: { url: `${origin}/dashboard` }, style: "success" }]]
        }
      });
  }

  if (cmd === "ping") {
    return sendQuotedReply(env, chatId, msg.message_id, "⚡ Pong!",
      `${userMention(msg.from)} — <b>${BOT_NAME}</b> Cloudflare Edge-এ ২৪/৭ সুপারফাস্ট চলছে!`);
  }

  if (cmd === "id") {
    const target = msg.reply_to_message?.from || msg.from;
    return sendQuotedReply(env, chatId, msg.message_id, "🆔 আইডি তথ্য",
      `👤 ইউজার: ${userMention(target)} (<code>${target.id}</code>)\n💬 চ্যাট আইডি: <code>${chatId}</code>`);
  }

  if (cmd === "info") {
    const target = (await resolveTarget(env, msg, args[0])) || msg.from;
    return sendQuotedReply(env, chatId, msg.message_id, "👤 ইউজার ইনফো",
      `নাম: ${userMention(target)}\nআইডি: <code>${target.id}</code>\nইউজারনেম: ${target.username ? "@" + target.username : "নেই"}`);
  }

  if (cmd === "afk") {
    const reason = argText || "কোনো কারণ বলেনি";
    await env.BOT_KV.put(`afk:${msg.from.id}`, JSON.stringify({ reason, at: Date.now() }), { expirationTtl: 86400 * 7 });
    const cfg = isGroup ? await getGroup(env, chatId, msg.chat.title) : defaultGroupConfig(chatId);
    return sendQuotedReply(env, chatId, msg.message_id, "😴 AFK চালু",
      getFunny(cfg, "afk_set", { mention: userMention(msg.from), reason: escHtml(reason) }));
  }

  // ── Mini Games (Telegram Native Dice) ──
  const diceMap = { dice: "🎲", dart: "🎯", basketball: "🏀", football: "⚽", slot: "🎰" };
  if (diceMap[cmd]) {
    return tg(env, "sendDice", { chat_id: chatId, emoji: diceMap[cmd], reply_parameters: { message_id: msg.message_id, allow_sending_without_reply: true } });
  }

  // ── Fun & Roasts (Zero Anime/Photo commands!) ──
  if (cmd === "roast" || cmd === "compliment" || cmd === "slap" || cmd === "hug" || cmd === "pat" || cmd === "bonk") {
    const target = msg.reply_to_message?.from || msg.from;
    const mentionT = userMention(target);
    const mentionS = userMention(msg.from);
    let body = "";
    if (cmd === "roast") body = `${mentionT} — ${pickRandom(FUN_DATA.roasts)}`;
    else if (cmd === "compliment") body = `${mentionT} — ${pickRandom(FUN_DATA.compliments)}`;
    else if (cmd === "slap") body = `👋 ${mentionS} এক থাপ্পড় মেরে ${mentionT}-কে চক্কর খাইয়ে দিল!`;
    else if (cmd === "hug") body = `🤗 ${mentionS} ভালোবাসা দিয়ে ${mentionT}-কে জড়িয়ে ধরল!`;
    else if (cmd === "pat") body = `🫳 ${mentionS} আদর করে ${mentionT}-এর মাথায় হাত বুলিয়ে দিল!`;
    else if (cmd === "bonk") body = `🏏 *BONK!* ${mentionS} লাঠি দিয়ে ${mentionT}-এর মাথায় টোকা মারল!`;
    return sendQuotedReply(env, chatId, msg.message_id, `🎭 ${cmd.toUpperCase()}`, body);
  }

  if (cmd === "truth") return sendQuotedReply(env, chatId, msg.message_id, "🎯 Truth", `${userMention(msg.from)} — ${pickRandom(FUN_DATA.truths)}`);
  if (cmd === "dare") return sendQuotedReply(env, chatId, msg.message_id, "🔥 Dare", `${userMention(msg.from)} — ${pickRandom(FUN_DATA.dares)}`);
  if (cmd === "wyr") return sendQuotedReply(env, chatId, msg.message_id, "🤔 Would You Rather", `${userMention(msg.from)} — ${pickRandom(FUN_DATA.wyr)}`);
  if (cmd === "joke") return sendQuotedReply(env, chatId, msg.message_id, "😂 জোকস", `${userMention(msg.from)} — ${pickRandom(FUN_DATA.jokes)}`);
  if (cmd === "fact") return sendQuotedReply(env, chatId, msg.message_id, "💡 অজানা তথ্য", `${userMention(msg.from)} — ${pickRandom(FUN_DATA.facts)}`);
  if (cmd === "8ball") return sendQuotedReply(env, chatId, msg.message_id, "🔮 Magic 8-Ball", `${userMention(msg.from)} — ${pickRandom(FUN_DATA.eightball)}`);
  if (cmd === "coin") return sendQuotedReply(env, chatId, msg.message_id, "🪙 কয়েন টস", `${userMention(msg.from)} — ফলাফল: <b>${Math.random() < 0.5 ? "হেড (Heads)" : "টেল (Tails)"}</b>!`);
  if (cmd === "choose") {
    const opts = argText.split(/[,|]/).map((s) => s.trim()).filter(Boolean);
    if (opts.length < 2) return sendQuotedReply(env, chatId, msg.message_id, "🎲 Choose", `${userMention(msg.from)} — এভাবে লেখো: <code>/choose বিরিয়ানি, পিৎজা</code>`);
    return sendQuotedReply(env, chatId, msg.message_id, "🎲 আমার পছন্দ", `${userMention(msg.from)} — আমি বেছে নিলাম: <b>${escHtml(pickRandom(opts))}</b>!`);
  }
  if (cmd === "iq" || cmd === "aura" || cmd === "rate") {
    const target = msg.reply_to_message?.from || msg.from;
    const score = cmd === "iq" ? Math.floor(Math.random() * 140) + 40 : Math.floor(Math.random() * 101);
    const label = cmd === "iq" ? `🧠 IQ স্কোর: <b>${score}</b>` : cmd === "aura" ? `✨ Aura লেভেল: <b>+${score * 100}</b>` : `⭐ রেটিং: <b>${score}/100</b>`;
    return sendQuotedReply(env, chatId, msg.message_id, `📊 ${cmd.toUpperCase()}`, `${userMention(target)} — ${label}`);
  }
  if (cmd === "ship") {
    const target = msg.reply_to_message?.from;
    const pct = Math.floor(Math.random() * 101);
    const pair = target ? `${userMention(msg.from)} ❤️ ${userMention(target)}` : `${userMention(msg.from)} ❤️ নিজেকেই`;
    return sendQuotedReply(env, chatId, msg.message_id, "💘 Love Meter", `${pair}\nম্যাচিং: <b>${pct}%</b>!`);
  }

  // ── Owner Broadcast & Bot Stats ──
  if (cmd === "botstats" && env.OWNER_ID && String(msg.from.id) === String(env.OWNER_ID)) {
    const groups = (await env.BOT_KV.get("meta:groups", "json")) || {};
    return sendQuotedReply(env, chatId, msg.message_id, "📊 বট স্ট্যাটাস (Owner)",
      `${userMention(msg.from)} — মোট অ্যাক্টিভ গ্রুপ: <b>${Object.keys(groups).length}টি</b>`);
  }

  if (cmd === "broadcast" && env.OWNER_ID && String(msg.from.id) === String(env.OWNER_ID)) {
    if (!argText) return sendQuotedReply(env, chatId, msg.message_id, "📢 Broadcast", "মেসেজ লেখো: <code>/broadcast তোমার নোটিশ</code>");
    const groups = (await env.BOT_KV.get("meta:groups", "json")) || {};
    let ok = 0;
    for (const gid of Object.keys(groups)) {
      const r = await tg(env, "sendMessage", {
        chat_id: Number(gid),
        text: formatQuote(`📢 ${BOT_NAME} নোটিশ`, escHtml(argText)),
        parse_mode: "HTML"
      });
      if (r.ok) ok++;
    }
    return sendQuotedReply(env, chatId, msg.message_id, "✅ Broadcast সম্পন্ন",
      `${userMention(msg.from)} — মোট <b>${ok}টি</b> গ্রুপে নোটিশ পাঠানো হয়েছে!`);
  }

  // ── Inbox Connection (/connect, /disconnect, /mygroups) ──
  if (cmd === "connect" && !isGroup) {
    if (!args[0]) return sendQuotedReply(env, chatId, msg.message_id, "🔗 Connect", "ব্যবহার: <code>/connect -100xxxxxxxxxx</code>");
    const gid = Number(args[0]);
    const st = await getMemberStatus(env, gid, msg.from.id);
    if (!isAdminStatus(st)) return sendQuotedReply(env, chatId, msg.message_id, "❌ অনুমতি নেই", `${userMention(msg.from)} — তুমি ওই গ্রুপের অ্যাডমিন নও!`);
    await env.BOT_KV.put(`conn:${msg.from.id}`, String(gid));
    const gcfg = await getGroup(env, gid);
    return sendQuotedReply(env, chatId, msg.message_id, "🔗 কানেক্টেড!",
      `${userMention(msg.from)} — <b>${escHtml(gcfg.title)}</b> গ্রুপ কানেক্ট হয়েছে! এখন <code>/panel</code> দিয়ে এখান থেকেই কন্ট্রোল করো।`);
  }

  if (cmd === "disconnect" && !isGroup) {
    await env.BOT_KV.delete(`conn:${msg.from.id}`);
    return sendQuotedReply(env, chatId, msg.message_id, "🔌 ডিসকানেক্টেড", `${userMention(msg.from)} — গ্রুপ কানেকশন বন্ধ করা হয়েছে।`);
  }

  if (cmd === "mygroups") {
    const groups = (await env.BOT_KV.get("meta:groups", "json")) || {};
    const list = Object.entries(groups).slice(0, 15).map(([id, name]) => `• <b>${escHtml(name)}</b> (<code>${id}</code>)`).join("\n") || "কোনো গ্রুপ পাওয়া যায়নি।";
    return sendQuotedReply(env, chatId, msg.message_id, "📋 রেজিস্টার্ড গ্রুপসমূহ", list);
  }

  // Resolve target group (either current group or connected group in DM)
  let targetChatId = isGroup ? chatId : Number(await env.BOT_KV.get(`conn:${msg.from.id}`));
  if (!targetChatId) {
    return sendQuotedReply(env, chatId, msg.message_id, "ℹ️ গ্রুপ প্রয়োজন",
      `${userMention(msg.from)} — এই কমান্ডটি গ্রুপে ব্যবহার করো, অথবা ইনবক্সে <code>/connect &lt;group_id&gt;</code> করো।`);
  }

  const cfg = await getGroup(env, targetChatId, isGroup ? msg.chat.title : undefined);
  const senderStatus = await getMemberStatus(env, targetChatId, msg.from.id);
  const senderIsAdmin = isAdminStatus(senderStatus);

  if (isGroup && cfg.cleanCommand) {
    ctx.waitUntil(tg(env, "deleteMessage", { chat_id: chatId, message_id: msg.message_id }));
  }

  // ── Non-Admin Group Commands ──
  if (cmd === "rules") {
    const body = cfg.rules ? `${getFunny(cfg, "rules_head")}\n\n${escHtml(cfg.rules)}` : "এই গ্রুপে এখনো কোনো রুলস সেট করা হয়নি।";
    return sendQuotedReply(env, chatId, msg.message_id, `📜 ${escHtml(cfg.title)} — Rules`, body);
  }

  if (cmd === "adminlist" || cmd === "staff") {
    const res = await tg(env, "getChatAdministrators", { chat_id: targetChatId });
    if (!res.ok) return;
    const lines = res.result.map((a) => `${a.status === "creator" ? "👑" : "🛡️"} ${userMention(a.user)}${a.custom_title ? ` (${escHtml(a.custom_title)})` : ""}`);
    return sendQuotedReply(env, chatId, msg.message_id, `👮 অ্যাডমিন লিস্ট (${lines.length})`, lines.join("\n"));
  }

  if (cmd === "notes") {
    const keys = Object.keys(cfg.notes);
    const body = keys.length ? keys.map((k) => `• <code>#${escHtml(k)}</code>`).join("\n") : "কোনো নোট সেভ করা নেই।";
    return sendQuotedReply(env, chatId, msg.message_id, "📝 সেভ করা নোটস", body);
  }

  if (cmd === "get" && args[0]) {
    const k = args[0].toLowerCase();
    if (!cfg.notes[k]) return sendQuotedReply(env, chatId, msg.message_id, "❌ পাওয়া যায়নি", `${userMention(msg.from)} — <code>#${escHtml(k)}</code> নামে কোনো নোট নেই।`);
    const { text: clean, rows } = parseButtons(cfg.notes[k]);
    return sendQuotedReply(env, chatId, msg.message_id, `📝 নোট: #${escHtml(k)}`, escHtml(clean), rows.length ? { reply_markup: { inline_keyboard: rows } } : {});
  }

  if (cmd === "filters") {
    const keys = Object.keys(cfg.filters);
    const body = keys.length ? keys.map((k) => `• <code>${escHtml(k)}</code>`).join("\n") : "কোনো ফিল্টার সেট করা নেই।";
    return sendQuotedReply(env, chatId, msg.message_id, "💬 অ্যাক্টিভ ফিল্টার", body);
  }

  if (cmd === "report") {
    await logAction(env, cfg, `🚨 রিপোর্ট: ${userMention(msg.from)}`);
    return sendQuotedReply(env, chatId, msg.message_id, "🚨 রিপোর্ট পাঠানো হয়েছে", `${userMention(msg.from)} — ${getFunny(cfg, "report")}`);
  }

  if (cmd === "top" || cmd === "leaderboard" || cmd === "stats") {
    const sorted = Object.entries(cfg.stats).sort((a, b) => b[1].c - a[1].c).slice(0, 10);
    const lines = sorted.map(([id, d], i) => `${i + 1}. <a href="tg://user?id=${id}">${escHtml(d.n)}</a> — <b>${d.c}</b> মেসেজ`);
    return sendQuotedReply(env, chatId, msg.message_id, "🏆 টপ অ্যাক্টিভ লিডারবোর্ড", lines.join("\n") || "এখনো কোনো ডাটা নেই।");
  }

  if (cmd === "profile" || cmd === "karma") {
    const target = msg.reply_to_message?.from || msg.from;
    const tid = String(target.id);
    const msgs = cfg.stats[tid]?.c || 0;
    const k = cfg.karma[tid] || 0;
    const w = cfg.warns[tid] || 0;
    return sendQuotedReply(env, chatId, msg.message_id, "📊 প্রোফাইল কার্ড",
      `👤 ${userMention(target)}\n💬 মেসেজ: <b>${msgs}</b>\n⭐ Karma: <b>${k}</b>\n⚠️ ওয়ার্ন: <b>${w}/${cfg.warnLimit}</b>`);
  }

  if (cmd === "warns") {
    const target = (await resolveTarget(env, msg, args[0])) || msg.from;
    const w = cfg.warns[String(target.id)] || 0;
    return sendQuotedReply(env, chatId, msg.message_id, "⚠️ ওয়ার্ন স্ট্যাটাস",
      `${userMention(target)} — মোট ওয়ার্ন: <b>${w}/${cfg.warnLimit}</b>`);
  }

  if (cmd === "kickme" && isGroup) {
    if (senderIsAdmin) return sendQuotedReply(env, chatId, msg.message_id, "😂 বস!", `${userMention(msg.from)} — তুমি অ্যাডমিন, তোমাকে কিক করা যাবে না!`);
    await tg(env, "banChatMember", { chat_id: chatId, user_id: msg.from.id });
    await tg(env, "unbanChatMember", { chat_id: chatId, user_id: msg.from.id });
    return sendQuotedReply(env, chatId, msg.message_id, "🥾 নিজের ইচ্ছায় বিদায়!", `${userMention(msg.from)} — নিজেই লাথি খেতে চাইলে, নাও বিদায়!`);
  }

  if (cmd === "chatinfo") {
    return sendQuotedReply(env, chatId, msg.message_id, "ℹ️ গ্রুপ ইনফো",
      `নাম: <b>${escHtml(cfg.title)}</b>\nআইডি: <code>${targetChatId}</code>\nওয়ার্ন লিমিট: <b>${cfg.warnLimit}</b> (${cfg.warnMode})\nফোর্স সাব: ${cfg.fsub || "বন্ধ"}`);
  }

  if (cmd === "locks") {
    const on = Object.entries(cfg.locks).filter(([, v]) => v).map(([k]) => `🔒 ${k}`);
    return sendQuotedReply(env, chatId, msg.message_id, "🔐 অ্যাক্টিভ লকসমূহ", on.join("\n") || "সবকিছু আনলক আছে।");
  }

  if (cmd === "locktypes") {
    return sendQuotedReply(env, chatId, msg.message_id, "🔑 লক টাইপসমূহ", LOCK_TYPES.map((t) => `<code>${t}</code>`).join(" · "));
  }

  if (cmd === "flood") {
    return sendQuotedReply(env, chatId, msg.message_id, "🌊 অ্যান্টি-ফ্লাড",
      `লিমিট: <b>${cfg.flood.limit || "বন্ধ"}</b> | শাস্তি: <b>${cfg.flood.mode}</b>`);
  }

  if (cmd === "approved") {
    const body = cfg.approved.length ? cfg.approved.map((id) => `• <code>${id}</code>`).join("\n") : "কেউ হোয়াইটলিস্টে নেই।";
    return sendQuotedReply(env, chatId, msg.message_id, "✅ Approved (Whitelist)", body);
  }

  if (cmd === "blacklist") {
    const body = cfg.blacklist.length ? cfg.blacklist.map((w) => `• <code>${escHtml(w)}</code>`).join("\n") : "কোনো নিষিদ্ধ শব্দ নেই।";
    return sendQuotedReply(env, chatId, msg.message_id, "🧼 ব্লকলিস্ট শব্দসমূহ", body);
  }

  // ── ALL ADMIN-ONLY COMMANDS BELOW ──
  if (!senderIsAdmin) {
    return sendQuotedReply(env, chatId, msg.message_id, "🚫 পারমিশন নেই!",
      `${userMention(msg.from)} — ${getFunny(cfg, "not_admin")}`);
  }

  // Interactive Inline Panel
  if (cmd === "panel") {
    return sendQuotedReply(env, chatId, msg.message_id, `⚙️ ${escHtml(cfg.title)} — Settings Panel`,
      `${userMention(msg.from)} — নিচের রঙিন বাটন চেপে এক ক্লিকেই গ্রুপের সব সেটিংস চালু/বন্ধ করো:`, {
        reply_markup: buildGroupPanelKeyboard(cfg, origin)
      });
  }

  // ── Moderation: Ban, Mute, Kick, Warn ──
  const modCmds = ["ban", "dban", "sban", "tban", "unban", "mute", "dmute", "smute", "tmute", "unmute", "kick", "dkick", "skick", "softban", "warn", "dwarn", "swarn", "rmwarn", "unwarn", "resetwarn", "approve", "unapprove", "promote", "demote", "title"];
  if (modCmds.includes(cmd)) {
    const target = await resolveTarget(env, msg, args[0]);
    if (!target) {
      return sendQuotedReply(env, chatId, msg.message_id, "❓ কাকে ধরব?",
        `${userMention(msg.from)} — কারও মেসেজে Reply দাও অথবা <code>@${"username"}</code> / আইডি লিখে কমান্ড দাও!`);
    }

    // Funny Self-Action Check
    if (target.id === msg.from.id) {
      return sendQuotedReply(env, chatId, msg.message_id, "🤦‍♂️ নিজেকেই?",
        `${userMention(msg.from)} — ${getFunny(cfg, "self_action")}`);
    }
    // Funny Target-Bot Check
    if (target.id === botId) {
      return sendQuotedReply(env, chatId, msg.message_id, "😎 আমাকে ধরবে?",
        `${userMention(msg.from)} — ${getFunny(cfg, "target_bot")}`);
    }
    // Funny Admin vs Admin Check
    const targetStatus = await getMemberStatus(env, targetChatId, target.id);
    if (isAdminStatus(targetStatus) && !["unban", "unmute", "demote", "title"].includes(cmd)) {
      return sendQuotedReply(env, chatId, msg.message_id, "😂 গদি উল্টানোর চেষ্টা ব্যর্থ!",
        `${userMention(msg.from)} — ${getFunny(cfg, "admin_vs_admin", { target: userMention(target) })}`);
    }

    const replyTargetId = msg.reply_to_message?.message_id || msg.message_id;

    // Delete replied message if d-command
    if (cmd.startsWith("d") && msg.reply_to_message) {
      await tg(env, "deleteMessage", { chat_id: targetChatId, message_id: msg.reply_to_message.message_id });
    }
    const isSilent = cmd.startsWith("s") && cmd !== "softban";

    // Ban / DBan / SBan / TBan
    if (["ban", "dban", "sban", "tban"].includes(cmd)) {
      const dur = cmd === "tban" ? parseDuration(args[msg.reply_to_message ? 0 : 1]) : null;
      await tg(env, "banChatMember", {
        chat_id: targetChatId, user_id: target.id,
        ...(dur ? { until_date: Math.floor(Date.now() / 1000) + dur } : {})
      });
      await logAction(env, cfg, `🔨 ব্যান: ${userMention(target)} | অ্যাডমিন: ${userMention(msg.from)}`);
      if (!isSilent) {
        return sendQuotedReply(env, chatId, replyTargetId, "🔨 ব্যান করা হয়েছে!",
          `${userMention(target)} — ${getFunny(cfg, "ban")}`, {
            reply_markup: { inline_keyboard: [[{ text: "🕊️ Unban", callback_data: `act:unban:${target.id}`, style: "success" }]] }
          });
      }
      return;
    }

    if (cmd === "unban") {
      await tg(env, "unbanChatMember", { chat_id: targetChatId, user_id: target.id, only_if_banned: true });
      return sendQuotedReply(env, chatId, replyTargetId, "🕊️ আনব্যান!", `${userMention(target)} — ${getFunny(cfg, "unban")}`);
    }

    // Mute / DMute / SMute / TMute
    if (["mute", "dmute", "smute", "tmute"].includes(cmd)) {
      const dur = cmd === "tmute" ? parseDuration(args[msg.reply_to_message ? 0 : 1]) : null;
      await tg(env, "restrictChatMember", {
        chat_id: targetChatId, user_id: target.id,
        permissions: { can_send_messages: false },
        ...(dur ? { until_date: Math.floor(Date.now() / 1000) + dur } : {})
      });
      await logAction(env, cfg, `🤐 মিউট: ${userMention(target)} | অ্যাডমিন: ${userMention(msg.from)}`);
      if (!isSilent) {
        return sendQuotedReply(env, chatId, replyTargetId, "🤐 মিউট করা হয়েছে!",
          `${userMention(target)} — ${getFunny(cfg, "mute")}`, {
            reply_markup: { inline_keyboard: [[{ text: "🔊 Unmute", callback_data: `act:unmute:${target.id}`, style: "success" }]] }
          });
      }
      return;
    }

    if (cmd === "unmute") {
      await tg(env, "restrictChatMember", {
        chat_id: targetChatId, user_id: target.id,
        permissions: { can_send_messages: true, can_send_audios: true, can_send_documents: true, can_send_photos: true, can_send_videos: true, can_send_other_messages: true, can_add_web_page_previews: true }
      });
      return sendQuotedReply(env, chatId, replyTargetId, "🔊 আনমিউট!", `${userMention(target)} — ${getFunny(cfg, "unmute")}`);
    }

    // Kick / Softban
    if (["kick", "dkick", "skick", "softban"].includes(cmd)) {
      await tg(env, "banChatMember", { chat_id: targetChatId, user_id: target.id });
      await tg(env, "unbanChatMember", { chat_id: targetChatId, user_id: target.id });
      await logAction(env, cfg, `🥾 কিক: ${userMention(target)} | অ্যাডমিন: ${userMention(msg.from)}`);
      if (!isSilent) {
        return sendQuotedReply(env, chatId, replyTargetId, "🥾 কিক করা হয়েছে!", `${userMention(target)} — ${getFunny(cfg, "kick")}`);
      }
      return;
    }

    // Warn / DWarn / SWarn
    if (["warn", "dwarn", "swarn"].includes(cmd)) {
      const tid = String(target.id);
      cfg.warns[tid] = (cfg.warns[tid] || 0) + 1;
      const count = cfg.warns[tid];
      if (count >= cfg.warnLimit) {
        cfg.warns[tid] = 0;
        await saveGroup(env, targetChatId, cfg);
        if (cfg.warnMode === "mute") {
          await tg(env, "restrictChatMember", { chat_id: targetChatId, user_id: target.id, permissions: { can_send_messages: false } });
        } else if (cfg.warnMode === "kick") {
          await tg(env, "banChatMember", { chat_id: targetChatId, user_id: target.id });
          await tg(env, "unbanChatMember", { chat_id: targetChatId, user_id: target.id });
        } else {
          await tg(env, "banChatMember", { chat_id: targetChatId, user_id: target.id });
        }
        await logAction(env, cfg, `🚨 ওয়ার্ন লিমিট (${cfg.warnMode}): ${userMention(target)}`);
        if (!isSilent) {
          return sendQuotedReply(env, chatId, replyTargetId, "🚨 ওয়ার্ন লিমিট পূর্ণ!",
            `${userMention(target)} — ${getFunny(cfg, "warn_limit", { count, limit: cfg.warnLimit, action: cfg.warnMode.toUpperCase() })}`);
        }
        return;
      }
      await saveGroup(env, targetChatId, cfg);
      if (!isSilent) {
        return sendQuotedReply(env, chatId, replyTargetId, `⚠️ ওয়ার্ন (${count}/${cfg.warnLimit})`,
          `${userMention(target)} — ${getFunny(cfg, "warn", { count, limit: cfg.warnLimit })}`, {
            reply_markup: { inline_keyboard: [[{ text: "♻️ ওয়ার্ন কমাও", callback_data: `act:rmwarn:${target.id}`, style: "primary" }]] }
          });
      }
      return;
    }

    if (cmd === "rmwarn" || cmd === "unwarn") {
      const tid = String(target.id);
      cfg.warns[tid] = Math.max(0, (cfg.warns[tid] || 0) - 1);
      await saveGroup(env, targetChatId, cfg);
      return sendQuotedReply(env, chatId, replyTargetId, "♻️ ওয়ার্ন কমানো হয়েছে",
        `${userMention(target)} — এখন ওয়ার্ন: <b>${cfg.warns[tid]}/${cfg.warnLimit}</b>`);
    }

    if (cmd === "resetwarn") {
      delete cfg.warns[String(target.id)];
      await saveGroup(env, targetChatId, cfg);
      return sendQuotedReply(env, chatId, replyTargetId, "✅ ওয়ার্ন রিসেট", `${userMention(target)} — সব ওয়ার্ন মুছে দেওয়া হয়েছে!`);
    }

    if (cmd === "approve") {
      if (!cfg.approved.includes(target.id)) cfg.approved.push(target.id);
      await saveGroup(env, targetChatId, cfg);
      return sendQuotedReply(env, chatId, replyTargetId, "✅ Approved!", `${userMention(target)} — এখন থেকে তোমার ওপর কোনো লক বা ফ্লাড কাজ করবে না!`);
    }

    if (cmd === "unapprove") {
      cfg.approved = cfg.approved.filter((id) => id !== target.id);
      await saveGroup(env, targetChatId, cfg);
      return sendQuotedReply(env, chatId, replyTargetId, "❌ Unapproved", `${userMention(target)} — হোয়াইটলিস্ট থেকে সরানো হলো।`);
    }

    if (cmd === "promote") {
      await tg(env, "promoteChatMember", { chat_id: targetChatId, user_id: target.id, can_delete_messages: true, can_restrict_members: true, can_pin_messages: true, can_invite_users: true });
      return sendQuotedReply(env, chatId, replyTargetId, "👑 নতুন অ্যাডমিন!", `${userMention(target)} — অভিনন্দন বস! এখন থেকে তুমি এই গ্রুপের অ্যাডমিন!`);
    }

    if (cmd === "demote") {
      await tg(env, "promoteChatMember", { chat_id: targetChatId, user_id: target.id, can_delete_messages: false, can_restrict_members: false, can_pin_messages: false, can_invite_users: false });
      return sendQuotedReply(env, chatId, replyTargetId, "📉 ডিমোট!", `${userMention(target)} — অ্যাডমিন গদি থেকে নামিয়ে সাধারণ মেম্বার করা হলো!`);
    }

    if (cmd === "title") {
      const t = args.slice(msg.reply_to_message ? 0 : 1).join(" ");
      await tg(env, "setChatAdministratorCustomTitle", { chat_id: targetChatId, user_id: target.id, custom_title: t.slice(0, 16) });
      return sendQuotedReply(env, chatId, replyTargetId, "🏷️ টাইটেল সেট", `${userMention(target)} — নতুন টাইটেল: <b>${escHtml(t)}</b>`);
    }
  }

  // ── Warn Settings ──
  if (cmd === "resetallwarns") {
    cfg.warns = {};
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "✅ সব ওয়ার্ন রিসেট", `${userMention(msg.from)} — গ্রুপের সবার ওয়ার্ন ০ করে দেওয়া হয়েছে!`);
  }
  if (cmd === "warnlimit" && args[0]) {
    cfg.warnLimit = Math.max(1, Math.min(20, parseInt(args[0], 10) || 3));
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "⚙️ ওয়ার্ন লিমিট আপডেট", `${userMention(msg.from)} — নতুন ওয়ার্ন লিমিট: <b>${cfg.warnLimit}</b>`);
  }
  if (cmd === "warnmode" && ["ban", "mute", "kick"].includes((args[0] || "").toLowerCase())) {
    cfg.warnMode = args[0].toLowerCase();
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "⚙️ ওয়ার্ন মোড আপডেট", `${userMention(msg.from)} — লিমিট পূর্ণ হলে শাস্তি: <b>${cfg.warnMode.toUpperCase()}</b>`);
  }

  // ── Welcome / Goodbye / Captcha Settings ──
  if (cmd === "welcome") {
    cfg.welcome.enabled = (args[0] || "").toLowerCase() !== "off";
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🎉 Welcome", `${userMention(msg.from)} — ওয়েলকাম মেসেজ <b>${cfg.welcome.enabled ? "চালু" : "বন্ধ"}</b> করা হয়েছে।`);
  }
  if (cmd === "setwelcome") {
    const rawW = argText || msg.reply_to_message?.caption || msg.reply_to_message?.text || "";
    const { text: clean, rows } = parseButtons(rawW);
    cfg.welcome.text = clean || DEFAULT_FUNNY.welcome;
    cfg.welcome.buttons = rows;
    if (msg.reply_to_message?.photo) {
      cfg.welcome.media = msg.reply_to_message.photo.at(-1).file_id;
      cfg.welcome.mediaType = "photo";
    } else if (msg.reply_to_message?.video) {
      cfg.welcome.media = msg.reply_to_message.video.file_id;
      cfg.welcome.mediaType = "video";
    } else {
      cfg.welcome.media = null;
      cfg.welcome.mediaType = null;
    }
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "✅ Welcome সেভ হয়েছে", `${userMention(msg.from)} — কাস্টম ওয়েলকাম (মিডিয়া ও বাটনসহ) সেভ করা হয়েছে!`);
  }
  if (cmd === "resetwelcome") {
    cfg.welcome = defaultGroupConfig(targetChatId).welcome;
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "♻️ Welcome রিসেট", `${userMention(msg.from)} — ডিফল্ট ফানি ওয়েলকাম ফিরিয়ে আনা হয়েছে।`);
  }
  if (cmd === "welcomedelete") {
    cfg.welcome.autoDelete = Math.max(0, Math.min(25, parseInt(args[0], 10) || 0));
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "⏱️ অটো-ডিলিট", `${userMention(msg.from)} — ওয়েলকাম অটো-ডিলিট: <b>${cfg.welcome.autoDelete} সেকেন্ড</b>।`);
  }
  if (cmd === "goodbye") {
    cfg.goodbye.enabled = (args[0] || "").toLowerCase() !== "off";
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "👋 Goodbye", `${userMention(msg.from)} — গুডবাই মেসেজ <b>${cfg.goodbye.enabled ? "চালু" : "বন্ধ"}</b>।`);
  }
  if (cmd === "setgoodbye" && argText) {
    cfg.goodbye.text = argText;
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "✅ Goodbye সেভ", `${userMention(msg.from)} — কাস্টম গুডবাই সেভ হয়েছে!`);
  }
  if (cmd === "resetgoodbye") {
    cfg.goodbye.text = DEFAULT_FUNNY.goodbye;
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "♻️ Goodbye রিসেট", `${userMention(msg.from)} — ডিফল্ট গুডবাই সেট হয়েছে।`);
  }
  if (cmd === "captcha") {
    cfg.captcha.enabled = (args[0] || "").toLowerCase() !== "off";
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🤖 Captcha", `${userMention(msg.from)} — ক্যাপচা ভেরিফিকেশন <b>${cfg.captcha.enabled ? "চালু" : "বন্ধ"}</b>।`);
  }
  if (cmd === "captchamode" && ["button", "math", "emoji"].includes((args[0] || "").toLowerCase())) {
    cfg.captcha.mode = args[0].toLowerCase();
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🤖 Captcha মোড", `${userMention(msg.from)} — ক্যাপচা মোড: <b>${cfg.captcha.mode}</b>`);
  }

  // ── Locks, Blacklist, Night Mode, Force Sub, Anti-Flood, Anti-Raid ──
  if (cmd === "lock" && args[0]) {
    const t = args[0].toLowerCase();
    if (!LOCK_TYPES.includes(t)) return sendQuotedReply(env, chatId, msg.message_id, "❌ ভুল টাইপ", `সঠিক টাইপ দেখো: <code>/locktypes</code>`);
    cfg.locks[t] = true;
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🔒 লক চালু", `${userMention(msg.from)} — <b>${t}</b> লক করা হয়েছে!`);
  }
  if (cmd === "unlock" && args[0]) {
    const t = args[0].toLowerCase();
    if (!LOCK_TYPES.includes(t)) return;
    cfg.locks[t] = false;
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🔓 আনলক", `${userMention(msg.from)} — <b>${t}</b> আনলক করা হয়েছে!`);
  }
  if (cmd === "lockall" || cmd === "unlockall") {
    const val = cmd === "lockall";
    for (const k of LOCK_TYPES) cfg.locks[k] = val;
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, val ? "🔒 সব লক!" : "🔓 সব আনলক!", `${userMention(msg.from)} — গ্রুপের সব মিডিয়া/লিংক <b>${val ? "লক" : "আনলক"}</b> করা হয়েছে।`);
  }
  if (cmd === "addblocklist" && argText) {
    if (!cfg.blacklist.includes(argText.toLowerCase())) cfg.blacklist.push(argText.toLowerCase());
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🧼 ব্লকলিস্ট যোগ", `${userMention(msg.from)} — <code>${escHtml(argText)}</code> শব্দটি ব্লক করা হয়েছে!`);
  }
  if (cmd === "rmblocklist" && argText) {
    cfg.blacklist = cfg.blacklist.filter((w) => w !== argText.toLowerCase());
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "✅ ব্লকলিস্ট রিমুভ", `${userMention(msg.from)} — <code>${escHtml(argText)}</code> সরানো হয়েছে।`);
  }
  if (cmd === "setflood" && args[0]) {
    cfg.flood.limit = args[0].toLowerCase() === "off" ? 0 : Math.max(2, parseInt(args[0], 10) || 5);
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🌊 অ্যান্টি-ফ্লাড", `${userMention(msg.from)} — ফ্লাড লিমিট: <b>${cfg.flood.limit || "বন্ধ"}</b>`);
  }
  if (cmd === "floodmode" && ["mute", "ban", "kick", "warn"].includes((args[0] || "").toLowerCase())) {
    cfg.flood.mode = args[0].toLowerCase();
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🌊 ফ্লাড মোড", `${userMention(msg.from)} — ফ্লাড শাস্তি: <b>${cfg.flood.mode}</b>`);
  }
  if (cmd === "antiraid") {
    cfg.antiraid = (args[0] || "").toLowerCase() !== "off";
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🛡️ Anti-Raid", `${userMention(msg.from)} — অ্যান্টি-রেইড <b>${cfg.antiraid ? "চালু" : "বন্ধ"}</b>!`);
  }
  if (cmd === "fsub") {
    cfg.fsub = (!args[0] || args[0].toLowerCase() === "off") ? "" : args[0];
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "📢 Force Subscribe", `${userMention(msg.from)} — Force Sub: <b>${cfg.fsub || "বন্ধ"}</b>`);
  }
  if (cmd === "nightmode") {
    const on = (args[0] || "").toLowerCase() !== "off";
    cfg.nightMode.enabled = on;
    if (args[1]) cfg.nightMode.start = parseInt(args[1], 10) % 24;
    if (args[2]) cfg.nightMode.end = parseInt(args[2], 10) % 24;
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🌙 Night Mode", `${userMention(msg.from)} — নাইট মোড <b>${on ? `চালু (${cfg.nightMode.start}:00 - ${cfg.nightMode.end}:00 BD)` : "বন্ধ"}</b>।`);
  }

  // ── Notes, Filters, Rules ──
  if (cmd === "save" && args[0]) {
    const name = args[0].toLowerCase();
    const content = args.slice(1).join(" ") || msg.reply_to_message?.text || "";
    if (!content) return;
    cfg.notes[name] = content;
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "📝 নোট সেভ", `${userMention(msg.from)} — <code>#${escHtml(name)}</code> সেভ করা হয়েছে!`);
  }
  if (cmd === "clear" && args[0]) {
    delete cfg.notes[args[0].toLowerCase()];
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🗑️ নোট ডিলিট", `${userMention(msg.from)} — নোটটি মুছে ফেলা হয়েছে।`);
  }
  if (cmd === "filter" && args[0]) {
    const key = args[0].toLowerCase();
    const val = args.slice(1).join(" ") || msg.reply_to_message?.text || "";
    if (!val) return;
    cfg.filters[key] = val;
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "💬 ফিল্টার যোগ", `${userMention(msg.from)} — <code>${escHtml(key)}</code> লিখলেই অটো রিপ্লাই যাবে!`);
  }
  if (cmd === "stop" && args[0]) {
    delete cfg.filters[args[0].toLowerCase()];
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🛑 ফিল্টার বন্ধ", `${userMention(msg.from)} — ফিল্টারটি সরানো হয়েছে।`);
  }
  if (cmd === "stopall") {
    cfg.filters = {};
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🛑 সব ফিল্টার বন্ধ", `${userMention(msg.from)} — সব ফিল্টার মুছে দেওয়া হয়েছে।`);
  }
  if (cmd === "setrules" && argText) {
    cfg.rules = argText;
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "📜 রুলস সেভ", `${userMention(msg.from)} — গ্রুপের নতুন রুলস সেট করা হয়েছে!`);
  }
  if (cmd === "clearrules") {
    cfg.rules = "";
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🗑️ রুলস মুছে ফেলা হয়েছে", `${userMention(msg.from)} — রুলস ক্লিয়ার করা হয়েছে।`);
  }

  // ── Purges, Pins, Cleaning, Logs ──
  if (cmd === "del" && msg.reply_to_message) {
    await tg(env, "deleteMessage", { chat_id: targetChatId, message_id: msg.reply_to_message.message_id });
    await tg(env, "deleteMessage", { chat_id: targetChatId, message_id: msg.message_id });
    return;
  }
  if (cmd === "purge" && msg.reply_to_message) {
    const startId = msg.reply_to_message.message_id;
    const endId = msg.message_id;
    const ids = [];
    for (let id = startId; id <= endId && ids.length < 100; id++) ids.push(id);
    await tg(env, "deleteMessages", { chat_id: targetChatId, message_ids: ids });
    const sent = await sendQuotedReply(env, chatId, null, "🧹 Purge সম্পন্ন!",
      `${userMention(msg.from)} — ${getFunny(cfg, "purge", { count: ids.length })}`);
    if (sent.ok) deleteLater(env, ctx, chatId, sent.result.message_id, 8);
    return;
  }
  if (cmd === "pin" && msg.reply_to_message) {
    await tg(env, "pinChatMessage", { chat_id: targetChatId, message_id: msg.reply_to_message.message_id, disable_notification: args[0] !== "loud" });
    return sendQuotedReply(env, chatId, msg.message_id, "📌 পিন করা হয়েছে!", `${userMention(msg.from)} — মেসেজটি ওপরে পিন করে দিয়েছি।`);
  }
  if (cmd === "unpin") {
    await tg(env, "unpinChatMessage", { chat_id: targetChatId, ...(msg.reply_to_message ? { message_id: msg.reply_to_message.message_id } : {}) });
    return sendQuotedReply(env, chatId, msg.message_id, "📌 আনপিন", `${userMention(msg.from)} — পিন সরানো হয়েছে।`);
  }
  if (cmd === "unpinall") {
    await tg(env, "unpinAllChatMessages", { chat_id: targetChatId });
    return sendQuotedReply(env, chatId, msg.message_id, "📌 সব আনপিন", `${userMention(msg.from)} — সব পিন করা মেসেজ সরানো হয়েছে।`);
  }
  if (cmd === "cleanservice") {
    cfg.cleanService = (args[0] || "").toLowerCase() !== "off";
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🧹 Clean Service", `${userMention(msg.from)} — Join/Leave অটো-ডিলিট <b>${cfg.cleanService ? "চালু" : "বন্ধ"}</b>।`);
  }
  if (cmd === "cleancommand") {
    cfg.cleanCommand = (args[0] || "").toLowerCase() !== "off";
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🧹 Clean Command", `${userMention(msg.from)} — কমান্ড অটো-ডিলিট <b>${cfg.cleanCommand ? "চালু" : "বন্ধ"}</b>।`);
  }
  if (cmd === "setlog" && args[0]) {
    cfg.logChannel = args[0];
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "📋 Log Channel", `${userMention(msg.from)} — লগ চ্যানেল সেট হয়েছে: <code>${escHtml(args[0])}</code>`);
  }
  if (cmd === "unsetlog") {
    cfg.logChannel = null;
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "📋 Log Channel", `${userMention(msg.from)} — লগ চ্যানেল বন্ধ করা হয়েছে।`);
  }
  if (cmd === "logchannel") {
    return sendQuotedReply(env, chatId, msg.message_id, "📋 Log Channel", `বর্তমান লগ চ্যানেল: <code>${cfg.logChannel || "নেই"}</code>`);
  }

  // ── Group Profile Setup ──
  if (cmd === "invitelink") {
    const r = await tg(env, "exportChatInviteLink", { chat_id: targetChatId });
    return sendQuotedReply(env, chatId, msg.message_id, "🔗 ইনভাইট লিংক", r.ok ? `<code>${r.result}</code>` : "লিংক তৈরি করতে পারিনি (বটকে ইনভাইট পারমিশন দাও)।");
  }
  if (cmd === "setgtitle" && argText) {
    await tg(env, "setChatTitle", { chat_id: targetChatId, title: argText });
    return sendQuotedReply(env, chatId, msg.message_id, "✅ নাম বদলেছে", `${userMention(msg.from)} — গ্রুপের নতুন নাম: <b>${escHtml(argText)}</b>`);
  }
  if (cmd === "setgdesc" && argText) {
    await tg(env, "setChatDescription", { chat_id: targetChatId, description: argText });
    return sendQuotedReply(env, chatId, msg.message_id, "✅ ডেসক্রিপশন আপডেট", `${userMention(msg.from)} — গ্রুপের ডেসক্রিপশন বদলে দেওয়া হয়েছে।`);
  }

  // ── Federations ──
  if (cmd === "newfed" && argText) {
    const fedId = "fed_" + crypto.randomUUID().slice(0, 8);
    await env.BOT_KV.put(`fed:${fedId}`, JSON.stringify({ id: fedId, name: argText, owner: msg.from.id, banned: {} }));
    return sendQuotedReply(env, chatId, msg.message_id, "🌐 নতুন ফেডারেশন!",
      `${userMention(msg.from)} — <b>${escHtml(argText)}</b> তৈরি হয়েছে!\nFed ID: <code>${fedId}</code>\nঅন্য গ্রুপে যুক্ত করতে লেখো: <code>/joinfed ${fedId}</code>`);
  }
  if (cmd === "joinfed" && args[0]) {
    const fed = await env.BOT_KV.get(`fed:${args[0]}`, "json");
    if (!fed) return sendQuotedReply(env, chatId, msg.message_id, "❌ পাওয়া যায়নি", "এই Fed ID-টি সঠিক নয়।");
    cfg.fedId = fed.id;
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🌐 ফেডারেশনে যুক্ত!", `${userMention(msg.from)} — এই গ্রুপ এখন <b>${escHtml(fed.name)}</b>-এর সাথে যুক্ত!`);
  }
  if (cmd === "leavefed") {
    cfg.fedId = null;
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🌐 ফেডারেশন ত্যাগ", `${userMention(msg.from)} — ফেডারেশন থেকে বের হয়ে এসেছি।`);
  }
  if (cmd === "fedinfo") {
    if (!cfg.fedId) return sendQuotedReply(env, chatId, msg.message_id, "🌐 ফেডারেশন", "এই গ্রুপ কোনো ফেডারেশনে নেই।");
    const fed = await env.BOT_KV.get(`fed:${cfg.fedId}`, "json");
    return sendQuotedReply(env, chatId, msg.message_id, "🌐 Federation Info", `নাম: <b>${escHtml(fed?.name || "")}</b>\nID: <code>${cfg.fedId}</code>\nমোট FBan: <b>${Object.keys(fed?.banned || {}).length}</b>`);
  }
  if ((cmd === "fban" || cmd === "unfban") && cfg.fedId) {
    const target = await resolveTarget(env, msg, args[0]);
    if (!target) return sendQuotedReply(env, chatId, msg.message_id, "❓ কাকে?", "Reply দিয়ে <code>/fban</code> দাও।");
    const fed = await env.BOT_KV.get(`fed:${cfg.fedId}`, "json");
    if (!fed || fed.owner !== msg.from.id) return sendQuotedReply(env, chatId, msg.message_id, "🚫 অনুমতি নেই", "শুধু ফেডারেশন ওনার FBan করতে পারবে।");
    if (cmd === "fban") {
      fed.banned[target.id] = true;
      await tg(env, "banChatMember", { chat_id: targetChatId, user_id: target.id });
    } else {
      delete fed.banned[target.id];
      await tg(env, "unbanChatMember", { chat_id: targetChatId, user_id: target.id });
    }
    await env.BOT_KV.put(`fed:${cfg.fedId}`, JSON.stringify(fed));
    return sendQuotedReply(env, chatId, msg.message_id, cmd === "fban" ? "🌐 Global FBan!" : "🌐 UnFBan!",
      `${userMention(target)} — <b>${escHtml(fed.name)}</b> ফেডারেশনে ${cmd === "fban" ? "গ্লোবাল ব্যান" : "আনব্যান"} করা হয়েছে!`);
  }

  // ── In-Bot Funny Text Editor ──
  if (cmd === "funnytexts") {
    const keys = Object.keys(DEFAULT_FUNNY).map((k) => `<code>${k}</code>`).join(" · ");
    return sendQuotedReply(env, chatId, msg.message_id, "🎭 কাস্টম ফানি টেক্সট লিস্ট",
      `যেকোনো রিপ্লাই বদলাতে লেখো:\n<code>/setfunny ban নতুন ফানি মেসেজ</code>\n\n<b>উপলব্ধ Key-গুলো:</b>\n${keys}`);
  }
  if (cmd === "setfunny" && args[0] && args.length > 1) {
    const key = args[0].toLowerCase();
    if (!DEFAULT_FUNNY[key]) return sendQuotedReply(env, chatId, msg.message_id, "❌ ভুল Key", `সঠিক Key দেখতে <code>/funnytexts</code> লেখো।`);
    cfg.funny[key] = args.slice(1).join(" ");
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "✅ ফানি রিপ্লাই আপডেট!", `${userMention(msg.from)} — <code>${key}</code>-এর নতুন ফানি মেসেজ সেভ হয়েছে!`);
  }
  if (cmd === "resetfunny") {
    cfg.funny = {};
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "♻️ রিসেট!", `${userMention(msg.from)} — সব ফানি রিপ্লাই ডিফল্টে ফিরিয়ে আনা হয়েছে।`);
  }

  // ── Export Backup JSON ──
  if (cmd === "export") {
    const backup = JSON.stringify(cfg, null, 2).slice(0, 3800);
    return sendQuotedReply(env, chatId, msg.message_id, "📦 গ্রুপ ব্যাকআপ (JSON)", `<pre>${escHtml(backup)}</pre>`);
  }
}

// ─── Callback Query Handler (Floating Inline Buttons + Captcha + Panel) ───
async function handleCallback(cb, env, ctx, origin) {
  const data = cb.data || "";
  const chatId = cb.message?.chat?.id;
  const msgId = cb.message?.message_id;
  const user = cb.from;

  // 1. Module Navigation (Command Center)
  if (data.startsWith("mod:")) {
    const key = data.slice(4);
    await tg(env, "answerCallbackQuery", { callback_query_id: cb.id });
    if (key === "close") {
      return tg(env, "deleteMessage", { chat_id: chatId, message_id: msgId });
    }
    if (key === "home") {
      const me = await tg(env, "getMe");
      const home = buildHomePayload(me.result?.username || "GroupGuardBot", origin);
      return tg(env, "editMessageText", {
        chat_id: chatId, message_id: msgId, text: home.text, parse_mode: "HTML", reply_markup: home.reply_markup
      });
    }
    if (key === "menu") {
      return tg(env, "editMessageText", {
        chat_id: chatId, message_id: msgId,
        text: formatQuote(`${BOT_NAME} — Command Center`, "যেকোনো মডিউলে ট্যাপ করে কমান্ড দেখো।", "13 Modules · Tap any category"),
        parse_mode: "HTML", reply_markup: buildModuleKeyboard("")
      });
    }
    const mod = MODULES[key];
    if (mod) {
      return tg(env, "editMessageText", {
        chat_id: chatId, message_id: msgId,
        text: formatQuote(mod.title, mod.body, "Select another module or Home"),
        parse_mode: "HTML", reply_markup: buildModuleKeyboard(key)
      });
    }
    return;
  }

  // 2. Captcha Verification Button
  if (data.startsWith("cap:")) {
    const [, uidStr, result] = data.split(":");
    if (String(user.id) !== uidStr) {
      return tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "এটা তোমার ক্যাপচা নয় বস!", show_alert: true });
    }
    if (result !== "ok") {
      return tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "ভুল উত্তর! আবার চেষ্টা করো।", show_alert: true });
    }
    await tg(env, "restrictChatMember", {
      chat_id: chatId, user_id: user.id,
      permissions: { can_send_messages: true, can_send_audios: true, can_send_documents: true, can_send_photos: true, can_send_videos: true, can_send_other_messages: true, can_add_web_page_previews: true }
    });
    const cfg = await getGroup(env, chatId);
    await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "✅ ভেরিফাইড!" });
    return tg(env, "editMessageText", {
      chat_id: chatId, message_id: msgId,
      text: formatQuote("✅ ভেরিফিকেশন সফল!", `${userMention(user)} — ${getFunny(cfg, "captcha_pass")}`),
      parse_mode: "HTML"
    });
  }

  // 3. Quick Admin Action Buttons (Unban, Unmute, RmWarn)
  if (data.startsWith("act:")) {
    const [, action, targetIdStr] = data.split(":");
    const st = await getMemberStatus(env, chatId, user.id);
    if (!isAdminStatus(st)) {
      return tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "শুধু অ্যাডমিনরা এটা চাপতে পারবে!", show_alert: true });
    }
    const targetId = Number(targetIdStr);
    const cfg = await getGroup(env, chatId);
    if (action === "unban") {
      await tg(env, "unbanChatMember", { chat_id: chatId, user_id: targetId, only_if_banned: true });
      await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "🕊️ আনব্যান করা হয়েছে!" });
      return tg(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: formatQuote("🕊️ আনব্যান!", `${userMention(user)} ইউজারকে (<code>${targetId}</code>) আনব্যান করেছেন।`), parse_mode: "HTML" });
    }
    if (action === "unmute") {
      await tg(env, "restrictChatMember", {
        chat_id: chatId, user_id: targetId,
        permissions: { can_send_messages: true, can_send_audios: true, can_send_documents: true, can_send_photos: true, can_send_videos: true, can_send_other_messages: true, can_add_web_page_previews: true }
      });
      await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "🔊 আনমিউট করা হয়েছে!" });
      return tg(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: formatQuote("🔊 আনমিউট!", `${userMention(user)} ইউজারকে (<code>${targetId}</code>) আনমিউট করেছেন।`), parse_mode: "HTML" });
    }
    if (action === "rmwarn") {
      cfg.warns[String(targetId)] = Math.max(0, (cfg.warns[String(targetId)] || 0) - 1);
      await saveGroup(env, chatId, cfg);
      await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "♻️ ১টি ওয়ার্ন কমানো হয়েছে!" });
      return tg(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: formatQuote("♻️ ওয়ার্ন কমানো হয়েছে", `${userMention(user)} ১টি ওয়ার্ন কমিয়েছেন (বর্তমান: <b>${cfg.warns[String(targetId)]}/${cfg.warnLimit}</b>)।`), parse_mode: "HTML" });
    }
    return;
  }

  // 4. Live Inline Settings Panel Toggles
  if (data.startsWith("cfg:")) {
    const [, gidStr, setting] = data.split(":");
    const gid = Number(gidStr);
    const st = await getMemberStatus(env, gid, user.id);
    if (!isAdminStatus(st)) {
      return tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "শুধু অ্যাডমিনরা সেটিংস বদলাতে পারবে!", show_alert: true });
    }
    const cfg = await getGroup(env, gid);
    if (setting === "welcome") cfg.welcome.enabled = !cfg.welcome.enabled;
    else if (setting === "goodbye") cfg.goodbye.enabled = !cfg.goodbye.enabled;
    else if (setting === "captcha") cfg.captcha.enabled = !cfg.captcha.enabled;
    else if (setting === "cleanservice") cfg.cleanService = !cfg.cleanService;
    else if (setting === "lock_links") cfg.locks.links = !cfg.locks.links;
    else if (setting === "lock_forward") cfg.locks.forward = !cfg.locks.forward;
    else if (setting === "antiraid") cfg.antiraid = !cfg.antiraid;
    else if (setting === "nightmode") cfg.nightMode.enabled = !cfg.nightMode.enabled;
    await saveGroup(env, gid, cfg);
    await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "✅ আপডেট হয়েছে!" });
    return tg(env, "editMessageReplyMarkup", {
      chat_id: chatId, message_id: msgId, reply_markup: buildGroupPanelKeyboard(cfg, origin)
    });
  }
}

// ─── Telegram Mini App Auth Verification (HMAC-SHA256) ───
async function verifyWebAppInitData(initData, botToken) {
  try {
    const params = new URLSearchParams(initData);
    const hash = params.get("hash");
    if (!hash) return null;
    params.delete("hash");
    const pairs = [...params.entries()].sort((a, b) => a[0].localeCompare(b[0]));
    const dataCheckString = pairs.map(([k, v]) => `${k}=${v}`).join("\n");

    const enc = new TextEncoder();
    const secretKey = await crypto.subtle.importKey("raw", enc.encode("WebAppData"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    const secretBytes = await crypto.subtle.sign("HMAC", secretKey, enc.encode(botToken));
    const hmacKey = await crypto.subtle.importKey("raw", secretBytes, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    const sigBytes = await crypto.subtle.sign("HMAC", hmacKey, enc.encode(dataCheckString));
    const hex = [...new Uint8Array(sigBytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
    if (hex !== hash) return null;
    return JSON.parse(params.get("user") || "null");
  } catch {
    return null;
  }
}

// ─── Mini App Dashboard HTML ───
function renderDashboardHtml() {
  return `<!DOCTYPE html>
<html lang="bn">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${BOT_NAME} Dashboard</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>
  :root { --bg: #0f172a; --card: #1e293b; --text: #f8fafc; --muted: #94a3b8; --accent: #3b82f6; --green: #22c55e; --red: #ef4444; }
  body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); padding: 16px; }
  .header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
  .header h2 { margin: 0; font-size: 20px; }
  .badge { background: var(--accent); padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; }
  .card { background: var(--card); border-radius: 14px; padding: 14px; margin-bottom: 14px; border: 1px solid #334155; }
  label { display: block; font-size: 13px; color: var(--muted); margin-bottom: 6px; }
  select, input, textarea { width: 100%; box-sizing: border-box; background: #0f172a; color: var(--text); border: 1px solid #334155; border-radius: 10px; padding: 10px; font-size: 14px; margin-bottom: 10px; }
  .row { display: flex; align-items: center; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #334155; }
  .row:last-child { border-bottom: none; }
  .toggle { width: 46px; height: 26px; border-radius: 999px; background: #475569; position: relative; cursor: pointer; border: none; transition: .2s; }
  .toggle.on { background: var(--green); }
  .toggle::after { content: ""; position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 50%; background: #fff; transition: .2s; }
  .toggle.on::after { left: 23px; }
  .btn { width: 100%; padding: 12px; border: none; border-radius: 12px; font-size: 15px; font-weight: 600; cursor: pointer; background: var(--accent); color: #fff; }
  .btn:active { opacity: .85; }
  .toast { position: fixed; bottom: 18px; left: 50%; transform: translateX(-50%); background: var(--green); color: #052e16; padding: 10px 18px; border-radius: 999px; font-weight: 700; display: none; }
</style>
</head>
<body>
  <div class="header">
    <h2>🛡️ ${BOT_NAME}</h2>
    <span class="badge">24/7 Live</span>
  </div>

  <div class="card">
    <label>তোমার গ্রুপ বেছে নাও</label>
    <select id="groupSelect"><option value="">লোড হচ্ছে...</option></select>
  </div>

  <div id="settingsArea" style="display:none;">
    <div class="card">
      <div class="row"><span>🎉 Welcome মেসেজ</span><button class="toggle" id="t_welcome"></button></div>
      <div class="row"><span>👋 Goodbye মেসেজ</span><button class="toggle" id="t_goodbye"></button></div>
      <div class="row"><span>🤖 Captcha ভেরিফিকেশন</span><button class="toggle" id="t_captcha"></button></div>
      <div class="row"><span>🧹 Join/Leave অটো-ডিলিট</span><button class="toggle" id="t_cleanService"></button></div>
      <div class="row"><span>🔗 Link লক</span><button class="toggle" id="t_lockLinks"></button></div>
      <div class="row"><span>↪️ Forward লক</span><button class="toggle" id="t_lockForward"></button></div>
      <div class="row"><span>🛡️ Anti-Raid মোড</span><button class="toggle" id="t_antiraid"></button></div>
      <div class="row"><span>🌙 Night Mode (রাত ১২টা–৬টা)</span><button class="toggle" id="t_nightMode"></button></div>
    </div>

    <div class="card">
      <label>⚠️ ওয়ার্ন লিমিট ও শাস্তি</label>
      <input type="number" id="warnLimit" min="1" max="20" value="3" />
      <select id="warnMode">
        <option value="ban">Ban</option>
        <option value="mute">Mute</option>
        <option value="kick">Kick</option>
      </select>
      <label>📢 Force Subscribe চ্যানেল (যেমন: @mychannel, বন্ধ রাখতে ফাঁকা রাখো)</label>
      <input type="text" id="fsub" placeholder="@channelusername" />
      <label>🎭 কাস্টম ফানি Ban রিপ্লাই</label>
      <textarea id="funnyBan" rows="2"></textarea>
      <label>🎭 কাস্টম ফানি Warn রিপ্লাই</label>
      <textarea id="funnyWarn" rows="2"></textarea>
      <button class="btn" id="saveBtn">💾 সেটিংস সেভ করো</button>
    </div>
  </div>

  <div class="toast" id="toast">✅ সেভ হয়েছে!</div>

<script>
const tgApp = window.Telegram?.WebApp;
if (tgApp) { tgApp.ready(); tgApp.expand(); }
const initData = tgApp?.initData || "";
let currentGroup = null;
let cfg = null;

async function api(body) {
  const r = await fetch("/api/dashboard", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ initData, ...body })
  });
  return r.json();
}

function setToggle(id, val) {
  const el = document.getElementById(id);
  el.classList.toggle("on", !!val);
  el.onclick = () => el.classList.toggle("on");
}

async function init() {
  const res = await api({ action: "list_groups" });
  const sel = document.getElementById("groupSelect");
  if (!res.ok || !res.groups?.length) {
    sel.innerHTML = '<option value="">কোনো অ্যাডমিন গ্রুপ পাওয়া যায়নি (আগে বটকে গ্রুপে অ্যাড করো)</option>';
    return;
  }
  sel.innerHTML = res.groups.map(g => '<option value="' + g.id + '">' + g.title + '</option>').join("");
  sel.onchange = () => loadGroup(sel.value);
  loadGroup(res.groups[0].id);
}

async function loadGroup(gid) {
  currentGroup = gid;
  const res = await api({ action: "get_group", groupId: gid });
  if (!res.ok) return;
  cfg = res.cfg;
  document.getElementById("settingsArea").style.display = "block";
  setToggle("t_welcome", cfg.welcome.enabled);
  setToggle("t_goodbye", cfg.goodbye.enabled);
  setToggle("t_captcha", cfg.captcha.enabled);
  setToggle("t_cleanService", cfg.cleanService);
  setToggle("t_lockLinks", cfg.locks.links);
  setToggle("t_lockForward", cfg.locks.forward);
  setToggle("t_antiraid", cfg.antiraid);
  setToggle("t_nightMode", cfg.nightMode.enabled);
  document.getElementById("warnLimit").value = cfg.warnLimit || 3;
  document.getElementById("warnMode").value = cfg.warnMode || "ban";
  document.getElementById("fsub").value = cfg.fsub || "";
  document.getElementById("funnyBan").value = cfg.funny?.ban || "";
  document.getElementById("funnyWarn").value = cfg.funny?.warn || "";
}

document.getElementById("saveBtn").onclick = async () => {
  if (!cfg || !currentGroup) return;
  cfg.welcome.enabled = document.getElementById("t_welcome").classList.contains("on");
  cfg.goodbye.enabled = document.getElementById("t_goodbye").classList.contains("on");
  cfg.captcha.enabled = document.getElementById("t_captcha").classList.contains("on");
  cfg.cleanService = document.getElementById("t_cleanService").classList.contains("on");
  cfg.locks.links = document.getElementById("t_lockLinks").classList.contains("on");
  cfg.locks.forward = document.getElementById("t_lockForward").classList.contains("on");
  cfg.antiraid = document.getElementById("t_antiraid").classList.contains("on");
  cfg.nightMode.enabled = document.getElementById("t_nightMode").classList.contains("on");
  cfg.warnLimit = Number(document.getElementById("warnLimit").value) || 3;
  cfg.warnMode = document.getElementById("warnMode").value;
  cfg.fsub = document.getElementById("fsub").value.trim();
  cfg.funny = cfg.funny || {};
  const fb = document.getElementById("funnyBan").value.trim();
  const fw = document.getElementById("funnyWarn").value.trim();
  if (fb) cfg.funny.ban = fb; else delete cfg.funny.ban;
  if (fw) cfg.funny.warn = fw; else delete cfg.funny.warn;

  const res = await api({ action: "save_group", groupId: currentGroup, cfg });
  if (res.ok) {
    const t = document.getElementById("toast");
    t.style.display = "block";
    setTimeout(() => (t.style.display = "none"), 2000);
  }
};

init();
</script>
</body>
</html>`;
}

// ─── Worker Fetch Entrypoint ───
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // 1. Health Check
    if (url.pathname === "/" && request.method === "GET") {
      return new Response(`🛡️ ${BOT_NAME} is Live 24/7 on Cloudflare Workers!`, {
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }

    // 2. One-Click Setup Route (/setup)
    if (url.pathname === "/setup") {
      if (!env.BOT_TOKEN) return new Response("❌ BOT_TOKEN সেট করা হয়নি!", { status: 500 });
      const webhookUrl = `${url.origin}/webhook`;
      const wh = await tg(env, "setWebhook", {
        url: webhookUrl,
        allowed_updates: ["message", "edited_message", "callback_query", "chat_member", "my_chat_member"]
      });
      const menu = await tg(env, "setChatMenuButton", {
        menu_button: {
          type: "web_app",
          text: "Dashboard",
          web_app: { url: `${url.origin}/dashboard` }
        }
      });
      const cmds = await tg(env, "setMyCommands", {
        commands: [
          { command: "start", description: "হোম মেনু ও বট শুরু" },
          { command: "help", description: "সব কমান্ড লিস্ট (১৩ মডিউল)" },
          { command: "panel", description: "ইন্টারঅ্যাক্টিভ সেটিংস প্যানেল" },
          { command: "dashboard", description: "Mini App ড্যাশবোর্ড ওপেন" },
          { command: "rules", description: "গ্রুপের নিয়মকানুন" },
          { command: "top", description: "টপ অ্যাক্টিভ লিডারবোর্ড" },
          { command: "afk", description: "AFK স্ট্যাটাস সেট করো" }
        ]
      });
      return new Response(JSON.stringify({
        ok: true,
        bot: BOT_NAME,
        webhook: wh.ok ? "✅ Connected" : wh,
        dashboard_button: menu.ok ? "✅ Dashboard Button Set" : menu,
        commands: cmds.ok ? "✅ Commands Registered" : cmds
      }, null, 2), { headers: { "Content-Type": "application/json; charset=utf-8" } });
    }

    // 3. Mini App Dashboard Page
    if (url.pathname === "/dashboard" && request.method === "GET") {
      return new Response(renderDashboardHtml(), {
        headers: { "Content-Type": "text/html; charset=utf-8" }
      });
    }

    // 4. Mini App Dashboard API
    if (url.pathname === "/api/dashboard" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const user = await verifyWebAppInitData(body.initData || "", env.BOT_TOKEN);
      if (!user) return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });

      if (body.action === "list_groups") {
        const index = (await env.BOT_KV.get("meta:groups", "json")) || {};
        const groups = [];
        for (const [id, title] of Object.entries(index)) {
          const st = await getMemberStatus(env, Number(id), user.id);
          if (isAdminStatus(st)) groups.push({ id, title });
        }
        return Response.json({ ok: true, groups });
      }

      if (body.action === "get_group" && body.groupId) {
        const st = await getMemberStatus(env, Number(body.groupId), user.id);
        if (!isAdminStatus(st)) return Response.json({ ok: false, error: "Not admin" }, { status: 403 });
        const cfg = await getGroup(env, Number(body.groupId));
        return Response.json({ ok: true, cfg });
      }

      if (body.action === "save_group" && body.groupId && body.cfg) {
        const st = await getMemberStatus(env, Number(body.groupId), user.id);
        if (!isAdminStatus(st)) return Response.json({ ok: false, error: "Not admin" }, { status: 403 });
        await saveGroup(env, Number(body.groupId), body.cfg);
        return Response.json({ ok: true });
      }
      return Response.json({ ok: false });
    }

    // 5. Telegram Webhook Endpoint
    if (url.pathname === "/webhook" && request.method === "POST") {
      const update = await request.json().catch(() => null);
      if (update) {
        ctx.waitUntil(handleUpdate(update, env, ctx, url.origin));
      }
      return new Response("OK");
    }

    return new Response("Not Found", { status: 404 });
  }
};
```
