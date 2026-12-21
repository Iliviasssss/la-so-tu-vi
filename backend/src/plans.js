// Các gói VIP. Giá chưa chốt, sửa ở đây rồi khởi động lại máy chủ.
export const PLANS = [
  { key: 'thang', name: 'VIP 30 ngày', amount: 49000, days: 30 },
  { key: 'nam', name: 'VIP 1 năm', amount: 129000, days: 365 },
]
export const planOf = (key) => PLANS.find((p) => p.key === key)
