import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

// ============================================================================
// Bộ dữ liệu chuẩn hóa 65 buổi học Sơ cấp 1 (LevelId = 2)
// - 65 tiêu đề buổi học riêng biệt, không trùng lặp chủ đề
// - 65 x 8 = 520 từ vựng TOPIK I chuẩn giáo trình, 0 từ trùng lặp toàn chặng
// ============================================================================

const INITIALS = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h']
const MEDIALS = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i']
const FINALS = ['', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'l', 'l', 'l', 'l', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', 't']

function romanizeKorean(input) {
  const words = String(input || '').trim().split(/\s+/).filter(Boolean)
  return words
    .map((word) => {
      const parts = []
      for (const ch of Array.from(word)) {
        const code = ch.charCodeAt(0)
        if (code >= 0xac00 && code <= 0xd7a3) {
          const offset = code - 0xac00
          const i = Math.floor(offset / 588)
          const m = Math.floor((offset % 588) / 28)
          const f = offset % 28
          parts.push(INITIALS[i] + MEDIALS[m] + FINALS[f])
        } else if (/[A-Za-z0-9]/.test(ch)) {
          parts.push(ch.toLowerCase())
        }
      }
      return parts.join('-')
    })
    .filter(Boolean)
    .join(' ')
}

function hasBatchim(word) {
  const clean = String(word || '').replace(/[^가-힣]/g, '')
  if (!clean) return false
  const code = clean.charCodeAt(clean.length - 1)
  if (code < 0xac00 || code > 0xd7a3) return false
  return (code - 0xac00) % 28 !== 0
}

function makeExample(ko, vi, pos, idx) {
  const shortVi = vi.split(/[,;/]/)[0].trim()
  if (pos === 'Động từ' && ko.endsWith('하다')) {
    const stem = ko.slice(0, -2)
    return {
      ko: `저는 매일 ${stem}해요.`,
      vi: `Tôi ${shortVi.toLowerCase()} mỗi ngày.`,
    }
  }
  if (pos === 'Tính từ' && ko.endsWith('하다')) {
    const stem = ko.slice(0, -2)
    return {
      ko: `오늘 기분이 정말 ${stem}해요.`,
      vi: `Hôm nay cảm giác thật ${shortVi.toLowerCase()}.`,
    }
  }
  if (pos === 'Động từ' || pos === 'Tính từ') {
    return {
      ko: `한국어 수업에서 '${ko}' 표현을 배웠어요.`,
      vi: `Trong lớp tiếng Hàn tôi đã học cách dùng '${ko}' (${shortVi}).`,
    }
  }
  if (pos === 'Phó từ' || pos === 'Liên từ' || pos === 'Đại từ' || pos === 'Số từ') {
    return {
      ko: `회화에서 '${ko}'를 자주 사용해요.`,
      vi: `Trong giao tiếp người Hàn rất hay dùng từ '${ko}' (${shortVi}).`,
    }
  }
  const b = hasBatchim(ko)
  const obj = b ? '을' : '를'
  const subj = b ? '이' : '가'
  const top = b ? '은' : '는'
  const templates = [
    { ko: `오늘 수업에서 ${ko}${obj} 배웠어요.`, vi: `Hôm nay trong lớp tôi đã học từ '${ko}' (${shortVi}).` },
    { ko: `한국 생활에서 ${ko}${subj} 아주 중요해요.`, vi: `Trong đời sống ở Hàn Quốc, ${shortVi.toLowerCase()} (${ko}) rất quan trọng.` },
    { ko: `여기에 ${ko}${subj} 있어요.`, vi: `Ở đây có ${shortVi.toLowerCase()} (${ko}).` },
    { ko: `${ko}${top} 초급 한국어 필수 단어예요.`, vi: `${ko} (${shortVi}) là từ vựng thiết yếu của tiếng Hàn sơ cấp.` },
  ]
  return templates[idx % templates.length]
}

// 65 buổi học Sơ cấp 1 — mỗi phần tử: [lessonNumber, title, topicName, [[ko, vi, pos], ...8 từ]]
const SOCAP1_CURRICULUM = [
  [1, 'Bài 1: Chào hỏi & Giới thiệu bản thân cơ bản', 'Chào hỏi & Giới thiệu', [
    ['안녕하세요', 'Xin chào', 'Biểu hiện'],
    ['감사합니다', 'Cảm ơn', 'Biểu hiện'],
    ['죄송합니다', 'Xin lỗi', 'Biểu hiện'],
    ['이름', 'Tên', 'Danh từ'],
    ['인사', 'Lời chào hỏi', 'Danh từ'],
    ['처음', 'Lần đầu tiên', 'Danh từ'],
    ['만나다', 'Gặp gỡ', 'Động từ'],
    ['반갑다', 'Vui mừng (khi gặp)', 'Tính từ'],
  ]],
  [2, 'Bài 2: Sinh hoạt hàng ngày & Địa điểm quen thuộc', 'Sinh hoạt & Địa điểm', [
    ['학교', 'Trường học', 'Danh từ'],
    ['집', 'Nhà', 'Danh từ'],
    ['회사', 'Công ty', 'Danh từ'],
    ['도서관', 'Thư viện', 'Danh từ'],
    ['식당', 'Nhà hàng, quán ăn', 'Danh từ'],
    ['은행', 'Ngân hàng', 'Danh từ'],
    ['병원', 'Bệnh viện', 'Danh từ'],
    ['공원', 'Công viên', 'Danh từ'],
  ]],
  [3, 'Bài 3: Gọi món ăn Hàn Quốc (김밥 두 줄 주세요)', 'Ẩm thực Hàn Quốc', [
    ['김밥', 'Cơm cuộn rong biển (Kimbap)', 'Danh từ'],
    ['비빔밥', 'Cơm trộn (Bibimbap)', 'Danh từ'],
    ['불고기', 'Thịt bò nướng (Bulgogi)', 'Danh từ'],
    ['김치', 'Kim chi', 'Danh từ'],
    ['라면', 'Mì gói, mì cay', 'Danh từ'],
    ['떡볶이', 'Bánh gạo cay (Tteokbokki)', 'Danh từ'],
    ['물', 'Nước lọc', 'Danh từ'],
    ['메뉴', 'Thực đơn', 'Danh từ'],
  ]],
  [4, 'Buổi 4: Thời gian, giờ giấc cơ bản', 'Thời gian', [
    ['시간', 'Thời gian, tiếng đồng hồ', 'Danh từ'],
    ['시', 'Giờ', 'Danh từ'],
    ['분', 'Phút', 'Danh từ'],
    ['초', 'Giây', 'Danh từ'],
    ['지금', 'Bây giờ', 'Phó từ'],
    ['오전', 'Buổi sáng (AM)', 'Danh từ'],
    ['오후', 'Buổi chiều (PM)', 'Danh từ'],
    ['반', 'Rưỡi, một nửa', 'Danh từ'],
  ]],
  [5, 'Buổi 5: Gia đình và người thân', 'Gia đình', [
    ['가족', 'Gia đình', 'Danh từ'],
    ['부모님', 'Bố mẹ', 'Danh từ'],
    ['아버지', 'Bố, cha', 'Danh từ'],
    ['어머니', 'Mẹ', 'Danh từ'],
    ['할아버지', 'Ông (nội/ngoại)', 'Danh từ'],
    ['할머니', 'Bà (nội/ngoại)', 'Danh từ'],
    ['동생', 'Em (trai/gái)', 'Danh từ'],
    ['형제', 'Anh em', 'Danh từ'],
  ]],
  [6, 'Buổi 6: Mua sắm và hỏi giá cả', 'Mua sắm', [
    ['가격', 'Giá cả', 'Danh từ'],
    ['얼마', 'Bao nhiêu (tiền)', 'Đại từ'],
    ['돈', 'Tiền', 'Danh từ'],
    ['할인', 'Giảm giá', 'Danh từ'],
    ['영수증', 'Hóa đơn', 'Danh từ'],
    ['카드', 'Thẻ (ngân hàng)', 'Danh từ'],
    ['현금', 'Tiền mặt', 'Danh từ'],
    ['계산하다', 'Tính tiền, thanh toán', 'Động từ'],
  ]],
  [7, 'Buổi 7: Đặt món và giao tiếp tại nhà hàng', 'Nhà hàng', [
    ['음식', 'Đồ ăn, món ăn', 'Danh từ'],
    ['주문하다', 'Gọi món, đặt hàng', 'Động từ'],
    ['맛있다', 'Ngon', 'Tính từ'],
    ['맛없다', 'Không ngon', 'Tính từ'],
    ['맵다', 'Cay', 'Tính từ'],
    ['달다', 'Ngọt', 'Tính từ'],
    ['짜다', 'Mặn', 'Tính từ'],
    ['시다', 'Chua', 'Tính từ'],
  ]],
  [8, 'Buổi 8: Phương tiện giao thông công cộng', 'Giao thông', [
    ['교통', 'Giao thông', 'Danh từ'],
    ['버스', 'Xe buýt', 'Danh từ'],
    ['지하철', 'Tàu điện ngầm', 'Danh từ'],
    ['택시', 'Xe taxi', 'Danh từ'],
    ['기차', 'Tàu hỏa', 'Danh từ'],
    ['비행기', 'Máy bay', 'Danh từ'],
    ['자전거', 'Xe đạp', 'Danh từ'],
    ['자동차', 'Xe ô tô', 'Danh từ'],
  ]],
  [9, 'Buổi 9: Thời tiết và bốn mùa trong năm', 'Thời tiết & Bốn mùa', [
    ['날씨', 'Thời tiết', 'Danh từ'],
    ['봄', 'Mùa xuân', 'Danh từ'],
    ['여름', 'Mùa hè', 'Danh từ'],
    ['가을', 'Mùa thu', 'Danh từ'],
    ['겨울', 'Mùa đông', 'Danh từ'],
    ['맑다', 'Trong xanh, quang đãng', 'Tính từ'],
    ['흐리다', 'Âm u, nhiều mây', 'Tính từ'],
    ['따뜻하다', 'Ấm áp', 'Tính từ'],
  ]],
  [10, 'Buổi 10: Ôn tập & Động từ giao tiếp cụm bài 1–9', 'Ôn tập cụm 1', [
    ['가다', 'Đi', 'Động từ'],
    ['오다', 'Đến', 'Động từ'],
    ['먹다', 'Ăn', 'Động từ'],
    ['마시다', 'Uống', 'Động từ'],
    ['보다', 'Xem, nhìn', 'Động từ'],
    ['듣다', 'Nghe', 'Động từ'],
    ['읽다', 'Đọc', 'Động từ'],
    ['쓰다', 'Viết', 'Động từ'],
  ]],
  [11, 'Buổi 11: Quốc gia và Quốc tịch', 'Quốc gia', [
    ['한국', 'Hàn Quốc', 'Danh từ'],
    ['베트남', 'Việt Nam', 'Danh từ'],
    ['미국', 'Mỹ', 'Danh từ'],
    ['일본', 'Nhật Bản', 'Danh từ'],
    ['중국', 'Trung Quốc', 'Danh từ'],
    ['영국', 'Anh Quốc', 'Danh từ'],
    ['프랑스', 'Pháp', 'Danh từ'],
    ['나라', 'Đất nước, quốc gia', 'Danh từ'],
  ]],
  [12, 'Buổi 12: Số đếm thuần Hàn (1–10)', 'Số đếm thuần Hàn', [
    ['하나', 'Một (thuần Hàn)', 'Số từ'],
    ['둘', 'Hai (thuần Hàn)', 'Số từ'],
    ['셋', 'Ba (thuần Hàn)', 'Số từ'],
    ['넷', 'Bốn (thuần Hàn)', 'Số từ'],
    ['다섯', 'Năm (thuần Hàn)', 'Số từ'],
    ['여섯', 'Sáu (thuần Hàn)', 'Số từ'],
    ['일곱', 'Bảy (thuần Hàn)', 'Số từ'],
    ['여덟', 'Tám (thuần Hàn)', 'Số từ'],
  ]],
  [13, 'Buổi 13: Đồ vật trong lớp học', 'Đồ vật lớp học', [
    ['책', 'Sách', 'Danh từ'],
    ['공책', 'Vở ghi chép', 'Danh từ'],
    ['연필', 'Bút chì', 'Danh từ'],
    ['볼펜', 'Bút bi', 'Danh từ'],
    ['지우개', 'Cục tẩy', 'Danh từ'],
    ['책상', 'Bàn học', 'Danh từ'],
    ['의자', 'Cái ghế', 'Danh từ'],
    ['칠판', 'Bảng đen / bảng viết', 'Danh từ'],
  ]],
  [14, 'Buổi 14: Thứ trong tuần (Thứ 2 – Chủ nhật)', 'Thứ trong tuần', [
    ['월요일', 'Thứ Hai', 'Danh từ'],
    ['화요일', 'Thứ Ba', 'Danh từ'],
    ['수요일', 'Thứ Tư', 'Danh từ'],
    ['목요일', 'Thứ Năm', 'Danh từ'],
    ['금요일', 'Thứ Sáu', 'Danh từ'],
    ['토요일', 'Thứ Bảy', 'Danh từ'],
    ['일요일', 'Chủ Nhật', 'Danh từ'],
    ['주말', 'Cuối tuần', 'Danh từ'],
  ]],
  [15, 'Buổi 15: Xưng hô anh chị em & Họ hàng', 'Xưng hô gia đình', [
    ['오빠', 'Anh trai (nữ gọi)', 'Danh từ'],
    ['언니', 'Chị gái (nữ gọi)', 'Danh từ'],
    ['형', 'Anh trai (nam gọi)', 'Danh từ'],
    ['누나', 'Chị gái (nam gọi)', 'Danh từ'],
    ['삼촌', 'Chú, cậu', 'Danh từ'],
    ['이모', 'Dì (em/chị gái mẹ)', 'Danh từ'],
    ['고모', 'Cô (em/chị gái bố)', 'Danh từ'],
    ['조카', 'Cháu (con anh/chị/em)', 'Danh từ'],
  ]],
  [16, 'Buổi 16: Nghề nghiệp phổ biến', 'Nghề nghiệp', [
    ['학생', 'Học sinh, sinh viên', 'Danh từ'],
    ['선생님', 'Giáo viên', 'Danh từ'],
    ['회사원', 'Nhân viên công ty', 'Danh từ'],
    ['의사', 'Bác sĩ', 'Danh từ'],
    ['간호사', 'Y tá, điều dưỡng', 'Danh từ'],
    ['요리사', 'Đầu bếp', 'Danh từ'],
    ['경찰', 'Cảnh sát', 'Danh từ'],
    ['가수', 'Ca sĩ', 'Danh từ'],
  ]],
  [17, 'Buổi 17: Đồ uống và Quán cà phê', 'Quán cà phê', [
    ['커피', 'Cà phê', 'Danh từ'],
    ['차', 'Trà', 'Danh từ'],
    ['주스', 'Nước ép trái cây', 'Danh từ'],
    ['우유', 'Sữa tươi', 'Danh từ'],
    ['녹차', 'Trà xanh', 'Danh từ'],
    ['콜라', 'Nước ngọt Cola', 'Danh từ'],
    ['얼음', 'Đá viên', 'Danh từ'],
    ['카페', 'Quán cà phê', 'Danh từ'],
  ]],
  [18, 'Buổi 18: Phương hướng và Vị trí', 'Phương hướng', [
    ['위', 'Phía trên', 'Danh từ'],
    ['아래', 'Phía dưới', 'Danh từ'],
    ['앞', 'Phía trước', 'Danh từ'],
    ['뒤', 'Phía sau', 'Danh từ'],
    ['옆', 'Bên cạnh', 'Danh từ'],
    ['안', 'Bên trong', 'Danh từ'],
    ['밖', 'Bên ngoài', 'Danh từ'],
    ['사이', 'Ở giữa', 'Danh từ'],
  ]],
  [19, 'Buổi 19: Hiện tượng thời tiết & Nhiệt độ', 'Nhiệt độ & Khí hậu', [
    ['비', 'Mưa', 'Danh từ'],
    ['눈', 'Tuyết', 'Danh từ'],
    ['바람', 'Gió', 'Danh từ'],
    ['구름', 'Mây', 'Danh từ'],
    ['덥다', 'Nóng (thời tiết)', 'Tính từ'],
    ['춥다', 'Lạnh (thời tiết)', 'Tính từ'],
    ['시원하다', 'Mát mẻ', 'Tính từ'],
    ['우산', 'Cái ô, cái dù', 'Danh từ'],
  ]],
  [20, 'Buổi 20: Ôn tập & Động từ sinh hoạt cụm bài 11–19', 'Ôn tập cụm 2', [
    ['자다', 'Ngủ', 'Động từ'],
    ['일어나다', 'Thức dậy', 'Động từ'],
    ['씻다', 'Rửa, tắm rửa', 'Động từ'],
    ['입다', 'Mặc (quần áo)', 'Động từ'],
    ['신다', 'Đi, mang (giày dép)', 'Động từ'],
    ['공부하다', 'Học bài', 'Động từ'],
    ['일하다', 'Làm việc', 'Động từ'],
    ['쉬다', 'Nghỉ ngơi', 'Động từ'],
  ]],
  [21, 'Buổi 21: Đại từ nhân xưng & Từ chỉ định', 'Đại từ', [
    ['저', 'Tôi (khiêm nhường)', 'Đại từ'],
    ['나', 'Tôi, tớ (thân mật)', 'Đại từ'],
    ['우리', 'Chúng tôi, chúng ta', 'Đại từ'],
    ['이것', 'Cái này', 'Đại từ'],
    ['그것', 'Cái đó', 'Đại từ'],
    ['저것', 'Cái kia', 'Đại từ'],
    ['여기', 'Ở đây', 'Đại từ'],
    ['거기', 'Ở đó', 'Đại từ'],
  ]],
  [22, 'Buổi 22: Số đếm Hán-Hàn (1–10 & Đơn vị tiền)', 'Số đếm Hán-Hàn', [
    ['일', 'Một (Hán-Hàn)', 'Số từ'],
    ['이', 'Hai (Hán-Hàn)', 'Số từ'],
    ['삼', 'Ba (Hán-Hàn)', 'Số từ'],
    ['사', 'Bốn (Hán-Hàn)', 'Số từ'],
    ['오', 'Năm (Hán-Hàn)', 'Số từ'],
    ['육', 'Sáu (Hán-Hàn)', 'Số từ'],
    ['칠', 'Bảy (Hán-Hàn)', 'Số từ'],
    ['팔', 'Tám (Hán-Hàn)', 'Số từ'],
  ]],
  [23, 'Buổi 23: Đồ dùng cá nhân mang theo hàng ngày', 'Đồ dùng cá nhân', [
    ['가방', 'Cặp sách, túi xách', 'Danh từ'],
    ['지갑', 'Ví tiền', 'Danh từ'],
    ['휴대폰', 'Điện thoại di động', 'Danh từ'],
    ['안경', 'Kính mắt', 'Danh từ'],
    ['시계', 'Đồng hồ', 'Danh từ'],
    ['열쇠', 'Chìa khóa', 'Danh từ'],
    ['모자', 'Mũ, nón', 'Danh từ'],
    ['손수건', 'Khăn tay', 'Danh từ'],
  ]],
  [24, 'Buổi 24: Ngày hôm nay, hôm qua, ngày mai', 'Mốc thời gian', [
    ['오늘', 'Hôm nay', 'Danh từ'],
    ['어제', 'Hôm qua', 'Danh từ'],
    ['내일', 'Ngày mai', 'Danh từ'],
    ['모레', 'Ngày kia', 'Danh từ'],
    ['올해', 'Năm nay', 'Danh từ'],
    ['작년', 'Năm ngoái', 'Danh từ'],
    ['내년', 'Năm sau', 'Danh từ'],
    ['매일', 'Mỗi ngày, hàng ngày', 'Phó từ'],
  ]],
  [25, 'Buổi 25: Phòng ốc trong nhà', 'Ngôi nhà', [
    ['방', 'Phòng', 'Danh từ'],
    ['거실', 'Phòng khách', 'Danh từ'],
    ['부엌', 'Nhà bếp', 'Danh từ'],
    ['화장실', 'Nhà vệ sinh', 'Danh từ'],
    ['침실', 'Phòng ngủ', 'Danh từ'],
    ['현관', 'Lối vào cửa chính', 'Danh từ'],
    ['창문', 'Cửa sổ', 'Danh từ'],
    ['문', 'Cánh cửa', 'Danh từ'],
  ]],
  [26, 'Buổi 26: Quần áo & Thời trang cơ bản', 'Quần áo', [
    ['옷', 'Quần áo', 'Danh từ'],
    ['바지', 'Quần dài', 'Danh từ'],
    ['치마', 'Chân váy', 'Danh từ'],
    ['티셔츠', 'Áo phông', 'Danh từ'],
    ['코트', 'Áo khoác dài', 'Danh từ'],
    ['신발', 'Giày dép', 'Danh từ'],
    ['양말', 'Tất, vớ', 'Danh từ'],
    ['운동화', 'Giày thể thao', 'Danh từ'],
  ]],
  [27, 'Buổi 27: Trái cây quen thuộc', 'Trái cây', [
    ['과일', 'Trái cây, hoa quả', 'Danh từ'],
    ['사과', 'Quả táo', 'Danh từ'],
    ['바나나', 'Quả chuối', 'Danh từ'],
    ['포도', 'Quả nho', 'Danh từ'],
    ['딸기', 'Quả dâu tây', 'Danh từ'],
    ['수박', 'Quả dưa hấu', 'Danh từ'],
    ['오렌지', 'Quả cam', 'Danh từ'],
    ['배', 'Quả lê', 'Danh từ'],
  ]],
  [28, 'Buổi 28: Hỏi đường & Chỉ dẫn giao thông', 'Hỏi đường', [
    ['길', 'Con đường', 'Danh từ'],
    ['오른쪽', 'Bên phải', 'Danh từ'],
    ['왼쪽', 'Bên trái', 'Danh từ'],
    ['직진', 'Đi thẳng', 'Danh từ'],
    ['사거리', 'Ngã tư', 'Danh từ'],
    ['횡단보도', 'Vạch sang đường', 'Danh từ'],
    ['신호등', 'Đèn tín hiệu giao thông', 'Danh từ'],
    ['건너다', 'Băng qua đường', 'Động từ'],
  ]],
  [29, 'Buổi 29: Màu sắc cơ bản', 'Màu sắc', [
    ['색깔', 'Màu sắc', 'Danh từ'],
    ['빨간색', 'Màu đỏ', 'Danh từ'],
    ['파란색', 'Màu xanh dương', 'Danh từ'],
    ['노란색', 'Màu vàng', 'Danh từ'],
    ['하얀색', 'Màu trắng', 'Danh từ'],
    ['검은색', 'Màu đen', 'Danh từ'],
    ['초록색', 'Màu xanh lá', 'Danh từ'],
    ['분홍색', 'Màu hồng', 'Danh từ'],
  ]],
  [30, 'Buổi 30: Ôn tập & Tính từ mô tả cụm bài 21–29', 'Ôn tập cụm 3', [
    ['크다', 'To, lớn', 'Tính từ'],
    ['작다', 'Nhỏ, bé', 'Tính từ'],
    ['많다', 'Nhiều', 'Tính từ'],
    ['적다', 'Ít', 'Tính từ'],
    ['비싸다', 'Đắt', 'Tính từ'],
    ['싸다', 'Rẻ', 'Tính từ'],
    ['길다', 'Dài', 'Tính từ'],
    ['짧다', 'Ngắn', 'Tính từ'],
  ]],
  [31, 'Buổi 31: Các buổi trong ngày & Bữa ăn', 'Các buổi & Bữa ăn', [
    ['아침', 'Buổi sáng, bữa sáng', 'Danh từ'],
    ['점심', 'Buổi trưa, bữa trưa', 'Danh từ'],
    ['저녁', 'Buổi tối, bữa tối', 'Danh từ'],
    ['밤', 'Ban đêm', 'Danh từ'],
    ['새벽', 'Rạng sáng', 'Danh từ'],
    ['식사', 'Bữa ăn', 'Danh từ'],
    ['간식', 'Đồ ăn vặt', 'Danh từ'],
    ['야식', 'Đồ ăn khuya', 'Danh từ'],
  ]],
  [32, 'Buổi 32: Số đếm lớn & Đơn vị đếm (개, 명, 권)', 'Đơn vị đếm', [
    ['아홉', 'Chín (thuần Hàn)', 'Số từ'],
    ['열', 'Mười (thuần Hàn)', 'Số từ'],
    ['구', 'Chín (Hán-Hàn)', 'Số từ'],
    ['십', 'Mười (Hán-Hàn)', 'Số từ'],
    ['백', 'Một trăm', 'Số từ'],
    ['천', 'Một nghìn', 'Số từ'],
    ['만', 'Mười nghìn (một vạn)', 'Số từ'],
    ['원', 'Won (đơn vị tiền Hàn)', 'Danh từ'],
  ]],
  [33, 'Buổi 33: Nội thất & Đồ gia dụng trong nhà', 'Nội thất gia đình', [
    ['침대', 'Giường ngủ', 'Danh từ'],
    ['소파', 'Ghế sofa', 'Danh từ'],
    ['텔레비전', 'Tivi', 'Danh từ'],
    ['냉장고', 'Tủ lạnh', 'Danh từ'],
    ['세탁기', 'Máy giặt', 'Danh từ'],
    ['에어컨', 'Máy điều hòa', 'Danh từ'],
    ['컴퓨터', 'Máy tính', 'Danh từ'],
    ['거울', 'Gương soi', 'Danh từ'],
  ]],
  [34, 'Buổi 34: Lịch hẹn và Kế hoạch tuần', 'Lịch hẹn', [
    ['약속', 'Cuộc hẹn, lời hứa', 'Danh từ'],
    ['계획', 'Kế hoạch', 'Danh từ'],
    ['달력', 'Tờ lịch', 'Danh từ'],
    ['생일', 'Sinh nhật', 'Danh từ'],
    ['휴일', 'Ngày nghỉ lễ', 'Danh từ'],
    ['방학', 'Kỳ nghỉ (học sinh)', 'Danh từ'],
    ['휴가', 'Kỳ nghỉ phép', 'Danh từ'],
    ['시간표', 'Thời khóa biểu', 'Danh từ'],
  ]],
  [35, 'Buổi 35: Bạn bè và Các mối quan hệ xã hội', 'Quan hệ xã hội', [
    ['친구', 'Bạn bè', 'Danh từ'],
    ['사람', 'Người', 'Danh từ'],
    ['남자', 'Nam giới, đàn ông', 'Danh từ'],
    ['여자', 'Nữ giới, phụ nữ', 'Danh từ'],
    ['아이', 'Trẻ em, em bé', 'Danh từ'],
    ['어른', 'Người lớn', 'Danh từ'],
    ['이웃', 'Hàng xóm', 'Danh từ'],
    ['선배', 'Tiền bối, anh chị khóa trên', 'Danh từ'],
  ]],
  [36, 'Buổi 36: Địa điểm mua sắm & Siêu thị', 'Siêu thị & Cửa hàng', [
    ['시장', 'Chợ truyền thống', 'Danh từ'],
    ['마트', 'Siêu thị', 'Danh từ'],
    ['백화점', 'Trung tâm thương mại', 'Danh từ'],
    ['편의점', 'Cửa hàng tiện lợi', 'Danh từ'],
    ['서점', 'Hiệu sách', 'Danh từ'],
    ['약국', 'Hiệu thuốc', 'Danh từ'],
    ['빵집', 'Tiệm bánh mì', 'Danh từ'],
    ['꽃집', 'Cửa hàng hoa', 'Danh từ'],
  ]],
  [37, 'Buổi 37: Rau củ & Nguyên liệu nấu ăn', 'Nguyên liệu nấu ăn', [
    ['야채', 'Rau củ', 'Danh từ'],
    ['고기', 'Thịt', 'Danh từ'],
    ['생선', 'Cá (thực phẩm)', 'Danh từ'],
    ['계란', 'Trứng gà', 'Danh từ'],
    ['쌀', 'Gạo', 'Danh từ'],
    ['소금', 'Muối', 'Danh từ'],
    ['설탕', 'Đường', 'Danh từ'],
    ['빵', 'Bánh mì', 'Danh từ'],
  ]],
  [38, 'Buổi 38: Nhà ga, Bến xe và Sân bay', 'Nhà ga & Sân bay', [
    ['공항', 'Sân bay', 'Danh từ'],
    ['정류장', 'Trạm xe buýt', 'Danh từ'],
    ['지하철역', 'Ga tàu điện ngầm', 'Danh từ'],
    ['터미널', 'Bến xe liên tỉnh', 'Danh từ'],
    ['표', 'Vé (tàu, xe, xem phim)', 'Danh từ'],
    ['여권', 'Hộ chiếu', 'Danh từ'],
    ['예매하다', 'Đặt vé trước', 'Động từ'],
    ['갈아타다', 'Chuyển tuyến, đổi xe', 'Động từ'],
  ]],
  [39, 'Buổi 39: Sở thích và Giải trí cuối tuần', 'Sở thích', [
    ['취미', 'Sở thích', 'Danh từ'],
    ['영화', 'Phim ảnh', 'Danh từ'],
    ['음악', 'Âm nhạc', 'Danh từ'],
    ['독서', 'Đọc sách', 'Danh từ'],
    ['요리', 'Nấu ăn', 'Danh từ'],
    ['사진', 'Ảnh, nhiếp ảnh', 'Danh từ'],
    ['노래', 'Bài hát, ca hát', 'Danh từ'],
    ['춤', 'Nhảy múa, khiêu vũ', 'Danh từ'],
  ]],
  [40, 'Buổi 40: Ôn tập & Động từ di chuyển cụm bài 31–39', 'Ôn tập cụm 4', [
    ['타다', 'Đi, lên (xe/tàu)', 'Động từ'],
    ['내리다', 'Xuống (xe/tàu)', 'Động từ'],
    ['걷다', 'Đi bộ', 'Động từ'],
    ['뛰다', 'Chạy, nhảy', 'Động từ'],
    ['출발하다', 'Xuất phát, khởi hành', 'Động từ'],
    ['도착하다', 'Đến nơi', 'Động từ'],
    ['돌아가다', 'Quay trở về', 'Động từ'],
    ['들어가다', 'Đi vào trong', 'Động từ'],
  ]],
  [41, 'Buổi 41: Các bộ phận trên cơ thể', 'Cơ thể người', [
    ['머리', 'Đầu, tóc', 'Danh từ'],
    ['얼굴', 'Khuôn mặt', 'Danh từ'],
    ['코', 'Mũi', 'Danh từ'],
    ['입', 'Miệng', 'Danh từ'],
    ['귀', 'Tai', 'Danh từ'],
    ['손', 'Bàn tay', 'Danh từ'],
    ['발', 'Bàn chân', 'Danh từ'],
    ['다리', 'Đôi chân', 'Danh từ'],
  ]],
  [42, 'Buổi 42: Sức khỏe và Khám bệnh cơ bản', 'Sức khỏe', [
    ['감기', 'Cảm cúm', 'Danh từ'],
    ['열이 나다', 'Bị sốt', 'Biểu hiện'],
    ['기침', 'Ho', 'Danh từ'],
    ['두통', 'Đau đầu', 'Danh từ'],
    ['약', 'Thuốc uống', 'Danh từ'],
    ['주사', 'Mũi tiêm', 'Danh từ'],
    ['아프다', 'Đau, bị ốm', 'Tính từ'],
    ['건강하다', 'Khỏe mạnh', 'Tính từ'],
  ]],
  [43, 'Buổi 43: Thể thao và Rèn luyện sức khỏe', 'Thể thao', [
    ['운동', 'Tập thể dục, thể thao', 'Danh từ'],
    ['축구', 'Bóng đá', 'Danh từ'],
    ['농구', 'Bóng rổ', 'Danh từ'],
    ['야구', 'Bóng chày', 'Danh từ'],
    ['수영', 'Bơi lội', 'Danh từ'],
    ['등산', 'Leo núi', 'Danh từ'],
    ['태권도', 'Võ Taekwondo', 'Danh từ'],
    ['테니스', 'Quần vợt (Tennis)', 'Danh từ'],
  ]],
  [44, 'Buổi 44: Gọi điện thoại & Tin nhắn', 'Liên lạc', [
    ['전화', 'Điện thoại, cuộc gọi', 'Danh từ'],
    ['번호', 'Số (điện thoại)', 'Danh từ'],
    ['문자', 'Tin nhắn SMS', 'Danh từ'],
    ['이메일', 'Thư điện tử (Email)', 'Danh từ'],
    ['인터넷', 'Mạng Internet', 'Danh từ'],
    ['연락하다', 'Liên lạc', 'Động từ'],
    ['받다', 'Nhận, nghe (máy)', 'Động từ'],
    ['걸다', 'Gọi (điện thoại)', 'Động từ'],
  ]],
  [45, 'Buổi 45: Cảm xúc và Tâm trạng hàng ngày', 'Cảm xúc', [
    ['기분', 'Tâm trạng', 'Danh từ'],
    ['기쁘다', 'Vui sướng', 'Tính từ'],
    ['슬프다', 'Buồn bã', 'Tính từ'],
    ['행복하다', 'Hạnh phúc', 'Tính từ'],
    ['피곤하다', 'Mệt mỏi', 'Tính từ'],
    ['화나다', 'Tức giận', 'Động từ'],
    ['걱정하다', 'Lo lắng', 'Động từ'],
    ['심심하다', 'Buồn chán', 'Tính từ'],
  ]],
  [46, 'Buổi 46: Việc nhà và Dọn dẹp', 'Việc nhà', [
    ['청소', 'Dọn dẹp vệ sinh', 'Danh từ'],
    ['빨래', 'Giặt giũ', 'Danh từ'],
    ['설거지', 'Rửa bát đĩa', 'Danh từ'],
    ['쓰레기', 'Rác thải', 'Danh từ'],
    ['정리하다', 'Sắp xếp, thu dọn', 'Động từ'],
    ['버리다', 'Vứt bỏ', 'Động từ'],
    ['닦다', 'Lau chùi, đánh răng', 'Động từ'],
    ['돕다', 'Giúp đỡ', 'Động từ'],
  ]],
  [47, 'Buổi 47: Du lịch và Nghỉ dưỡng', 'Du lịch', [
    ['여행', 'Du lịch', 'Danh từ'],
    ['호텔', 'Khách sạn', 'Danh từ'],
    ['바다', 'Biển', 'Danh từ'],
    ['산', 'Núi', 'Danh từ'],
    ['섬', 'Hòn đảo', 'Danh từ'],
    ['지도', 'Bản đồ', 'Danh từ'],
    ['기념품', 'Quà lưu niệm', 'Danh từ'],
    ['구경하다', 'Tham quan, ngắm cảnh', 'Động từ'],
  ]],
  [48, 'Buổi 48: Bưu điện và Gửi bưu phẩm', 'Bưu điện', [
    ['우체국', 'Bưu điện', 'Danh từ'],
    ['편지', 'Bức thư', 'Danh từ'],
    ['엽서', 'Bưu thiếp', 'Danh từ'],
    ['우표', 'Tem thư', 'Danh từ'],
    ['소포', 'Bưu kiện, gói hàng', 'Danh từ'],
    ['봉투', 'Phong bì', 'Danh từ'],
    ['주소', 'Địa chỉ', 'Danh từ'],
    ['보내다', 'Gửi đi', 'Động từ'],
  ]],
  [49, 'Buổi 49: Thiên nhiên và Động vật', 'Thiên nhiên & Động vật', [
    ['동물', 'Động vật', 'Danh từ'],
    ['강아지', 'Chó con, cún cưng', 'Danh từ'],
    ['고양이', 'Con mèo', 'Danh từ'],
    ['새', 'Con chim', 'Danh từ'],
    ['나무', 'Cây cối', 'Danh từ'],
    ['꽃', 'Bông hoa', 'Danh từ'],
    ['하늘', 'Bầu trời', 'Danh từ'],
    ['강', 'Dòng sông', 'Danh từ'],
  ]],
  [50, 'Buổi 50: Ôn tập & Tính từ tính cách cụm bài 41–49', 'Ôn tập cụm 5', [
    ['친절하다', 'Thân thiện, tử tế', 'Tính từ'],
    ['조용하다', 'Yên tĩnh', 'Tính từ'],
    ['시끄럽다', 'Ồn ào', 'Tính từ'],
    ['깨끗하다', 'Sạch sẽ', 'Tính từ'],
    ['더럽다', 'Bẩn thỉu', 'Tính từ'],
    ['편하다', 'Thoải mái, tiện lợi', 'Tính từ'],
    ['불편하다', 'Bất tiện, khó chịu', 'Tính từ'],
    ['재미있다', 'Thú vị, hay', 'Tính từ'],
  ]],
  [51, 'Buổi 51: Trường học và Đời sống sinh viên', 'Trường học', [
    ['대학교', 'Trường đại học', 'Danh từ'],
    ['교실', 'Phòng học', 'Danh từ'],
    ['수업', 'Giờ học, tiết học', 'Danh từ'],
    ['숙제', 'Bài tập về nhà', 'Danh từ'],
    ['시험', 'Kỳ thi, bài kiểm tra', 'Danh từ'],
    ['질문', 'Câu hỏi', 'Danh từ'],
    ['대답', 'Câu trả lời', 'Danh từ'],
    ['졸업하다', 'Tốt nghiệp', 'Động từ'],
  ]],
  [52, 'Buổi 52: Giao dịch tại Ngân hàng', 'Ngân hàng', [
    ['통장', 'Sổ ngân hàng', 'Danh từ'],
    ['계좌', 'Tài khoản ngân hàng', 'Danh từ'],
    ['비밀번호', 'Mật khẩu', 'Danh từ'],
    ['환전', 'Đổi ngoại tệ', 'Danh từ'],
    ['입금', 'Nạp tiền vào tài khoản', 'Danh từ'],
    ['출금', 'Rút tiền', 'Danh từ'],
    ['신분증', 'Giấy tờ tùy thân', 'Danh từ'],
    ['찾다', 'Rút tiền, tìm kiếm', 'Động từ'],
  ]],
  [53, 'Buổi 53: Tiệc tùng, Mời khách và Quà tặng', 'Tiệc & Quà tặng', [
    ['초대하다', 'Mời (khách)', 'Động từ'],
    ['선물', 'Món quà', 'Danh từ'],
    ['파티', 'Bữa tiệc', 'Danh từ'],
    ['케이크', 'Bánh kem', 'Danh từ'],
    ['축하하다', 'Chúc mừng', 'Động từ'],
    ['손님', 'Khách mời, khách hàng', 'Danh từ'],
    ['준비하다', 'Chuẩn bị', 'Động từ'],
    ['결혼식', 'Lễ cưới', 'Danh từ'],
  ]],
  [54, 'Buổi 54: Phó từ chỉ tần suất và mức độ', 'Phó từ cơ bản', [
    ['항상', 'Luôn luôn', 'Phó từ'],
    ['자주', 'Thường xuyên', 'Phó từ'],
    ['가끔', 'Thỉnh thoảng', 'Phó từ'],
    ['보통', 'Thông thường', 'Phó từ'],
    ['아주', 'Rất', 'Phó từ'],
    ['너무', 'Quá, rất nhiều', 'Phó từ'],
    ['조금', 'Một chút', 'Phó từ'],
    ['같이', 'Cùng nhau', 'Phó từ'],
  ]],
  [55, 'Buổi 55: Từ nối và Liên từ giao tiếp sơ cấp', 'Liên từ', [
    ['그리고', 'Và', 'Liên từ'],
    ['그래서', 'Vì vậy, cho nên', 'Liên từ'],
    ['그러나', 'Tuy nhiên', 'Liên từ'],
    ['하지만', 'Nhưng mà', 'Liên từ'],
    ['그런데', 'Thế nhưng, nhân tiện', 'Liên từ'],
    ['그러면', 'Nếu vậy thì', 'Liên từ'],
    ['왜냐하면', 'Bởi vì', 'Liên từ'],
    ['또는', 'Hoặc là', 'Liên từ'],
  ]],
  [56, 'Buổi 56: Đổi trả hàng và Dịch vụ khách hàng', 'Dịch vụ mua sắm', [
    ['교환하다', 'Đổi hàng', 'Động từ'],
    ['환불하다', 'Hoàn tiền, trả hàng', 'Động từ'],
    ['사이즈', 'Kích cỡ (Size)', 'Danh từ'],
    ['어울리다', 'Hợp, vừa vặn', 'Động từ'],
    ['고르다', 'Lựa chọn', 'Động từ'],
    ['포장하다', 'Đóng gói, gói hàng', 'Động từ'],
    ['배달', 'Giao hàng tận nơi', 'Danh từ'],
    ['무료', 'Miễn phí', 'Danh từ'],
  ]],
  [57, 'Buổi 57: Văn hóa & Lễ tết Hàn Quốc', 'Văn hóa Hàn Quốc', [
    ['한복', 'Trang phục truyền thống Hanbok', 'Danh từ'],
    ['설날', 'Tết Nguyên Đán (Seollal)', 'Danh từ'],
    ['추석', 'Tết Trung Thu (Chuseok)', 'Danh từ'],
    ['떡국', 'Canh bánh gạo ngày Tết', 'Danh từ'],
    ['송편', 'Bánh gạo bán nguyệt Trung thu', 'Danh từ'],
    ['절하다', 'Cúi lạy chúc Tết', 'Động từ'],
    ['문화', 'Văn hóa', 'Danh từ'],
    ['전통', 'Truyền thống', 'Danh từ'],
  ]],
  [58, 'Buổi 58: Tiệm cắt tóc và Làm đẹp', 'Làm đẹp', [
    ['미용실', 'Tiệm làm tóc', 'Danh từ'],
    ['화장품', 'Mỹ phẩm', 'Danh từ'],
    ['비누', 'Xà phòng', 'Danh từ'],
    ['샴푸', 'Dầu gội đầu', 'Danh từ'],
    ['치약', 'Kem đánh răng', 'Danh từ'],
    ['칫솔', 'Bàn chải đánh răng', 'Danh từ'],
    ['수건', 'Khăn tắm', 'Danh từ'],
    ['자르다', 'Cắt (tóc)', 'Động từ'],
  ]],
  [59, 'Buổi 59: Hoạt động văn hóa & Rạp chiếu phim', 'Văn hóa & Giải trí', [
    ['극장', 'Rạp chiếu phim, nhà hát', 'Danh từ'],
    ['박물관', 'Bảo tàng', 'Danh từ'],
    ['미술관', 'Bảo tàng mỹ thuật', 'Danh từ'],
    ['공연', 'Buổi biểu diễn', 'Danh từ'],
    ['콘서트', 'Buổi hòa nhạc (Concert)', 'Danh từ'],
    ['자리', 'Chỗ ngồi', 'Danh từ'],
    ['배우', 'Diễn viên', 'Danh từ'],
    ['인기', 'Sự nổi tiếng, được yêu thích', 'Danh từ'],
  ]],
  [60, 'Buổi 60: Ôn tập & Động từ giao tiếp cụm bài 51–59', 'Ôn tập cụm 6', [
    ['말하다', 'Nói chuyện', 'Động từ'],
    ['묻다', 'Hỏi', 'Động từ'],
    ['알다', 'Biết', 'Động từ'],
    ['모르다', 'Không biết', 'Động từ'],
    ['생각하다', 'Suy nghĩ', 'Động từ'],
    ['기다리다', 'Chờ đợi', 'Động từ'],
    ['시작하다', 'Bắt đầu', 'Động từ'],
    ['끝나다', 'Kết thúc', 'Động từ'],
  ]],
  [61, 'Buổi 61: Công việc văn phòng & Cuộc họp cơ bản', 'Công sở cơ bản', [
    ['사무실', 'Văn phòng', 'Danh từ'],
    ['회의', 'Cuộc họp', 'Danh từ'],
    ['서류', 'Tài liệu, hồ sơ', 'Danh từ'],
    ['복사하다', 'Photo, sao chép', 'Động từ'],
    ['출근하다', 'Đi làm', 'Động từ'],
    ['퇴근하다', 'Tan làm', 'Động từ'],
    ['동료', 'Đồng nghiệp', 'Danh từ'],
    ['사장님', 'Giám đốc', 'Danh từ'],
  ]],
  [62, 'Buổi 62: Thuê nhà & Sinh hoạt ký túc xá', 'Nhà ở & Ký túc xá', [
    ['기숙사', 'Ký túc xá', 'Danh từ'],
    ['아파트', 'Chung cư', 'Danh từ'],
    ['하숙집', 'Nhà trọ (kèm bữa ăn)', 'Danh từ'],
    ['월세', 'Tiền thuê nhà hàng tháng', 'Danh từ'],
    ['이사하다', 'Chuyển nhà', 'Động từ'],
    ['계약', 'Hợp đồng', 'Danh từ'],
    ['층', 'Tầng lầu', 'Danh từ'],
    ['엘리베이터', 'Thang máy', 'Danh từ'],
  ]],
  [63, 'Buổi 63: Quy định nơi công cộng & An toàn', 'Nơi công cộng', [
    ['규칙', 'Quy tắc, nội quy', 'Danh từ'],
    ['금연', 'Cấm hút thuốc', 'Danh từ'],
    ['주차장', 'Bãi đỗ xe', 'Danh từ'],
    ['입구', 'Lối vào', 'Danh từ'],
    ['출구', 'Lối ra', 'Danh từ'],
    ['비상구', 'Cửa thoát hiểm', 'Danh từ'],
    ['조심하다', 'Cẩn thận', 'Động từ'],
    ['지키다', 'Tuân thủ, giữ gìn', 'Động từ'],
  ]],
  [64, 'Buổi 64: Từ vựng học tập & Ước mơ tương lai', 'Tương lai & Mục tiêu', [
    ['꿈', 'Ước mơ', 'Danh từ'],
    ['미래', 'Tương lai', 'Danh từ'],
    ['목표', 'Mục tiêu', 'Danh từ'],
    ['노력하다', 'Nỗ lực, cố gắng', 'Động từ'],
    ['성공하다', 'Thành công', 'Động từ'],
    ['연습하다', 'Luyện tập', 'Động từ'],
    ['실력', 'Thực lực, năng lực', 'Danh từ'],
    ['경험', 'Kinh nghiệm', 'Danh từ'],
  ]],
  [65, 'Buổi 65: Thi thử tổng hợp cuối chặng (TOPIK I)', 'Tổng ôn TOPIK I', [
    ['문제', 'Câu hỏi, vấn đề', 'Danh từ'],
    ['정답', 'Đáp án đúng', 'Danh từ'],
    ['내용', 'Nội dung', 'Danh từ'],
    ['이유', 'Lý do', 'Danh từ'],
    ['방법', 'Phương pháp, cách thức', 'Danh từ'],
    ['결과', 'Kết quả', 'Danh từ'],
    ['합격하다', 'Thi đỗ, trúng tuyển', 'Động từ'],
    ['점수', 'Điểm số', 'Danh từ'],
  ]],
]

// Kiểm tra nghiêm ngặt trước khi chạm vào SQL Server
function validateCurriculum() {
  if (SOCAP1_CURRICULUM.length !== 65) {
    throw new Error(`Expected 65 lessons, got ${SOCAP1_CURRICULUM.length}`)
  }
  const titleSet = new Set()
  const wordSet = new Map()
  for (const [num, title, topic, words] of SOCAP1_CURRICULUM) {
    if (titleSet.has(title)) throw new Error(`Duplicate lesson title: ${title}`)
    titleSet.add(title)
    if (words.length !== 8) throw new Error(`Lesson ${num} must have 8 words, got ${words.length}`)
    for (const [ko, vi, pos] of words) {
      const k = ko.trim()
      if (wordSet.has(k)) {
        throw new Error(`Duplicate KoreanWord "${k}" in Lesson ${num} (already in Lesson ${wordSet.get(k)})`)
      }
      if (!vi || !pos) throw new Error(`Missing vi/pos for "${k}" in Lesson ${num}`)
      wordSet.set(k, num)
    }
  }
  console.log(`Validated curriculum: ${SOCAP1_CURRICULUM.length} unique lessons, ${wordSet.size} unique TOPIK I words (0 duplicates)!`)
}

function sqlN(str) {
  return `N'${String(str ?? '').replace(/'/g, "''")}'`
}

function runSqlJson(query) {
  const tmp = path.join(os.tmpdir(), `hango_sc1_q_${Date.now()}_${Math.random().toString(36).slice(2)}.sql`)
  fs.writeFileSync(tmp, '\uFEFFSET NOCOUNT ON;\n' + query + '\n', 'utf8')
  try {
    const out = execFileSync(
      'sqlcmd',
      ['-S', '.\\SQLEXPRESS', '-d', 'HangoDatasetDB', '-E', '-C', '-f', '65001', '-y', '0', '-i', tmp],
      { encoding: 'utf8', maxBuffer: 50 * 1024 * 1024 },
    )
    const trimmed = out.replace(/\r?\n/g, '').trim()
    return trimmed ? JSON.parse(trimmed) : []
  } finally {
    try { fs.unlinkSync(tmp) } catch {}
  }
}

function execSqlFile(sqlText) {
  const tmp = path.join(os.tmpdir(), `hango_sc1_exec_${Date.now()}.sql`)
  fs.writeFileSync(tmp, '\uFEFFSET NOCOUNT ON;\n' + sqlText, 'utf8')
  try {
    const out = execFileSync(
      'sqlcmd',
      ['-S', '.\\SQLEXPRESS', '-d', 'HangoDatasetDB', '-E', '-C', '-f', '65001', '-b', '-i', tmp],
      { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 },
    )
    if (out.trim()) console.log(out.trim())
  } finally {
    try { fs.unlinkSync(tmp) } catch {}
  }
}

async function main() {
  validateCurriculum()

  // 1. Lấy danh sách 65 buổi học Sơ cấp 1 (LevelId = 2)
  const lessons = runSqlJson(`
    SELECT LessonId, LessonNumber, Title
    FROM dbo.Lessons
    WHERE LevelId = 2 AND Status = 'Published'
    ORDER BY LessonNumber, LessonId
    FOR JSON PATH;
  `)

  const lessonByNum = new Map()
  for (const ls of lessons) lessonByNum.set(ls.LessonNumber, ls)
  console.log(`Loaded ${lessons.length} published Sơ cấp 1 lessons from SQL Server.`)

  // 2. Lấy toàn bộ từ vựng hiện có trong dbo.Vocabulary (để tái sử dụng VocabId nếu đã có)
  const existingVocabs = runSqlJson(`
    SELECT VocabId, VocabCode, KoreanWord, Romanization, VietnameseMeaning, ExampleSentenceKo, ExampleSentenceVi
    FROM dbo.Vocabulary
    FOR JSON PATH;
  `)
  const vocabByKorean = new Map()
  for (const v of existingVocabs) {
    const key = String(v.KoreanWord || '').trim()
    if (key && !vocabByKorean.has(key)) vocabByKorean.set(key, v)
  }
  console.log(`Loaded ${existingVocabs.length} existing vocabularies from dbo.Vocabulary.`)

  // 3. Sinh SQL insert các từ chưa tồn tại + update Romanization/TopicName cho sạch
  const insertStatements = []
  const updateStatements = []
  let insertedCount = 0
  let reusedCount = 0

  for (const [lessonNum, title, topicName, words] of SOCAP1_CURRICULUM) {
    const ls = lessonByNum.get(lessonNum)
    if (!ls) {
      console.warn(`Warning: LessonNumber ${lessonNum} not found in LevelId=2, skipping.`)
      continue
    }

    // Cập nhật tiêu đề buổi học cho rõ ràng, không trùng lặp
    updateStatements.push(
      `UPDATE dbo.Lessons SET Title = ${sqlN(title)}, UpdatedAt = SYSDATETIME() WHERE LessonId = ${ls.LessonId};`,
    )

    for (let idx = 0; idx < words.length; idx++) {
      const [ko, vi, pos] = words[idx]
      const roman = romanizeKorean(ko)
      const ex = makeExample(ko, vi, pos, idx)
      const existing = vocabByKorean.get(ko)

      if (existing) {
        reusedCount++
        // Đảm bảo Published, phiên âm sạch, có câu ví dụ
        const needEx = !existing.ExampleSentenceKo || !existing.ExampleSentenceVi
        const needRoman = !existing.Romanization || /[\uAC00-\uD7A3\u3131-\u318Eː]/.test(String(existing.Romanization))
        updateStatements.push(
          `UPDATE dbo.Vocabulary SET ` +
            `Romanization = ${sqlN(needRoman ? roman : existing.Romanization)}, ` +
            `VietnameseMeaning = ${sqlN(vi)}, ` +
            `PartOfSpeech = ${sqlN(pos)}, ` +
            `TopikLevel = N'TOPIK I', ` +
            `TopicName = ${sqlN(topicName)}, ` +
            `Status = 'Published', ` +
            (needEx
              ? `ExampleSentenceKo = ${sqlN(ex.ko)}, ExampleSentenceVi = ${sqlN(ex.vi)}, `
              : '') +
            `UpdatedAt = SYSDATETIME() ` +
            `WHERE VocabId = ${existing.VocabId};`,
        )
      } else {
        insertedCount++
        const code = `SC1_L${String(lessonNum).padStart(2, '0')}_${idx + 1}`
        insertStatements.push(
          `IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE KoreanWord = ${sqlN(ko)}) ` +
            `INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, IsAiCompiled, NeedsExpertReview, Status, CreatedAt, UpdatedAt) ` +
            `VALUES (${sqlN(code)}, ${sqlN(ko)}, ${sqlN(roman)}, ${sqlN(vi)}, ${sqlN(pos)}, ${sqlN(ex.ko)}, ${sqlN(ex.vi)}, N'TOPIK I', ${sqlN(topicName)}, 0, 0, 'Published', SYSDATETIME(), SYSDATETIME());`,
        )
      }
    }
  }

  console.log(`Executing Step A: ${insertedCount} new vocabularies to insert, ${reusedCount} existing vocabularies to reuse/polish, 65 lesson titles to update...`)
  execSqlFile(`BEGIN TRAN;\n${insertStatements.join('\n')}\n${updateStatements.join('\n')}\nCOMMIT TRAN;\n`)

  // 4. Reload mapping KoreanWord -> VocabId sau khi insert
  const refreshedVocabs = runSqlJson(`
    SELECT VocabId, KoreanWord
    FROM dbo.Vocabulary
    WHERE Status = 'Published'
    ORDER BY VocabId
    FOR JSON PATH;
  `)
  const finalVocabIdMap = new Map()
  for (const v of refreshedVocabs) {
    const k = String(v.KoreanWord || '').trim()
    if (k && !finalVocabIdMap.has(k)) finalVocabIdMap.set(k, v.VocabId)
  }

  // 5. Ghi lại toàn bộ dbo.LessonVocabulary cho 65 buổi học Sơ cấp 1 (sạch, 0 trùng lặp)
  const linkStatements = []
  const lessonIds = lessons.map((l) => l.LessonId)
  linkStatements.push(`DELETE FROM dbo.LessonVocabulary WHERE LessonId IN (${lessonIds.join(',')});`)

  let totalLinks = 0
  for (const [lessonNum, , , words] of SOCAP1_CURRICULUM) {
    const ls = lessonByNum.get(lessonNum)
    if (!ls) continue
    for (let idx = 0; idx < words.length; idx++) {
      const [ko] = words[idx]
      const vid = finalVocabIdMap.get(ko)
      if (!vid) throw new Error(`Could not resolve VocabId for "${ko}"`)
      totalLinks++
      linkStatements.push(
        `INSERT INTO dbo.LessonVocabulary (LessonId, VocabId, DisplayOrder, IsCoreTerm, CreatedAt) ` +
          `VALUES (${ls.LessonId}, ${vid}, ${idx + 1}, 1, SYSDATETIME());`,
      )
    }
  }

  console.log(`Executing Step B: Rebuilding ${totalLinks} clean LessonVocabulary links for 65 Sơ cấp 1 lessons...`)
  execSqlFile(`BEGIN TRAN;\n${linkStatements.join('\n')}\nCOMMIT TRAN;\n`)
  console.log('DONE! Sơ cấp 1 flashcards and lesson titles have been 100% deduplicated.')
}

main().catch((err) => {
  console.error('FAILED:', err.message || err)
  process.exit(1)
})
