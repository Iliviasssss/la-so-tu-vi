// Xem hợp tuổi bằng lời thường. {a} và {b} là tên hai người.
export const KINDS = [['doi', 'Vợ chồng, người yêu'], ['viec', 'Làm ăn chung'], ['nha', 'Gia đình, bạn bè']]

// Theo tuổi con giáp: [mức từ -2 đến 2, lời thường, tên gọi trong nghề]
export const CHI_TEXT = {
  luc: [2, '{a} và {b} dễ thân nhau, ở cạnh thấy thoải mái và tự nhiên bù cho nhau.', 'lục hợp, hai chi sinh cho nhau'],
  lucKhac: [1.5, '{a} và {b} rất dễ thân lúc mới quen, như lửa mới nhóm thì ấm. Để giữ lửa lâu, đừng để sự quen thuộc làm mất lời cảm ơn và sự tôn trọng.', 'lục hợp nhưng hai chi khắc nhau'],
  tam: [2, '{a} và {b} có cùng nhịp sống, dễ nhìn về một hướng và cùng nhau làm được việc dài hơi.', 'tam hợp'],
  same: [1, '{a} và {b} giống nhau nhiều nên dễ hiểu nhau. Khi cả hai cùng bướng thì cần một người dừng trước.', 'cùng tuổi con giáp'],
  tu: [-0.5, '{a} và {b} giống nhau như soi gương, nên dễ thấy ngay điểm chưa vừa ý ở người kia. Khen nhiều hơn chê thì hai người sẽ rất hiểu nhau.', 'cùng tuổi tự hình'],
  none: [0, '{a} và {b} không quá giống, cũng không quá trái nhau. Hợp hay không tùy ở cách hai người đối xử với nhau.', 'không hợp, không xung'],
  hinh: [-1, '{a} và {b} đôi khi làm nhau khó chịu vì những chuyện nhỏ lặp lại. Nói ra sớm thì nhẹ hơn để dồn.', 'tương hình'],
  hai: [-1, '{a} và {b} dễ hiểu lầm ý tốt của nhau. Nên hỏi lại cho rõ trước khi buồn hoặc giận.', 'lục hại'],
  xung: [-2, '{a} và {b} có nhịp sống khác hẳn nhau: một người muốn đi, người kia muốn dừng. Cần chia việc rõ và cho nhau khoảng riêng.', 'lục xung'],
}
export const CAN_TEXT = {
  // Năm cặp can hợp, mỗi cặp một kiểu (theo chương Thiên can hóa hợp, sách của Thiệu Vĩ Hoa)
  hop0: [1, 'Hai người hợp theo kiểu ngay thẳng: giữ lời, tôn trọng nhau, bàn việc lớn thường dễ đồng ý.', 'thiên can hợp, kiểu trung chính'],
  hop1: [1, 'Hai người hợp theo kiểu nghĩa tình: một người cứng, một người mềm, nên bàn bạc biết nhường và bù cho nhau.', 'thiên can hợp, kiểu nhân nghĩa'],
  hop2: [1, 'Hai người hợp theo kiểu nể trọng: một người có uy, người kia tin và theo. Người có uy nhớ hỏi ý người kia trước khi quyết.', 'thiên can hợp, kiểu uy nghiêm'],
  hop3: [1, 'Hai người dễ rung động và dễ cảm thông với nhau. Giữ sự chừng mực và rõ ràng thì tình cảm sẽ bền.', 'thiên can hợp, kiểu đa tình'],
  hop4: [0.5, 'Hai người hợp nhau nhưng cách thể hiện khác xa: một người kiệm lời, một người mềm mỏng. Chủ động nói ra sự quan tâm thì càng gần nhau.', 'thiên can hợp, kiểu ít mặn mà'],
  none: [0, 'Mỗi người có cách nghĩ riêng, nhưng không chống nhau. Chịu nghe thì dễ thống nhất.', 'thiên can bình hòa'],
  xung: [-1, 'Hai người hay nhìn một việc theo hai hướng. Trước khi quyết việc lớn, nên để mỗi người nói hết ý của mình.', 'thiên can xung'],
}
// Theo ngũ hành bản mệnh của {a} đối với {b}
export const MENH_TEXT = {
  generates: [1, '{a} thường là người nâng đỡ, {b} được tiếp thêm sức. {b} nhớ nói lời cảm ơn để {a} không thấy mệt.'],
  generated: [1, '{b} thường là người nâng đỡ, {a} được tiếp thêm sức. {a} nhớ nói lời cảm ơn để {b} không thấy mệt.'],
  same: [0.5, 'Hai người ngang sức nhau, dễ thông cảm. Nên chia vai để không ai giành phần của ai.'],
  controls: [-1, '{a} dễ lấn át {b} mà không để ý. {a} nên hỏi ý trước khi quyết, {b} nên nói ra khi thấy không ổn.'],
  controlled: [-1, '{b} dễ lấn át {a} mà không để ý. {b} nên hỏi ý trước khi quyết, {a} nên nói ra khi thấy không ổn.'],
}
// Có mệnh không sợ, thậm chí mừng khi bị khắc. {v} là người bị khắc, {h} là người kia, {n} là mệnh của {v}
export const MENH_EASE = {
  not: '{h} có thể làm {v} thấy bị áp lực đôi lúc, nhưng mệnh {n} vững nên không bị lấn át. Hai người vẫn nâng đỡ nhau được.',
  glad: '{h} hay thúc {v} làm tốt hơn. Với mệnh {n}, sự thúc ép này giống như lửa rèn thép: hơi nóng nhưng giúp {v} sắc sảo hơn.',
  pair: 'Mệnh hai người có chỗ khắc nhau, nhưng tuổi đã hợp cả can lẫn chi nên chỗ khắc này nhẹ, không đáng lo.',
}
// Ghi chú khi cả can lẫn chi cùng hợp hoặc cùng xung
export const PAIR_NOTE = {
  hop: 'Hai tuổi hợp cả can lẫn chi, sách xưa gọi là thiên hợp địa hợp, một trong những cặp tuổi thuận nhất.',
  goc: 'Tuổi hai người hợp nhau mà mệnh lại sinh cho nhau. Sách xưa ví cặp này như cây có gốc vững: gặp gió vẫn đứng được.',
  xung: 'Hai tuổi xung cả can lẫn chi, sách xưa gọi là thiên khắc địa xung, cặp tuổi cần nhiều nhẫn nại nhất. Sách cũng ghi nhiều cặp như vậy vẫn bền nhờ biết nhường nhau, sống tử tế và làm nhiều việc thiện.',
}

// Cung phi bát trạch, chỉ dùng khi sống chung một nhà
export const PHI_TEXT = {
  'Sinh Khí': [1.5, 'Về chung một nhà, hai người tiếp sức cho nhau, nhà cửa dễ ngày một khá.'],
  'Diên Niên': [1.5, 'Về chung một nhà, tình cảm bền, biết nhường nhau.'],
  'Thiên Y': [1.5, 'Về chung một nhà, hai người biết chăm sóc nhau, lúc khó vẫn có nhau.'],
  'Phục Vị': [1, 'Về chung một nhà, cuộc sống yên ổn và đều đặn. Nên tự tạo thêm niềm vui mới.'],
  'Họa Hại': [-0.5, 'Về chung một nhà, dễ cãi vặt chuyện sinh hoạt. Nên thống nhất việc nhà và giờ giấc từ đầu.'],
  'Lục Sát': [-1, 'Về chung một nhà, chuyện họ hàng và bạn bè dễ gây khó xử. Nên đứng về phía nhau trước người ngoài.'],
  'Ngũ Quỷ': [-1.5, 'Về chung một nhà, tiền bạc và lời nói lúc nóng dễ gây mệt mỏi. Nên có quỹ chung rõ ràng.'],
  'Tuyệt Mệnh': [-1.5, 'Về chung một nhà, hai người cần thời gian dài để quen nếp của nhau. Nên tìm hiểu kỹ và đừng vội.'],
}

// Bốn kiểu tính cách, theo sao chính của mỗi người
export const TEMPER = {
  'Tử Vi': 'giu', 'Thiên Phủ': 'giu', 'Thiên Tướng': 'giu', 'Vũ Khúc': 'giu',
  'Thất Sát': 'lam', 'Phá Quân': 'lam', 'Tham Lang': 'lam', 'Liêm Trinh': 'lam',
  'Thiên Cơ': 'nghi', 'Cự Môn': 'nghi', 'Thái Dương': 'nghi', 'Thiên Lương': 'nghi',
  'Thiên Đồng': 'cam', 'Thái Âm': 'cam',
}
export const TEMPER_NAME = { giu: 'vững vàng, thích ổn định', lam: 'mạnh mẽ, thích hành động', nghi: 'hay suy nghĩ, thích trao đổi', cam: 'nhẹ nhàng, giàu tình cảm' }
export const TEMPER_PAIR = {
  'cam-cam': [0.5, 'Hai người hiền và dễ thương nhau, nhưng cùng ngại nói chuyện khó. Mỗi tháng nên có một lần nói thẳng.'],
  'cam-giu': [1, 'Một người giữ nề nếp, một người giữ không khí ấm áp. Đây là cặp dễ bù cho nhau.'],
  'cam-lam': [0, 'Một người đi nhanh, một người cần được hỏi han. Người nhanh nên chậm lại một chút để lắng nghe.'],
  'cam-nghi': [0.5, 'Một người hay phân tích, một người cần được cảm thông. Trước khi góp ý, nên hỏi người kia đang cần gì.'],
  'giu-giu': [0, 'Hai người đều chắc chắn và có ý riêng. Nên chia phần việc để mỗi người tự quyết một mảng.'],
  'giu-lam': [0.5, 'Một người mở đường, một người giữ phần đã có. Cùng thống nhất mức mạo hiểm thì rất mạnh.'],
  'giu-nghi': [1, 'Một người có ý tưởng, một người biến thành việc chắc chắn. Đây là cặp làm việc chung rất tốt.'],
  'lam-lam': [-0.5, 'Hai người đều mạnh và muốn làm ngay. Khi nóng, nên dừng lại rồi nói tiếp vào hôm sau.'],
  'lam-nghi': [0.5, 'Một người nghĩ kỹ, một người làm nhanh. Nên hẹn thời điểm chốt để không ai phải chờ ai.'],
  'nghi-nghi': [0.5, 'Hai người nói chuyện hợp và hiểu ý nhau. Dễ bàn nhiều mà làm chậm, nên chốt từng việc một.'],
}

// [tên mức, câu kết luận theo từng kiểu xem]
export const VERDICTS = {
  top: ['Rất hợp', { doi: 'Hai người có nhiều điểm thuận để đi đường dài.', viec: 'Hai người có nhiều điểm thuận để cùng làm ăn.', nha: 'Hai người dễ gần và giúp được nhau nhiều.' }],
  good: ['Khá hợp', { doi: 'Hai người hợp ở những điểm chính, phần còn lại chỉ cần để ý.', viec: 'Hai người làm chung được, miễn là chia việc rõ.', nha: 'Hai người dễ hòa thuận, đôi lúc cần nhường nhau.' }],
  mid: ['Cần dung hòa', { doi: 'Hai người có điểm hợp và điểm khác. Biết trước chỗ khác thì dễ sống với nhau hơn.', viec: 'Làm chung được nếu có thỏa thuận rõ ngay từ đầu.', nha: 'Hai người khác nhau vài điểm, tôn trọng khoảng riêng là ổn.' }],
  low: ['Nhiều khác biệt', { doi: 'Hai người khác nhau khá nhiều nên cần kiên nhẫn. Nhiều cặp như vậy vẫn bền vì chịu nói chuyện.', viec: 'Nên thử một việc nhỏ trước khi hùn vốn lớn.', nha: 'Hai người khác nhau khá nhiều. Giữ lời nói nhẹ và gặp vừa đủ sẽ dễ chịu hơn.' }],
}
export const TODO = {
  doi: ['Chọn một buổi mỗi tuần chỉ dành cho hai người.', 'Thống nhất chuyện tiền bạc và con cái trước khi cưới hoặc càng sớm càng tốt.', 'Khi giận, không nhắc chuyện cũ và không bỏ đi mà không nói.'],
  viec: ['Viết rõ ai góp bao nhiêu, ai quyết việc gì, lời lỗ chia ra sao.', 'Tách tiền công việc khỏi tiền cá nhân.', 'Chốt sổ cùng nhau mỗi tháng một lần.'],
  nha: ['Hỏi thăm nhau khi không có việc gì cần nhờ.', 'Góp ý riêng, không góp ý trước mặt người khác.', 'Chuyện tiền bạc nên nói rõ ngay từ đầu.'],
}
