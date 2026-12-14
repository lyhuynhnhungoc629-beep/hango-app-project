import type {
  BookGrammarLesson,
  BookVocabLesson,
  HangoBook,
} from '@/lib/hango-books-data'

type CompactLessonSeed = {
  titleKo: string
  titleVi: string
  words: Array<[string, string, string, string, string]>
  grammarTitleKo: string
  patterns: Array<[string, string, string, string, string]>
}

function buildBook(
  meta: Omit<HangoBook, 'vocabLessons' | 'grammarLessons'>,
  lessons: CompactLessonSeed[],
): HangoBook {
  const vocabLessons: BookVocabLesson[] = lessons.map((l, idx) => ({
    id: `b${meta.level}-v${idx + 1}`,
    number: idx + 1,
    titleKo: l.titleKo,
    titleVi: l.titleVi,
    words: l.words.map(([ko, roman, vi, exampleKo, exampleVi]) => ({
      ko,
      roman,
      vi,
      exampleKo,
      exampleVi,
    })),
  }))

  const grammarLessons: BookGrammarLesson[] = lessons.map((l, idx) => ({
    id: `b${meta.level}-g${idx + 1}`,
    number: idx + 1,
    titleKo: `${l.titleKo} · ${l.grammarTitleKo}`,
    titleVi: `Bài ${String(idx + 1).padStart(2, '0')}: ${l.titleVi}`,
    patterns: l.patterns.map(([pattern, meaningVi, usage, exampleKo, exampleVi]) => ({
      pattern,
      meaningVi,
      usage,
      exampleKo,
      exampleVi,
    })),
  }))

  return { ...meta, vocabLessons, grammarLessons }
}

const BOOK_2 = buildBook(
  {
    level: 2,
    title: 'HANGO TOPIK 2',
    bookName: 'Giáo trình Tiếng Hàn Tổng Hợp — Sơ cấp 2',
    pdfFileName: 'Ebook GT Tieng Han Tong Hop - So Cap 2.pdf',
    topikBadge: 'TOPIK I',
    coverImage: '/images/books/hango-book-2.png',
    shortDesc: '15 bài Sơ cấp 2: Quê hương, Điện thoại (2), Mua hàng (2), Bệnh viện, Bưu điện, Ngân hàng, Du lịch...',
    fullDesc:
      'Trọn bộ 15 bài Từ vựng & 15 bài Ngữ pháp chuẩn Giáo trình Tiếng Hàn Tổng Hợp Sơ cấp 2, giúp bạn chinh phục vững chắc TOPIK I (Cấp 2).',
  },
  [
    {
      titleKo: '고향',
      titleVi: 'Quê hương',
      words: [
        ['고향', 'go-hyang', 'Quê hương', '제 고향은 하노이예요.', 'Quê hương tôi là Hà Nội.'],
        ['유명하다', 'yu-myeong-ha-da', 'Nổi tiếng', '이곳은 음식이 유명해요.', 'Nơi này nổi tiếng về ẩm thực.'],
        ['경치', 'gyeong-chi', 'Phong cảnh', '고향 경치가 정말 아름다워요.', 'Phong cảnh quê hương thật đẹp.'],
        ['복잡하다', 'bok-ja-pa-da', 'Đông đúc, phức tạp', '도시는 차가 많아서 복잡해요.', 'Thành phố nhiều xe nên đông đúc.'],
      ],
      grammarTitleKo: '-(으)ㄴ/는데, 보다, 제일/가장',
      patterns: [
        ['A-(으)ㄴ데 / V-는데', 'Nhưng / Mà (dẫn dắt bối cảnh)', 'Nối hai vế tương phản hoặc nêu nền cho vế sau.', '제 고향은 작은데 경치가 아주 예뻐요.', 'Quê tôi nhỏ nhưng phong cảnh rất đẹp.'],
        ['N + 보다 · 제일/가장', 'Hơn N · Nhất', 'Dùng để so sánh hơn và so sánh nhất.', '서울이 부산보다 더 커요.', 'Seoul lớn hơn Busan.'],
      ],
    },
    {
      titleKo: '전화 (2)',
      titleVi: 'Điện thoại (2)',
      words: [
        ['메모', 'me-mo', 'Ghi chú', '메모를 남겨 주세요.', 'Xin hãy để lại lời nhắn.'],
        ['전달하다', 'jeon-dal-ha-da', 'Chuyển lời', '돌아오면 꼭 전달해 드릴게요.', 'Khi anh ấy về tôi nhất định sẽ chuyển lời.'],
        ['연락하다', 'yeol-la-ka-da', 'Liên lạc', '도착하면 바로 연락할게요.', 'Đến nơi tôi sẽ liên lạc ngay.'],
        ['잘못 걸다', 'jal-mot geol-da', 'Gọi nhầm số', '전화번호를 잘못 거셨어요.', 'Bạn gọi nhầm số rồi ạ.'],
      ],
      grammarTitleKo: '-(으)ㄹ게요, -아/어 주다, -(으)니까',
      patterns: [
        ['V + -(으)ㄹ게요', 'Tôi sẽ ... (hứa hẹn với người nghe)', 'Chỉ dùng với chủ ngữ ngôi thứ nhất.', '나중에 다시 전화할게요.', 'Lát nữa tôi sẽ gọi lại nhé.'],
        ['V + -아/어 주다 (드리다)', 'Làm giúp ai đó việc gì', 'Dùng 드리다 khi người nhận là bề trên.', '선생님께 메모를 전해 드렸어요.', 'Tôi đã chuyển lời nhắn cho thầy.'],
      ],
    },
    {
      titleKo: '물건 사기 (2)',
      titleVi: 'Mua hàng (2) & Trang phục',
      words: [
        ['입어 보다', 'i-beo bo-da', 'Mặc thử', '이 치마를 입어 봐도 돼요?', 'Tôi mặc thử chiếc váy này được không?'],
        ['어울리다', 'eo-ul-li-da', 'Hợp, vừa vặn', '그 색깔이 아주 잘 어울려요.', 'Màu đó rất hợp với bạn.'],
        ['교환하다', 'gyo-hwan-ha-da', 'Đổi hàng', '사이즈가 작아서 교환하고 싶어요.', 'Vì cỡ nhỏ nên tôi muốn đổi.'],
        ['환불하다', 'hwan-bul-ha-da', 'Hoàn tiền', '영수증이 있으면 환불할 수 있어요.', 'Có hóa đơn thì có thể hoàn tiền.'],
      ],
      grammarTitleKo: '-아/어 보다, -(으)ㄴ/는 것, -아/어도 되다',
      patterns: [
        ['V + -아/어 보다', 'Thử làm gì', 'Diễn tả hành động thử nghiệm.', '이 구두를 신어 보세요.', 'Bạn hãy mang thử đôi giày này xem.'],
        ['V + -아/어도 되다', 'Làm gì cũng được (xin phép)', 'Dùng để xin phép hoặc cho phép.', '여기서 사진을 찍어도 돼요?', 'Chụp ảnh ở đây có được không?'],
      ],
    },
    {
      titleKo: '병원',
      titleVi: 'Bệnh viện',
      words: [
        ['감기에 걸리다', 'gam-gi-e geol-li-da', 'Bị cảm cúm', '감기에 걸려서 기침을 해요.', 'Tôi bị cảm nên ho.'],
        ['열이 나다', 'yeo-ri na-da', 'Bị sốt', '어제부터 열이 나고 머리가 아파요.', 'Từ hôm qua tôi bị sốt và đau đầu.'],
        ['진찰', 'jin-chal', 'Khám bệnh', '의사 선생님께 진찰을 받았어요.', 'Tôi đã được bác sĩ khám.'],
        ['처방전', 'cheo-bang-jeon', 'Đơn thuốc', '처방전을 약국에 내세요.', 'Hãy đưa đơn thuốc cho hiệu thuốc.'],
      ],
      grammarTitleKo: '-(으)면 안 되다, -아야/어야 되다, -(으)니까',
      patterns: [
        ['V + -(으)면 안 되다', 'Không được làm V', 'Diễn tả sự cấm đoán hoặc khuyên không nên làm.', '차가운 물을 마시면 안 돼요.', 'Không được uống nước lạnh.'],
        ['V + -아야/어야 되다 (하다)', 'Phải làm V', 'Diễn tả nghĩa vụ hoặc sự cần thiết.', '식사 후에 약을 먹어야 해요.', 'Sau bữa ăn phải uống thuốc.'],
      ],
    },
    {
      titleKo: '우체국',
      titleVi: 'Bưu điện',
      words: [
        ['소포', 'so-po', 'Bưu kiện', '고향에 소포를 보내려고 해요.', 'Tôi định gửi bưu kiện về quê.'],
        ['우표', 'u-pyo', 'Tem thư', '봉투에 우표를 붙였어요.', 'Tôi đã dán tem lên phong bì.'],
        ['항공편', 'hang-gong-pyeon', 'Đường hàng không', '항공편으로 보내면 며칠 걸려요?', 'Gửi đường hàng không mất mấy ngày?'],
        ['주소', 'ju-so', 'Địa chỉ', '받는 사람 주소를 정확히 쓰세요.', 'Hãy viết chính xác địa chỉ người nhận.'],
      ],
      grammarTitleKo: '-(으)면, -(으)려면, -기 전에',
      patterns: [
        ['V + -(으)려면', 'Nếu muốn làm V thì...', 'Kết hợp giữa -(으)려고 và -(으)면.', '베트남에 소포를 보내려면 저울에 올려놓으세요.', 'Nếu muốn gửi bưu kiện về Việt Nam hãy đặt lên cân.'],
        ['V + -기 전에', 'Trước khi làm V', 'Chỉ thứ tự thời gian trước một hành động.', '편지를 보내기 전에 주소를 확인하세요.', 'Trước khi gửi thư hãy kiểm tra địa chỉ.'],
      ],
    },
    {
      titleKo: '은행',
      titleVi: 'Ngân hàng',
      words: [
        ['통장', 'tong-jang', 'Sổ ngân hàng', '은행에서 통장을 만들었어요.', 'Tôi đã làm sổ ngân hàng.'],
        ['환전하다', 'hwan-jeon-ha-da', 'Đổi tiền', '달러를 원화로 환전했어요.', 'Tôi đã đổi USD sang KRW.'],
        ['송금하다', 'song-geum-ha-da', 'Chuyển khoản', '가족에게 돈을 송금했어요.', 'Tôi đã chuyển tiền cho gia đình.'],
        ['신분증', 'sin-bun-jeung', 'Giấy tờ tùy thân', '여권이나 신분증을 보여 주세요.', 'Vui lòng xuất trình hộ chiếu hoặc CMND.'],
      ],
      grammarTitleKo: '-(으)ㄴ 후에, -기 때문에, -(으)ㄹ 때',
      patterns: [
        ['V + -(으)ㄴ 후에', 'Sau khi làm V', 'Diễn tả hành động xảy ra sau hành động khác.', '신청서를 쓴 후에 번호표를 뽑으세요.', 'Sau khi điền đơn hãy lấy số thứ tự.'],
        ['V/A + -(으)ㄹ 때', 'Khi, lúc ...', 'Xác định thời điểm diễn ra hành động.', '환전할 때 여권이 필요해요.', 'Khi đổi tiền cần có hộ chiếu.'],
      ],
    },
    {
      titleKo: '교통 (2)',
      titleVi: 'Giao thông (2) & Hỏi đường',
      words: [
        ['횡단보도', 'hoeng-dan-bo-do', 'Vạch sang đường', '횡단보도를 건너서 직진하세요.', 'Qua vạch sang đường rồi đi thẳng.'],
        ['사거리', 'sa-geo-ri', 'Ngã tư', '사거리에서 좌회전하세요.', 'Hãy rẽ trái ở ngã tư.'],
        ['막히다', 'ma-ki-da', 'Tắc đường', '퇴근 시간이라서 길이 막혀요.', 'Vì giờ tan tầm nên đường bị tắc.'],
        ['정류장', 'jeong-nyu-jang', 'Trạm xe buýt', '버스 정류장이 바로 앞에 있어요.', 'Trạm xe buýt ở ngay phía trước.'],
      ],
      grammarTitleKo: '-(으)면서, -다가, -(으)ㄹ 수 있다',
      patterns: [
        ['V + -(으)면서', 'Vừa ... vừa ...', 'Hai hành động diễn ra đồng thời bởi cùng một chủ ngữ.', '음악을 들으면서 버스를 기다려요.', 'Tôi vừa nghe nhạc vừa đợi xe buýt.'],
        ['V + -다가', 'Đang ... thì (chuyển hành động)', 'Hành động trước dừng lại để chuyển sang hành động sau.', '똑바로 가다가 오른쪽으로 도세요.', 'Đi thẳng rồi rẽ sang phải.'],
      ],
    },
    {
      titleKo: '초대',
      titleVi: 'Lời mời & Tiếp khách',
      words: [
        ['집들이', 'jip-deu-ri', 'Tiệc tân gia', '새 집으로 이사해서 집들이를 해요.', 'Chuyển sang nhà mới nên tổ chức tân gia.'],
        ['준비하다', 'jun-bi-ha-da', 'Chuẩn bị', '손님을 위해 음식을 준비했어요.', 'Tôi đã chuẩn bị đồ ăn cho khách.'],
        ['도착하다', 'do-cha-ka-da', 'Đến nơi', '조금 전에 집에 도착했어요.', 'Tôi vừa mới đến nhà.'],
        ['대접하다', 'dae-jeo-pa-da', 'Chiêu đãi', '맛있는 저녁을 대접해 주셔서 감사해요.', 'Cảm ơn đã chiêu đãi bữa tối ngon miệng.'],
      ],
      grammarTitleKo: '-아/어 보이다, -게 되다, -(으)ㄹ 것 같다',
      patterns: [
        ['A + -아/어 보이다', 'Trông có vẻ...', 'Đánh giá dựa trên quan sát bề ngoài.', '이 음식이 정말 맛있어 보여요.', 'Món ăn này trông ngon thật đấy.'],
        ['V/A + -(으)ㄹ 것 같다', 'Có vẻ sẽ / Hình như...', 'Phỏng đoán nhẹ nhàng về hiện tại hoặc tương lai.', '손님들이 곧 도착할 것 같아요.', 'Có vẻ khách sắp đến rồi.'],
      ],
    },
    {
      titleKo: '여행',
      titleVi: 'Du lịch',
      words: [
        ['예약하다', 'ye-ya-ka-da', 'Đặt trước', '호텔 방을 미리 예약했어요.', 'Tôi đã đặt trước phòng khách sạn.'],
        ['관광지', 'gwan-gwang-ji', 'Điểm du lịch', '유명한 관광지를 구경했어요.', 'Tôi đã tham quan các điểm du lịch nổi tiếng.'],
        ['짐을 싸다', 'ji-meul ssa-da', 'Đóng gói hành lý', '여행 가기 전에 짐을 쌌어요.', 'Trước khi đi du lịch tôi đã xếp hành lý.'],
        ['기념품', 'gi-nyeom-pum', 'Quà lưu niệm', '가족들에게 줄 기념품을 샀어요.', 'Tôi mua quà lưu niệm tặng gia đình.'],
      ],
      grammarTitleKo: '-(으)ㄴ 적이 있다/없다, -기로 하다',
      patterns: [
        ['V + -(으)ㄴ 적이 있다/없다', 'Đã từng / Chưa từng', 'Nói về kinh nghiệm đã trải qua.', '제주도에 가 본 적이 있어요?', 'Bạn đã từng đi đảo Jeju chưa?'],
        ['V + -기로 하다', 'Quyết định làm V', 'Diễn tả quyết định hoặc lời hứa đã chốt.', '이번 방학에 부산에 가기로 했어요.', 'Kỳ nghỉ này chúng tôi quyết định đi Busan.'],
      ],
    },
    {
      titleKo: '외모와 성격',
      titleVi: 'Ngoại hình và tính cách',
      words: [
        ['키가 크다', 'ki-ga keu-da', 'Cao', '그 사람은 키가 크고 날씬해요.', 'Người đó cao và thon thả.'],
        ['친절하다', 'chin-jeol-ha-da', 'Thân thiện, tốt bụng', '한국 친구들이 아주 친절해요.', 'Các bạn Hàn Quốc rất thân thiện.'],
        ['성격', 'seong-kyeok', 'Tính cách', '수진 씨는 성격이 활발해요.', 'Sujin có tính cách hoạt bát.'],
        ['안경을 쓰다', 'an-gyeong-eul sseu-da', 'Đeo kính', '안경을 쓴 사람이 제 동생이에요.', 'Người đeo kính là em tôi.'],
      ],
      grammarTitleKo: 'Định ngữ A-(으)ㄴ N · V-는 N',
      patterns: [
        ['A-(으)ㄴ N / V-는 N', 'N mà ... (Định ngữ bổ nghĩa danh từ)', 'Biến tính từ/động từ thành định ngữ đứng trước danh từ.', '저기서 웃고 있는 사람이 민수 씨예요.', 'Người đang cười ở đằng kia là Minsu.'],
      ],
    },
    {
      titleKo: '약속',
      titleVi: 'Cuộc hẹn',
      words: [
        ['약속을 지키다', 'yak-so-geul ji-ki-da', 'Giữ lời hứa / đúng hẹn', '약속 시간을 꼭 지켜야 해요.', 'Nhất định phải giữ đúng giờ hẹn.'],
        ['늦다', 'neut-da', 'Muộn, trễ', '차가 막혀서 약속에 늦었어요.', 'Vì tắc đường nên tôi đến hẹn muộn.'],
        ['미루다', 'mi-ru-da', 'Hoãn lại', '약속을 다음 주로 미뤘어요.', 'Tôi đã hoãn cuộc hẹn sang tuần sau.'],
        ['취소하다', 'chwi-so-ha-da', 'Hủy bỏ', '갑자기 일이 생겨서 약속을 취소했어요.', 'Đột nhiên có việc nên tôi đã hủy hẹn.'],
      ],
      grammarTitleKo: '-기 때문에, -(으)ㄹ 줄 알다/모르다',
      patterns: [
        ['V/A + -기 때문에', 'Bởi vì ...', 'Nêu nguyên nhân rõ ràng (không dùng với mệnh lệnh).', '급한 일이 생겼기 때문에 못 가요.', 'Vì có việc gấp nên tôi không đi được.'],
      ],
    },
    {
      titleKo: '한국 생활',
      titleVi: 'Cuộc sống ở Hàn Quốc',
      words: [
        ['적응하다', 'jeo-geung-ha-da', 'Thích nghi', '이제 한국 생활에 많이 적응했어요.', 'Giờ tôi đã thích nghi nhiều với cuộc sống ở Hàn Quốc.'],
        ['예절', 'ye-jeol', 'Phép lịch sự, lễ nghi', '한국의 식사 예절을 배웠어요.', 'Tôi đã học lễ nghi ăn uống của Hàn Quốc.'],
        ['어른', 'eo-reun', 'Người lớn tuổi', '어른께는 두 손으로 물건을 드려요.', 'Với người lớn tuổi phải đưa đồ bằng hai tay.'],
        ['신발을 벗다', 'sin-ba-reul beot-da', 'Cởi giày', '집에 들어갈 때 신발을 벗어요.', 'Khi vào nhà phải cởi giày.'],
      ],
      grammarTitleKo: '-(으)ㄴ 지 되다, -게 되다',
      patterns: [
        ['V + -(으)ㄴ 지 (thời gian) 되다', 'Đã được (bao lâu) kể từ khi...', 'Tính khoảng thời gian từ lúc hành động xảy ra.', '한국어를 배운 지 1년이 되었어요.', 'Tôi học tiếng Hàn được 1 năm rồi.'],
      ],
    },
    {
      titleKo: '계획과 희망',
      titleVi: 'Kế hoạch và hy vọng',
      words: [
        ['계획', 'gye-hoek', 'Kế hoạch', '방학 계획을 세웠어요.', 'Tôi đã lập kế hoạch cho kỳ nghỉ.'],
        ['합격하다', 'hap-kyeo-ka-da', 'Thi đỗ', 'TOPIK 시험에 꼭 합격하고 싶어요.', 'Tôi rất muốn thi đỗ kỳ thi TOPIK.'],
        ['취직하다', 'chwi-ji-ka-da', 'Xin việc, đi làm', '졸업 후에 한국 회사에 취직할 거예요.', 'Sau khi tốt nghiệp tôi sẽ vào làm công ty Hàn Quốc.'],
        ['꿈', 'kkum', 'Ước mơ', '제 꿈은 통역사가 되는 거예요.', 'Ước mơ của tôi là trở thành phiên dịch viên.'],
      ],
      grammarTitleKo: '-았/었으면 좋겠다, -(으)려고',
      patterns: [
        ['V/A + -았/었으면 좋겠다', 'Ước gì / Mong rằng...', 'Bày tỏ mong muốn, hy vọng.', '이번 시험에 좋은 점수를 받았으면 좋겠어요.', 'Ước gì kỳ thi này đạt điểm cao.'],
      ],
    },
    {
      titleKo: '문화와 명절',
      titleVi: 'Văn hóa và ngày lễ',
      words: [
        ['설날', 'seol-lal', 'Tết Nguyên Đán', '설날에 떡국을 먹어요.', 'Ngày Tết ăn canh bánh gạo.'],
        ['추석', 'chu-seok', 'Tết Trung Thu', '추석에 온 가족이 모여요.', 'Tết Trung Thu cả gia đình sum họp.'],
        ['한복', 'han-bok', 'Áo Hanbok', '명절에 예쁜 한복을 입어요.', 'Ngày lễ mặc áo Hanbok đẹp.'],
        ['세배하다', 'se-bae-ha-da', 'Cúi lạy chúc Tết', '어른들께 세배를 드려요.', 'Cúi lạy chúc Tết người lớn.'],
      ],
      grammarTitleKo: '-(으)ㄴ/는 동안, -거나',
      patterns: [
        ['V-는 동안 / N 동안', 'Trong suốt khoảng thời gian...', 'Chỉ khoảng thời gian diễn ra sự việc.', '연휴 동안 고향에 다녀왔어요.', 'Trong suốt kỳ nghỉ lễ tôi đã về quê.'],
      ],
    },
    {
      titleKo: '감정과 조언',
      titleVi: 'Cảm xúc và lời khuyên',
      words: [
        ['기쁘다', 'gi-ppeu-da', 'Vui mừng', '합격 소식을 들어서 정말 기뻐요.', 'Nghe tin đỗ tôi vui lắm.'],
        ['걱정하다', 'geok-jeong-ha-da', 'Lo lắng', '너무 걱정하지 마세요.', 'Đừng lo lắng quá nhé.'],
        ['스트레스', 'seu-teu-re-seu', 'Căng thẳng, stress', '운동으로 스트레스를 풀어요.', 'Tôi giải tỏa căng thẳng bằng thể thao.'],
        ['응원하다', 'eung-won-ha-da', 'Cổ vũ', '항상 응원할게요!', 'Tôi sẽ luôn cổ vũ bạn!'],
      ],
      grammarTitleKo: '-지 말다, -(으)ㄹ 거예요 (phỏng đoán)',
      patterns: [
        ['V + -지 마세요', 'Đừng làm V', 'Câu khuyên ngăn hoặc cấm đoán lịch sự.', '포기하지 말고 끝까지 해 보세요.', 'Đừng bỏ cuộc mà hãy thử làm đến cùng nhé.'],
      ],
    },
  ],
)

const BOOK_3 = buildBook(
  {
    level: 3,
    title: 'HANGO TOPIK 3',
    bookName: 'Giáo trình Tiếng Hàn Tổng Hợp — Trung cấp 3',
    pdfFileName: 'Ebook GT Tieng Han Tong Hop - Trung Cap 3.pdf',
    topikBadge: 'TOPIK II',
    coverImage: '/images/books/hango-book-3.png',
    shortDesc: '15 bài Trung cấp 3: Quan hệ xã hội, Giao tiếp, Tiêu dùng, Môi trường, Công việc, Văn hóa & Câu gián tiếp',
    fullDesc:
      'Trọn bộ 15 bài Từ vựng & 15 bài Ngữ pháp chuẩn Giáo trình Tiếng Hàn Tổng Hợp Trung cấp 3, nền tảng cốt lõi cho TOPIK II cấp 3.',
  },
  [
    {
      titleKo: '대인 관계',
      titleVi: 'Quan hệ giao tiếp xã hội',
      words: [
        ['적극적이다', 'jeok-geuk-jeo-gi-da', 'Tích cực, năng động', '성격이 적극적이라서 친구가 많아요.', 'Tính cách năng động nên có nhiều bạn.'],
        ['배려하다', 'bae-ryeo-ha-da', 'Quan tâm, chu đáo', '상대방을 배려하는 태도가 중요해요.', 'Thái độ quan tâm đối phương rất quan trọng.'],
        ['오해하다', 'o-hae-ha-da', 'Hiểu lầm', '사소한 말 때문에 오해가 생겼어요.', 'Vì lời nói nhỏ mà nảy sinh hiểu lầm.'],
      ],
      grammarTitleKo: 'Gián tiếp -ㄴ/는다고 하다',
      patterns: [
        ['V-ㄴ/는다고 하다 · A-다고 하다', 'Nói rằng...', 'Tường thuật lại câu trần thuật của người khác.', '민수 씨가 내일 모임에 온다고 했어요.', 'Minsu nói rằng ngày mai sẽ đến buổi họp mặt.'],
      ],
    },
    {
      titleKo: '성격과 습관',
      titleVi: 'Tính cách và thói quen',
      words: [
        ['꼼꼼하다', 'kkom-kkom-ha-da', 'Tỉ mỉ, cẩn thận', '일을 꼼꼼하게 확인해요.', 'Kiểm tra công việc thật tỉ mỉ.'],
        ['습관', 'seup-kwan', 'Thói quen', '좋은 습관을 기르기 어려워요.', 'Rèn thói quen tốt không dễ.'],
        ['고치다', 'go-chi-da', 'Sửa chữa, thay đổi', '늦잠 자는 습관을 고치고 싶어요.', 'Tôi muốn sửa thói quen ngủ nướng.'],
      ],
      grammarTitleKo: '-는 편이다, -곤 하다',
      patterns: [
        ['V-는 편이다 / A-(으)ㄴ 편이다', 'Thuộc diện / Tương đối...', 'Diễn đạt nhận xét mềm mỏng, không cực đoan.', '저는 성격이 차분한 편이에요.', 'Tôi thuộc tuýp người điềm tĩnh.'],
      ],
    },
    {
      titleKo: '건강과 운동',
      titleVi: 'Sức khỏe và rèn luyện',
      words: [
        ['규칙적이다', 'gyu-chik-jeo-gi-da', 'Điều độ, có quy tắc', '규칙적인 식사가 건강에 좋아요.', 'Ăn uống điều độ tốt cho sức khỏe.'],
        ['체력', 'che-ryeok', 'Thể lực', '체력을 기르기 위해 매일 뛰어요.', 'Tôi chạy bộ mỗi ngày để tăng thể lực.'],
        ['예방하다', 'ye-bang-ha-da', 'Phòng ngừa', '손을 자주 씻으면 병을 예방할 수 있어요.', 'Rửa tay thường xuyên giúp phòng bệnh.'],
      ],
      grammarTitleKo: '-기 위해서, -(으)려면',
      patterns: [
        ['V-기 위해서 / N을/를 위해서', 'Để (mục đích)...', 'Nhấn mạnh mục tiêu hướng tới.', '건강을 지키기 위해 매일 운동해요.', 'Để giữ sức khỏe tôi tập thể dục mỗi ngày.'],
      ],
    },
    {
      titleKo: '소비와 절약',
      titleVi: 'Tiêu dùng và tiết kiệm',
      words: [
        ['절약하다', 'jeo-ryak-ha-da', 'Tiết kiệm', '전기세를 절약하려고 노력해요.', 'Cố gắng tiết kiệm tiền điện.'],
        ['충동구매', 'chung-dong-gu-mae', 'Mua sắm bốc đồng', '충동구매를 줄여야 해요.', 'Cần giảm mua sắm bốc đồng.'],
        ['합리적이다', 'ham-ni-jeo-gi-da', 'Hợp lý', '가격과 품질을 비교해서 합리적으로 사요.', 'So sánh giá và chất lượng để mua hợp lý.'],
      ],
      grammarTitleKo: '-는 대신에, -(으)ㄹ 만하다',
      patterns: [
        ['V-는 대신에', 'Thay vì ...', 'Chọn phương án thay thế hoặc bù trừ.', '외식하는 대신에 집에서 요리해요.', 'Thay vì ăn ngoài tôi tự nấu ở nhà.'],
      ],
    },
    {
      titleKo: '음식 문화',
      titleVi: 'Văn hóa ẩm thực',
      words: [
        ['재료', 'jae-ryo', 'Nguyên liệu', '신선한 재료로 음식을 만들어요.', 'Nấu ăn bằng nguyên liệu tươi.'],
        ['조리법', 'jo-ri-beop', 'Cách chế biến', '인터넷에서 간단한 조리법을 찾았어요.', 'Tôi tìm cách nấu đơn giản trên mạng.'],
        ['영양', 'yeong-yang', 'Dinh dưỡng', '영양이 풍부한 반찬을 골고루 먹어요.', 'Ăn đều các món giàu dinh dưỡng.'],
      ],
      grammarTitleKo: '-아/어 놓다, -게',
      patterns: [
        ['V + -아/어 놓다', 'Làm sẵn (và giữ nguyên trạng thái)', 'Chuẩn bị trước cho việc tiếp theo.', '손님이 오기 전에 음식을 만들어 놓았어요.', 'Tôi đã nấu sẵn đồ ăn trước khi khách đến.'],
      ],
    },
    {
      titleKo: '주거와 이사',
      titleVi: 'Nhà ở và chuyển nhà',
      words: [
        ['부동산', 'bu-dong-san', 'Bất động sản', '부동산에 가서 방을 알아봤어요.', 'Tôi đến văn phòng nhà đất tìm phòng.'],
        ['월세', 'wol-sse', 'Tiền thuê nhà theo tháng', '학교 근처는 월세가 조금 비싸요.', 'Gần trường tiền thuê tháng hơi đắt.'],
        ['보증금', 'bo-jeung-geum', 'Tiền đặt cọc', '보증금을 내고 계약했어요.', 'Tôi đóng tiền cọc và ký hợp đồng.'],
      ],
      grammarTitleKo: '-(으)ㄹ 뿐만 아니라',
      patterns: [
        ['V/A + -(으)ㄹ 뿐만 아니라', 'Không những ... mà còn ...', 'Bổ sung thêm thông tin cùng chiều.', '이 집은 교통이 편리할 뿐만 아니라 조용해요.', 'Nhà này không những tiện giao thông mà còn yên tĩnh.'],
      ],
    },
    {
      titleKo: '직장과 취업',
      titleVi: 'Công sở và xin việc',
      words: [
        ['이력서', 'i-ryeok-seo', 'Sơ yếu lý lịch (CV)', '회사에 이력서를 제출했어요.', 'Tôi đã nộp CV cho công ty.'],
        ['면접', 'myeon-jeop', 'Phỏng vấn', '내일 오전 10시에 면접이 있어요.', '10 giờ sáng mai tôi có buổi phỏng vấn.'],
        ['경력', 'gyeong-nyeok', 'Kinh nghiệm làm việc', '관련 분야 경력이 2년 있어요.', 'Tôi có 2 năm kinh nghiệm trong lĩnh vực liên quan.'],
      ],
      grammarTitleKo: '-(으)ㄴ/는 덕분에',
      patterns: [
        ['N / V-(으)ㄴ 덕분에', 'Nhờ có ... mà ...', 'Nêu nguyên nhân tích cực mang lại kết quả tốt.', '열심히 준비한 덕분에 면접에 합격했어요.', 'Nhờ chuẩn bị kỹ nên tôi đã đỗ phỏng vấn.'],
      ],
    },
    {
      titleKo: '환경 보호',
      titleVi: 'Bảo vệ môi trường',
      words: [
        ['분리수거', 'bul-li-su-geo', 'Phân loại rác', '재활용 쓰레기를 분리수거해요.', 'Phân loại rác tái chế.'],
        ['일회용품', 'il-hoe-yong-pum', 'Đồ dùng một lần', '일회용품 사용을 줄입시다.', 'Hãy giảm dùng đồ một lần.'],
        ['오염', 'o-yeom', 'Ô nhiễm', '대기 오염이 점점 심해져요.', 'Ô nhiễm không khí ngày càng nặng.'],
      ],
      grammarTitleKo: '-아/어지다, -도록 하다',
      patterns: [
        ['V + -도록 하다', 'Cố gắng / Hãy làm sao để...', 'Thể hiện ý chí hoặc lời khuyên nhẹ nhàng.', '앞으로 텀블러를 사용하도록 합시다.', 'Từ nay hãy cố gắng dùng bình nước cá nhân nhé.'],
      ],
    },
    {
      titleKo: '여행과 문화 체험',
      titleVi: 'Du lịch và trải nghiệm văn hóa',
      words: [
        ['전통', 'jeon-tong', 'Truyền thống', '전통 한옥 마을을 구경했어요.', 'Tôi đã tham quan làng cổ Hanok truyền thống.'],
        ['체험하다', 'che-heom-ha-da', 'Trải nghiệm', '김치 담그기를 직접 체험했어요.', 'Tôi đã trực tiếp trải nghiệm muối kim chi.'],
        ['인상적이다', 'in-sang-jeo-gi-da', 'Ấn tượng', '공연이 정말 인상적이었어요.', 'Buổi biểu diễn thực sự rất ấn tượng.'],
      ],
      grammarTitleKo: '-아/어 보니까, -(으)ㄹ 뻔하다',
      patterns: [
        ['V + -아/어 보니까', 'Thử làm ... rồi mới thấy ...', 'Nhận ra sự thật sau khi tự mình trải nghiệm.', '직접 해 보니까 생각보다 쉬웠어요.', 'Thử làm trực tiếp rồi mới thấy dễ hơn tưởng tượng.'],
      ],
    },
    {
      titleKo: '인터넷과 스마트폰',
      titleVi: 'Internet và điện thoại thông minh',
      words: [
        ['검색하다', 'geom-sae-ka-da', 'Tìm kiếm', '모르는 정보는 바로 검색해요.', 'Thông tin chưa biết tôi tra cứu ngay.'],
        ['중독', 'jung-dok', 'Nghiện', '스마트폰 중독을 조심해야 해요.', 'Cần cẩn thận chứng nghiện điện thoại.'],
        ['편리하다', 'pyeol-li-ha-da', 'Tiện lợi', '모바일 뱅킹이 아주 편리해요.', 'Ngân hàng di động rất tiện lợi.'],
      ],
      grammarTitleKo: '-는 바람에, -는 탓에',
      patterns: [
        ['V + -는 바람에', 'Vì (nguyên nhân bất ngờ) nên (kết quả xấu)', 'Thường dùng cho tình huống ngoài ý muốn.', '갑자기 인터넷이 끊기는 바람에 저장을 못 했어요.', 'Vì mạng đột nhiên mất nên tôi không kịp lưu.'],
      ],
    },
    {
      titleKo: '공연과 예술',
      titleVi: 'Biểu diễn và nghệ thuật',
      words: [
        ['전시회', 'jeon-si-hoe', 'Triển lãm', '미술관에서 사진 전시회를 봤어요.', 'Tôi đã xem triển lãm ảnh ở bảo tàng mỹ thuật.'],
        ['감동적이다', 'gam-dong-jeo-gi-da', 'Cảm động', '영화 결말이 너무 감동적이었어요.', 'Cái kết của bộ phim thật cảm động.'],
        ['예매', 'ye-mae', 'Đặt vé trước', '인기 공연은 미리 예매해야 해요.', 'Buổi diễn hot phải đặt vé trước.'],
      ],
      grammarTitleKo: '-(으)ㄹ 정도로',
      patterns: [
        ['V/A + -(으)ㄹ 정도로', 'Đến mức mà...', 'Nhấn mạnh mức độ của trạng thái hoặc hành động.', '눈물이 날 정도로 감동적이었어요.', 'Cảm động đến mức rơi nước mắt.'],
      ],
    },
    {
      titleKo: '교육과 학습',
      titleVi: 'Giáo dục và học tập',
      words: [
        ['복습하다', 'bok-seu-pa-da', 'Ôn tập', '배운 내용을 매일 복습해요.', 'Mỗi ngày đều ôn lại nội dung đã học.'],
        ['예습하다', 'ye-seu-pa-da', 'Chuẩn bị bài trước', '수업 전에 새 단어를 예습해요.', 'Chuẩn bị từ mới trước giờ học.'],
        ['실력', 'sil-lyeok', 'Thực lực, trình độ', '꾸준히 하면 실력이 빨리 늘어요.', 'Học đều đặn thì trình độ sẽ lên nhanh.'],
      ],
      grammarTitleKo: '-(으)면 -(으)ㄹ수록',
      patterns: [
        ['V/A + -(으)면 -(으)ㄹ수록', 'Càng ... càng ...', 'Mức độ vế sau tăng tỉ lệ thuận với vế trước.', '한국어는 공부하면 공부할수록 재미있어요.', 'Tiếng Hàn càng học càng thấy thú vị.'],
      ],
    },
    {
      titleKo: '사건과 사고',
      titleVi: 'Sự cố và tai nạn',
      words: [
        ['분실하다', 'bun-sil-ha-da', 'Đánh mất', '지하철에서 지갑을 분실했어요.', 'Tôi đánh mất ví trên tàu điện ngầm.'],
        ['신고하다', 'sin-go-ha-da', 'Trình báo', '경찰서에 바로 신고했어요.', 'Tôi đã trình báo ngay cho đồn cảnh sát.'],
        ['주의하다', 'ju-ui-ha-da', 'Chú ý, cẩn thận', '길이 미끄러우니 주의하세요.', 'Đường trơn nên hãy cẩn thận.'],
      ],
      grammarTitleKo: 'Bị động (-이/히/리/기-, -아/어지다)',
      patterns: [
        ['V + -이/히/리/기- / -아/어지다', 'Bị / Được (Thể bị động)', 'Diễn tả chủ thể chịu tác động từ bên ngoài.', '바람에 문이 저절로 닫혔어요.', 'Cửa tự đóng lại do gió.'],
      ],
    },
    {
      titleKo: '생활의 지혜',
      titleVi: 'Mẹo vặt cuộc sống',
      words: [
        ['제거하다', 'je-geo-ha-da', 'Loại bỏ', '베이킹소다로 얼룩을 제거해요.', 'Dùng baking soda để tẩy vết bẩn.'],
        ['보관하다', 'bo-gwan-ha-da', 'Bảo quản', '음식은 냉장고에 보관하세요.', 'Hãy bảo quản thức ăn trong tủ lạnh.'],
        ['효과적이다', 'hyo-gwa-jeo-gi-da', 'Hiệu quả', '이 방법이 시간 절약에 효과적이에요.', 'Cách này rất hiệu quả để tiết kiệm thời gian.'],
      ],
      grammarTitleKo: '-는 법, -아/어 두다',
      patterns: [
        ['V + -는 법', 'Cách làm V', 'Chỉ phương pháp thực hiện một việc.', '신선하게 보관하는 법을 알려 드릴게요.', 'Tôi sẽ chỉ bạn cách bảo quản tươi lâu.'],
      ],
    },
    {
      titleKo: '실수와 사과',
      titleVi: 'Sai sót và lời xin lỗi',
      words: [
        ['실수하다', 'sil-su-ha-da', 'Mắc lỗi', '서두르다가 작은 실수를 했어요.', 'Vì vội nên tôi đã mắc lỗi nhỏ.'],
        ['사과하다', 'sa-gwa-ha-da', 'Xin lỗi', '진심으로 사과드렸어요.', 'Tôi đã chân thành xin lỗi.'],
        ['용서하다', 'yong-seo-ha-da', 'Tha thứ', '친구가 웃으면서 용서해 줬어요.', 'Bạn tôi đã mỉm cười tha thứ.'],
      ],
      grammarTitleKo: '-았/었어야 했는데',
      patterns: [
        ['V + -았/었어야 했는데', 'Đáng lẽ đã phải làm ... nhưng lại không', 'Thể hiện sự hối tiếc về việc đã qua.', '미리 확인했어야 했는데 깜빡했어요.', 'Đáng lẽ phải kiểm tra trước nhưng tôi lại quên mất.'],
      ],
    },
  ],
)

const BOOK_4 = buildBook(
  {
    level: 4,
    title: 'HANGO TOPIK 4',
    bookName: 'Giáo trình Tiếng Hàn Tổng Hợp — Trung cấp 4',
    pdfFileName: 'Ebook GT Tieng Han Tong Hop - Trung Cap 4.pdf',
    topikBadge: 'TOPIK II',
    coverImage: '/images/books/hango-book-4.png',
    shortDesc: '15 bài Trung cấp 4: Thống kê Câu 53, Truyền thông, Xã hội, Khoa học, Kinh tế, Nghề nghiệp...',
    fullDesc:
      'Trọn bộ 15 bài Từ vựng & 15 bài Ngữ pháp chuẩn Giáo trình Tiếng Hàn Tổng Hợp Trung cấp 4, trọng tâm đọc hiểu báo chí và viết TOPIK II Câu 53.',
  },
  [
    {
      titleKo: '소비 변화와 통계',
      titleVi: 'Xu hướng tiêu dùng & Biểu đồ',
      words: [
        ['증가하다', 'jeung-ga-ha-da', 'Tăng lên', '온라인 구매 비율이 크게 증가했다.', 'Tỷ lệ mua hàng trực tuyến tăng mạnh.'],
        ['감소하다', 'gam-so-ha-da', 'Giảm xuống', '오프라인 매장 방문이 감소했다.', 'Lượt ghé cửa hàng trực tiếp giảm xuống.'],
        ['추세', 'chu-se', 'Xu hướng', '1인 가구가 늘어나는 추세이다.', 'Hộ gia đình 1 người đang có xu hướng tăng.'],
      ],
      grammarTitleKo: '에 따르면, -(으)로 인해',
      patterns: [
        ['N + 에 따르면', 'Theo như (khảo sát/báo cáo)...', 'Mở đầu câu dẫn số liệu chuẩn Câu 53.', '설문 조사에 따르면 75%가 찬성했다.', 'Theo khảo sát, 75% đã tán thành.'],
      ],
    },
    {
      titleKo: '사회 변화와 1인 가구',
      titleVi: 'Biến đổi xã hội & Gia đình 1 người',
      words: [
        ['고령화', 'go-ryeong-hwa', 'Già hóa dân số', '고령화 사회가 빠르게 진행되고 있다.', 'Xã hội già hóa đang diễn ra nhanh chóng.'],
        ['저출산', 'jeo-chul-san', 'Tỷ lệ sinh thấp', '저출산 문제 해결을 위한 대책이 필요하다.', 'Cần biện pháp giải quyết vấn đề tỷ lệ sinh thấp.'],
        ['독립하다', 'dong-ni-pa-da', 'Độc lập, ra ở riêng', '취직 후에 부모님에게서 독립했다.', 'Sau khi đi làm tôi đã ra ở riêng.'],
      ],
      grammarTitleKo: '-(으)ㄴ/는 반면(에)',
      patterns: [
        ['V-는 반면 / A-(으)ㄴ 반면', 'Ngược lại / Trong khi đó...', 'Đối chiếu hai mặt trái ngược.', '혼자 살면 자유로운 반면 외로울 때도 있다.', 'Sống một mình tự do nhưng ngược lại có lúc cô đơn.'],
      ],
    },
    {
      titleKo: '언론과 대중매체',
      titleVi: 'Báo chí và truyền thông',
      words: [
        ['보도하다', 'bo-do-ha-da', 'Đưa tin', '언론에서 그 사건을 보도했다.', 'Báo chí đã đưa tin về sự việc đó.'],
        ['여론', 'yeo-ron', 'Dư luận', '여론이 긍정적으로 바뀌었다.', 'Dư luận đã chuyển biến tích cực.'],
        ['객관적이다', 'gaek-gwan-jeo-gi-da', 'Khách quan', '객관적인 시각으로 분석해야 한다.', 'Phải phân tích bằng góc nhìn khách quan.'],
      ],
      grammarTitleKo: '-는다고 해도, -(으)ㄹ 뿐이다',
      patterns: [
        ['V/A + -(으)ㄹ 뿐이다', 'Chỉ ... mà thôi', 'Giới hạn phạm vi sự việc.', '저는 사실을 말했을 뿐이에요.', 'Tôi chỉ nói sự thật mà thôi.'],
      ],
    },
    {
      titleKo: '과학 기술과 생활',
      titleVi: 'Khoa học kỹ thuật và đời sống',
      words: [
        ['발달하다', 'bal-dal-ha-da', 'Phát triển', '통신 기술이 눈부시게 발달했다.', 'Công nghệ viễn thông phát triển vượt bậc.'],
        ['자동화', 'ja-dong-hwa', 'Tự động hóa', '공장의 생산 과정이 자동화되었다.', 'Quy trình sản xuất nhà máy được tự động hóa.'],
        ['혁신', 'hyeok-sin', 'Đổi mới, cách tân', '기술 혁신이 일상을 바꾸고 있다.', 'Đổi mới công nghệ đang thay đổi đời sống.'],
      ],
      grammarTitleKo: '-게 마련이다',
      patterns: [
        ['V/A + -기 마련이다', 'Tất yếu sẽ / Đương nhiên là...', 'Chỉ quy luật tất yếu.', '기술이 발전하면 생활이 편리해지기 마련이다.', 'Công nghệ phát triển thì đời sống tất yếu tiện lợi hơn.'],
      ],
    },
    {
      titleKo: '직업과 노동 시장',
      titleVi: 'Nghề nghiệp & Thị trường lao động',
      words: [
        ['전망', 'jeon-mang', 'Triển vọng', '이 분야는 앞으로 전망이 밝다.', 'Lĩnh vực này tương lai có triển vọng sáng.'],
        ['보람', 'bo-ram', 'Ý nghĩa, sự xứng đáng', '일에서 큰 보람을 느낀다.', 'Cảm thấy ý nghĩa lớn trong công việc.'],
        ['적성', 'jeok-seong', 'Năng khiếu, sự phù hợp', '적성에 맞는 직업을 선택해야 한다.', 'Cần chọn nghề phù hợp với năng khiếu.'],
      ],
      grammarTitleKo: '-(으)ㄹ 뿐만 아니라, -기에',
      patterns: [
        ['V/A + -기에 따라 다르다', 'Tùy thuộc vào việc...', 'Kết quả thay đổi theo điều kiện.', '노력하기에 따라 결과가 달라진다.', 'Kết quả thay đổi tùy theo mức độ nỗ lực.'],
      ],
    },
    {
      titleKo: '대중문화와 한류',
      titleVi: 'Văn hóa đại chúng và làn sóng Hallyu',
      words: [
        ['한류', 'hal-lyu', 'Làn sóng Hàn Quốc', '한류가 전 세계로 확산되고 있다.', 'Hallyu đang lan rộng ra toàn thế giới.'],
        ['열풍', 'yeol-pung', 'Cơn sốt', 'K-POP 열풍이 뜨겁다.', 'Cơn sốt K-POP đang rất nóng.'],
        ['공감하다', 'gong-gam-ha-da', 'Đồng cảm', '관객들이 드라마 내용에 깊이 공감했다.', 'Khán giả đồng cảm sâu sắc với nội dung phim.'],
      ],
      grammarTitleKo: '-(으)로 인해서',
      patterns: [
        ['N + (으)로 인해서', 'Do / Nhờ / Bởi vì N (văn viết)', 'Dùng phổ biến trong tin tức và bài luận.', '한류 열풍으로 인해 한국어 학습자가 급증했다.', 'Do cơn sốt Hallyu nên người học tiếng Hàn tăng vọt.'],
      ],
    },
    {
      titleKo: '역사와 문화유산',
      titleVi: 'Lịch sử và di sản văn hóa',
      words: [
        ['문화재', 'mun-hwa-jae', 'Di sản văn hóa', '소중한 문화재를 잘 보존해야 한다.', 'Cần bảo tồn tốt di sản văn hóa quý giá.'],
        ['계승하다', 'gye-seung-ha-da', 'Kế thừa', '전통 문화를 현대적으로 계승했다.', 'Kế thừa văn hóa truyền thống theo hướng hiện đại.'],
        ['가치', 'ga-chi', 'Giá trị', '역사적 가치가 매우 높다.', 'Giá trị lịch sử rất cao.'],
      ],
      grammarTitleKo: '-(으)ㄴ/는 셈이다',
      patterns: [
        ['V-(으)ㄴ/는 셈이다', 'Coi như là / Xét ra thì là...', 'Đánh giá tổng kết một sự việc.', '10년 넘게 살았으니 고향이나 다름없는 셈이다.', 'Sống hơn 10 năm rồi nên coi như quê hương.'],
      ],
    },
    {
      titleKo: '자연과 생태',
      titleVi: 'Thiên nhiên và hệ sinh thái',
      words: [
        ['생태계', 'saeng-tae-gye', 'Hệ sinh thái', '해양 생태계가 위협받고 있다.', 'Hệ sinh thái biển đang bị đe dọa.'],
        ['기후 변화', 'gi-hu byeon-hwa', 'Biến đổi khí hậu', '기후 변화로 이상 기온이 잦아졌다.', 'Do biến đổi khí hậu nên nhiệt độ bất thường xảy ra thường xuyên.'],
        ['보존하다', 'bo-jon-ha-da', 'Bảo tồn', '자연환경을 그대로 보존해야 한다.', 'Cần bảo tồn nguyên vẹn môi trường tự nhiên.'],
      ],
      grammarTitleKo: '-는 탓에, -아/어 가다',
      patterns: [
        ['V + -아/어 가다', 'Đang dần dần (tiến triển)...', 'Chỉ quá trình biến đổi tiếp diễn.', '지구 온난화가 점점 심해져 가고 있다.', 'Trái đất nóng lên đang ngày càng nghiêm trọng dần.'],
      ],
    },
    {
      titleKo: '심리와 인간관계',
      titleVi: 'Tâm lý và quan hệ con người',
      words: [
        ['자신감', 'ja-sin-gam', 'Sự tự tin', '칭찬을 들으면 자신감이 생긴다.', 'Nghe lời khen sẽ có thêm sự tự tin.'],
        ['갈등', 'gal-deung', 'Mâu thuẫn', '대화를 통해 갈등을 해결했다.', 'Giải quyết mâu thuẫn thông qua đối thoại.'],
        ['신뢰', 'sil-loe', 'Sự tin tưởng', '서로에 대한 신뢰가 바탕이 되어야 한다.', 'Sự tin tưởng lẫn nhau phải là nền tảng.'],
      ],
      grammarTitleKo: '-(으)ㄹ수록',
      patterns: [
        ['V/A + -(으)ㄹ수록', 'Càng ... càng ...', 'Diễn tả sự gia tăng tương ứng.', '신뢰는 쌓기 어려울수록 소중하다.', 'Niềm tin càng khó xây dựng thì càng quý giá.'],
      ],
    },
    {
      titleKo: '경제와 금융',
      titleVi: 'Kinh tế và tài chính',
      words: [
        ['소득', 'so-deuk', 'Thu nhập', '가구 평균 소득이 증가했다.', 'Thu nhập bình quân hộ gia đình tăng.'],
        ['투자하다', 'tu-ja-ha-da', 'Đầu tư', '미래를 위해 교육에 투자한다.', 'Đầu tư cho giáo dục vì tương lai.'],
        ['경기', 'gyeong-gi', 'Tình hình kinh tế', '경기가 조금씩 회복되고 있다.', 'Kinh tế đang phục hồi từng chút một.'],
      ],
      grammarTitleKo: '-에 비해서',
      patterns: [
        ['N + 에 비해서', 'So với N...', 'So sánh hai đối tượng hoặc hai mốc thời gian.', '작년에 비해 수출액이 15% 늘었다.', 'So với năm ngoái, kim ngạch xuất khẩu tăng 15%.'],
      ],
    },
    {
      titleKo: '법과 질서',
      titleVi: 'Pháp luật và trật tự',
      words: [
        ['준수하다', 'jun-su-ha-da', 'Tuân thủ', '교통 법규를 철저히 준수해야 한다.', 'Phải tuân thủ nghiêm chỉnh luật giao thông.'],
        ['규정', 'gyu-jeong', 'Quy định', '안전 규정을 어기면 안 된다.', 'Không được vi phạm quy định an toàn.'],
        ['책임', 'chae-gim', 'Trách nhiệm', '자신의 행동에 책임을 져야 한다.', 'Phải chịu trách nhiệm về hành động của mình.'],
      ],
      grammarTitleKo: '-(으)ㄹ 수밖에 없다',
      patterns: [
        ['V/A + -(으)ㄹ 수밖에 없다', 'Không còn cách nào khác ngoài / Đành phải...', 'Chỉ sự lựa chọn duy nhất.', '규정을 어기면 벌금을 낼 수밖에 없다.', 'Nếu vi phạm quy định thì đành phải nộp phạt.'],
      ],
    },
    {
      titleKo: '의료와 건강관리',
      titleVi: 'Y tế và chăm sóc sức khỏe',
      words: [
        ['검진', 'geom-jin', 'Khám tổng quát', '매년 정기 건강 검진을 받는다.', 'Mỗi năm đều đi khám sức khỏe định kỳ.'],
        ['면역력', 'myeon-yeong-nyeok', 'Sức đề kháng', '충분한 수면은 면역력을 높여 준다.', 'Ngủ đủ giấc giúp tăng sức đề kháng.'],
        ['증상', 'jeung-sang', 'Triệu chứng', '초기 증상이 나타날 때 치료해야 한다.', 'Cần điều trị khi xuất hiện triệu chứng ban đầu.'],
      ],
      grammarTitleKo: '-기 마련이다, -도록',
      patterns: [
        ['V + -도록', 'Để mà / Sao cho...', 'Chỉ mục đích hoặc mức độ.', '병이 악화되지 않도록 조기에 치료해야 한다.', 'Cần điều trị sớm để bệnh không trở nặng.'],
      ],
    },
    {
      titleKo: '교육 제도와 미래',
      titleVi: 'Hệ thống giáo dục và tương lai',
      words: [
        ['창의력', 'chang-ui-ryeok', 'Khả năng sáng tạo', '창의력을 키우는 교육이 중요하다.', 'Giáo dục nuôi dưỡng sáng tạo rất quan trọng.'],
        ['평생 교육', 'pyeong-saeng gyo-yuk', 'Giáo dục suốt đời', '평생 교육 프로그램에 참여하는 사람이 늘었다.', 'Người tham gia giáo dục suốt đời ngày càng tăng.'],
        ['격차', 'gyeok-cha', 'Khoảng cách, chênh lệch', '지역 간 교육 격차를 줄여야 한다.', 'Cần thu hẹp khoảng cách giáo dục giữa các vùng.'],
      ],
      grammarTitleKo: '-는 데(에)',
      patterns: [
        ['V + -는 데(에)', 'Trong việc / Để làm V...', 'Dùng trước các tính từ/động từ chỉ sự cần thiết, hữu ích.', '독서는 사고력을 키우는 데 큰 도움이 된다.', 'Đọc sách giúp ích rất lớn trong việc phát triển tư duy.'],
      ],
    },
    {
      titleKo: '여가와 삶의 질',
      titleVi: 'Giải trí và chất lượng cuộc sống',
      words: [
        ['여가', 'yeo-ga', 'Thời gian rảnh rỗi', '여가 시간을 활용해 취미를 즐긴다.', 'Tận dụng thời gian rảnh để tận hưởng sở thích.'],
        ['만족도', 'man-jok-do', 'Mức độ hài lòng', '삶의 만족도가 높아졌다.', 'Mức độ hài lòng với cuộc sống tăng lên.'],
        ['균형', 'gyun-hyeong', 'Sự cân bằng', '일과 생활의 균형이 중요하다.', 'Cân bằng giữa công việc và cuộc sống rất quan trọng.'],
      ],
      grammarTitleKo: '-(으)ㄴ/는 편이다, -아/어 보이다',
      patterns: [
        ['N + 을/를 비롯해서', 'Bắt đầu từ / Bao gồm cả N...', 'Nêu ví dụ tiêu biểu đầu tiên trong danh sách.', '여행을 비롯해서 다양한 여가 활동이 인기다.', 'Nhiều hoạt động giải trí bao gồm cả du lịch đang được ưa chuộng.'],
      ],
    },
    {
      titleKo: '글쓰기 실전 (53번)',
      titleVi: 'Thực hành viết biểu đồ Câu 53',
      words: [
        ['급증하다', 'geup-jeung-ha-da', 'Tăng vọt', '이용자 수가 2배 이상 급증했다.', 'Số lượng người dùng tăng vọt hơn gấp đôi.'],
        ['차지하다', 'cha-ji-ha-da', 'Chiếm (tỷ lệ)', '여성이 전체의 60%를 차지했다.', 'Nữ giới chiếm 60% tổng số.'],
        ['전망이다', 'jeon-mang-i-da', 'Dự báo sẽ...', '앞으로도 이러한 추세는 계속될 전망이다.', 'Dự báo xu hướng này sẽ tiếp tục trong tương lai.'],
      ],
      grammarTitleKo: '-(으)ㄴ 것으로 나타났다',
      patterns: [
        ['V/A + -(으)ㄴ/는 것으로 나타났다', 'Kết quả cho thấy rằng...', 'Mẫu câu kinh điển mở bài & thân bài Câu 53 TOPIK II.', '응답자의 절반 이상이 긍정적인 것으로 나타났다.', 'Kết quả cho thấy hơn một nửa số người trả lời có ý kiến tích cực.'],
      ],
    },
  ],
)

const BOOK_5 = buildBook(
  {
    level: 5,
    title: 'HANGO TOPIK 5',
    bookName: 'Giáo trình Tiếng Hàn Tổng Hợp — Cao cấp 5',
    pdfFileName: 'Ebook GT Tieng Han Tong Hop - Cao Cap 5 .pdf',
    topikBadge: 'TOPIK II',
    coverImage: '/images/books/hango-book-5.png',
    shortDesc: '15 bài Cao cấp 5: Phát triển bền vững, Chính sách công, Toàn cầu hóa, Nghị luận xã hội Câu 54...',
    fullDesc:
      'Trọn bộ 15 bài Từ vựng & 15 bài Ngữ pháp chuẩn Giáo trình Tiếng Hàn Tổng Hợp Cao cấp 5, chinh phục TOPIK 5급.',
  },
  [
    {
      titleKo: '지속 가능한 발전',
      titleVi: 'Phát triển bền vững',
      words: [
        ['지속 가능성', 'ji-sok ga-neung-sseong', 'Tính bền vững', '지속 가능성을 최우선으로 고려해야 한다.', 'Cần đặt tính bền vững lên ưu tiên hàng đầu.'],
        ['탄소 중립', 'tan-so jung-nip', 'Trung hòa carbon', '탄소 중립 실현을 위해 노력한다.', 'Nỗ lực hiện thực hóa mục tiêu trung hòa carbon.'],
        ['공존하다', 'gong-jon-ha-da', 'Cùng tồn tại', '자연과 인간이 공존해야 한다.', 'Thiên nhiên và con người cần cùng tồn tại.'],
      ],
      grammarTitleKo: '-기 마련이다, -(으)ㄹ 뿐만 아니라',
      patterns: [
        ['V/A + -기 마련이다', 'Tất yếu sẽ...', 'Khẳng định quy luật khách quan trong bài luận.', '무분별한 개발은 환경 파괴를 초래하기 마련이다.', 'Khai thác bừa bãi tất yếu dẫn đến tàn phá môi trường.'],
      ],
    },
    {
      titleKo: '사회 복지와 공공성',
      titleVi: 'Phúc lợi xã hội',
      words: [
        ['복지', 'bok-jji', 'Phúc lợi', '사회 복지 안전망을 강화해야 한다.', 'Cần củng cố mạng lưới an sinh phúc lợi xã hội.'],
        ['양극화', 'yang-geu-kwa', 'Sự phân cực', '소득 양극화가 심화되고 있다.', 'Phân cực thu nhập đang sâu sắc hơn.'],
        ['형평성', 'hyeong-pyeong-sseong', 'Tính công bằng', '정책 집행의 형평성이 중요하다.', 'Tính công bằng khi thực thi chính sách rất quan trọng.'],
      ],
      grammarTitleKo: '-는 데 그치지 않고',
      patterns: [
        ['V-는 데 그치지 않고', 'Không dừng lại ở ... mà còn...', 'Nhấn mạnh mức độ mở rộng của hành động.', '단순한 지원에 그치지 않고 자립을 도와야 한다.', 'Không dừng lại ở hỗ trợ đơn thuần mà cần giúp tự lập.'],
      ],
    },
    {
      titleKo: '도시화와 지역 균형',
      titleVi: 'Đô thị hóa và cân bằng vùng miền',
      words: [
        ['집중되다', 'jip-jung-doe-da', 'Bị tập trung vào', '인구가 수도권에 과도하게 집중되었다.', 'Dân số tập trung quá mức vào vùng thủ đô.'],
        ['활성화', 'hwal-seong-hwa', 'Kích hoạt, thúc đẩy sôi động', '지역 경제를 활성화해야 한다.', 'Cần thúc đẩy kinh tế địa phương phát triển.'],
        ['기반 시설', 'gi-ban si-seol', 'Cơ sở hạ tầng', '교통 기반 시설을 확충했다.', 'Mở rộng cơ sở hạ tầng giao thông.'],
      ],
      grammarTitleKo: '-(으)로 말미암아',
      patterns: [
        ['N + (으)로 말미암아', 'Do, bởi vì N (văn phong học thuật)', 'Nêu nguyên nhân sâu xa trong văn viết cao cấp.', '급격한 도시화로 말미암아 주거난이 심화되었다.', 'Do đô thị hóa nhanh chóng nên tình trạng thiếu nhà ở trầm trọng hơn.'],
      ],
    },
    {
      titleKo: '세계화와 문화 다양성',
      titleVi: 'Toàn cầu hóa & Đa dạng văn hóa',
      words: [
        ['다문화', 'da-mun-hwa', 'Đa văn hóa', '다문화 사회에 대한 이해가 필요하다.', 'Cần sự thấu hiểu đối với xã hội đa văn hóa.'],
        ['정체성', 'jeong-che-seong', 'Bản sắc', '고유한 문화적 정체성을 지켜야 한다.', 'Cần gìn giữ bản sắc văn hóa riêng.'],
        ['포용하다', 'po-yong-ha-da', 'Bao dung, đón nhận', '서로의 차이를 포용하는 자세가 중요하다.', 'Thái độ bao dung sự khác biệt của nhau rất quan trọng.'],
      ],
      grammarTitleKo: '-(으)ㄴ/는 가운데',
      patterns: [
        ['V-는 가운데 / N 가운데', 'Trong bối cảnh / Giữa lúc...', 'Nêu bối cảnh lớn của sự kiện.', '세계화가 가속화되는 가운데 문화 교류가 활발하다.', 'Trong bối cảnh toàn cầu hóa tăng tốc, giao lưu văn hóa diễn ra sôi nổi.'],
      ],
    },
    {
      titleKo: '정보화 사회와 보안',
      titleVi: 'Xã hội thông tin & Bảo mật',
      words: [
        ['유출되다', 'yu-chul-doe-da', 'Bị rò rỉ', '개인정보가 유출되지 않도록 주의해야 한다.', 'Cần cẩn thận để thông tin cá nhân không bị rò rỉ.'],
        ['디지털 격차', 'di-ji-teol gyeok-cha', 'Khoảng cách số', '고령층의 디지털 격차를 해소해야 한다.', 'Cần xóa bỏ khoảng cách số ở người cao tuổi.'],
        ['보안', 'bo-an', 'An ninh, bảo mật', '보안 시스템을 한층 강화했다.', 'Tăng cường thêm một bậc hệ thống bảo mật.'],
      ],
      grammarTitleKo: '-(으)ㄹ 우려가 있다',
      patterns: [
        ['V + -(으)ㄹ 우려가 있다', 'Có nguy cơ / Đáng lo ngại sẽ...', 'Cảnh báo hệ lụy tiêu cực có thể xảy ra.', '보안이 취약하면 개인정보가 악용될 우려가 있다.', 'Nếu bảo mật yếu thì có nguy cơ thông tin cá nhân bị lạm dụng.'],
      ],
    },
    {
      titleKo: '비판적 사고와 미디어',
      titleVi: 'Tư duy phản biện & Truyền thông',
      words: [
        ['편향되다', 'pyeon-hyang-doe-da', 'Thiên lệch, phiến diện', '편향된 정보만 수용하면 안 된다.', 'Không nên chỉ tiếp nhận thông tin phiến diện.'],
        ['검증하다', 'geom-jeung-ha-da', 'Kiểm chứng', '사실 여부를 철저히 검증해야 한다.', 'Phải kiểm chứng kỹ tính xác thực.'],
        ['분별력', 'bun-byeol-lyeok', 'Khả năng phân biệt đúng sai', '정보를 가려내는 분별력이 필요하다.', 'Cần khả năng phân biệt để chọn lọc thông tin.'],
      ],
      grammarTitleKo: '-(으)ㄹ 뿐만 아니라, -기보다는',
      patterns: [
        ['V-기보다는', 'Thay vì ... thì nên...', 'So sánh và đề xuất hướng tốt hơn.', '무조건 믿기보다는 스스로 검증해야 한다.', 'Thay vì tin mù quáng thì nên tự kiểm chứng.'],
      ],
    },
    {
      titleKo: '기업의 사회적 책임',
      titleVi: 'Trách nhiệm xã hội của doanh nghiệp',
      words: [
        ['이윤', 'i-yun', 'Lợi nhuận', '기업은 이윤 추구와 함께 사회적 책임을 다해야 한다.', 'Doanh nghiệp cần theo đuổi lợi nhuận song hành trách nhiệm xã hội.'],
        ['투명성', 'tu-myeong-sseong', 'Tính minh bạch', '경영의 투명성이 신뢰를 만든다.', 'Tính minh bạch trong quản trị tạo nên niềm tin.'],
        ['상생하다', 'sang-saeng-ha-da', 'Cùng phát triển', '대기업과 중소기업이 상생해야 한다.', 'Doanh nghiệp lớn và nhỏ cần cùng nhau phát triển.'],
      ],
      grammarTitleKo: '-는 한편',
      patterns: [
        ['V-는 한편', 'Một mặt ... mặt khác...', 'Trình bày song song hai hành động/khía cạnh.', '이윤을 창출하는 한편 사회 환원에도 힘쓰고 있다.', 'Một mặt tạo ra lợi nhuận, mặt khác nỗ lực đóng góp cho xã hội.'],
      ],
    },
    {
      titleKo: '세대 갈등과 소통',
      titleVi: 'Khoảng cách thế hệ và giao tiếp',
      words: [
        ['가치관', 'ga-chi-gwan', 'Hệ giá trị, quan điểm sống', '세대에 따라 가치관의 차이가 크다.', 'Khác biệt quan điểm sống giữa các thế hệ rất lớn.'],
        ['소통하다', 'so-tong-ha-da', 'Giao tiếp, thấu hiểu', '열린 마음으로 소통해야 갈등이 줄어든다.', 'Giao tiếp cởi mở giúp giảm mâu thuẫn.'],
        ['존중하다', 'jon-jung-ha-da', 'Tôn trọng', '서로의 의견을 존중하는 문화가 필요하다.', 'Cần văn hóa tôn trọng ý kiến của nhau.'],
      ],
      grammarTitleKo: '-다 보면',
      patterns: [
        ['V + -다 보면', 'Nếu cứ tiếp tục làm ... thì sẽ...', 'Chỉ kết quả tự nhiên sau quá trình lặp lại.', '꾸준히 대화하다 보면 서로를 이해하게 된다.', 'Nếu cứ trò chuyện đều đặn sẽ dần hiểu nhau.'],
      ],
    },
    {
      titleKo: '인권과 평등',
      titleVi: 'Nhân quyền và bình đẳng',
      words: [
        ['차별', 'cha-byeol', 'Sự phân biệt đối xử', '어떠한 차별도 용납될 수 없다.', 'Không thể chấp nhận bất kỳ sự phân biệt đối xử nào.'],
        ['존엄성', 'jo-neom-sseong', 'Nhân phẩm, sự tôn nghiêm', '인간의 존엄성은 최우선 가치이다.', 'Nhân phẩm con người là giá trị tối thượng.'],
        ['보장하다', 'bo-jang-ha-da', 'Bảo đảm', '법으로 기본권을 보장하고 있다.', 'Pháp luật bảo đảm các quyền cơ bản.'],
      ],
      grammarTitleKo: '-을/를 막론하고',
      patterns: [
        ['N + 을/를 막론하고', 'Bất kể N (không phân biệt)...', 'Nhấn mạnh tính phổ quát, không ngoại lệ.', '남녀노소를 막론하고 누구나 평등하다.', 'Bất kể già trẻ gái trai, mọi người đều bình đẳng.'],
      ],
    },
    {
      titleKo: '예술의 가치와 대중화',
      titleVi: 'Giá trị nghệ thuật & Đại chúng hóa',
      words: [
        ['향유하다', 'hyang-yu-ha-da', 'Thưởng thức, thụ hưởng', '누구나 문화를 향유할 권리가 있다.', 'Ai cũng có quyền thụ hưởng văn hóa.'],
        ['독창성', 'dok-chang-sseong', 'Tính độc đáo, sáng tạo', '작품의 독창성이 높이 평가받았다.', 'Tính độc đáo của tác phẩm được đánh giá cao.'],
        ['승화시키다', 'seung-hwa-si-ki-da', 'Thăng hoa', '고통을 예술로 승화시켰다.', 'Thăng hoa nỗi đau thành nghệ thuật.'],
      ],
      grammarTitleKo: '-(으)ㄴ/는 바',
      patterns: [
        ['V-(으)ㄴ/는 바', 'Điều mà / Vì ... (văn viết)', 'Dùng để nhấn mạnh điều đã biết hoặc nêu lý do trang trọng.', '앞서 언급한 바와 같이 예술의 역할은 크다.', 'Như đã đề cập ở trên, vai trò của nghệ thuật rất lớn.'],
      ],
    },
    {
      titleKo: '언어와 사고',
      titleVi: 'Ngôn ngữ và tư duy',
      words: [
        ['표현력', 'pyo-hyeon-nyeok', 'Khả năng diễn đạt', '독서를 통해 표현력을 기를 수 있다.', 'Có thể rèn khả năng diễn đạt qua đọc sách.'],
        ['신조어', 'sin-jo-eo', 'Từ mới (từ lóng mới)', '신조어의 무분별한 사용을 자제해야 한다.', 'Cần tiết chế việc dùng từ mới bừa bãi.'],
        ['순화하다', 'sun-hwa-ha-da', 'Làm trong sáng (ngôn ngữ)', '우리말을 아름답게 순화해 쓰자.', 'Hãy làm trong sáng và dùng tiếng mẹ đẻ thật đẹp.'],
      ],
      grammarTitleKo: '-기 일쑤이다',
      patterns: [
        ['V + -기 일쑤이다', 'Thường xuyên (mắc lỗi/xảy ra việc xấu)...', 'Nhấn mạnh thói quen tiêu cực hay lặp lại.', '줄임말을 쓰다 보면 맞춤법을 틀리기 일쑤이다.', 'Dùng từ viết tắt mãi thì rất hay viết sai chính tả.'],
      ],
    },
    {
      titleKo: '전통과 현대의 조화',
      titleVi: 'Hài hòa truyền thống và hiện đại',
      words: [
        ['조화롭다', 'jo-hwa-rop-da', 'Hài hòa', '전통과 현대가 조화롭게 어우러진다.', 'Truyền thống và hiện đại hòa quyện hài hòa.'],
        ['재해석하다', 'jae-hae-seo-ka-da', 'Tái diễn giải, làm mới', '전통 음악을 현대적으로 재해석했다.', 'Làm mới âm nhạc truyền thống theo phong cách hiện đại.'],
        ['계승 발전', 'gye-seung bal-jeon', 'Kế thừa và phát triển', '고유 문화를 계승 발전시켜야 한다.', 'Cần kế thừa và phát triển văn hóa bản địa.'],
      ],
      grammarTitleKo: '-는 데에 의의가 있다',
      patterns: [
        ['V-는 데에 의의가 있다', 'Có ý nghĩa ở chỗ...', 'Dùng trong kết luận bài luận TOPIK 5–6.', '이 행사는 전통을 알리는 데에 큰 의의가 있다.', 'Sự kiện này có ý nghĩa lớn ở việc quảng bá truyền thống.'],
      ],
    },
    {
      titleKo: '국제 협력과 평화',
      titleVi: 'Hợp tác quốc tế và hòa bình',
      words: [
        ['협력하다', 'hyeom-nyeo-ka-da', 'Hợp tác', '여러 국가가 공동으로 협력하고 있다.', 'Nhiều quốc gia đang cùng nhau hợp tác.'],
        ['연대', 'yeon-dae', 'Sự đoàn kết, liên đới', '글로벌 위기 극복을 위해 연대가 필수적이다.', 'Đoàn kết là thiết yếu để vượt qua khủng hoảng toàn cầu.'],
        ['인도적 지원', 'in-do-jeok ji-won', 'Viện trợ nhân đạo', '피해 지역에 인도적 지원을 보냈다.', 'Gửi viện trợ nhân đạo đến vùng bị thiệt hại.'],
      ],
      grammarTitleKo: '-지 않을 수 없다',
      patterns: [
        ['V/A + -지 않을 수 없다', 'Không thể không...', 'Khẳng định mạnh mẽ thái độ/nhận định.', '국제 사회의 연대가 중요하다고 하지 않을 수 없다.', 'Không thể không khẳng định tầm quan trọng của đoàn kết quốc tế.'],
      ],
    },
    {
      titleKo: '윤리와 과학의 경계',
      titleVi: 'Ranh giới đạo đức và khoa học',
      words: [
        ['생명 윤리', 'saeng-myeong yul-li', 'Đạo đức sinh học', '유전자 편집 기술은 생명 윤리 논쟁을 불러왔다.', 'Công nghệ chỉnh sửa gen gây tranh luận đạo đức sinh học.'],
        ['규제', 'gyu-je', 'Sự quản lý, chế tài', '적절한 법적 규제가 뒷받침되어야 한다.', 'Cần có quy định pháp lý phù hợp hậu thuẫn.'],
        ['남용하다', 'na-myong-ha-da', 'Lạm dụng', '기술이 남용되지 않도록 감시해야 한다.', 'Cần giám sát để công nghệ không bị lạm dụng.'],
      ],
      grammarTitleKo: '-는 한',
      patterns: [
        ['V-는 한', 'Chừng nào mà / Miễn là...', 'Đặt điều kiện giới hạn cho mệnh đề chính.', '윤리적 기준이 확립되지 않는 한 우려는 계속된다.', 'Chừng nào tiêu chuẩn đạo đức chưa được thiết lập thì lo ngại vẫn tiếp diễn.'],
      ],
    },
    {
      titleKo: '고급 논술 실전 (54번)',
      titleVi: 'Viết luận 600–700 chữ Câu 54',
      words: [
        ['찬반 양론', 'chan-ban yang-non', 'Hai luồng ý kiến ủng hộ – phản đối', '이 사안을 두고 찬반 양론이 팽팽하다.', 'Hai luồng ý kiến trái chiều về vấn đề này rất căng thẳng.'],
        ['시사하다', 'si-sa-ha-da', 'Gợi mở, cho thấy hàm ý', '이 결과는 우리에게 많은 점을 시사한다.', 'Kết quả này gợi mở cho chúng ta nhiều điều.'],
        ['모색하다', 'mo-sae-ka-da', 'Tìm kiếm (giải pháp)', '근본적인 해결 방안을 모색해야 한다.', 'Cần tìm kiếm giải pháp căn cơ.'],
      ],
      grammarTitleKo: '-(으)므로, -아야/어야 할 것이다',
      patterns: [
        ['V + -아야/어야 할 것이다', 'Sẽ cần phải... (kết luận bài luận)', 'Mẫu câu kết bài trang trọng chuẩn TOPIK II Câu 54.', '정부와 시민 모두가 함께 노력해야 할 것이다.', 'Cả chính phủ và người dân đều sẽ cần cùng nhau nỗ lực.'],
      ],
    },
  ],
)

const BOOK_6 = buildBook(
  {
    level: 6,
    title: 'HANGO TOPIK 6',
    bookName: 'Giáo trình Tiếng Hàn Tổng Hợp — Cao cấp 6',
    pdfFileName: 'Ebook GT Tieng Han Tong Hop - Cao Cap 6.pdf',
    topikBadge: 'TOPIK II',
    coverImage: '/images/books/hango-book-6.png',
    shortDesc: '15 bài Cao cấp 6: Đạo đức AI, Triết học, Pháp luật, Kinh tế vĩ mô, Thành ngữ Hán-Hàn (사자성어)...',
    fullDesc:
      'Trọn bộ 15 bài Từ vựng & 15 bài Ngữ pháp chuẩn Giáo trình Tiếng Hàn Tổng Hợp Cao cấp 6, hướng tới đạt TOPIK 6급.',
  },
  [
    {
      titleKo: '인공지능 윤리와 미래 사회',
      titleVi: 'Đạo đức AI và xã hội tương lai',
      words: [
        ['인공지능', 'in-gong-ji-neung', 'Trí tuệ nhân tạo (AI)', '인공지능이 산업 구조를 재편하고 있다.', 'AI đang tái cấu trúc cơ cấu ngành công nghiệp.'],
        ['알고리즘', 'al-go-ri-jeum', 'Thuật toán', '알고리즘의 공정성을 검증해야 한다.', 'Cần kiểm chứng tính công bằng của thuật toán.'],
        ['윤리적 책임', 'yul-li-jeok chae-gim', 'Trách nhiệm đạo đức', '개발자는 윤리적 책임을 통감해야 한다.', 'Nhà phát triển phải ý thức sâu sắc trách nhiệm đạo đức.'],
      ],
      grammarTitleKo: '-기에 앞서',
      patterns: [
        ['V + -기에 앞서', 'Trước khi (thực hiện việc quan trọng)...', 'Văn phong học thuật, diễn thuyết.', '신기술을 도입하기에 앞서 안전성을 검토해야 한다.', 'Trước khi đưa công nghệ mới vào cần rà soát tính an toàn.'],
      ],
    },
    {
      titleKo: '철학과 인문학',
      titleVi: 'Triết học và nhân văn',
      words: [
        ['성찰하다', 'seong-chal-ha-da', 'Suy ngẫm, tự chiêm nghiệm', '인문학은 자신을 성찰하게 해 준다.', 'Nhân văn học giúp con người tự chiêm nghiệm bản thân.'],
        ['본질', 'bon-jil', 'Bản chất', '현상의 이면에 있는 본질을 파악해야 한다.', 'Cần nắm bắt bản chất đằng sau hiện tượng.'],
        ['통찰력', 'tong-chal-lyeok', 'Tầm nhìn sâu sắc', '역사 공부는 통찰력을 길러 준다.', 'Học lịch sử bồi đắp tầm nhìn sâu sắc.'],
      ],
      grammarTitleKo: '-(으)ㄴ/는 바이다',
      patterns: [
        ['V-(으)ㄴ/는 바이다', 'Là điều mà... (trang trọng)', 'Dùng để khẳng định nhận định học thuật.', '인문학의 가치는 아무리 강조해도 지나치지 않은 바이다.', 'Giá trị của nhân văn học có nhấn mạnh bao nhiêu cũng không thừa.'],
      ],
    },
    {
      titleKo: '정치와 법치주의',
      titleVi: 'Chính trị và nhà nước pháp quyền',
      words: [
        ['입법', 'ip-beop', 'Lập pháp', '국회는 국민의 뜻을 반영해 입법한다.', 'Quốc hội lập pháp phản ánh ý chí nhân dân.'],
        ['공정성', 'gong-jeong-sseong', 'Tính công minh, công bằng', '사법부의 공정성이 신뢰의 핵심이다.', 'Tính công minh của tư pháp là cốt lõi của niềm tin.'],
        ['합의', 'ha-bui', 'Sự đồng thuận, thỏa thuận', '사회적 합의를 도출하는 과정이 중요하다.', 'Quá trình đạt được đồng thuận xã hội rất quan trọng.'],
      ],
      grammarTitleKo: '-에 입각하여',
      patterns: [
        ['N + 에 입각하여', 'Dựa trên / Căn cứ vào (nguyên tắc/pháp luật)...', 'Văn phong pháp lý và hành chính cao cấp.', '헌법 정신에 입각하여 판결을 내렸다.', 'Đưa ra phán quyết căn cứ trên tinh thần Hiến pháp.'],
      ],
    },
    {
      titleKo: '거시 경제와 세계 무역',
      titleVi: 'Kinh tế vĩ mô và thương mại toàn cầu',
      words: [
        ['물가 상승', 'mul-kka sang-seung', 'Lạm phát, tăng vật giá', '물가 상승으로 실질 소득이 줄었다.', 'Thu nhập thực tế giảm do vật giá tăng.'],
        ['무역 수지', 'mu-yeok su-ji', 'Cán cân thương mại', '수출 호조로 무역 수지가 개선되었다.', 'Cán cân thương mại cải thiện nhờ xuất khẩu tốt.'],
        ['변동성', 'byeon-dong-sseong', 'Tính biến động', '금융 시장의 변동성이 확대되었다.', 'Tính biến động của thị trường tài chính gia tăng.'],
      ],
      grammarTitleKo: '-에 따라, -는 추세에 발맞추어',
      patterns: [
        ['N + 에 발맞추어', 'Bắt kịp với / Đồng hành cùng...', 'Thể hiện sự thích ứng chủ động với xu thế lớn.', '글로벌 시장 변화에 발맞추어 전략을 수정했다.', 'Điều chỉnh chiến lược bắt kịp biến động thị trường toàn cầu.'],
      ],
    },
    {
      titleKo: '사자성어와 속담',
      titleVi: 'Thành ngữ Hán-Hàn & Tục ngữ',
      words: [
        ['일석이조', 'il-sseo-gi-jo', 'Nhất cử lưỡng tiện', '운동도 하고 환경도 지키는 일석이조다.', 'Vừa tập thể dục vừa bảo vệ môi trường, nhất cử lưỡng tiện.'],
        ['시행착오', 'si-haeng-cha-go', 'Thử và sai', '수많은 시행착오 끝에 성공했다.', 'Thành công sau vô số lần thử và sai.'],
        ['역지사지', 'yeok-ji-sa-ji', 'Đặt mình vào vị trí người khác', '역지사지의 자세로 상대방을 이해하자.', 'Hãy hiểu đối phương bằng thái độ đặt mình vào vị trí họ.'],
      ],
      grammarTitleKo: '-고자 하다',
      patterns: [
        ['V + -고자 하다', 'Muốn / Dự định (văn viết học thuật)', 'Dùng thay -(으)려고 하다 trong luận văn và bài phát biểu.', '본고에서는 이 문제의 원인을 규명하고자 한다.', 'Trong bài viết này, chúng tôi muốn làm rõ nguyên nhân vấn đề.'],
      ],
    },
    {
      titleKo: '현대 문학의 이해',
      titleVi: 'Tìm hiểu văn học hiện đại',
      words: [
        ['상징', 'sang-jing', 'Biểu tượng', '이 작품에서 바다는 자유의 상징이다.', 'Trong tác phẩm này biển là biểu tượng của tự do.'],
        ['서사', 'seo-sa', 'Tự sự, cốt truyện', '탄탄한 서사 구조가 돋보인다.', 'Cấu trúc tự sự vững chắc rất nổi bật.'],
        ['풍자하다', 'pung-ja-ha-da', 'Châm biếm, đả kích', '사회 부조리를 날카롭게 풍자했다.', 'Châm biếm sắc bén những bất cập xã hội.'],
      ],
      grammarTitleKo: '-(으)로써 / -(으)로서',
      patterns: [
        ['N + (으)로서 vs (으)로써', 'Với tư cách là N vs Bằng phương tiện N', 'Phân biệt rõ trong TOPIK II: tư cách (로서) và công cụ (로써).', '작가로서 글을 씀으로써 시대를 기록했다.', 'Với tư cách nhà văn, ông ghi lại thời đại bằng việc viết lách.'],
      ],
    },
    {
      titleKo: '과학 패러다임의 전환',
      titleVi: 'Chuyển dịch mô thức khoa học',
      words: [
        ['패러다임', 'pae-reo-da-im', 'Hệ hình, mô thức', '과학 기술의 패러다임이 바뀌고 있다.', 'Mô thức khoa học công nghệ đang thay đổi.'],
        ['가설', 'ga-seol', 'Giả thuyết', '실험을 통해 가설을 입증했다.', 'Chứng minh giả thuyết thông qua thí nghiệm.'],
        ['인과관계', 'in-gwa-gwan-gye', 'Quan hệ nhân quả', '명확한 인과관계를 밝혀내야 한다.', 'Phải làm sáng tỏ quan hệ nhân quả rõ ràng.'],
      ],
      grammarTitleKo: '-는 바에 따르면, -기 나름이다',
      patterns: [
        ['V + -기 나름이다', 'Tùy thuộc vào cách làm...', 'Nhấn mạnh kết quả phụ thuộc vào chủ thể.', '기술은 사용하기 나름이다.', 'Công nghệ tốt hay xấu là tùy vào cách sử dụng.'],
      ],
    },
    {
      titleKo: '기후 위기와 에너지 전환',
      titleVi: 'Khủng hoảng khí hậu & Chuyển dịch năng lượng',
      words: [
        ['신재생 에너지', 'sin-jae-saeng e-neo-ji', 'Năng lượng tái tạo', '신재생 에너지 비중을 확대해야 한다.', 'Cần mở rộng tỷ trọng năng lượng tái tạo.'],
        ['온실가스', 'on-sil-ga-seu', 'Khí nhà kính', '온실가스 감축 목표를 설정했다.', 'Đặt mục tiêu cắt giảm khí nhà kính.'],
        ['임계점', 'im-gye-jeom', 'Điểm tới hạn', '기후 위기가 임계점에 도달하고 있다.', 'Khủng hoảng khí hậu đang chạm điểm tới hạn.'],
      ],
      grammarTitleKo: '-지 않으면 안 되다',
      patterns: [
        ['V + -지 않으면 안 된다', 'Nhất thiết phải / Không thể không làm...', 'Phủ định kép nhấn mạnh tính cấp bách.', '지금 당장 행동하지 않으면 안 된다.', 'Ngay lúc này nhất thiết phải hành động.'],
      ],
    },
    {
      titleKo: '학술 논문 읽기와 요약',
      titleVi: 'Đọc hiểu & Tóm tắt bài báo học thuật',
      words: [
        ['논지', 'non-ji', 'Luận điểm chính', '필자의 핵심 논지를 파악해야 한다.', 'Cần nắm bắt luận điểm cốt lõi của tác giả.'],
        ['근거', 'geun-geo', 'Căn cứ, dẫn chứng', '타당한 근거를 제시해야 설득력이 있다.', 'Phải nêu căn cứ xác đáng mới có sức thuyết phục.'],
        ['도출하다', 'do-chul-ha-da', 'Rút ra (kết luận)', '자료 분석을 통해 결론을 도출했다.', 'Rút ra kết luận thông qua phân tích dữ liệu.'],
      ],
      grammarTitleKo: '-는다는 점에서',
      patterns: [
        ['V-는다는 점에서', 'Ở điểm là / Xét ở khía cạnh là...', 'Nêu căn cứ đánh giá rất phổ biến trong bài đọc & viết cấp 6.', '실증적 자료를 제시했다는 점에서 의미가 크다.', 'Có ý nghĩa lớn ở điểm đã đưa ra dữ liệu thực chứng.'],
      ],
    },
    {
      titleKo: '고급 담화와 토론',
      titleVi: 'Diễn ngôn & Tranh biện cao cấp',
      words: [
        ['반박하다', 'ban-ba-ka-da', 'Phản bác', '상대측 주장을 논리적으로 반박했다.', 'Phản bác lập luận đối phương một cách logic.'],
        ['타협점', 'ta-hyeop-jjeom', 'Điểm thỏa hiệp', '양측이 원만한 타협점을 찾았다.', 'Hai bên đã tìm được điểm thỏa hiệp ôn hòa.'],
        ['설득력', 'seol-deung-nyeok', 'Sức thuyết phục', '구체적인 사례가 설득력을 높인다.', 'Ví dụ cụ thể làm tăng sức thuyết phục.'],
      ],
      grammarTitleKo: '-(으)ㄴ/는 반면에, -기는커녕',
      patterns: [
        ['N/V-기는커녕', 'Đừng nói đến ... mà ngay cả ... cũng không', 'Nhấn mạnh sự tương phản mạnh mẽ.', '문제가 해결되기는커녕 더욱 복잡해졌다.', 'Đừng nói đến chuyện giải quyết, vấn đề còn phức tạp hơn.'],
      ],
    },
    {
      titleKo: '역사 인식과 미래',
      titleVi: 'Nhận thức lịch sử và tương lai',
      words: [
        ['교훈', 'gyo-hun', 'Bài học kinh nghiệm', '과거의 실패에서 교훈을 얻어야 한다.', 'Phải rút ra bài học từ thất bại quá khứ.'],
        ['계승', 'gye-seung', 'Sự kế thừa', '선조들의 지혜를 계승해야 한다.', 'Cần kế thừa trí tuệ của thế hệ đi trước.'],
        ['성숙하다', 'seong-su-ka-da', 'Trưởng thành, chín chắn', '성숙한 시민 의식이 사회를 발전시킨다.', 'Ý thức công dân trưởng thành giúp xã hội phát triển.'],
      ],
      grammarTitleKo: '-을/를 토대로',
      patterns: [
        ['N + 을/를 토대로', 'Trên nền tảng / Dựa trên cơ sở N...', 'Thường dùng trong nghị luận và báo cáo.', '역사적 교훈을 토대로 미래를 설계해야 한다.', 'Cần kiến tạo tương lai trên nền tảng bài học lịch sử.'],
      ],
    },
    {
      titleKo: '복지 국가와 공공 정책',
      titleVi: 'Nhà nước phúc lợi & Chính sách công',
      words: [
        ['재정', 'jae-jeong', 'Tài chính công, ngân sách', '재정 건전성을 유지해야 한다.', 'Cần duy trì sự lành mạnh tài chính công.'],
        ['수혜자', 'su-hye-ja', 'Người thụ hưởng', '정책 수혜자의 만족도를 조사했다.', 'Khảo sát mức độ hài lòng của người thụ hưởng chính sách.'],
        ['실효성', 'sil-hyo-seong', 'Tính hiệu quả thực tế', '실효성 있는 대책 마련이 시급하다.', 'Cấp bách xây dựng biện pháp có tính hiệu quả thực tế.'],
      ],
      grammarTitleKo: '-에 불과하다',
      patterns: [
        ['N + 에 불과하다', 'Chẳng qua chỉ là N...', 'Đánh giá mức độ nhỏ bé hoặc chưa đủ.', '단기적 지원은 임시방편에 불과하다.', 'Hỗ trợ ngắn hạn chẳng qua chỉ là giải pháp tạm thời.'],
      ],
    },
    {
      titleKo: '미디어 리터러시',
      titleVi: 'Năng lực tiếp nhận truyền thông',
      words: [
        ['가짜 뉴스', 'ga-jja nyu-seu', 'Tin giả', '가짜 뉴스 확산을 방지해야 한다.', 'Cần ngăn chặn sự lan truyền tin giả.'],
        ['확증 편향', 'hwak-jeung pyeon-hyang', 'Thiên kiến xác nhận', '확증 편향에서 벗어나야 객관적 판단이 가능하다.', 'Thoát khỏi thiên kiến xác nhận mới đánh giá khách quan được.'],
        ['비판적 수용', 'bi-pan-jeok su-yong', 'Tiếp nhận có phê phán', '정보의 비판적 수용 능력이 필수다.', 'Năng lực tiếp nhận thông tin có phê phán là thiết yếu.'],
      ],
      grammarTitleKo: '-(으)ㄹ 따름이다',
      patterns: [
        ['V/A + -(으)ㄹ 따름이다', 'Chỉ ... mà thôi (trang trọng)', 'Tương đương -(으)ㄹ 뿐이다 ở văn phong trang trọng.', '올바른 판단을 위해 노력할 따름이다.', 'Chỉ biết nỗ lực để có phán đoán đúng đắn mà thôi.'],
      ],
    },
    {
      titleKo: '인간과 기술의 공존',
      titleVi: 'Con người và công nghệ đồng hành',
      words: [
        ['대체하다', 'dae-che-ha-da', 'Thay thế', '기계가 인간의 모든 역할을 대체할 수는 없다.', 'Máy móc không thể thay thế mọi vai trò của con người.'],
        ['보완하다', 'bo-wan-ha-da', 'Bổ trợ, hoàn thiện', '기술은 인간의 한계를 보완하는 도구다.', 'Công nghệ là công cụ bổ trợ cho giới hạn con người.'],
        ['주체성', 'ju-che-seong', 'Tính chủ thể', '인간의 주체성을 잃지 말아야 한다.', 'Không được đánh mất tính chủ thể của con người.'],
      ],
      grammarTitleKo: '-(으)ㄴ/는 데 반해',
      patterns: [
        ['V-는 데 반해', 'Trong khi ... thì ngược lại...', 'Đối lập hai mệnh đề trong văn viết cấp 6.', '기계는 계산에 능한 데 반해 인간은 공감 능력이 뛰어나다.', 'Trong khi máy móc giỏi tính toán thì con người vượt trội về khả năng đồng cảm.'],
      ],
    },
    {
      titleKo: 'TOPIK 6급 최종 전략',
      titleVi: 'Chiến thuật tổng hợp đạt TOPIK 6급',
      words: [
        ['고득점', 'go-deuk-jjeom', 'Điểm số cao', '어휘력과 논리력이 고득점의 열쇠다.', 'Vốn từ và tư duy logic là chìa khóa đạt điểm cao.'],
        ['맥락', 'maeng-nak', 'Ngữ cảnh, mạch văn', '글의 전체 맥락을 파악하며 읽어야 한다.', 'Phải đọc và nắm bắt mạch văn tổng thể.'],
        ['요지', 'yo-ji', 'Ý chính, trọng tâm', '문단의 요지를 빠르게 정리하는 연습이 필요하다.', 'Cần luyện tóm nhanh ý chính từng đoạn văn.'],
      ],
      grammarTitleKo: '-기 십상이다, -는 바',
      patterns: [
        ['V + -기 십상이다', 'Rất dễ (dẫn đến điều không hay)...', 'Cảnh báo sai sót hay gặp.', '시간 배분을 못 하면 마지막 문제를 놓치기 십상이다.', 'Nếu không phân bổ thời gian tốt thì rất dễ bỏ lỡ câu cuối.'],
      ],
    },
  ],
)

export const BOOKS_2_TO_6: HangoBook[] = [BOOK_2, BOOK_3, BOOK_4, BOOK_5, BOOK_6]
