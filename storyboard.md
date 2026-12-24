# Storyboard — Aladdin & Genie (30s)

**Audio:** `audio/aladdin_genie_30s.mp3` (30.04 s, voice-00 = Aladdin, voice-01 = Genie)
**Rules:** 100% code-based visuals (SVG/CSS/Canvas components). **No AI-generated images — ever.**
**Character consistency:** each character is ONE reusable code component; face is drawn from the same fixed SVG path set in every scene → face can never change between shots.
**Renders:** two separate versions — `remotion/` and `cpp/` — same storyboard, same audio.

## Timeline (matches audio exactly)

| # | Time | Speaker | Audio line | Visual |
|---|------|---------|-----------|--------|
| 1 | 0.00–4.67 s | Aladdin | "জিনি, তুমি কি সত্যিই সব উইশ পূরণ করতে পারো?" | **Night desert, magic lamp on dune.** Aladdin (left, 3/4 view) kneels and picks up the lamp. Warm lamp-glow gradient. Camera: slow push-in. |
| 2 | 4.67–9.87 s | Genie | "সত্যি কথা! তিনটা উইশ — বলো কী চাও, আমার মালিক!" | **Genie bursts out** — swirl of geometric smoke rings (circles/arcs, code-drawn), Genie lands big, arms crossed, grinning. Two-shot: Genie right, towering. Sparkle particles (tiny diamonds). |
| 3 | 9.87–14.51 s | Aladdin | "আমার প্রথম উইশ — আমাকে দাও জাদুর ফ্লাইং কার্পেট!" | **Close-up Aladdin** — same face component, excited expression (mouth open state). He points up. Cut to Genie listening, one brow raised. |
| 4 | 14.51–20.35 s | Genie | "হা হা! উইশ পূরণ! এই নাও কার্পেট, উড়ে বেড়াও আকাশে!" | **Wish granted** — Genie snaps fingers → magic burst (radial lines + expanding ring), flying carpet unrolls from nothing (scale/rotate spring), pattern drawn from repeating SVG motifs. Gold light sweep. |
| 5 | 20.35–24.51 s | Aladdin | "সুন্দর! চলো জিনি, তারাদের কাছে উড়ি!" | Both hop onto carpet. Wide shot: carpet lifts off dune, sand dots scatter. |
| 6 | 24.51–30.04 s | Genie | "হাহা, ধরো আমাকে — উড়ছি মেঘের ওপারে!" | **Flying finale** — carpet climbs through parallax cloud layers (3 depth planes), toward a crescent moon and stars. Lateral tracking, carpet sways. Final frame: silhouette of both against the moon, gentle fade at 30 s. |

## Shot rhythm
- Hard cuts only (no fancy transitions) — 5 shots in 30 s ≈ 6 s/shot, with 1 internal camera move per shot (push-in / parallax / tracking).
- Every shot reuses the SAME `Aladdin` and `Genie` components → guaranteed face consistency.

## Scene constants (shared by both renders)
- **Palette:** night sky `#1B1C2F` → `#2A2238`, sand `#E8C766` / `#C9A24B`, lamp & magic gold `#F5D76E`, Genie blue `#4A9FE0` / `#2E6FB7`, carpet crimson `#B33A3F` with gold trim, cloud `#C5DAE9`.
- **Format:** 1920×1080, 24 fps, 720 frames, audio muxed from `audio/aladdin_genie_30s.mp3`.
- **No AI images:** all art = vector shapes in code.
