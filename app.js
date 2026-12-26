const EMOTION_CLASSES = [
      {
        id: 'positive',
        index: 1,
        name: 'Tích cực / Hào hứng',
        short: 'Tích cực',
        color: '#10b981',
        badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        desc: 'Điểm mức độ hài lòng, hứng khởi và năng lượng cao; ít áp lực hoặc mệt mỏi; phản hồi rõ ràng, tích cực.',
        direction: 'Khích lệ, duy trì nhịp độ tích cực',
        message: 'Trạng thái tích cực và hào hứng! Bạn có thể tiếp tục nhiệm vụ hiện tại hoặc thử thách ở mức cao hơn.',
        tip: 'Hãy tận dụng khoảng thời gian tập trung tốt này để hoàn thành các đầu việc quan trọng nhất.'
      },
      {
        id: 'neutral',
        index: 2,
        name: 'Bình ổn / Trung lập',
        short: 'Bình ổn',
        color: '#3b82f6',
        badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
        desc: 'Điểm các chỉ số ở mức trung bình, cân bằng; không có biểu hiện áp lực cao hay suy giảm năng lượng rõ rệt.',
        direction: 'Giữ tương tác mạch lạc, rõ ràng',
        message: 'Trạng thái ổn định. Hệ thống sẵn sàng hỗ trợ nội dung hoặc bước tiếp theo theo mục tiêu của bạn.',
        tip: 'Duy trì nhịp độ hiện tại và nghỉ ngắn đều đặn sau mỗi 45–50 phút làm việc.'
      },
      {
        id: 'stressed',
        index: 3,
        name: 'Căng thẳng / Áp lực',
        short: 'Căng thẳng',
        color: '#f59e0b',
        badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
        desc: 'Điểm áp lực, khối lượng công việc/học tập hoặc sự gấp gáp ở mức cao; mức độ thư giãn thấp.',
        direction: 'Giảm áp lực, điều hòa nhịp độ',
        message: 'Dữ liệu cho thấy bạn đang chịu áp lực. Hãy ưu tiên đầu việc trọng tâm, nghỉ ngắn vài phút và tránh ôm đồm cùng lúc.',
        tip: 'Thử chia nhỏ nhiệm vụ thành các bước 15 phút và hít thở sâu 4–4–4 để hạ nhịp căng thẳng.'
      },
      {
        id: 'tired',
        index: 4,
        name: 'Mệt mỏi / Trầm lắng',
        short: 'Mệt mỏi',
        color: '#8b5cf6',
        badgeBg: 'bg-violet-50 text-violet-700 border-violet-200',
        desc: 'Điểm năng lượng, sự tỉnh táo hoặc mức độ hào hứng thấp; có xu hướng cần nghỉ ngơi hoặc giảm tải.',
        direction: 'Hỗ trợ nhẹ nhàng, gợi ý nghỉ ngơi',
        message: 'Mức năng lượng hiện tại khá thấp. Bạn nên nghỉ ngơi hợp lý hoặc chuyển sang các bước nhẹ nhàng hơn.',
        tip: 'Uống một cốc nước, rời màn hình 10–15 phút hoặc tạm gác việc khó sang buổi sau.'
      },
      {
        id: 'confused',
        index: 5,
        name: 'Băn khoăn / Cần hỗ trợ',
        short: 'Băn khoăn',
        color: '#ef4444',
        badgeBg: 'bg-rose-50 text-rose-700 border-rose-200',
        desc: 'Nhiều câu trả lời ở mức lưỡng lự/chưa rõ ràng hoặc thể hiện nhu cầu được hướng dẫn, giải đáp cụ thể.',
        direction: 'Làm rõ vướng mắc, hướng dẫn từng bước',
        message: 'Có vẻ bạn đang cần thêm thông tin rõ ràng. Hãy xác định điểm vướng cụ thể để hệ thống gợi ý hướng xử lý.',
        tip: 'Ghi ra 1 câu hỏi cụ thể nhất bạn đang mắc phải và trao đổi với bạn bè, thầy cô hoặc tài liệu hướng dẫn.'
      }
    ];

    // Weight legend matching user prompt: bình thường 0.25, nhẹ 0.5, cao 0.75, tệ 1
    const LEVEL_META = {
      0.25: { label: 'Bình thường', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
      0.5:  { label: 'Nhẹ',         cls: 'bg-sky-50 text-sky-700 border-sky-200' },
      0.75: { label: 'Cao',         cls: 'bg-amber-50 text-amber-700 border-amber-200' },
      1:    { label: 'Tệ',          cls: 'bg-rose-50 text-rose-700 border-rose-200' }
    };

    // 10 Questions grounded in Table 2.2 (Q1-Q7) + Figure 2.8 (C6, C7) + 1 wrap-up question
    // Each option has score in {0.25, 0.5, 0.75, 1} arranged in varied A/B/C/D order like user example
const QUESTIONS = [
  { code: 'Câu 1', text: 'Khi bắt đầu một ngày học tập hoặc làm việc mới, tâm trạng đầu tiên của bạn thường là gì?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Phấn khởi, sẵn sàng giải quyết các mục tiêu trong ngày', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Bình thường, làm theo thói quen hằng ngày', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Hơi ngại ngần, chưa muốn bắt tay vào ngay', score: 0.75, tag: 'tired' },
    { key: 'D', text: 'Rất nản, chỉ muốn tắt báo thức và ngủ tiếp', score: 1, tag: 'tired' }
  ]},
  { code: 'Câu 2', text: 'Khi nhận được lời khen cho một việc bạn đã cố gắng làm, bạn cảm thấy thế nào?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Hoài nghi bản thân, nghĩ mình chỉ may mắn thôi', score: 0.75, tag: 'confused' },
    { key: 'B', text: 'Vui vẻ, tự hào và có thêm động lực cố gắng hơn', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Thấy cũng bình thường, không có nhiều cảm xúc', score: 0.5, tag: 'neutral' },
    { key: 'D', text: 'Áp lực vì sợ lần sau không làm tốt được như vậy', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 3', text: 'Khi đứng trước một nhiệm vụ mới hơi khó nhưng thú vị, bạn sẽ phản ứng ra sao?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Lo lắng vì sợ mắc lỗi ngay từ đầu', score: 0.75, tag: 'stressed' },
    { key: 'B', text: 'Muốn chờ người khác làm mẫu trước rồi mới thử', score: 0.5, tag: 'confused' },
    { key: 'C', text: 'Hào hứng bắt tay vào tìm hiểu và thử sức', score: 0.25, tag: 'positive' },
    { key: 'D', text: 'Chán nản và muốn né tránh ngay lập tức', score: 1, tag: 'tired' }
  ]},
  { code: 'Câu 4', text: 'Mức độ hài lòng của bạn với nhịp độ học tập/công việc trong tuần qua như thế nào?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Rất ổn, vừa sức và hiệu quả', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Hơi dồn dập vào vài ngày nhưng vẫn xử lý được', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Khá quá tải, thường xuyên phải thức khuya chạy kịp tiến độ', score: 0.75, tag: 'stressed' },
    { key: 'D', text: 'Bế tắc hoàn toàn, không theo kịp kế hoạch đề ra', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 5', text: 'Khi gặp một trở ngại nhỏ ngoài dự kiến, suy nghĩ đầu tiên của bạn là gì?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Bực bội vì mọi thứ không theo ý mình', score: 0.75, tag: 'stressed' },
    { key: 'B', text: 'Xem đây là bài học nhỏ và nhanh chóng tìm cách sửa', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Chững lại một chút rồi tiếp tục một cách dè dặt', score: 0.5, tag: 'neutral' },
    { key: 'D', text: 'Nghĩ rằng cả kế hoạch coi như hỏng hết rồi', score: 1, tag: 'tired' }
  ]},
  { code: 'Câu 6', text: 'Bạn cảm thấy thế nào về khả năng hoàn thành mục tiêu quan trọng sắp tới?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Chưa rõ mình sẽ làm kịp hay không', score: 0.75, tag: 'confused' },
    { key: 'B', text: 'Rất lạc quan và tin vào kế hoạch đã chuẩn bị', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Tương đối ổn nếu không có phát sinh lớn', score: 0.5, tag: 'neutral' },
    { key: 'D', text: 'Hoàn toàn mất niềm tin và muốn bỏ giữa chừng', score: 1, tag: 'tired' }
  ]},
  { code: 'Câu 7', text: 'Cảm xúc của bạn trong suốt 3 ngày gần đây có xu hướng như thế nào?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Khá đều đặn, ít khi vui quá hay buồn quá', score: 0.5, tag: 'neutral' },
    { key: 'B', text: 'Tích cực, thoải mái và ổn định', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Thay đổi thất thường, dễ tụt hứng bất chợt', score: 0.75, tag: 'confused' },
    { key: 'D', text: 'Liên tục rơi vào trạng thái nặng nề, bi quan', score: 1, tag: 'tired' }
  ]},
  { code: 'Câu 8', text: 'Khi kế hoạch hẹn hò hoặc làm việc nhóm bị dời lịch vào phút cuối, bạn phản ứng ra sao?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Linh hoạt sắp xếp việc khác để tận dụng thời gian trống', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Khá hụt hẫng nhưng vẫn chấp nhận', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Cáu kỉnh và khó chịu suốt cả buổi sau đó', score: 0.75, tag: 'stressed' },
    { key: 'D', text: 'Bực bội đến mức hủy luôn không tham gia lần sau', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 9', text: 'Khi nghe một ý kiến trái chiều với quan điểm của mình, bạn thường làm gì?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Phản đối ngay vì tin mình đúng', score: 0.75, tag: 'stressed' },
    { key: 'B', text: 'Lắng nghe, cân nhắc điểm hợp lý rồi mới phản hồi', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Im lặng gật đầu cho qua dù chưa đồng tình', score: 0.5, tag: 'neutral' },
    { key: 'D', text: 'Gay gắt tranh cãi đến cùng', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 10', text: 'Khi có ai đó lỡ lời khiến bạn hơi chạnh lòng, cách bạn chọn để xử lý là gì?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Cho qua nếu thấy họ không cố ý, hoặc hỏi lại nhẹ nhàng', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Hơi buồn một chút rồi tự quên đi', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Để bụng và tỏ thái độ lạnh nhạt lại', score: 0.75, tag: 'tired' },
    { key: 'D', text: 'Nói lại những câu nặng nề hơn để trả đũa', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 11', text: 'Khi rảnh rỗi không có lịch trình bắt buộc, bạn thường cảm thấy thế nào?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Thư giãn, biết rõ cách tận hưởng thời gian cho bản thân', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Bình thường, lướt mạng hoặc nghỉ ngơi nhẹ nhàng', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Thấy bồn chồn, tội lỗi như thể mình đang lãng phí thời gian', score: 0.75, tag: 'stressed' },
    { key: 'D', text: 'Trống rỗng, chán chường và không muốn làm bất cứ gì', score: 1, tag: 'tired' }
  ]},
  { code: 'Câu 12', text: 'Bạn có dễ dàng nhận ra mình đang vui, buồn hay bực bội ngay tại thời điểm đó không?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Rất rõ ràng và gọi tên được nguyên nhân', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Nhận ra được cảm xúc nhưng đôi lúc chưa rõ nguyên nhân', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Thường chỉ nhận ra sau khi đã phản ứng xong', score: 0.75, tag: 'confused' },
    { key: 'D', text: 'Rất mơ hồ, gần như không kiểm soát được cảm xúc', score: 1, tag: 'confused' }
  ]},
  { code: 'Câu 13', text: 'Khi deadline đang đến rất gần mà việc vẫn còn nhiều, bạn thường xử lý thế nào?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Chia nhỏ việc quan trọng nhất ra làm trước từng phần', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Cố gắng tăng tốc liên tục nhưng vẫn giữ được trật tự', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Rối bời, làm việc này nhưng đầu óc lo việc kia', score: 0.75, tag: 'stressed' },
    { key: 'D', text: 'Hoảng loạn đến mức tê liệt, không làm nổi việc nào', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 14', text: 'Khi nhận được một tin nhắn hoặc bình luận khiến bạn tức giận, bạn làm gì?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Đọc xong để đó, đợi bình tĩnh lại rồi mới trả lời', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Nhắn trả lời ngắn gọn để khép lại câu chuyện', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Phản hồi ngay lập tức khi vẫn còn đang bực', score: 0.75, tag: 'stressed' },
    { key: 'D', text: 'Gửi liên tiếp nhiều tin nhắn gay gắt hoặc đăng lên mạng xã hội', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 15', text: 'Dạo gần đây bạn có hay bị căng cơ vai gáy, đau đầu hoặc tim đập nhanh khi nghĩ đến công việc không?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Gần như không, cơ thể khá thoải mái', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Thỉnh thoảng mới bị sau những ngày bận rộn', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Xuất hiện khá thường xuyên trong tuần', score: 0.75, tag: 'stressed' },
    { key: 'D', text: 'Bị liên tục hằng ngày kèm cảm giác khó thở, ngột ngạt', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 16', text: 'Nếu bạn lỡ làm sai một phần quan trọng trong bài nhóm hoặc công việc, phản ứng của bạn là?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Tự trách bản thân quá mức và lo lắng suốt cả ngày', score: 0.75, tag: 'stressed' },
    { key: 'B', text: 'Nhanh chóng báo lại và tập trung tìm cách khắc phục', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Loay hoay tự sửa một mình mà chưa dám nói với ai', score: 0.5, tag: 'confused' },
    { key: 'D', text: 'Hoảng sợ, tìm cách che giấu hoặc đổ lỗi cho hoàn cảnh', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 17', text: 'Khi đang rất bực mình mà lại có người vô tình hỏi chuyện bạn, bạn sẽ phản ứng sao?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Nói nhẹ rằng mình đang cần yên tĩnh vài phút', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Trả lời qua loa cho xong chuyện', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Lỡ gắt gỏng hoặc tỏ thái độ khó chịu với họ', score: 0.75, tag: 'stressed' },
    { key: 'D', text: 'Bùng nổ, trút hết cơn tức sang người đó', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 18', text: 'Khi bị góp ý thẳng thắn trước mặt người khác, bạn thấy thế nào?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Bình tĩnh lắng nghe để lọc ra phần hữu ích', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Hơi ngại nhưng vẫn ghi nhận để sửa', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Rất tự ái và muốn phản bác ngay lập tức', score: 0.75, tag: 'stressed' },
    { key: 'D', text: 'Cảm thấy bị xúc phạm nặng nề và ghét người góp ý', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 19', text: 'Chất lượng giấc ngủ của bạn trong những đêm gần đây như thế nào?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Ngủ sâu, sáng dậy thấy tỉnh táo và khỏe khoắn', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Ngủ đủ giờ nhưng sáng hơi lười dậy một chút', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Khó vào giấc, trằn trọc hoặc ngủ dậy vẫn thấy mệt', score: 0.75, tag: 'tired' },
    { key: 'D', text: 'Mất ngủ kéo dài, ban ngày thường xuyên lờ đờ', score: 1, tag: 'tired' }
  ]},
  { code: 'Câu 20', text: 'Hiện tại bạn có thể ngồi tập trung liên tục vào một việc trong bao lâu?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Hơn 45 phút liên tục mà không bị xao nhãng', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Khoảng 20–30 phút rồi cần nghỉ mắt ngắn', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Dưới 15 phút là đã thấy mỏi và muốn cầm điện thoại', score: 0.75, tag: 'tired' },
    { key: 'D', text: 'Gần như không tập trung nổi dù chỉ vài phút', score: 1, tag: 'tired' }
  ]},
  { code: 'Câu 21', text: 'Đến cuối ngày học tập hoặc làm việc, mức năng lượng của bạn thường còn lại ra sao?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Vẫn còn thoải mái để tập thể dục hoặc trò chuyện', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Hơi thấm mệt, chỉ muốn thư giãn nhẹ', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Mệt rã rời, không muốn nói chuyện với ai', score: 0.75, tag: 'tired' },
    { key: 'D', text: 'Kiệt sức hoàn toàn, đầu óc trống rỗng', score: 1, tag: 'tired' }
  ]},
  { code: 'Câu 22', text: 'Bạn có thường xuyên phải ép bản thân rất khó khăn mới bắt đầu làm những việc đơn giản không?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Không, tôi bắt đầu khá tự nhiên', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Thỉnh thoảng mới bị với những việc nhàm chán', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Xảy ra khá nhiều, hay trì hoãn sang hôm sau', score: 0.75, tag: 'tired' },
    { key: 'D', text: 'Hầu như mọi việc đều thấy quá sức và muốn bỏ mặc', score: 1, tag: 'tired' }
  ]},
  { code: 'Câu 23', text: 'Hiện tại bạn có muốn gặp gỡ hoặc trò chuyện với bạn bè, người thân không?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Rất sẵn lòng, cảm thấy vui khi được kết nối', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Bình thường, ai rủ thì đi không thì ở nhà', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Hơi ngại giao tiếp, chỉ muốn ở một mình cho đỡ mệt', score: 0.75, tag: 'tired' },
    { key: 'D', text: 'Cố ý né tránh tin nhắn và cuộc gọi từ mọi người', score: 1, tag: 'tired' }
  ]},
  { code: 'Câu 24', text: 'Sau một ngày cuối tuần nghỉ ngơi, bạn cảm thấy tinh thần mình thế nào?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Nạp đầy năng lượng, sẵn sàng cho tuần mới', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Đỡ mệt hơn nhưng vẫn còn chút lười biếng', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Nghỉ xong vẫn thấy chưa thực sự hồi phục', score: 0.75, tag: 'tired' },
    { key: 'D', text: 'Vẫn mệt mỏi y như trước khi nghỉ, thậm chí chán hơn', score: 1, tag: 'tired' }
  ]},
  { code: 'Câu 25', text: 'Mức độ rõ ràng của bạn khi quyết định các bước tiếp theo cho công việc/học tập hiện tại?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Rất rõ ràng, biết chính xác mình cần làm gì trước', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Khá rõ nhưng vẫn cần rà soát lại vài chi tiết nhỏ', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Đang lưỡng lự giữa nhiều hướng, chưa dám chọn', score: 0.75, tag: 'confused' },
    { key: 'D', text: 'Rất mơ hồ, hoàn toàn không biết bắt đầu từ đâu', score: 1, tag: 'confused' }
  ]},
  { code: 'Câu 26', text: 'Khi phải đưa ra một lựa chọn quan trọng, bạn thường mất bao lâu?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Phân tích nhanh các ưu/nhược điểm rồi quyết định dứt khoát', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Cân nhắc vừa phải, tham khảo thêm một vài ý kiến', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Suy đi nghĩ lại rất nhiều lần và sợ chọn sai', score: 0.75, tag: 'confused' },
    { key: 'D', text: 'Đóng băng, né tránh việc quyết định cho đến khi quá muộn', score: 1, tag: 'confused' }
  ]},
  { code: 'Câu 27', text: 'Khi gặp một vấn đề khó vượt quá khả năng tự xử lý, bạn sẽ làm gì?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Chủ động hỏi bạn bè, thầy cô hoặc tìm tài liệu hướng dẫn', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Tự mày mò thêm một lúc rồi mới cân nhắc hỏi', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Ngại làm phiền người khác nên cứ tự loay hoay mãi', score: 0.75, tag: 'confused' },
    { key: 'D', text: 'Bỏ mặc luôn vấn đề dù biết sẽ ảnh hưởng đến kết quả', score: 1, tag: 'tired' }
  ]},
  { code: 'Câu 28', text: 'Khi có quá nhiều hướng dẫn hoặc lời khuyên khác nhau, bạn cảm thấy ra sao?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Tự chọn lọc được ý nào phù hợp nhất với hoàn cảnh của mình', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Hơi mất thời gian sắp xếp lại nhưng vẫn hiểu', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Bị rối, không biết nên tin và làm theo cách nào', score: 0.75, tag: 'confused' },
    { key: 'D', text: 'Càng đọc càng hoang mang và mất phương hướng hoàn toàn', score: 1, tag: 'confused' }
  ]},
  { code: 'Câu 29', text: 'Hiện tại bạn có thấy mình đang thiếu thông tin hoặc thiếu một người đồng hành đáng tin cậy không?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Không, tôi có đủ thông tin và sự hỗ trợ cần thiết', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Đôi lúc cũng cần thêm vài góc nhìn để chắc chắn hơn', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Khá cần có người hướng dẫn hoặc giải đáp cụ thể hơn', score: 0.75, tag: 'confused' },
    { key: 'D', text: 'Rất cần được hỗ trợ ngay vì đang cảm thấy đơn độc, bế tắc', score: 1, tag: 'confused' }
  ]},
  { code: 'Câu 30', text: 'Ngay lúc này, điều bạn mong muốn hệ thống hỗ trợ nhất là gì?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Gợi ý thêm thử thách mới để phát huy phong độ hiện tại', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Giữ nhịp ổn định, tóm tắt lại các bước rõ ràng', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Hướng dẫn chi tiết từng bước để tháo gỡ điểm đang vướng', score: 0.75, tag: 'confused' },
    { key: 'D', text: 'Nhắc nhở cách giảm tải, nghỉ ngơi và hồi phục năng lượng', score: 1, tag: 'tired' }
  ]}
];
// Hàm đảo ngẫu nhiên thứ tự câu hỏi
function shuffleQuestions() {
  for (let i = QUESTIONS.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [QUESTIONS[i], QUESTIONS[j]] = [QUESTIONS[j], QUESTIONS[i]];
  }
  // Đánh lại số thứ tự Câu 1 -> Câu 30 cho đẹp
  QUESTIONS.forEach((q, idx) => {
    q.code = `Câu ${idx + 1}`;
  });
}
    // 5 sample presets mirroring Table 3.5 (M1 - M5)
    const SAMPLES = [
  { id: 'M1', label: 'Mẫu M1 (Tích cực)', expected: 'positive', answers: Array(30).fill(0.25) },
  { id: 'M2', label: 'Mẫu M2 (Bình ổn)',  expected: 'neutral',  answers: Array(30).fill(0.5) },
  { id: 'M3', label: 'Mẫu M3 (Căng thẳng)', expected: 'stressed', answers: Array(30).fill(0.75) },
  { id: 'M4', label: 'Mẫu M4 (Mệt mỏi)',  expected: 'tired',    answers: Array(30).fill(1) },
  { id: 'M5', label: 'Mẫu M5 (Băn khoăn)', expected: 'confused', answers: [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 1, 0.75, 0.5, 0.5, 0.75, 0.5, 0.5, 0.5, 0.75, 0.5, 0.5, 0.5, 0.5, 0.75, 0.5, 0.5, 1, 0.5, 1, 0.75, 0.5, 0.5, 0.75] }
];

    // Table 3.4 & Figure 3.3 exact metrics from report
    const CLASS_METRICS = [
      { name: 'Tích cực / Hào hứng', p: '0,6821', r: '0,8929', f1: '0,9772' },
      { name: 'Bình ổn / Trung lập', p: '0,7692', r: '0,7143', f1: '0,7407' },
      { name: 'Căng thẳng / Áp lực', p: '0,6538', r: '0,6071', f1: '0,6296' },
      { name: 'Mệt mỏi / Trầm lắng', p: '0,7500', r: '0,8571', f1: '0,8000' },
      { name: 'Băn khoăn / Cần hỗ trợ', p: '0,5926', r: '0,5714', f1: '0,5818' }
    ];

    const CONFUSION_MATRIX = [
      [25, 3, 0, 0, 0],
      [4, 20, 0, 0, 4],
      [0, 1, 17, 3, 7],
      [0, 0, 4, 24, 0],
      [0, 2, 5, 5, 16]
    ];

    // App State
    const state = {
      currentView: 'home',
      currentIndex: 0,
      answers: {}, // { questionIndex: optionKey }
      expectedLabel: '',
      showWeights: false,
      probChart: null,
      scoreChart: null
    };

    // DOM Helpers
    const $ = (id) => document.getElementById(id);

    function switchView(viewName) {
      state.currentView = viewName;
      ['home', 'quiz', 'results', 'model'].forEach(v => {
        const el = $(`view-${v}`);
        if (el) el.classList.toggle('hidden', v !== viewName);
      });
      document.querySelectorAll('.nav-btn').forEach(btn => {
        const active = btn.dataset.nav === viewName;
        btn.className = active
          ? 'nav-btn px-3 py-1.5 rounded-lg text-sm font-medium text-blue-600 bg-blue-50'
          : 'nav-btn px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100';
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (viewName === 'quiz') renderQuestion();
    }

    function initStaticContent() {
      // Home: 5 emotion classes
      const grid = $('emotionClassesGrid');
      grid.innerHTML = EMOTION_CLASSES.map(c => `
        <div class="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col gap-2 hover:shadow-sm transition">
          <div class="flex items-center justify-between">
            <span class="w-7 h-7 rounded-lg text-white text-xs font-bold flex items-center justify-center" style="background:${c.color}">${c.index}</span>
            <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full border ${c.badgeBg}">Lớp ${c.index}</span>
          </div>
          <div class="font-bold text-slate-900 text-sm">${c.name}</div>
          <p class="text-xs text-slate-500 leading-relaxed flex-1">${c.desc}</p>
        </div>
      `).join('');

      // Home: Sample buttons
      const sampleBox = $('sampleButtons');
      sampleBox.innerHTML = SAMPLES.map(s => `
        <button type="button" data-sample="${s.id}" class="sample-btn px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 text-xs sm:text-sm font-medium text-slate-700 transition">
          ${s.label}
        </button>
      `).join('');
      sampleBox.querySelectorAll('.sample-btn').forEach(btn => {
        btn.addEventListener('click', () => loadSample(btn.dataset.sample));
      });

      // Expected label select
      const sel = $('expectedLabelSelect');
      EMOTION_CLASSES.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = c.name;
        sel.appendChild(opt);
      });

      // Model view metrics table
      $('classMetricsBody').innerHTML = CLASS_METRICS.map(m => `
        <tr class="hover:bg-slate-50">
          <td class="px-3 py-2.5 font-medium text-slate-800">${m.name}</td>
          <td class="px-3 py-2.5 text-right tabular-nums text-slate-600">${m.p}</td>
          <td class="px-3 py-2.5 text-right tabular-nums text-slate-600">${m.r}</td>
          <td class="px-3 py-2.5 text-right tabular-nums font-bold text-blue-700">${m.f1}</td>
        </tr>
      `).join('');

      // Confusion Matrix
      const cmWrap = $('confusionMatrix');
      const maxVal = 25;
      let html = `<table class="w-full text-xs text-center border-collapse"><thead><tr><th class="p-2 text-slate-400">Thực \\ Dự</th>`;
      for (let i = 1; i <= 5; i++) html += `<th class="p-2 font-bold text-slate-600">${i}</th>`;
      html += `</tr></thead><tbody>`;
      CONFUSION_MATRIX.forEach((row, rIdx) => {
        html += `<tr><th class="p-2 font-bold text-slate-600">${rIdx + 1}</th>`;
        row.forEach((val, cIdx) => {
          const intensity = val / maxVal;
          const bg = val === 0 ? '#f8fafc' : `rgba(37, 99, 235, ${0.15 + intensity * 0.85})`;
          const txt = intensity > 0.5 ? '#ffffff' : '#0f172a';
          const ring = rIdx === cIdx ? 'font-extrabold' : 'font-medium';
          html += `<td class="p-2.5 border border-white rounded ${ring}" style="background:${bg};color:${txt}">${val}</td>`;
        });
        html += `</tr>`;
      });
      html += `</tbody></table>`;
      cmWrap.innerHTML = html;
    }

    function loadSample(sampleId) {
      const sample = SAMPLES.find(s => s.id === sampleId);
      if (!sample) return;
      state.answers = {};
      sample.answers.forEach((targetScore, idx) => {
        const matchOpt = QUESTIONS[idx].options.find(o => o.score === targetScore) || QUESTIONS[idx].options[0];
        state.answers[idx] = matchOpt.key;
      });
      state.expectedLabel = sample.expected;
      $('expectedLabelSelect').value = sample.expected;
      showResults();
    }

    function renderQuestion() {
      const q = QUESTIONS[state.currentIndex];
      const total = QUESTIONS.length;
      const answeredCount = Object.keys(state.answers).length;

      $('quizCounter').textContent = `Câu ${state.currentIndex + 1} / ${total}`;
      $('answeredCounter').textContent = `Đã trả lời: ${answeredCount} / ${total}`;
      $('progressBar').style.width = `${((state.currentIndex + 1) / total) * 100}%`;

      $('qCodeBadge').textContent = q.code;
      $('qCategory').textContent = q.category;
      $('qText').textContent = q.text;
      $('qHint').textContent = q.hint;

      // Pills
      $('questionPills').innerHTML = QUESTIONS.map((item, idx) => {
        const isCurrent = idx === state.currentIndex;
        const isDone = Boolean(state.answers[idx]);
        let cls = 'bg-slate-100 text-slate-500 border-slate-200';
        if (isCurrent) cls = 'bg-blue-600 text-white border-blue-600 shadow-sm';
        else if (isDone) cls = 'bg-emerald-50 text-emerald-700 border-emerald-200';
        return `<button type="button" data-idx="${idx}" class="pill-btn w-8 h-8 rounded-lg border text-xs font-bold transition ${cls}">${item.code}</button>`;
      }).join('');
      $('questionPills').querySelectorAll('.pill-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.currentIndex = Number(btn.dataset.idx);
          $('quizToast').classList.add('hidden');
          renderQuestion();
        });
      });

      // Options
      const selectedKey = state.answers[state.currentIndex];
      $('optionsContainer').innerHTML = q.options.map(opt => {
        const isSel = opt.key === selectedKey;
        const meta = LEVEL_META[opt.score];
        const weightBadge = state.showWeights
          ? `<span class="shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-full border ${meta.cls}">${meta.label}: ${opt.score.toString().replace('.', ',')}</span>`
          : '';
        return `
          <button type="button" data-key="${opt.key}" class="option-card w-full text-left flex items-center justify-between gap-3 p-4 rounded-2xl border-2 border-slate-200 bg-white hover:border-blue-300 ${isSel ? 'selected' : ''}">
            <div class="flex items-center gap-3.5">
              <span class="opt-badge shrink-0 w-9 h-9 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 font-bold text-sm flex items-center justify-center transition">
                ${opt.key}
              </span>
              <span class="text-sm sm:text-base font-medium text-slate-800 leading-snug">${opt.text}</span>
            </div>
            ${weightBadge}
          </button>
        `;
      }).join('');

      $('optionsContainer').querySelectorAll('.option-card').forEach(btn => {
        btn.addEventListener('click', () => selectOption(btn.dataset.key));
      });

      // Buttons
      $('btnPrev').disabled = state.currentIndex === 0;
      const isLast = state.currentIndex === total - 1;
      $('btnNext').classList.toggle('hidden', isLast);
      $('btnSubmitQuiz').classList.toggle('hidden', !isLast);
    }

    function selectOption(key) {
      state.answers[state.currentIndex] = key;
      $('quizToast').classList.add('hidden');
      renderQuestion();
      if (state.currentIndex < QUESTIONS.length - 1) {
        setTimeout(() => {
          if (state.currentView === 'quiz' && state.currentIndex < QUESTIONS.length - 1) {
            state.currentIndex++;
            renderQuestion();
          }
        }, 210);
      }
    }

    function computePrediction() {
      const logits = { positive: 0.2, neutral: 0.4, stressed: 0.1, tired: 0.1, confused: 0.1 };
      let totalScore = 0;
      const perQuestion = [];

      QUESTIONS.forEach((q, idx) => {
        const chosenKey = state.answers[idx];
        const opt = q.options.find(o => o.key === chosenKey);
        if (!opt) return;
        totalScore += opt.score;
        perQuestion.push({ code: q.code, text: q.text, key: opt.key, answerText: opt.text, score: opt.score });

        // Combine tag affinity + score bucket weighting (mimics ML feature contribution)
        if (opt.tag) logits[opt.tag] += (opt.score >= 0.75 ? 1.35 : 1.0);
        if (opt.score === 0.25) logits.positive += 0.9;
        else if (opt.score === 0.5) logits.neutral += 0.95;
        else if (opt.score === 0.75) {
          logits.stressed += 0.45;
          logits.confused += 0.35;
          logits.tired += 0.2;
        } else if (opt.score === 1) {
          logits.tired += 0.5;
          logits.stressed += 0.45;
          logits.confused += 0.35;
        }
      });

      // Softmax
      const ids = EMOTION_CLASSES.map(c => c.id);
      const maxLogit = Math.max(...ids.map(id => logits[id]));
      const exps = ids.map(id => Math.exp((logits[id] - maxLogit) * 0.9));
      const sumExp = exps.reduce((a, b) => a + b, 0);
      const probs = {};
      ids.forEach((id, i) => { probs[id] = (exps[i] / sumExp) * 100; });

      // Winner
      let bestClass = EMOTION_CLASSES[0];
      let bestProb = -1;
      EMOTION_CLASSES.forEach(c => {
        if (probs[c.id] > bestProb) {
          bestProb = probs[c.id];
          bestClass = c;
        }
      });

      return { totalScore, avgScore: totalScore / QUESTIONS.length, perQuestion, probs, bestClass, bestProb };
    }

    function showResults() {
      const missing = QUESTIONS.findIndex((_, i) => !state.answers[i]);
      if (missing !== -1) {
        state.currentIndex = missing;
        switchView('quiz');
        const toast = $('quizToast');
        toast.textContent = `Vui lòng trả lời câu ${QUESTIONS[missing].code} trước khi xem kết quả.`;
        toast.classList.remove('hidden');
        return;
      }

      const res = computePrediction();
      state.expectedLabel = $('expectedLabelSelect').value;

      // Update header card
      $('predictedClassName').textContent = res.bestClass.name;
      $('predictedClassDesc').textContent = res.bestClass.desc;
      $('totalScoreDisplay').textContent = res.totalScore.toFixed(2).replace('.', ',');
      $('avgScoreDisplay').textContent = `Trung bình: ${res.avgScore.toFixed(2).replace('.', ',')} / câu`;
      $('confidenceDisplay').textContent = `${res.bestProb.toFixed(2).replace('.', ',')}%`;

      // Support box styling
      const sb = $('supportBox');
      sb.className = `rounded-2xl p-4 border text-sm leading-relaxed ${res.bestClass.badgeBg}`;
      $('supportMessage').textContent = `"${res.bestClass.message}"`;
      $('supportTip').textContent = `Gợi ý thêm: ${res.bestClass.tip}`;

      // Match badge
      const mb = $('matchStatusBadge');
      if (!state.expectedLabel) {
        mb.textContent = 'Chưa đối chiếu';
        mb.className = 'text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600';
      } else if (state.expectedLabel === res.bestClass.id) {
        mb.textContent = '✓ Khớp nhãn đối chiếu';
        mb.className = 'text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800';
      } else {
        const expName = EMOTION_CLASSES.find(c => c.id === state.expectedLabel)?.short || '';
        mb.textContent = `✕ Không khớp nhãn (Chọn: ${expName})`;
        mb.className = 'text-xs font-semibold px-2.5 py-1 rounded-full bg-rose-100 text-rose-800';
      }

      // Summary table
      $('summaryTableBody').innerHTML = res.perQuestion.map(row => {
        const meta = LEVEL_META[row.score];
        return `
          <tr class="hover:bg-slate-50">
            <td class="px-4 py-3 font-bold text-slate-700">${row.code}</td>
            <td class="px-4 py-3 text-slate-700 min-w-[200px]">${row.text}</td>
            <td class="px-4 py-3 text-slate-800 font-medium">${row.key}. ${row.answerText}</td>
            <td class="px-4 py-3"><span class="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${meta.cls}">${meta.label}</span></td>
            <td class="px-4 py-3 text-right font-bold tabular-nums text-slate-900">${row.score.toFixed(2).replace('.', ',')}</td>
          </tr>
        `;
      }).join('');

      switchView('results');

      // Charts
      setTimeout(() => renderCharts(res), 60);
    }

    function renderCharts(res) {
      if (state.probChart) state.probChart.destroy();
      if (state.scoreChart) state.scoreChart.destroy();

      const ctx1 = $('probChart').getContext('2d');
      state.probChart = new Chart(ctx1, {
        type: 'bar',
        data: {
          labels: EMOTION_CLASSES.map(c => c.short),
          datasets: [{
            label: 'Xác suất (%)',
            data: EMOTION_CLASSES.map(c => Number(res.probs[c.id].toFixed(2))),
            backgroundColor: EMOTION_CLASSES.map(c => c.color),
            borderRadius: 8,
            barThickness: 22
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: (ctx) => `${ctx.parsed.x}%` } }
          },
          scales: {
            x: { beginAtZero: true, max: 100, grid: { color: '#f1f5f9' }, ticks: { callback: v => `${v}%` } },
            y: { grid: { display: false } }
          }
        }
      });

      const ctx2 = $('questionScoreChart').getContext('2d');
      state.scoreChart = new Chart(ctx2, {
        type: 'bar',
        data: {
          labels: res.perQuestion.map(q => q.code),
          datasets: [{
            label: 'Điểm câu hỏi',
            data: res.perQuestion.map(q => q.score),
            backgroundColor: res.perQuestion.map(q =>
              q.score === 0.25 ? '#10b981' : q.score === 0.5 ? '#0ea5e9' : q.score === 0.75 ? '#f59e0b' : '#ef4444'
            ),
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, max: 1.0, ticks: { stepSize: 0.25 }, grid: { color: '#f1f5f9' } },
            x: { grid: { display: false } }
          }
        }
      });
    }

    function resetQuiz() {
      state.answers = {};
      state.currentIndex = 0;
      state.expectedLabel = '';
      $('expectedLabelSelect').value = '';
      $('quizToast').classList.add('hidden');
      renderQuestion();
    }

    function bindEvents() {
      $('navLogo').addEventListener('click', () => switchView('home'));
      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => switchView(btn.dataset.nav));
      });
      $('btnStartQuiz').addEventListener('click', () => switchView('quiz'));
      $('btnGoModel').addEventListener('click', () => switchView('model'));
      $('toggleWeights').addEventListener('change', (e) => {
        state.showWeights = e.target.checked;
        renderQuestion();
      });
      $('expectedLabelSelect').addEventListener('change', (e) => {
        state.expectedLabel = e.target.value;
      });
      $('btnPrev').addEventListener('click', () => {
        if (state.currentIndex > 0) {
          state.currentIndex--;
          renderQuestion();
        }
      });
      $('btnNext').addEventListener('click', () => {
        if (state.currentIndex < QUESTIONS.length - 1) {
          state.currentIndex++;
          renderQuestion();
        }
      });
      $('btnSubmitQuiz').addEventListener('click', showResults);
      $('btnResetQuiz').addEventListener('click', resetQuiz);
      $('btnRetake').addEventListener('click', () => {
        resetQuiz();
        switchView('quiz');
      });
      $('btnCopyResult').addEventListener('click', () => {
        const res = computePrediction();
        const text = `Kết quả Đánh giá Trạng thái Cảm xúc (Nhóm 15 - ICTU)\nTrạng thái dự đoán: ${res.bestClass.name} (${res.bestProb.toFixed(2)}%)\nTổng điểm: ${res.totalScore.toFixed(2)} / ${(QUESTIONS.length).toFixed(2).replace('.', ',')}\nGợi ý: ${res.bestClass.message}`;
        const btn = $('btnCopyResult');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            btn.textContent = 'Đã sao chép ✓';
            setTimeout(() => btn.textContent = 'Sao chép tóm tắt kết quả', 1800);
          }).catch(() => fallbackCopy(text, btn));
        } else {
          fallbackCopy(text, btn);
        }
      });
    }

    function fallbackCopy(text, btn) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      document.body.removeChild(ta);
      btn.textContent = 'Đã sao chép ✓';
      setTimeout(() => btn.textContent = 'Sao chép tóm tắt kết quả', 1800);
    }

          shuffleQuestions();
initStaticContent();
bindEvents();
    // Boot
    initStaticContent();
    bindEvents();
