# 🎬 Style Skill — 2D Cartoon Animation Skill (Code-Based)

> **মূল লক্ষ্য:** একটা reusable "animation style skill" বানানো, যে skill দিয়ে বারবার 2D কার্টুন animated video বানানো যাবে — পুরোপুরি code-based, **কোনো AI-generated image ছাড়া**।

---

## 🚀 নতুন agent হলে এখান থেকে শুরু করুন (পড়ার ক্রম)

1. **[`SESSION_LOG.md`](SESSION_LOG.md)** — 🗺️ Mind Map (২ মিনিটে পুরো চিত্র) + 📜 কালানুক্রমিক সব কথোপকথন/সিদ্ধান্ত/কাজের backup। **সবচেয়ে আগে এটা পড়ুন।**
2. এই README-র **HANDOFF** section — rules, environment commands, workflow।
3. `storyboard.md` + সর্বশেষ `renders/` দেখুন।

> ⚠️ **Standing rule:** প্রতিটা session শেষে `SESSION_LOG.md` + এই README status আপডেট করে commit+push করতে হবে — যাতে ইউজারের পরের AI agent কনটিনিউ করতে পারে।
> 💸 **সবকিছু FREE:** ইউজারের কোনো পেইড সেবা নেই — কোনো paid tool/agent subscription নয়।

---

## 📌 নতুন agent পড়ুন — এখান থেকে context নিন (HANDOFF)

আপনি যদি নতুন agent হয়ে এই repo-তে আসেন, তাহলে **এই section-টাই আপনার starting point**। এখানে পুরো কাজের ইতিহাস, ইউজারের চাহিদা, plan আর কোথায় থেমেছে — সব আছে।

### ইউজার কে ও কী চায় (chat context summary)
- ইউজার **বাংলায়** কথা বলেন। ছোট ছোট ধাপে কাজ করতে চান, প্রতিটা ধাপে **আগে ask করতে হবে** — নিজে থেকে বড় কিছু করবেন না। বেশি দেরি ধরবেন না (ইউজার অপেক্ষা পছন্দ করেন না)।
- চূড়ান্ত লক্ষ্য: **reusable skill** যেটা দিয়ে পরে বারবার animation video বানানো যাবে (skill file: structured markdown, frontmatter সহ — ধরা হয়েছে ভবিষ্যতে `SKILL-*.md` হিসেবে লেখা হবে)।
- **হার্ড রুল (কখনো ভঙ্গ নয়):**
  1. ❌ **কোনো AI-generated image ব্যবহার হবে না** — character, background, prop যা হোক। সবকিছু code (SVG / CSS / Canvas / C++ rasterizer) দিয়ে আঁকা।
  2. ✅ **সবকিছু এই repo-তে backup** — প্রতিটা ধাপের ফলাফল, audio, storyboard, render, এমনকি এই chat-এর সারসংক্ষেপও এখানে থাকবে। কোথাও হারাবে না।
  3. ✅ **প্রতিটা কাজ শেষে নিচের `📊 PROGRESS LOG`-এ entry যোগ করুন** এবং README এই branch-এ commit+push করুন — যাতে পরের agent সহজে continue করতে পারে।
  4. ✅ **Remotion আর C++ — দুইটা দিয়েই** কাজ হবে; কোনটা ভালো result দেয় সেটা ইউজার পরে choose করবেন।

### ✅ যেখানে কাজ থেমেছে (CURRENT STATUS — 2026-12-24)
1. **সম্পন্ন:** ৩০ সেকেন্ডের Aladdin & Genie dialogue audio (বাংলা, দুই voice), storyboard (৬ scene), Remotion + C++ দুইটা 1080p render — সব push হয়ে গেছে। Download: `renders/` ফোল্ডার এবং GitHub Release `aladdin-v1`।
2. **পরবর্তী ধাপ (ইউজার-এর অপেক্ষায়):**
   - ইউজার দুইটা video দেখে **কোনটা ভালো** বলবেন (Remotion vs C++) আর কী improve করতে হবে (color / motion / character design) — তারপর skill file চূড়ান্ত করা হবে।
   - **ইউজারের নির্দেশ: এরপর থেকে render GitHub-এই হবে** (স্থানীয় sandbox-এ নয়) — মানে **GitHub Actions workflow** দিয়ে push করলেই render হবে এবং mp4 repo-তে চলে আসবে। ⏳ এটা এখনো বানানো হয়নি — পরের agent এটা ইউজারকে confirm করে বানাবেন।
   - ভবিষ্যতে প্রতিটা task-এর report ও handoff এভাবেই README-তে রাখতে হবে।

### 🗺️ Repo map
| Path | কী |
|---|---|
| `README.md` | এই ফাইল — handoff + rules + progress log |
| `storyboard.md` | ৬-scene visual plan, audio timeline-এর সাথে frame-exact sync |
| `audio/` | আলাদা আলাদা dialogue line mp3 + চূড়ান্ত `aladdin_genie_30s.mp3` (30.04s) |
| `remotion/` | Remotion project (`src/characters.tsx` = fixed-face character components, `src/scenes.tsx` = ৬ scene) |
| `cpp/render.cpp` | নিজস্ব C++ software rasterizer — একই storyboard, PPM frame → ffmpeg pipe |
| `renders/` | চূড়ান্ত দুইটা mp4 (download-এর জন্য) |

### 🛠️ Environment notes (sandbox — প্রয়োজনে আবার setup করুন)
- Node v22, g++ 12, npm-এর access আছে। **apt কাজ করে না** (network blocked)। শুধু `github.com`, `registry.npmjs.org`, `pypi.org` reachable।
- **FFmpeg**: `/usr/local/bin/ffmpeg` (static build, ইনস্টল করা আছে; `ffprobe` নেই — duration বের করতে `ffmpeg -i file 2>&1 | grep Duration` ব্যবহার করুন)।
- **Remotion render**-এর জন্য Chrome লাগে; Google/Chrome host ব্লকড। যেভাবে করা হয়েছে:
  ```bash
  cd /tmp && npm install @sparticuz/chromium
  node -e "require('@sparticuz/chromium').default.executablePath().then(p=>console.log(p))"  # → /tmp/chromium
  # brotli libs extract: bin/{al2023,swiftshader,fonts}.tar.br → /tmp/{al2023,swiftshader,fonts}
  export LD_LIBRARY_PATH=/tmp/al2023/lib:/tmp/swiftshader/lib
  cd remotion && npx remotion render src/index.ts Aladdin30 out/aladdin30_remotion.mp4 \
    --browser-executable=/tmp/chromium --gl=swangle --codec h264 --crf 18
  ```
  ⚠️ `/tmp` ephemeral — নতুন session-এ আবার করতে হবে।
- **C++ render:**
  ```bash
  cd cpp && g++ -O2 -o render render.cpp -lm
  ./render | ffmpeg -y -f image2pipe -vcodec ppm -framerate 24 -i - \
    -i ../audio/aladdin_genie_30s.mp3 -c:v libx264 -preset medium -pix_fmt yuv420p -crf 18 -shortest out/aladdin30_cpp.mp4
  ```

### 🎙️ Voice note (গুরুত্বপূর্ণ)
এই session-এ ইউজার দুইটা voice select করেছেন audition দিয়ে: **voice-00 = Aladdin**, **voice-01 = Genie**। এই voice ID শুধু session-এর মধ্যে কাজ করে — **নতুন session-এ নতুন করে `add_voice` audition দিয়ে ইউজারকে দুইটা character-এর voice বেছে নিতে দিতে হবে** (একই dialogue line দিয়ে audition দিলে preview-ও হয়ে যায়)।

### 📋 Standard workflow (প্রতিটা নতুন video-এর জন্য)
1. **Dialogue script** লিখে ইউজারকে দেখান → approve নিন
2. **Voice audition** (`add_voice`, প্রতি character-এর জন্য একসাথে) → ইউজার থেকে vote
3. **Audio generate** (`generate_speech` per line) → ffmpeg concat দিয়ে চূড়ান্ত duration বানান
4. **Storyboard** `storyboard.md`-তে লিখুন (timeline table, scene description, palette)
5. **Render দুইটাই** — Remotion ও C++ (ভবিষ্যতে: GitHub Actions-এ)
6. **Repo-তে commit+push**, download link ইউজারকে দিন
7. **`📊 PROGRESS LOG`-এ entry লিখুন** এবং পরের ধাপের জন্য প্ল্যান লিখুন

---

## 📊 PROGRESS LOG (নতুন কাজ শেষে এখানে entry যোগ করুন — সর্বশেষ উপরে)

### 2026-12-24 — Session 1: Setup + First demo (Aladdin & Genie 30s)
- **করা হয়েছে:**
  - Environment: FFmpeg install (static, apt blocked হওয়ায় npm `@ffmpeg-installer/ffmpeg` থেকে binary নেওয়া), Node/g++ verify।
  - Voice audition: ইউজার voice-00 (Aladdin), voice-01 (Genie) select করেছেন। বাংলা dialogue — ৬ line, ~30s।
  - Audio: `audio/aladdin_genie_30s.mp3` (30.04s) — ৬টা আলাদা line + gap concat করে বানানো।
  - Storyboard: `storyboard.md` — ৬ scene, audio timeline-এর সাথে sync, palette + consistency rules।
  - Remotion project: SVG characters (face একবার লেখা → সব scene-এ একই face), ৬ scene, audio mux।
  - C++ rasterizer: `cpp/render.cpp` (ellipse/poly/line/alpha software rendering, একই storyboard)।
  - দুইটা render 1080p24fps → `renders/`, commit+push, GitHub Release `aladdin-v1`।
- **ইউজারের নতুন নির্দেশ:** এরপরের render গুলো GitHub-এই হবে (Actions workflow — pending)।
- **থেমে আছে:** ইউজার দুই video দেখে verdict + improvement notes দেবেন। তারপর skill file (`SKILL-*.md`) লেখা শুরু।

<details>
<summary><b>Chat context snapshot (Session 1)</b></summary>

- ইউজার: "একটা animation style skill বানাও যে দিয়ে বারবার animation video বানাবো; ছোট ছোট ধাপে, প্রতিটা ধাপে ask করো; সব backup repo-তে।"
- ইউজার: "Remotion আর C++ — দুইটা দিয়ে test করো, পরে কোনটা ভালো সেটা বেছে নেব। FFmpeg ইনস্টল করো।"
- ইউজার: "Skill = 2D কার্টুন, code-based, AI image কখনো নয় — prevent it."
- ইউজার: "৩০ সেকেন্ডের voice: Aladdin ও Genie কথা বলবে → উইশ পূরণ → flying carpet; face change হবে না (code-based); আগে voice option দাও, তারপর storyboard, তারপর দুইটা render, link দাও।"
- ইউজার: "এরপর থেকে render GitHub রিপোতেই হবে, লোকালি নয়। প্রতিটা কাজ শেষে report/README-তে লেখো কোথায় শেষ হলো — যাতে অন্য agent continue করতে পারে।"
</details>

---

## Rules quick-reference (সংক্ষেপে)
1. ❌ No AI-generated images — ever. সব code-drawn।
2. 🗣️ ইউজারকে প্রতিটা ধাপে ask করুন; বাংলায় কথা বলুন; ছোট ধাপে এগোন।
3. 💾 সবকিছু এই repo-তে commit করুন + progress log update করুন।
4. 🎬 Render: এখন থেকে GitHub-এ (Actions, free) — pending setup, ইউজার approve করেছেন।
5. 🧑 Character face একটাই source component থেকে আসবে — কোথাও আলাদা করে আঁকবেন না।
6. 📜 **প্রতিটা session শেষে `SESSION_LOG.md`-তে chronological entry + mind-map update করে push করুন** — নতুন agent এখান থেকে দ্রুত context নেবে।
7. 💸 **সব FREE** — কোনো paid agent/service/subscription নয় (ইউজারের নির্দেশ)। GitHub Copilot agents বাতিল।
