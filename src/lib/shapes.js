// Small deterministic helpers for organic SVG shapes.

function rng(seed) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

const f = (n) => n.toFixed(1)

/** Smooth irregular closed blob (Catmull-Rom → cubic Bézier). */
export function blob(cx, cy, r, seed, { points = 9, vary = 0.2, squash = 0.86 } = {}) {
  const rand = rng(seed)
  const pts = Array.from({ length: points }, (_, i) => {
    const a = (i / points) * Math.PI * 2
    const rr = r * (1 - vary / 2 + rand() * vary)
    return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * squash]
  })
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 0; i < points; i++) {
    const p0 = pts[(i - 1 + points) % points]
    const p1 = pts[i]
    const p2 = pts[(i + 1) % points]
    const p3 = pts[(i + 2) % points]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`
  }
  return d + 'Z'
}

/** Archimedean spiral path, used for the swirl in the vessel. */
export function spiral(cx, cy, turns = 3.2, maxR = 200, steps = 160) {
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const a = t * turns * Math.PI * 2
    const r = 14 + t * maxR
    d += `${i ? 'L' : 'M'}${f(cx + Math.cos(a) * r)} ${f(cy + Math.sin(a) * r)}`
  }
  return d
}
