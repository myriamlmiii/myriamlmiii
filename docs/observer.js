// From myriamlmiii/the-observer, lib/{world,rng,entropy,physics}.js.
// Scoped together for a static, dependency-free build.
const observer = (()=>{
/** Canonical simulation space (must match physics + universe spawn). */
const WORLD = {
  W: 1200,
  H: 720,
};

function worldCenter(world = WORLD) {
  return { cx: world.W / 2, cy: world.H / 2 };
}

function clampToWorld(x, y, margin = 20, world = WORLD) {
  return {
    x: Math.max(margin, Math.min(world.W - margin, x)),
    y: Math.max(margin, Math.min(world.H - margin, y)),
  };
}

/** Deterministic RNG (Mulberry32). No Math.random — safe for seeded sims / replay. */
function mulberry32(a) {
  return function rng() {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createRng(seed) {
  const n = typeof seed === "number" ? seed >>> 0 : hashString(String(seed));
  return mulberry32(n);
}

function hashString(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function randRange(rng, min, max) {
  return min + rng() * (max - min);
}

function shannonEntropy(values, bins = 20) {
  if (!values || values.length === 0) return 0;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const counts = Array(bins).fill(0);

  for (const v of values) {
    const index = Math.min(
      bins - 1,
      Math.max(0, Math.floor(((v - min) / span) * bins))
    );
    counts[index]++;
  }

  let entropy = 0;
  for (const count of counts) {
    if (count === 0) continue;
    const p = count / values.length;
    entropy -= p * Math.log2(p);
  }

  return entropy / Math.log2(bins);
}



const { W, H } = WORLD;
const CX = W / 2;
const CY = H / 2;
const entropyRng = createRng("physics:entropy");

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function physicsStep(bodies, settings) {
  const { gravity, entropy, mode, blackHoles = [], timeScale = 1 } = settings;
  const next = bodies.map((b) => ({ ...b }));

  for (const a of next) {
    if (a.fixed) continue;

    let ax = 0;
    let ay = 0;

    for (const b of next) {
      if (a.id === b.id) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d2 = dx * dx + dy * dy + 160;
      const d = Math.sqrt(d2);
      const force = (gravity * b.mass) / d2;
      ax += (dx / d) * force * 0.1;
      ay += (dy / d) * force * 0.1;
    }

    for (const hole of blackHoles) {
      const dx = hole.x - a.x;
      const dy = hole.y - a.y;
      const d2 = dx * dx + dy * dy + 30;
      const d = Math.sqrt(d2);
      const force = hole.power / d2;
      ax += (dx / d) * force;
      ay += (dy / d) * force;
    }

    if (mode === "swarm") {
      ax += (CX - a.x) * 0.0007;
      ay += (CY - a.y) * 0.0007;
      const curl = Math.atan2(CY - a.y, CX - a.x) + Math.PI / 2;
      ax += Math.cos(curl) * 0.018;
      ay += Math.sin(curl) * 0.018;
    }

    if (mode === "chaos") {
      ax += Math.sin(a.y * 0.015) * 0.035;
      ay += Math.cos(a.x * 0.015) * 0.035;
    }

    a.vx = (a.vx + ax * timeScale + (entropyRng() - 0.5) * entropy * 0.035) * 0.998;
    a.vy = (a.vy + ay * timeScale + (entropyRng() - 0.5) * entropy * 0.035) * 0.998;

    a.x += a.vx * timeScale;
    a.y += a.vy * timeScale;

    if (a.x < 20 || a.x > W - 20) a.vx *= -0.92;
    if (a.y < 20 || a.y > H - 20) a.vy *= -0.92;

    a.x = clamp(a.x, 20, W - 20);
    a.y = clamp(a.y, 20, H - 20);
  }

  return next;
}

return { physicsStep, shannonEntropy };
})();
