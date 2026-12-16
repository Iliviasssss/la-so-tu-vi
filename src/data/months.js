// Vận hạn tháng bằng lời thường, theo cung mà tháng đó đi qua:
// [chuyện chính của tháng, lời khuyên khi thuận, khi bình thường, khi khó]
export const MONTH_AT = {
  'Mệnh': ['Tháng này xoay quanh chính bạn: sức khỏe, hình ảnh và những quyết định cá nhân.', 'Hợp để bắt đầu việc mới hoặc thay đổi một thói quen.', 'Chọn một mục tiêu nhỏ và làm cho xong.', 'Nghỉ ngơi nhiều hơn, chưa nên đổi hướng lớn.'],
  'Phụ Mẫu': ['Cha mẹ, cấp trên, giấy tờ và học hành được nhắc đến nhiều.', 'Hợp để xin ý kiến người lớn, nộp hồ sơ, thi cử.', 'Đọc kỹ giấy tờ trước khi ký, hỏi thăm cha mẹ.', 'Tránh cãi lại cấp trên, việc giấy tờ nên kiểm tra hai lần.'],
  'Phúc Đức': ['Tháng của gia đình, họ hàng và sự bình yên trong lòng.', 'Hợp để về quê, đi chơi cùng gia đình hoặc làm việc thiện.', 'Giữ giấc ngủ đều và dành một ngày không làm việc.', 'Tìm người để tâm sự, đừng ôm lo nghĩ một mình.'],
  'Điền Trạch': ['Chuyện nhà cửa, chỗ ở, đồ đạc chiếm nhiều thời gian.', 'Hợp để xem nhà, sửa sang hoặc dọn chỗ ở.', 'Sửa những chỗ hỏng nhỏ trước khi thành lớn.', 'Chưa nên đặt cọc hoặc ký giấy tờ nhà đất vội.'],
  'Quan Lộc': ['Công việc bận hơn và bạn dễ được để ý.', 'Hợp để đề xuất ý tưởng, xin tăng lương hoặc nhận việc lớn.', 'Làm đều tay, báo cáo rõ ràng.', 'Làm đúng phần mình, lưu lại mọi trao đổi bằng văn bản.'],
  'Nô Bộc': ['Bạn bè, đồng nghiệp và khách hàng xuất hiện nhiều.', 'Hợp để hợp tác, nhờ giúp đỡ và mở rộng quan hệ.', 'Gặp gỡ vừa phải, giữ chuyện riêng cho mình.', 'Không nên cho mượn tiền hoặc hùn vốn.'],
  'Thiên Di': ['Nhiều dịp đi lại và gặp người mới.', 'Hợp để đi xa, công tác, gặp khách hàng.', 'Chuẩn bị kỹ lịch trình trước khi đi.', 'Đi đường cẩn thận, bớt những chuyến không cần thiết.'],
  'Tật Ách': ['Cơ thể cần được chăm sóc, việc cũ cần được dọn dẹp.', 'Hợp để khám tổng quát, tập luyện và giải quyết việc tồn đọng.', 'Ăn ngủ đúng giờ, đừng làm việc quá sức.', 'Giữ sức là ưu tiên số một, thấy mệt thì nên nghỉ hoặc đi khám.'],
  'Tài Bạch': ['Tiền bạc là chuyện chính, cả thu lẫn chi đều tăng.', 'Hợp để bán hàng, thu nợ, thương lượng giá.', 'Ghi lại chi tiêu và để dành trước khi tiêu.', 'Hoãn khoản chi lớn, không vay và không cho vay.'],
  'Tử Tức': ['Con cái hoặc sản phẩm bạn đang làm cần nhiều tâm sức.', 'Hợp để ra mắt sản phẩm, đưa con đi chơi, tính chuyện sinh con.', 'Dành thời gian đều cho con hoặc dự án riêng.', 'Kiên nhẫn với con, việc sáng tạo chưa ra kết quả ngay.'],
  'Phu Thê': ['Chuyện tình cảm được đặt lên trước.', 'Hợp để hẹn hò, ra mắt gia đình hoặc bàn chuyện cưới hỏi.', 'Chủ động hỏi han và lắng nghe người ấy.', 'Chờ bình tĩnh rồi hãy nói, đừng để chuyện nhỏ thành giận lâu.'],
  'Huynh Đệ': ['Anh chị em và bạn thân cần đến bạn, hoặc bạn cần đến họ.', 'Hợp để cùng người thân bàn việc chung.', 'Giữ lời hứa với người thân, dù là việc nhỏ.', 'Tránh bàn chuyện tiền bạc với anh chị em khi đang căng thẳng.'],
}

export const MONTH_GAIN = {
  'Mệnh': 'Bạn được chú ý, tự mình đề xuất là dễ được.', 'Phụ Mẫu': 'Người lớn hoặc cấp trên giúp một việc có ích.',
  'Phúc Đức': 'Gia đình có tin vui, lòng nhẹ nhõm.', 'Điền Trạch': 'Chuyện nhà cửa có tiến triển tốt.',
  'Quan Lộc': 'Công việc có cơ hội hoặc được ghi nhận.', 'Nô Bộc': 'Bạn bè, đồng nghiệp mang đến mối tốt.',
  'Thiên Di': 'Ra ngoài gặp người giúp ích.', 'Tật Ách': 'Sức khỏe hồi phục, việc kẹt được gỡ.',
  'Tài Bạch': 'Có thêm khoản thu hoặc mối làm ăn.', 'Tử Tức': 'Con cái hoặc thành quả của bạn mang lại niềm vui.',
  'Phu Thê': 'Tình cảm ấm lên, người ấy mang đến điều tốt.', 'Huynh Đệ': 'Anh chị em, bạn thân giúp được việc.',
}
export const MONTH_WATCH = {
  'Mệnh': 'Bạn dễ nóng ruột, nên nghĩ thêm một đêm trước khi quyết.', 'Phụ Mẫu': 'Dễ hiểu lầm với người lớn, giấy tờ dễ sai sót.',
  'Phúc Đức': 'Dễ mất ngủ, lo nghĩ chuyện chưa xảy ra.', 'Điền Trạch': 'Nhà cửa, đồ đạc dễ hỏng hoặc phát sinh chi phí.',
  'Quan Lộc': 'Công việc dễ trễ hạn hoặc bị hiểu lầm.', 'Nô Bộc': 'Dễ mất lòng bạn bè, lời nói truyền qua nhiều người.',
  'Thiên Di': 'Đi lại dễ trục trặc, nên đi sớm hơn.', 'Tật Ách': 'Cơ thể dễ mệt, đừng bỏ qua dấu hiệu nhỏ.',
  'Tài Bạch': 'Tiền dễ hao vì mua sắm hoặc tin lời mời gọi.', 'Tử Tức': 'Con cái cần để ý hơn, việc riêng dễ chậm.',
  'Phu Thê': 'Dễ giận hờn, nên nói rõ thay vì để người kia đoán.', 'Huynh Đệ': 'Dễ va chạm với anh chị em vì lời nói.',
}

// Lời riêng cho người chưa đủ 18 tuổi
export const CHILD_MONTH = {
  'Quan Lộc': ['Chuyện học được đặt lên trước và dễ được thầy cô để ý.', 'Hợp để thi cử, nhận bài khó hơn hoặc tham gia đội nhóm.', 'Học đều mỗi ngày, hỏi ngay chỗ chưa hiểu.', 'Chia bài ra từng phần nhỏ, nhờ thầy cô giúp sớm.'],
  'Tài Bạch': ['Tháng này là dịp tốt để học cách giữ và dùng tiền.', 'Hợp để bắt đầu một khoản tiết kiệm nhỏ.', 'Ghi lại những gì đã mua.', 'Hỏi cha mẹ trước khi mua món đắt tiền.'],
  'Tử Tức': ['Những thứ tự tay làm ra như vẽ, nhạc, chế tạo cần nhiều tâm sức.', 'Hợp để học năng khiếu hoặc tham gia cuộc thi.', 'Dành thời gian đều cho sở thích.', 'Kiên nhẫn, chưa giỏi ngay cũng không sao.'],
  'Phu Thê': ['Tình bạn thân là chuyện được để tâm nhất.', 'Hợp để kết bạn mới và làm việc nhóm.', 'Biết lắng nghe và giữ lời với bạn thân.', 'Chờ bình tĩnh rồi hãy nói, đừng giận bạn lâu vì chuyện nhỏ.'],
  'Điền Trạch': ['Nhà cửa, góc học tập và nếp sinh hoạt được nhắc đến nhiều.', 'Hợp để sắp xếp lại phòng hoặc góc học tập.', 'Phụ việc nhà đều đặn.', 'Giữ gìn đồ đạc, cẩn thận điện nước trong nhà.'],
  'Nô Bộc': ['Bạn bè cùng lớp có ảnh hưởng nhiều trong tháng này.', 'Hợp để học nhóm và tham gia hoạt động chung.', 'Chơi vừa phải, giữ chuyện riêng cho mình.', 'Chọn bạn kỹ hơn, có chuyện buồn thì kể với cha mẹ.'],
  'Phụ Mẫu': ['Cha mẹ, thầy cô và việc học được nhắc đến nhiều.', 'Hợp để xin ý kiến người lớn, nộp hồ sơ, thi cử.', 'Nói chuyện với cha mẹ mỗi ngày một chút.', 'Nói nhẹ nhàng với người lớn và nghe hết câu trước khi trả lời.'],
  'Thiên Di': ['Nhiều dịp đi chơi và gặp bạn mới.', 'Hợp để đi du lịch, trại hè, giao lưu.', 'Đi đâu cũng nên báo cha mẹ.', 'Đi đường cẩn thận, không đi xa một mình.'],
}
export const CHILD_GAIN = {
  'Phụ Mẫu': 'Cha mẹ hoặc thầy cô giúp một việc có ích.', 'Quan Lộc': 'Việc học có tiến bộ hoặc được khen.', 'Tài Bạch': 'Có thêm khoản tiết kiệm hoặc món quà nhỏ.', 'Nô Bộc': 'Có bạn tốt giúp đỡ.',
  'Tử Tức': 'Năng khiếu, sở thích mang lại niềm vui.', 'Phu Thê': 'Tình bạn thân vui vẻ hơn.',
}
export const CHILD_WATCH = {
  'Phụ Mẫu': 'Dễ hiểu lầm với cha mẹ, thầy cô.', 'Quan Lộc': 'Bài vở dễ dồn lại, nên làm sớm.', 'Tài Bạch': 'Dễ tiêu hết tiền vào món không cần.',
  'Tử Tức': 'Dễ nản khi chưa làm được, cần người động viên.', 'Phu Thê': 'Dễ giận bạn thân, nên nói rõ.', 'Nô Bộc': 'Dễ buồn vì lời bạn bè nói.',
}
