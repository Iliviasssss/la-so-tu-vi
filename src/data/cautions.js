// Điều nên chuẩn bị trước. Mỗi mục có ba lớp: sách xưa ghi gì, hiểu theo đời nay, việc làm được ngay.
// Không đoán tội lỗi, không đoán sống chết, không phân biệt nam nữ. Ý tham khảo sách Tử Vi Tổng Hợp, câu chữ tự viết.
export const CAUTION_NOTE = 'Đây là quan niệm trong sách cũ, ghi lại để tham khảo. Nhiều lời đoán phản ánh xã hội ngày xưa và không phải kết luận về bạn.'

export const CAUTION = {
  liem: {
    title: 'Ranh giới đạo đức và cám dỗ',
    about: 'Góc nhìn hành vi và bối cảnh xã hội',
    old: 'Sách xưa có chương "gian phi", ghép một số sao với tính tham và thủ đoạn. Chính tác giả cũng viết rằng cách này khó đoán và dễ sai, vì phải xét cả lá số.',
    now: 'Ngày nay nên hiểu là áp lực tiền bạc và những chỗ dễ hiểu lầm về giấy tờ. Ai cũng có lúc gặp, và sự rõ ràng là cách giữ mình tốt nhất.',
    calm: 'Lá số này không có điểm nào nổi bật ở mặt này. Giữ thói quen rõ ràng là đủ.',
    todo: ['Mọi khoản vay, góp vốn đều có giấy và chữ ký.', 'Đọc hết hợp đồng, chỗ nào chưa hiểu thì hỏi người có chuyên môn.', 'Khi bị giục quyết ngay, xin thêm một ngày.'],
  },
  duyen: {
    title: 'Biến số đường tình duyên',
    about: 'Lịch sử tư tưởng và góc nhìn hiện đại',
    old: 'Sách xưa có chương "đa phu", coi việc người phụ nữ tái giá là bất hạnh hoặc lỗi của họ. Tác giả ghi nhận đó là khuôn phép Nho giáo rất khắt khe với phụ nữ.',
    now: 'Ngày nay, kết hôn muộn, chia tay hay bắt đầu lại đều là lựa chọn bình thường của cả nam lẫn nữ. Điều đáng quan tâm là hai người có tôn trọng và nói thật với nhau không.',
    calm: 'Lá số này không có điểm nào nổi bật ở mặt này. Vun đắp mỗi ngày vẫn là điều quan trọng nhất.',
    todo: ['Nói rõ mong muốn về con cái, tiền bạc và nơi ở trước khi cưới.', 'Dành một buổi mỗi tuần chỉ để trò chuyện.', 'Khi bế tắc, tìm người tư vấn. Nếu thấy không an toàn, hãy nhờ người giúp ngay.'],
  },
  khoe: {
    title: 'Thể trạng, sức bền và lưu ý chăm sóc',
    about: 'Sức khỏe, nhịp sống và phòng ngừa',
    old: 'Sách xưa có chương "yểu, thọ", kể năm giờ sinh bị cho là khó nuôi: Kim xà, Quan sát, Tướng quân, Diêm vương, Dạ đề. Tác giả giải thích rằng thời đó y học còn thô sơ, trẻ nhỏ hay bệnh, nên người ta mới đặt ra nhiều giờ kiêng như vậy.',
    now: 'Ngày nay trẻ có tiêm chủng và khám định kỳ, còn người lớn có thể phòng nhiều bệnh từ sớm. Trang không tính các giờ này và không đoán tuổi thọ của ai.',
    calm: 'Lá số này không có điểm nào nổi bật ở mặt này. Ăn ngủ điều độ vẫn là nền tảng.',
    todo: ['Khám tổng quát mỗi năm, trẻ nhỏ thì tiêm chủng và khám đúng lịch.', 'Ngủ đủ và vận động ít nhất 30 phút mỗi ngày.', 'Có dấu hiệu lạ kéo dài thì đi khám, đừng chờ xem vận.'],
  },
  nghen: {
    title: 'Điểm nghẽn cần lưu ý',
    about: 'Quản trị rủi ro và chuẩn bị tâm thế',
    old: 'Sách xưa có chương "họa", liệt kê các biến cố về thân thể, nghề nghiệp, tài sản và gia đình. Tác giả viết rằng danh sách dài là do muốn ghi đủ, và một chỗ xấu có thể được chỗ tốt khác bù lại.',
    now: 'Ngày nay nên hiểu là những chỗ dễ phát sinh tranh chấp, chi tiêu đột xuất hoặc sơ suất. Biết trước thì chuẩn bị được.',
    calm: 'Lá số này không có điểm nào nổi bật ở mặt này. Chuẩn bị sẵn vẫn hơn.',
    todo: ['Có quỹ dự phòng và bảo hiểm y tế.', 'Sao lưu giấy tờ và dữ liệu quan trọng.', 'Kiểm tra xe, điện và bếp theo định kỳ.'],
  },
}

// Lời nhắc riêng khi lá số có dấu hiệu. Điều kiện ở lib/talents.js
export const CAUTION_SIGN = {
  liem: {
    khuatTat: 'Khi làm ăn chung, có thể có chi tiết chưa ai nói ra. Hỏi cho rõ và đối chiếu sổ sách đều đặn.',
    giayTo: 'Chuyện tiền bạc hoặc công việc của bạn hay dính tới giấy tờ, thủ tục. Lưu đủ hóa đơn, hợp đồng và tin nhắn.',
    laiNhanh: 'Lời mời lãi nhanh có thể rất hấp dẫn với bạn. Càng hứa nhiều càng nên kiểm tra kỹ.',
    apLucChi: 'Chi tiêu dễ vượt dự tính và tạo áp lực. Có hạn mức rõ thì không phải vay lúc vội.',
    hieuLam: 'Việc làm đúng vẫn có thể bị hiểu sai. Báo cáo sớm và ghi lại bằng văn bản sẽ bảo vệ bạn.',
  },
  duyen: {
    muon: 'Đường tình cảm dễ đến chậm hoặc trục trặc lúc đầu. Đi chậm thường giúp bạn chọn đúng hơn.',
    loiNoi: 'Hai người dễ hiểu lầm vì lời nói. Hỏi lại ý của nhau trước khi giận.',
    kyVong: 'Điều bạn mong ở một mối quan hệ có thể thay đổi theo thời gian. Mỗi năm nên cùng nhau nói lại xem mỗi người cần gì.',
    ghen: 'Tình cảm mạnh dễ kéo theo ghen tuông. Tin nhau và thống nhất ranh giới tốt hơn kiểm soát.',
    khoangRieng: 'Có lúc bạn hoặc người ấy cần ở một mình. Khoảng riêng không phải là hết thương.',
    xaCach: 'Có thể có giai đoạn mỗi người một nơi. Hẹn giờ gọi cố định giúp giữ được sự gần gũi.',
  },
  khoe: {
    tieuHoa: 'Để ý dạ dày và đường ruột. Ăn đúng bữa, bớt rượu bia và đồ quá cay, quá béo.',
    giacNgu: 'Cơ thể dễ nóng và khó ngủ khi căng thẳng. Tắt màn hình trước khi ngủ một giờ.',
    mat: 'Để ý mắt, đau đầu và sự mệt mỏi tinh thần. Đo mắt định kỳ, làm việc 20 phút thì nhìn xa một lúc.',
    chanTay: 'Để ý khớp, tay chân và chấn thương nhẹ. Khởi động kỹ trước khi vận động.',
    tamTrang: 'Lo nghĩ lâu ngày dễ làm bạn xuống sức. Có người để tâm sự cũng quan trọng như ăn ngủ.',
    thoiTiet: 'Cơ thể nhạy với thời tiết, dễ mỏi nhức hoặc nổi mẩn. Giữ ấm và giữ chỗ ở khô thoáng.',
  },
  nghen: {
    diDuong: 'Ra đường nên chậm lại một chút. Đội mũ bảo hiểm, không lái xe khi mệt hoặc sau khi uống rượu.',
    songNuoc: 'Cẩn thận khi bơi lội và đi tàu thuyền. Nên học bơi, luôn mặc áo phao và đừng xuống nước một mình.',
    luaDien: 'Trong nhà nên để ý bếp, ổ điện và sạc pin. Một bình chữa cháy nhỏ rất đáng mua.',
    nhaDat: 'Mua bán, xây sửa nhà nên xem kỹ pháp lý và ranh giới đất trước khi đặt cọc.',
    khoaCua: 'Đồ có giá trị nên cất kỹ và khóa cửa cẩn thận, kể cả lúc chỉ ra ngoài một lát.',
    suaNha: 'Nhà cửa dễ có khoản sửa chữa bất ngờ. Để riêng một quỹ nhỏ cho việc này.',
    congViec: 'Kế hoạch công việc có thể đứt đoạn giữa chừng. Luôn có phương án hai và bản sao lưu.',
  },
}
