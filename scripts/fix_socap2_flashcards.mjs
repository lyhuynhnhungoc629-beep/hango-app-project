import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

// ============================================================================
// Bộ dữ liệu chuẩn hóa 60 buổi học Sơ cấp 2 (LevelId = 3 - TOPIK I Cấp 2)
// - 60 tiêu đề buổi học riêng biệt, không trùng lặp chủ đề
// - 60 x 8 = 480 từ vựng Sơ cấp 2 độc nhất:
//     * 0 từ trùng trong cùng 1 buổi
//     * 0 từ trùng giữa 60 buổi của Sơ cấp 2
//     * 0 từ trùng với 520 từ của Sơ cấp 1 (LevelId = 2)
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
      ko: `이번 주에 ${stem}하려고 해요.`,
      vi: `Tuần này tôi định ${shortVi.toLowerCase()}.`,
    }
  }
  if (pos === 'Tính từ' && ko.endsWith('하다')) {
    const stem = ko.slice(0, -2)
    return {
      ko: `이곳은 생각보다 ${stem}해요.`,
      vi: `Nơi này ${shortVi.toLowerCase()} hơn tôi nghĩ.`,
    }
  }
  if (pos === 'Động từ' || pos === 'Tính từ') {
    return {
      ko: `초급 2 수업에서 '${ko}' 표현을 연습했어요.`,
      vi: `Trong lớp Sơ cấp 2 tôi đã luyện cách dùng '${ko}' (${shortVi}).`,
    }
  }
  if (pos === 'Phó từ' || pos === 'Liên từ' || pos === 'Đại từ') {
    return {
      ko: `대화할 때 '${ko}'를 자연스럽게 써 보세요.`,
      vi: `Khi hội thoại hãy thử dùng từ '${ko}' (${shortVi}) một cách tự nhiên nhé.`,
    }
  }
  const b = hasBatchim(ko)
  const obj = b ? '을' : '를'
  const subj = b ? '이' : '가'
  const templates = [
    { ko: `요즘 ${ko}${obj} 자주 이용해요.`, vi: `Dạo này tôi thường xuyên dùng ${shortVi.toLowerCase()} (${ko}).` },
    { ko: `한국에서는 ${ko}${subj} 아주 편리해요.`, vi: `Ở Hàn Quốc, ${shortVi.toLowerCase()} (${ko}) rất tiện lợi.` },
    { ko: `친구에게 ${ko}${obj} 추천해 주었어요.`, vi: `Tôi đã giới thiệu ${shortVi.toLowerCase()} (${ko}) cho bạn.` },
    { ko: `오늘 대화에서 ${ko}${subj} 나왔어요.`, vi: `Trong bài hội thoại hôm nay có nhắc đến ${shortVi.toLowerCase()} (${ko}).` },
  ]
  return templates[idx % templates.length]
}

// 60 buổi học Sơ cấp 2 — mỗi phần tử: [lessonNumber, title, topicName, [[ko, vi, pos], ...8 từ]]
const SOCAP2_CURRICULUM = [
  [1, 'Bài 1: Kế hoạch du lịch đảo Jeju (방학에 제주도에 갈 거예요)', 'Kế hoạch du lịch', [
    ['제주도', 'Đảo Jeju', 'Danh từ'],
    ['관광지', 'Điểm tham quan du lịch', 'Danh từ'],
    ['일정', 'Lịch trình', 'Danh từ'],
    ['숙소', 'Chỗ ở, nơi lưu trú', 'Danh từ'],
    ['예약하다', 'Đặt chỗ trước', 'Động từ'],
    ['짐', 'Hành lý', 'Danh từ'],
    ['챙기다', 'Thu xếp, mang theo', 'Động từ'],
    ['기대하다', 'Mong đợi, kỳ vọng', 'Động từ'],
  ]],
  [2, 'Bài 2: Cuộc hẹn, Lý do & Từ chối lịch sự (약속과 이유)', 'Cuộc hẹn & Lý do', [
    ['사정', 'Hoàn cảnh, lý do riêng', 'Danh từ'],
    ['미루다', 'Hoãn lại, dời lịch', 'Động từ'],
    ['취소하다', 'Hủy bỏ', 'Động từ'],
    ['늦다', 'Muộn, trễ', 'Động từ'],
    ['지각하다', 'Đi muộn, trễ giờ', 'Động từ'],
    ['바쁘다', 'Bận rộn', 'Tính từ'],
    ['미안하다', 'Xin lỗi, áy náy', 'Tính từ'],
    ['양해', 'Sự thông cảm', 'Danh từ'],
  ]],
  [3, 'Buổi 3: Dịch vụ Bưu điện & Chuyển phát nhanh', 'Chuyển phát nhanh', [
    ['택배', 'Giao hàng chuyển phát nhanh', 'Danh từ'],
    ['등기', 'Thư bảo đảm', 'Danh từ'],
    ['국제우편', 'Bưu phẩm quốc tế', 'Danh từ'],
    ['무게', 'Trọng lượng, cân nặng', 'Danh từ'],
    ['요금', 'Cước phí, lệ phí', 'Danh từ'],
    ['붙이다', 'Dán (tem, nhãn)', 'Động từ'],
    ['배송', 'Vận chuyển hàng hóa', 'Danh từ'],
    ['수령인', 'Người nhận hàng', 'Danh từ'],
  ]],
  [4, 'Buổi 4: Mô tả ngoại hình & Dáng vẻ', 'Mô tả ngoại hình', [
    ['외모', 'Ngoại hình', 'Danh từ'],
    ['키', 'Chiều cao', 'Danh từ'],
    ['날씬하다', 'Thon thả, mảnh mai', 'Tính từ'],
    ['뚱뚱하다', 'Mập, béo', 'Tính từ'],
    ['잘생기다', 'Đẹp trai', 'Tính từ'],
    ['예쁘다', 'Xinh đẹp', 'Tính từ'],
    ['귀엽다', 'Dễ thương', 'Tính từ'],
    ['인상', 'Ấn tượng (khuôn mặt)', 'Danh từ'],
  ]],
  [5, 'Buổi 5: Tìm phòng trọ & Thuê nhà ở Hàn Quốc', 'Tìm phòng trọ', [
    ['부동산', 'Văn phòng bất động sản', 'Danh từ'],
    ['원룸', 'Phòng trọ khép kín (One-room)', 'Danh từ'],
    ['보증금', 'Tiền đặt cọc thuê nhà', 'Danh từ'],
    ['관리비', 'Phí quản lý tòa nhà', 'Danh từ'],
    ['전세', 'Thuê nhà đặt cọc trọn gói (Jeonse)', 'Danh từ'],
    ['집주인', 'Chủ nhà', 'Danh từ'],
    ['둘러보다', 'Xem xung quanh, tham quan nhà', 'Động từ'],
    ['채광', 'Ánh sáng tự nhiên trong phòng', 'Danh từ'],
  ]],
  [6, 'Buổi 6: Du lịch Hàn Quốc & Phương tiện đường dài', 'Du lịch đường dài', [
    ['고속버스', 'Xe buýt cao tốc', 'Danh từ'],
    ['승차권', 'Vé lên tàu/xe', 'Danh từ'],
    ['좌석', 'Ghế ngồi', 'Danh từ'],
    ['출발역', 'Ga khởi hành', 'Danh từ'],
    ['도착역', 'Ga đến', 'Danh từ'],
    ['환승하다', 'Chuyển tuyến tàu/xe', 'Động từ'],
    ['경치', 'Phong cảnh', 'Danh từ'],
    ['안내소', 'Quầy thông tin hướng dẫn', 'Danh từ'],
  ]],
  [7, 'Buổi 7: Giao tiếp qua điện thoại & Nhắn tin lịch sự', 'Giao tiếp điện thoại', [
    ['통화', 'Cuộc gọi điện thoại', 'Danh từ'],
    ['여보세요', 'A lô', 'Biểu hiện'],
    ['바꾸다', 'Chuyển máy, thay đổi', 'Động từ'],
    ['메모', 'Ghi chú', 'Danh từ'],
    ['전달하다', 'Chuyển lời, truyền đạt', 'Động từ'],
    ['부재중', 'Vắng mặt, cuộc gọi nhỡ', 'Danh từ'],
    ['끊다', 'Cúp máy, ngắt cuộc gọi', 'Động từ'],
    ['진동', 'Chế độ rung', 'Danh từ'],
  ]],
  [8, 'Buổi 8: Thói quen sinh hoạt & Kinh nghiệm cá nhân', 'Thói quen & Kinh nghiệm', [
    ['습관', 'Thói quen', 'Danh từ'],
    ['고치다', 'Sửa chữa, bỏ (thói quen xấu)', 'Động từ'],
    ['기억하다', 'Ghi nhớ', 'Động từ'],
    ['잊어버리다', 'Quên mất', 'Động từ'],
    ['익숙하다', 'Quen thuộc', 'Tính từ'],
    ['어색하다', 'Ngượng ngùng, lạ lẫm', 'Tính từ'],
    ['꾸준히', 'Đều đặn, kiên trì', 'Phó từ'],
    ['규칙적', 'Có quy tắc, điều độ', 'Danh từ'],
  ]],
  [9, 'Buổi 9: Lễ hội truyền thống & Văn hóa đời sống', 'Lễ hội Hàn Quốc', [
    ['축제', 'Lễ hội', 'Danh từ'],
    ['불꽃놀이', 'Bắn pháo hoa', 'Danh từ'],
    ['행렬', 'Đoàn diễu hành', 'Danh từ'],
    ['체험하다', 'Trải nghiệm thực tế', 'Động từ'],
    ['민속촌', 'Làng dân tộc truyền thống', 'Danh từ'],
    ['사물놀이', 'Nhạc cụ truyền thống Samulnori', 'Danh từ'],
    ['한옥', 'Nhà truyền thống Hanok', 'Danh từ'],
    ['풍습', 'Phong tục tập quán', 'Danh từ'],
  ]],
  [10, 'Buổi 10: Ôn tập & Động từ giao tiếp cụm bài 1–9', 'Ôn tập cụm 1 (SC2)', [
    ['결정하다', 'Quyết định', 'Động từ'],
    ['선택하다', 'Lựa chọn', 'Động từ'],
    ['설명하다', 'Giải thích', 'Động từ'],
    ['이해하다', 'Hiểu rõ', 'Động từ'],
    ['확인하다', 'Xác nhận, kiểm tra lại', 'Động từ'],
    ['부탁하다', 'Nhờ vả', 'Động từ'],
    ['거절하다', 'Từ chối', 'Động từ'],
    ['동의하다', 'Đồng ý', 'Động từ'],
  ]],
  [11, 'Buổi 11: Lập kế hoạch học tập & Mục tiêu năm mới', 'Kế hoạch năm mới', [
    ['새해', 'Năm mới', 'Danh từ'],
    ['다짐', 'Lời quyết tâm', 'Danh từ'],
    ['실천하다', 'Thực hiện, áp dụng', 'Động từ'],
    ['포기하다', 'Từ bỏ, bỏ cuộc', 'Động từ'],
    ['도전하다', 'Thử thách, mạnh dạn thử', 'Động từ'],
    ['자격증', 'Chứng chỉ nghề / ngoại ngữ', 'Danh từ'],
    ['유학', 'Du học', 'Danh từ'],
    ['장학금', 'Học bổng', 'Danh từ'],
  ]],
  [12, 'Buổi 12: Triệu chứng bệnh & Khám tại phòng khám', 'Triệu chứng & Khám bệnh', [
    ['증상', 'Triệu chứng', 'Danh từ'],
    ['콧물', 'Sổ mũi', 'Danh từ'],
    ['복통', 'Đau bụng', 'Danh từ'],
    ['소화불량', 'Khó tiêu', 'Danh từ'],
    ['어지럽다', 'Chóng mặt', 'Tính từ'],
    ['진찰', 'Khám bệnh', 'Danh từ'],
    ['처방전', 'Đơn thuốc', 'Danh từ'],
    ['입원하다', 'Nhập viện', 'Động từ'],
  ]],
  [13, 'Buổi 13: Dịch vụ Ngân hàng trực tuyến & ATM', 'Ngân hàng số', [
    ['송금하다', 'Chuyển khoản', 'Động từ'],
    ['수수료', 'Phí giao dịch', 'Danh từ'],
    ['잔액', 'Số dư tài khoản', 'Danh từ'],
    ['체크카드', 'Thẻ ghi nợ (Debit card)', 'Danh từ'],
    ['신용카드', 'Thẻ tín dụng (Credit card)', 'Danh từ'],
    ['대출', 'Vay vốn ngân hàng', 'Danh từ'],
    ['이자', 'Tiền lãi', 'Danh từ'],
    ['저축하다', 'Tiết kiệm tiền', 'Động từ'],
  ]],
  [14, 'Buổi 14: Phong cách ăn mặc & Phụ kiện thời trang', 'Phụ kiện thời trang', [
    ['원피스', 'Váy liền thân', 'Danh từ'],
    ['정장', 'Đồ vest, trang phục công sở', 'Danh từ'],
    ['청바지', 'Quần jean', 'Danh từ'],
    ['목도리', 'Khăn quàng cổ', 'Danh từ'],
    ['장갑', 'Găng tay', 'Danh từ'],
    ['귀걸이', 'Bông tai, hoa tai', 'Danh từ'],
    ['목걸이', 'Dây chuyền', 'Danh từ'],
    ['유행하다', 'Thịnh hành, hợp mốt', 'Động từ'],
  ]],
  [15, 'Buổi 15: Sửa chữa & Sự cố trong nhà ở', 'Sự cố nhà ở', [
    ['고장나다', 'Bị hỏng hóc', 'Động từ'],
    ['수리하다', 'Sửa chữa', 'Động từ'],
    ['수도', 'Nước máy sinh hoạt', 'Danh từ'],
    ['난방', 'Hệ thống sưởi ấm', 'Danh từ'],
    ['전기', 'Điện năng', 'Danh từ'],
    ['가스', 'Khí gas', 'Danh từ'],
    ['소음', 'Tiếng ồn', 'Danh từ'],
    ['분리수거', 'Phân loại rác tái chế', 'Danh từ'],
  ]],
  [16, 'Buổi 16: Khám phá Seoul & Địa danh nổi tiếng', 'Địa danh Seoul', [
    ['궁궐', 'Cung điện hoàng gia', 'Danh từ'],
    ['전망대', 'Đài quan sát', 'Danh từ'],
    ['야경', 'Cảnh đêm thành phố', 'Danh từ'],
    ['유적지', 'Di tích lịch sử', 'Danh từ'],
    ['놀이공원', 'Công viên giải trí', 'Danh từ'],
    ['산책로', 'Đường đi dạo', 'Danh từ'],
    ['기념사진', 'Ảnh chụp kỷ niệm', 'Danh từ'],
    ['입장권', 'Vé vào cổng', 'Danh từ'],
  ]],
  [17, 'Buổi 17: Sử dụng Điện thoại thông minh & Ứng dụng', 'Ứng dụng di động', [
    ['스마트폰', 'Điện thoại thông minh', 'Danh từ'],
    ['앱', 'Ứng dụng (App)', 'Danh từ'],
    ['다운로드', 'Tải xuống', 'Danh từ'],
    ['검색하다', 'Tìm kiếm thông tin', 'Động từ'],
    ['충전하다', 'Sạc pin', 'Động từ'],
    ['배터리', 'Pin thiết bị', 'Danh từ'],
    ['와이파이', 'Mạng Wi-Fi', 'Danh từ'],
    ['화면', 'Màn hình', 'Danh từ'],
  ]],
  [18, 'Buổi 18: Chăm sóc sức khỏe & Chế độ ăn uống', 'Lối sống lành mạnh', [
    ['식단', 'Thực đơn ăn kiêng/dinh dưỡng', 'Danh từ'],
    ['영양', 'Dinh dưỡng', 'Danh từ'],
    ['비타민', 'Vitamin', 'Danh từ'],
    ['스트레칭', 'Giãn cơ, khởi động', 'Danh từ'],
    ['산책하다', 'Đi dạo', 'Động từ'],
    ['과식하다', 'Ăn quá no', 'Động từ'],
    ['금주', 'Kiêng rượu bia', 'Danh từ'],
    ['체력', 'Thể lực, sức bền', 'Danh từ'],
  ]],
  [19, 'Buổi 19: Nghi thức & Văn hóa ứng xử Hàn Quốc', 'Văn hóa ứng xử', [
    ['예절', 'Lễ nghi, phép lịch sự', 'Danh từ'],
    ['존댓말', 'Kính ngữ', 'Danh từ'],
    ['반말', 'Lời nói thân mật (trống không)', 'Danh từ'],
    ['악수하다', 'Bắt tay', 'Động từ'],
    ['명함', 'Danh thiếp', 'Danh từ'],
    ['신발장', 'Tủ đựng giày', 'Danh từ'],
    ['배려하다', 'Quan tâm, nhường nhịn', 'Động từ'],
    ['매너', 'Phép lịch sự, cách cư xử', 'Danh từ'],
  ]],
  [20, 'Buổi 20: Ôn tập & Tính từ cảm nhận cụm bài 11–19', 'Ôn tập cụm 2 (SC2)', [
    ['중요하다', 'Quan trọng', 'Tính từ'],
    ['필요하다', 'Cần thiết', 'Tính từ'],
    ['간단하다', 'Đơn giản', 'Tính từ'],
    ['복잡하다', 'Phức tạp, đông đúc', 'Tính từ'],
    ['안전하다', 'An toàn', 'Tính từ'],
    ['위험하다', 'Nguy hiểm', 'Tính từ'],
    ['비슷하다', 'Tương tự, na ná', 'Tính từ'],
    ['다르다', 'Khác nhau', 'Tính từ'],
  ]],
  [21, 'Buổi 21: Hướng dẫn nấu ăn & Công thức món Hàn', 'Nấu ăn', [
    ['재료', 'Nguyên liệu', 'Danh từ'],
    ['양념', 'Gia vị ướp', 'Danh từ'],
    ['간장', 'Nước tương (xì dầu)', 'Danh từ'],
    ['고추장', 'Tương ớt Hàn Quốc', 'Danh từ'],
    ['끓이다', 'Đun sôi, nấu canh', 'Động từ'],
    ['볶다', 'Xào, rang', 'Động từ'],
    ['굽다', 'Nướng', 'Động từ'],
    ['썰다', 'Thái, cắt nhỏ', 'Động từ'],
  ]],
  [22, 'Buổi 22: Dụng cụ nhà bếp & Bàn ăn', 'Dụng cụ bếp', [
    ['냄비', 'Cái nồi', 'Danh từ'],
    ['프라이팬', 'Chảo rán', 'Danh từ'],
    ['칼', 'Con dao', 'Danh từ'],
    ['도마', 'Cái thớt', 'Danh từ'],
    ['숟가락', 'Cái thìa, muỗng', 'Danh từ'],
    ['젓가락', 'Đôi đũa', 'Danh từ'],
    ['그릇', 'Cái bát, tô', 'Danh từ'],
    ['접시', 'Cái đĩa', 'Danh từ'],
  ]],
  [23, 'Buổi 23: Mua sắm trực tuyến & Đánh giá sản phẩm', 'Mua sắm online', [
    ['장바구니', 'Giỏ hàng trực tuyến', 'Danh từ'],
    ['결제하다', 'Thanh toán đơn hàng', 'Động từ'],
    ['후기', 'Đánh giá, review sản phẩm', 'Danh từ'],
    ['별점', 'Điểm đánh giá sao', 'Danh từ'],
    ['품절', 'Hết hàng', 'Danh từ'],
    ['세일', 'Đợt giảm giá (Sale)', 'Danh từ'],
    ['쿠폰', 'Mã giảm giá (Coupon)', 'Danh từ'],
    ['반품하다', 'Trả lại hàng đã mua', 'Động từ'],
  ]],
  [24, 'Buổi 24: Tính cách con người & Đánh giá bạn bè', 'Tính cách', [
    ['성격', 'Tính cách', 'Danh từ'],
    ['활발하다', 'Hoạt bát, năng động', 'Tính từ'],
    ['성실하다', 'Chăm chỉ, chân thành', 'Tính từ'],
    ['솔직하다', 'Thẳng thắn, thật thà', 'Tính từ'],
    ['꼼꼼하다', 'Tỉ mỉ, cẩn thận', 'Tính từ'],
    ['부지런하다', 'Siêng năng, cần cù', 'Tính từ'],
    ['게으르다', 'Lười biếng', 'Tính từ'],
    ['유머', 'Khiếu hài hước', 'Danh từ'],
  ]],
  [25, 'Buổi 25: Giao thông đường bộ & An toàn lái xe', 'An toàn giao thông', [
    ['운전하다', 'Lái xe', 'Động từ'],
    ['면허증', 'Bằng lái xe', 'Danh từ'],
    ['안전벨트', 'Dây an toàn', 'Danh từ'],
    ['과속', 'Chạy quá tốc độ', 'Danh từ'],
    ['신호', 'Tín hiệu đèn', 'Danh từ'],
    ['사고', 'Tai nạn', 'Danh từ'],
    ['정체', 'Ùn tắc giao thông', 'Danh từ'],
    ['주유소', 'Trạm xăng', 'Danh từ'],
  ]],
  [26, 'Buổi 26: Việc làm thêm của sinh viên (아르바이트)', 'Việc làm thêm', [
    ['아르바이트', 'Việc làm thêm bán thời gian', 'Danh từ'],
    ['시급', 'Lương theo giờ', 'Danh từ'],
    ['월급', 'Lương tháng', 'Danh từ'],
    ['이력서', 'Sơ yếu lý lịch (CV)', 'Danh từ'],
    ['면접', 'Phỏng vấn xin việc', 'Danh từ'],
    ['근무하다', 'Làm việc tại ca/cơ quan', 'Động từ'],
    ['교대', 'Đổi ca làm việc', 'Danh từ'],
    ['서빙', 'Phục vụ bàn', 'Danh từ'],
  ]],
  [27, 'Buổi 27: Học ngoại ngữ & Phương pháp tự học', 'Học ngoại ngữ', [
    ['외국어', 'Ngoại ngữ', 'Danh từ'],
    ['발음', 'Phát âm', 'Danh từ'],
    ['문법', 'Ngữ pháp', 'Danh từ'],
    ['어휘', 'Từ vựng', 'Danh từ'],
    ['회화', 'Hội thoại', 'Danh từ'],
    ['번역하다', 'Dịch thuật (văn bản)', 'Động từ'],
    ['통역하다', 'Phiên dịch (nói)', 'Động từ'],
    ['외우다', 'Học thuộc lòng', 'Động từ'],
  ]],
  [28, 'Buổi 28: Thời tiết khắc nghiệt & Dự báo khí tượng', 'Dự báo thời tiết', [
    ['일기예보', 'Dự báo thời tiết', 'Danh từ'],
    ['기온', 'Nhiệt độ không khí', 'Danh từ'],
    ['습도', 'Độ ẩm', 'Danh từ'],
    ['태풍', 'Bão lớn', 'Danh từ'],
    ['소나기', 'Mưa rào bất chợt', 'Danh từ'],
    ['장마', 'Mùa mưa dầm (Jangma)', 'Danh từ'],
    ['미세먼지', 'Bụi mịn', 'Danh từ'],
    ['마스크', 'Khẩu trang', 'Danh từ'],
  ]],
  [29, 'Buổi 29: Thư viện & Tra cứu tài liệu học tập', 'Thư viện & Tài liệu', [
    ['대출하다', 'Mượn sách (thư viện)', 'Động từ'],
    ['반납하다', 'Trả sách (thư viện)', 'Động từ'],
    ['연장하다', 'Gia hạn thời gian', 'Động từ'],
    ['열람실', 'Phòng đọc sách tự học', 'Danh từ'],
    ['잡지', 'Tạp chí', 'Danh từ'],
    ['신문', 'Báo giấy', 'Danh từ'],
    ['사전', 'Từ điển', 'Danh từ'],
    ['자료', 'Tư liệu, tài liệu tham khảo', 'Danh từ'],
  ]],
  [30, 'Buổi 30: Ôn tập & Động từ trạng thái cụm bài 21–29', 'Ôn tập cụm 3 (SC2)', [
    ['변하다', 'Thay đổi, biến đổi', 'Động từ'],
    ['늘다', 'Tăng lên, tiến bộ', 'Động từ'],
    ['줄다', 'Giảm xuống', 'Động từ'],
    ['생기다', 'Phát sinh, có thêm', 'Động từ'],
    ['없어지다', 'Biến mất', 'Động từ'],
    ['남다', 'Còn lại, dư lại', 'Động từ'],
    ['모으다', 'Tích góp, sưu tầm', 'Động từ'],
    ['나누다', 'Chia sẻ, phân chia', 'Động từ'],
  ]],
  [31, 'Buổi 31: Đời sống ký túc xá & Bạn cùng phòng', 'Bạn cùng phòng', [
    ['룸메이트', 'Bạn cùng phòng', 'Danh từ'],
    ['규정', 'Nội quy, quy định', 'Danh từ'],
    ['통금', 'Giờ giới nghiêm', 'Danh từ'],
    ['당번', 'Phiên trực nhật', 'Danh từ'],
    ['공용', 'Dùng chung', 'Danh từ'],
    ['세탁실', 'Phòng giặt đồ', 'Danh từ'],
    ['휴게실', 'Phòng sinh hoạt chung', 'Danh từ'],
    ['적응하다', 'Thích nghi', 'Động từ'],
  ]],
  [32, 'Buổi 32: Đánh giá phim ảnh & Âm nhạc K-Pop', 'Phim ảnh & K-Pop', [
    ['드라마', 'Phim truyền hình', 'Danh từ'],
    ['주인공', 'Nhân vật chính', 'Danh từ'],
    ['감독', 'Đạo diễn', 'Danh từ'],
    ['줄거리', 'Cốt truyện', 'Danh từ'],
    ['감동적', 'Cảm động', 'Danh từ'],
    ['장면', 'Cảnh phim', 'Danh từ'],
    ['가사', 'Lời bài hát', 'Danh từ'],
    ['팬', 'Người hâm mộ (Fan)', 'Danh từ'],
  ]],
  [33, 'Buổi 33: Bảo vệ môi trường & Tiết kiệm năng lượng', 'Môi trường', [
    ['환경', 'Môi trường', 'Danh từ'],
    ['재활용', 'Tái chế', 'Danh từ'],
    ['절약하다', 'Tiết kiệm', 'Động từ'],
    ['일회용품', 'Đồ dùng một lần', 'Danh từ'],
    ['텀블러', 'Bình giữ nhiệt cá nhân', 'Danh từ'],
    ['오염', 'Sự ô nhiễm', 'Danh từ'],
    ['보호하다', 'Bảo vệ', 'Động từ'],
    ['지구', 'Trái Đất', 'Danh từ'],
  ]],
  [34, 'Buổi 34: Sự cố mất đồ & Tìm đồ thất lạc', 'Tìm đồ thất lạc', [
    ['분실물', 'Đồ vật bị thất lạc', 'Danh từ'],
    ['잃어버리다', 'Làm mất đồ', 'Động từ'],
    ['신고하다', 'Trình báo, khai báo', 'Động từ'],
    ['경찰서', 'Đồn cảnh sát', 'Danh từ'],
    ['특징', 'Đặc điểm nhận dạng', 'Danh từ'],
    ['모양', 'Hình dáng', 'Danh từ'],
    ['무늬', 'Họa tiết, hoa văn', 'Danh từ'],
    ['돌려주다', 'Trả lại cho ai', 'Động từ'],
  ]],
  [35, 'Buổi 35: Chăm sóc thú cưng trong gia đình', 'Thú cưng', [
    ['반려동물', 'Thú cưng, vật nuôi đồng hành', 'Danh từ'],
    ['사료', 'Thức ăn cho thú cưng', 'Danh từ'],
    ['목줄', 'Dây dắt thú cưng', 'Danh từ'],
    ['동물병원', 'Bệnh viện thú y', 'Danh từ'],
    ['예방접종', 'Tiêm phòng vắc-xin', 'Danh từ'],
    ['키우다', 'Nuôi dưỡng', 'Động từ'],
    ['쓰다듬다', 'Vuốt ve', 'Động từ'],
    ['짖다', 'Sủa (chó)', 'Động từ'],
  ]],
  [36, 'Buổi 36: Tiệm giặt là & Bảo quản quần áo', 'Giặt là & Bảo quản', [
    ['세탁소', 'Tiệm giặt là', 'Danh từ'],
    ['다림질', 'Là ủi quần áo', 'Danh từ'],
    ['얼룩', 'Vết bẩn, vết ố', 'Danh từ'],
    ['세제', 'Bột giặt, nước giặt', 'Danh từ'],
    ['옷걸이', 'Mắc treo quần áo', 'Danh từ'],
    ['접다', 'Gấp (quần áo)', 'Động từ'],
    ['말리다', 'Phơi khô, sấy khô', 'Động từ'],
    ['줄어들다', 'Bị co rút (vải)', 'Động từ'],
  ]],
  [37, 'Buổi 37: Đồ ăn đường phố & Chợ đêm Hàn Quốc', 'Ẩm thực đường phố', [
    ['야시장', 'Chợ đêm', 'Danh từ'],
    ['호떡', 'Bánh rán nhân đường mật (Hotteok)', 'Danh từ'],
    ['어묵', 'Chả cá xiên (Eomuk)', 'Danh từ'],
    ['순대', 'Dồi Hàn Quốc (Sundae)', 'Danh từ'],
    ['붕어빵', 'Bánh cá nhân đậu đỏ', 'Danh từ'],
    ['포장마차', 'Quán ăn lều vỉa hè', 'Danh từ'],
    ['고소하다', 'Thơm bùi, béo ngậy', 'Tính từ'],
    ['바삭하다', 'Giòn rụm', 'Tính từ'],
  ]],
  [38, 'Buổi 38: Thủ tục xuất nhập cảnh tại Sân bay', 'Thủ tục sân bay', [
    ['출국', 'Xuất cảnh', 'Danh từ'],
    ['입국', 'Nhập cảnh', 'Danh từ'],
    ['탑승권', 'Thẻ lên máy bay (Boarding pass)', 'Danh từ'],
    ['수하물', 'Hành lý ký gửi', 'Danh từ'],
    ['면세점', 'Cửa hàng miễn thuế', 'Danh từ'],
    ['심사', 'Kiểm tra, xét duyệt', 'Danh từ'],
    ['지연되다', 'Bị trễ chuyến (delay)', 'Động từ'],
    ['비자', 'Thị thực (Visa)', 'Danh từ'],
  ]],
  [39, 'Buổi 39: Các hoạt động câu lạc bộ & Tình nguyện', 'Câu lạc bộ & Tình nguyện', [
    ['동아리', 'Câu lạc bộ sinh viên', 'Danh từ'],
    ['봉사활동', 'Hoạt động tình nguyện', 'Danh từ'],
    ['가입하다', 'Gia nhập, đăng ký thành viên', 'Động từ'],
    ['탈퇴하다', 'Rút khỏi nhóm/tài khoản', 'Động từ'],
    ['모임', 'Buổi họp mặt, tụ tập', 'Danh từ'],
    ['회원', 'Thành viên, hội viên', 'Danh từ'],
    ['회비', 'Hội phí, quỹ nhóm', 'Danh từ'],
    ['참석하다', 'Tham dự, có mặt', 'Động từ'],
  ]],
  [40, 'Buổi 40: Ôn tập & Phó từ liên kết cụm bài 31–39', 'Ôn tập cụm 4 (SC2)', [
    ['갑자기', 'Đột nhiên, bất ngờ', 'Phó từ'],
    ['천천히', 'Chậm rãi, từ từ', 'Phó từ'],
    ['빨리', 'Nhanh lên', 'Phó từ'],
    ['열심히', 'Chăm chỉ, hết mình', 'Phó từ'],
    ['미리', 'Trước, sẵn từ trước', 'Phó từ'],
    ['직접', 'Trực tiếp', 'Phó từ'],
    ['반드시', 'Nhất định, chắc chắn', 'Phó từ'],
    ['아마', 'Có lẽ, chắc là', 'Phó từ'],
  ]],
  [41, 'Buổi 41: Nha khoa, Mắt và Khám sức khỏe định kỳ', 'Khám định kỳ', [
    ['치과', 'Khoa răng hàm mặt (Nha khoa)', 'Danh từ'],
    ['안과', 'Khoa mắt', 'Danh từ'],
    ['내과', 'Khoa nội', 'Danh từ'],
    ['시력', 'Thị lực', 'Danh từ'],
    ['충치', 'Sâu răng', 'Danh từ'],
    ['혈압', 'Huyết áp', 'Danh từ'],
    ['체온', 'Thân nhiệt', 'Danh từ'],
    ['치료하다', 'Điều trị, chữa bệnh', 'Động từ'],
  ]],
  [42, 'Buổi 42: Tình huống khẩn cấp & Gọi cứu hộ', 'Tình huống khẩn cấp', [
    ['응급실', 'Phòng cấp cứu', 'Danh từ'],
    ['구급차', 'Xe cứu thương', 'Danh từ'],
    ['소방서', 'Trạm cứu hỏa', 'Danh từ'],
    ['화재', 'Hỏa hoạn, cháy nổ', 'Danh từ'],
    ['지진', 'Động đất', 'Danh từ'],
    ['대피하다', 'Sơ tán, lánh nạn', 'Động từ'],
    ['구조하다', 'Cứu hộ, giải cứu', 'Động từ'],
    ['다치다', 'Bị thương', 'Động từ'],
  ]],
  [43, 'Buổi 43: Thể dục tại phòng Gym & Leo núi cuối tuần', 'Thể hình & Leo núi', [
    ['헬스장', 'Phòng tập thể hình (Gym)', 'Danh từ'],
    ['근육', 'Cơ bắp', 'Danh từ'],
    ['다이어트', 'Ăn kiêng, giảm cân', 'Danh từ'],
    ['정상', 'Đỉnh núi', 'Danh từ'],
    ['등산화', 'Giày leo núi', 'Danh từ'],
    ['땀', 'Mồ hôi', 'Danh từ'],
    ['숨', 'Hơi thở', 'Danh từ'],
    ['상쾌하다', 'Sảng khoái, tươi mới', 'Tính từ'],
  ]],
  [44, 'Buổi 44: Mạng xã hội & Giao tiếp trực tuyến', 'Mạng xã hội', [
    ['소셜미디어', 'Mạng xã hội', 'Danh từ'],
    ['게시물', 'Bài đăng', 'Danh từ'],
    ['댓글', 'Bình luận (Comment)', 'Danh từ'],
    ['공유하다', 'Chia sẻ (Share)', 'Động từ'],
    ['구독하다', 'Đăng ký theo dõi (Subscribe)', 'Động từ'],
    ['알림', 'Thông báo (Notification)', 'Danh từ'],
    ['계정', 'Tài khoản trực tuyến', 'Danh từ'],
    ['로그인', 'Đăng nhập', 'Danh từ'],
  ]],
  [45, 'Buổi 45: Chia sẻ tâm sự & Động viên bạn bè', 'Động viên & An ủi', [
    ['고민', 'Nỗi lo lắng, băn khoăn', 'Danh từ'],
    ['상담하다', 'Tư vấn, tâm sự', 'Động từ'],
    ['위로하다', 'An ủi', 'Động từ'],
    ['응원하다', 'Cổ vũ, ủng hộ', 'Động từ'],
    ['칭찬하다', 'Khen ngợi', 'Động từ'],
    ['자신감', 'Sự tự tin', 'Danh từ'],
    ['긴장하다', 'Căng thẳng, hồi hộp', 'Động từ'],
    ['안심하다', 'Yên tâm, nhẹ nhõm', 'Động từ'],
  ]],
  [46, 'Buổi 46: Sắp xếp đồ đạc & Dọn nhà ngày cuối tuần', 'Sắp xếp nhà cửa', [
    ['청소기', 'Máy hút bụi', 'Danh từ'],
    ['걸레', 'Giẻ lau nhà', 'Danh từ'],
    ['빗자루', 'Cái chổi', 'Danh từ'],
    ['먼지', 'Bụi bẩn', 'Danh từ'],
    ['환기하다', 'Thông gió, mở cửa cho thoáng', 'Động từ'],
    ['정돈하다', 'Chỉnh đốn, xếp gọn gàng', 'Động từ'],
    ['서랍', 'Ngăn kéo tủ', 'Danh từ'],
    ['선반', 'Kệ treo tường', 'Danh từ'],
  ]],
  [47, 'Buổi 47: Cắm trại & Dã ngoại thiên nhiên', 'Cắm trại dã ngoại', [
    ['캠핑', 'Cắm trại', 'Danh từ'],
    ['텐트', 'Lều trại', 'Danh từ'],
    ['침낭', 'Túi ngủ', 'Danh từ'],
    ['바비큐', 'Tiệc nướng ngoài trời (BBQ)', 'Danh từ'],
    ['모닥불', 'Lửa trại', 'Danh từ'],
    ['계곡', 'Thung lũng, suối núi', 'Danh từ'],
    ['호수', 'Hồ nước', 'Danh từ'],
    ['숲', 'Khu rừng', 'Danh từ'],
  ]],
  [48, 'Buổi 48: Viết thiệp, Email & Tin nhắn trang trọng', 'Viết thư & Email', [
    ['제목', 'Tiêu đề', 'Danh từ'],
    ['첨부파일', 'Tệp đính kèm', 'Danh từ'],
    ['답장', 'Thư hồi âm, trả lời', 'Danh từ'],
    ['안부', 'Lời hỏi thăm sức khỏe', 'Danh từ'],
    ['감사', 'Lòng biết ơn', 'Danh từ'],
    ['인사말', 'Lời chào mở đầu/kết thúc', 'Danh từ'],
    ['작성하다', 'Soạn thảo, viết', 'Động từ'],
    ['보관하다', 'Lưu trữ, bảo quản', 'Động từ'],
  ]],
  [49, 'Buổi 49: Các công việc dịch vụ & Nghề nghiệp hiện đại', 'Nghề nghiệp hiện đại', [
    ['개발자', 'Lập trình viên', 'Danh từ'],
    ['디자이너', 'Nhà thiết kế', 'Danh từ'],
    ['기자', 'Nhà báo, phóng viên', 'Danh từ'],
    ['변호사', 'Luật sư', 'Danh từ'],
    ['공무원', 'Công chức nhà nước', 'Danh từ'],
    ['승무원', 'Tiếp viên hàng không', 'Danh từ'],
    ['약사', 'Dược sĩ', 'Danh từ'],
    ['통역사', 'Phiên dịch viên', 'Danh từ'],
  ]],
  [50, 'Buổi 50: Ôn tập & Động từ tư duy cụm bài 41–49', 'Ôn tập cụm 5 (SC2)', [
    ['비교하다', 'So sánh', 'Động từ'],
    ['조사하다', 'Điều tra, khảo sát', 'Động từ'],
    ['발표하다', 'Thuyết trình, công bố', 'Động từ'],
    ['토론하다', 'Thảo luận, tranh luận', 'Động từ'],
    ['제안하다', 'Đề xuất, gợi ý', 'Động từ'],
    ['요청하다', 'Yêu cầu, đề nghị', 'Động từ'],
    ['해결하다', 'Giải quyết', 'Động từ'],
    ['참가하다', 'Tham gia (cuộc thi/sự kiện)', 'Động từ'],
  ]],
  [51, 'Buổi 51: Đăng ký môn học & Hoạt động đại học', 'Đời sống đại học', [
    ['전공', 'Chuyên ngành học', 'Danh từ'],
    ['강의', 'Bài giảng đại học', 'Danh từ'],
    ['교수님', 'Giáo sư', 'Danh từ'],
    ['학점', 'Tín chỉ, điểm học phần', 'Danh từ'],
    ['과제', 'Bài tập lớn, tiểu luận', 'Danh từ'],
    ['성적', 'Thành tích, điểm số', 'Danh từ'],
    ['입학하다', 'Nhập học', 'Động từ'],
    ['휴학하다', 'Bảo lưu kết quả học tập', 'Động từ'],
  ]],
  [52, 'Buổi 52: Quản lý chi tiêu cá nhân', 'Quản lý chi tiêu', [
    ['용돈', 'Tiền tiêu vặt', 'Danh từ'],
    ['지출', 'Khoản chi tiêu', 'Danh từ'],
    ['수입', 'Thu nhập', 'Danh từ'],
    ['예산', 'Ngân sách', 'Danh từ'],
    ['가계부', 'Sổ ghi chép chi tiêu', 'Danh từ'],
    ['낭비하다', 'Lãng phí', 'Động từ'],
    ['아끼다', 'Tiết kiệm, trân trọng', 'Động từ'],
    ['물가', 'Giá cả thị trường, vật giá', 'Danh từ'],
  ]],
  [53, 'Buổi 53: Nghi lễ gia đình (Thôi nôi, Tân gia, Mừng thọ)', 'Nghi lễ gia đình', [
    ['돌잔치', 'Tiệc thôi nôi (1 tuổi)', 'Danh từ'],
    ['집들이', 'Tiệc tân gia', 'Danh từ'],
    ['환갑', 'Lễ mừng thọ 60 tuổi', 'Danh từ'],
    ['축의금', 'Tiền mừng cưới', 'Danh từ'],
    ['청첩장', 'Thiệp mời cưới', 'Danh từ'],
    ['신랑', 'Chú rể', 'Danh từ'],
    ['신부', 'Cô dâu', 'Danh từ'],
    ['하객', 'Khách mời dự đám cưới', 'Danh từ'],
  ]],
  [54, 'Buổi 54: Phó từ chỉ mức độ & Thứ tự diễn biến', 'Phó từ nâng cao', [
    ['점점', 'Dần dần, ngày càng', 'Phó từ'],
    ['훨씬', 'Hơn hẳn, hơn nhiều', 'Phó từ'],
    ['겨우', 'Khó khăn lắm mới, chỉ vừa đủ', 'Phó từ'],
    ['벌써', 'Đã... rồi (sớm hơn dự kiến)', 'Phó từ'],
    ['아직', 'Vẫn chưa, vẫn còn', 'Phó từ'],
    ['드디어', 'Cuối cùng thì', 'Phó từ'],
    ['결국', 'Rốt cuộc, kết cục là', 'Phó từ'],
    ['혹시', 'Lỡ như, không biết có phải', 'Phó từ'],
  ]],
  [55, 'Buổi 55: Biểu hiện so sánh, nguyên nhân và điều kiện', 'Liên kết câu', [
    ['때문', 'Tại vì, bởi vì', 'Danh từ'],
    ['덕분', 'Nhờ vào, nhờ có', 'Danh từ'],
    ['대신', 'Thay vì, thay cho', 'Danh từ'],
    ['경우', 'Trường hợp', 'Danh từ'],
    ['조건', 'Điều kiện', 'Danh từ'],
    ['차이', 'Sự khác biệt', 'Danh từ'],
    ['장점', 'Ưu điểm, điểm mạnh', 'Danh từ'],
    ['단점', 'Nhược điểm, điểm yếu', 'Danh từ'],
  ]],
  [56, 'Buổi 56: Đọc bảng hiệu, Thông báo & Chỉ dẫn công cộng', 'Thông báo công cộng', [
    ['안내문', 'Bảng thông báo hướng dẫn', 'Danh từ'],
    ['주의사항', 'Những điều cần lưu ý', 'Danh từ'],
    ['금지', 'Cấm, nghiêm cấm', 'Danh từ'],
    ['출입', 'Ra vào', 'Danh từ'],
    ['무단횡단', 'Sang đường trái phép', 'Danh từ'],
    ['소지품', 'Đồ dùng tư trang cá nhân', 'Danh từ'],
    ['분실', 'Thất lạc, mất mát', 'Danh từ'],
    ['문의하다', 'Liên hệ hỏi đáp', 'Động từ'],
  ]],
  [57, 'Buổi 57: Ẩm thực đặc sản vùng miền Hàn Quốc', 'Đặc sản Hàn Quốc', [
    ['삼계탕', 'Gà hầm sâm (Samgyetang)', 'Danh từ'],
    ['냉면', 'Mì lạnh (Naengmyeon)', 'Danh từ'],
    ['된장찌개', 'Canh tương đậu (Doenjang-jjigae)', 'Danh từ'],
    ['김치찌개', 'Canh kim chi (Kimchi-jjigae)', 'Danh từ'],
    ['삼겹살', 'Thịt ba chỉ nướng', 'Danh từ'],
    ['갈비', 'Sườn nướng (Galbi)', 'Danh từ'],
    ['파전', 'Bánh xèo hành lá (Pajeon)', 'Danh từ'],
    ['반찬', 'Món ăn kèm (Banchan)', 'Danh từ'],
  ]],
  [58, 'Buổi 58: Tin tức đời sống & Sự kiện cộng đồng', 'Tin tức đời sống', [
    ['뉴스', 'Tin tức thời sự', 'Danh từ'],
    ['기사', 'Bài báo', 'Danh từ'],
    ['방송', 'Chương trình phát sóng', 'Danh từ'],
    ['행사', 'Sự kiện, hoạt động', 'Danh từ'],
    ['개최하다', 'Tổ chức, đăng cai', 'Động từ'],
    ['보도하다', 'Đưa tin, tường thuật', 'Động từ'],
    ['화제', 'Chủ đề nóng được bàn tán', 'Danh từ'],
    ['관심', 'Sự quan tâm', 'Danh từ'],
  ]],
  [59, 'Buổi 59: Ôn tập kỹ năng Đọc hiểu & Nghe hiểu TOPIK I', 'Kỹ năng TOPIK I', [
    ['주제', 'Chủ đề chính', 'Danh từ'],
    ['중심', 'Trọng tâm, trung tâm', 'Danh từ'],
    ['순서', 'Thứ tự, trình tự', 'Danh từ'],
    ['빈칸', 'Chỗ trống cần điền', 'Danh từ'],
    ['보기', 'Ví dụ mẫu (trong đề thi)', 'Danh từ'],
    ['알맞다', 'Phù hợp, đúng đắn', 'Tính từ'],
    ['고르시오', 'Hãy chọn (lệnh đề thi)', 'Biểu hiện'],
    ['표시하다', 'Đánh dấu, biểu thị', 'Động từ'],
  ]],
  [60, 'Buổi 60: Thi thử tổng hợp cuối chặng Sơ cấp 2 (TOPIK I Cấp 2)', 'Tổng ôn Sơ cấp 2', [
    ['실수', 'Sai sót, lỗi lầm', 'Danh từ'],
    ['복습하다', 'Ôn tập lại bài cũ', 'Động từ'],
    ['예습하다', 'Chuẩn bị trước bài mới', 'Động từ'],
    ['집중하다', 'Tập trung tinh thần', 'Động từ'],
    ['향상되다', 'Được nâng cao, cải thiện', 'Động từ'],
    ['달성하다', 'Đạt được (mục tiêu)', 'Động từ'],
    ['평가', 'Đánh giá, chấm điểm', 'Danh từ'],
    ['수료하다', 'Hoàn thành khóa học', 'Động từ'],
  ]],
]

function sqlN(str) {
  return `N'${String(str ?? '').replace(/'/g, "''")}'`
}

function runSqlJson(query) {
  const tmp = path.join(os.tmpdir(), `hango_sc2_q_${Date.now()}_${Math.random().toString(36).slice(2)}.sql`)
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
  const tmp = path.join(os.tmpdir(), `hango_sc2_exec_${Date.now()}.sql`)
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
  // Lấy danh sách từ của Sơ cấp 1 (LevelId = 2) để kiểm tra KHÔNG trùng giữa Sơ cấp 1 & Sơ cấp 2
  const sc1Rows = runSqlJson(`
    SELECT DISTINCT v.KoreanWord
    FROM dbo.LessonVocabulary lv
    INNER JOIN dbo.Lessons ls ON ls.LessonId = lv.LessonId AND ls.Status = 'Published'
    INNER JOIN dbo.Vocabulary v ON v.VocabId = lv.VocabId
    WHERE ls.LevelId = 2
    FOR JSON PATH;
  `)
  const sc1Words = new Set(sc1Rows.map((r) => String(r.KoreanWord || '').trim()))

  // Validate nghiêm ngặt trước khi chạm vào SQL
  if (SOCAP2_CURRICULUM.length !== 60) {
    throw new Error(`Expected 60 lessons, got ${SOCAP2_CURRICULUM.length}`)
  }
  const titleSet = new Set()
  const wordSet = new Map()
  const errors = []

  for (const [num, title, , words] of SOCAP2_CURRICULUM) {
    if (titleSet.has(title)) errors.push(`Duplicate title: ${title}`)
    titleSet.add(title)
    if (words.length !== 8) errors.push(`Lesson ${num} has ${words.length} words`)
    for (const [ko] of words) {
      const k = ko.trim()
      if (wordSet.has(k)) errors.push(`Dup in SC2: "${k}" (B${num} & B${wordSet.get(k)})`)
      if (sc1Words.has(k)) errors.push(`Overlap with SC1: "${k}" (B${num})`)
      wordSet.set(k, num)
    }
  }
  if (errors.length > 0) {
    throw new Error('Validation failed:\n  - ' + errors.join('\n  - '))
  }
  console.log(`Validated Sơ cấp 2: 60 unique lessons, 480 unique words (0 dup in SC2, 0 overlap with SC1)!`)

  const lessons = runSqlJson(`
    SELECT LessonId, LessonNumber, Title
    FROM dbo.Lessons
    WHERE LevelId = 3 AND Status = 'Published'
    ORDER BY LessonNumber, LessonId
    FOR JSON PATH;
  `)
  const lessonByNum = new Map()
  for (const ls of lessons) lessonByNum.set(ls.LessonNumber, ls)
  console.log(`Loaded ${lessons.length} published Sơ cấp 2 lessons from SQL Server.`)

  const existingVocabs = runSqlJson(`
    SELECT VocabId, KoreanWord, Romanization, ExampleSentenceKo, ExampleSentenceVi
    FROM dbo.Vocabulary
    FOR JSON PATH;
  `)
  const vocabByKorean = new Map()
  for (const v of existingVocabs) {
    const key = String(v.KoreanWord || '').trim()
    if (key && !vocabByKorean.has(key)) vocabByKorean.set(key, v)
  }

  const insertStatements = []
  const updateStatements = []
  let insertedCount = 0
  let reusedCount = 0

  for (const [lessonNum, title, topicName, words] of SOCAP2_CURRICULUM) {
    const ls = lessonByNum.get(lessonNum)
    if (!ls) continue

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
            (needEx ? `ExampleSentenceKo = ${sqlN(ex.ko)}, ExampleSentenceVi = ${sqlN(ex.vi)}, ` : '') +
            `UpdatedAt = SYSDATETIME() ` +
            `WHERE VocabId = ${existing.VocabId};`,
        )
      } else {
        insertedCount++
        const code = `SC2_L${String(lessonNum).padStart(2, '0')}_${idx + 1}`
        insertStatements.push(
          `IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE KoreanWord = ${sqlN(ko)}) ` +
            `INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, IsAiCompiled, NeedsExpertReview, Status, CreatedAt, UpdatedAt) ` +
            `VALUES (${sqlN(code)}, ${sqlN(ko)}, ${sqlN(roman)}, ${sqlN(vi)}, ${sqlN(pos)}, ${sqlN(ex.ko)}, ${sqlN(ex.vi)}, N'TOPIK I', ${sqlN(topicName)}, 0, 0, 'Published', SYSDATETIME(), SYSDATETIME());`,
        )
      }
    }
  }

  console.log(`Executing Step A: ${insertedCount} new vocabularies to insert, ${reusedCount} existing to reuse/polish, 60 lesson titles to update...`)
  execSqlFile(`BEGIN TRAN;\n${insertStatements.join('\n')}\n${updateStatements.join('\n')}\nCOMMIT TRAN;\n`)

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

  const lessonIds = lessons.map((l) => l.LessonId)
  const linkStatements = [`DELETE FROM dbo.LessonVocabulary WHERE LessonId IN (${lessonIds.join(',')});`]
  let totalLinks = 0

  for (const [lessonNum, , , words] of SOCAP2_CURRICULUM) {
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

  console.log(`Executing Step B: Rebuilding ${totalLinks} clean LessonVocabulary links for 60 Sơ cấp 2 lessons...`)
  execSqlFile(`BEGIN TRAN;\n${linkStatements.join('\n')}\nCOMMIT TRAN;\n`)
  console.log('DONE! Sơ cấp 2 flashcards and lesson titles have been 100% deduplicated.')
}

main().catch((err) => {
  console.error('FAILED:', err.message || err)
  process.exit(1)
})
