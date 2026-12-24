// aladdin30_cpp — pure C++ software rasterizer, same storyboard as the Remotion version.
// 100% code-drawn shapes (no AI images). Outputs PPM frames on stdout -> pipe to ffmpeg.
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstring>
#include <utility>
#include <vector>

const int W = 1920, H = 1080, FPS = 24, TOTAL = 720;
uint8_t* fb = new uint8_t[(size_t)H * W * 3];

struct Col { uint8_t r, g, b; };

// ---- global camera transform (push-ins) ----
float g_s = 1.f, g_cx = W / 2.f, g_cy = H / 2.f;
inline float TX(float x) { return g_cx + (x - g_cx) * g_s; }
inline float TY(float y) { return g_cy + (y - g_cy) * g_s; }

inline void setPx(int x, int y, Col c, float a = 1.f) {
    if (x < 0 || x >= W || y < 0 || y >= H || a <= 0.f) return;
    uint8_t* p = fb + ((size_t)y * W + x) * 3;
    if (a >= 1.f) { p[0] = c.r; p[1] = c.g; p[2] = c.b; }
    else {
        p[0] = (uint8_t)(p[0] + (c.r - p[0]) * a);
        p[1] = (uint8_t)(p[1] + (c.g - p[1]) * a);
        p[2] = (uint8_t)(p[2] + (c.b - p[2]) * a);
    }
}

void vgrad(Col a, Col b) {
    for (int y = 0; y < H; y++) {
        float t = y / (float)(H - 1);
        Col c{ (uint8_t)(a.r + (b.r - a.r) * t), (uint8_t)(a.g + (b.g - a.g) * t), (uint8_t)(a.b + (b.b - a.b) * t) };
        uint8_t* row = fb + (size_t)y * W * 3;
        for (int x = 0; x < W; x++) { row[x * 3] = c.r; row[x * 3 + 1] = c.g; row[x * 3 + 2] = c.b; }
    }
}

void fillEllipse(float cx, float cy, float rx, float ry, Col c, float a = 1.f) {
    cx = TX(cx); cy = TY(cy); rx *= g_s; ry *= g_s;
    int x0 = (int)(cx - rx), x1 = (int)(cx + rx) + 1, y0 = (int)(cy - ry), y1 = (int)(cy + ry) + 1;
    for (int y = std::max(0, y0); y < std::min(H, y1); y++)
        for (int x = std::max(0, x0); x < std::min(W, x1); x++) {
            float dx = (x + 0.5f - cx) / rx, dy = (y + 0.5f - cy) / ry;
            if (dx * dx + dy * dy <= 1.f) setPx(x, y, c, a);
        }
}

void ring(float cx, float cy, float r, float w, Col c, float a = 1.f) {
    cx = TX(cx); cy = TY(cy); r *= g_s; w *= g_s;
    int x0 = (int)(cx - r - w), x1 = (int)(cx + r + w) + 1, y0 = (int)(cy - r - w), y1 = (int)(cy + r + w) + 1;
    for (int y = std::max(0, y0); y < std::min(H, y1); y++)
        for (int x = std::max(0, x0); x < std::min(W, x1); x++) {
            float dx = x + 0.5f - cx, dy = y + 0.5f - cy;
            float d = std::sqrt(dx * dx + dy * dy);
            if (std::fabs(d - r) <= w * 0.5f) setPx(x, y, c, a);
        }
}

void fillPoly(std::vector<std::pair<float, float>> p, Col c, float a = 1.f) {
    int n = (int)p.size();
    for (auto& q : p) { q.first = TX(q.first); q.second = TY(q.second); }
    float mn = 1e9f, mx = -1e9f;
    for (auto& q : p) { mn = std::min(mn, q.second); mx = std::max(mx, q.second); }
    int y0 = std::max(0, (int)mn), y1 = std::min(H - 1, (int)mx + 1);
    std::vector<float> xs;
    for (int y = y0; y <= y1; y++) {
        float yc = y + 0.5f; xs.clear();
        for (int i = 0; i < n; i++) {
            float x1 = p[i].first, y1v = p[i].second, x2 = p[(i + 1) % n].first, y2 = p[(i + 1) % n].second;
            if ((y1v <= yc && y2 > yc) || (y2 <= yc && y1v > yc))
                xs.push_back(x1 + (yc - y1v) / (y2 - y1v) * (x2 - x1));
        }
        std::sort(xs.begin(), xs.end());
        for (size_t i = 0; i + 1 < xs.size(); i += 2) {
            int xa = std::max(0, (int)std::ceil(xs[i] - 0.5f)), xb = std::min(W - 1, (int)(xs[i + 1] - 0.5f));
            for (int x = xa; x <= xb; x++) setPx(x, y, c, a);
        }
    }
}

void lineW(float x0, float y0, float x1, float y1, float w, Col c, float a = 1.f) {
    x0 = TX(x0); y0 = TY(y0); x1 = TX(x1); y1 = TY(y1); w *= g_s;
    int xa = (int)(std::min(x0, x1) - w), xb = (int)(std::max(x0, x1) + w) + 1;
    int ya = (int)(std::min(y0, y1) - w), yb = (int)(std::max(y0, y1) + w) + 1;
    float vx = x1 - x0, vy = y1 - y0, L2 = vx * vx + vy * vy + 1e-6f, hw = w * 0.5f;
    for (int y = std::max(0, ya); y < std::min(H, yb); y++)
        for (int x = std::max(0, xa); x < std::min(W, xb); x++) {
            float px = x + 0.5f - x0, py = y + 0.5f - y0;
            float t = std::max(0.f, std::min(1.f, (px * vx + py * vy) / L2));
            float dx = px - t * vx, dy = py - t * vy;
            if (dx * dx + dy * dy <= hw * hw) setPx(x, y, c, a);
        }
}

// deterministic pseudo-random
float rnd(int i) {
    uint32_t x = (uint32_t)i * 2654435761u; x ^= x >> 16; x *= 2246822519u; x ^= x >> 13;
    return (x & 0xFFFFFF) / (float)0xFFFFFF;
}

// ---- palette ----
constexpr Col SKYA{ 20,21,42 }, SKYB{ 42,34,56 }, SKY3A{ 27,28,47 }, SKY3B{ 51,40,74 },
              SKY6A{ 16,18,38 }, SKY6B{ 42,34,56 }, SAND{ 201,162,75 }, SAND2{ 168,132,47 },
              SKIN{ 232,185,141 }, SKIN2{ 201,152,102 }, VEST{ 107,63,160 }, CREAM{ 242,228,201 },
              HAIR{ 23,23,23 }, WHITE{ 255,255,255 }, MOUTHD{ 94,43,43 }, MOUTHL{ 138,75,58 },
              BLUE{ 74,159,224 }, BLUE2{ 111,180,236 }, BLUED{ 30,78,122 }, MOUTHGB{ 23,58,87 },
              NOSEB{ 58,127,184 }, GOLD{ 245,215,110 }, GOLD2{ 232,199,102 }, RED{ 179,58,63 },
              CLOUD{ 220,235,247 }, CYAN{ 127,232,216 }, STAR{ 255,247,221 };

float lerp(float a, float b, float t) { return a + (b - a) * t; }
float clamp01(float t) { return std::max(0.f, std::min(1.f, t)); }
float easeOutBack(float x) { float c1 = 1.70158f, c3 = c1 + 1; float p = x - 1; return 1 + c3 * p * p * p + c1 * p * p; }
float talk(int f) { return (f % 8 < 4) ? 1.f : 0.f; }  // 1 = mouth open

// ================= characters (identical face every scene) =================
void aladdin(float x, float y, float s, int mouth /*0 closed,1 open,2 grin*/) {
    auto P = [&](float px, float py) { return std::make_pair(x + px * s, y + py * s); };
    auto E = [&](float px, float py, float rx, float ry, Col c, float a = 1.f) { fillEllipse(x + px * s, y + py * s, rx * s, ry * s, c, a); };
    auto L = [&](float a1, float b1, float a2, float b2, float w, Col c) { lineW(x + a1 * s, y + b1 * s, x + a2 * s, y + b2 * s, w * s, c); };
    // pants, vest, sash
    fillPoly({ P(155,430),P(250,430),P(256,520),P(205,520),P(200,468),P(195,520),P(144,520) }, CREAM);
    fillPoly({ P(150,345),P(200,315),P(250,345),P(262,445),P(200,470),P(138,445) }, VEST);
    fillPoly({ P(192,330),P(208,330),P(210,402),P(190,402) }, CREAM);
    L(155,352,132,442,26,SKIN); L(245,352,268,442,26,SKIN);
    // FIXED face
    E(200,215,74,82,HAIR);              // hair mass
    E(200,232,68,74,SKIN);              // face
    E(130,238,12,18,SKIN); E(270,238,12,18,SKIN);  // ears
    E(200,172,70,32,HAIR);              // bangs
    E(175,232,14,16,WHITE); E(225,232,14,16,WHITE);
    E(177,234,7,7,HAIR); E(227,234,7,7,HAIR);
    L(160,210,190,208,6,HAIR); L(210,208,240,210,6,HAIR);
    L(200,244,196,266,5,SKIN2);
    if (mouth == 0) { L(183,286,200,293,6,MOUTHL); L(200,293,217,286,6,MOUTHL); }
    else if (mouth == 1) E(200,289,17,13,MOUTHD);
    else { E(200,296,28,17,MOUTHD); fillPoly({ P(170,279),P(230,279),P(230,297),P(170,297) }, SKIN); }
}

void genie(float x, float y, float s, int mouth /*0 closed,1 open,2 grin*/) {
    auto E = [&](float px, float py, float rx, float ry, Col c, float a = 1.f) { fillEllipse(x + px * s, y + py * s, rx * s, ry * s, c, a); };
    auto L = [&](float a1, float b1, float a2, float b2, float w, Col c) { lineW(x + a1 * s, y + b1 * s, x + a2 * s, y + b2 * s, w * s, c); };
    auto P = [&](float px, float py) { return std::make_pair(x + px * s, y + py * s); };
    // tail, body, belly
    fillPoly({ P(150,470),P(200,545),P(262,485),P(305,515),P(345,498),P(300,562),P(200,564),P(112,552) }, BLUE);
    E(200,412,112,92,BLUE);
    E(200,430,72,54,BLUE2);
    L(132,375,92,492,36,BLUE); L(268,375,308,492,36,BLUE);
    E(94,492,21,21,GOLD); E(306,492,21,21,GOLD);
    // FIXED face
    E(200,222,78,84,BLUE);
    E(122,228,13,20,BLUE); E(278,228,13,20,BLUE);
    E(204,130,15,13,HAIR); L(204,144,206,162,10,HAIR);   // topknot
    E(172,216,16,18,WHITE); E(228,216,16,18,WHITE);
    E(174,218,8,8,HAIR); E(230,218,8,8,HAIR);
    L(153,191,191,190,7,HAIR); L(209,190,247,191,7,HAIR);
    L(200,232,196,258,6,NOSEB);
    fillPoly({ P(186,316),P(200,346),P(214,316) }, HAIR);
    if (mouth == 0) { L(170,292,200,301,7,BLUED); L(200,301,230,292,7,BLUED); }
    else if (mouth == 1) E(200,296,22,16,MOUTHGB);
    else { E(200,302,40,22,MOUTHGB); fillPoly({ P(158,280),P(242,280),P(242,303),P(158,303) }, BLUE); }
}

void carpet(float x, float y, float s, float rotDeg) {
    float r = rotDeg * (float)M_PI / 180.f, cr = std::cos(r), sr = std::sin(r);
    auto T = [&](float px, float py) {
        float rx = px * cr - py * sr, ry = px * sr + py * cr;
        return std::make_pair(x + rx * s, y + ry * s);
    };
    std::vector<std::pair<float, float>> outer = { T(-240,-66),T(240,-66),T(264,0),T(240,66),T(-240,66),T(-264,0) };
    fillPoly(outer, GOLD);
    std::vector<std::pair<float, float>> inner;
    for (auto& q : outer) inner.push_back(T((q.first - x) / s * 0.93f, (q.second - y) / s * 0.88f));
    fillPoly(inner, RED);
    for (float dx : { -150.f, -75.f, 0.f, 75.f, 150.f })
        fillPoly({ T(dx,-20),T(dx+17,0),T(dx,20),T(dx-17,0) }, GOLD);
    lineW(x - 264 * s * cr, y - 264 * s * sr, x - (264 + 26) * s * cr, y - (264 + 26) * s * sr, 6 * s, GOLD);
    lineW(x + 264 * s * cr, y + 264 * s * sr, x + (264 + 26) * s * cr, y + (264 + 26) * s * sr, 6 * s, GOLD);
}

void cloud(float x, float y, float s, float a) {
    fillEllipse(x, y, 120 * s, 46 * s, CLOUD, a);
    fillEllipse(x - 70 * s, y + 14 * s, 80 * s, 34 * s, CLOUD, a);
    fillEllipse(x + 80 * s, y + 16 * s, 90 * s, 36 * s, CLOUD, a);
    fillEllipse(x + 10 * s, y - 30 * s, 70 * s, 36 * s, { 238,246,252 }, a);
}

void dune(int yTop) {
    std::vector<std::pair<float, float>> p;
    for (int i = 0; i <= 40; i++) {
        float t = i / 40.f, x = t * W;
        // quadratic-ish wave
        float y = yTop + 60 - 110 * std::sin(t * 3.14159f) + 25 * std::sin(t * 6.28f + 1.f);
        p.push_back({ x, y });
    }
    p.push_back({ (float)W, (float)H + 10 }); p.push_back({ 0.f, (float)H + 10 });
    fillPoly(p, SAND);
    std::vector<std::pair<float, float>> p2;
    for (int i = 0; i <= 40; i++) {
        float t = i / 40.f, x = t * W;
        float y = yTop + 140 - 60 * std::sin(t * 3.14159f + 0.6f);
        p2.push_back({ x, y });
    }
    p2.push_back({ (float)W, (float)H + 10 }); p2.push_back({ 0.f, (float)H + 10 });
    fillPoly(p2, SAND2);
}

void stars(int n, int f, int seedOff) {
    for (int i = 0; i < n; i++) {
        float x = rnd(seedOff + i * 3) * W, y = rnd(seedOff + i * 3 + 1) * 640;
        float r = rnd(seedOff + i * 3 + 2) * 2 + 0.6f;
        float tw = 0.5f + 0.5f * std::sin(f / (9.f + rnd(seedOff + 500 + i) * 14.f) + i);
        fillEllipse(x, y, r, r, STAR, 0.25f + tw * 0.6f);
    }
}

void lamp(float x, float y, float s, float glow) {
    fillEllipse(x, y - 10, 150 * s, 150 * s, GOLD, glow * 0.20f);
    fillEllipse(x, y - 10, 105 * s, 105 * s, GOLD, glow * 0.22f);
    fillEllipse(x, y - 10, 65 * s, 65 * s, GOLD, glow * 0.25f);
    fillEllipse(x, y + 30 * s, 78 * s, 42 * s, GOLD);
    fillEllipse(x, y + 22 * s, 60 * s, 30 * s, GOLD2);
    fillPoly({ {x + 70 * s, y + 20 * s},{x + 130 * s, y - 28 * s},{x + 112 * s, y - 14 * s},{x + 78 * s, y + 4 * s} }, GOLD);
    fillEllipse(x, y - 16 * s, 14 * s, 11 * s, { 201,162,75 });
    fillEllipse(x, y + 66 * s, 86 * s, 14 * s, { 138,106,32 }, 0.5f);
}

void sparkleStar(float x, float y, float s, Col c, float a) {
    fillPoly({ {x, y - s},{x + s * 0.35f, y - s * 0.35f},{x + s, y},{x + s * 0.35f, y + s * 0.35f},
               {x, y + s},{x - s * 0.35f, y + s * 0.35f},{x - s, y},{x - s * 0.35f, y - s * 0.35f} }, c, a);
}

// ================= scenes =================
void scene1(int f) {
    vgrad(SKYA, SKYB); stars(70, f, 0);
    float push = lerp(1.f, 1.07f, f / 112.f);
    g_s = push; g_cx = W / 2.f; g_cy = H / 2.f;
    dune(860);
    lamp(1330, 845, 1.1f, 0.55f + 0.25f * std::sin(f / 6.f));
    aladdin(430, 420, 0.95f, talk(f) > 0.5f ? 1 : 0);
    g_s = 1.f;
}

void scene2(int f) {
    vgrad(SKYA, SKYB); stars(70, f, 0); dune(860);
    if (f < 46) for (int i = 0; i < 6; i++) {
        float p = clamp01((f - i * 5) / 34.f);
        if (p <= 0.f || p >= 1.f) continue;
        ring(1340, 520, 40 + p * (240 + i * 60), 14 - i * 1.5f, CYAN, (1 - p) * 0.8f);
    }
    aladdin(370, 445, 0.55f, f < 118 ? 0 : 2);
    float p = clamp01((f - 8) / 22.f);
    float gs = 0.15f + 1.0f * easeOutBack(p);
    genie(1060, 140, gs, f < 118 ? (talk(f) > 0.5f ? 1 : 0) : 2);
    for (int i = 0; i < 10; i++) {
        float a = i / 10.f * 6.28318f + f / 24.f;
        float rr = 300 + 60 * std::sin(f / 8.f + i);
        float op = std::max(0.f, std::sin(f / 6.f + i * 1.3f)) * (f < 60 ? 1.f : 0.4f);
        sparkleStar(1340 + std::cos(a) * rr, 430 + std::sin(a) * rr * 0.7f, 14, GOLD, op);
    }
}

void scene3(int f) {
    vgrad(SKY3A, SKY3B); stars(70, f, 0);
    float bounce = std::sin(f / 7.f) * 8;
    g_s = lerp(1.f, 1.05f, f / 111.f);
    aladdin(505, -10 + bounce, 1.9f, talk(f) > 0.5f ? 1 : 0);
    float px[7] = { 560,900,1180,640,1100,860,1300 }, py[7] = { 160,120,260,520,560,80,420 };
    for (int i = 0; i < 7; i++) {
        float op = std::max(0.f, std::sin(f / 5.f + i * 1.7f));
        sparkleStar(px[i], py[i], 12, GOLD, op * 0.9f);
    }
    g_s = 1.f;
    dune(980);
}

void scene4(int f) {
    vgrad(SKYA, SKYB); stars(70, f, 0); dune(860);
    aladdin(330, 450, 0.55f, 2);
    genie(1180, 130, 1.1f, talk(f) > 0.5f ? 1 : 0);
    if (f >= 30) {
        float b = clamp01((f - 30) / 40.f);
        float op = clamp01((f - 30) / 8.f) * (1 - clamp01((f - 38) / 32.f));
        ring(820, 520, b * 460, 16 * (1 - b) + 4, GOLD, op);
        ring(820, 520, b * 300, 10 * (1 - b) + 3, CYAN, op);
        for (int i = 0; i < 14; i++) {
            float a = i / 14.f * 6.28318f;
            float l0 = 90 + b * 60, l1 = l0 + b * 240;
            lineW(820 + std::cos(a) * l0, 520 + std::sin(a) * l0,
                  820 + std::cos(a) * l1, 520 + std::sin(a) * l1, 8, GOLD, op);
        }
    }
    if (f >= 45) {
        float p = clamp01((f - 45) / 25.f);
        float cs = easeOutBack(p), rot = lerp(-28, -4, p);
        carpet(760, 640, std::max(0.f, cs), rot);
    }
    if (f >= 60) for (int i = 0; i < 8; i++) {
        float op = std::max(0.f, std::sin(f / 6.f + i));
        float a = i * 0.9f + f / 30.f;
        fillEllipse(760 + std::cos(a) * (330 + (i % 3) * 40), 640 + std::sin(a) * 150, 6 + (i % 3) * 3, 6 + (i % 3) * 3, GOLD, op);
    }
}

void scene5(int f) {
    vgrad(SKYA, SKYB); stars(70, f, 0); dune(880);
    if (f > 8) {
        float p = std::min(1.f, (f - 8) / 60.f);
        for (int i = 0; i < 16; i++) {
            float dir = rnd(700 + i) > 0.5f ? 1.f : -1.f;
            float sx = 760 + (rnd(800 + i) - 0.5f) * 500;
            fillEllipse(sx + dir * p * (120 + rnd(900 + i) * 220),
                        900 - p * (60 + rnd(1000 + i) * 260),
                        4 + rnd(1100 + i) * 6, 4 + rnd(1100 + i) * 6, GOLD2, 1 - p);
        }
    }
    float cy = lerp(780, 420, clamp01(f / 100.f));
    float tilt = lerp(-6, 0, clamp01(f / 30.f));
    carpet(960, cy, 1.f, tilt);
    aladdin(800, cy - 296, 0.55f, 2);
    genie(1060, cy - 347, 0.6f, 2);
}

void scene6(int f) {
    vgrad(SKY6A, SKY6B); stars(90, f, 2000);
    // crescent moon (gold disc minus offset disc)
    {
        float cx = 1580, cy = 190, r = 110, ox = 1625, oy = 165, or_ = 102;
        int x0 = (int)(cx - r), x1 = (int)(cx + r), y0 = (int)(cy - r), y1 = (int)(cy + r);
        for (int y = std::max(0, y0); y < std::min(H, y1); y++)
            for (int x = std::max(0, x0); x < std::min(W, x1); x++) {
                float dx = x - cx, dy = y - cy, dx2 = x - ox, dy2 = y - oy;
                if (dx * dx + dy * dy <= r * r && dx2 * dx2 + dy2 * dy2 > or_ * or_) setPx(x, y, GOLD);
            }
    }
    float span = W + 700.f;
    auto layer = [&](float speed, float y, float s, float a, int sd) {
        for (int i = 0; i < 4; i++) {
            float x = std::fmod(i * 560.f - f * speed, span); if (x < 0) x += span; x -= 350;
            cloud(x, y + rnd(sd + i) * 70, s, a);
        }
    };
    layer(1.1f, 300, 0.7f, 0.55f, 3000);           // far
    float cx = lerp(420, 1420, clamp01(f / 132.f));
    float cy = lerp(840, 300, clamp01(f / 132.f)) + std::sin(f / 11.f) * 22;
    float rot = std::sin(f / 11.f) * 5;
    // flying duo
    float cr = std::cos(rot * 3.14159f / 180), sr = std::sin(rot * 3.14159f / 180);
    auto FP = [&](float px, float py) { return std::make_pair(cx + (px * cr - py * sr) * 1.f, cy + (px * sr + py * cr) * 1.f); };
    (void)FP;
    carpet(cx, cy, 0.78f, rot);
    // characters ride the carpet (positions relative to carpet center, rotate with it)
    auto onC = [&](float px, float py) {
        float rx = px * cr - py * sr, ry = px * sr + py * cr;
        return std::make_pair(cx + rx, cy + ry);
    };
    auto a0 = onC(-160, -265); aladdin(a0.first, a0.second, 0.5f, talk(f) > 0.5f ? 1 : 0);
    auto g0 = onC(90, -320);    genie(g0.first, g0.second, 0.55f, talk(f + 3) > 0.5f ? 1 : 0);
    layer(1.8f, 520, 0.95f, 0.75f, 4000);          // mid
    layer(2.6f, 720, 1.25f, 0.95f, 5000);          // near
}

int main() {
    std::vector<uint8_t> hdr;
    const char* h = "P6\n1920 1080\n255\n";
    for (const char* c = h; *c; c++) hdr.push_back((uint8_t)*c);
    for (int f = 0; f < TOTAL; f++) {
        g_s = 1.f; g_cx = W / 2.f; g_cy = H / 2.f;
        if (f < 112) scene1(f);
        else if (f < 237) scene2(f - 112);
        else if (f < 348) scene3(f - 237);
        else if (f < 488) scene4(f - 348);
        else if (f < 588) scene5(f - 488);
        else scene6(f - 588);
        if (f >= 708) {  // fade to black
            float a = (f - 708) / 12.f;
            for (size_t i = 0; i < (size_t)H * W * 3; i++) fb[i] = (uint8_t)(fb[i] * (1 - a));
        }
        fwrite(hdr.data(), 1, hdr.size(), stdout);
        fwrite(fb, 1, (size_t)H * W * 3, stdout);
    }
    return 0;
}
