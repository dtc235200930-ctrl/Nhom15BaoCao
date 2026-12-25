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
  { code: 'Câu 1', text: 'Khi bị ai đó chỉ trích trước nhiều người, bạn thường phản ứng thế nào?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Phản bác ngay để bảo vệ mình', score: 0.75, tag: 'stressed' },
    { key: 'B', text: 'Cố giữ bình tĩnh, lắng nghe rồi phản hồi khi phù hợp', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Bỏ đi ngay mà không nói gì', score: 0.5, tag: 'neutral' },
    { key: 'D', text: 'Công kích lại người chỉ trích', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 2', text: 'Khi đang rất tức giận, điều nào nên làm trước khi đưa ra một quyết định quan trọng?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Quyết định ngay để giải tỏa cảm xúc', score: 0.75, tag: 'stressed' },
    { key: 'B', text: 'Tạm dừng để cảm xúc ổn định hơn rồi mới quyết định', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Để người khác quyết định thay', score: 0.5, tag: 'confused' },
    { key: 'D', text: 'Chọn phương án khiến mình hả giận nhất', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 3', text: 'Bạn đang căng thẳng vì công việc và một người vô tình làm phiền. Cách phản ứng phù hợp nhất là gì?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Cáu gắt với họ', score: 0.75, tag: 'stressed' },
    { key: 'B', text: 'Nhận ra mình đang căng thẳng và tránh trút cảm xúc lên họ', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Không nói chuyện với bất kỳ ai', score: 0.5, tag: 'tired' },
    { key: 'D', text: 'Cho rằng họ cố tình làm phiền mình', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 4', text: 'Khi một cuộc tranh luận bắt đầu trở nên căng thẳng, bạn nhận thấy mình nói ngày càng to. Bạn nên làm gì?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Tiếp tục nói to hơn để chiếm ưu thế', score: 0.75, tag: 'stressed' },
    { key: 'B', text: 'Tạm dừng, hạ giọng và tập trung lại vào vấn đề', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Bỏ đi và không bao giờ nói lại chuyện đó', score: 0.5, tag: 'neutral' },
    { key: 'D', text: 'Nhắc lại tất cả lỗi cũ của đối phương', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 5', text: 'Khi kế hoạch quan trọng bị thay đổi vào phút cuối, bạn thường nên làm gì?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Mất bình tĩnh và bỏ cuộc', score: 1, tag: 'tired' },
    { key: 'B', text: 'Chấp nhận sự thay đổi và tìm phương án thay thế', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Đổ lỗi ngay cho người khác', score: 0.75, tag: 'stressed' },
    { key: 'D', text: 'Cố giữ nguyên kế hoạch dù không còn phù hợp', score: 0.5, tag: 'confused' }
  ]},
  { code: 'Câu 6', text: 'Bạn nhận được một tin nhắn khiến mình tức giận. Cách xử lý nào thường tốt hơn?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Trả lời ngay khi đang tức', score: 0.75, tag: 'stressed' },
    { key: 'B', text: 'Dành thời gian bình tĩnh rồi mới phản hồi', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Đăng nội dung tin nhắn lên mạng xã hội', score: 1, tag: 'stressed' },
    { key: 'D', text: 'Gửi nhiều tin nhắn gay gắt liên tục', score: 0.5, tag: 'stressed' }
  ]},
  { code: 'Câu 7', text: 'Khi công việc dồn dập khiến bạn cảm thấy quá tải, điều nào hữu ích nhất?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Cố làm tất cả cùng lúc', score: 0.5, tag: 'stressed' },
    { key: 'B', text: 'Xác định việc ưu tiên và xử lý từng phần', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Bỏ hết công việc', score: 1, tag: 'tired' },
    { key: 'D', text: 'Than phiền liên tục nhưng không thay đổi cách làm', score: 0.75, tag: 'tired' }
  ]},
  { code: 'Câu 8', text: 'Khi ai đó nói điều khiến bạn khó chịu nhưng có thể họ không cố ý, bạn nên làm gì?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Phản ứng gay gắt ngay', score: 0.75, tag: 'stressed' },
    { key: 'B', text: 'Kiểm tra lại ý của họ trước khi kết luận', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Giữ giận trong lòng thật lâu', score: 0.5, tag: 'tired' },
    { key: 'D', text: 'Nói xấu họ với người khác', score: 1, tag: 'confused' }
  ]},
  { code: 'Câu 9', text: 'Bạn vừa mắc một lỗi lớn và cảm thấy hoảng. Phản ứng nào phù hợp nhất?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Che giấu lỗi bằng mọi cách', score: 0.75, tag: 'confused' },
    { key: 'B', text: 'Bình tĩnh đánh giá hậu quả và tìm cách khắc phục', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Tự trách mình liên tục', score: 0.5, tag: 'tired' },
    { key: 'D', text: 'Đổ lỗi ngay cho người khác', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 10', text: 'Khi cảm thấy lo lắng trước một sự kiện quan trọng, điều nào hữu ích nhất?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Tưởng tượng tất cả tình huống xấu nhất', score: 0.75, tag: 'stressed' },
    { key: 'B', text: 'Chuẩn bị những gì có thể kiểm soát và chấp nhận phần không thể kiểm soát', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Hủy sự kiện chỉ vì đang lo', score: 1, tag: 'tired' },
    { key: 'D', text: 'Giả vờ rằng mình không hề lo lắng', score: 0.5, tag: 'neutral' }
  ]},
  { code: 'Câu 11', text: 'Khi ai đó từ chối đề nghị của bạn, phản ứng nào thể hiện khả năng kiểm soát cảm xúc tốt nhất?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Tức giận vì cảm thấy bị coi thường', score: 0.75, tag: 'stressed' },
    { key: 'B', text: 'Chấp nhận câu trả lời và xem xét lý do nếu cần', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Ép họ phải đồng ý', score: 1, tag: 'stressed' },
    { key: 'D', text: 'Không nói chuyện với họ nữa', score: 0.5, tag: 'tired' }
  ]},
  { code: 'Câu 12', text: 'Bạn đang rất mệt và nhận thấy mình dễ cáu hơn bình thường. Bạn nên làm gì?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Tiếp tục làm mọi việc như bình thường và mặc kệ', score: 0.5, tag: 'tired' },
    { key: 'B', text: 'Nhận ra trạng thái của mình và hạn chế phản ứng vội vàng', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Cho rằng mọi người hôm nay đều khó chịu', score: 0.75, tag: 'confused' },
    { key: 'D', text: 'Tranh luận để giải tỏa cảm xúc', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 13', text: 'Khi một việc nhỏ liên tục không thuận lợi, bạn bắt đầu bực bội. Cách nào phù hợp nhất?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Đập hoặc ném đồ để giải tỏa', score: 1, tag: 'stressed' },
    { key: 'B', text: 'Tạm dừng vài phút rồi quay lại xử lý', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Bỏ cuộc ngay', score: 0.5, tag: 'tired' },
    { key: 'D', text: 'Trút giận lên người bên cạnh', score: 0.75, tag: 'stressed' }
  ]},
  { code: 'Câu 14', text: "Trong lúc bị áp lực, bạn nhận thấy mình suy nghĩ theo kiểu 'mọi thứ đều sẽ thất bại'. Bạn nên làm gì?", hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Tin ngay suy nghĩ đó', score: 0.75, tag: 'tired' },
    { key: 'B', text: 'Nhận ra đây có thể là phản ứng do căng thẳng và xem lại dữ kiện thực tế', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Bỏ hết kế hoạch', score: 1, tag: 'tired' },
    { key: 'D', text: 'Tìm người để trách', score: 0.5, tag: 'stressed' }
  ]},
  { code: 'Câu 15', text: 'Khi người khác đang tức giận với bạn, điều nào thường giúp tình huống không căng thẳng thêm?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Tức giận lại để họ biết cảm giác của mình', score: 0.75, tag: 'stressed' },
    { key: 'B', text: 'Giữ giọng bình tĩnh và tập trung vào điều họ đang muốn truyền đạt', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Cắt ngang liên tục', score: 0.5, tag: 'stressed' },
    { key: 'D', text: 'Chế giễu phản ứng của họ', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 16', text: 'Khi nhận được một lời góp ý khiến bạn cảm thấy tự ái, điều nào nên làm?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Bác bỏ ngay mọi điều họ nói', score: 0.5, tag: 'neutral' },
    { key: 'B', text: 'Tách cảm giác tự ái khỏi nội dung góp ý và xem phần nào hữu ích', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Tìm lỗi của người góp ý để phản công', score: 1, tag: 'stressed' },
    { key: 'D', text: 'Không bao giờ nghe góp ý nữa', score: 0.75, tag: 'confused' }
  ]},
  { code: 'Câu 17', text: 'Bạn bị trễ vì một sự cố ngoài ý muốn và đang rất sốt ruột. Cách xử lý nào phù hợp nhất?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Cáu gắt với tất cả mọi người', score: 1, tag: 'stressed' },
    { key: 'B', text: 'Thông báo cho người liên quan và tập trung vào những gì mình còn có thể xử lý', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Liên tục tự trách bản thân', score: 0.5, tag: 'tired' },
    { key: 'D', text: 'Bỏ luôn kế hoạch trong ngày', score: 0.75, tag: 'tired' }
  ]},
  { code: 'Câu 18', text: 'Khi bạn cảm thấy thất vọng vì kết quả không như mong đợi, điều nào tích cực nhất?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Cho phép mình thất vọng nhưng không để cảm xúc quyết định mọi hành động tiếp theo', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Giả vờ rằng mình hoàn toàn không quan tâm', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Từ bỏ ngay mục tiêu', score: 0.75, tag: 'tired' },
    { key: 'D', text: 'Đổ lỗi cho tất cả mọi người', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 19', text: 'Khi bạn cảm thấy mình sắp nói điều có thể khiến người khác tổn thương, cách nào phù hợp nhất?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Nói ngay vì đó là cảm xúc thật', score: 0.75, tag: 'stressed' },
    { key: 'B', text: 'Dừng lại và cân nhắc cách diễn đạt trước khi nói', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Nói nặng hơn để họ nhớ', score: 1, tag: 'stressed' },
    { key: 'D', text: 'Không bao giờ nói về vấn đề đó nữa', score: 0.5, tag: 'neutral' }
  ]},
  { code: 'Câu 20', text: 'Khi có quá nhiều việc không thể hoàn thành cùng lúc, bạn nên làm gì?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Cố làm tất cả cùng một lúc', score: 0.5, tag: 'stressed' },
    { key: 'B', text: 'Sắp xếp ưu tiên, điều chỉnh kỳ vọng và xử lý từng việc', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Không làm gì vì quá áp lực', score: 1, tag: 'tired' },
    { key: 'D', text: 'Tức giận vì mọi người giao quá nhiều việc', score: 0.75, tag: 'stressed' }
  ]},
  { code: 'Câu 21', text: 'Bạn nhận được tin xấu ngay trước khi phải tham gia một cuộc họp quan trọng. Điều nào phù hợp nhất?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Giả vờ như không có cảm xúc gì', score: 0.5, tag: 'neutral' },
    { key: 'B', text: 'Nhận diện cảm xúc, dành vài phút ổn định và quyết định cách xử lý phù hợp', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Trút cảm xúc lên những người trong cuộc họp', score: 1, tag: 'stressed' },
    { key: 'D', text: 'Bỏ cuộc họp mà không thông báo', score: 0.75, tag: 'confused' }
  ]},
  { code: 'Câu 22', text: 'Khi một người liên tục làm bạn khó chịu, điều nào hiệu quả hơn việc giữ tức giận trong lòng?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Nói chuyện rõ ràng về hành vi khiến bạn khó chịu', score: 0.25, tag: 'positive' },
    { key: 'B', text: 'Chờ đến khi quá tức rồi bùng nổ', score: 0.75, tag: 'stressed' },
    { key: 'C', text: 'Nói xấu họ với nhiều người', score: 0.5, tag: 'confused' },
    { key: 'D', text: 'Cố tình làm họ khó chịu lại', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 23', text: 'Khi cảm xúc tiêu cực kéo dài và bạn khó tập trung, điều nào nên làm?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Ép bản thân không được cảm thấy như vậy', score: 0.5, tag: 'neutral' },
    { key: 'B', text: 'Nhận diện cảm xúc, tìm nguyên nhân và lựa chọn cách hỗ trợ bản thân phù hợp', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Trút cảm xúc lên người khác', score: 1, tag: 'stressed' },
    { key: 'D', text: 'Cố gắng không nghĩ đến bất cứ điều gì', score: 0.75, tag: 'tired' }
  ]},
  { code: 'Câu 24', text: 'Bạn đang làm việc dưới áp lực thời gian và mắc một lỗi nhỏ. Phản ứng nào hiệu quả nhất?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Hoảng lên và nghĩ rằng mọi thứ đã hỏng', score: 0.75, tag: 'stressed' },
    { key: 'B', text: 'Xác định mức độ ảnh hưởng, sửa lỗi rồi tiếp tục', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Tự trách mình đến mức không thể làm tiếp', score: 0.5, tag: 'tired' },
    { key: 'D', text: 'Che giấu lỗi dù có thể gây hậu quả', score: 1, tag: 'confused' }
  ]},
  { code: 'Câu 25', text: 'Khi một người khiến bạn thất vọng nhiều lần, cách phản ứng nào cân bằng nhất?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Bùng nổ và nói tất cả những điều khó nghe', score: 0.75, tag: 'stressed' },
    { key: 'B', text: 'Bình tĩnh trao đổi, đặt giới hạn và điều chỉnh kỳ vọng nếu cần', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Giả vờ rằng mọi chuyện đều ổn', score: 0.5, tag: 'neutral' },
    { key: 'D', text: 'Cố trả đũa họ', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 26', text: 'Khi bạn nhận thấy mình đang suy nghĩ quá nhiều về một chuyện đã xảy ra, điều nào hữu ích nhất?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Tiếp tục nghĩ cho đến khi tìm được mọi khả năng có thể xảy ra', score: 0.5, tag: 'confused' },
    { key: 'B', text: 'Xác định điều có thể học được rồi chuyển sự chú ý sang việc mình có thể làm hiện tại', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Tự trách mình liên tục', score: 0.75, tag: 'tired' },
    { key: 'D', text: 'Tránh mọi tình huống tương tự trong tương lai', score: 1, tag: 'confused' }
  ]},
  { code: 'Câu 27',text: 'Khi bạn rất phấn khích về một cơ hội mới, điều nào vẫn quan trọng?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Quyết định càng nhanh càng tốt', score: 0.5, tag: 'neutral' },
    { key: 'B', text: 'Vẫn xem xét rủi ro và thông tin thực tế trước khi quyết định', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Cho rằng cảm giác tích cực luôn chứng minh quyết định đúng', score: 0.75, tag: 'confused' },
    { key: 'D', text: 'Bỏ qua mọi lời khuyên trái chiều', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 28', text: 'Khi xảy ra mâu thuẫn, bạn thấy mình muốn nhắc lại những lỗi từ rất lâu của đối phương. Điều nào tốt hơn?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Nhắc tất cả để giành lợi thế', score: 0.75, tag: 'stressed' },
    { key: 'B', text: 'Tập trung vào vấn đề hiện tại và điều cần giải quyết', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Không nói gì và giữ sự tức giận', score: 0.5, tag: 'tired' },
    { key: 'D', text: 'Kết thúc mối quan hệ ngay', score: 1, tag: 'stressed' }
  ]},
  { code: 'Câu 29', text: 'Khi cảm thấy áp lực kéo dài, cách nào thể hiện khả năng quản lý cảm xúc tốt hơn?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Tiếp tục chịu đựng cho đến khi không thể nữa', score: 0.75, tag: 'tired' },
    { key: 'B', text: 'Nhận biết giới hạn, điều chỉnh khối lượng công việc và tìm sự hỗ trợ khi cần', score: 0.25, tag: 'positive' },
    { key: 'C', text: 'Giả vờ rằng mình hoàn toàn ổn', score: 0.5, tag: 'neutral' },
    { key: 'D', text: 'Ngừng mọi trách nhiệm ngay lập tức', score: 1, tag: 'tired' }
  ]},
  { code: 'Câu 30', text: 'Điều nào mô tả chính xác nhất một người có khả năng kiểm soát cảm xúc tốt?', hint: 'Chọn phương án phù hợp nhất với bạn', options: [
    { key: 'A', text: 'Không bao giờ tức giận, buồn hay lo lắng', score: 0.75, tag: 'confused' },
    { key: 'B', text: 'Luôn giấu cảm xúc để người khác không biết', score: 0.5, tag: 'neutral' },
    { key: 'C', text: 'Nhận biết cảm xúc nhưng vẫn lựa chọn cách phản ứng phù hợp với tình huống', score: 0.25, tag: 'positive' },
    { key: 'D', text: 'Luôn nhường nhịn người khác để tránh xung đột', score: 1, tag: 'tired' }
  ]}
];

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

    // Boot
    initStaticContent();
    bindEvents();
