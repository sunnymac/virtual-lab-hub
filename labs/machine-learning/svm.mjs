// Two-variable dual coordinate ascent (SMO). Keep the fitted scores cached.
export function svm(data, steps, C, kernel, gamma = 0.5, degree = 2) {
  const y = data.map((p) => (p[2] ? 1 : -1))
  function K([x, z], [u, v]) {
    if (kernel === 'rbf') return Math.exp(-gamma * ((x - u) ** 2 + (z - v) ** 2))
    return kernel === 'polynomial' ? (gamma * (x * u + z * v) + 1) ** degree : x * u + z * v
  }
  const gram = data.map((p) => data.map((q) => K(p, q)))
  const a = y.map(() => 0),
    f = y.map(() => 0)
  let b = 0,
    passes = 0,
    iterations = 0
  for (; passes < 5 && iterations < steps; iterations++) {
    let changed = 0
    for (let i = 0; i < a.length; i++) {
      const ei = f[i] - y[i]
      if (!((ei * y[i] < -0.0001 && a[i] < C) || (ei * y[i] > 0.0001 && a[i] > 0))) continue
      const candidates = a
        .map((_, j) => j)
        .sort((j, k) => Math.abs(ei - f[k] + y[k]) - Math.abs(ei - f[j] + y[j]))
      for (const j of candidates) {
        if (j === i) continue
        const same = y[i] === y[j],
          ej = f[j] - y[j]
        const L = Math.max(0, same ? a[i] + a[j] - C : a[j] - a[i])
        const H = Math.min(C, same ? a[i] + a[j] : C + a[j] - a[i])
        if (H <= L) continue
        const curvature = Math.max(1e-12, gram[i][i] + gram[j][j] - 2 * gram[i][j])
        const dj = Math.min(H, Math.max(L, a[j] + (y[j] * (ei - ej)) / curvature)) - a[j]
        if (Math.abs(dj) < 1e-10) continue
        const di = -y[i] * y[j] * dj
        a[i] += di
        a[j] += dj
        const delta = (k) => di * y[i] * gram[i][k] + dj * y[j] * gram[j][k]
        const bi = -ei - delta(i),
          bj = -ej - delta(j)
        const free = (k) => a[k] > 1e-9 && a[k] < C - 1e-9
        const db = free(i) ? bi : free(j) ? bj : (bi + bj) / 2
        b += db
        for (let k = 0; k < f.length; k++) f[k] += delta(k) + db
        changed++
        break
      }
    }
    passes = changed ? 0 : passes + 1
  }
  const ids = a.map((_, i) => i).filter((i) => a[i] > 1e-9)
  const score = (x, z) => ids.reduce((s, i) => s + a[i] * y[i] * K([x, z], data[i]), b)
  return { score, support: ids.map((i) => data[i]), a, b, iterations, converged: passes >= 5 }
}
