import type { AiLanguageCode } from './languages'

export interface RoleplaySuggestion {
  ko: string
  vi: string
}

export interface RoleplayScenarioConfig {
  id: string
  title: string
  short: string
  level: 'Nhập môn' | 'TOPIK I' | 'TOPIK II'
  desc: string
  aiRole: string
  starterAi: { ko: string; vi: string }
  quickReplies: RoleplaySuggestion[]
}

export interface RoleplayReplyResult {
  reply: { ko: string; vi: string }
  tip?: { text: string; wrong?: string; right?: string }
  suggestions: RoleplaySuggestion[]
  engine: 'gemini-ai' | 'smart-rules'
}

export const ROLEPLAY_SCENARIOS: RoleplayScenarioConfig[] = [
  {
    id: 'restaurant',
    title: 'Đặt món tại nhà hàng',
    short: 'Nhà hàng',
    level: 'TOPIK I',
    desc: 'Gọi món, hỏi độ cay, xin nước và thanh toán tại quán ăn Hàn Quốc.',
    aiRole: 'Nhân viên phục vụ nhà hàng Hàn Quốc thân thiện',
    starterAi: {
      ko: '어서 오세요! 몇 분이세요? 오늘 비빔밥하고 불고기가 아주 맛있어요.',
      vi: 'Xin chào quý khách! Đoàn mình đi mấy người ạ? Hôm nay cơm trộn và thịt nướng rất ngon ạ.',
    },
    quickReplies: [
      { ko: '두 명이에요. 비빔밥 하나 주세요.', vi: 'Chúng tôi đi 2 người. Cho tôi 1 cơm trộn.' },
      { ko: '이 음식 많이 매워요?', vi: 'Món này có cay lắm không ạ?' },
      { ko: '물 좀 주세요. 그리고 계산해 주세요.', vi: 'Cho xin chút nước và tính tiền giúp tôi.' },
    ],
  },
  {
    id: 'cafe',
    title: 'Gọi đồ tại quán cà phê',
    short: 'Cà phê',
    level: 'Nhập môn',
    desc: 'Chọn đồ uống đá/nóng, uống tại quán hay mang đi, hỏi mật khẩu Wi-Fi.',
    aiRole: 'Nhân viên pha chế quán cà phê ở Seoul thân thiện',
    starterAi: {
      ko: '안녕하세요! 주문하시겠어요? 아메리카노와 카페라떼가 인기 많아요.',
      vi: 'Xin chào! Bạn muốn gọi món chưa ạ? Americano và Cafe Latte đang rất được ưa chuộng.',
    },
    quickReplies: [
      { ko: '아이스 아메리카노 한 잔 주세요.', vi: 'Cho tôi một ly Americano đá.' },
      { ko: '여기서 마실게요. 와이파이 비밀번호가 뭐예요?', vi: 'Tôi uống tại quán. Mật khẩu Wi-Fi là gì ạ?' },
      { ko: '포장해 주세요. 카드로 결제할게요.', vi: 'Gói mang đi giúp tôi. Tôi trả bằng thẻ.' },
    ],
  },
  {
    id: 'shopping',
    title: 'Mua sắm tại Myeongdong',
    short: 'Mua sắm',
    level: 'TOPIK I',
    desc: 'Hỏi giá, thử đồ, chọn cỡ/màu sắc và thương lượng giảm giá.',
    aiRole: 'Nhân viên cửa hàng thời trang tại Myeongdong nhiệt tình',
    starterAi: {
      ko: '어서 오세요! 찾으시는 옷이나 신발 있으세요? 편하게 구경하세요.',
      vi: 'Chào mừng quý khách! Bạn đang tìm quần áo hay giày dép nào ạ? Cứ xem thoải mái nhé.',
    },
    quickReplies: [
      { ko: '이 옷 입어 봐도 돼요?', vi: 'Tôi mặc thử chiếc áo này được không ạ?' },
      { ko: '더 큰 사이즈나 다른 색깔 있어요?', vi: 'Có cỡ lớn hơn hoặc màu khác không ạ?' },
      { ko: '얼마예요? 조금만 깎아 주세요.', vi: 'Bao nhiêu tiền ạ? Bớt cho tôi một chút nhé.' },
    ],
  },
  {
    id: 'directions',
    title: 'Hỏi đường & Giao thông',
    short: 'Hỏi đường',
    level: 'TOPIK I',
    desc: 'Hỏi đường đi ga tàu điện ngầm, bến xe buýt và thời gian di chuyển.',
    aiRole: 'Người dân Seoul nhiệt tình chỉ đường',
    starterAi: {
      ko: '네, 무슨 일이세요? 길 찾고 계세요? 제가 도와드릴게요!',
      vi: 'Vâng, có chuyện gì thế ạ? Bạn đang tìm đường à? Để mình giúp bạn nhé!',
    },
    quickReplies: [
      { ko: '실례지만 지하철역이 어디에 있어요?', vi: 'Xin lỗi, ga tàu điện ngầm ở đâu ạ?' },
      { ko: '여기서 걸어서 몇 분쯤 걸려요?', vi: 'Từ đây đi bộ mất khoảng mấy phút ạ?' },
      { ko: '버스를 타려면 어디로 가야 해요?', vi: 'Muốn bắt xe buýt thì phải đi hướng nào ạ?' },
    ],
  },
  {
    id: 'hospital',
    title: 'Bệnh viện & Hiệu thuốc',
    short: 'Bệnh viện',
    level: 'TOPIK I',
    desc: 'Mô tả triệu chứng đau đầu, đau bụng, sốt và hỏi cách uống thuốc.',
    aiRole: 'Bác sĩ / dược sĩ Hàn Quốc ân cần khám bệnh',
    starterAi: {
      ko: '안녕하세요. 어디가 불편해서 오셨어요? 증상을 편하게 말씀해 주세요.',
      vi: 'Xin chào. Bạn thấy khó chịu ở đâu ạ? Hãy kể triệu chứng thoải mái nhé.',
    },
    quickReplies: [
      { ko: '어제부터 머리가 아프고 열이 나요.', vi: 'Từ hôm qua tôi bị đau đầu và sốt.' },
      { ko: '목이 아프고 기침이 많이 나요.', vi: 'Tôi bị đau họng và ho nhiều.' },
      { ko: '이 약은 하루에 몇 번 먹어야 해요?', vi: 'Thuốc này mỗi ngày phải uống mấy lần ạ?' },
    ],
  },
  {
    id: 'airport',
    title: 'Sân bay & Khách sạn',
    short: 'Sân bay',
    level: 'TOPIK II',
    desc: 'Làm thủ tục check-in, gửi hành lý, nhận phòng khách sạn và hỏi giờ ăn sáng.',
    aiRole: 'Nhân viên lễ tân khách sạn / sân bay chuyên nghiệp',
    starterAi: {
      ko: '안녕하세요, 반갑습니다! 여권과 예약 확인서를 보여 주시겠어요?',
      vi: 'Xin chào, rất hân hạnh đón tiếp! Quý khách vui lòng cho xem hộ chiếu và xác nhận đặt phòng ạ.',
    },
    quickReplies: [
      { ko: '체크인하고 싶어요. 여기 여권이에요.', vi: 'Tôi muốn làm thủ tục check-in. Hộ chiếu đây ạ.' },
      { ko: '조식은 몇 시부터 몇 시까지예요?', vi: 'Bữa sáng phục vụ từ mấy giờ đến mấy giờ ạ?' },
      { ko: '체크아웃 후에 짐을 맡길 수 있어요?', vi: 'Sau khi trả phòng tôi có thể gửi hành lý được không?' },
    ],
  },
  {
    id: 'intro',
    title: 'Làm quen bạn mới người Hàn',
    short: 'Làm quen',
    level: 'Nhập môn',
    desc: 'Giới thiệu tên, quê quán, nghề nghiệp, sở thích và rủ đi chơi cuối tuần.',
    aiRole: 'Bạn sinh viên đại học Hàn Quốc vui tính, cởi mở',
    starterAi: {
      ko: '안녕하세요! 처음 뵙겠습니다. 저는 민수예요. 이름이 뭐예요?',
      vi: 'Xin chào! Rất vui được gặp lần đầu. Mình là Min-su. Bạn tên là gì thế?',
    },
    quickReplies: [
      { ko: '안녕하세요! 저는 베트남에서 왔어요.', vi: 'Xin chào! Mình đến từ Việt Nam.' },
      { ko: '한국어를 공부하고 있어요. 취미가 뭐예요?', vi: 'Mình đang học tiếng Hàn. Sở thích của bạn là gì?' },
      { ko: '주말에 시간 있으면 같이 커피 마실래요?', vi: 'Cuối tuần rảnh thì đi uống cà phê cùng nhau nhé?' },
    ],
  },
  {
    id: 'interview',
    title: 'Trường học & Phỏng vấn',
    short: 'Phỏng vấn',
    level: 'TOPIK II',
    desc: 'Giới thiệu bản thân trang trọng, lý do học tiếng Hàn và kế hoạch tương lai.',
    aiRole: 'Giáo sư / Nhà tuyển dụng Hàn Quốc lịch thiệp',
    starterAi: {
      ko: '안녕하세요, 오시느라 수고하셨습니다. 먼저 간단하게 자기소개 부탁드립니다.',
      vi: 'Xin chào, cảm ơn bạn đã đến. Trước tiên xin mời bạn giới thiệu ngắn gọn về bản thân.',
    },
    quickReplies: [
      { ko: '안녕하십니까? 저는 베트남에서 온 대학생입니다.', vi: 'Xin kính chào! Tôi là sinh viên đến từ Việt Nam.' },
      { ko: '한국 문화에 관심이 많아서 한국어를 공부했습니다.', vi: 'Vì rất yêu thích văn hóa Hàn Quốc nên tôi đã học tiếng Hàn.' },
      { ko: '앞으로 한국 회사에서 일하고 싶습니다.', vi: 'Trong tương lai tôi muốn làm việc tại công ty Hàn Quốc.' },
    ],
  },
]

interface IntentRule {
  scenarios?: string[]
  keywords: string[]
  replies: Array<{ ko: string; vi: string }>
  suggestions: RoleplaySuggestion[]
}

const INTENT_RULES: IntentRule[] = [
  // --- Nhà hàng ---
  {
    scenarios: ['restaurant'],
    keywords: ['몇 분', '두 명', '세 명', '혼자', '한 명', '자리'],
    replies: [
      {
        ko: '네, 이쪽 창가 자리로 안내해 드릴게요. 메뉴판 여기 있습니다!',
        vi: 'Vâng, mời quý khách ngồi bàn cạnh cửa sổ bên này ạ. Thực đơn đây ạ!',
      },
      {
        ko: '알겠습니다! 편한 자리에 앉으시고 주문 준비되시면 불러 주세요.',
        vi: 'Vâng ạ! Quý khách cứ ngồi chỗ thoải mái, khi nào sẵn sàng gọi món thì gọi tôi nhé.',
      },
    ],
    suggestions: [
      { ko: '비빔밥 하나하고 불고기 하나 주세요.', vi: 'Cho tôi 1 cơm trộn và 1 thịt nướng.' },
      { ko: '여기 제일 맛있는 메뉴가 뭐예요?', vi: 'Món ngon nhất ở quán là gì ạ?' },
    ],
  },
  {
    scenarios: ['restaurant'],
    keywords: ['매워', '맵', '안 맵', '덜 맵', 'cay'],
    replies: [
      {
        ko: '조금 매콤한 편이에요. 안 맵게 해 드릴까요?',
        vi: 'Món này hơi cay một chút ạ. Để bếp làm không cay cho quý khách nhé?',
      },
      {
        ko: '불고기는 전혀 안 맵고 달콤해서 외국인 손님들이 아주 좋아해요.',
        vi: 'Thịt nướng Bulgogi hoàn toàn không cay mà có vị ngọt dịu nên khách nước ngoài rất thích ạ.',
      },
    ],
    suggestions: [
      { ko: '네, 안 맵게 해 주세요.', vi: 'Vâng, làm không cay giúp tôi nhé.' },
      { ko: '그럼 불고기 하나 주세요.', vi: 'Vậy cho tôi một phần thịt nướng.' },
    ],
  },
  {
    scenarios: ['restaurant'],
    keywords: ['물', '반찬', '김치', '숟가락', '젓가락'],
    replies: [
      {
        ko: '네, 시원한 물과 반찬 바로 더 가져다 드릴게요!',
        vi: 'Vâng, tôi sẽ mang thêm nước mát và món ăn kèm ra ngay ạ!',
      },
      {
        ko: '잠시만 기다려 주세요. 김치하고 물 금방 준비해 드리겠습니다.',
        vi: 'Quý khách đợi một chút nhé. Tôi mang kim chi và nước ra ngay bây giờ ạ.',
      },
    ],
    suggestions: [
      { ko: '감사합니다! 정말 친절하시네요.', vi: 'Cảm ơn ạ! Bạn thật nhiệt tình.' },
      { ko: '다 먹었어요. 계산해 주세요.', vi: 'Tôi ăn xong rồi. Tính tiền giúp tôi.' },
    ],
  },
  {
    scenarios: ['restaurant'],
    keywords: ['비빔밥', '불고기', '삼겹살', '찌개', '라면', '메뉴', '추천', '주세요'],
    replies: [
      {
        ko: '네, 주문 확인했습니다! 음식은 10분 정도 걸려요. 음료수도 필요하세요?',
        vi: 'Vâng, tôi đã ghi nhận món ạ! Đồ ăn ra sau khoảng 10 phút. Quý khách có gọi thêm đồ uống không?',
      },
      {
        ko: '좋은 선택이에요! 금방 맛있게 준비해 드릴게요.',
        vi: 'Lựa chọn tuyệt vời ạ! Bếp sẽ chuẩn bị thật ngon ngay cho quý khách.',
      },
    ],
    suggestions: [
      { ko: '콜라 하나하고 물 좀 주세요.', vi: 'Cho tôi 1 Coca và chút nước lọc.' },
      { ko: '얼마예요? 계산해 주세요.', vi: 'Bao nhiêu tiền ạ? Tính tiền giúp tôi.' },
    ],
  },
  // --- Cà phê ---
  {
    scenarios: ['cafe'],
    keywords: ['와이파이', 'wifi', '비밀번호', '화장실'],
    replies: [
      {
        ko: '와이파이 비밀번호는 영수증 아래에 적혀 있어요. "hango2026"입니다!',
        vi: 'Mật khẩu Wi-Fi có ghi ở dưới hóa đơn ạ, là "hango2026" nhé!',
      },
      {
        ko: '화장실은 나가셔서 오른쪽 끝에 있고, 와이파이는 무료로 쓰실 수 있어요.',
        vi: 'Nhà vệ sinh đi ra rẽ phải cuối hành lang, còn Wi-Fi bạn dùng miễn phí nhé.',
      },
    ],
    suggestions: [
      { ko: '감사합니다! 케이크도 하나 추가할게요.', vi: 'Cảm ơn ạ! Cho tôi thêm 1 miếng bánh ngọt.' },
      { ko: '잘 마셨습니다. 안녕히 계세요!', vi: 'Đồ uống ngon lắm. Tạm biệt ạ!' },
    ],
  },
  {
    scenarios: ['cafe'],
    keywords: ['아메리카노', '라떼', '커피', '차', '주스', '케이크', '아이스', '따뜻', '포장', '마실'],
    replies: [
      {
        ko: '네! 사이즈는 레귤러와 라지 중에 어떤 걸로 드릴까요? 여기서 드시고 가세요?',
        vi: 'Vâng ạ! Bạn chọn cỡ vừa (Regular) hay cỡ lớn (Large) ạ? Bạn uống tại quán hay mang đi?',
      },
      {
        ko: '알겠습니다! 진동벨이 울리면 픽업대에서 받아 가시면 돼요.',
        vi: 'Vâng ạ! Khi thẻ rung báo hiệu thì bạn ra quầy nhận đồ uống nhé.',
      },
    ],
    suggestions: [
      { ko: '라지 사이즈로 여기서 마실게요.', vi: 'Cỡ lớn và uống tại quán ạ.' },
      { ko: '카드로 결제할게요. 얼마예요?', vi: 'Tôi trả bằng thẻ. Bao nhiêu tiền ạ?' },
    ],
  },
  // --- Mua sắm ---
  {
    scenarios: ['shopping'],
    keywords: ['입어', '신어', '탈의실', '피팅'],
    replies: [
      {
        ko: '네, 물론이죠! 탈의실은 안쪽 왼쪽에 있어요. 편하게 입어 보세요.',
        vi: 'Vâng, tất nhiên rồi! Phòng thử đồ ở bên trái phía trong ạ. Bạn cứ thử thoải mái nhé.',
      },
      {
        ko: '네, 신발 벗고 들어가시면 돼요. 다른 사이즈 필요하시면 바로 말씀해 주세요!',
        vi: 'Vâng, bạn tháo giày rồi vào thử nhé. Nếu cần cỡ khác cứ báo mình ngay!',
      },
    ],
    suggestions: [
      { ko: '조금 작은 것 같아요. 더 큰 사이즈 있어요?', vi: 'Hơi chật một chút. Có cỡ lớn hơn không ạ?' },
      { ko: '딱 맞아요! 이걸로 살게요.', vi: 'Vừa in luôn! Tôi lấy cái này.' },
    ],
  },
  {
    scenarios: ['shopping'],
    keywords: ['사이즈', '크', '작', '색깔', '검은', '흰', '파란', '다른'],
    replies: [
      {
        ko: '네, M하고 L 사이즈 둘 다 남아 있어요. 검은색이랑 베이지색도 아주 예뻐요!',
        vi: 'Vâng, còn cả cỡ M và cỡ L ạ. Màu đen và màu be cũng rất đẹp nữa!',
      },
      {
        ko: '잠시만요, 창고에서 새 상품으로 가져다 드릴게요!',
        vi: 'Đợi mình một chút, để mình vào kho lấy chiếc mới tinh cho bạn nhé!',
      },
    ],
    suggestions: [
      { ko: '베이지색 M 사이즈 보여 주세요.', vi: 'Cho tôi xem màu be cỡ M nhé.' },
      { ko: '얼마예요? 할인도 돼요?', vi: 'Bao nhiêu tiền ạ? Có giảm giá không?' },
    ],
  },
  {
    scenarios: ['shopping'],
    keywords: ['깎아', '할인', '비싸', '싸'],
    replies: [
      {
        ko: '오늘 세일 기간이라서 10% 할인해 드릴 수 있어요. 32,000원만 주세요!',
        vi: 'Hôm nay đang đợt sale nên mình giảm 10% cho bạn nhé, chỉ còn 32.000 won thôi ạ!',
      },
      {
        ko: '두 벌 같이 사시면 5,000원 더 깎아 드릴게요!',
        vi: 'Nếu bạn mua 2 chiếc cùng lúc mình giảm thêm 5.000 won nữa nhé!',
      },
    ],
    suggestions: [
      { ko: '좋아요! 이걸로 살게요.', vi: 'Tuyệt quá! Tôi sẽ mua cái này.' },
      { ko: '현금으로 결제할게요.', vi: 'Tôi thanh toán bằng tiền mặt ạ.' },
    ],
  },
  // --- Hỏi đường ---
  {
    scenarios: ['directions'],
    keywords: ['지하철', '역', '어디', '버스', '정류장', '출구'],
    replies: [
      {
        ko: '이 길로 200미터쯤 쭉 직진하시면 사거리가 나와요. 거기서 오른쪽으로 돌면 바로 지하철역이에요.',
        vi: 'Bạn đi thẳng khoảng 200m sẽ gặp ngã tư. Rẽ phải ở đó là thấy ngay ga tàu điện ngầm ạ.',
      },
      {
        ko: '길 건너편에 파란색 버스 정류장이 있어요. 150번 버스를 타시면 돼요!',
        vi: 'Bên kia đường có trạm xe buýt màu xanh. Bạn lên xe số 150 là tới nơi nhé!',
      },
    ],
    suggestions: [
      { ko: '걸어서 몇 분쯤 걸려요?', vi: 'Đi bộ mất khoảng mấy phút ạ?' },
      { ko: '친절하게 알려 주셔서 정말 감사합니다!', vi: 'Cảm ơn bạn đã chỉ đường tận tình ạ!' },
    ],
  },
  {
    scenarios: ['directions'],
    keywords: ['몇 분', '멀', '가까', '얼마나'],
    replies: [
      {
        ko: '아주 가까워요! 천천히 걸어도 5분이면 도착해요.',
        vi: 'Gần lắm ạ! Đi bộ thong thả cũng chỉ 5 phút là tới thôi.',
      },
      {
        ko: '걸어가기엔 조금 멀어서 지하철로 두 정거장 가시는 게 훨씬 편해요.',
        vi: 'Đi bộ thì hơi xa, bạn đi tàu điện ngầm 2 trạm sẽ tiện hơn nhiều ạ.',
      },
    ],
    suggestions: [
      { ko: '알겠습니다! 정말 감사합니다.', vi: 'Tôi hiểu rồi! Cảm ơn bạn nhiều lắm.' },
      { ko: '좋은 하루 보내세요!', vi: 'Chúc bạn một ngày tốt lành!' },
    ],
  },
  // --- Bệnh viện ---
  {
    scenarios: ['hospital'],
    keywords: ['머리', '열', '목', '기침', '배', '감기', '아프', '아파'],
    replies: [
      {
        ko: '체온을 재 보니 미열이 있네요. 목감기 초기 증상인 것 같아서 해열제와 감기약을 처방해 드릴게요.',
        vi: 'Đo nhiệt độ thấy bạn hơi sốt nhẹ. Có vẻ bị cảm viêm họng nhẹ, tôi sẽ kê thuốc hạ sốt và thuốc cảm cho bạn nhé.',
      },
      {
        ko: '많이 힘드셨겠어요. 따뜻한 물을 자주 드시고 며칠 푹 쉬셔야 빨리 나아요.',
        vi: 'Chắc bạn mệt lắm. Nhớ uống nhiều nước ấm và nghỉ ngơi vài ngày cho mau khỏi nhé.',
      },
    ],
    suggestions: [
      { ko: '이 약은 하루에 몇 번 먹어야 해요?', vi: 'Thuốc này mỗi ngày uống mấy lần ạ?' },
      { ko: '주의할 점이 있나요?', vi: 'Có điều gì cần kiêng hay lưu ý không ạ?' },
    ],
  },
  {
    scenarios: ['hospital'],
    keywords: ['약', '몇 번', '식후', '주의'],
    replies: [
      {
        ko: '하루 세 번, 식사 후 30분에 따뜻한 물과 함께 드세요. 술과 찬 음식은 피하시는 게 좋아요.',
        vi: 'Ngày uống 3 lần, sau bữa ăn 30 phút với nước ấm. Bạn nhớ tránh đồ uống lạnh và rượu bia nhé.',
      },
    ],
    suggestions: [
      { ko: '네, 알겠습니다. 감사합니다, 선생님!', vi: 'Vâng, tôi nhớ rồi. Cảm ơn bác sĩ ạ!' },
    ],
  },
  // --- Sân bay & Khách sạn ---
  {
    scenarios: ['airport'],
    keywords: ['체크인', '여권', '예약', '방'],
    replies: [
      {
        ko: '예약 확인되었습니다! 7층 704호이고, 여기 카드키 두 장 드릴게요. 엘리베이터는 오른쪽에 있습니다.',
        vi: 'Đã xác nhận đặt phòng ạ! Phòng 704 tầng 7, gửi quý khách 2 thẻ từ. Thang máy ở phía bên phải ạ.',
      },
    ],
    suggestions: [
      { ko: '조식은 몇 시부터예요?', vi: 'Bữa sáng phục vụ từ mấy giờ ạ?' },
      { ko: '체크아웃 후에 짐을 맡길 수 있어요?', vi: 'Sau khi trả phòng có gửi hành lý được không?' },
    ],
  },
  {
    scenarios: ['airport'],
    keywords: ['조식', '아침', '짐', '체크아웃', '맡길'],
    replies: [
      {
        ko: '조식은 2층 레스토랑에서 오전 7시부터 10시까지 운영합니다. 짐 보관도 무료로 도와드려요!',
        vi: 'Bữa sáng phục vụ ở nhà hàng tầng 2 từ 7h đến 10h sáng. Dịch vụ gửi hành lý hoàn toàn miễn phí ạ!',
      },
    ],
    suggestions: [
      { ko: '네, 정말 감사합니다!', vi: 'Vâng, cảm ơn bạn nhiều lắm!' },
    ],
  },
  // --- Làm quen & Phỏng vấn ---
  {
    scenarios: ['intro', 'interview'],
    keywords: ['베트남', '이름', '학생', '대학생', '회사원', '전공', '왔어요', '입니다'],
    replies: [
      {
        ko: '오, 베트남에서 오셨군요! 저는 쌀국수와 반미를 정말 좋아해요. 한국어 공부한 지 얼마나 되셨어요?',
        vi: 'Ồ, bạn đến từ Việt Nam à! Mình cực kỳ thích phở và bánh mì luôn. Bạn học tiếng Hàn được bao lâu rồi?',
      },
      {
        ko: '소개 아주 잘 들었습니다! 한국어 발음이 정말 또렷하시네요. 한국어를 배우게 된 계기가 무엇인가요?',
        vi: 'Nghe phần giới thiệu của bạn rất ấn tượng! Phát âm tiếng Hàn của bạn rõ lắm. Cơ duyên nào khiến bạn học tiếng Hàn vậy?',
      },
    ],
    suggestions: [
      { ko: '6개월 정도 공부했어요. 한국 드라마를 좋아해요.', vi: 'Mình học khoảng 6 tháng rồi. Mình thích phim Hàn.' },
      { ko: '앞으로 TOPIK 자격증을 따고 싶어요.', vi: 'Sắp tới mình muốn lấy chứng chỉ TOPIK.' },
    ],
  },
  {
    scenarios: ['intro', 'interview'],
    keywords: ['취미', '드라마', '음악', '여행', '문화', '공부', '회사', '일하고', '목표', '주말'],
    replies: [
      {
        ko: '저도 음악 듣고 여행하는 걸 좋아해요! 다음 주말에 시간 되면 같이 서울 구경할까요?',
        vi: 'Mình cũng thích nghe nhạc và đi du lịch lắm! Cuối tuần sau rảnh thì đi dạo Seoul cùng nhau nhé?',
      },
      {
        ko: '목표가 아주 뚜렷하시네요! 꾸준히 노력하시면 분명히 좋은 결과가 있을 거예요.',
        vi: 'Mục tiêu của bạn rất rõ ràng! Cứ kiên trì cố gắng chắc chắn sẽ đạt kết quả tốt thôi.',
      },
    ],
    suggestions: [
      { ko: '좋아요! 꼭 같이 가요.', vi: 'Tuyệt quá! Nhất định đi cùng nhau nhé.' },
      { ko: '응원해 주셔서 감사합니다!', vi: 'Cảm ơn bạn đã cổ vũ nhé!' },
    ],
  },
  // --- Chung cho mọi tình huống: Thanh toán / Giá ---
  {
    keywords: ['얼마', '계산', '카드', '현금', '결제', '영수증'],
    replies: [
      {
        ko: '네, 총 18,500원입니다. 카드 결제 가능하시고, 영수증 챙겨 드릴까요?',
        vi: 'Vâng, tổng cộng 18.500 won ạ. Thanh toán thẻ được, quý khách có lấy hóa đơn không ạ?',
      },
      {
        ko: '결제 완료되었습니다! 여기 영수증과 카드 돌려드릴게요. 감사합니다!',
        vi: 'Thanh toán xong rồi ạ! Gửi lại quý khách hóa đơn và thẻ. Xin cảm ơn!',
      },
    ],
    suggestions: [
      { ko: '영수증은 괜찮아요. 감사합니다!', vi: 'Không cần hóa đơn đâu ạ. Cảm ơn!' },
      { ko: '안녕히 계세요!', vi: 'Xin phép chào tạm biệt ạ!' },
    ],
  },
  // --- Chung: Chào hỏi ---
  {
    keywords: ['안녕', '반가', '처음', 'xin chào'],
    replies: [
      {
        ko: '안녕하세요! 만나서 정말 반가워요. 편하게 말씀해 주세요!',
        vi: 'Xin chào! Rất vui được gặp bạn. Cứ nói chuyện thoải mái nhé!',
      },
      {
        ko: '반갑습니다! 오늘 기분이 어떠세요? 무엇을 도와드릴까요?',
        vi: 'Rất hân hạnh! Hôm nay tâm trạng bạn thế nào? Mình giúp gì được cho bạn nào?',
      },
    ],
    suggestions: [
      { ko: '오늘 날씨가 정말 좋네요!', vi: 'Hôm nay thời tiết đẹp quá nhỉ!' },
      { ko: '잘 부탁드립니다!', vi: 'Mong được bạn giúp đỡ ạ!' },
    ],
  },
  // --- Chung: Cảm ơn / Tạm biệt ---
  {
    keywords: ['감사', '고마', '안녕히', '잘 먹었', '수고'],
    replies: [
      {
        ko: '천만에요! 도움이 되어서 기뻐요. 조심히 가시고 다음에 또 만나요!',
        vi: 'Không có gì đâu! Rất vui vì giúp được bạn. Đi cẩn thận và hẹn gặp lại nhé!',
      },
      {
        ko: '감사합니다! 오늘도 즐겁고 행복한 하루 보내세요!',
        vi: 'Cảm ơn bạn nhé! Chúc bạn một ngày thật vui vẻ và hạnh phúc!',
      },
    ],
    suggestions: [
      { ko: '네, 안녕히 계세요!', vi: 'Vâng, tạm biệt bạn nhé!' },
    ],
  },
]

const TIP_TEXT_I18N: Record<
  AiLanguageCode,
  {
    banmal: string
    interview: string
    missingEnding: string
    nonKoreanHint: string
  }
> = {
  vi: {
    banmal:
      'Trong tình huống giao tiếp lịch sự, tránh dùng dạng trống không (반말) — hãy thêm đuôi "-요" hoặc "-주세요" nhé!',
    interview:
      'Mẹo phỏng vấn TOPIK II: câu bạn nói đã đúng ngữ pháp lịch sự (-요), nhưng khi phỏng vấn trang trọng dùng đuôi "-ㅂ니다/습니다" sẽ ghi điểm chuyên nghiệp hơn!',
    missingEnding:
      'Gợi ý nhỏ: nhớ thêm đuôi lịch sự "-아요/어요" hoặc "-이에요/예요" ở cuối câu để câu tiếng Hàn tự nhiên hơn nhé.',
    nonKoreanHint:
      'Bạn có thể thử gõ hoặc nói lại ý này bằng tiếng Hàn dựa theo các gợi ý câu bên dưới nhé!',
  },
  en: {
    banmal:
      'In polite situations, avoid casual speech (반말) — add "-요" or "-주세요" at the end.',
    interview:
      'TOPIK II Interview Tip: Your polite "-요" ending is grammatically fine, but using formal "-ㅂ니다/습니다" sounds much more professional in an interview!',
    missingEnding:
      'Quick tip: Remember to add a polite sentence ending like "-아요/어요" or "-이에요/예요" to sound natural in Korean.',
    nonKoreanHint:
      'Try replying in Korean using the suggested phrases below to practice!',
  },
  ko: {
    banmal:
      '정중한 상황에서는 반말 대신 "-요" 또는 "-주세요"를 붙여서 말해 보세요!',
    interview:
      '면접 팁: "-요"체도 좋지만, 공식 면접에서는 "-ㅂ니다/습니다"체를 쓰면 훨씬 더 정중하고 전문적으로 들려요!',
    missingEnding:
      '문장 끝에 "-아요/어요" 또는 "-이에요/예요"를 붙이면 훨씬 자연스러운 한국어가 돼요.',
    nonKoreanHint:
      '아래 추천 표현을 참고해서 한국어로도 한번 말해 보세요!',
  },
  ja: {
    banmal:
      '丁寧な場面ではタメ口（반말）を避け、語尾に「-요」や「-주세요」を付けましょう！',
    interview:
      '面接のコツ：「-요」体も自然ですが、面接では「-ㅂ니다/습니다」体を使うとより丁寧で好印象です！',
    missingEnding:
      '文末に丁寧な語尾「-아요/어요」や「-이에요/예요」を付けると自然な韓国語になります。',
    nonKoreanHint:
      '下のおすすめフレーズを参考に、韓国語でも話してみてください！',
  },
  zh: {
    banmal:
      '在礼貌场合请避免使用非敬语（반말），记得在句尾加上“-요”或“-주세요”哦！',
    interview:
      '面试技巧：使用“-요”体语法正确，但在正式面试中使用“-ㅂ니다/습니다”体会显得更专业得体！',
    missingEnding:
      '小提示：句尾记得加上礼貌语尾“-아요/어요”或“-이에요/예요”，会让韩语听起来更自然。',
    nonKoreanHint:
      '你可以参考下方的推荐表达，试着用韩语回复看看哦！',
  },
}

const MULTILINGUAL_SCENARIO_REPLIES: Record<
  string,
  Record<Exclude<AiLanguageCode, 'vi'>, Array<{ ko: string; vi: string }>>
> = {
  restaurant: {
    en: [
      { ko: '네, 알겠습니다! 비빔밥과 불고기 모두 인기 메뉴예요. 매운 정도는 어떻게 해 드릴까요?', vi: 'Got it! Both Bibimbap and Bulgogi are popular here. How spicy would you like it?' },
      { ko: '잠시만 기다려 주세요. 따뜻한 물과 밑반찬부터 먼저 가져다드릴게요.', vi: 'Please wait a moment. I will bring warm water and side dishes first.' },
    ],
    ko: [
      { ko: '네, 알겠습니다! 비빔밥과 불고기 모두 인기 메뉴예요. 매운 정도는 어떻게 해 드릴까요?', vi: '' },
      { ko: '잠시만 기다려 주세요. 따뜻한 물과 밑반찬부터 먼저 가져다드릴게요.', vi: '' },
    ],
    ja: [
      { ko: '네, 알겠습니다! 비빔밥과 불고기 모두 인기 메뉴예요. 매운 정도는 어떻게 해 드릴까요?', vi: 'かしこまりました！ビビンバもプルコギも人気メニューです。辛さはどうなさいますか？' },
      { ko: '잠시만 기다려 주세요. 따뜻한 물과 밑반찬부터 먼저 가져다드릴게요.', vi: '少々お待ちください。先にお水とおかずをお持ちしますね。' },
    ],
    zh: [
      { ko: '네, 알겠습니다! 비빔밥과 불고기 모두 인기 메뉴예요. 매운 정도는 어떻게 해 드릴까요?', vi: '好的！拌饭和烤牛肉都很受欢迎。请问您需要什么辣度？' },
      { ko: '잠시만 기다려 주세요. 따뜻한 물과 밑반찬부터 먼저 가져다드릴게요.', vi: '请稍等，我先为您送上温水和小菜。' },
    ],
  },
  cafe: {
    en: [
      { ko: '네! 아이스 아메리카노 한 잔 맞으시죠? 여기서 드시고 가실 건가요?', vi: 'Sure! One iced Americano, right? Will you be having it here or to go?' },
      { ko: '와이파이 비밀번호는 영수증 아래에 적혀 있어요. 편하게 이용하세요!', vi: 'The Wi-Fi password is printed at the bottom of your receipt. Enjoy!' },
    ],
    ko: [
      { ko: '네! 아이스 아메리카노 한 잔 맞으시죠? 여기서 드시고 가실 건가요?', vi: '' },
      { ko: '와이파이 비밀번호는 영수증 아래에 적혀 있어요. 편하게 이용하세요!', vi: '' },
    ],
    ja: [
      { ko: '네! 아이스 아메리카노 한 잔 맞으시죠? 여기서 드시고 가실 건가요?', vi: 'はい！アイスアメリカーノ1杯ですね。店内でお召し上がりですか？' },
      { ko: '와이파이 비밀번호는 영수증 아래에 적혀 있어요. 편하게 이용하세요!', vi: 'Wi-Fiのパスワードはレシートの下に書かれています。ごゆっくりどうぞ！' },
    ],
    zh: [
      { ko: '네! 아이스 아메리카노 한 잔 맞으시죠? 여기서 드시고 가실 건가요?', vi: '好的！一杯冰美式咖啡对吗？请问是在店里喝还是打包？' },
      { ko: '와이파이 비밀번호는 영수증 아래에 적혀 있어요. 편하게 이용하세요!', vi: 'Wi-Fi密码印在小票下方，请自便！' },
    ],
  },
  shopping: {
    en: [
      { ko: '네, 이 제품은 M하고 L 사이즈가 있어요. 저쪽 탈의실에서 입어 보셔도 돼요!', vi: 'Yes, this comes in M and L sizes. You can try it on in the fitting room over there!' },
      { ko: '오늘 현금이나 카드로 결제하시면 10% 할인해 드릴 수 있어요.', vi: 'If you pay by cash or card today, we can offer a 10% discount.' },
    ],
    ko: [
      { ko: '네, 이 제품은 M하고 L 사이즈가 있어요. 저쪽 탈의실에서 입어 보셔도 돼요!', vi: '' },
      { ko: '오늘 현금이나 카드로 결제하시면 10% 할인해 드릴 수 있어요.', vi: '' },
    ],
    ja: [
      { ko: '네, 이 제품은 M하고 L 사이즈가 있어요. 저쪽 탈의실에서 입어 보셔도 돼요!', vi: 'はい、こちらはMとLサイズがございます。あちらの試着室でご試着いただけます！' },
      { ko: '오늘 현금이나 카드로 결제하시면 10% 할인해 드릴 수 있어요.', vi: '本日現金かカードでお支払いいただくと10%割引できますよ。' },
    ],
    zh: [
      { ko: '네, 이 제품은 M하고 L 사이즈가 있어요. 저쪽 탈의실에서 입어 보셔도 돼요!', vi: '有的，这款有M码和L码。您可以去那边的试衣间试穿！' },
      { ko: '오늘 현금이나 카드로 결제하시면 10% 할인해 드릴 수 있어요.', vi: '今天用现金或刷卡付款可以给您打9折哦。' },
    ],
  },
  directions: {
    en: [
      { ko: '여기서 똑바로 5분 정도 걸어가시면 지하철 2호선 입구가 바로 보일 거예요.', vi: 'Walk straight from here for about 5 minutes and you will see the Subway Line 2 entrance.' },
      { ko: '횡단보도를 건너서 오른쪽으로 도시면 버스 정류장이 있습니다.', vi: 'Cross the crosswalk and turn right; the bus stop is right there.' },
    ],
    ko: [
      { ko: '여기서 똑바로 5분 정도 걸어가시면 지하철 2호선 입구가 바로 보일 거예요.', vi: '' },
      { ko: '횡단보도를 건너서 오른쪽으로 도시면 버스 정류장이 있습니다.', vi: '' },
    ],
    ja: [
      { ko: '여기서 똑바로 5분 정도 걸어가시면 지하철 2호선 입구가 바로 보일 거예요.', vi: 'ここから真っ直ぐ5分ほど歩くと、地下鉄2号線の入口がすぐ見えますよ。' },
      { ko: '횡단보도를 건너서 오른쪽으로 도시면 버스 정류장이 있습니다.', vi: '横断歩道を渡って右に曲がるとバス停があります。' },
    ],
    zh: [
      { ko: '여기서 똑바로 5분 정도 걸어가시면 지하철 2호선 입구가 바로 보일 거예요.', vi: '从这里直走大约5分钟就能看到地铁2号线的入口了。' },
      { ko: '횡단보도를 건너서 오른쪽으로 도시면 버스 정류장이 있습니다.', vi: '过了斑马线往右转就是公交车站。' },
    ],
  },
  hospital: {
    en: [
      { ko: '열이 나고 목이 아프시군요. 식사 후 30분에 하루 세 번 드시는 약을 처방해 드릴게요.', vi: 'You have a fever and sore throat. I will prescribe medicine to take 3 times a day, 30 minutes after meals.' },
      { ko: '따뜻한 물을 자주 드시고 오늘은 푹 쉬시는 게 좋겠습니다.', vi: 'Please drink warm water often and get plenty of rest today.' },
    ],
    ko: [
      { ko: '열이 나고 목이 아프시군요. 식사 후 30분에 하루 세 번 드시는 약을 처방해 드릴게요.', vi: '' },
      { ko: '따뜻한 물을 자주 드시고 오늘은 푹 쉬시는 게 좋겠습니다.', vi: '' },
    ],
    ja: [
      { ko: '열이 나고 목이 아프시군요. 식사 후 30분에 하루 세 번 드시는 약을 처방해 드릴게요.', vi: '熱とのどの痛みがあるのですね。食後30分に1日3回飲むお薬を処方しますね。' },
      { ko: '따뜻한 물을 자주 드시고 오늘은 푹 쉬시는 게 좋겠습니다.', vi: '温かいお水をこまめに飲んで、今日はゆっくり休んでくださいね。' },
    ],
    zh: [
      { ko: '열이 나고 목이 아프시군요. 식사 후 30분에 하루 세 번 드시는 약을 처방해 드릴게요.', vi: '原来是发烧和喉咙痛。我给您开饭后30分钟服用的药，一天三次。' },
      { ko: '따뜻한 물을 자주 드시고 오늘은 푹 쉬시는 게 좋겠습니다.', vi: '请多喝温水，今天好好休息。' },
    ],
  },
  airport: {
    en: [
      { ko: '여권과 탑승권 확인되었습니다. 수하물은 저울 위에 올려 주세요. 창가 좌석으로 드릴까요?', vi: 'Passport and boarding pass confirmed. Please place your luggage on the scale. Would you like a window seat?' },
      { ko: '탑승 게이트는 24번이고, 출발 40분 전부터 탑승이 시작됩니다.', vi: 'Your boarding gate is 24, and boarding begins 40 minutes before departure.' },
    ],
    ko: [
      { ko: '여권과 탑승권 확인되었습니다. 수하물은 저울 위에 올려 주세요. 창가 좌석으로 드릴까요?', vi: '' },
      { ko: '탑승 게이트는 24번이고, 출발 40분 전부터 탑승이 시작됩니다.', vi: '' },
    ],
    ja: [
      { ko: '여권과 탑승권 확인되었습니다. 수하물은 저울 위에 올려 주세요. 창가 좌석으로 드릴까요?', vi: 'パスポートと搭乗券を確認しました。お荷物を計りの上に乗せてください。窓側のお席にいたしますか？' },
      { ko: '탑승 게이트는 24번이고, 출발 40분 전부터 탑승이 시작됩니다.', vi: '搭乗ゲートは24番で、出発40分前から搭乗が始まります。' },
    ],
    zh: [
      { ko: '여권과 탑승권 확인되었습니다. 수하물은 저울 위에 올려 주세요. 창가 좌석으로 드릴까요?', vi: '护照和登机牌已确认。请把行李放到秤上。需要为您安排靠窗座位吗？' },
      { ko: '탑승 게이트는 24번이고, 출발 40분 전부터 탑승이 시작됩니다.', vi: '登机口是24号，起飞前40分钟开始登机。' },
    ],
  },
  intro: {
    en: [
      { ko: '반가워요! 한국어를 정말 잘하시네요. 취미나 좋아하는 한국 음식이 뭐예요?', vi: 'Nice to meet you! Your Korean is great. What are your hobbies or favorite Korean foods?' },
      { ko: '저도 음악 듣기와 여행을 좋아해요! 우리 앞으로 자주 한국어로 대화해요.', vi: 'I also love listening to music and traveling! Let’s practice speaking Korean together often.' },
    ],
    ko: [
      { ko: '반가워요! 한국어를 정말 잘하시네요. 취미나 좋아하는 한국 음식이 뭐예요?', vi: '' },
      { ko: '저도 음악 듣기와 여행을 좋아해요! 우리 앞으로 자주 한국어로 대화해요.', vi: '' },
    ],
    ja: [
      { ko: '반가워요! 한국어를 정말 잘하시네요. 취미나 좋아하는 한국 음식이 뭐예요?', vi: 'はじめまして！韓国語がとてもお上手ですね。趣味や好きな韓国料理は何ですか？' },
      { ko: '저도 음악 듣기와 여행을 좋아해요! 우리 앞으로 자주 한국어로 대화해요.', vi: '私も音楽を聴くことと旅行が好きです！これからたくさん韓国語で話しましょう。' },
    ],
    zh: [
      { ko: '반가워요! 한국어를 정말 잘하시네요. 취미나 좋아하는 한국 음식이 뭐예요?', vi: '很高兴认识你！你的韩语真不错。你的爱好或喜欢的韩国料理是什么？' },
      { ko: '저도 음악 듣기와 여행을 좋아해요! 우리 앞으로 자주 한국어로 대화해요.', vi: '我也喜欢听音乐和旅行！以后我们经常用韩语聊天吧。' },
    ],
  },
  interview: {
    en: [
      { ko: '좋은 답변 감사합니다. 한국어로 업무를 진행할 때 가장 자신 있는 부분은 무엇입니까?', vi: 'Thank you for the great answer. What part are you most confident about when working in Korean?' },
      { ko: '지원자분의 강점이 아주 인상적입니다. 우리 회사에 입사하면 어떤 목표를 이루고 싶으세요?', vi: 'Your strengths are very impressive. What goals do you hope to achieve if you join our company?' },
    ],
    ko: [
      { ko: '좋은 답변 감사합니다. 한국어로 업무를 진행할 때 가장 자신 있는 부분은 무엇입니까?', vi: '' },
      { ko: '지원자분의 강점이 아주 인상적입니다. 우리 회사에 입사하면 어떤 목표를 이루고 싶으세요?', vi: '' },
    ],
    ja: [
      { ko: '좋은 답변 감사합니다. 한국어로 업무를 진행할 때 가장 자신 있는 부분은 무엇입니까?', vi: '素晴らしいご回答ありがとうございます。韓国語で業務を進める際、最も自信がある点は何ですか？' },
      { ko: '지원자분의 강점이 아주 인상적입니다. 우리 회사에 입사하면 어떤 목표를 이루고 싶으세요?', vi: '応募者様の強みがとても印象的です。当社に入社したらどのような目標を達成したいですか？' },
    ],
    zh: [
      { ko: '좋은 답변 감사합니다. 한국어로 업무를 진행할 때 가장 자신 있는 부분은 무엇입니까?', vi: '谢谢您精彩的回答。用韩语开展工作时，您最有自信的部分是什么？' },
      { ko: '지원자분의 강점이 아주 인상적입니다. 우리 회사에 입사하면 어떤 목표를 이루고 싶으세요?', vi: '您的优势非常令人印象深刻。加入我们公司后，您希望实现什么目标？' },
    ],
  },
}

const GENERIC_VARIANTS_I18N: Record<AiLanguageCode, Array<{ ko: string; vi: string }>> = {
  vi: [
    {
      ko: '네, 잘 이해했어요! 아주 자연스럽게 말씀하셨네요. 조금 더 자세히 이야기해 주실 수 있어요?',
      vi: 'Vâng, mình hiểu rồi! Bạn nói tự nhiên lắm. Bạn có thể nói thêm một chút chi tiết nữa không?',
    },
    {
      ko: '그렇군요! 한국어 실력이 정말 좋으시네요. 다음에는 어떤 표현을 연습해 볼까요?',
      vi: 'Ra là vậy! Tiếng Hàn của bạn tốt thật đó. Tiếp theo mình cùng thử nói thêm câu nào nữa nhé?',
    },
    {
      ko: '좋은 말씀이에요! 이 상황에서는 아래 추천 표현도 자주 쓰니까 한 번 말해 보세요.',
      vi: 'Hay lắm! Trong tình huống này người Hàn cũng hay dùng mấy mẫu câu gợi ý bên dưới, bạn thử dùng xem nhé.',
    },
  ],
  en: [
    {
      ko: '네, 잘 이해했어요! 아주 자연스럽게 말씀하셨네요. 조금 더 자세히 이야기해 주실 수 있어요?',
      vi: 'Yes, I understand! You expressed that very naturally. Could you tell me a bit more detail?',
    },
    {
      ko: '그렇군요! 한국어 실력이 정말 좋으시네요. 다음에는 어떤 표현을 연습해 볼까요?',
      vi: 'I see! Your Korean is really good. What expression would you like to practice next?',
    },
    {
      ko: '좋은 말씀이에요! 이 상황에서는 아래 추천 표현도 자주 쓰니까 한 번 말해 보세요.',
      vi: 'Great point! The suggested phrases below are very common in this situation—try saying one!',
    },
  ],
  ko: [
    {
      ko: '네, 잘 이해했어요! 아주 자연스럽게 말씀하셨네요. 조금 더 자세히 이야기해 주실 수 있어요?',
      vi: '',
    },
    {
      ko: '그렇군요! 한국어 실력이 정말 좋으시네요. 다음에는 어떤 표현을 연습해 볼까요?',
      vi: '',
    },
    {
      ko: '좋은 말씀이에요! 이 상황에서는 아래 추천 표현도 자주 쓰니까 한 번 말해 보세요.',
      vi: '',
    },
  ],
  ja: [
    {
      ko: '네, 잘 이해했어요! 아주 자연스럽게 말씀하셨네요. 조금 더 자세히 이야기해 주실 수 있어요?',
      vi: 'はい、よく分かりました！とても自然な表現ですね。もう少し詳しくお話しいただけますか？',
    },
    {
      ko: '그렇군요! 한국어 실력이 정말 좋으시네요. 다음에는 어떤 표현을 연습해 볼까요?',
      vi: 'そうなんですね！韓国語が本当にお上手ですね。次はどの表現を練習しましょうか？',
    },
    {
      ko: '좋은 말씀이에요! 이 상황에서는 아래 추천 표현도 자주 쓰니까 한 번 말해 보세요.',
      vi: 'いいですね！この場面では下の表現もよく使われるので、ぜひ使ってみてください。',
    },
  ],
  zh: [
    {
      ko: '네, 잘 이해했어요! 아주 자연스럽게 말씀하셨네요. 조금 더 자세히 이야기해 주실 수 있어요?',
      vi: '好的，我明白了！您说得很自然。可以再详细说一点吗？',
    },
    {
      ko: '그렇군요! 한국어 실력이 정말 좋으시네요. 다음에는 어떤 표현을 연습해 볼까요?',
      vi: '原来如此！您的韩语真棒。接下来想练习哪句表达呢？',
    },
    {
      ko: '좋은 말씀이에요! 이 상황에서는 아래 추천 표현도 자주 쓰니까 한 번 말해 보세요.',
      vi: '说得真好！在这种场景下下面的推荐表达也很常用，试试看吧。',
    },
  ],
}

function analyzeKoreanGrammarTip(
  rawMessage: string,
  scenarioId: string,
  language: AiLanguageCode = 'vi',
): RoleplayReplyResult['tip'] | undefined {
  const msg = rawMessage.trim()
  const hasHangul = /[\uAC00-\uD7A3]/.test(msg)
  const tipTexts = TIP_TEXT_I18N[language] || TIP_TEXT_I18N.vi

  if (!hasHangul) {
    if (msg.length >= 2) {
      return { text: tipTexts.nonKoreanHint }
    }
    return undefined
  }
  if (msg.length < 2) return undefined

  // Bắt lỗi nói trống không (반말) trong tình huống lịch sự
  if (/(줘|해|가|와|야|어)[.?!]?$/.test(msg) && !/(요|니다|세요|까요|게요|죠)[.?!]?$/.test(msg)) {
    const fixed = msg.endsWith('줘')
      ? msg.replace(/줘([.?!]?)$/, '주세요$1')
      : `${msg.replace(/[.?!]$/, '')}요`
    return {
      text: tipTexts.banmal,
      wrong: msg,
      right: fixed,
    }
  }

  // Bắt lỗi tình huống phỏng vấn nên dùng đuôi trang trọng -습니다/ㅂ니다
  if (scenarioId === 'interview' && /요[.?!]?$/.test(msg) && msg.length >= 8) {
    return {
      text: tipTexts.interview,
    }
  }

  // Bắt lỗi gõ thiếu đuôi kết thúc câu
  if (!/(요|니다|세요|까요|게요|죠|네요|군요|래요)[.?!]?$/.test(msg) && msg.length >= 4) {
    return {
      text: tipTexts.missingEnding,
      wrong: msg,
      right: `${msg.replace(/[.?!]$/, '')}요`,
    }
  }

  return undefined
}

export function generateRichRoleplayReply(
  scenarioId: string,
  rawMessage: string,
  turnCount = 0,
  language: AiLanguageCode = 'vi',
): RoleplayReplyResult {
  const msg = rawMessage.trim()
  const lower = msg.toLowerCase()
  const scenario = ROLEPLAY_SCENARIOS.find((s) => s.id === scenarioId) || ROLEPLAY_SCENARIOS[0]
  const tip = analyzeKoreanGrammarTip(msg, scenario.id, language)

  // Nếu người dùng chọn ngôn ngữ khác tiếng Việt (EN/KO/JA/ZH), ưu tiên kho phản hồi đúng ngôn ngữ đó
  if (language !== 'vi') {
    const langPool = MULTILINGUAL_SCENARIO_REPLIES[scenario.id]?.[language]
    if (langPool && langPool.length > 0) {
      return {
        reply: langPool[turnCount % langPool.length],
        tip,
        suggestions: scenario.quickReplies.map((s) => ({
          ko: s.ko,
          vi: language === 'ko' ? '' : s.vi,
        })),
        engine: 'smart-rules',
      }
    }
    const genericPool = GENERIC_VARIANTS_I18N[language] || GENERIC_VARIANTS_I18N.en
    return {
      reply: genericPool[turnCount % genericPool.length],
      tip,
      suggestions: scenario.quickReplies.map((s) => ({
        ko: s.ko,
        vi: language === 'ko' ? '' : s.vi,
      })),
      engine: 'smart-rules',
    }
  }

  // 1. Ưu tiên rule khớp đúng scenario hiện tại trước (Tiếng Việt)
  for (const rule of INTENT_RULES) {
    if (rule.scenarios && !rule.scenarios.includes(scenario.id)) continue
    if (rule.keywords.some((kw) => msg.includes(kw) || lower.includes(kw))) {
      const picked = rule.replies[turnCount % rule.replies.length]
      return {
        reply: picked,
        tip,
        suggestions: rule.suggestions,
        engine: 'smart-rules',
      }
    }
  }

  // 2. Fallback đa biến thể theo lượt thoại (không lặp lại cùng 1 câu)
  const genericVariants = GENERIC_VARIANTS_I18N.vi

  return {
    reply: genericVariants[turnCount % genericVariants.length],
    tip,
    suggestions: scenario.quickReplies,
    engine: 'smart-rules',
  }
}
