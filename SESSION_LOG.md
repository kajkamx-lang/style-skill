# 📜 SESSION LOG — কালানুক্রমিক Backup (আপনার AI agent-এর জন্য)

> **কীভাবে পড়বেন:** উপরের 🗺️ Mind Map দিয়ে শুরু করুন (২ মিনিটে পুরো চিত্র), তারপর 📜 Chronological Log-এ সর্বশেষ session থেকে উল্টো ক্রমে বা শুরু থেকে পড়ুন। প্রতিটা session-এ: কী কথা হলো → কী সিদ্ধান্ত হলো → কী করা হলো → এখন কোথায় আছে → পরের ধাপ।
>
> ⏰ **সর্বশেষ আপডেট: 2026-12-24 (Session 3)**

---

## 🗺️ MIND MAP (এক নজরে)

```
STYLE SKILL (যে project-এ কাজ চলছে)
│
├── 🎯 লক্ষ্য
│   └── একটা reusable "animation style skill" → সেই skill দিয়ে বারবার
│       2D কার্টুন animated video বানানো (audio + storyboard + render pipeline সহ)
│
├── 🔴 HARD RULES (কখনো ভঙ্গ নয়)
│   ├── ১. কোনো AI-generated image নয় — সবকিছু code (SVG/CSS/C++ rasterizer)
│   ├── ২. ইউজার বাংলায় কথা বলেন; ছোট ছোট ধাপে কাজ; প্রতিটা ধাপে আগে ask
│   ├── ৩. নিজে থেকে বড় কিছু করবে না; দেরি ধরবে না (ছোট ছোট turns)
│   ├── ৪. 💸 ইউজারের কোনো পেইড সেবা নেই — সব FREE (Copilot agents বাতিল)
│   └── ৫. ✅ প্রতিটা session শেষে এই repo-তে backup: SESSION_LOG.md update
│       + README status update + commit + push (আমার প্রতিশ্রুতি)
│
├── 🛠️ TECH STACK (পরীক্ষামূলক, দুইটাই চলবে)
│   ├── Remotion (React/SVG) — ✅ render হয়েছে
│   ├── C++ (নিজস্ব rasterizer + ffmpeg pipe) — ✅ render হয়েছে
│   ├── FFmpeg — ✅ /usr/local/bin/ffmpeg (static; apt blocked; ffprobe নেই)
│   └── চূড়ান্ত কোনটা: ইউজার verdict-এর অপেক্ষায় ⏳
│
├── 📋 PIPELINE (একটা video বানানোর ধাপ)
│   dialogue script → voice audition (ইউজার vote) → audio generate+concat
│   → storyboard.md → Remotion ও C++ দুইটা render → repo-তে push
│   → download link ইউজারকে → SESSION_LOG update
│
├── ✅ অর্জিত (2026-12-24)
│   ├── পুরো environment setup (FFmpeg, chromium workaround, g++)
│   ├── ৩০s Aladdin & Genie demo: audio + storyboard + দুই render (1080p24fps)
│   ├── Download: releases/tag/aladdin-v1 + renders/ ফোল্ডার
│   └── README handoff + এই SESSION_LOG
│
├── ⏳ পেন্ডিং (পরের ধাপ — ইউজার অপেক্ষায়/অনুমোদনে)
│   ├── ইউজার দুই video দেখে verdict + improvement notes দেবেন
│   ├── GitHub Actions render workflow (free, push করলেই render) — অনুমোদন পেয়েছি
│   │   কিন্তু এখনো বানানো হয়নি
│   ├── চূড়ান্ত skill file (SKILL-*.md) লেখা — verdict-এর পরে
│   └── Copilot agent সম্পর্কিত সব কাজ: বাতিল (ইউজার: টাকা নেই, free সব)
│
└── 📂 KEY FILES
    ├── README.md — rules + handoff + progress log (entry point)
    ├── SESSION_LOG.md — এই ফাইল (chronological conversation backup)
    ├── storyboard.md — ৬ scene, audio-synced
    ├── audio/aladdin_genie_30s.mp3 — চূড়ান্ট demo audio
    ├── remotion/src/ — characters (fixed face) + scenes
    ├── cpp/render.cpp — C++ renderer
    └── renders/ — চূড়ান্ত mp4 দুইটা
```

---

## 📜 CHRONOLOGICAL LOG

### 📍 Session 3 — 2026-12-24: GitHub Agents আলোচনা + Backup policy

**কথোপকথন (গুরুত্বপূর্ণ exchange):**
- ইউজার GitHub repo-তে **Agents** tab দেখেছেন, জিজ্ঞেস করেছেন: এটা কী, Actions-এর মতো shard-render তো বুঝি — agent দিয়ে কাজ সহজ/দ্রুত করা যায়?
- আমি ব্যাখ্যা দিয়েছি (Agents = cloud AI agent → PR বানায়; Actions = deterministic automation; Agents tab-এ Copilot paid plan লাগে)।
- **ইউজারের সিদ্ধান্ত:** "আমার কোনো টাকা নাই — সব free-তে করব। GitHub agent-এর প্রয়োজন নেই।"
- **নতুন STANDING RULE (ইউজারের নির্দেশ):** প্রতিটা কাজের/সেশনের শেষে এই repo-তে backup রাখবে — আমাদের কী কথাবার্তা হলো, কী সিদ্ধান্ত হলো সব। **মাইন্ড-ম্যাপ/chronological আকারে সাজিয়ে**, যাতে ইউজারের অন্য AI agent দ্রুত context নিতে পারে, কোনো confusion ছাড়া। যেকোনো সমস্যা হলে ওখান থেকে continue করা যায়।

**করা হয়েছে:** এই SESSION_LOG.md তৈরি (mind map + chronological), README-তে নিয়ম যোগ।
**পরের ধাপ:** ⏳ ইউজারের video verdict → তারপর Actions render workflow (free) → skill file।

---

### 📍 Session 2 — 2026-12-24: Download links + Handoff docs

**কথোপকথন:**
- ইউজার: "ভিডিও ডাউনলোডের লিঙ্ক দাও এক ক্লিকে। এরপর থেকে render এই repo-তেই হবে (লোকালি নয়), GitHub-এ render করলে দ্রুত হবে। সব কিছুর backup repo-তে রাখো — এমনকি আমাদের chat-এর contextও, যাতে আমার অন্য agent লিমিট শেষ হলে কনটিনিউ করতে পারে।"
- **সিদ্ধান্ত:** render = GitHub Actions-এ (free tier-এ public repo-তে unlimited), তবে সেটা এখনো বানানো হয়নি (pending)।

**করা হয়েছে:**
- README.md-তে পুরো handoff: rules, chat context snapshot, environment commands, workflow, progress log।
- GitHub Release `aladdin-v1` (Download Center): https://github.com/kajkamx-lang/style-skill/releases/tag/aladdin-v1
- Direct files: `renders/aladdin30_remotion.mp4` (6MB), `renders/aladdin30_cpp.mp4` (3MB)
- Note: sandbox থেকে release-এ asset upload ব্লকড (uploads.github.com allowed নয়) — তাই release notes-এ link দেওয়া হয়েছে।

---

### 📍 Session 1 — 2026-12-24: Setup → প্রথম demo (পুরো কাহিনি)

**কথোপকথন (order-wise):**
1. ইউজার intro: "animation style skill বানাতে চাই, ছোট ছোট ধাপে, প্রতিটা ধাপে আমাকে ask করবে, আমি গাইড করব (color, art style, animation)।"
   - ⚠️ **ভুল ছিল আমার:** আমি নিজে থেকে Google Drive-এ গিয়ে পুরনো skill file পড়ে ফেলেছিলাম — ইউজার বলেননি। ইউজার অসন্তুষ্ট ("mood খারাপ করলে")। **শেখা নিয়ম: নিজে থেকে অনাবশ্যক কিছু করব না।**
   - পরিষ্কার হয়েছে: "Style Skill" মানে **এই GitHub repo** (Drive নয়)। Backup = এই repo।
2. ইউজারের tooling নির্দেশ: "Remotion আর C++ আর FFmpeg লাগবে। দুইটা দিয়ে test করে কোনটা ভালো সেটা পরে চইস করব। FFmpeg ইনস্টল করো, তারপর কথা বলো, বেশি ওয়েট করাবে না।"
   - FFmpeg install: apt blocked → npm `@ffmpeg-installer/ffmpeg` থেকে static binary → `/usr/local/bin/ffmpeg` ✅
3. ইউজারের skill spec: "**২D কার্টুন**, code-based, **কোনো AI-generated image নয় — পুরোপুরি prevent করো**, কখনো হবে না।" → hard rule #1।
4. ৩০s voice task: Aladdin ও Genie কথা বলবে → উইশ পূরণ → flying carpet; **face change হবে না** (code-based বলে তাই সম্ভব); আগে voice option দাও → তারপর storyboard → তারপর দুইটা render (Remotion + C++) → download link।
   - Voice audition: **voice-00 = Aladdin, voice-01 = Genie** (নতুন session-এ আবার audition লাগবে!)
   - Dialogue (বাংলা, ৬ line) → `audio/aladdin_genie_30s.mp3` = 30.04s
   - `storyboard.md` — ৬ scene timeline table, palette, consistency contract
   - Remotion: chromium-এর জন্য `@sparticuz/chromium` (remotion.media blocked) + LD_LIBRARY_PATH trick
   - C++: `cpp/render.cpp` software rasterizer → PPM pipe → ffmpeg
   - দুইটা 1080p24fps render সফল, commit+push, release তৈরি
5. **Hard rules established** (README-তে): no AI images; বাংলা; ছোট ধাপ; ask-first; সব backup repo-তে।

**Environment learnings (নতুন agentের জন্য):**
- Network: শুধু github.com, codeload, api.github.com, npm, pypi allowed। apt, docs.github.com, remotion.media, uploads.github.com — সব blocked।
- `@sparticuz/chromium` npm package দিয়ে browser: `/tmp/chromium` + extract `bin/{al2023,swiftshader,fonts}.tar.br` → `LD_LIBRARY_PATH=/tmp/al2023/lib:/tmp/swiftshader/lib`। `/tmp` ephemeral — নতুন session-এ আবার করতে হবে (command README-তে আছে)।
- ffprobe নেই: `ffmpeg -i file 2>&1 | grep Duration` ব্যবহার করুন।

---

## 🔜 NEXT ACTIONS (সর্বশেষ state থেকে শুরু করুন)

1. ⏳ **ইউজারের verdict** অপেক্ষায়: দুই video দেখে কোনটা ভালো + কী improve হবে (color/motion/character)।
2. ⏳ **GitHub Actions render workflow** বানানো — ইউজার approve করেছেন, free। Push করলেই GitHub-এ render → artifact/release।
3. ⏳ চূড়ান্ত **skill file** (`SKILL-*.md`) — verdict-এর পরে, যেন বারবার video বানানো যায়।
4. ✅ **প্রতিটা session শেষে:** এই ফাইলে নতুন Session entry যোগ করুন (mind map update সহ) + README status + commit + push।
