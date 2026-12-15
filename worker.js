const BOT_NAME = "Group Guard";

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

const DEFAULT_FUNNY_EN = {
  warn: "⚠️ Warning ({count}/{limit})! Don't act too smart, hit the limit and you're flying straight to Mars!",
  warn_limit: "🚨 {count}/{limit} warnings reached! Patience officially expired — penalty applied ({action})!",
  ban: "🔨 The admin hammer has spoken! Don't look left or right, straight to the exit — bye bye!",
  unban: "🕊️ Mercy granted! Behave properly this time or it's back to jail!",
  kick: "🥾 Gently booted on boss's orders! You can come back, just behave!",
  mute: "🤐 Duct tape applied! Sit quietly and read everyone else's chat for now.",
  unmute: "🔊 Duct tape removed! You may speak again.",
  purge: "🧹 Swept away {count} messages! The group is sparkling clean now.",
  admin_vs_admin: "😂 Trying to overthrow the throne? {target} is a boss just like you — hands off!",
  not_admin: "🤨 Want to be an admin that badly? Earn the badge first, then give orders!",
  self_action: "🤦‍♂️ Punishing yourself? Bro, go drink some cold water!",
  target_bot: "😎 Trying to take me down? I'm the guardian of this group — think twice!",
  lock_links: "🚫 Links are forbidden here! Tossed it straight in the trash.",
  lock_generic: "🔒 Sending {type} is locked right now — nothing escapes my radar!",
  blacklist: "🧼 Watch your language! Message deleted and mouth washed with soap.",
  flood: "🌊 Slow down! Why flooding the chat? Take a breath — penalty ({action}) applied!",
  fsub: "📢 Join our channel first boss, then chat here! Tap the button below.",
  nightmode: "🌙 Sleeping hours! Night Mode is active — see you in the morning!",
  captcha_ask: "🤖 Hold on! Human or robot? Prove you're human using the button below!",
  captcha_pass: "✅ Verified human! Welcome to the group — enjoy chatting!",
  welcome: "🎉 Look who's here — {mention}! Bring the snacks everyone, welcome to {group}!",
  goodbye: "👋 {mention} left us... Farewell, friend!",
  afk_set: "😴 {mention} is now AFK (Reason: {reason}). Don't disturb!",
  afk_back: "☀️ Welcome back {mention}! Finally returned from AFK!",
  afk_mention: "💤 {target} is currently AFK (Reason: {reason}).",
  report: "🚨 Red alert! Admins assemble, trouble spotted here!",
  rules_head: "📜 Group constitution below — break them and meet my hammer!"
};

const PROFILE_QUOTES = {
  bn: [
    "রিপ্লাই কম, কিন্তু স্ক্রিনশটের আর্কাইভ বিশাল।",
    "গ্রুপের নীরব দর্শক, কিন্তু সব খবর রাখে!",
    "চ্যাট শুরু হলেই এনার এন্ট্রি মাস্ট!",
    "বস লেভেল অ্যাক্টিভিটি — গ্রুপের আসল প্রাণ!",
    "অনলাইন থাকে ২৪ ঘণ্টা, কিন্তু কাজের সময় AFK!",
    "কথা কম বলে, কিন্তু যখন বলে তখন আগুন ঝরে!"
  ],
  en: [
    "Few replies, but a massive archive of screenshots.",
    "Silent observer who knows every single group secret!",
    "The chat isn't alive until this legend shows up!",
    "Boss-level activity — the heartbeat of this group!",
    "Online 24/7, mysteriously AFK when needed!",
    "Speaks rarely, drops absolute fire every time!"
  ]
};

const UI_TEXT = {
  bn: {
    lang_set: "✅ গ্রুপের ভাষা এখন <b>বাংলা (BN)</b> সেট করা হয়েছে!",
    lang_pick: "🌐 এই গ্রুপের ভাষা বেছে নাও:",
    lb_head: "লিডারবোর্ড",
    lb_all: "সর্বকালের সেরা",
    lb_today: "আজকের সেরা",
    lb_week: "৭ দিনের সেরা",
    lb_karma: "কার্মা লিডারবোর্ড",
    lb_empty: "এখনো কোনো মেসেজ ডাটা জমা হয়নি—কথা বলা শুরু করো!",
    lb_your_rank: "আপনার অবস্থান",
    btn_all: "সবসময়",
    btn_today: "আজকে",
    btn_week: "৭ দিন",
    btn_karma: "কার্মা",
    btn_profile: "আমার প্রোফাইল",
    btn_lb: "লিডারবোর্ড",
    btn_refresh: "রিফ্রেশ",
    prof_title: "🪪 প্রোফাইল কার্ড",
    no_perm: "শুধু অ্যাডমিনরা এটি পরিবর্তন করতে পারবে!"
  },
  en: {
    lang_set: "✅ Group language is now set to <b>English (EN)</b>!",
    lang_pick: "🌐 Choose this group's language:",
    lb_head: "Leaderboard",
    lb_all: "All Time",
    lb_today: "Today",
    lb_week: "7 Days",
    lb_karma: "Karma",
    lb_empty: "No message activity recorded yet — start chatting!",
    lb_your_rank: "Your Rank",
    btn_all: "All Time",
    btn_today: "Today",
    btn_week: "7 Days",
    btn_karma: "Karma",
    btn_profile: "My Profile",
    btn_lb: "Leaderboard",
    btn_refresh: "Refresh",
    prof_title: "🪪 Profile Card",
    no_perm: "Only group admins can change this!"
  }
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

function escHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escXml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function safeLatin(str = "", fallback = "Member") {
  const cleaned = String(str).replace(/[^\x20-\x7E]/g, "").trim();
  return cleaned || fallback;
}

function getBdDateKey(offsetDays = 0) {
  const now = new Date(Date.now() + 6 * 3600 * 1000 - offsetDays * 86400 * 1000);
  return now.toISOString().slice(0, 10);
}

function userMention(user) {
  if (!user) return "User";
  const name = escHtml([user.first_name, user.last_name].filter(Boolean).join(" ") || user.username || "User");
  return '<a href="tg://user?id=' + user.id + '">' + name + "</a>";
}

function formatQuote(title, body, footer = "") {
  let text = "◈ <b>" + title + "</b>\n<blockquote>" + body + "</blockquote>";
  if (footer) text += "\n<i>— " + footer + "</i>";
  return text;
}

function fillVars(template, vars = {}) {
  let out = template || "";
  for (const [k, v] of Object.entries(vars)) {
    out = out.replaceAll("{" + k + "}", String(v ?? ""));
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
  const buttons = [];
  const cleanText = rawText.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, label, url) => {
    buttons.push({ text: label.trim(), url: url.trim(), style: "primary" });
    return "";
  }).trim();
  const rows = [];
  for (let i = 0; i < buttons.length; i += 2) rows.push(buttons.slice(i, i + 2));
  return { text: cleanText, rows };
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function calcLevel(msgs, karma) {
  const xp = (msgs * 10) + (karma * 25);
  const level = Math.max(1, Math.floor(Math.sqrt(xp / 50)) + 1);
  const prevReq = Math.pow(level - 1, 2) * 50;
  const nextReq = Math.pow(level, 2) * 50;
  const curXp = Math.max(0, xp - prevReq);
  const span = Math.max(50, nextReq - prevReq);
  const pct = Math.min(100, Math.round((curXp / span) * 100));
  return { level, xp, curXp, span, pct };
}

function getLang(cfg) {
  return cfg?.lang === "en" ? "en" : "bn";
}

function tUI(cfg, key) {
  const l = getLang(cfg);
  return (UI_TEXT[l] && UI_TEXT[l][key]) || UI_TEXT.bn[key] || key;
}

function getFunny(cfg, key, vars = {}) {
  const l = getLang(cfg);
  const base = l === "en" ? DEFAULT_FUNNY_EN : DEFAULT_FUNNY;
  const tpl = (cfg.funny && cfg.funny[key]) || base[key] || DEFAULT_FUNNY[key] || "";
  return fillVars(tpl, vars);
}

const DEFAULT_PREMIUM_EMOJIS = {
  add_group: "5330237710655306682",
  dashboard: "5334998226636390258",
  commands: "5323261730283863478",
  profile: "6129812419028982717",
  leaderboard: "5843618080713874142",
  alltime: "5843618080713874142",
  today: "5330237710655306682",
  week: "5323261730283863478",
  karma: "6168100351665773873",
  refresh: "5334998226636390258",
  lang: "5323261730283863478",
  home: "5330237710655306682",
  close: "",
  unban: "5334998226636390258",
  unmute: "5334998226636390258",
  rmwarn: "5323261730283863478"
};

let _emojiCache = null;
let _emojiCacheAt = 0;

async function getEmojiConfig(env) {
  if (_emojiCache && (Date.now() - _emojiCacheAt) < 15000) return _emojiCache;
  let saved = null;
  try {
    const raw = await env.BOT_KV.get("sys:emojis");
    if (raw) saved = JSON.parse(raw);
  } catch {}
  const cfg = {
    enabled: saved && typeof saved.enabled === "boolean" ? saved.enabled : true,
    map: Object.assign({}, DEFAULT_PREMIUM_EMOJIS, (saved && saved.map) || {})
  };
  _emojiCache = cfg;
  _emojiCacheAt = Date.now();
  return cfg;
}

async function saveEmojiConfig(env, cfg) {
  _emojiCache = cfg;
  _emojiCacheAt = Date.now();
  await env.BOT_KV.put("sys:emojis", JSON.stringify(cfg));
}

function stripLeadingStdEmoji(text) {
  return String(text || "").replace(/^[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]+\s*/u, "").trim() || String(text || "");
}

function prepareInlineMarkup(replyMarkup, emojiCfg, useCustomEmoji) {
  if (!replyMarkup || !Array.isArray(replyMarkup.inline_keyboard)) return { markup: replyMarkup, hasCustom: false };
  let hasCustom = false;
  const rows = replyMarkup.inline_keyboard.map((row) =>
    row.map((btn) => {
      const clean = Object.assign({}, btn);
      const ekey = clean.ekey;
      delete clean.ekey;
      if (useCustomEmoji && emojiCfg && emojiCfg.enabled && ekey && emojiCfg.map && emojiCfg.map[ekey]) {
        const cid = String(emojiCfg.map[ekey]).trim();
        if (/^\d{10,25}$/.test(cid)) {
          clean.icon_custom_emoji_id = cid;
          clean.text = stripLeadingStdEmoji(clean.text);
          hasCustom = true;
        }
      }
      return clean;
    })
  );
  return { markup: Object.assign({}, replyMarkup, { inline_keyboard: rows }), hasCustom };
}

function extractCustomEmojiIds(msg) {
  const found = [];
  const collect = (ents, txt) => {
    if (!Array.isArray(ents)) return;
    for (const e of ents) {
      if (e.type === "custom_emoji" && e.custom_emoji_id) {
        const ch = txt ? txt.slice(e.offset, e.offset + e.length) : "✨";
        found.push({ id: String(e.custom_emoji_id), fallback: ch || "✨" });
      }
    }
  };
  collect(msg.entities, msg.text || "");
  collect(msg.caption_entities, msg.caption || "");
  if (!found.length && msg.reply_to_message) {
    collect(msg.reply_to_message.entities, msg.reply_to_message.text || "");
    collect(msg.reply_to_message.caption_entities, msg.reply_to_message.caption || "");
  }
  return found;
}

async function tg(env, method, payload = {}) {
  let finalPayload = payload;
  let hadCustom = false;
  if (payload && payload.reply_markup && Array.isArray(payload.reply_markup.inline_keyboard)) {
    const emojiCfg = await getEmojiConfig(env);
    const prep = prepareInlineMarkup(payload.reply_markup, emojiCfg, true);
    finalPayload = Object.assign({}, payload, { reply_markup: prep.markup });
    hadCustom = prep.hasCustom;
  }
  const sendOnce = async (bodyObj) => {
    const res = await fetch("https://api.telegram.org/bot" + env.BOT_TOKEN + "/" + method, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bodyObj)
    });
    try {
      return await res.json();
    } catch {
      return { ok: false };
    }
  };
  let data = await sendOnce(finalPayload);
  if (!data.ok && hadCustom) {
    const fb = prepareInlineMarkup(payload.reply_markup, null, false);
    data = await sendOnce(Object.assign({}, payload, { reply_markup: fb.markup }));
  }
  return data;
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

function defaultGroupConfig(chatId, title = "Group") {
  return {
    id: chatId,
    title,
    lang: "bn",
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
  const raw = await env.BOT_KV.get("grp:" + chatId, "json");
  if (!raw) return defaultGroupConfig(chatId, title);
  if (title && raw.title !== title) raw.title = title;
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
  await env.BOT_KV.put("grp:" + chatId, JSON.stringify(cfg));
  const index = (await env.BOT_KV.get("meta:groups", "json")) || {};
  if (!index[chatId] || index[chatId] !== cfg.title) {
    index[chatId] = cfg.title || String(chatId);
    await env.BOT_KV.put("meta:groups", JSON.stringify(index));
  }
}

async function cacheUser(env, user) {
  if (!user || !user.id || !user.username) return;
  await env.BOT_KV.put("uname:" + user.username.toLowerCase(), JSON.stringify({
    id: user.id,
    first_name: user.first_name || "",
    last_name: user.last_name || "",
    username: user.username
  }), { expirationTtl: 86400 * 30 });
}

async function resolveTarget(env, msg, arg) {
  if (msg.reply_to_message && msg.reply_to_message.from) return msg.reply_to_message.from;
  if (!arg) return null;
  const clean = arg.trim();
  if (/^\d+$/.test(clean)) {
    const res = await tg(env, "getChatMember", { chat_id: msg.chat.id, user_id: Number(clean) });
    if (res.ok && res.result?.user) return res.result.user;
    return { id: Number(clean), first_name: "User " + clean };
  }
  if (clean.startsWith("@")) {
    const cached = await env.BOT_KV.get("uname:" + clean.slice(1).toLowerCase(), "json");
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
    text: formatQuote("📋 " + BOT_NAME + " Log — " + escHtml(cfg.title), text),
    parse_mode: "HTML"
  });
}

// ─── Real-Time Message Counter (All-Time + Today + 7 Days!) ───
async function recordMessageStat(env, cfg, chatId, user) {
  if (!user || user.is_bot) return;
  const uid = String(user.id);
  const name = [user.first_name, user.last_name].filter(Boolean).join(" ") || user.username || "User";
  const today = getBdDateKey(0);
  if (!cfg.stats[uid]) cfg.stats[uid] = { n: name, u: user.username || "", c: 0, d: {}, last: Date.now() };
  if (!cfg.stats[uid].d) cfg.stats[uid].d = {};
  cfg.stats[uid].c += 1;
  cfg.stats[uid].d[today] = (cfg.stats[uid].d[today] || 0) + 1;
  cfg.stats[uid].n = name;
  if (user.username) cfg.stats[uid].u = user.username;
  cfg.stats[uid].last = Date.now();
  // Prune daily buckets older than 7 days
  const validDays = new Set();
  for (let i = 0; i < 7; i++) validDays.add(getBdDateKey(i));
  for (const k of Object.keys(cfg.stats[uid].d)) {
    if (!validDays.has(k)) delete cfg.stats[uid].d[k];
  }
  await saveGroup(env, chatId, cfg);
}

// ─── Leaderboard Ranking Helper (all | today | week | karma) ───
function getLeaderboardEntries(cfg, tab = "all") {
  const today = getBdDateKey(0);
  const weekDays = [];
  for (let i = 0; i < 7; i++) weekDays.push(getBdDateKey(i));
  const stats = cfg.stats || {};
  const karma = cfg.karma || {};
  const allIds = new Set([...Object.keys(stats), ...Object.keys(karma)]);
  const entries = [];

  for (const id of allIds) {
    const s = stats[id] || { n: "User " + id.slice(-4), u: "", c: 0, d: {} };
    let val = 0;
    if (tab === "today") val = (s.d && s.d[today]) || 0;
    else if (tab === "week") val = weekDays.reduce((sum, dk) => sum + ((s.d && s.d[dk]) || 0), 0);
    else if (tab === "karma") val = karma[id] || 0;
    else val = s.c || 0;

    if (val > 0) {
      entries.push({ id, name: s.n || "User", username: s.u || "", val });
    }
  }
  entries.sort((a, b) => b.val - a.val);
  return entries;
}

// ─── Visual Leaderboard SVG Card (Rozex Dark Navy/Gold Style!) ───
function renderLeaderboardSvg(cfg, tab, viewerId) {
  const entries = getLeaderboardEntries(cfg, tab);
  const top9 = entries.slice(0, 9);
  const totalVal = entries.reduce((sum, e) => sum + e.val, 0);
  const unit = tab === "karma" ? "karma" : "msgs";
  const tabBadge = tab === "today" ? "TODAY" : tab === "week" ? "7 DAYS" : tab === "karma" ? "KARMA" : "ALL TIME";
  const groupTitle = escXml(safeLatin(cfg.title || BOT_NAME, BOT_NAME).slice(0, 26));

  const viewerIdx = entries.findIndex((e) => e.id === String(viewerId));
  const viewerRank = viewerIdx >= 0 ? "#" + (viewerIdx + 1) : "--";
  const viewerVal = viewerIdx >= 0 ? entries[viewerIdx].val : 0;

  const rowH = 54;
  const startY = 104;
  const totalH = Math.max(360, startY + Math.max(1, top9.length) * (rowH + 10) + 66);

  const rowsSvg = top9.map((e, i) => {
    const y = startY + i * (rowH + 10);
    const rankNum = i + 1;
    const isTop1 = rankNum === 1;
    const isTop2 = rankNum === 2;
    const isTop3 = rankNum === 3;
    const rowFill = isTop1 ? "url(#goldRow)" : isTop2 ? "url(#silverRow)" : isTop3 ? "url(#bronzeRow)" : "#171d32";
    const rowStroke = isTop1 ? "#fbbf24" : isTop2 ? "#94a3b8" : isTop3 ? "#b45309" : "#27304d";
    const textCol = isTop1 ? "#1c1305" : "#f1f5f9";
    const valCol = isTop1 ? "#1c1305" : "#fbbf24";
    const badgeFill = isTop1 ? "#fef08a" : isTop2 ? "#cbd5e1" : isTop3 ? "#d97706" : "#1e2640";
    const badgeText = isTop1 || isTop2 ? "#0f172a" : "#e2e8f0";
    const displayLabel = escXml(safeLatin(e.name, e.username ? "@" + e.username : "User " + e.id.slice(-4)).slice(0, 22));
    const initial = escXml(displayLabel.replace(/^@/, "").charAt(0).toUpperCase() || "U");

    return [
      '<rect x="36" y="' + y + '" width="828" height="' + rowH + '" rx="14" fill="' + rowFill + '" stroke="' + rowStroke + '" stroke-width="1.5"/>',
      '<circle cx="72" cy="' + (y + 27) + '" r="16" fill="' + badgeFill + '"/>',
      '<text x="72" y="' + (y + 33) + '" text-anchor="middle" fill="' + badgeText + '" font-family="DejaVu Sans,Arial,sans-serif" font-size="15" font-weight="700">' + rankNum + "</text>",
      '<circle cx="118" cy="' + (y + 27) + '" r="17" fill="' + (isTop1 ? "#291a05" : "#283252") + '" stroke="' + (isTop1 ? "#fef08a" : "#475569") + '" stroke-width="1.5"/>',
      '<text x="118" y="' + (y + 33) + '" text-anchor="middle" fill="#fde68a" font-family="DejaVu Sans,Arial,sans-serif" font-size="15" font-weight="700">' + initial + "</text>",
      '<text x="150" y="' + (y + 33) + '" fill="' + textCol + '" font-family="DejaVu Sans,Arial,sans-serif" font-size="19" font-weight="700">' + displayLabel + "</text>",
      '<text x="842" y="' + (y + 33) + '" text-anchor="end" fill="' + valCol + '" font-family="DejaVu Sans,Arial,sans-serif" font-size="18" font-weight="700">' + e.val.toLocaleString("en-US") + " " + unit + "  •</text>"
    ].join("");
  }).join("");

  const emptySvg = top9.length === 0
    ? '<text x="450" y="210" text-anchor="middle" fill="#94a3b8" font-family="DejaVu Sans,Arial,sans-serif" font-size="22">No messages recorded yet</text>'
    : "";

  const footerY = totalH - 24;

  return [
    '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="' + totalH + '" viewBox="0 0 900 ' + totalH + '">',
    "<defs>",
    '<linearGradient id="lbBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="55%" stop-color="#141933"/><stop offset="100%" stop-color="#1e1538"/></linearGradient>',
    '<linearGradient id="goldRow" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#facc15"/><stop offset="55%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#d97706"/></linearGradient>',
    '<linearGradient id="silverRow" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#27324a"/><stop offset="100%" stop-color="#1a2238"/></linearGradient>',
    '<linearGradient id="bronzeRow" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#36241b"/><stop offset="100%" stop-color="#1f1826"/></linearGradient>',
    "</defs>",
    '<rect width="900" height="' + totalH + '" rx="26" fill="url(#lbBg)"/>',
    '<rect x="16" y="16" width="868" height="' + (totalH - 32) + '" rx="22" fill="none" stroke="#2d385c" stroke-width="2"/>',
    '<text x="40" y="58" fill="#ffffff" font-family="DejaVu Sans,Arial,sans-serif" font-size="28" font-weight="700">' + groupTitle + "</text>",
    '<text x="40" y="84" fill="#94a3b8" font-family="DejaVu Sans,Arial,sans-serif" font-size="15">' + entries.length + " active · " + totalVal.toLocaleString("en-US") + " " + unit + "</text>",
    '<rect x="720" y="34" width="140" height="32" rx="16" fill="#0f172a" stroke="#3b82f6" stroke-width="1.5"/>',
    '<text x="790" y="55" text-anchor="middle" fill="#93c5fd" font-family="DejaVu Sans,Arial,sans-serif" font-size="13" font-weight="700">• ' + tabBadge + "</text>",
    rowsSvg,
    emptySvg,
    '<text x="40" y="' + footerY + '" fill="#94a3b8" font-family="DejaVu Sans,Arial,sans-serif" font-size="15">Your Rank: ' + viewerRank + " · " + viewerVal + " " + unit + "</text>",
    '<text x="860" y="' + footerY + '" text-anchor="end" fill="#64748b" font-family="DejaVu Sans,Arial,sans-serif" font-size="14" font-weight="700">GROUP GUARD</text>',
    "</svg>"
  ].join("");
}

function buildLeaderboardKeyboard(cfg, tab, viewerId) {
  const mark = (k, label) => (k === tab ? "· " + label + " ·" : label);
  const gid = cfg.id;
  return {
    inline_keyboard: [
      [
        { text: mark("all", tUI(cfg, "btn_all")), callback_data: "lb:" + gid + ":all", style: tab === "all" ? "success" : "primary", ekey: "alltime" },
        { text: mark("today", tUI(cfg, "btn_today")), callback_data: "lb:" + gid + ":today", style: tab === "today" ? "success" : "primary", ekey: "today" },
        { text: mark("week", tUI(cfg, "btn_week")), callback_data: "lb:" + gid + ":week", style: tab === "week" ? "success" : "primary", ekey: "week" }
      ],
      [
        { text: mark("karma", tUI(cfg, "btn_karma")), callback_data: "lb:" + gid + ":karma", style: tab === "karma" ? "success" : "primary", ekey: "karma" },
        { text: tUI(cfg, "btn_profile"), callback_data: "ui:prof:" + gid + ":" + viewerId, style: "primary", ekey: "profile" }
      ]
    ]
  };
}

function buildLeaderboardCaption(cfg, tab, viewerId) {
  const entries = getLeaderboardEntries(cfg, tab);
  const subTitle = tab === "today" ? tUI(cfg, "lb_today") : tab === "week" ? tUI(cfg, "lb_week") : tab === "karma" ? tUI(cfg, "lb_karma") : tUI(cfg, "lb_all");
  const unit = tab === "karma" ? "karma" : "msgs";
  const top3 = entries.slice(0, 3).map((e, i) => "#" + (i + 1) + ' <a href="tg://user?id=' + e.id + '">' + escHtml(e.name) + "</a> (" + e.val + ")").join(" · ");
  const idx = entries.findIndex((e) => e.id === String(viewerId));
  const myLine = idx >= 0
    ? "<i>" + tUI(cfg, "lb_your_rank") + ": #" + (idx + 1) + " · " + entries[idx].val + " " + unit + "</i>"
    : "<i>" + tUI(cfg, "lb_your_rank") + ": --</i>";
  return "◈ <b>" + tUI(cfg, "lb_head") + " — " + escHtml(cfg.title) + " (" + subTitle + ")</b>\n" + (top3 || tUI(cfg, "lb_empty")) + "\n" + myLine;
}

async function sendLeaderboardCard(env, origin, chatId, replyToId, cfg, tab, viewerId, editMsgId = null) {
  const svgUrl = origin + "/lb.svg?gid=" + encodeURIComponent(String(cfg.id)) + "&tab=" + tab + "&uid=" + viewerId + "&v=" + Date.now();
  const photoUrl = "https://wsrv.nl/?url=" + encodeURIComponent(svgUrl) + "&output=png&w=900";
  const caption = buildLeaderboardCaption(cfg, tab, viewerId);
  const reply_markup = buildLeaderboardKeyboard(cfg, tab, viewerId);

  if (editMsgId) {
    const ed = await tg(env, "editMessageMedia", {
      chat_id: chatId,
      message_id: editMsgId,
      media: { type: "photo", media: photoUrl, caption, parse_mode: "HTML" },
      reply_markup
    });
    if (ed.ok) return ed;
  }

  const res = await tg(env, "sendPhoto", {
    chat_id: chatId,
    photo: photoUrl,
    caption,
    parse_mode: "HTML",
    ...(replyToId ? { reply_parameters: { message_id: replyToId, allow_sending_without_reply: true } } : {}),
    reply_markup
  });

  if (!res.ok) {
    const entries = getLeaderboardEntries(cfg, tab).slice(0, 10);
    const medals = ["🥇", "🥈", "🥉"];
    const lines = entries.map((e, i) => (medals[i] || (i + 1) + ".") + ' <a href="tg://user?id=' + e.id + '">' + escHtml(e.name) + "</a> — <b>" + e.val + "</b>");
    return sendQuotedReply(env, chatId, replyToId, tUI(cfg, "lb_head") + " — " + escHtml(cfg.title), lines.join("\n") || tUI(cfg, "lb_empty"), { reply_markup });
  }
  return res;
}

// ─── Visual Dark-Gold Profile Card (SVG -> PNG via wsrv.nl) ───
function renderProfileCardSvg(p) {
  const name = escXml(safeLatin(p.get("name") || "Member", "Member").slice(0, 22));
  const sub = escXml(safeLatin(p.get("sub") || "Active Member", "Active Member").slice(0, 30));
  const role = escXml((p.get("role") || "MEMBER").toUpperCase());
  const rank = escXml(p.get("rank") || "1");
  const total = escXml(p.get("total") || "1");
  const msgs = escXml(p.get("msgs") || "0");
  const karma = escXml(p.get("karma") || "0");
  const level = escXml(p.get("lvl") || "1");
  const curXp = escXml(p.get("cxp") || "0");
  const spanXp = escXml(p.get("sxp") || "50");
  const pct = Math.max(4, Math.min(100, Number(p.get("pct") || "10")));
  const barW = Math.round((pct / 100) * 700);
  const initial = escXml(name.charAt(0).toUpperCase() || "U");
  const group = escXml(safeLatin(p.get("grp") || BOT_NAME, BOT_NAME).slice(0, 26));

  return [
    '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="520" viewBox="0 0 900 520">',
    "<defs>",
    '<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#14110f"/><stop offset="100%" stop-color="#1e1712"/></linearGradient>',
    '<linearGradient id="banner" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#2b1e10"/><stop offset="50%" stop-color="#b46a1e"/><stop offset="100%" stop-color="#2b1e10"/></linearGradient>',
    '<linearGradient id="gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#fcd34d"/></linearGradient>',
    "</defs>",
    '<rect width="900" height="520" rx="28" fill="url(#bg)"/>',
    '<rect x="20" y="20" width="860" height="480" rx="24" fill="#181411" stroke="#473623" stroke-width="2"/>',
    '<rect x="22" y="22" width="856" height="145" rx="22" fill="url(#banner)" opacity="0.9"/>',
    '<rect x="705" y="42" width="150" height="32" rx="16" fill="#0f0c0a" opacity="0.75" stroke="#d97706" stroke-width="1"/>',
    '<text x="780" y="63" text-anchor="middle" fill="#fde68a" font-family="DejaVu Sans,Arial,sans-serif" font-size="13" font-weight="700">GROUP GUARD</text>',
    '<text x="450" y="102" text-anchor="middle" fill="#fffbeb" font-family="DejaVu Sans,Arial,sans-serif" font-size="22" font-weight="700">' + group + "</text>",
    '<circle cx="105" cy="175" r="52" fill="#181411" stroke="#f59e0b" stroke-width="4"/>',
    '<circle cx="105" cy="175" r="44" fill="#3b2713"/>',
    '<text x="105" y="191" text-anchor="middle" fill="#fde68a" font-family="DejaVu Sans,Arial,sans-serif" font-size="44" font-weight="700">' + initial + "</text>",
    '<rect x="725" y="185" width="125" height="32" rx="16" fill="#291e14" stroke="#b45309" stroke-width="1.5"/>',
    '<text x="787" y="206" text-anchor="middle" fill="#fbbf24" font-family="DejaVu Sans,Arial,sans-serif" font-size="13" font-weight="700">• ' + role + "</text>",
    '<text x="58" y="264" fill="#ffffff" font-family="DejaVu Sans,Arial,sans-serif" font-size="30" font-weight="700">' + name + "</text>",
    '<text x="58" y="292" fill="#a8a29e" font-family="DejaVu Sans,Arial,sans-serif" font-size="16">' + sub + "</text>",
    '<text x="842" y="264" text-anchor="end" fill="#4ade80" font-family="DejaVu Sans,Arial,sans-serif" font-size="16" font-weight="600">• Active now</text>',
    '<rect x="55" y="318" width="250" height="86" rx="14" fill="#211b16" stroke="#3b2f23" stroke-width="1.5"/>',
    '<text x="180" y="360" text-anchor="middle" fill="#fbbf24" font-family="DejaVu Sans,Arial,sans-serif" font-size="30" font-weight="700">#' + rank + "</text>",
    '<text x="180" y="388" text-anchor="middle" fill="#a8a29e" font-family="DejaVu Sans,Arial,sans-serif" font-size="14">Rank of ' + total + "</text>",
    '<rect x="325" y="318" width="250" height="86" rx="14" fill="#211b16" stroke="#3b2f23" stroke-width="1.5"/>',
    '<text x="450" y="360" text-anchor="middle" fill="#ffffff" font-family="DejaVu Sans,Arial,sans-serif" font-size="30" font-weight="700">' + msgs + "</text>",
    '<text x="450" y="388" text-anchor="middle" fill="#a8a29e" font-family="DejaVu Sans,Arial,sans-serif" font-size="14">Messages</text>',
    '<rect x="595" y="318" width="250" height="86" rx="14" fill="#211b16" stroke="#3b2f23" stroke-width="1.5"/>',
    '<text x="720" y="360" text-anchor="middle" fill="#ffffff" font-family="DejaVu Sans,Arial,sans-serif" font-size="30" font-weight="700">' + karma + "</text>",
    '<text x="720" y="388" text-anchor="middle" fill="#a8a29e" font-family="DejaVu Sans,Arial,sans-serif" font-size="14">Karma</text>',
    '<rect x="55" y="422" width="790" height="58" rx="14" fill="#211b16" stroke="#3b2f23" stroke-width="1.5"/>',
    '<circle cx="92" cy="451" r="18" fill="url(#gold)"/>',
    '<text x="92" y="457" text-anchor="middle" fill="#1c1917" font-family="DejaVu Sans,Arial,sans-serif" font-size="16" font-weight="700">' + level + "</text>",
    '<text x="125" y="444" fill="#e7e5e4" font-family="DejaVu Sans,Arial,sans-serif" font-size="14" font-weight="700">LEVEL ' + level + "</text>",
    '<text x="825" y="444" text-anchor="end" fill="#a8a29e" font-family="DejaVu Sans,Arial,sans-serif" font-size="13">' + pct + "% · " + curXp + " / " + spanXp + " XP</text>",
    '<rect x="125" y="456" width="700" height="10" rx="5" fill="#332920"/>',
    '<rect x="125" y="456" width="' + barW + '" height="10" rx="5" fill="url(#gold)"/>',
    "</svg>"
  ].join("");
}

async function sendProfileCard(env, origin, chatId, replyToId, cfg, targetUser) {
  const tid = String(targetUser.id);
  const sorted = getLeaderboardEntries(cfg, "all");
  const rankIdx = sorted.findIndex((e) => e.id === tid);
  const rank = rankIdx >= 0 ? rankIdx + 1 : sorted.length + 1;
  const totalMembers = Math.max(1, sorted.length);
  const msgs = cfg.stats?.[tid]?.c || 0;
  const karma = cfg.karma?.[tid] || 0;
  const warns = cfg.warns?.[tid] || 0;
  const lv = calcLevel(msgs, karma);

  const st = await getMemberStatus(env, cfg.id, targetUser.id);
  const role = st === "creator" ? "OWNER" : st === "administrator" ? "ADMIN" : "MEMBER";
  const displayName = [targetUser.first_name, targetUser.last_name].filter(Boolean).join(" ") || targetUser.username || "User";
  const sub = (targetUser.username ? "@" + targetUser.username + " · " : "") + (msgs >= 50 ? "Veteran" : msgs >= 10 ? "Regular" : "Newcomer");

  const l = getLang(cfg);
  const quote = PROFILE_QUOTES[l][Math.abs(Number(targetUser.id) || 0) % PROFILE_QUOTES[l].length];

  const qs = new URLSearchParams({
    name: displayName, sub, role,
    rank: String(rank), total: String(totalMembers),
    msgs: String(msgs), karma: String(karma),
    lvl: String(lv.level), cxp: String(lv.curXp), sxp: String(lv.span), pct: String(lv.pct),
    grp: cfg.title || BOT_NAME, v: String(Date.now())
  }).toString();
  const cardUrl = "https://wsrv.nl/?url=" + encodeURIComponent(origin + "/card.svg?" + qs) + "&output=png&w=900";

  const caption = userMention(targetUser) + "\n<i>“" + escHtml(quote) + "”</i>";
  const reply_markup = {
    inline_keyboard: [[
      { text: "🏆 " + tUI(cfg, "btn_lb"), callback_data: "lb:" + cfg.id + ":all", style: "primary", ekey: "leaderboard" },
      { text: "🔄 " + tUI(cfg, "btn_refresh"), callback_data: "ui:prof:" + cfg.id + ":" + targetUser.id, style: "success", ekey: "refresh" }
    ]]
  };

  const photoRes = await tg(env, "sendPhoto", {
    chat_id: chatId, photo: cardUrl, caption, parse_mode: "HTML",
    ...(replyToId ? { reply_parameters: { message_id: replyToId, allow_sending_without_reply: true } } : {}),
    reply_markup
  });

  if (!photoRes.ok) {
    const fallback = [
      "👤 " + userMention(targetUser) + " (" + role + ")",
      "🏆 Rank: <b>#" + rank + "</b> of " + totalMembers,
      "💬 Messages: <b>" + msgs + "</b> · ⭐ Karma: <b>" + karma + "</b>",
      "⚡ Level <b>" + lv.level + "</b> (" + lv.curXp + "/" + lv.span + " XP) · ⚠️ Warns: <b>" + warns + "/" + cfg.warnLimit + "</b>",
      "<i>“" + escHtml(quote) + "”</i>"
    ].join("\n");
    return sendQuotedReply(env, chatId, replyToId, tUI(cfg, "prof_title"), fallback, { reply_markup });
  }
  return photoRes;
}

const MODULES = {
  admin: {
    title: "অ্যাডমিন ও গ্রুপ সেটআপ",
    body: [
      "› <code>/adminlist</code> — গ্রুপের সব অ্যাডমিনের তালিকা দেখো",
      "› <code>/staff</code> — অ্যাডমিন ও স্টাফ তালিকা দেখো",
      "› <code>/promote</code> — কাউকে গ্রুপের অ্যাডমিন বানাও",
      "› <code>/demote</code> — কারও অ্যাডমিন পাওয়ার সরাও",
      "› <code>/title &lt;text&gt;</code> — অ্যাডমিনের কাস্টম টাইটেল সেট করো",
      "› <code>/lang</code> — গ্রুপের ভাষা (বাংলা / English) বদলাও",
      "› <code>/setgtitle &lt;নাম&gt;</code> — গ্রুপের নাম পরিবর্তন করো",
      "› <code>/setgdesc &lt;বিবরণ&gt;</code> — গ্রুপের ডিসক্রিপশন বদলাও",
      "› <code>/invitelink</code> — গ্রুপের ইনভাইট লিংক বের করো",
      "› <code>/setfunny &lt;key&gt; &lt;text&gt;</code> — বটের ফানি রিপ্লাই এডিট করো",
      "› <code>/panel</code> — বাটন দিয়ে সব সেটিংস কন্ট্রোল করো"
    ].join("\n")
  },
  bans: {
    title: "ব্যান, মিউট ও কিক",
    body: [
      "› <code>/ban</code> — ইউজারকে গ্রুপ থেকে স্থায়ীভাবে ব্যান করো",
      "› <code>/dban</code> — মেসেজ ডিলিট করে সাথে সাথে ব্যান করো",
      "› <code>/sban</code> — চুপচাপ (সাইলেন্ট) ব্যান করো",
      "› <code>/tban 10m</code> — নির্দিষ্ট সময়ের জন্য ব্যান করো (যেমন 10m, 1h, 1d)",
      "› <code>/unban</code> — ব্যান হওয়া ইউজারকে আনব্যান করো",
      "› <code>/mute</code> — ইউজারের মেসেজ পাঠানো বন্ধ করো",
      "› <code>/dmute</code> — মেসেজ ডিলিট করে মিউট করো",
      "› <code>/smute</code> — চুপচাপ (সাইলেন্ট) মিউট করো",
      "› <code>/tmute 1h</code> — নির্দিষ্ট সময়ের জন্য মিউট করো",
      "› <code>/unmute</code> — মিউট খুলে আবার কথা বলার সুযোগ দাও",
      "› <code>/kick</code> — গ্রুপ থেকে বের করে দাও (আবার জয়েন করতে পারবে)",
      "› <code>/dkick</code> — মেসেজ ডিলিট করে কিক করো",
      "› <code>/skick</code> — চুপচাপ কিক করো",
      "› <code>/softban</code> — কিক করে তার আগের সব মেসেজ মুছে দাও",
      "› <code>/kickme</code> — ইউজার নিজেই গ্রুপ থেকে বের হয়ে যাবে"
    ].join("\n")
  },
  warns: {
    title: "ওয়ার্ন ও অ্যাপ্রুভাল",
    body: [
      "› <code>/warn</code> — নিয়ম ভাঙলে ইউজারকে সতর্কবার্তা দাও",
      "› <code>/dwarn</code> — মেসেজ ডিলিট করে ওয়ার্ন দাও",
      "› <code>/swarn</code> — চুপচাপ (সাইলেন্ট) ওয়ার্ন দাও",
      "› <code>/warns</code> — কার কতগুলো ওয়ার্ন হয়েছে তা দেখো",
      "› <code>/rmwarn</code> — শেষ ১টি ওয়ার্ন কমিয়ে দাও",
      "› <code>/unwarn</code> — ইউজারের ১টি ওয়ার্ন তুলে নাও",
      "› <code>/resetwarn</code> — একজনের সব ওয়ার্ন ০ করে দাও",
      "› <code>/resetallwarns</code> — পুরো গ্রুপের সবার ওয়ার্ন রিসেট করো",
      "› <code>/warnlimit &lt;n&gt;</code> — সর্বোচ্চ কয়টা ওয়ার্ন হলে শাস্তি হবে তা সেট করো",
      "› <code>/warnmode ban|mute|kick</code> — ওয়ার্ন পূর্ণ হলে কী শাস্তি হবে তা ঠিক করো",
      "› <code>/approve</code> — ইউজারকে হোয়াইটলিস্ট করো (লক/ফ্লাড ধরবে না)",
      "› <code>/unapprove</code> — হোয়াইটলিস্ট থেকে বাদ দাও",
      "› <code>/approved</code> — হোয়াইটলিস্টে থাকা সবার লিস্ট দেখো"
    ].join("\n")
  },
  greetings: {
    title: "ওয়েলকাম ও ক্যাপচা",
    body: [
      "› <code>/welcome on|off</code> — নতুন মেম্বার এলে স্বাগতম মেসেজ চালু/বন্ধ করো",
      "› <code>/setwelcome &lt;text&gt;</code> — কাস্টম ওয়েলকাম মেসেজ সেট করো",
      "› <code>/resetwelcome</code> — ওয়েলকাম মেসেজ ডিফল্টে ফিরিয়ে আনো",
      "› <code>/welcomedelete &lt;sec&gt;</code> — কত সেকেন্ড পর ওয়েলকাম মুছবে তা সেট করো",
      "› <code>/goodbye on|off</code> — কেউ চলে গেলে বিদায়ী মেসেজ চালু/বন্ধ করো",
      "› <code>/setgoodbye &lt;text&gt;</code> — কাস্টম গুডবাই মেসেজ সেট করো",
      "› <code>/resetgoodbye</code> — গুডবাই মেসেজ ডিফল্টে ফিরিয়ে আনো",
      "› <code>/captcha on|off</code> — নতুন মেম্বারের জন্য মানুষ যাচাই (Captcha) চালু/বন্ধ করো",
      "› <code>/captchamode button|math|emoji</code> — ক্যাপচার ধরন বদলাও"
    ].join("\n")
  },
  locks: {
    title: "লক, ব্লকলিস্ট ও নাইট মোড",
    body: [
      "› <code>/lock &lt;type&gt;</code> — নির্দিষ্ট জিনিস বন্ধ করো (যেমন links, photo, sticker)",
      "› <code>/unlock &lt;type&gt;</code> — লক করা জিনিস আবার চালু করো",
      "› <code>/locks</code> — বর্তমানে কী কী লক আছে তা দেখো",
      "› <code>/locktypes</code> — কী কী লক করা যায় তার পুরো তালিকা দেখো",
      "› <code>/lockall</code> — এক ক্লিকে গ্রুপের সবকিছু লক করো",
      "› <code>/unlockall</code> — এক ক্লিকে সব লক খুলে দাও",
      "› <code>/addblocklist &lt;word&gt;</code> — কোনো খারাপ শব্দ নিষিদ্ধ (Block) করো",
      "› <code>/rmblocklist &lt;word&gt;</code> — নিষিদ্ধ শব্দ তালিকা থেকে সরাও",
      "› <code>/blacklist</code> — সব নিষিদ্ধ শব্দের তালিকা দেখো",
      "› <code>/fsub @channel|off</code> — নির্দিষ্ট চ্যানেলে জয়েন ছাড়া মেসেজ বন্ধ করো",
      "› <code>/nightmode on|off [0 6]</code> — রাতে (যেমন ১২টা–৬টা) গ্রুপ লক রাখো"
    ].join("\n")
  },
  flood: {
    title: "অ্যান্টি-ফ্লাড ও অ্যান্টি-রেইড",
    body: [
      "› <code>/flood</code> — বর্তমান অ্যান্টি-ফ্লাড সেটিংস দেখো",
      "› <code>/setflood &lt;n|off&gt;</code> — একটানা কয়টা মেসেজ দিলে স্প্যাম ধরবে তা সেট করো",
      "› <code>/floodmode mute|ban|kick|warn</code> — স্প্যাম করলে কী শাস্তি হবে তা ঠিক করো",
      "› <code>/antiraid on|off</code> — হঠাৎ স্প্যাম অ্যাটাক হলে নতুন জয়েন আটকানো চালু/বন্ধ করো"
    ].join("\n")
  },
  feds: {
    title: "ফেডারেশন (মাল্টি-গ্রুপ ব্যান)",
    body: [
      "› <code>/newfed &lt;name&gt;</code> — নতুন ফেডারেশন তৈরি করো",
      "› <code>/joinfed &lt;fed_id&gt;</code> — এই গ্রুপকে কোনো ফেডারেশনে যুক্ত করো",
      "› <code>/leavefed</code> — ফেডারেশন থেকে গ্রুপ বের করে নাও",
      "› <code>/fedinfo</code> — ফেডারেশনের তথ্য ও ব্যান সংখ্যা দেখো",
      "› <code>/fban</code> — ফেডারেশনের সব গ্রুপ থেকে একসাথে ব্যান করো",
      "› <code>/unfban</code> — ফেডারেশনের সব গ্রুপ থেকে আনব্যান করো"
    ].join("\n")
  },
  notes: {
    title: "নোটস, ফিল্টার ও রুলস",
    body: [
      "› <code>/save &lt;name&gt; &lt;text&gt;</code> — শর্টকাট নোট সেভ করো",
      "› <code>/get &lt;name&gt;</code> — সেভ করা নোট বের করে দেখাও",
      "› <code>#name</code> — হ্যাশট্যাগ লিখে সরাসরি নোট দেখাও",
      "› <code>/notes</code> — গ্রুপের সব নোটের তালিকা দেখো",
      "› <code>/clear &lt;name&gt;</code> — কোনো সেভ করা নোট ডিলিট করো",
      "› <code>/filter &lt;word&gt; &lt;reply&gt;</code> — নির্দিষ্ট শব্দ লিখলে বট অটো রিপ্লাই দেবে",
      "› <code>/stop &lt;word&gt;</code> — অটো রিপ্লাই ফিল্টার বন্ধ করো",
      "› <code>/filters</code> — সব অটো ফিল্টারের তালিকা দেখো",
      "› <code>/rules</code> — গ্রুপের নিয়মকানুন দেখাও",
      "› <code>/setrules &lt;text&gt;</code> — গ্রুপের নিয়মকানুন সেট করো",
      "› <code>/clearrules</code> — গ্রুপের নিয়মকানুন মুছে ফেলো"
    ].join("\n")
  },
  cleaning: {
    title: "পার্জ, পিন ও ক্লিনিং",
    body: [
      "› <code>/del</code> — রিপ্লাই করা মেসেজটি ডিলিট করো",
      "› <code>/purge</code> — রিপ্লাই করা মেসেজ থেকে একসাথে অনেক মেসেজ ডিলিট করো",
      "› <code>/pin</code> — মেসেজ গ্রুপের ওপরে পিন করো",
      "› <code>/unpin</code> — পিন করা মেসেজটি খুলে ফেলো",
      "› <code>/unpinall</code> — গ্রুপের সব পিন করা মেসেজ একসাথে খোলো",
      "› <code>/cleanservice on|off</code> — জয়েন/লিভ নোটিফিকেশন অটো ডিলিট চালু/বন্ধ করো",
      "› <code>/cleancommand on|off</code> — ইউজারদের কমান্ড মেসেজ অটো ডিলিট চালু/বন্ধ করো"
    ].join("\n")
  },
  logs: {
    title: "লগ, কানেকশন ও রিপোর্ট",
    body: [
      "› <code>/setlog &lt;channel_id&gt;</code> — অ্যাক্টিভিটি লগ চ্যানেল সেট করো",
      "› <code>/unsetlog</code> — লগ চ্যানেল রিমুভ করো",
      "› <code>/logchannel</code> — বর্তমান লগ চ্যানেল কোনটি তা দেখো",
      "› <code>/connect &lt;group_id&gt;</code> — প্রাইভেট চ্যাট থেকে গ্রুপ কন্ট্রোল করো",
      "› <code>/disconnect</code> — কানেক্ট করা গ্রুপ ডিসকানেক্ট করো",
      "› <code>/mygroups</code> — তোমার কানেক্ট করা গ্রুপগুলোর তালিকা দেখো",
      "› <code>/report</code> — কোনো মেসেজ অ্যাডমিনদের কাছে রিপোর্ট করো",
      "› <code>@admin</code> — সব অ্যাডমিনকে জরুরি মেনশন দাও"
    ].join("\n")
  },
  stats: {
    title: "প্রোফাইল, লিডারবোর্ড ও কার্মা",
    body: [
      "› <code>/profile</code> — তোমার ডার্ক-গোল্ড প্রোফাইল কার্ড, র‍্যাংক ও লেভেল দেখো",
      "› <code>/leaderboard</code> — গ্রুপের সেরা অ্যাক্টিভ মেম্বারদের ফটো কার্ড দেখো",
      "› <code>/top</code> — শর্টকাটে লিডারবোর্ড কার্ড দেখো",
      "› <code>+</code> বা <code>thanks</code> — কারও মেসেজে রিপ্লাই দিলে তার Karma +1 বাড়বে",
      "› <code>/panel</code> — ইনলাইন বাটন দিয়ে গ্রুপ সেটিংস বদলাও",
      "› <code>/dashboard</code> — ফুল Mini App ড্যাশবোর্ড ওপেন করো"
    ].join("\n")
  },
  utils: {
    title: "টুলস, AFK, ভাষা ও ব্যাকআপ",
    body: [
      "› <code>/lang</code> — গ্রুপের ভাষা (বাংলা / English) বদলাও",
      "› <code>/setlang bn|en</code> — কমান্ড দিয়ে সরাসরি ভাষা সেট করো",
      "› <code>/afk [কারণ]</code> — আমি এখন ব্যস্ত আছি (AFK) মোড চালু করো",
      "› <code>/id</code> — নিজের বা কারও Telegram ID ও গ্রুপ ID দেখো",
      "› <code>/info</code> — ইউজারের বিস্তারিত তথ্য দেখো",
      "› <code>/chatinfo</code> — গ্রুপের বিস্তারিত তথ্য দেখো",
      "› <code>/ping</code> — বট অনলাইন আছে কি না তা চেক করো",
      "› <code>/export</code> — গ্রুপ সেটিংসের ব্যাকআপ JSON বের করো",
      "› <code>/dice</code> — লুডু ছক্কা (🎲) গেম খেলো",
      "› <code>/dart</code> — ডার্ট (🎯) গেম খেলো",
      "› <code>/basketball</code> — বাস্কেটবল (🏀) গেম খেলো",
      "› <code>/football</code> — ফুটবল (⚽) গেম খেলো",
      "› <code>/slot</code> — স্লট মেশিন (🎰) গেম খেলো"
    ].join("\n")
  },
  fun: {
    title: "ফান, রোস্ট ও গেমস",
    body: [
      "› <code>/roast</code> — বন্ধুকে মজার রোস্ট করো",
      "› <code>/compliment</code> — কাউকে মিষ্টি প্রশংসা করো",
      "› <code>/joke</code> — মজার জোকস পড়ো",
      "› <code>/fact</code> — অজানা মজার তথ্য জানো",
      "› <code>/truth</code> — সত্যি বলার প্রশ্ন পাও",
      "› <code>/dare</code> — মজার চ্যালেঞ্জ (Dare) নাও",
      "› <code>/wyr</code> — দুইটা অপশনের মজার প্রশ্ন (Would You Rather)",
      "› <code>/8ball</code> — ম্যাজিক বলকে ভবিষ্যৎ জিজ্ঞেস করো",
      "› <code>/coin</code> — কয়েন টস (Heads/Tails) করো",
      "› <code>/choose A, B</code> — দুটোর মধ্যে বটকে বেছে নিতে বলো",
      "› <code>/ship</code> — দুজনের ম্যাচিং স্কোর চেক করো",
      "› <code>/iq</code> — মজার IQ টেস্ট করো",
      "› <code>/aura</code> — অরা (Aura) লেভেল চেক করো",
      "› <code>/rate</code> — বটকে দিয়ে রেটিং নাও",
      "› <code>/slap</code> — মজা করে চড় মারো",
      "› <code>/hug</code> — ভালোবাসার হাগ দাও",
      "› <code>/pat</code> — আদর করে মাথায় হাত বুলিয়ে দাও",
      "› <code>/bonk</code> — দুষ্টুমি করলে বনক (Bonk) দাও"
    ].join("\n")
  }
};

function buildModuleKeyboard(activeKey = "") {
  const lbl = (k, text) => (k === activeKey ? "· " + text + " ·" : text);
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
        { text: "Home", callback_data: "mod:home", style: "primary", ekey: "home" },
        { text: "Close", callback_data: "mod:close", style: "danger", ekey: "close" }
      ]
    ]
  };
}

async function getBotCfg(env) {
  let saved = null;
  try {
    saved = await env.BOT_KV.get("sys:botcfg", "json");
  } catch {}
  return Object.assign({
    owners: [],
    joinChannel: "",
    joinLink: "",
    joinEnabled: true
  }, saved || {});
}

async function saveBotCfg(env, bcfg) {
  await env.BOT_KV.put("sys:botcfg", JSON.stringify(bcfg));
}

function isBotOwner(bcfg, userId) {
  if (!bcfg || !Array.isArray(bcfg.owners)) return false;
  return bcfg.owners.includes(Number(userId));
}

async function trackUserAndGroup(env, msg) {
  try {
    if (msg.from && !msg.from.is_bot && msg.chat?.type === "private") {
      const users = (await env.BOT_KV.get("sys:users", "json")) || [];
      if (!users.includes(msg.from.id)) {
        users.push(msg.from.id);
        await env.BOT_KV.put("sys:users", JSON.stringify(users.slice(-2000)));
      }
    }
    if (msg.chat && (msg.chat.type === "group" || msg.chat.type === "supergroup")) {
      const groups = (await env.BOT_KV.get("sys:groups", "json")) || [];
      if (!groups.includes(msg.chat.id)) {
        groups.push(msg.chat.id);
        await env.BOT_KV.put("sys:groups", JSON.stringify(groups.slice(-1000)));
      }
    }
  } catch {}
}

function buildStartJoinPayload(bcfg) {
  const link = bcfg.joinLink || ("https://t.me/" + String(bcfg.joinChannel || "").replace(/^@/, ""));
  const body = [
    "বটের সব ফিচার ব্যবহার করতে হলে প্রথমে আমাদের অফিশিয়াল চ্যানেলে জয়েন করতে হবে।",
    "├ নিচের <b>📢 চ্যানেলে জয়েন করুন</b> বাটনে চাপ দিয়ে জয়েন করো",
    "└ জয়েন করার পর <b>✅ জয়েন করেছি</b> বাটনে চাপ দাও"
  ].join("\n");
  return {
    text: formatQuote("📢 চ্যানেলে জয়েন বাধ্যতামূলক", body, "Join Channel to Unlock Bot"),
    reply_markup: {
      inline_keyboard: [
        [{ text: "📢 চ্যানেলে জয়েন করুন", url: link, style: "primary" }],
        [{ text: "✅ জয়েন করেছি — প্রবেশ করুন", callback_data: "bot:verify_join", style: "success" }]
      ]
    }
  };
}

async function checkStartChannelJoined(env, bcfg, userId) {
  if (!bcfg.joinEnabled || !bcfg.joinChannel) return true;
  if (isBotOwner(bcfg, userId)) return true;
  const res = await tg(env, "getChatMember", { chat_id: bcfg.joinChannel, user_id: userId });
  if (!res.ok) return true;
  const st = res.result?.status;
  return st === "member" || st === "administrator" || st === "creator";
}

async function buildAdminPanelPayload(env, bcfg) {
  const users = (await env.BOT_KV.get("sys:users", "json")) || [];
  const groups = (await env.BOT_KV.get("sys:groups", "json")) || [];
  const ecfg = await getEmojiConfig(env);
  const joinState = (bcfg.joinEnabled && bcfg.joinChannel) ? ("🟢 ON (" + escHtml(bcfg.joinChannel) + ")") : "🔴 OFF";
  const body = [
    "👑 <b>বট ওনার কন্ট্রোল প্যানেল</b>",
    "├ 👥 মোট প্রাইভেট ইউজার: <b>" + users.length + "</b>",
    "├ 🛡️ মোট অ্যাক্টিভ গ্রুপ: <b>" + groups.length + "</b>",
    "├ 📢 স্টার্ট ফোর্স-জয়েন: <b>" + joinState + "</b>",
    "└ ✨ প্রিমিয়াম বাটন ইমোজি: <b>" + (ecfg.enabled ? "ON 🟢" : "OFF 🔴") + "</b>"
  ].join("\n");
  return {
    text: formatQuote(BOT_NAME + " — Admin Panel", body, "Owner Controls · Tap below"),
    reply_markup: {
      inline_keyboard: [
        [
          { text: "📊 বট স্ট্যাটাস", callback_data: "adm:stats", style: "primary" },
          { text: "📣 ব্রডকাস্ট", callback_data: "adm:broadcast", style: "success" }
        ],
        [
          { text: "📢 জয়েন চ্যানেল সেট", callback_data: "adm:join", style: "primary" },
          { text: bcfg.joinEnabled ? "🟢 ফোর্স-জয়েন: ON" : "🔴 ফোর্স-জয়েন: OFF", callback_data: "adm:togglejoin", style: bcfg.joinEnabled ? "success" : "danger" }
        ],
        [
          { text: ecfg.enabled ? "✨ ইমোজি: ON" : "✨ ইমোজি: OFF", callback_data: "adm:toggleemoji", style: ecfg.enabled ? "success" : "danger" },
          { text: "🏠 Home", callback_data: "mod:home", style: "primary", ekey: "home" }
        ],
        [
          { text: "❌ Close", callback_data: "mod:close", style: "danger", ekey: "close" }
        ]
      ]
    }
  };
}

function buildHomePayload(botUsername, origin, isOwner = false) {
  const body = [
    "স্বাগতম <b>" + BOT_NAME + "</b>-এ — দ্রুত, ক্লিন ও ফানি ফুল গ্রুপ ম্যানেজমেন্ট বট!",
    "├ অটো-মডারেশন, ব্যান, মিউট, কিক ও ওয়ার্ন",
    "├ স্মার্ট লক, ব্লকলিস্ট, অ্যান্টি-ফ্লাড ও নাইট মোড",
    "├ ভিজ্যুয়াল প্রোফাইল কার্ড, ফটো লিডারবোর্ড (সবসময়/আজকে/৭ দিন/কার্মা)",
    "└ লাইভ Mini App ড্যাশবোর্ড ও বাংলা/ইংরেজি ভাষা"
  ].join("\n");

  return {
    text: formatQuote(BOT_NAME + " — Smart Group Security", body, "Cloudflare 24/7 · Tap below to start"),
    reply_markup: {
      inline_keyboard: [
        [{ text: "+ Add to Group", url: "https://t.me/" + botUsername + "?startgroup=true", style: "primary", ekey: "add_group" }],
        [
          { text: "Open Dashboard", web_app: { url: origin + "/dashboard" }, style: "success", ekey: "dashboard" },
          { text: "Commands", callback_data: "mod:menu", style: "primary", ekey: "commands" }
        ],
        ...(isOwner ? [[{ text: "👑 Admin Panel", callback_data: "adm:main", style: "danger" }]] : [])
      ]
    }
  };
}

function buildGroupPanelKeyboard(cfg, origin) {
  const onOff = (val) => (val ? "ON ✅" : "OFF ❌");
  const st = (val) => (val ? "success" : "danger");
  const cid = cfg.id;
  const langLabel = getLang(cfg) === "en" ? "🌐 Lang: English" : "🌐 ভাষা: বাংলা";
  return {
    inline_keyboard: [
      [
        { text: "Welcome: " + onOff(cfg.welcome.enabled), callback_data: "cfg:" + cid + ":welcome", style: st(cfg.welcome.enabled) },
        { text: "Goodbye: " + onOff(cfg.goodbye.enabled), callback_data: "cfg:" + cid + ":goodbye", style: st(cfg.goodbye.enabled) }
      ],
      [
        { text: "Captcha: " + onOff(cfg.captcha.enabled), callback_data: "cfg:" + cid + ":captcha", style: st(cfg.captcha.enabled) },
        { text: "Clean Join: " + onOff(cfg.cleanService), callback_data: "cfg:" + cid + ":cleanservice", style: st(cfg.cleanService) }
      ],
      [
        { text: "Link Lock: " + onOff(cfg.locks.links), callback_data: "cfg:" + cid + ":lock_links", style: st(cfg.locks.links) },
        { text: "Fwd Lock: " + onOff(cfg.locks.forward), callback_data: "cfg:" + cid + ":lock_forward", style: st(cfg.locks.forward) }
      ],
      [
        { text: "Anti-Raid: " + onOff(cfg.antiraid), callback_data: "cfg:" + cid + ":antiraid", style: st(cfg.antiraid) },
        { text: "Night Mode: " + onOff(cfg.nightMode.enabled), callback_data: "cfg:" + cid + ":nightmode", style: st(cfg.nightMode.enabled) }
      ],
      [{ text: langLabel, callback_data: "cfg:" + cid + ":lang", style: "primary", ekey: "lang" }],
      [{ text: "🎛️ Open Full Mini App", url: origin + "/dashboard", style: "success", ekey: "dashboard" }],
      [{ text: "Close", callback_data: "mod:close", style: "danger", ekey: "close" }]
    ]
  };
}

async function handleUpdate(update, env, ctx, origin) {
  if (update.callback_query) return handleCallback(update.callback_query, env, ctx, origin);
  const msg = update.message;
  if (!msg) return;
  if (msg.from) await cacheUser(env, msg.from);
  if (msg.new_chat_members || msg.left_chat_member) return handleServiceMessage(msg, env, ctx);

  await trackUserAndGroup(env, msg);
  const isGroup = msg.chat.type === "group" || msg.chat.type === "supergroup";
  const text = (msg.text || msg.caption || "").trim();

  if (!isGroup && msg.from && !msg.from.is_bot && text && !text.startsWith("/")) {
    const waitMode = await env.BOT_KV.get("adm:wait:" + msg.from.id);
    if (waitMode === "broadcast") {
      await env.BOT_KV.delete("adm:wait:" + msg.from.id);
      const users = (await env.BOT_KV.get("sys:users", "json")) || [];
      const groups = (await env.BOT_KV.get("sys:groups", "json")) || [];
      const targets = [...new Set([...users, ...groups])];
      let sentOk = 0, sentFail = 0;
      const notice = formatQuote("📢 অ্যাডমিন নোটিশ", escHtml(text), BOT_NAME);
      for (const tid of targets) {
        const r = await tg(env, "sendMessage", { chat_id: tid, text: notice, parse_mode: "HTML" });
        if (r.ok) sentOk++; else sentFail++;
      }
      return sendQuotedReply(env, msg.chat.id, msg.message_id, "📣 ব্রডকাস্ট সম্পন্ন!",
        "✅ সফলভাবে পাঠানো হয়েছে: <b>" + sentOk + "</b>\n❌ ব্যর্থ হয়েছে: <b>" + sentFail + "</b>");
    }
    if (waitMode === "setjoin") {
      await env.BOT_KV.delete("adm:wait:" + msg.from.id);
      const bcfg = await getBotCfg(env);
      const raw = text.trim();
      if (raw.toLowerCase() === "off" || raw.toLowerCase() === "clear") {
        bcfg.joinEnabled = false;
        bcfg.joinChannel = "";
        bcfg.joinLink = "";
      } else if (raw.includes("|")) {
        const parts = raw.split("|");
        bcfg.joinChannel = parts[0].trim();
        bcfg.joinLink = parts[1].trim();
        bcfg.joinEnabled = true;
      } else {
        const ch = raw.startsWith("@") ? raw : ("@" + raw.replace(/^https?:\/\/t\.me\//i, "").replace(/\//g, ""));
        bcfg.joinChannel = ch;
        bcfg.joinLink = "https://t.me/" + ch.replace(/^@/, "");
        bcfg.joinEnabled = true;
      }
      await saveBotCfg(env, bcfg);
      const panel = await buildAdminPanelPayload(env, bcfg);
      return tg(env, "sendMessage", { chat_id: msg.chat.id, text: panel.text, parse_mode: "HTML", reply_markup: panel.reply_markup });
    }
  }

  if (isGroup && msg.from && !msg.from.is_bot) {
    const cfgStat = await getGroup(env, msg.chat.id, msg.chat.title);
    await recordMessageStat(env, cfgStat, msg.chat.id, msg.from);
    await handleGroupPassiveChecks(msg, env, ctx, cfgStat);
  }

  if (text.startsWith("/") || text.startsWith("#") || text.toLowerCase().includes("@admin")) {
    return handleCommandOrTrigger(msg, env, ctx, origin);
  }
  if (isGroup && msg.from && !msg.from.is_bot) {
    return handleGroupMessageGuards(msg, env, ctx);
  }
}

async function handleServiceMessage(msg, env, ctx) {
  const chatId = msg.chat.id;
  const cfg = await getGroup(env, chatId, msg.chat.title);
  if (cfg.cleanService) await tg(env, "deleteMessage", { chat_id: chatId, message_id: msg.message_id });

  if (msg.new_chat_members) {
    for (const member of msg.new_chat_members) {
      if (member.is_bot) {
        if (cfg.locks.bots) {
          const adderStatus = await getMemberStatus(env, chatId, msg.from.id);
          if (!isAdminStatus(adderStatus)) await tg(env, "banChatMember", { chat_id: chatId, user_id: member.id });
        }
        continue;
      }
      if (cfg.fedId) {
        const fed = await env.BOT_KV.get("fed:" + cfg.fedId, "json");
        if (fed && fed.banned && fed.banned[member.id]) {
          await tg(env, "banChatMember", { chat_id: chatId, user_id: member.id });
          await sendQuotedReply(env, chatId, null, "🌐 Federation Ban", userMention(member) + " — গ্লোবালি ব্যানড (<b>" + escHtml(fed.name) + "</b>)!");
          continue;
        }
      }
      if (cfg.antiraid) {
        await tg(env, "banChatMember", { chat_id: chatId, user_id: member.id, until_date: Math.floor(Date.now() / 1000) + 3600 });
        continue;
      }
      if (cfg.captcha.enabled) {
        await tg(env, "restrictChatMember", { chat_id: chatId, user_id: member.id, permissions: { can_send_messages: false } });
        let promptText = getFunny(cfg, "captcha_ask");
        let buttons = [];
        if (cfg.captcha.mode === "math") {
          const a = Math.floor(Math.random() * 9) + 1;
          const b = Math.floor(Math.random() * 9) + 1;
          const ans = a + b;
          const opts = [ans, ans + 1, Math.max(1, ans - 2)].sort(() => Math.random() - 0.5);
          promptText += "\n\n🧮 <b>" + a + " + " + b + " = ?</b>";
          buttons = [opts.map((v) => ({ text: String(v), callback_data: "cap:" + member.id + ":" + (v === ans ? "ok" : "no"), style: "primary" }))];
        } else if (cfg.captcha.mode === "emoji") {
          const emojis = ["🍎", "🚗", "🐶", "⚽"];
          const target = pickRandom(emojis);
          promptText += "\n\n🎯 Tap " + target + ":";
          buttons = [emojis.map((e) => ({ text: e, callback_data: "cap:" + member.id + ":" + (e === target ? "ok" : "no"), style: "primary" }))];
        } else {
          buttons = [[{ text: "✅ Verify Human", callback_data: "cap:" + member.id + ":ok", style: "success" }]];
        }
        const sent = await sendQuotedReply(env, chatId, null, "🛡️ Captcha Verification",
          userMention(member) + " — " + promptText, { reply_markup: { inline_keyboard: buttons } });
        if (sent.ok && sent.result?.message_id) deleteLater(env, ctx, chatId, sent.result.message_id, 25);
        continue;
      }
      if (cfg.welcome.enabled) {
        if (cfg.welcome.cleanLast && cfg.welcome.lastMsgId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: cfg.welcome.lastMsgId });
        const welcomeBody = fillVars(cfg.welcome.text || getFunny(cfg, "welcome"), {
          mention: userMention(member),
          name: escHtml(member.first_name || "Friend"),
          group: escHtml(msg.chat.title || "Group")
        });
        const formatted = formatQuote("🎉 Welcome — " + escHtml(msg.chat.title || "Group"), welcomeBody);
        const reply_markup = cfg.welcome.buttons?.length ? { inline_keyboard: cfg.welcome.buttons } : undefined;
        let sent;
        if (cfg.welcome.media && cfg.welcome.mediaType === "photo") sent = await tg(env, "sendPhoto", { chat_id: chatId, photo: cfg.welcome.media, caption: formatted, parse_mode: "HTML", reply_markup });
        else if (cfg.welcome.media && cfg.welcome.mediaType === "video") sent = await tg(env, "sendVideo", { chat_id: chatId, video: cfg.welcome.media, caption: formatted, parse_mode: "HTML", reply_markup });
        else sent = await tg(env, "sendMessage", { chat_id: chatId, text: formatted, parse_mode: "HTML", reply_markup });
        if (sent?.ok && sent.result?.message_id) {
          cfg.welcome.lastMsgId = sent.result.message_id;
          await saveGroup(env, chatId, cfg);
          if (cfg.welcome.autoDelete > 0) deleteLater(env, ctx, chatId, sent.result.message_id, cfg.welcome.autoDelete);
        }
      }
    }
  }

  if (msg.left_chat_member && !msg.left_chat_member.is_bot && cfg.goodbye.enabled) {
    const byeBody = fillVars(cfg.goodbye.text || getFunny(cfg, "goodbye"), {
      mention: userMention(msg.left_chat_member),
      name: escHtml(msg.left_chat_member.first_name || "Friend"),
      group: escHtml(msg.chat.title || "Group")
    });
    const sent = await sendQuotedReply(env, chatId, null, "👋 Goodbye!", byeBody);
    if (sent.ok && cfg.goodbye.autoDelete > 0) deleteLater(env, ctx, chatId, sent.result.message_id, cfg.goodbye.autoDelete);
  }
}

async function handleGroupPassiveChecks(msg, env, ctx, cfg) {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const text = (msg.text || "").trim();

  const afkKey = "afk:" + userId;
  const senderAfk = await env.BOT_KV.get(afkKey, "json");
  if (senderAfk && !text.startsWith("/afk")) {
    await env.BOT_KV.delete(afkKey);
    await sendQuotedReply(env, chatId, msg.message_id, "☀️ AFK Off!", getFunny(cfg, "afk_back", { mention: userMention(msg.from) }));
  }

  if (msg.reply_to_message?.from && msg.reply_to_message.from.id !== userId) {
    const targetAfk = await env.BOT_KV.get("afk:" + msg.reply_to_message.from.id, "json");
    if (targetAfk) {
      await sendQuotedReply(env, chatId, msg.message_id, "💤 AFK",
        getFunny(cfg, "afk_mention", { target: userMention(msg.reply_to_message.from), reason: escHtml(targetAfk.reason || "-") }));
    }
    if (/^(\+|thanks|thank you|thx|ধন্যবাদ|ধন্যবাদ ভাই|❤️|🔥)$/i.test(text) && !msg.reply_to_message.from.is_bot) {
      const tid = String(msg.reply_to_message.from.id);
      cfg.karma[tid] = (cfg.karma[tid] || 0) + 1;
      await saveGroup(env, chatId, cfg);
      await sendQuotedReply(env, chatId, msg.message_id, "⭐ Karma +1",
        userMention(msg.reply_to_message.from) + " — Karma: <b>" + cfg.karma[tid] + "</b> (+1 by " + userMention(msg.from) + ")");
    }
  }
}

async function handleGroupMessageGuards(msg, env, ctx) {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const cfg = await getGroup(env, chatId, msg.chat.title);

  const status = await getMemberStatus(env, chatId, userId);
  const isExempt = isAdminStatus(status) || cfg.approved.includes(userId);

  if (!isExempt) {
    if (cfg.nightMode.enabled) {
      const bdHour = (new Date().getUTCHours() + 6) % 24;
      const { start, end } = cfg.nightMode;
      const inNight = start < end ? (bdHour >= start && bdHour < end) : (bdHour >= start || bdHour < end);
      if (inNight) {
        await tg(env, "deleteMessage", { chat_id: chatId, message_id: msg.message_id });
        const sent = await sendQuotedReply(env, chatId, null, "🌙 Night Mode", userMention(msg.from) + " — " + getFunny(cfg, "nightmode"));
        if (sent.ok) deleteLater(env, ctx, chatId, sent.result.message_id, 10);
        return;
      }
    }

    if (cfg.fsub) {
      const subRes = await tg(env, "getChatMember", { chat_id: cfg.fsub, user_id: userId });
      const subStatus = subRes.ok ? subRes.result?.status : null;
      if (!subStatus || subStatus === "left" || subStatus === "kicked") {
        await tg(env, "deleteMessage", { chat_id: chatId, message_id: msg.message_id });
        const chName = cfg.fsub.replace(/^@/, "");
        const sent = await sendQuotedReply(env, chatId, null, "📢 Force Subscribe",
          userMention(msg.from) + " — " + getFunny(cfg, "fsub"), {
            reply_markup: { inline_keyboard: [[{ text: "📢 Join Channel", url: "https://t.me/" + chName, style: "primary" }]] }
          });
        if (sent.ok) deleteLater(env, ctx, chatId, sent.result.message_id, 15);
        return;
      }
    }

    const text = msg.text || msg.caption || "";
    const hasLink = /(https?:\/\/|t\.me\/|www\.)/i.test(text) ||
      (msg.entities || []).some((e) => e.type === "url" || e.type === "text_link");

    let violatedLock = null;
    if (cfg.locks.all) violatedLock = "all messages";
    else if (cfg.locks.links && hasLink) violatedLock = "links";
    else if (cfg.locks.forward && (msg.forward_origin || msg.forward_from || msg.forward_from_chat)) violatedLock = "forwards";
    else if (cfg.locks.photo && msg.photo) violatedLock = "photos";
    else if (cfg.locks.video && msg.video) violatedLock = "videos";
    else if (cfg.locks.sticker && msg.sticker) violatedLock = "stickers";
    else if (cfg.locks.gif && msg.animation) violatedLock = "GIFs";
    else if (cfg.locks.voice && msg.voice) violatedLock = "voice notes";
    else if (cfg.locks.audio && msg.audio) violatedLock = "audio";
    else if (cfg.locks.document && msg.document) violatedLock = "documents";
    else if (cfg.locks.poll && msg.poll) violatedLock = "polls";

    if (violatedLock) {
      await tg(env, "deleteMessage", { chat_id: chatId, message_id: msg.message_id });
      const body = violatedLock === "links" ? getFunny(cfg, "lock_links") : getFunny(cfg, "lock_generic", { type: violatedLock });
      const sent = await sendQuotedReply(env, chatId, null, "🔒 Lock Active!", userMention(msg.from) + " — " + body);
      if (sent.ok) deleteLater(env, ctx, chatId, sent.result.message_id, 10);
      return;
    }

    if (cfg.blacklist.length && text) {
      const lower = text.toLowerCase();
      if (cfg.blacklist.some((w) => lower.includes(w.toLowerCase()))) {
        await tg(env, "deleteMessage", { chat_id: chatId, message_id: msg.message_id });
        const sent = await sendQuotedReply(env, chatId, null, "🧼 Blocked Word!", userMention(msg.from) + " — " + getFunny(cfg, "blacklist"));
        if (sent.ok) deleteLater(env, ctx, chatId, sent.result.message_id, 10);
        return;
      }
    }

    if (cfg.flood.limit > 0) {
      const fk = "fl:" + chatId + ":" + userId;
      const count = Number((await env.BOT_KV.get(fk)) || "0") + 1;
      await env.BOT_KV.put(fk, String(count), { expirationTtl: 60 });
      if (count >= cfg.flood.limit) {
        await env.BOT_KV.delete(fk);
        const mode = cfg.flood.mode || "mute";
        if (mode === "ban") await tg(env, "banChatMember", { chat_id: chatId, user_id: userId });
        else if (mode === "kick") {
          await tg(env, "banChatMember", { chat_id: chatId, user_id: userId });
          await tg(env, "unbanChatMember", { chat_id: chatId, user_id: userId });
        } else {
          await tg(env, "restrictChatMember", {
            chat_id: chatId, user_id: userId, permissions: { can_send_messages: false },
            until_date: Math.floor(Date.now() / 1000) + 300
          });
        }
        await sendQuotedReply(env, chatId, msg.message_id, "🌊 Anti-Flood!", userMention(msg.from) + " — " + getFunny(cfg, "flood", { action: mode.toUpperCase() }));
        return;
      }
    }
  }

  const textLower = (msg.text || "").toLowerCase();
  if (textLower && Object.keys(cfg.filters).length > 0) {
    for (const [trigger, replyRaw] of Object.entries(cfg.filters)) {
      if (textLower.includes(trigger.toLowerCase())) {
        const { text: clean, rows } = parseButtons(replyRaw);
        await sendQuotedReply(env, chatId, msg.message_id, "💬 " + escHtml(trigger),
          userMention(msg.from) + " — " + escHtml(clean),
          rows.length ? { reply_markup: { inline_keyboard: rows } } : {});
        break;
      }
    }
  }
}

async function handleCommandOrTrigger(msg, env, ctx, origin) {
  const chatId = msg.chat.id;
  const isGroup = msg.chat.type === "group" || msg.chat.type === "supergroup";
  const raw = (msg.text || msg.caption || "").trim();

  if (raw.startsWith("#") && isGroup) {
    const noteName = raw.slice(1).split(/\s+/)[0].toLowerCase();
    const cfg = await getGroup(env, chatId, msg.chat.title);
    if (cfg.notes[noteName]) {
      const { text: clean, rows } = parseButtons(cfg.notes[noteName]);
      return sendQuotedReply(env, chatId, msg.message_id, "📝 Note: #" + escHtml(noteName),
        userMention(msg.from) + " — " + escHtml(clean),
        rows.length ? { reply_markup: { inline_keyboard: rows } } : {});
    }
    return;
  }

  if (raw.toLowerCase().includes("@admin") && isGroup) {
    const cfg = await getGroup(env, chatId, msg.chat.title);
    await logAction(env, cfg, "🚨 Report by: " + userMention(msg.from));
    return sendQuotedReply(env, chatId, msg.message_id, "🚨 Admin Alert!", userMention(msg.from) + " — " + getFunny(cfg, "report"));
  }

  const parts = raw.split(/\s+/);
  const cmd = parts[0].split("@")[0].toLowerCase().slice(1);
  const args = parts.slice(1);
  const argText = raw.slice(parts[0].length).trim();

  const meRes = await tg(env, "getMe");
  const botId = meRes.result?.id;
  const botUsername = meRes.result?.username || "GroupGuardBot";

  if (cmd === "start") {
    const bcfg = await getBotCfg(env);
    if (!bcfg.owners.length && msg.from) {
      bcfg.owners.push(msg.from.id);
      await saveBotCfg(env, bcfg);
    }
    if (!isGroup && msg.from) {
      const joined = await checkStartChannelJoined(env, bcfg, msg.from.id);
      if (!joined) {
        const jp = buildStartJoinPayload(bcfg);
        return tg(env, "sendMessage", { chat_id: chatId, text: jp.text, parse_mode: "HTML", reply_markup: jp.reply_markup });
      }
    }
    const isOwner = isBotOwner(bcfg, msg.from?.id);
    const home = buildHomePayload(botUsername, origin, isOwner);
    return tg(env, "sendMessage", { chat_id: chatId, text: home.text, parse_mode: "HTML", reply_markup: home.reply_markup });
  }
  if (cmd === "admin" || cmd === "ownerpanel") {
    const bcfg = await getBotCfg(env);
    if (!bcfg.owners.length && msg.from) {
      bcfg.owners.push(msg.from.id);
      await saveBotCfg(env, bcfg);
    }
    if (!isBotOwner(bcfg, msg.from?.id)) {
      return sendQuotedReply(env, chatId, msg.message_id, "🚫 অ্যাক্সেস নেই", "এই অ্যাডমিন প্যানেল শুধুমাত্র বট ওনারের জন্য!");
    }
    const panel = await buildAdminPanelPayload(env, bcfg);
    return tg(env, "sendMessage", { chat_id: chatId, text: panel.text, parse_mode: "HTML", reply_markup: panel.reply_markup });
  }
  if (cmd === "setjoin") {
    const bcfg = await getBotCfg(env);
    if (!isBotOwner(bcfg, msg.from?.id)) return sendQuotedReply(env, chatId, msg.message_id, "🚫 অ্যাক্সেস নেই", "শুধুমাত্র বট ওনার এটি সেট করতে পারবেন।");
    if (!argText) return sendQuotedReply(env, chatId, msg.message_id, "📢 স্টার্ট জয়েন চ্যানেল", "ব্যবহার: <code>/setjoin @channel</code> অথবা <code>/setjoin off</code>");
    if (argText.toLowerCase() === "off") {
      bcfg.joinEnabled = false;
      bcfg.joinChannel = "";
      bcfg.joinLink = "";
    } else if (argText.includes("|")) {
      const parts = argText.split("|");
      bcfg.joinChannel = parts[0].trim();
      bcfg.joinLink = parts[1].trim();
      bcfg.joinEnabled = true;
    } else {
      const ch = argText.startsWith("@") ? argText : ("@" + argText.replace(/^https?:\/\/t\.me\//i, "").replace(/\//g, ""));
      bcfg.joinChannel = ch;
      bcfg.joinLink = "https://t.me/" + ch.replace(/^@/, "");
      bcfg.joinEnabled = true;
    }
    await saveBotCfg(env, bcfg);
    return sendQuotedReply(env, chatId, msg.message_id, "✅ আপডেট হয়েছে!",
      bcfg.joinEnabled ? ("এখন বটে <code>/start</code> দিলে <b>" + escHtml(bcfg.joinChannel) + "</b> চ্যানেলে জয়েন করতে বলবে!") : "স্টার্ট ফোর্স-জয়েন বন্ধ করা হয়েছে।");
  }
  if (cmd === "addowner" && args[0]) {
    const bcfg = await getBotCfg(env);
    if (!isBotOwner(bcfg, msg.from?.id)) return;
    const newId = Number(args[0]);
    if (newId && !bcfg.owners.includes(newId)) {
      bcfg.owners.push(newId);
      await saveBotCfg(env, bcfg);
    }
    return sendQuotedReply(env, chatId, msg.message_id, "👑 ওনার যুক্ত হয়েছে", "User ID: <code>" + newId + "</code>");
  }
  if (cmd === "help" || cmd === "guide") {
    return tg(env, "sendMessage", {
      chat_id: chatId,
      text: formatQuote(BOT_NAME + " — Command Center",
        "নিচের যেকোনো মডিউলে ট্যাপ করে কমান্ড লিস্ট দেখো।\nইন্টারঅ্যাক্টিভ সেটিংসের জন্য <code>/panel</code> অথবা Mini App-এর জন্য <code>/dashboard</code> ব্যবহার করো।",
        "13 Modules · Tap any category"),
      parse_mode: "HTML", reply_markup: buildModuleKeyboard("")
    });
  }
  if (cmd === "dashboard") {
    return sendQuotedReply(env, chatId, msg.message_id, "🎛️ " + BOT_NAME + " Dashboard",
      userMention(msg.from) + " — নিচের বাটনে চাপ দিয়ে Mini App ওপেন করো!", {
        reply_markup: { inline_keyboard: [[{ text: "🎛️ Open Dashboard", web_app: { url: origin + "/dashboard" }, style: "success", ekey: "dashboard" }]] }
      });
  }
  if (cmd === "ping") return sendQuotedReply(env, chatId, msg.message_id, "⚡ Pong!", userMention(msg.from) + " — <b>" + BOT_NAME + " v5</b> 24/7 Live! ✨ Premium Emoji Ready");
  if (cmd === "emojiid" || cmd === "getemoji") {
    const found = extractCustomEmojiIds(msg);
    if (!found.length) {
      return sendQuotedReply(env, chatId, msg.message_id, "✨ Premium Emoji ID Finder",
        "যেকোনো টেলিগ্রাম <b>Premium Emoji</b> এই কমান্ডের পাশে পেস্ট করে পাঠাও (যেমন: <code>/emojiid 🌟</code>) অথবা প্রিমিয়াম ইমোজি আছে এমন মেসেজে রিপ্লাই করে <code>/emojiid</code> লেখো!");
    }
    const lines = found.map((e, i) => (i + 1) + ". " + escHtml(e.fallback) + " → <code>" + e.id + "</code>").join("\n");
    const sample = found[0];
    const hint = "\n\nবাটনে বসাতে: <code>/setemoji profile " + sample.id + "</code>\nটেক্সটে বসাতে: <code>&lt;tg-emoji emoji-id=\"" + sample.id + "\"&gt;" + escHtml(sample.fallback) + "&lt;/tg-emoji&gt;</code>";
    return sendQuotedReply(env, chatId, msg.message_id, "✨ Premium Emoji ID পাওয়া গেছে!", lines + hint);
  }
  if (cmd === "id") {
    const target = msg.reply_to_message?.from || msg.from;
    return sendQuotedReply(env, chatId, msg.message_id, "🆔 ID Info", "👤 User: " + userMention(target) + " (<code>" + target.id + "</code>)\n💬 Chat ID: <code>" + chatId + "</code>");
  }
  if (cmd === "info") {
    const target = (await resolveTarget(env, msg, args[0])) || msg.from;
    return sendQuotedReply(env, chatId, msg.message_id, "👤 User Info", "Name: " + userMention(target) + "\nID: <code>" + target.id + "</code>\nUsername: " + (target.username ? "@" + target.username : "None"));
  }
  if (cmd === "afk") {
    const reason = argText || "Busy";
    await env.BOT_KV.put("afk:" + msg.from.id, JSON.stringify({ reason, at: Date.now() }), { expirationTtl: 86400 * 7 });
    const cfg = isGroup ? await getGroup(env, chatId, msg.chat.title) : defaultGroupConfig(chatId);
    return sendQuotedReply(env, chatId, msg.message_id, "😴 AFK On", getFunny(cfg, "afk_set", { mention: userMention(msg.from), reason: escHtml(reason) }));
  }

  const diceMap = { dice: "🎲", dart: "🎯", basketball: "🏀", football: "⚽", slot: "🎰" };
  if (diceMap[cmd]) return tg(env, "sendDice", { chat_id: chatId, emoji: diceMap[cmd], reply_parameters: { message_id: msg.message_id, allow_sending_without_reply: true } });

  if (["roast", "compliment", "slap", "hug", "pat", "bonk"].includes(cmd)) {
    const target = msg.reply_to_message?.from || msg.from;
    const mT = userMention(target), mS = userMention(msg.from);
    let body = "";
    if (cmd === "roast") body = mT + " — " + pickRandom(FUN_DATA.roasts);
    else if (cmd === "compliment") body = mT + " — " + pickRandom(FUN_DATA.compliments);
    else if (cmd === "slap") body = "👋 " + mS + " slapped " + mT + "!";
    else if (cmd === "hug") body = "🤗 " + mS + " hugged " + mT + "!";
    else if (cmd === "pat") body = "🫳 " + mS + " patted " + mT + "!";
    else if (cmd === "bonk") body = "🏏 BONK! " + mS + " bonked " + mT + "!";
    return sendQuotedReply(env, chatId, msg.message_id, "🎭 " + cmd.toUpperCase(), body);
  }
  if (cmd === "truth") return sendQuotedReply(env, chatId, msg.message_id, "🎯 Truth", userMention(msg.from) + " — " + pickRandom(FUN_DATA.truths));
  if (cmd === "dare") return sendQuotedReply(env, chatId, msg.message_id, "🔥 Dare", userMention(msg.from) + " — " + pickRandom(FUN_DATA.dares));
  if (cmd === "wyr") return sendQuotedReply(env, chatId, msg.message_id, "🤔 Would You Rather", userMention(msg.from) + " — " + pickRandom(FUN_DATA.wyr));
  if (cmd === "joke") return sendQuotedReply(env, chatId, msg.message_id, "😂 Joke", userMention(msg.from) + " — " + pickRandom(FUN_DATA.jokes));
  if (cmd === "fact") return sendQuotedReply(env, chatId, msg.message_id, "💡 Fact", userMention(msg.from) + " — " + pickRandom(FUN_DATA.facts));
  if (cmd === "8ball") return sendQuotedReply(env, chatId, msg.message_id, "🔮 Magic 8-Ball", userMention(msg.from) + " — " + pickRandom(FUN_DATA.eightball));
  if (cmd === "coin") return sendQuotedReply(env, chatId, msg.message_id, "🪙 Coin Flip", userMention(msg.from) + " — Result: <b>" + (Math.random() < 0.5 ? "Heads" : "Tails") + "</b>!");
  if (cmd === "choose") {
    const opts = argText.split(/[,|]/).map((s) => s.trim()).filter(Boolean);
    if (opts.length < 2) return sendQuotedReply(env, chatId, msg.message_id, "🎲 Choose", "Usage: <code>/choose Biryani, Pizza</code>");
    return sendQuotedReply(env, chatId, msg.message_id, "🎲 I Choose", userMention(msg.from) + " — <b>" + escHtml(pickRandom(opts)) + "</b>!");
  }
  if (["iq", "aura", "rate"].includes(cmd)) {
    const target = msg.reply_to_message?.from || msg.from;
    const score = cmd === "iq" ? Math.floor(Math.random() * 140) + 40 : Math.floor(Math.random() * 101);
    const label = cmd === "iq" ? "🧠 IQ: <b>" + score + "</b>" : cmd === "aura" ? "✨ Aura: <b>+" + (score * 100) + "</b>" : "⭐ Rating: <b>" + score + "/100</b>";
    return sendQuotedReply(env, chatId, msg.message_id, "📊 " + cmd.toUpperCase(), userMention(target) + " — " + label);
  }
  if (cmd === "ship") {
    const target = msg.reply_to_message?.from;
    const pct = Math.floor(Math.random() * 101);
    return sendQuotedReply(env, chatId, msg.message_id, "💘 Love Meter", (target ? userMention(msg.from) + " ❤️ " + userMention(target) : userMention(msg.from)) + "\nMatch: <b>" + pct + "%</b>!");
  }

  if (cmd === "botstats" && env.OWNER_ID && String(msg.from.id) === String(env.OWNER_ID)) {
    const groups = (await env.BOT_KV.get("meta:groups", "json")) || {};
    return sendQuotedReply(env, chatId, msg.message_id, "📊 Bot Stats", "Active Groups: <b>" + Object.keys(groups).length + "</b>");
  }
  if (cmd === "broadcast" && env.OWNER_ID && String(msg.from.id) === String(env.OWNER_ID)) {
    if (!argText) return sendQuotedReply(env, chatId, msg.message_id, "📢 Broadcast", "Usage: <code>/broadcast message</code>");
    const groups = (await env.BOT_KV.get("meta:groups", "json")) || {};
    let ok = 0;
    for (const gid of Object.keys(groups)) {
      const r = await tg(env, "sendMessage", { chat_id: Number(gid), text: formatQuote("📢 " + BOT_NAME + " Notice", escHtml(argText)), parse_mode: "HTML" });
      if (r.ok) ok++;
    }
    return sendQuotedReply(env, chatId, msg.message_id, "✅ Broadcast Done", "Sent to <b>" + ok + "</b> groups!");
  }

  if (cmd === "connect" && !isGroup) {
    if (!args[0]) return sendQuotedReply(env, chatId, msg.message_id, "🔗 Connect", "Usage: <code>/connect -100xxxxxxxxxx</code>");
    const gid = Number(args[0]);
    const st = await getMemberStatus(env, gid, msg.from.id);
    if (!isAdminStatus(st)) return sendQuotedReply(env, chatId, msg.message_id, "❌ Denied", "You are not an admin of that group!");
    await env.BOT_KV.put("conn:" + msg.from.id, String(gid));
    const gcfg = await getGroup(env, gid);
    return sendQuotedReply(env, chatId, msg.message_id, "🔗 Connected!", "Connected to <b>" + escHtml(gcfg.title) + "</b>! Now use <code>/panel</code>.");
  }
  if (cmd === "disconnect" && !isGroup) { await env.BOT_KV.delete("conn:" + msg.from.id); return sendQuotedReply(env, chatId, msg.message_id, "🔌 Disconnected", "Group connection cleared."); }
  if (cmd === "mygroups") {
    const groups = (await env.BOT_KV.get("meta:groups", "json")) || {};
    const list = Object.entries(groups).slice(0, 15).map(([id, name]) => "• <b>" + escHtml(name) + "</b> (<code>" + id + "</code>)").join("\n") || "No groups yet.";
    return sendQuotedReply(env, chatId, msg.message_id, "📋 Registered Groups", list);
  }

  let targetChatId = isGroup ? chatId : Number(await env.BOT_KV.get("conn:" + msg.from.id));
  if (!targetChatId) return sendQuotedReply(env, chatId, msg.message_id, "ℹ️ Group Required", "Use this inside a group or <code>/connect &lt;group_id&gt;</code> in DM.");

  const cfg = await getGroup(env, targetChatId, isGroup ? msg.chat.title : undefined);
  const senderStatus = await getMemberStatus(env, targetChatId, msg.from.id);
  const senderIsAdmin = isAdminStatus(senderStatus);
  if (isGroup && cfg.cleanCommand) ctx.waitUntil(tg(env, "deleteMessage", { chat_id: chatId, message_id: msg.message_id }));

  // ── Profile Card & Visual Leaderboard Photo Card (v3!) ──
  if (cmd === "profile" || cmd === "karma") {
    const target = msg.reply_to_message?.from || msg.from;
    return sendProfileCard(env, origin, chatId, msg.message_id, cfg, target);
  }
  if (["top", "leaderboard", "stats"].includes(cmd)) {
    return sendLeaderboardCard(env, origin, chatId, msg.message_id, cfg, "all", msg.from.id);
  }

  if (cmd === "rules") {
    const body = cfg.rules ? getFunny(cfg, "rules_head") + "\n\n" + escHtml(cfg.rules) : "No rules set yet.";
    return sendQuotedReply(env, chatId, msg.message_id, "📜 " + escHtml(cfg.title) + " — Rules", body);
  }
  if (cmd === "adminlist" || cmd === "staff") {
    const res = await tg(env, "getChatAdministrators", { chat_id: targetChatId });
    if (!res.ok) return;
    const lines = res.result.map((a) => (a.status === "creator" ? "👑 " : "🛡️ ") + userMention(a.user) + (a.custom_title ? " (" + escHtml(a.custom_title) + ")" : ""));
    return sendQuotedReply(env, chatId, msg.message_id, "👮 Admins (" + lines.length + ")", lines.join("\n"));
  }
  if (cmd === "notes") {
    const keys = Object.keys(cfg.notes);
    return sendQuotedReply(env, chatId, msg.message_id, "📝 Notes", keys.length ? keys.map((k) => "• <code>#" + escHtml(k) + "</code>").join("\n") : "No notes saved.");
  }
  if (cmd === "get" && args[0]) {
    const k = args[0].toLowerCase();
    if (!cfg.notes[k]) return sendQuotedReply(env, chatId, msg.message_id, "❌ Not Found", "No note named <code>#" + escHtml(k) + "</code>.");
    const { text: clean, rows } = parseButtons(cfg.notes[k]);
    return sendQuotedReply(env, chatId, msg.message_id, "📝 Note: #" + escHtml(k), escHtml(clean), rows.length ? { reply_markup: { inline_keyboard: rows } } : {});
  }
  if (cmd === "filters") {
    const keys = Object.keys(cfg.filters);
    return sendQuotedReply(env, chatId, msg.message_id, "💬 Filters", keys.length ? keys.map((k) => "• <code>" + escHtml(k) + "</code>").join("\n") : "No filters set.");
  }
  if (cmd === "report") {
    await logAction(env, cfg, "🚨 Report by: " + userMention(msg.from));
    return sendQuotedReply(env, chatId, msg.message_id, "🚨 Reported", userMention(msg.from) + " — " + getFunny(cfg, "report"));
  }
  if (cmd === "warns") {
    const target = (await resolveTarget(env, msg, args[0])) || msg.from;
    return sendQuotedReply(env, chatId, msg.message_id, "⚠️ Warns", userMention(target) + " — <b>" + (cfg.warns[String(target.id)] || 0) + "/" + cfg.warnLimit + "</b>");
  }
  if (cmd === "kickme" && isGroup) {
    if (senderIsAdmin) return sendQuotedReply(env, chatId, msg.message_id, "😂 Boss!", userMention(msg.from) + " — Admins can't be kicked!");
    await tg(env, "banChatMember", { chat_id: chatId, user_id: msg.from.id });
    await tg(env, "unbanChatMember", { chat_id: chatId, user_id: msg.from.id });
    return sendQuotedReply(env, chatId, msg.message_id, "🥾 Bye!", userMention(msg.from) + " — Kicked on request!");
  }
  if (cmd === "chatinfo") return sendQuotedReply(env, chatId, msg.message_id, "ℹ️ Group Info", "Name: <b>" + escHtml(cfg.title) + "</b>\nID: <code>" + targetChatId + "</code>\nLang: <b>" + getLang(cfg).toUpperCase() + "</b>\nWarn Limit: <b>" + cfg.warnLimit + "</b> (" + cfg.warnMode + ")");
  if (cmd === "locks") { const on = Object.entries(cfg.locks).filter(([, v]) => v).map(([k]) => "🔒 " + k); return sendQuotedReply(env, chatId, msg.message_id, "🔐 Active Locks", on.join("\n") || "All unlocked."); }
  if (cmd === "locktypes") return sendQuotedReply(env, chatId, msg.message_id, "🔑 Lock Types", LOCK_TYPES.map((t) => "<code>" + t + "</code>").join(" · "));
  if (cmd === "flood") return sendQuotedReply(env, chatId, msg.message_id, "🌊 Anti-Flood", "Limit: <b>" + (cfg.flood.limit || "OFF") + "</b> | Mode: <b>" + cfg.flood.mode + "</b>");
  if (cmd === "approved") return sendQuotedReply(env, chatId, msg.message_id, "✅ Approved", cfg.approved.length ? cfg.approved.map((id) => "• <code>" + id + "</code>").join("\n") : "None.");
  if (cmd === "blacklist") return sendQuotedReply(env, chatId, msg.message_id, "🧼 Blacklist", cfg.blacklist.length ? cfg.blacklist.map((w) => "• <code>" + escHtml(w) + "</code>").join("\n") : "Empty.");

  if (!senderIsAdmin) return sendQuotedReply(env, chatId, msg.message_id, "🚫 No Permission!", userMention(msg.from) + " — " + getFunny(cfg, "not_admin"));

  if (cmd === "lang" || cmd === "setlang" || cmd === "langs") {
    const choice = (args[0] || "").toLowerCase();
    if (choice === "bn" || choice === "en") {
      cfg.lang = choice;
      await saveGroup(env, targetChatId, cfg);
      return sendQuotedReply(env, chatId, msg.message_id, "🌐 Language", tUI(cfg, "lang_set"));
    }
    return sendQuotedReply(env, chatId, msg.message_id, "🌐 Language / ভাষা", tUI(cfg, "lang_pick"), {
      reply_markup: {
        inline_keyboard: [[
          { text: "🇧🇩 বাংলা (BN)", callback_data: "lang:" + targetChatId + ":bn", style: getLang(cfg) === "bn" ? "success" : "primary" },
          { text: "🇬🇧 English (EN)", callback_data: "lang:" + targetChatId + ":en", style: getLang(cfg) === "en" ? "success" : "primary" }
        ]]
      }
    });
  }

  if (cmd === "panel") {
    return sendQuotedReply(env, chatId, msg.message_id, "⚙️ " + escHtml(cfg.title) + " — Settings Panel",
      userMention(msg.from) + " — Tap buttons below to toggle settings:", { reply_markup: buildGroupPanelKeyboard(cfg, origin) });
  }

  const modCmds = ["ban", "dban", "sban", "tban", "unban", "mute", "dmute", "smute", "tmute", "unmute", "kick", "dkick", "skick", "softban", "warn", "dwarn", "swarn", "rmwarn", "unwarn", "resetwarn", "approve", "unapprove", "promote", "demote", "title"];
  if (modCmds.includes(cmd)) {
    const target = await resolveTarget(env, msg, args[0]);
    if (!target) return sendQuotedReply(env, chatId, msg.message_id, "❓ Target?", userMention(msg.from) + " — Reply to a user or pass @username / ID!");
    if (target.id === msg.from.id) return sendQuotedReply(env, chatId, msg.message_id, "🤦‍♂️ Yourself?", userMention(msg.from) + " — " + getFunny(cfg, "self_action"));
    if (target.id === botId) return sendQuotedReply(env, chatId, msg.message_id, "😎 Me?", userMention(msg.from) + " — " + getFunny(cfg, "target_bot"));

    const targetStatus = await getMemberStatus(env, targetChatId, target.id);
    if (isAdminStatus(targetStatus) && !["unban", "unmute", "demote", "title"].includes(cmd)) {
      return sendQuotedReply(env, chatId, msg.message_id, "😂 Nice Try!", userMention(msg.from) + " — " + getFunny(cfg, "admin_vs_admin", { target: userMention(target) }));
    }

    const replyTargetId = msg.reply_to_message?.message_id || msg.message_id;
    if (cmd.startsWith("d") && msg.reply_to_message) await tg(env, "deleteMessage", { chat_id: targetChatId, message_id: msg.reply_to_message.message_id });
    const isSilent = cmd.startsWith("s") && cmd !== "softban";

    if (["ban", "dban", "sban", "tban"].includes(cmd)) {
      const dur = cmd === "tban" ? parseDuration(args[msg.reply_to_message ? 0 : 1]) : null;
      await tg(env, "banChatMember", { chat_id: targetChatId, user_id: target.id, ...(dur ? { until_date: Math.floor(Date.now() / 1000) + dur } : {}) });
      await logAction(env, cfg, "🔨 Ban: " + userMention(target) + " | By: " + userMention(msg.from));
      if (!isSilent) return sendQuotedReply(env, chatId, replyTargetId, "🔨 Banned!", userMention(target) + " — " + getFunny(cfg, "ban"), { reply_markup: { inline_keyboard: [[{ text: "🕊️ Unban", callback_data: "act:unban:" + target.id, style: "success", ekey: "unban" }]] } });
      return;
    }
    if (cmd === "unban") { await tg(env, "unbanChatMember", { chat_id: targetChatId, user_id: target.id, only_if_banned: true }); return sendQuotedReply(env, chatId, replyTargetId, "🕊️ Unbanned!", userMention(target) + " — " + getFunny(cfg, "unban")); }
    if (["mute", "dmute", "smute", "tmute"].includes(cmd)) {
      const dur = cmd === "tmute" ? parseDuration(args[msg.reply_to_message ? 0 : 1]) : null;
      await tg(env, "restrictChatMember", { chat_id: targetChatId, user_id: target.id, permissions: { can_send_messages: false }, ...(dur ? { until_date: Math.floor(Date.now() / 1000) + dur } : {}) });
      await logAction(env, cfg, "🤐 Mute: " + userMention(target) + " | By: " + userMention(msg.from));
      if (!isSilent) return sendQuotedReply(env, chatId, replyTargetId, "🤐 Muted!", userMention(target) + " — " + getFunny(cfg, "mute"), { reply_markup: { inline_keyboard: [[{ text: "🔊 Unmute", callback_data: "act:unmute:" + target.id, style: "success", ekey: "unmute" }]] } });
      return;
    }
    if (cmd === "unmute") {
      await tg(env, "restrictChatMember", { chat_id: targetChatId, user_id: target.id, permissions: { can_send_messages: true, can_send_audios: true, can_send_documents: true, can_send_photos: true, can_send_videos: true, can_send_other_messages: true, can_add_web_page_previews: true } });
      return sendQuotedReply(env, chatId, replyTargetId, "🔊 Unmuted!", userMention(target) + " — " + getFunny(cfg, "unmute"));
    }
    if (["kick", "dkick", "skick", "softban"].includes(cmd)) {
      await tg(env, "banChatMember", { chat_id: targetChatId, user_id: target.id });
      await tg(env, "unbanChatMember", { chat_id: targetChatId, user_id: target.id });
      await logAction(env, cfg, "🥾 Kick: " + userMention(target) + " | By: " + userMention(msg.from));
      if (!isSilent) return sendQuotedReply(env, chatId, replyTargetId, "🥾 Kicked!", userMention(target) + " — " + getFunny(cfg, "kick"));
      return;
    }
    if (["warn", "dwarn", "swarn"].includes(cmd)) {
      const tid = String(target.id);
      cfg.warns[tid] = (cfg.warns[tid] || 0) + 1;
      const count = cfg.warns[tid];
      if (count >= cfg.warnLimit) {
        cfg.warns[tid] = 0;
        await saveGroup(env, targetChatId, cfg);
        if (cfg.warnMode === "mute") await tg(env, "restrictChatMember", { chat_id: targetChatId, user_id: target.id, permissions: { can_send_messages: false } });
        else if (cfg.warnMode === "kick") { await tg(env, "banChatMember", { chat_id: targetChatId, user_id: target.id }); await tg(env, "unbanChatMember", { chat_id: targetChatId, user_id: target.id }); }
        else await tg(env, "banChatMember", { chat_id: targetChatId, user_id: target.id });
        if (!isSilent) return sendQuotedReply(env, chatId, replyTargetId, "🚨 Warn Limit!", userMention(target) + " — " + getFunny(cfg, "warn_limit", { count, limit: cfg.warnLimit, action: cfg.warnMode.toUpperCase() }));
        return;
      }
      await saveGroup(env, targetChatId, cfg);
      if (!isSilent) return sendQuotedReply(env, chatId, replyTargetId, "⚠️ Warn (" + count + "/" + cfg.warnLimit + ")", userMention(target) + " — " + getFunny(cfg, "warn", { count, limit: cfg.warnLimit }), { reply_markup: { inline_keyboard: [[{ text: "♻️ Remove Warn", callback_data: "act:rmwarn:" + target.id, style: "primary", ekey: "rmwarn" }]] } });
      return;
    }
    if (cmd === "rmwarn" || cmd === "unwarn") { const tid = String(target.id); cfg.warns[tid] = Math.max(0, (cfg.warns[tid] || 0) - 1); await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, replyTargetId, "♻️ Warn Removed", userMention(target) + " — <b>" + cfg.warns[tid] + "/" + cfg.warnLimit + "</b>"); }
    if (cmd === "resetwarn") { delete cfg.warns[String(target.id)]; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, replyTargetId, "✅ Warns Cleared", userMention(target)); }
    if (cmd === "approve") { if (!cfg.approved.includes(target.id)) cfg.approved.push(target.id); await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, replyTargetId, "✅ Approved!", userMention(target)); }
    if (cmd === "unapprove") { cfg.approved = cfg.approved.filter((id) => id !== target.id); await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, replyTargetId, "❌ Unapproved", userMention(target)); }
    if (cmd === "promote") { await tg(env, "promoteChatMember", { chat_id: targetChatId, user_id: target.id, can_delete_messages: true, can_restrict_members: true, can_pin_messages: true, can_invite_users: true }); return sendQuotedReply(env, chatId, replyTargetId, "👑 Promoted!", userMention(target)); }
    if (cmd === "demote") { await tg(env, "promoteChatMember", { chat_id: targetChatId, user_id: target.id, can_delete_messages: false, can_restrict_members: false, can_pin_messages: false, can_invite_users: false }); return sendQuotedReply(env, chatId, replyTargetId, "📉 Demoted!", userMention(target)); }
    if (cmd === "title") { const t = args.slice(msg.reply_to_message ? 0 : 1).join(" "); await tg(env, "setChatAdministratorCustomTitle", { chat_id: targetChatId, user_id: target.id, custom_title: t.slice(0, 16) }); return sendQuotedReply(env, chatId, replyTargetId, "🏷️ Title Set", userMention(target) + " — <b>" + escHtml(t) + "</b>"); }
  }

  if (cmd === "resetallwarns") { cfg.warns = {}; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "✅ All Warns Reset", userMention(msg.from)); }
  if (cmd === "warnlimit" && args[0]) { cfg.warnLimit = Math.max(1, Math.min(20, parseInt(args[0], 10) || 3)); await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "⚙️ Warn Limit", "Limit: <b>" + cfg.warnLimit + "</b>"); }
  if (cmd === "warnmode" && ["ban", "mute", "kick"].includes((args[0] || "").toLowerCase())) { cfg.warnMode = args[0].toLowerCase(); await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "⚙️ Warn Mode", "Mode: <b>" + cfg.warnMode.toUpperCase() + "</b>"); }

  if (cmd === "welcome") { cfg.welcome.enabled = (args[0] || "").toLowerCase() !== "off"; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "🎉 Welcome", "Status: <b>" + (cfg.welcome.enabled ? "ON" : "OFF") + "</b>"); }
  if (cmd === "setwelcome") {
    const rawW = argText || msg.reply_to_message?.caption || msg.reply_to_message?.text || "";
    const { text: clean, rows } = parseButtons(rawW);
    cfg.welcome.text = clean || DEFAULT_FUNNY.welcome;
    cfg.welcome.buttons = rows;
    if (msg.reply_to_message?.photo) { cfg.welcome.media = msg.reply_to_message.photo.at(-1).file_id; cfg.welcome.mediaType = "photo"; }
    else if (msg.reply_to_message?.video) { cfg.welcome.media = msg.reply_to_message.video.file_id; cfg.welcome.mediaType = "video"; }
    else { cfg.welcome.media = null; cfg.welcome.mediaType = null; }
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "✅ Welcome Saved", userMention(msg.from));
  }
  if (cmd === "resetwelcome") { cfg.welcome = defaultGroupConfig(targetChatId).welcome; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "♻️ Welcome Reset", userMention(msg.from)); }
  if (cmd === "welcomedelete") { cfg.welcome.autoDelete = Math.max(0, Math.min(25, parseInt(args[0], 10) || 0)); await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "⏱️ Auto-Delete", "<b>" + cfg.welcome.autoDelete + "s</b>"); }
  if (cmd === "goodbye") { cfg.goodbye.enabled = (args[0] || "").toLowerCase() !== "off"; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "👋 Goodbye", "Status: <b>" + (cfg.goodbye.enabled ? "ON" : "OFF") + "</b>"); }
  if (cmd === "setgoodbye" && argText) { cfg.goodbye.text = argText; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "✅ Goodbye Saved", userMention(msg.from)); }
  if (cmd === "resetgoodbye") { cfg.goodbye.text = DEFAULT_FUNNY.goodbye; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "♻️ Goodbye Reset", userMention(msg.from)); }
  if (cmd === "captcha") { cfg.captcha.enabled = (args[0] || "").toLowerCase() !== "off"; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "🤖 Captcha", "Status: <b>" + (cfg.captcha.enabled ? "ON" : "OFF") + "</b>"); }
  if (cmd === "captchamode" && ["button", "math", "emoji"].includes((args[0] || "").toLowerCase())) { cfg.captcha.mode = args[0].toLowerCase(); await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "🤖 Captcha Mode", "<b>" + cfg.captcha.mode + "</b>"); }

  if (cmd === "lock" && args[0] && LOCK_TYPES.includes(args[0].toLowerCase())) { cfg.locks[args[0].toLowerCase()] = true; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "🔒 Locked", "<b>" + args[0].toLowerCase() + "</b> locked!"); }
  if (cmd === "unlock" && args[0] && LOCK_TYPES.includes(args[0].toLowerCase())) { cfg.locks[args[0].toLowerCase()] = false; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "🔓 Unlocked", "<b>" + args[0].toLowerCase() + "</b> unlocked!"); }
  if (cmd === "lockall" || cmd === "unlockall") { const v = cmd === "lockall"; for (const k of LOCK_TYPES) cfg.locks[k] = v; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, v ? "🔒 All Locked" : "🔓 All Unlocked", userMention(msg.from)); }
  if (cmd === "addblocklist" && argText) { if (!cfg.blacklist.includes(argText.toLowerCase())) cfg.blacklist.push(argText.toLowerCase()); await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "🧼 Blacklisted", "<code>" + escHtml(argText) + "</code>"); }
  if (cmd === "rmblocklist" && argText) { cfg.blacklist = cfg.blacklist.filter((w) => w !== argText.toLowerCase()); await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "✅ Removed", "<code>" + escHtml(argText) + "</code>"); }
  if (cmd === "setflood" && args[0]) { cfg.flood.limit = args[0].toLowerCase() === "off" ? 0 : Math.max(2, parseInt(args[0], 10) || 5); await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "🌊 Anti-Flood", "Limit: <b>" + (cfg.flood.limit || "OFF") + "</b>"); }
  if (cmd === "floodmode" && ["mute", "ban", "kick", "warn"].includes((args[0] || "").toLowerCase())) { cfg.flood.mode = args[0].toLowerCase(); await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "🌊 Flood Mode", "<b>" + cfg.flood.mode + "</b>"); }
  if (cmd === "antiraid") { cfg.antiraid = (args[0] || "").toLowerCase() !== "off"; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "🛡️ Anti-Raid", "<b>" + (cfg.antiraid ? "ON" : "OFF") + "</b>"); }
  if (cmd === "fsub") { cfg.fsub = (!args[0] || args[0].toLowerCase() === "off") ? "" : args[0]; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "📢 Force Sub", "<b>" + (cfg.fsub || "OFF") + "</b>"); }
  if (cmd === "nightmode") {
    const on = (args[0] || "").toLowerCase() !== "off";
    cfg.nightMode.enabled = on;
    if (args[1]) cfg.nightMode.start = parseInt(args[1], 10) % 24;
    if (args[2]) cfg.nightMode.end = parseInt(args[2], 10) % 24;
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🌙 Night Mode", "<b>" + (on ? "ON (" + cfg.nightMode.start + ":00-" + cfg.nightMode.end + ":00 BD)" : "OFF") + "</b>");
  }

  if (cmd === "save" && args[0]) { const content = args.slice(1).join(" ") || msg.reply_to_message?.text || ""; if (!content) return; cfg.notes[args[0].toLowerCase()] = content; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "📝 Note Saved", "<code>#" + escHtml(args[0].toLowerCase()) + "</code>"); }
  if (cmd === "clear" && args[0]) { delete cfg.notes[args[0].toLowerCase()]; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "🗑️ Note Deleted", userMention(msg.from)); }
  if (cmd === "filter" && args[0]) { const val = args.slice(1).join(" ") || msg.reply_to_message?.text || ""; if (!val) return; cfg.filters[args[0].toLowerCase()] = val; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "💬 Filter Added", "<code>" + escHtml(args[0].toLowerCase()) + "</code>"); }
  if (cmd === "stop" && args[0]) { delete cfg.filters[args[0].toLowerCase()]; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "🛑 Filter Stopped", userMention(msg.from)); }
  if (cmd === "stopall") { cfg.filters = {}; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "🛑 All Filters Cleared", userMention(msg.from)); }
  if (cmd === "setrules" && argText) { cfg.rules = argText; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "📜 Rules Saved", userMention(msg.from)); }
  if (cmd === "clearrules") { cfg.rules = ""; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "🗑️ Rules Cleared", userMention(msg.from)); }

  if (cmd === "del" && msg.reply_to_message) { await tg(env, "deleteMessage", { chat_id: targetChatId, message_id: msg.reply_to_message.message_id }); await tg(env, "deleteMessage", { chat_id: targetChatId, message_id: msg.message_id }); return; }
  if (cmd === "purge" && msg.reply_to_message) {
    const ids = [];
    for (let id = msg.reply_to_message.message_id; id <= msg.message_id && ids.length < 100; id++) ids.push(id);
    await tg(env, "deleteMessages", { chat_id: targetChatId, message_ids: ids });
    const sent = await sendQuotedReply(env, chatId, null, "🧹 Purged!", userMention(msg.from) + " — " + getFunny(cfg, "purge", { count: ids.length }));
    if (sent.ok) deleteLater(env, ctx, chatId, sent.result.message_id, 8);
    return;
  }
  if (cmd === "pin" && msg.reply_to_message) { await tg(env, "pinChatMessage", { chat_id: targetChatId, message_id: msg.reply_to_message.message_id, disable_notification: args[0] !== "loud" }); return sendQuotedReply(env, chatId, msg.message_id, "📌 Pinned!", userMention(msg.from)); }
  if (cmd === "unpin") { await tg(env, "unpinChatMessage", { chat_id: targetChatId, ...(msg.reply_to_message ? { message_id: msg.reply_to_message.message_id } : {}) }); return sendQuotedReply(env, chatId, msg.message_id, "📌 Unpinned", userMention(msg.from)); }
  if (cmd === "unpinall") { await tg(env, "unpinAllChatMessages", { chat_id: targetChatId }); return sendQuotedReply(env, chatId, msg.message_id, "📌 All Unpinned", userMention(msg.from)); }
  if (cmd === "cleanservice") { cfg.cleanService = (args[0] || "").toLowerCase() !== "off"; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "🧹 Clean Service", "<b>" + (cfg.cleanService ? "ON" : "OFF") + "</b>"); }
  if (cmd === "cleancommand") { cfg.cleanCommand = (args[0] || "").toLowerCase() !== "off"; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "🧹 Clean Command", "<b>" + (cfg.cleanCommand ? "ON" : "OFF") + "</b>"); }
  if (cmd === "setlog" && args[0]) { cfg.logChannel = args[0]; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "📋 Log Channel", "<code>" + escHtml(args[0]) + "</code>"); }
  if (cmd === "unsetlog") { cfg.logChannel = null; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "📋 Log Channel", "Disabled."); }
  if (cmd === "logchannel") return sendQuotedReply(env, chatId, msg.message_id, "📋 Log Channel", "<code>" + (cfg.logChannel || "None") + "</code>");
  if (cmd === "invitelink") { const r = await tg(env, "exportChatInviteLink", { chat_id: targetChatId }); return sendQuotedReply(env, chatId, msg.message_id, "🔗 Invite Link", r.ok ? "<code>" + r.result + "</code>" : "Failed."); }
  if (cmd === "setgtitle" && argText) { await tg(env, "setChatTitle", { chat_id: targetChatId, title: argText }); return sendQuotedReply(env, chatId, msg.message_id, "✅ Title Updated", escHtml(argText)); }
  if (cmd === "setgdesc" && argText) { await tg(env, "setChatDescription", { chat_id: targetChatId, description: argText }); return sendQuotedReply(env, chatId, msg.message_id, "✅ Description Updated", userMention(msg.from)); }

  if (cmd === "newfed" && argText) {
    const fedId = "fed_" + crypto.randomUUID().slice(0, 8);
    await env.BOT_KV.put("fed:" + fedId, JSON.stringify({ id: fedId, name: argText, owner: msg.from.id, banned: {} }));
    return sendQuotedReply(env, chatId, msg.message_id, "🌐 New Federation!", "<b>" + escHtml(argText) + "</b>\nID: <code>" + fedId + "</code>");
  }
  if (cmd === "joinfed" && args[0]) {
    const fed = await env.BOT_KV.get("fed:" + args[0], "json");
    if (!fed) return sendQuotedReply(env, chatId, msg.message_id, "❌ Not Found", "Invalid Fed ID.");
    cfg.fedId = fed.id; await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "🌐 Joined Federation", "<b>" + escHtml(fed.name) + "</b>");
  }
  if (cmd === "leavefed") { cfg.fedId = null; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "🌐 Left Federation", userMention(msg.from)); }
  if (cmd === "fedinfo") {
    if (!cfg.fedId) return sendQuotedReply(env, chatId, msg.message_id, "🌐 Federation", "Not in any federation.");
    const fed = await env.BOT_KV.get("fed:" + cfg.fedId, "json");
    return sendQuotedReply(env, chatId, msg.message_id, "🌐 Federation Info", "Name: <b>" + escHtml(fed?.name || "") + "</b>\nID: <code>" + cfg.fedId + "</code>\nFBans: <b>" + Object.keys(fed?.banned || {}).length + "</b>");
  }
  if ((cmd === "fban" || cmd === "unfban") && cfg.fedId) {
    const target = await resolveTarget(env, msg, args[0]);
    if (!target) return sendQuotedReply(env, chatId, msg.message_id, "❓ Target?", "Reply with <code>/fban</code>.");
    const fed = await env.BOT_KV.get("fed:" + cfg.fedId, "json");
    if (!fed || fed.owner !== msg.from.id) return sendQuotedReply(env, chatId, msg.message_id, "🚫 Denied", "Federation owner only.");
    if (cmd === "fban") { fed.banned[target.id] = true; await tg(env, "banChatMember", { chat_id: targetChatId, user_id: target.id }); }
    else { delete fed.banned[target.id]; await tg(env, "unbanChatMember", { chat_id: targetChatId, user_id: target.id }); }
    await env.BOT_KV.put("fed:" + cfg.fedId, JSON.stringify(fed));
    return sendQuotedReply(env, chatId, msg.message_id, cmd === "fban" ? "🌐 Global FBan!" : "🌐 UnFBan!", userMention(target));
  }

  if (cmd === "funnytexts") return sendQuotedReply(env, chatId, msg.message_id, "🎭 Funny Keys", "Usage: <code>/setfunny ban new text</code>\n\n" + Object.keys(DEFAULT_FUNNY).map((k) => "<code>" + k + "</code>").join(" · "));
  if (cmd === "setfunny" && args[0] && args.length > 1) {
    const key = args[0].toLowerCase();
    if (!DEFAULT_FUNNY[key]) return sendQuotedReply(env, chatId, msg.message_id, "❌ Invalid Key", "Check <code>/funnytexts</code>.");
    cfg.funny[key] = args.slice(1).join(" ");
    await saveGroup(env, targetChatId, cfg);
    return sendQuotedReply(env, chatId, msg.message_id, "✅ Updated!", "<code>" + key + "</code> saved!");
  }
  if (cmd === "resetfunny") { cfg.funny = {}; await saveGroup(env, targetChatId, cfg); return sendQuotedReply(env, chatId, msg.message_id, "♻️ Reset!", "All funny replies reset."); }
  if (cmd === "emojis") {
    const ecfg = await getEmojiConfig(env);
    const lines = Object.keys(DEFAULT_PREMIUM_EMOJIS).map((k) => {
      const val = (ecfg.map && ecfg.map[k]) ? "<code>" + ecfg.map[k] + "</code>" : "<i>Default</i>";
      return "• <b>" + k + "</b>: " + val;
    }).join("\n");
    const status = ecfg.enabled ? "🟢 ON" : "🔴 OFF";
    return sendQuotedReply(env, chatId, msg.message_id, "✨ Premium Button Emojis (" + status + ")",
      lines + "\n\nবদলাতে: <code>/setemoji profile 6129812419028982717</code>\nঅথবা সরাসরি প্রিমিয়াম ইমোজি পেস্ট করো: <code>/setemoji profile [ইমোজি]</code>\nচালু/বন্ধ: <code>/setemoji on</code> / <code>/setemoji off</code>");
  }
  if (cmd === "setemoji") {
    const ecfg = await getEmojiConfig(env);
    const slot = (args[0] || "").toLowerCase();
    if (slot === "on" || slot === "off") {
      ecfg.enabled = slot === "on";
      await saveEmojiConfig(env, ecfg);
      return sendQuotedReply(env, chatId, msg.message_id, "✨ Premium Emojis", "Premium Button Emojis এখন <b>" + (ecfg.enabled ? "ON 🟢" : "OFF 🔴") + "</b> করা হয়েছে!");
    }
    if (slot === "reset") {
      ecfg.enabled = true;
      ecfg.map = Object.assign({}, DEFAULT_PREMIUM_EMOJIS);
      await saveEmojiConfig(env, ecfg);
      return sendQuotedReply(env, chatId, msg.message_id, "♻️ Reset!", "সব Premium Emoji ডিফল্টে রিসেট হয়েছে!");
    }
    if (!Object.prototype.hasOwnProperty.call(DEFAULT_PREMIUM_EMOJIS, slot)) {
      return sendQuotedReply(env, chatId, msg.message_id, "❌ Invalid Slot", "সঠিক স্লট দেখতে <code>/emojis</code> লেখো।");
    }
    const rawVal = (args[1] || "").trim().toLowerCase();
    if (rawVal === "clear" || rawVal === "none" || rawVal === "off") {
      ecfg.map[slot] = "";
      await saveEmojiConfig(env, ecfg);
      return sendQuotedReply(env, chatId, msg.message_id, "✅ Cleared!", "<b>" + slot + "</b> বাটনের প্রিমিয়াম ইমোজি রিমুভ হয়েছে।");
    }
    const extracted = extractCustomEmojiIds(msg);
    const chosenId = extracted.length ? extracted[0].id : (args[1] || "").trim();
    if (!/^\d{10,25}$/.test(chosenId)) {
      return sendQuotedReply(env, chatId, msg.message_id, "❌ Invalid Emoji ID",
        "সরাসরি একটা <b>Premium Emoji</b> পেস্ট করো (যেমন: <code>/setemoji " + slot + " [প্রিমিয়াম ইমোজি]</code>) অথবা সংখ্যার ID দাও!");
    }
    ecfg.map[slot] = chosenId;
    await saveEmojiConfig(env, ecfg);
    return sendQuotedReply(env, chatId, msg.message_id, "✨ Premium Emoji Saved!",
      "<b>" + slot + "</b> বাটনে নতুন প্রিমিয়াম ইমোজি (<code>" + chosenId + "</code>) সেট হয়েছে!");
  }
  if (cmd === "export") return sendQuotedReply(env, chatId, msg.message_id, "📦 Backup JSON", "<pre>" + escHtml(JSON.stringify(cfg, null, 2).slice(0, 3800)) + "</pre>");
}

async function handleCallback(cb, env, ctx, origin) {
  const data = cb.data || "";
  const chatId = cb.message?.chat?.id;
  const msgId = cb.message?.message_id;
  const user = cb.from;

  if (data === "bot:verify_join") {
    const bcfg = await getBotCfg(env);
    const joined = await checkStartChannelJoined(env, bcfg, user.id);
    if (!joined) {
      return tg(env, "answerCallbackQuery", {
        callback_query_id: cb.id,
        text: "⚠️ তুমি এখনো চ্যানেলে জয়েন করোনি! আগে জয়েন করে আবার চাপ দাও।",
        show_alert: true
      });
    }
    await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "✅ ভেরিফাই সফল হয়েছে!" });
    const me = await tg(env, "getMe");
    const home = buildHomePayload(me.result?.username || "GroupGuardBot", origin, isBotOwner(bcfg, user.id));
    return tg(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: home.text, parse_mode: "HTML", reply_markup: home.reply_markup });
  }

  if (data.startsWith("adm:")) {
    const action = data.slice(4);
    const bcfg = await getBotCfg(env);
    if (!isBotOwner(bcfg, user.id)) {
      return tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "🚫 শুধুমাত্র বট ওনার এটি ব্যবহার করতে পারবেন!", show_alert: true });
    }
    await tg(env, "answerCallbackQuery", { callback_query_id: cb.id });
    if (action === "main" || action === "stats") {
      const panel = await buildAdminPanelPayload(env, bcfg);
      return tg(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: panel.text, parse_mode: "HTML", reply_markup: panel.reply_markup });
    }
    if (action === "togglejoin") {
      if (!bcfg.joinChannel && !bcfg.joinEnabled) {
        return tg(env, "sendMessage", { chat_id: chatId, text: formatQuote("📢 চ্যানেল সেট নেই", "আগে <b>📢 জয়েন চ্যানেল সেট</b> বাটনে চাপ দিয়ে চ্যানেল যুক্ত করো!"), parse_mode: "HTML" });
      }
      bcfg.joinEnabled = !bcfg.joinEnabled;
      await saveBotCfg(env, bcfg);
      const panel = await buildAdminPanelPayload(env, bcfg);
      return tg(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: panel.text, parse_mode: "HTML", reply_markup: panel.reply_markup });
    }
    if (action === "toggleemoji") {
      const ecfg = await getEmojiConfig(env);
      ecfg.enabled = !ecfg.enabled;
      await saveEmojiConfig(env, ecfg);
      const panel = await buildAdminPanelPayload(env, bcfg);
      return tg(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: panel.text, parse_mode: "HTML", reply_markup: panel.reply_markup });
    }
    if (action === "join") {
      await env.BOT_KV.put("adm:wait:" + user.id, "setjoin", { expirationTtl: 600 });
      return tg(env, "editMessageText", {
        chat_id: chatId, message_id: msgId,
        text: formatQuote("📢 স্টার্ট জয়েন চ্যানেল সেট করো",
          "যে চ্যানেলে জয়েন বাধ্যতামূলক করতে চাও তার ইউজারনেম পাঠাও (যেমন: <code>@MyChannel</code>)\n\nঅথবা প্রাইভেট চ্যানেল হলে পাঠাও: <code>-100123456789 | https://t.me/+invite</code>\nবন্ধ করতে লিখো: <code>off</code>\n\n<i>(মনে রাখবে: বটকে ওই চ্যানেলে অ্যাডমিন রাখতে হবে)</i>"),
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: [[{ text: "◀️ ফিরে যাও", callback_data: "adm:main", style: "danger" }]] }
      });
    }
    if (action === "broadcast") {
      await env.BOT_KV.put("adm:wait:" + user.id, "broadcast", { expirationTtl: 600 });
      return tg(env, "editMessageText", {
        chat_id: chatId, message_id: msgId,
        text: formatQuote("📣 ব্রডকাস্ট মেসেজ",
          "তুমি এখন যেকোনো মেসেজ লিখে পাঠাও — সেটা বটের সব ইউজার ও গ্রুপে চলে যাবে!\n\nবাতিল করতে নিচের বাটনে চাপ দাও।"),
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: [[{ text: "◀️ ফিরে যাও", callback_data: "adm:main", style: "danger" }]] }
      });
    }
    return;
  }

  // Interactive Visual Leaderboard Tab Switch (All Time / Today / 7 Days / Karma)
  if (data.startsWith("lb:")) {
    const [, gidStr, tab] = data.split(":");
    const gid = Number(gidStr);
    const cfg = await getGroup(env, gid);
    await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "🔄 Loading..." });
    const hasPhoto = !!(cb.message && cb.message.photo);
    return sendLeaderboardCard(env, origin, chatId, null, cfg, tab || "all", user.id, hasPhoto ? msgId : null);
  }

  if (data.startsWith("ui:")) {
    const [, kind, gidStr, uidStr] = data.split(":");
    const gid = Number(gidStr);
    const cfg = await getGroup(env, gid);
    await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "🔄 Loading..." });
    if (kind === "prof") {
      const targetId = Number(uidStr) || user.id;
      const mRes = await tg(env, "getChatMember", { chat_id: gid, user_id: targetId });
      const targetUser = (mRes.ok && mRes.result?.user) ? mRes.result.user : user;
      return sendProfileCard(env, origin, chatId, null, cfg, targetUser);
    }
    return;
  }

  if (data.startsWith("lang:")) {
    const [, gidStr, newLang] = data.split(":");
    const gid = Number(gidStr);
    const st = await getMemberStatus(env, gid, user.id);
    const cfg = await getGroup(env, gid);
    if (!isAdminStatus(st)) return tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: tUI(cfg, "no_perm"), show_alert: true });
    cfg.lang = newLang === "en" ? "en" : "bn";
    await saveGroup(env, gid, cfg);
    await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "✅ Saved!" });
    return tg(env, "editMessageText", {
      chat_id: chatId, message_id: msgId,
      text: formatQuote("🌐 Language / ভাষা", tUI(cfg, "lang_set")),
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [[
          { text: "🇧🇩 বাংলা (BN)", callback_data: "lang:" + gid + ":bn", style: cfg.lang === "bn" ? "success" : "primary" },
          { text: "🇬🇧 English (EN)", callback_data: "lang:" + gid + ":en", style: cfg.lang === "en" ? "success" : "primary" }
        ]]
      }
    });
  }

  if (data.startsWith("mod:")) {
    const key = data.slice(4);
    await tg(env, "answerCallbackQuery", { callback_query_id: cb.id });
    if (key === "close") return tg(env, "deleteMessage", { chat_id: chatId, message_id: msgId });
    if (key === "home") {
      const me = await tg(env, "getMe");
      const bcfg = await getBotCfg(env);
      const home = buildHomePayload(me.result?.username || "GroupGuardBot", origin, isBotOwner(bcfg, user.id));
      return tg(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: home.text, parse_mode: "HTML", reply_markup: home.reply_markup });
    }
    if (key === "menu") {
      return tg(env, "editMessageText", {
        chat_id: chatId, message_id: msgId,
        text: formatQuote(BOT_NAME + " — Command Center", "যেকোনো মডিউলে ট্যাপ করে কমান্ড দেখো।", "13 Modules · Tap any category"),
        parse_mode: "HTML", reply_markup: buildModuleKeyboard("")
      });
    }
    const mod = MODULES[key];
    if (mod) return tg(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: formatQuote(mod.title, mod.body, "Select another module or Home"), parse_mode: "HTML", reply_markup: buildModuleKeyboard(key) });
    return;
  }

  if (data.startsWith("cap:")) {
    const [, uidStr, result] = data.split(":");
    if (String(user.id) !== uidStr) return tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "Not your captcha!", show_alert: true });
    if (result !== "ok") return tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "Wrong answer! Try again.", show_alert: true });
    await tg(env, "restrictChatMember", { chat_id: chatId, user_id: user.id, permissions: { can_send_messages: true, can_send_audios: true, can_send_documents: true, can_send_photos: true, can_send_videos: true, can_send_other_messages: true, can_add_web_page_previews: true } });
    const cfg = await getGroup(env, chatId);
    await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "✅ Verified!" });
    return tg(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: formatQuote("✅ Verified!", userMention(user) + " — " + getFunny(cfg, "captcha_pass")), parse_mode: "HTML" });
  }

  if (data.startsWith("act:")) {
    const [, action, targetIdStr] = data.split(":");
    const st = await getMemberStatus(env, chatId, user.id);
    if (!isAdminStatus(st)) return tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "Admins only!", show_alert: true });
    const targetId = Number(targetIdStr);
    const cfg = await getGroup(env, chatId);
    if (action === "unban") {
      await tg(env, "unbanChatMember", { chat_id: chatId, user_id: targetId, only_if_banned: true });
      await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "🕊️ Unbanned!" });
      return tg(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: formatQuote("🕊️ Unbanned!", userMention(user) + " unbanned <code>" + targetId + "</code>."), parse_mode: "HTML" });
    }
    if (action === "unmute") {
      await tg(env, "restrictChatMember", { chat_id: chatId, user_id: targetId, permissions: { can_send_messages: true, can_send_audios: true, can_send_documents: true, can_send_photos: true, can_send_videos: true, can_send_other_messages: true, can_add_web_page_previews: true } });
      await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "🔊 Unmuted!" });
      return tg(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: formatQuote("🔊 Unmuted!", userMention(user) + " unmuted <code>" + targetId + "</code>."), parse_mode: "HTML" });
    }
    if (action === "rmwarn") {
      cfg.warns[String(targetId)] = Math.max(0, (cfg.warns[String(targetId)] || 0) - 1);
      await saveGroup(env, chatId, cfg);
      await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "♻️ Warn removed!" });
      return tg(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: formatQuote("♻️ Warn Removed", userMention(user) + " (" + cfg.warns[String(targetId)] + "/" + cfg.warnLimit + ")"), parse_mode: "HTML" });
    }
    return;
  }

  if (data.startsWith("cfg:")) {
    const [, gidStr, setting] = data.split(":");
    const gid = Number(gidStr);
    const st = await getMemberStatus(env, gid, user.id);
    if (!isAdminStatus(st)) return tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "Admins only!", show_alert: true });
    const cfg = await getGroup(env, gid);
    if (setting === "welcome") cfg.welcome.enabled = !cfg.welcome.enabled;
    else if (setting === "goodbye") cfg.goodbye.enabled = !cfg.goodbye.enabled;
    else if (setting === "captcha") cfg.captcha.enabled = !cfg.captcha.enabled;
    else if (setting === "cleanservice") cfg.cleanService = !cfg.cleanService;
    else if (setting === "lock_links") cfg.locks.links = !cfg.locks.links;
    else if (setting === "lock_forward") cfg.locks.forward = !cfg.locks.forward;
    else if (setting === "antiraid") cfg.antiraid = !cfg.antiraid;
    else if (setting === "nightmode") cfg.nightMode.enabled = !cfg.nightMode.enabled;
    else if (setting === "lang") cfg.lang = cfg.lang === "en" ? "bn" : "en";
    await saveGroup(env, gid, cfg);
    await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "✅ Updated!" });
    return tg(env, "editMessageReplyMarkup", { chat_id: chatId, message_id: msgId, reply_markup: buildGroupPanelKeyboard(cfg, origin) });
  }
}

async function verifyWebAppInitData(initData, botToken) {
  try {
    const params = new URLSearchParams(initData);
    const hash = params.get("hash");
    if (!hash) return null;
    params.delete("hash");
    const pairs = [...params.entries()].sort((a, b) => a[0].localeCompare(b[0]));
    const dataCheckString = pairs.map(([k, v]) => k + "=" + v).join("\n");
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

function renderDashboardHtml() {
  return [
    '<!DOCTYPE html><html lang="bn"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width,initial-scale=1.0" />',
    "<title>" + BOT_NAME + " Dashboard</title>",
    '<script src="https://telegram.org/js/telegram-web-app.js"></script>',
    "<style>",
    ":root{--bg:#0f172a;--card:#1e293b;--text:#f8fafc;--muted:#94a3b8;--accent:#3b82f6;--green:#22c55e}",
    "body{margin:0;font-family:system-ui,-apple-system,sans-serif;background:var(--bg);color:var(--text);padding:16px}",
    ".header{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px}.header h2{margin:0;font-size:20px}",
    ".badge{background:var(--accent);padding:4px 10px;border-radius:999px;font-size:12px;font-weight:600}",
    ".card{background:var(--card);border-radius:14px;padding:14px;margin-bottom:14px;border:1px solid #334155}",
    "label{display:block;font-size:13px;color:var(--muted);margin-bottom:6px}",
    "select,input,textarea{width:100%;box-sizing:border-box;background:#0f172a;color:var(--text);border:1px solid #334155;border-radius:10px;padding:10px;font-size:14px;margin-bottom:10px}",
    ".row{display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid #334155}.row:last-child{border-bottom:none}",
    ".toggle{width:46px;height:26px;border-radius:999px;background:#475569;position:relative;cursor:pointer;border:none;transition:.2s}",
    ".toggle.on{background:var(--green)}.toggle::after{content:'';position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:.2s}.toggle.on::after{left:23px}",
    ".btn{width:100%;padding:12px;border:none;border-radius:12px;font-size:15px;font-weight:600;cursor:pointer;background:var(--accent);color:#fff}",
    ".toast{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:var(--green);color:#052e16;padding:10px 18px;border-radius:999px;font-weight:700;display:none}",
    "</style></head><body>",
    '<div class="header"><h2>🛡️ ' + BOT_NAME + '</h2><span class="badge">v5 Live ✨</span></div>',
    '<div class="card"><label>তোমার গ্রুপ বেছে নাও</label><select id="groupSelect"><option value="">লোড হচ্ছে...</option></select></div>',
    '<div id="settingsArea" style="display:none;"><div class="card">',
    '<label>🌐 গ্রুপের ভাষা (Language)</label><select id="lang"><option value="bn">🇧🇩 বাংলা (Bengali)</option><option value="en">🇬🇧 English</option></select>',
    '<div class="row"><span>🎉 Welcome মেসেজ</span><button class="toggle" id="t_welcome"></button></div>',
    '<div class="row"><span>👋 Goodbye মেসেজ</span><button class="toggle" id="t_goodbye"></button></div>',
    '<div class="row"><span>🤖 Captcha ভেরিফিকেশন</span><button class="toggle" id="t_captcha"></button></div>',
    '<div class="row"><span>🧹 Join/Leave অটো-ডিলিট</span><button class="toggle" id="t_cleanService"></button></div>',
    '<div class="row"><span>🔗 Link লক</span><button class="toggle" id="t_lockLinks"></button></div>',
    '<div class="row"><span>↪️ Forward লক</span><button class="toggle" id="t_lockForward"></button></div>',
    '<div class="row"><span>🛡️ Anti-Raid মোড</span><button class="toggle" id="t_antiraid"></button></div>',
    '<div class="row"><span>🌙 Night Mode (রাত ১২টা–৬টা)</span><button class="toggle" id="t_nightMode"></button></div>',
    '</div><div class="card"><label>⚠️ ওয়ার্ন লিমিট ও শাস্তি</label><input type="number" id="warnLimit" min="1" max="20" value="3" />',
    '<select id="warnMode"><option value="ban">Ban</option><option value="mute">Mute</option><option value="kick">Kick</option></select>',
    '<label>📢 Force Subscribe চ্যানেল (@channel)</label><input type="text" id="fsub" placeholder="@channelusername" />',
    '<label>🎭 কাস্টম ফানি Ban রিপ্লাই</label><textarea id="funnyBan" rows="2"></textarea>',
    '<label>🎭 কাস্টম ফানি Warn রিপ্লাই</label><textarea id="funnyWarn" rows="2"></textarea>',
    '<button class="btn" id="saveBtn">💾 সেটিংস সেভ করো</button></div></div>',
    '<div class="toast" id="toast">✅ সেভ হয়েছে!</div>',
    "<script>",
    "const tgApp=window.Telegram&&window.Telegram.WebApp;if(tgApp){tgApp.ready();tgApp.expand();}",
    "const initData=(tgApp&&tgApp.initData)||'';let currentGroup=null,cfg=null;",
    "async function api(b){const r=await fetch('/api/dashboard',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign({initData},b))});return r.json();}",
    "function setToggle(id,v){const el=document.getElementById(id);el.classList.toggle('on',!!v);el.onclick=()=>el.classList.toggle('on');}",
    "async function init(){const res=await api({action:'list_groups'});const sel=document.getElementById('groupSelect');if(!res.ok||!res.groups||!res.groups.length){sel.innerHTML='<option value=\"\">কোনো অ্যাডমিন গ্রুপ পাওয়া যায়নি</option>';return;}sel.innerHTML=res.groups.map(g=>'<option value=\"'+g.id+'\">'+g.title+'</option>').join('');sel.onchange=()=>loadGroup(sel.value);loadGroup(res.groups[0].id);}",
    "async function loadGroup(gid){currentGroup=gid;const res=await api({action:'get_group',groupId:gid});if(!res.ok)return;cfg=res.cfg;document.getElementById('settingsArea').style.display='block';document.getElementById('lang').value=cfg.lang||'bn';setToggle('t_welcome',cfg.welcome.enabled);setToggle('t_goodbye',cfg.goodbye.enabled);setToggle('t_captcha',cfg.captcha.enabled);setToggle('t_cleanService',cfg.cleanService);setToggle('t_lockLinks',cfg.locks.links);setToggle('t_lockForward',cfg.locks.forward);setToggle('t_antiraid',cfg.antiraid);setToggle('t_nightMode',cfg.nightMode.enabled);document.getElementById('warnLimit').value=cfg.warnLimit||3;document.getElementById('warnMode').value=cfg.warnMode||'ban';document.getElementById('fsub').value=cfg.fsub||'';document.getElementById('funnyBan').value=(cfg.funny&&cfg.funny.ban)||'';document.getElementById('funnyWarn').value=(cfg.funny&&cfg.funny.warn)||'';}",
    "document.getElementById('saveBtn').onclick=async()=>{if(!cfg||!currentGroup)return;cfg.lang=document.getElementById('lang').value;cfg.welcome.enabled=document.getElementById('t_welcome').classList.contains('on');cfg.goodbye.enabled=document.getElementById('t_goodbye').classList.contains('on');cfg.captcha.enabled=document.getElementById('t_captcha').classList.contains('on');cfg.cleanService=document.getElementById('t_cleanService').classList.contains('on');cfg.locks.links=document.getElementById('t_lockLinks').classList.contains('on');cfg.locks.forward=document.getElementById('t_lockForward').classList.contains('on');cfg.antiraid=document.getElementById('t_antiraid').classList.contains('on');cfg.nightMode.enabled=document.getElementById('t_nightMode').classList.contains('on');cfg.warnLimit=Number(document.getElementById('warnLimit').value)||3;cfg.warnMode=document.getElementById('warnMode').value;cfg.fsub=document.getElementById('fsub').value.trim();cfg.funny=cfg.funny||{};const fb=document.getElementById('funnyBan').value.trim(),fw=document.getElementById('funnyWarn').value.trim();if(fb)cfg.funny.ban=fb;else delete cfg.funny.ban;if(fw)cfg.funny.warn=fw;else delete cfg.funny.warn;const res=await api({action:'save_group',groupId:currentGroup,cfg});if(res.ok){const t=document.getElementById('toast');t.style.display='block';setTimeout(()=>t.style.display='none',2000);}};",
    "init();</script></body></html>"
  ].join("");
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/" && request.method === "GET") {
      return new Response("🛡️ " + BOT_NAME + " v5 is Live 24/7 on Cloudflare Workers!", {
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }

    if (url.pathname === "/card.svg" && request.method === "GET") {
      return new Response(renderProfileCardSvg(url.searchParams), {
        headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=60" }
      });
    }

    // Dynamic Visual Leaderboard Photo Card Endpoint
    if (url.pathname === "/lb.svg" && request.method === "GET") {
      const gid = Number(url.searchParams.get("gid") || "0");
      const tab = url.searchParams.get("tab") || "all";
      const uid = url.searchParams.get("uid") || "0";
      const cfg = gid ? await getGroup(env, gid) : defaultGroupConfig(0, BOT_NAME);
      return new Response(renderLeaderboardSvg(cfg, tab, uid), {
        headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "no-store" }
      });
    }

    if (url.pathname === "/setup") {
      if (!env.BOT_TOKEN) return new Response("❌ BOT_TOKEN সেট করা হয়নি!", { status: 500 });
      const wh = await tg(env, "setWebhook", {
        url: url.origin + "/webhook",
        allowed_updates: ["message", "edited_message", "callback_query", "chat_member", "my_chat_member"]
      });
      const menu = await tg(env, "setChatMenuButton", {
        menu_button: { type: "web_app", text: "Dashboard", web_app: { url: url.origin + "/dashboard" } }
      });
      const cmds = await tg(env, "setMyCommands", {
        commands: [
          { command: "start", description: "হোম মেনু ও বট শুরু" },
          { command: "help", description: "সব কমান্ড লিস্ট (১৩ মডিউল)" },
          { command: "profile", description: "ভিজ্যুয়াল প্রোফাইল কার্ড ও লেভেল" },
          { command: "leaderboard", description: "ফটো লিডারবোর্ড (সবসময়/আজকে/৭ দিন/কার্মা)" },
          { command: "lang", description: "গ্রুপের ভাষা (বাংলা / English)" },
          { command: "panel", description: "ইন্টারঅ্যাক্টিভ সেটিংস প্যানেল" },
          { command: "dashboard", description: "Mini App ড্যাশবোর্ড ওপেন" },
          { command: "emojis", description: "প্রিমিয়াম বাটন ইমোজি সেটিংস" },
          { command: "emojiid", description: "যেকোনো প্রিমিয়াম ইমোজির ID বের করো" },
          { command: "admin", description: "বট ওনার অ্যাডমিন প্যানেল" },
          { command: "rules", description: "গ্রুপের নিয়মকানুন" }
        ]
      });
      return new Response(JSON.stringify({
        ok: true,
        bot: BOT_NAME + " v5",
        webhook: wh.ok ? "✅ Connected" : wh,
        dashboard_button: menu.ok ? "✅ Dashboard Button Set" : menu,
        commands: cmds.ok ? "✅ Commands Registered" : cmds
      }, null, 2), { headers: { "Content-Type": "application/json; charset=utf-8" } });
    }

    if (url.pathname === "/dashboard" && request.method === "GET") {
      return new Response(renderDashboardHtml(), { headers: { "Content-Type": "text/html; charset=utf-8" } });
    }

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
        return Response.json({ ok: true, cfg: await getGroup(env, Number(body.groupId)) });
      }
      if (body.action === "save_group" && body.groupId && body.cfg) {
        const st = await getMemberStatus(env, Number(body.groupId), user.id);
        if (!isAdminStatus(st)) return Response.json({ ok: false, error: "Not admin" }, { status: 403 });
        await saveGroup(env, Number(body.groupId), body.cfg);
        return Response.json({ ok: true });
      }
      return Response.json({ ok: false });
    }

    if (url.pathname === "/webhook" && request.method === "POST") {
      const update = await request.json().catch(() => null);
      if (update) ctx.waitUntil(handleUpdate(update, env, ctx, url.origin));
      return new Response("OK");
    }

    return new Response("Not Found", { status: 404 });
  }
};
```
