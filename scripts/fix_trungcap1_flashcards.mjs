import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

// ============================================================================
// Bộ dữ liệu chuẩn hóa 55 buổi học Trung cấp 1 (LevelId = 4 - TOPIK II Cấp 3)
// - 55 tiêu đề buổi học riêng biệt, không trùng lặp chủ đề
// - 55 x 8 = 440 từ vựng TOPIK II (Cấp 3) độc nhất:
//     * 0 từ trùng trong cùng 1 buổi
//     * 0 từ trùng giữa 55 buổi của Trung cấp 1
//     * 0 từ trùng với 1.000 từ của Sơ cấp 1 & Sơ cấp 2 (LevelId IN (2, 3))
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
      ko: `현대 사회에서는 ${stem}하는 태도가 중요합니다.`,
      vi: `Trong xã hội hiện đại, thái độ ${shortVi.toLowerCase()} rất quan trọng.`,
    }
  }
  if (pos === 'Tính từ' && ko.endsWith('하다')) {
    const stem = ko.slice(0, -2)
    return {
      ko: `이 문제는 생각보다 ${stem}한 편이에요.`,
      vi: `Vấn đề này thuộc dạng ${shortVi.toLowerCase()} hơn tưởng tượng.`,
    }
  }
  if (pos === 'Động từ' || pos === 'Tính từ') {
    return {
      ko: `토픽 중급 읽기 지문에서 '${ko}' 표현이 자주 나옵니다.`,
      vi: `Trong bài đọc TOPIK trung cấp, biểu hiện '${ko}' (${shortVi}) xuất hiện rất thường xuyên.`,
    }
  }
  if (pos === 'Phó từ' || pos === 'Liên từ') {
    return {
      ko: `글을 쓸 때 '${ko}'를 활용하면 문장이 자연스러워집니다.`,
      vi: `Khi viết văn, sử dụng '${ko}' (${shortVi}) sẽ giúp câu văn tự nhiên hơn.`,
    }
  }
  const b = hasBatchim(ko)
  const obj = b ? '을' : '를'
  const subj = b ? '이' : '가'
  const templates = [
    { ko: `최근 한국 사회에서 ${ko}${subj} 큰 주목을 받고 있습니다.`, vi: `Gần đây tại xã hội Hàn Quốc, ${shortVi.toLowerCase()} (${ko}) đang nhận được nhiều sự chú ý.` },
    { ko: `관련 기사를 통해 ${ko}${obj} 더 깊이 이해하게 되었습니다.`, vi: `Qua bài báo liên quan, tôi đã hiểu sâu hơn về ${shortVi.toLowerCase()} (${ko}).` },
    { ko: `이번 토론의 핵심 주제는 바로 ${ko}입니다.`, vi: `Chủ đề cốt lõi của buổi thảo luận lần này chính là ${shortVi.toLowerCase()} (${ko}).` },
    { ko: `많은 사람들이 ${ko}에 대해 긍정적으로 평가하고 있어요.`, vi: `Nhiều người đang đánh giá tích cực về ${shortVi.toLowerCase()} (${ko}).` },
  ]
  return templates[idx % templates.length]
}

// 55 buổi học Trung cấp 1 — mỗi phần tử: [lessonNumber, title, topicName, [[ko, vi, pos], ...8 từ]]
const TRUNGCAP1_CURRICULUM = [
  [1, 'Bài 1: Thích nghi môi trường mới (새로운 환경에 적응하게 되었어요)', 'Thích nghi môi trường mới', [
    ['적응력', 'Khả năng thích nghi', 'Danh từ'],
    ['낯설다', 'Xa lạ, bỡ ngỡ', 'Tính từ'],
    ['익숙해지다', 'Trở nên quen thuộc', 'Động từ'],
    ['어려움', 'Sự khó khăn', 'Danh từ'],
    ['극복하다', 'Vượt qua, khắc phục', 'Động từ'],
    ['자립하다', 'Tự lập', 'Động từ'],
    ['정착하다', 'Ổn định cuộc sống, định cư', 'Động từ'],
    ['변화', 'Sự biến đổi, thay đổi', 'Danh từ'],
  ]],
  [2, 'Buổi 2: Kinh tế tiêu dùng & Thói quen chi tiêu thông minh', 'Kinh tế tiêu dùng', [
    ['소비자', 'Người tiêu dùng', 'Danh từ'],
    ['소비하다', 'Tiêu dùng, chi tiêu', 'Động từ'],
    ['충동구매', 'Mua sắm bốc đồng', 'Danh từ'],
    ['합리적', 'Hợp lý', 'Danh từ'],
    ['가성비', 'Tỷ lệ chất lượng trên giá thành', 'Danh từ'],
    ['알뜰하다', 'Tiết kiệm, vun vén khéo', 'Tính từ'],
    ['지출액', 'Tổng số tiền chi tiêu', 'Danh từ'],
    ['현명하다', 'Khôn ngoan, sáng suốt', 'Tính từ'],
  ]],
  [3, 'Buổi 3: Bảo vệ môi trường & Biến đổi khí hậu', 'Biến đổi khí hậu', [
    ['기후변화', 'Biến đổi khí hậu', 'Danh từ'],
    ['온난화', 'Sự nóng lên toàn cầu', 'Danh từ'],
    ['친환경', 'Thân thiện với môi trường', 'Danh từ'],
    ['생태계', 'Hệ sinh thái', 'Danh từ'],
    ['탄소', 'Khí các-bon (Carbon)', 'Danh từ'],
    ['배출하다', 'Thải ra, phát thải', 'Động từ'],
    ['감소하다', 'Suy giảm, giảm bớt', 'Động từ'],
    ['에너지', 'Năng lượng', 'Danh từ'],
  ]],
  [4, 'Buổi 4: Sức khỏe tinh thần & Giải tỏa căng thẳng', 'Sức khỏe tinh thần', [
    ['스트레스', 'Căng thẳng, áp lực (Stress)', 'Danh từ'],
    ['우울하다', 'Trầm cảm, u uất', 'Tính từ'],
    ['불안하다', 'Bất an, lo âu', 'Tính từ'],
    ['해소하다', 'Giải tỏa, xua tan', 'Động từ'],
    ['명상', 'Thiền định', 'Danh từ'],
    ['휴식', 'Sự nghỉ ngơi thư giãn', 'Danh từ'],
    ['마음가짐', 'Tâm thế, thái độ tinh thần', 'Danh từ'],
    ['심리', 'Tâm lý', 'Danh từ'],
  ]],
  [5, 'Buổi 5: Giáo dục & Phương pháp tự học hiệu quả', 'Phương pháp học tập', [
    ['교육', 'Giáo dục', 'Danh từ'],
    ['학습', 'Sự học tập, nghiên cứu', 'Danh từ'],
    ['효율적', 'Có hiệu quả, tối ưu', 'Danh từ'],
    ['집중력', 'Khả năng tập trung', 'Danh từ'],
    ['암기하다', 'Ghi nhớ, học thuộc', 'Động từ'],
    ['이해력', 'Khả năng đọc hiểu, tiếp thu', 'Danh từ'],
    ['창의력', 'Năng lực sáng tạo', 'Danh từ'],
    ['동기부여', 'Sự tạo động lực', 'Danh từ'],
  ]],
  [6, 'Buổi 6: Công nghệ số & Trí tuệ nhân tạo trong đời sống', 'Công nghệ số & AI', [
    ['인공지능', 'Trí tuệ nhân tạo (AI)', 'Danh từ'],
    ['알고리즘', 'Thuật toán', 'Danh từ'],
    ['디지털', 'Kỹ thuật số (Digital)', 'Danh từ'],
    ['자동화', 'Tự động hóa', 'Danh từ'],
    ['데이터', 'Dữ liệu', 'Danh từ'],
    ['플랫폼', 'Nền tảng công nghệ (Platform)', 'Danh từ'],
    ['발전하다', 'Phát triển', 'Động từ'],
    ['혁신', 'Sự đổi mới, cách tân', 'Danh từ'],
  ]],
  [7, 'Buổi 7: Văn hóa truyền thống & Giao thoa hiện đại', 'Văn hóa giao thoa', [
    ['고유하다', 'Đặc hữu, riêng biệt', 'Tính từ'],
    ['계승하다', 'Kế thừa, tiếp nối', 'Động từ'],
    ['보존하다', 'Bảo tồn, gìn giữ', 'Động từ'],
    ['문화재', 'Di sản văn hóa', 'Danh từ'],
    ['현대화', 'Hiện đại hóa', 'Danh từ'],
    ['조화', 'Sự hài hòa', 'Danh từ'],
    ['세계화', 'Toàn cầu hóa', 'Danh từ'],
    ['교류하다', 'Giao lưu', 'Động từ'],
  ]],
  [8, 'Buổi 8: Đọc hiểu Tin tức thời sự & Phóng sự ngắn', 'Tin tức thời sự', [
    ['언론', 'Báo chí, truyền thông', 'Danh từ'],
    ['속보', 'Tin nóng, tin khẩn', 'Danh từ'],
    ['인터뷰', 'Cuộc phỏng vấn báo chí', 'Danh từ'],
    ['취재하다', 'Tác nghiệp, thu thập tin tức', 'Động từ'],
    ['여론', 'Dư luận xã hội', 'Danh từ'],
    ['객관적', 'Khách quan', 'Danh từ'],
    ['신뢰성', 'Độ tin cậy', 'Danh từ'],
    ['사실', 'Sự thật, thực tế', 'Danh từ'],
  ]],
  [9, 'Buổi 9: Kỹ năng viết câu 51–52 TOPIK II (Thông báo & Giải thích)', 'Viết câu 51–52 TOPIK II', [
    ['안내하다', 'Hướng dẫn, thông báo', 'Động từ'],
    ['문의', 'Thắc mắc, câu hỏi liên hệ', 'Danh từ'],
    ['신청서', 'Đơn đăng ký', 'Danh từ'],
    ['제출하다', 'Nộp (hồ sơ/bài)', 'Động từ'],
    ['마감', 'Hạn chót, kết thúc tiếp nhận', 'Danh từ'],
    ['기한', 'Thời hạn', 'Danh từ'],
    ['참조하다', 'Tham khảo, đối chiếu', 'Động từ'],
    ['원인', 'Nguyên nhân', 'Danh từ'],
  ]],
  [10, 'Buổi 10: Ôn tập & Động từ học thuật cụm bài 1–9', 'Ôn tập cụm 1 (TC1)', [
    ['분석하다', 'Phân tích', 'Động từ'],
    ['판단하다', 'Phán đoán, đánh giá', 'Động từ'],
    ['주장하다', 'Chủ trương, khẳng định', 'Động từ'],
    ['인정하다', 'Công nhận, thừa nhận', 'Động từ'],
    ['반대하다', 'Phản đối', 'Động từ'],
    ['찬성하다', 'Tán thành, ủng hộ', 'Động từ'],
    ['강조하다', 'Nhấn mạnh', 'Động từ'],
    ['요약하다', 'Tóm tắt', 'Động từ'],
  ]],
  [11, 'Buổi 11: Môi trường công sở & Quan hệ đồng nghiệp', 'Môi trường công sở', [
    ['직장', 'Nơi làm việc, công sở', 'Danh từ'],
    ['상사', 'Cấp trên', 'Danh từ'],
    ['부하', 'Cấp dưới', 'Danh từ'],
    ['업무', 'Nghiệp vụ, công việc chuyên môn', 'Danh từ'],
    ['야근하다', 'Làm thêm giờ buổi tối (tăng ca)', 'Động từ'],
    ['회식', 'Liên hoan công ty', 'Danh từ'],
    ['협동하다', 'Hợp tác, cộng tác', 'Động từ'],
    ['승진하다', 'Thăng chức', 'Động từ'],
  ]],
  [12, 'Buổi 12: Thương mại điện tử & Thanh toán không tiền mặt', 'Thương mại điện tử', [
    ['전자상거래', 'Thương mại điện tử', 'Danh từ'],
    ['간편결제', 'Thanh toán nhanh một chạm', 'Danh từ'],
    ['포인트', 'Điểm tích lũy', 'Danh từ'],
    ['적립하다', 'Tích lũy (điểm, tiền)', 'Động từ'],
    ['보안', 'Bảo mật an toàn thông tin', 'Danh từ'],
    ['인증', 'Xác thực danh tính', 'Danh từ'],
    ['사기', 'Lừa đảo', 'Danh từ'],
    ['피해', 'Thiệt hại', 'Danh từ'],
  ]],
  [13, 'Buổi 13: Năng lượng tái tạo & Thành phố xanh', 'Năng lượng tái tạo', [
    ['태양광', 'Năng lượng mặt trời', 'Danh từ'],
    ['풍력', 'Năng lượng gió', 'Danh từ'],
    ['자원', 'Tài nguyên', 'Danh từ'],
    ['고갈되다', 'Bị cạn kiệt', 'Động từ'],
    ['대체하다', 'Thay thế', 'Động từ'],
    ['절감하다', 'Cắt giảm (chi phí/năng lượng)', 'Động từ'],
    ['녹지', 'Không gian xanh, mảng xanh', 'Danh từ'],
    ['지속가능', 'Bền vững', 'Danh từ'],
  ]],
  [14, 'Buổi 14: Giấc ngủ, Dinh dưỡng & Phòng ngừa bệnh tật', 'Phòng ngừa bệnh tật', [
    ['불면증', 'Chứng mất ngủ', 'Danh từ'],
    ['면역력', 'Hệ miễn dịch, sức đề kháng', 'Danh từ'],
    ['예방하다', 'Phòng ngừa', 'Động từ'],
    ['검진', 'Kiểm tra sức khỏe tổng quát', 'Danh từ'],
    ['비만', 'Béo phì', 'Danh từ'],
    ['균형', 'Sự cân bằng', 'Danh từ'],
    ['섭취하다', 'Hấp thụ, nạp (dinh dưỡng)', 'Động từ'],
    ['회복하다', 'Hồi phục', 'Động từ'],
  ]],
  [15, 'Buổi 15: Giáo dục trực tuyến & Tự học suốt đời', 'Giáo dục trực tuyến', [
    ['온라인강의', 'Bài giảng trực tuyến', 'Danh từ'],
    ['평생교육', 'Giáo dục suốt đời', 'Danh từ'],
    ['커리큘럼', 'Chương trình đào tạo', 'Danh từ'],
    ['수강하다', 'Đăng ký theo học khóa học', 'Động từ'],
    ['자기계발', 'Tự phát triển bản thân', 'Danh từ'],
    ['멘토', 'Người cố vấn (Mentor)', 'Danh từ'],
    ['피드백', 'Phản hồi, góp ý', 'Danh từ'],
    ['성장하다', 'Trưởng thành, phát triển', 'Động từ'],
  ]],
  [16, 'Buổi 16: Bảo mật cá nhân & Ứng xử trên không gian mạng', 'An toàn mạng', [
    ['개인정보', 'Thông tin cá nhân', 'Danh từ'],
    ['유출되다', 'Bị rò rỉ', 'Động từ'],
    ['악성댓글', 'Bình luận ác ý', 'Danh từ'],
    ['익명성', 'Tính ẩn danh', 'Danh từ'],
    ['저작권', 'Bản quyền tác giả', 'Danh từ'],
    ['해킹', 'Tấn công mạng (Hacking)', 'Danh từ'],
    ['차단하다', 'Chặn, ngăn chặn', 'Động từ'],
    ['네티켓', 'Phép lịch sự trên mạng', 'Danh từ'],
  ]],
  [17, 'Buổi 17: Làn sóng Hallyu & Sức lan tỏa văn hóa Hàn Quốc', 'Làn sóng Hallyu', [
    ['한류', 'Làn sóng Hàn Quốc (Hallyu)', 'Danh từ'],
    ['콘텐츠', 'Nội dung số, sản phẩm văn hóa', 'Danh từ'],
    ['흥행하다', 'Thành công vang dội (phòng vé)', 'Động từ'],
    ['열풍', 'Cơn sốt, làn sóng cuồng nhiệt', 'Danh từ'],
    ['매력', 'Sức hấp dẫn, lôi cuốn', 'Danh từ'],
    ['인식', 'Nhận thức', 'Danh từ'],
    ['확산되다', 'Lan rộng, lan tỏa', 'Động từ'],
    ['브랜드', 'Thương hiệu', 'Danh từ'],
  ]],
  [18, 'Buổi 18: Quảng cáo & Tâm lý khách hàng', 'Quảng cáo & Tiếp thị', [
    ['광고', 'Quảng cáo', 'Danh từ'],
    ['홍보하다', 'Quảng bá, truyền thông', 'Động từ'],
    ['마케팅', 'Tiếp thị (Marketing)', 'Danh từ'],
    ['이미지', 'Hình ảnh thương hiệu', 'Danh từ'],
    ['유행', 'Xu hướng, trào lưu', 'Danh từ'],
    ['영향력', 'Sức ảnh hưởng', 'Danh từ'],
    ['설득하다', 'Thuyết phục', 'Động từ'],
    ['구매욕구', 'Nhu cầu, ham muốn mua sắm', 'Danh từ'],
  ]],
  [19, 'Buổi 19: Đọc hiểu biểu đồ & Số liệu thống kê (Câu 53 TOPIK II)', 'Biểu đồ & Thống kê', [
    ['통계', 'Thống kê', 'Danh từ'],
    ['그래프', 'Biểu đồ', 'Danh từ'],
    ['비율', 'Tỷ lệ phần trăm', 'Danh từ'],
    ['증가하다', 'Gia tăng', 'Động từ'],
    ['유지하다', 'Duy trì, giữ nguyên', 'Động từ'],
    ['차지하다', 'Chiếm (tỷ lệ)', 'Động từ'],
    ['추세', 'Xu thế, chiều hướng', 'Danh từ'],
    ['대비', 'So với (kỳ trước)', 'Danh từ'],
  ]],
  [20, 'Buổi 20: Ôn tập & Tính từ học thuật cụm bài 11–19', 'Ôn tập cụm 2 (TC1)', [
    ['긍정적', 'Tích cực', 'Danh từ'],
    ['부정적', 'Tiêu cực', 'Danh từ'],
    ['구체적', 'Cụ thể', 'Danh từ'],
    ['추상적', 'Trừu tượng', 'Danh từ'],
    ['실용적', 'Thực dụng, thiết thực', 'Danh từ'],
    ['필수적', 'Thiết yếu, bắt buộc', 'Danh từ'],
    ['적극적', 'Tích cực, chủ động', 'Danh từ'],
    ['소극적', 'Thụ động, rụt rè', 'Danh từ'],
  ]],
  [21, 'Buổi 21: Tuyển dụng, Phỏng vấn & Định hướng nghề nghiệp', 'Tuyển dụng & Nghề nghiệp', [
    ['취업하다', 'Tìm được việc làm', 'Động từ'],
    ['채용', 'Tuyển dụng nhân sự', 'Danh từ'],
    ['지원하다', 'Ứng tuyển, nộp hồ sơ', 'Động từ'],
    ['경력', 'Kinh nghiệm làm việc', 'Danh từ'],
    ['신입사원', 'Nhân viên mới vào nghề', 'Danh từ'],
    ['자기소개서', 'Thư tự giới thiệu bản thân', 'Danh từ'],
    ['역량', 'Năng lực chuyên môn', 'Danh từ'],
    ['적성', 'Năng khiếu, sự phù hợp nghề', 'Danh từ'],
  ]],
  [22, 'Buổi 22: Thị trường lao động & Cân bằng công việc - cuộc sống', 'Cân bằng cuộc sống', [
    ['워라밸', 'Cân bằng công việc & cuộc sống', 'Danh từ'],
    ['재택근무', 'Làm việc từ xa tại nhà', 'Danh từ'],
    ['유연근무', 'Chế độ giờ làm linh hoạt', 'Danh từ'],
    ['연차', 'Ngày nghỉ phép năm', 'Danh từ'],
    ['복지', 'Phúc lợi nhân viên', 'Danh từ'],
    ['이직하다', 'Chuyển việc sang công ty khác', 'Động từ'],
    ['퇴직하다', 'Nghỉ hưu, thôi việc', 'Động từ'],
    ['만족도', 'Mức độ hài lòng', 'Danh từ'],
  ]],
  [23, 'Buổi 23: Đô thị hóa & Vấn đề nhà ở hiện đại', 'Đô thị hóa', [
    ['도시화', 'Quá trình đô thị hóa', 'Danh từ'],
    ['인구', 'Dân số', 'Danh từ'],
    ['밀집하다', 'Tập trung đông đúc', 'Động từ'],
    ['주거', 'Nơi cư trú, nhà ở', 'Danh từ'],
    ['편의시설', 'Tiện ích công cộng', 'Danh từ'],
    ['재개발', 'Tái quy hoạch đô thị', 'Danh từ'],
    ['부동산값', 'Giá bất động sản', 'Danh từ'],
    ['격차', 'Khoảng cách chênh lệch', 'Danh từ'],
  ]],
  [24, 'Buổi 24: Cơ cấu gia đình hiện đại & Hộ độc thân (1인 가구)', 'Gia đình hiện đại', [
    ['독립하다', 'Ra ở riêng, sống độc lập', 'Động từ'],
    ['맞벌이', 'Hai vợ chồng cùng đi làm', 'Danh từ'],
    ['육아', 'Chăm sóc nuôi dạy con nhỏ', 'Danh từ'],
    ['세대', 'Thế hệ', 'Danh từ'],
    ['소통하다', 'Giao tiếp, thấu hiểu lẫn nhau', 'Động từ'],
    ['갈등', 'Mâu thuẫn, xung đột', 'Danh từ'],
    ['화목하다', 'Hòa thuận, êm ấm', 'Tính từ'],
    ['책임감', 'Tinh thần trách nhiệm', 'Danh từ'],
  ]],
  [25, 'Buổi 25: Giao thông thông minh & Đô thị tương lai', 'Giao thông thông minh', [
    ['자율주행', 'Xe tự lái (Autonomous driving)', 'Danh từ'],
    ['전기차', 'Xe ô tô điện', 'Danh từ'],
    ['공유자전거', 'Xe đạp công cộng chia sẻ', 'Danh từ'],
    ['내비게이션', 'Hệ thống dẫn đường GPS', 'Danh từ'],
    ['혼잡하다', 'Đông đúc, tắc nghẽn', 'Tính từ'],
    ['우회하다', 'Đi đường vòng tránh tắc', 'Động từ'],
    ['노선', 'Tuyến đường (tàu/xe)', 'Danh từ'],
    ['접근성', 'Khả năng tiếp cận thuận tiện', 'Danh từ'],
  ]],
  [26, 'Buổi 26: Khởi nghiệp & Ý tưởng kinh doanh trẻ', 'Khởi nghiệp', [
    ['창업하다', 'Khởi nghiệp, thành lập công ty', 'Động từ'],
    ['스타트업', 'Doanh nghiệp khởi nghiệp (Startup)', 'Danh từ'],
    ['투자하다', 'Đầu tư', 'Động từ'],
    ['수익', 'Lợi nhuận, doanh thu', 'Danh từ'],
    ['경영하다', 'Quản trị, điều hành kinh doanh', 'Động từ'],
    ['전략', 'Chiến lược', 'Danh từ'],
    ['경쟁력', 'Năng lực cạnh tranh', 'Danh từ'],
    ['실패하다', 'Thất bại', 'Động từ'],
  ]],
  [27, 'Buổi 27: Văn học, Sách và Văn hóa đọc hiện đại', 'Văn hóa đọc', [
    ['문학', 'Văn học', 'Danh từ'],
    ['소설', 'Tiểu thuyết', 'Danh từ'],
    ['수필', 'Tùy bút, tản văn', 'Danh từ'],
    ['전자책', 'Sách điện tử (E-book)', 'Danh từ'],
    ['작가', 'Tác giả, nhà văn', 'Danh từ'],
    ['출판하다', 'Xuất bản', 'Động từ'],
    ['베스트셀러', 'Sách bán chạy nhất', 'Danh từ'],
    ['독자', 'Độc giả, người đọc', 'Danh từ'],
  ]],
  [28, 'Buổi 28: Nghệ thuật, Triển lãm & Kiến trúc', 'Nghệ thuật & Triển lãm', [
    ['전시회', 'Buổi triển lãm', 'Danh từ'],
    ['작품', 'Tác phẩm nghệ thuật', 'Danh từ'],
    ['감상하다', 'Thưởng thức, cảm thụ', 'Động từ'],
    ['조각', 'Điêu khắc', 'Danh từ'],
    ['회화작품', 'Tác phẩm hội họa', 'Danh từ'],
    ['건축', 'Kiến trúc', 'Danh từ'],
    ['예술가', 'Nghệ sĩ', 'Danh từ'],
    ['독창적', 'Độc đáo, sáng tạo riêng', 'Danh từ'],
  ]],
  [29, 'Buổi 29: Lịch sử Hàn Quốc qua các triều đại', 'Lịch sử Hàn Quốc', [
    ['역사', 'Lịch sử', 'Danh từ'],
    ['왕조', 'Triều đại quân chủ', 'Danh từ'],
    ['유물', 'Di vật cổ', 'Danh từ'],
    ['기록', 'Ghi chép lịch sử, kỷ lục', 'Danh từ'],
    ['발견하다', 'Phát hiện, khai quật', 'Động từ'],
    ['독립운동', 'Phong trào độc lập dân tộc', 'Danh từ'],
    ['상징하다', 'Tượng trưng cho', 'Động từ'],
    ['자부심', 'Niềm tự hào', 'Danh từ'],
  ]],
  [30, 'Buổi 30: Ôn tập & Cụm từ nối lập luận cụm bài 21–29', 'Ôn tập cụm 3 (TC1)', [
    ['따라서', 'Do đó, vì vậy', 'Liên từ'],
    ['반면에', 'Ngược lại, mặt khác', 'Liên từ'],
    ['게다가', 'Hơn nữa, thêm vào đó', 'Liên từ'],
    ['그럼에도', 'Mặc dù vậy', 'Liên từ'],
    ['즉', 'Tức là, nói cách khác', 'Liên từ'],
    ['오히려', 'Trái lại, ngược lại', 'Phó từ'],
    ['비록', 'Cho dù, dẫu cho', 'Phó từ'],
    ['마치', 'Giống như là', 'Phó từ'],
  ]],
  [31, 'Buổi 31: Xã hội đa văn hóa & Giao tiếp liên văn hóa', 'Xã hội đa văn hóa', [
    ['다문화', 'Đa văn hóa', 'Danh từ'],
    ['외국인', 'Người nước ngoài', 'Danh từ'],
    ['이민자', 'Người nhập cư', 'Danh từ'],
    ['편견', 'Định kiến, thành kiến', 'Danh từ'],
    ['차별하다', 'Phân biệt đối xử', 'Động từ'],
    ['존중하다', 'Tôn trọng', 'Động từ'],
    ['공존하다', 'Chung sống hòa bình', 'Động từ'],
    ['다양성', 'Sự đa dạng', 'Danh từ'],
  ]],
  [32, 'Buổi 32: Già hóa dân số & Tỷ lệ sinh thấp', 'Dân số & Xã hội', [
    ['고령화', 'Sự già hóa dân số', 'Danh từ'],
    ['저출산', 'Tỷ lệ sinh thấp', 'Danh từ'],
    ['노인', 'Người cao tuổi', 'Danh từ'],
    ['청년', 'Thanh niên, giới trẻ', 'Danh từ'],
    ['연금', 'Lương hưu', 'Danh từ'],
    ['돌봄', 'Sự chăm sóc (người già/trẻ em)', 'Danh từ'],
    ['지원금', 'Tiền trợ cấp, hỗ trợ', 'Danh từ'],
    ['대책', 'Đối sách, giải pháp', 'Danh từ'],
  ]],
  [33, 'Buổi 33: Pháp luật cơ bản & Quyền lợi công dân', 'Pháp luật cơ bản', [
    ['법률', 'Pháp luật', 'Danh từ'],
    ['권리', 'Quyền lợi', 'Danh từ'],
    ['의무', 'Nghĩa vụ', 'Danh từ'],
    ['위반하다', 'Vi phạm', 'Động từ'],
    ['벌금', 'Tiền phạt', 'Danh từ'],
    ['재판', 'Phiên tòa xét xử', 'Danh từ'],
    ['증거', 'Bằng chứng, chứng cứ', 'Danh từ'],
    ['공정하다', 'Công bằng, công minh', 'Tính từ'],
  ]],
  [34, 'Buổi 34: Thiên tai, Phòng chống dịch bệnh & An toàn cộng đồng', 'An toàn cộng đồng', [
    ['재난', 'Thiên tai, thảm họa', 'Danh từ'],
    ['홍수', 'Lũ lụt', 'Danh từ'],
    ['가뭄', 'Hạn hán', 'Danh từ'],
    ['전염병', 'Dịch bệnh truyền nhiễm', 'Danh từ'],
    ['방역', 'Phòng dịch', 'Danh từ'],
    ['대비하다', 'Chuẩn bị ứng phó trước', 'Động từ'],
    ['경보', 'Cảnh báo khẩn cấp', 'Danh từ'],
    ['복구하다', 'Khôi phục, khắc phục hậu quả', 'Động từ'],
  ]],
  [35, 'Buổi 35: Khoa học đời sống & Vũ trụ', 'Khoa học & Vũ trụ', [
    ['과학', 'Khoa học', 'Danh từ'],
    ['우주', 'Vũ trụ', 'Danh từ'],
    ['위성', 'Vệ tinh', 'Danh từ'],
    ['실험하다', 'Tiến hành thí nghiệm', 'Động từ'],
    ['관측하다', 'Quan sát, theo dõi (thiên văn)', 'Động từ'],
    ['발명하다', 'Phát minh', 'Động từ'],
    ['원리', 'Nguyên lý', 'Danh từ'],
    ['현상', 'Hiện tượng', 'Danh từ'],
  ]],
  [36, 'Buổi 36: Nông nghiệp hiện đại & Thực phẩm hữu cơ', 'Thực phẩm hữu cơ', [
    ['유기농', 'Hữu cơ (Organic)', 'Danh từ'],
    ['농산물', 'Nông sản', 'Danh từ'],
    ['재배하다', 'Canh tác, trồng trọt', 'Động từ'],
    ['수확하다', 'Thu hoạch', 'Động từ'],
    ['신선하다', 'Tươi ngon, tươi mới', 'Tính từ'],
    ['유통기한', 'Hạn sử dụng sản phẩm', 'Danh từ'],
    ['첨가물', 'Chất phụ gia thực phẩm', 'Danh từ'],
    ['원산지', 'Xuất xứ nguồn gốc', 'Danh từ'],
  ]],
  [37, 'Buổi 37: Du lịch bền vững & Trải nghiệm địa phương', 'Du lịch bền vững', [
    ['생태관광', 'Du lịch sinh thái', 'Danh từ'],
    ['현지인', 'Người dân địa phương', 'Danh từ'],
    ['특산물', 'Đặc sản địa phương', 'Danh từ'],
    ['명소', 'Danh lam thắng cảnh', 'Danh từ'],
    ['여유롭다', 'Thong thả, thư thái', 'Tính từ'],
    ['추억', 'Kỷ niệm đẹp', 'Danh từ'],
    ['숙박업소', 'Cơ sở lưu trú', 'Danh từ'],
    ['가이드', 'Hướng dẫn viên du lịch', 'Danh từ'],
  ]],
  [38, 'Buổi 38: Thể thao chuyên nghiệp & Tinh thần đồng đội', 'Thể thao chuyên nghiệp', [
    ['경기', 'Trận đấu, cuộc thi đấu', 'Danh từ'],
    ['선수', 'Vận động viên, cầu thủ', 'Danh từ'],
    ['우승하다', 'Giành chức vô địch', 'Động từ'],
    ['결승전', 'Trận chung kết', 'Danh từ'],
    ['심판', 'Trọng tài', 'Danh từ'],
    ['반칙', 'Phạm lỗi trong thi đấu', 'Danh từ'],
    ['팀워크', 'Tinh thần đồng đội', 'Danh từ'],
    ['열정', 'Đam mê, nhiệt huyết', 'Danh từ'],
  ]],
  [39, 'Buổi 39: Hoạt động thiện nguyện & Trách nhiệm xã hội', 'Thiện nguyện xã hội', [
    ['기부하다', 'Quyên góp, ủng hộ từ thiện', 'Động từ'],
    ['후원하다', 'Tài trợ, bảo trợ', 'Động từ'],
    ['나눔', 'Sự sẻ chia', 'Danh từ'],
    ['소외계층', 'Nhóm người yếu thế trong xã hội', 'Danh từ'],
    ['공동체', 'Cộng đồng', 'Danh từ'],
    ['캠페인', 'Chiến dịch cộng đồng', 'Danh từ'],
    ['참여하다', 'Tham gia đóng góp', 'Động từ'],
    ['보람', 'Ý nghĩa, niềm tự hào khi làm việc tốt', 'Danh từ'],
  ]],
  [40, 'Buổi 40: Ôn tập & Tục ngữ, Quán dụng ngữ sơ-trung cấp (Phần 1)', 'Quán dụng ngữ (P1)', [
    ['발이 넓다', 'Quan hệ rộng rãi', 'Biểu hiện'],
    ['손이 크다', 'Hào phóng, làm gì cũng dư dả', 'Biểu hiện'],
    ['눈이 높다', 'Kén chọn, tiêu chuẩn cao', 'Biểu hiện'],
    ['귀가 얇다', 'Nhẹ dạ cả tin', 'Biểu hiện'],
    ['입이 무겁다', 'Kín miệng, biết giữ bí mật', 'Biểu hiện'],
    ['입이 가볍다', 'Hay buôn chuyện, không giữ mồm giữ miệng', 'Biểu hiện'],
    ['마음이 넓다', 'Rộng lượng, bao dung', 'Biểu hiện'],
    ['코가 높다', 'Kiêu ngạo, tự cao', 'Biểu hiện'],
  ]],
  [41, 'Buổi 41: Kỹ năng thuyết trình & Trình bày ý kiến', 'Kỹ năng thuyết trình', [
    ['발표자료', 'Tài liệu thuyết trình', 'Danh từ'],
    ['요점', 'Điểm trọng tâm, ý chính', 'Danh từ'],
    ['근거', 'Căn cứ, cơ sở lập luận', 'Danh từ'],
    ['예시', 'Ví dụ minh họa', 'Danh từ'],
    ['청중', 'Khán giả, thính giả', 'Danh từ'],
    ['질의응답', 'Phần hỏi đáp (Q&A)', 'Danh từ'],
    ['명확하다', 'Rõ ràng, mạch lạc', 'Tính từ'],
    ['결론', 'Kết luận', 'Danh từ'],
  ]],
  [42, 'Buổi 42: Kỹ năng thương lượng & Giải quyết mâu thuẫn', 'Thương lượng & Hòa giải', [
    ['협상하다', 'Đàm phán, thương lượng', 'Động từ'],
    ['타협하다', 'Thỏa hiệp, nhượng bộ đôi bên', 'Động từ'],
    ['양보하다', 'Nhượng bộ', 'Động từ'],
    ['입장', 'Lập trường, vị thế', 'Danh từ'],
    ['오해하다', 'Hiểu lầm', 'Động từ'],
    ['사과하다', 'Xin lỗi chính thức', 'Động từ'],
    ['화해하다', 'Hòa giải, làm lành', 'Động từ'],
    ['합의하다', 'Đạt được thỏa thuận chung', 'Động từ'],
  ]],
  [43, 'Buổi 43: Tài chính cá nhân, Tiết kiệm & Đầu tư cơ bản', 'Tài chính cá nhân', [
    ['재테크', 'Quản lý và sinh lời tài chính', 'Danh từ'],
    ['주식', 'Cổ phiếu', 'Danh từ'],
    ['예금', 'Tiền gửi tiết kiệm có kỳ hạn', 'Danh từ'],
    ['금리', 'Lãi suất', 'Danh từ'],
    ['환율', 'Tỷ giá hối đoái', 'Danh từ'],
    ['자산', 'Tài sản', 'Danh từ'],
    ['위험성', 'Tính rủi ro', 'Danh từ'],
    ['안정적', 'Ổn định, an toàn', 'Danh từ'],
  ]],
  [44, 'Buổi 44: Văn hóa cà phê, Trà đạo & Không gian sáng tạo', 'Không gian sáng tạo', [
    ['원두', 'Hạt cà phê rang', 'Danh từ'],
    ['분위기', 'Không khí, bầu không gian', 'Danh từ'],
    ['인테리어', 'Thiết kế nội thất', 'Danh từ'],
    ['다도', 'Trà đạo', 'Danh từ'],
    ['향기', 'Hương thơm', 'Danh từ'],
    ['여유', 'Sự thư thả, nhàn nhã', 'Danh từ'],
    ['집중도', 'Mức độ tập trung', 'Danh từ'],
    ['대화하다', 'Trò chuyện, đối thoại', 'Động từ'],
  ]],
  [45, 'Buổi 45: Thời trang bền vững & Phong cách sống tối giản', 'Lối sống tối giản', [
    ['미니멀리즘', 'Chủ nghĩa tối giản', 'Danh từ'],
    ['중고거래', 'Mua bán đồ cũ đã qua sử dụng', 'Danh từ'],
    ['비우다', 'Làm trống, lược bỏ bớt', 'Động từ'],
    ['개성', 'Cá tính riêng', 'Danh từ'],
    ['실용성', 'Tính ứng dụng thực tế', 'Danh từ'],
    ['유지비', 'Chi phí duy trì', 'Danh từ'],
    ['단순하다', 'Đơn giản, mộc mạc', 'Tính từ'],
    ['만족하다', 'Hài lòng, thỏa mãn', 'Động từ'],
  ]],
  [46, 'Buổi 46: Sức khỏe mắt, Cột sống & Bệnh văn phòng', 'Bệnh văn phòng', [
    ['거북목', 'Hội chứng cổ rùa (đau cổ vai gáy)', 'Danh từ'],
    ['안구건조증', 'Hội chứng khô mắt', 'Danh từ'],
    ['자세', 'Tư thế ngồi/đứng', 'Danh từ'],
    ['피로', 'Sự mệt mỏi tích tụ', 'Danh từ'],
    ['예방법', 'Cách phòng tránh', 'Danh từ'],
    ['마사지', 'Mát-xa thư giãn', 'Danh từ'],
    ['휴식시간', 'Thời gian giải lao', 'Danh từ'],
    ['개선하다', 'Cải thiện', 'Động từ'],
  ]],
  [47, 'Buổi 47: Ẩm thực lên men & Khoa học dinh dưỡng Hàn Quốc', 'Ẩm thực lên men', [
    ['발효', 'Quá trình lên men', 'Danh từ'],
    ['된장', 'Tương đậu lên men (Doenjang)', 'Danh từ'],
    ['젓갈', 'Mắm hải sản muối Hàn Quốc', 'Danh từ'],
    ['유산균', 'Lợi khuẩn axit lactic', 'Danh từ'],
    ['보관법', 'Cách bảo quản', 'Danh từ'],
    ['제조하다', 'Chế biến, sản xuất', 'Động từ'],
    ['풍부하다', 'Phong phú, dồi dào', 'Tính từ'],
    ['건강식', 'Món ăn tốt cho sức khỏe', 'Danh từ'],
  ]],
  [48, 'Buổi 48: Ngôn ngữ giới trẻ & Từ viết tắt trong tiếng Hàn', 'Ngôn ngữ hiện đại', [
    ['신조어', 'Từ mới xuất hiện', 'Danh từ'],
    ['줄임말', 'Từ viết tắt', 'Danh từ'],
    ['표준어', 'Ngôn ngữ chuẩn quốc gia', 'Danh từ'],
    ['사투리', 'Tiếng địa phương, phương ngữ', 'Danh từ'],
    ['외래어', 'Từ ngoại lai', 'Danh từ'],
    ['의사소통', 'Giao tiếp truyền đạt ý hiểu', 'Danh từ'],
    ['표현력', 'Khả năng diễn đạt', 'Danh từ'],
    ['적절하다', 'Thích hợp, phù hợp ngữ cảnh', 'Tính từ'],
  ]],
  [49, 'Buổi 49: Quyền tác giả, Sáng chế & Đạo đức nghiên cứu', 'Đạo đức nghiên cứu', [
    ['연구하다', 'Nghiên cứu', 'Động từ'],
    ['논문', 'Luận văn, bài báo khoa học', 'Danh từ'],
    ['인용하다', 'Trích dẫn nguồn', 'Động từ'],
    ['표절', 'Đạo văn', 'Danh từ'],
    ['출처', 'Nguồn gốc trích dẫn', 'Danh từ'],
    ['특허', 'Bằng sáng chế', 'Danh từ'],
    ['윤리', 'Đạo đức nghề nghiệp/xã hội', 'Danh từ'],
    ['정직하다', 'Trung thực, ngay thẳng', 'Tính từ'],
  ]],
  [50, 'Buổi 50: Ôn tập & Tục ngữ, Quán dụng ngữ trung cấp (Phần 2)', 'Quán dụng ngữ (P2)', [
    ['식은 죽 먹기', 'Dễ như ăn cháo', 'Biểu hiện'],
    ['눈 감아 주다', 'Nhắm mắt làm ngơ, bỏ qua cho', 'Biểu hiện'],
    ['손을 떼다', 'Rút tay ra, ngừng tham gia', 'Biểu hiện'],
    ['발목을 잡다', 'Cản trở, níu chân', 'Biểu hiện'],
    ['가슴이 뭉클하다', 'Xúc động nghẹn ngào', 'Biểu hiện'],
    ['속이 타다', 'Ruột gan như lửa đốt, lo lắng', 'Biểu hiện'],
    ['머리를 식히다', 'Thư giãn đầu óc', 'Biểu hiện'],
    ['어깨가 무겁다', 'Cảm thấy nặng gánh trách nhiệm', 'Biểu hiện'],
  ]],
  [51, 'Buổi 51: Đọc hiểu văn bản quảng cáo & Biểu ngữ TOPIK II', 'Đọc hiểu quảng cáo TOPIK II', [
    ['할인율', 'Tỷ lệ phần trăm giảm giá', 'Danh từ'],
    ['혜택', 'Ưu đãi, quyền lợi đặc biệt', 'Danh từ'],
    ['선착순', 'Theo thứ tự đăng ký trước', 'Danh từ'],
    ['증정하다', 'Tặng kèm miễn phí', 'Động từ'],
    ['대상자', 'Đối tượng áp dụng', 'Danh từ'],
    ['유의하다', 'Lưu ý, chú trọng', 'Động từ'],
    ['모집하다', 'Tuyển chọn, chiêu sinh', 'Động từ'],
    ['일시', 'Ngày giờ cụ thể', 'Danh từ'],
  ]],
  [52, 'Buổi 52: Chiến lược làm bài Nghe hiểu TOPIK II (Câu 1–20)', 'Nghe hiểu TOPIK II', [
    ['대화문', 'Đoạn hội thoại', 'Danh từ'],
    ['의도', 'Ý định, mục đích nói', 'Danh từ'],
    ['태도', 'Thái độ của người nói', 'Danh từ'],
    ['행동', 'Hành động tiếp theo', 'Danh từ'],
    ['핵심어', 'Từ khóa trọng tâm', 'Danh từ'],
    ['추론하다', 'Suy luận', 'Động từ'],
    ['일치하다', 'Trùng khớp, nhất quán', 'Động từ'],
    ['파악하다', 'Nắm bắt rõ', 'Động từ'],
  ]],
  [53, 'Buổi 53: Chiến lược làm bài Đọc hiểu TOPIK II (Sắp xếp & Điền từ)', 'Đọc hiểu TOPIK II', [
    ['문맥', 'Ngữ cảnh đoạn văn', 'Danh từ'],
    ['접속사', 'Từ nối, liên từ', 'Danh từ'],
    ['지시어', 'Từ chỉ định (이/그/저)', 'Danh từ'],
    ['앞문장', 'Câu đứng trước', 'Danh từ'],
    ['뒷문장', 'Câu đứng sau', 'Danh từ'],
    ['흐름', 'Mạch văn, dòng chảy nội dung', 'Danh từ'],
    ['생략하다', 'Lược bỏ, tỉnh lược', 'Động từ'],
    ['연결되다', 'Được kết nối mạch lạc', 'Động từ'],
  ]],
  [54, 'Buổi 54: Luyện viết đoạn văn ngắn (Câu 53 TOPIK II — Phân tích biểu đồ)', 'Viết câu 53 TOPIK II', [
    ['조사결과', 'Kết quả khảo sát', 'Danh từ'],
    ['나타나다', 'Cho thấy, xuất hiện (số liệu)', 'Động từ'],
    ['상승하다', 'Tăng lên rõ rệt', 'Động từ'],
    ['하락하다', 'Giảm xuống rõ rệt', 'Động từ'],
    ['원인분석', 'Phân tích nguyên nhân', 'Danh từ'],
    ['전망하다', 'Dự báo, triển vọng', 'Động từ'],
    ['급증하다', 'Tăng vọt đột ngột', 'Động từ'],
    ['완만하다', 'Từ từ, thoải (đường biểu đồ)', 'Tính từ'],
  ]],
  [55, 'Buổi 55: Thi thử tổng hợp cuối chặng Trung cấp 1 (TOPIK II Cấp 3)', 'Tổng ôn Trung cấp 1', [
    ['모의고사', 'Đề thi thử', 'Danh từ'],
    ['시간배분', 'Phân bổ thời gian làm bài', 'Danh từ'],
    ['오답노트', 'Sổ ghi chép câu làm sai', 'Danh từ'],
    ['취약점', 'Điểm yếu cần khắc phục', 'Danh từ'],
    ['정확성', 'Độ chính xác', 'Danh từ'],
    ['응시하다', 'Dự thi, tham gia kỳ thi', 'Động từ'],
    ['등급', 'Cấp bậc (Cấp 1–6 TOPIK)', 'Danh từ'],
    ['성취감', 'Cảm giác thành tựu', 'Danh từ'],
  ]],
]

function sqlN(str) {
  return `N'${String(str ?? '').replace(/'/g, "''")}'`
}

function runSqlJson(query) {
  const tmp = path.join(os.tmpdir(), `hango_tc1_q_${Date.now()}_${Math.random().toString(36).slice(2)}.sql`)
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
  const tmp = path.join(os.tmpdir(), `hango_tc1_exec_${Date.now()}.sql`)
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
  const prevRows = runSqlJson(`
    SELECT DISTINCT v.KoreanWord
    FROM dbo.LessonVocabulary lv
    INNER JOIN dbo.Lessons ls ON ls.LessonId = lv.LessonId AND ls.Status = 'Published'
    INNER JOIN dbo.Vocabulary v ON v.VocabId = lv.VocabId
    WHERE ls.LevelId IN (2, 3)
    FOR JSON PATH;
  `)
  const prevWords = new Set(prevRows.map((r) => String(r.KoreanWord || '').trim()))

  if (TRUNGCAP1_CURRICULUM.length !== 55) {
    throw new Error(`Expected 55 lessons, got ${TRUNGCAP1_CURRICULUM.length}`)
  }
  const titleSet = new Set()
  const wordSet = new Map()
  const errors = []

  for (const [num, title, , words] of TRUNGCAP1_CURRICULUM) {
    if (titleSet.has(title)) errors.push(`Duplicate title: ${title}`)
    titleSet.add(title)
    if (words.length !== 8) errors.push(`Lesson ${num} has ${words.length} words`)
    for (const [ko] of words) {
      const k = ko.trim()
      if (wordSet.has(k)) errors.push(`Dup in TC1: "${k}" (B${num} & B${wordSet.get(k)})`)
      if (prevWords.has(k)) errors.push(`Overlap with SC1/SC2: "${k}" (B${num})`)
      wordSet.set(k, num)
    }
  }
  if (errors.length > 0) {
    throw new Error('Validation failed:\n  - ' + errors.join('\n  - '))
  }
  console.log(`Validated Trung cấp 1: 55 unique lessons, 440 unique words (0 dup in TC1, 0 overlap with SC1/SC2)!`)

  const lessons = runSqlJson(`
    SELECT LessonId, LessonNumber, Title
    FROM dbo.Lessons
    WHERE LevelId = 4 AND Status = 'Published'
    ORDER BY LessonNumber, LessonId
    FOR JSON PATH;
  `)
  const lessonByNum = new Map()
  for (const ls of lessons) lessonByNum.set(ls.LessonNumber, ls)
  console.log(`Loaded ${lessons.length} published Trung cấp 1 lessons from SQL Server.`)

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

  for (const [lessonNum, title, topicName, words] of TRUNGCAP1_CURRICULUM) {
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
            `TopikLevel = N'TOPIK II', ` +
            `TopicName = ${sqlN(topicName)}, ` +
            `Status = 'Published', ` +
            (needEx ? `ExampleSentenceKo = ${sqlN(ex.ko)}, ExampleSentenceVi = ${sqlN(ex.vi)}, ` : '') +
            `UpdatedAt = SYSDATETIME() ` +
            `WHERE VocabId = ${existing.VocabId};`,
        )
      } else {
        insertedCount++
        const code = `TC1_L${String(lessonNum).padStart(2, '0')}_${idx + 1}`
        insertStatements.push(
          `IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE KoreanWord = ${sqlN(ko)}) ` +
            `INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, IsAiCompiled, NeedsExpertReview, Status, CreatedAt, UpdatedAt) ` +
            `VALUES (${sqlN(code)}, ${sqlN(ko)}, ${sqlN(roman)}, ${sqlN(vi)}, ${sqlN(pos)}, ${sqlN(ex.ko)}, ${sqlN(ex.vi)}, N'TOPIK II', ${sqlN(topicName)}, 0, 0, 'Published', SYSDATETIME(), SYSDATETIME());`,
        )
      }
    }
  }

  console.log(`Executing Step A: ${insertedCount} new vocabularies to insert, ${reusedCount} existing to reuse/polish, 55 lesson titles to update...`)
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

  for (const [lessonNum, , , words] of TRUNGCAP1_CURRICULUM) {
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

  console.log(`Executing Step B: Rebuilding ${totalLinks} clean LessonVocabulary links for 55 Trung cấp 1 lessons...`)
  execSqlFile(`BEGIN TRAN;\n${linkStatements.join('\n')}\nCOMMIT TRAN;\n`)
  console.log('DONE! Trung cấp 1 flashcards and lesson titles have been 100% deduplicated.')
}

main().catch((err) => {
  console.error('FAILED:', err.message || err)
  process.exit(1)
})
