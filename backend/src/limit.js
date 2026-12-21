// Chặn đoán mật khẩu: mỗi địa chỉ chỉ được thử sai vài lần trong một khoảng thời gian
export function limiter({ max = 5, windowMs = 10 * 60 * 1000 } = {}) {
  const hits = new Map()
  const fresh = (key, now) => {
    const h = hits.get(key)
    return h && now - h.start < windowMs ? h : null
  }
  return {
    blocked(key, now = Date.now()) {
      const h = fresh(key, now)
      return h && h.count >= max ? Math.ceil((h.start + windowMs - now) / 1000) : 0
    },
    fail(key, now = Date.now()) {
      const h = fresh(key, now) || { start: now, count: 0 }
      h.count++
      hits.set(key, h)
      if (hits.size > 10000) for (const [k, v] of hits) if (now - v.start >= windowMs) hits.delete(k)
    },
    reset(key) { hits.delete(key) },
  }
}
