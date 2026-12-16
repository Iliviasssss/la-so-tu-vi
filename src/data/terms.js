// Vòng Tràng Sinh: [ý nghĩa giai đoạn, cách hiểu khi đóng ở một cung]
export const TRANG_SINH_INFO = {
  'Tràng Sinh': ['Như lúc mới sinh ra, khí bắt đầu lên.', 'có nền tốt để bắt đầu và phát triển lâu dài.'],
  'Mộc Dục': ['Như đứa trẻ được tắm rửa, còn non và dễ đổi thay.', 'hay thay đổi, dễ theo cảm xúc, cần thời gian để ổn định.'],
  'Quan Đới': ['Như lúc đội mũ, thắt đai để trưởng thành.', 'đang vào nếp, dần được công nhận.'],
  'Lâm Quan': ['Như lúc ra làm việc, tự đứng được.', 'có lực, chủ động được và dễ có kết quả.'],
  'Đế Vượng': ['Đỉnh cao của cả vòng, khí mạnh nhất.', 'ở thế mạnh nhất, nhưng nên giữ chừng mực vì sau đỉnh là lúc giảm.'],
  'Suy': ['Khí bắt đầu giảm sau lúc cực thịnh.', 'bớt sôi nổi, hợp giữ ổn định hơn là mở rộng.'],
  'Bệnh': ['Khí yếu đi, như người mệt cần nghỉ. Không có nghĩa là chắc chắn có bệnh.', 'dễ hao sức, nên đi chậm và chăm chút nhiều hơn.'],
  'Tử': ['Khí ngừng vận động, mọi thứ lắng xuống. Không phải điềm chết chóc.', 'trầm và kín, ít biến động, hợp việc cần suy nghĩ sâu.'],
  'Mộ': ['Khí được cất vào kho.', 'thiên về tích trữ và giữ kín, chậm bộc lộ ra ngoài.'],
  'Tuyệt': ['Khí cũ đã hết, khí mới chưa thành. Đây là điểm thấp nhất của vòng, cũng là chỗ chuyển sang vòng mới.', 'dễ đứt đoạn rồi làm lại từ đầu, hợp việc khép lại cái cũ.'],
  'Thai': ['Mầm mới vừa tượng hình.', 'mới có ý định hoặc manh mối, chưa rõ hình, cần kiên nhẫn.'],
  'Dưỡng': ['Mầm được nuôi lớn, sắp sang Tràng Sinh.', 'đang được vun đắp, tốt dần lên nếu chăm đều.'],
}

// Hình ảnh của từng nạp âm
export const NAP_AM_INFO = {
  'Hải Trung Kim': 'vàng dưới biển', 'Lư Trung Hỏa': 'lửa trong lò', 'Đại Lâm Mộc': 'cây rừng lớn', 'Lộ Bàng Thổ': 'đất ven đường',
  'Kiếm Phong Kim': 'kim loại ở mũi kiếm', 'Sơn Đầu Hỏa': 'lửa trên núi', 'Giản Hạ Thủy': 'nước dưới khe', 'Thành Đầu Thổ': 'đất trên thành',
  'Bạch Lạp Kim': 'kim loại nóng chảy', 'Dương Liễu Mộc': 'gỗ cây dương liễu', 'Tuyền Trung Thủy': 'nước trong suối', 'Ốc Thượng Thổ': 'đất trên mái nhà',
  'Tích Lịch Hỏa': 'lửa sấm sét', 'Tùng Bách Mộc': 'gỗ cây tùng, cây bách', 'Trường Lưu Thủy': 'nước chảy dài', 'Sa Trung Kim': 'vàng trong cát',
  'Sơn Hạ Hỏa': 'lửa dưới chân núi', 'Bình Địa Mộc': 'cây ở đồng bằng', 'Bích Thượng Thổ': 'đất trên vách', 'Kim Bạch Kim': 'vàng dát mỏng',
  'Phú Đăng Hỏa': 'lửa ngọn đèn', 'Thiên Hà Thủy': 'nước trên trời', 'Đại Trạch Thổ': 'đất nền rộng', 'Thoa Xuyến Kim': 'vàng trang sức',
  'Tang Đố Mộc': 'gỗ cây dâu', 'Đại Khê Thủy': 'nước khe lớn', 'Sa Trung Thổ': 'đất pha cát', 'Thiên Thượng Hỏa': 'lửa trên trời',
  'Thạch Lựu Mộc': 'gỗ cây lựu', 'Đại Hải Thủy': 'nước biển lớn',
}

// Ký hiệu viết tắt trong mỗi ô
export const SYMBOLS = [
  ['+ và −', 'Dấu + là dương, dấu − là âm. Áp dụng cho cung và chính tinh.'],
  ['(M) (V) (Đ) (B) (H)', 'Độ sáng của sao: Miếu, Vượng, Đắc, Bình, Hãm. Miếu là mạnh nhất, Hãm là yếu nhất.'],
  ['Lộc, Quyền, Khoa, Kỵ', 'Tứ hóa của năm sinh, gắn vào bốn sao. Lộc là lợi, Quyền là quyền hạn, Khoa là danh tiếng, Kỵ là vướng mắc.'],
  ['Tuần, Triệt', 'Hai vị trí làm giảm lực các sao trong cung, cả tốt lẫn xấu.'],
  ['Hai số ở góc phải', 'Khoảng tuổi mụ mà đại vận 10 năm đi qua cung đó.'],
  ['Th.', 'Tháng âm lịch của năm xem đi qua cung đó.'],
  ['ĐV.', 'Nếu lấy cung đại vận hiện tại làm Mệnh thì cung này đóng vai trò gì. Ví dụ ĐV.Tài là cung tiền bạc của 10 năm này.'],
  ['LN.', 'Giống ĐV. nhưng tính riêng cho năm đang xem.'],
  ['Chữ "năm" ở đáy ô', 'Những năm mang chi đó thì tiểu vận đi vào cung này. Chữ này không liên quan đến Tràng Sinh, Tuyệt... nằm cạnh nó.'],
  ['Chữ L. ở đầu tên sao', 'Sao lưu, chỉ có tác dụng trong năm đang xem.'],
]
