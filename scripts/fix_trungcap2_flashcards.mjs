import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

// ============================================================================
// Bộ dữ liệu chuẩn hóa 55 buổi học Trung cấp 2 (LevelId = 5 - TOPIK II Cấp 4)
// - 55 tiêu đề buổi học riêng biệt, không trùng lặp chủ đề
// - 55 x 8 = 440 từ vựng TOPIK II (Cấp 4) độc nhất:
//     * 0 từ trùng trong cùng 1 buổi
//     * 0 từ trùng giữa 55 buổi của Trung cấp 2
//     * 0 từ trùng với 1.440 từ của Sơ cấp 1-2 & Trung cấp 1 (LevelId IN (2,3,4))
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
      ko: `전문가들은 ${stem}하는 방안을 적극 검토하고 있습니다.`,
      vi: `Các chuyên gia đang tích cực xem xét phương án ${shortVi.toLowerCase()}.`,
    }
  }
  if (pos === 'Tính từ' && ko.endsWith('하다')) {
    const stem = ko.slice(0, -2)
    return {
      ko: `이번 보고서의 내용은 매우 ${stem}하다고 평가받았습니다.`,
      vi: `Nội dung báo cáo lần này được đánh giá là rất ${shortVi.toLowerCase()}.`,
    }
  }
  if (pos === 'Động từ' || pos === 'Tính từ') {
    return {
      ko: `토픽 4급 이상의 논설문에서 '${ko}' 표현이 핵심적으로 쓰입니다.`,
      vi: `Trong bài nghị luận TOPIK cấp 4 trở lên, biểu hiện '${ko}' (${shortVi}) được dùng rất trọng tâm.`,
    }
  }
  if (pos === 'Phó từ' || pos === 'Liên từ') {
    return {
      ko: `논리적인 글을 작성할 때 '${ko}'를 적절히 배치해야 합니다.`,
      vi: `Khi viết bài nghị luận logic, cần bố trí '${ko}' (${shortVi}) hợp lý.`,
    }
  }
  const b = hasBatchim(ko)
  const obj = b ? '을' : '를'
  const subj = b ? '이' : '가'
  const templates = [
    { ko: `최근 연구 보고서에서 ${ko}의 중요성이 강조되었습니다.`, vi: `Trong báo cáo nghiên cứu gần đây, tầm quan trọng của ${shortVi.toLowerCase()} (${ko}) đã được nhấn mạnh.` },
    { ko: `사회 전반에 걸쳐 ${ko}${subj} 미치는 영향이 커지고 있습니다.`, vi: `Tác động của ${shortVi.toLowerCase()} (${ko}) đối với toàn xã hội đang ngày càng lớn.` },
    { ko: `우리는 ${ko}${obj} 바탕으로 장기적인 해결책을 모색해야 합니다.`, vi: `Chúng ta cần tìm kiếm giải pháp dài hạn dựa trên ${shortVi.toLowerCase()} (${ko}).` },
    { ko: `언론에서는 ${ko}에 관한 심층 보도를 연이어 내놓고 있습니다.`, vi: `Báo chí liên tiếp đưa ra các bản tin chuyên sâu về ${shortVi.toLowerCase()} (${ko}).` },
  ]
  return templates[idx % templates.length]
}

// 55 buổi học Trung cấp 2 — mỗi phần tử: [lessonNumber, title, topicName, [[ko, vi, pos], ...8 từ]]
const TRUNGCAP2_CURRICULUM = [
  [1, 'Bài 1: Phân tích xu hướng tiêu dùng & Biểu đồ (소비 변화와 그래프 분석)', 'Phân tích xu hướng', [
    ['경제지표', 'Chỉ số kinh tế', 'Danh từ'],
    ['성장률', 'Tỷ lệ tăng trưởng', 'Danh từ'],
    ['급감하다', 'Giảm mạnh đột ngột', 'Động từ'],
    ['비중', 'Tỷ trọng', 'Danh từ'],
    ['수치', 'Con số thống kê', 'Danh từ'],
    ['변동하다', 'Biến động, dao động', 'Động từ'],
    ['동향', 'Động thái, xu hướng', 'Danh từ'],
    ['예측하다', 'Dự đoán, dự báo', 'Động từ'],
  ]],
  [2, 'Buổi 2: Xã hội hộ gia đình 1 người & Lối sống đô thị', 'Xã hội 1 người', [
    ['독신', 'Độc thân', 'Danh từ'],
    ['고독감', 'Cảm giác cô độc', 'Danh từ'],
    ['소형주택', 'Nhà ở diện tích nhỏ', 'Danh từ'],
    ['간편식', 'Thực phẩm chế biến sẵn tiện lợi', 'Danh từ'],
    ['자취생', 'Sinh viên/người sống tự lập thuê trọ', 'Danh từ'],
    ['소외감', 'Cảm giác bị tách biệt, lạc lõng', 'Danh từ'],
    ['유대감', 'Sự gắn kết tình cảm', 'Danh từ'],
    ['자율성', 'Tính tự chủ', 'Danh từ'],
  ]],
  [3, 'Buổi 3: Thị trường việc làm & Biến đổi cơ cấu nghề nghiệp', 'Thị trường lao động', [
    ['구직자', 'Người tìm việc', 'Danh từ'],
    ['실업률', 'Tỷ lệ thất nghiệp', 'Danh từ'],
    ['정규직', 'Nhân viên chính thức toàn thời gian', 'Danh từ'],
    ['비정규직', 'Nhân viên hợp đồng/không chính thức', 'Danh từ'],
    ['인력', 'Nguồn nhân lực', 'Danh từ'],
    ['숙련되다', 'Thành thạo, lành nghề', 'Động từ'],
    ['고용하다', 'Tuyển dụng, thuê mướn lao động', 'Động từ'],
    ['임금', 'Tiền lương, tiền công', 'Danh từ'],
  ]],
  [4, 'Buổi 4: Truyền thông đại chúng, Tin giả & Kiến thức truyền thông', 'Truyền thông đại chúng', [
    ['매체', 'Phương tiện truyền thông', 'Danh từ'],
    ['가짜뉴스', 'Tin giả (Fake news)', 'Danh từ'],
    ['왜곡하다', 'Bóp méo, xuyên tạc sự thật', 'Động từ'],
    ['검증하다', 'Kiểm chứng, xác minh', 'Động từ'],
    ['편향되다', 'Thiên lệch, phiến diện', 'Động từ'],
    ['시청률', 'Tỷ suất người xem (Rating)', 'Danh từ'],
    ['공정성', 'Tính công bằng, khách quan', 'Danh từ'],
    ['정보력', 'Năng lực tiếp nhận & xử lý thông tin', 'Danh từ'],
  ]],
  [5, 'Buổi 5: Y học hiện đại & Công nghệ chăm sóc sức khỏe', 'Y tế hiện đại', [
    ['의료진', 'Đội ngũ y bác sĩ', 'Danh từ'],
    ['수술', 'Ca phẫu thuật', 'Danh từ'],
    ['진단하다', 'Chẩn đoán bệnh', 'Động từ'],
    ['원격진료', 'Khám chữa bệnh từ xa', 'Danh từ'],
    ['신약', 'Thuốc mới phát triển', 'Danh từ'],
    ['임상시험', 'Thử nghiệm lâm sàng', 'Danh từ'],
    ['부작용', 'Tác dụng phụ', 'Danh từ'],
    ['완치되다', 'Khỏi bệnh hoàn toàn', 'Động từ'],
  ]],
  [6, 'Buổi 6: Du lịch thông minh & Kinh tế chia sẻ', 'Kinh tế chia sẻ', [
    ['공유경제', 'Kinh tế chia sẻ', 'Danh từ'],
    ['숙박공유', 'Dịch vụ chia sẻ chỗ ở (Airbnb...)', 'Danh từ'],
    ['대여하다', 'Cho thuê, mượn dùng tạm', 'Động từ'],
    ['활용도', 'Mức độ tận dụng', 'Danh từ'],
    ['수요', 'Nhu cầu thị trường', 'Danh từ'],
    ['공급', 'Nguồn cung ứng', 'Danh từ'],
    ['거래량', 'Khối lượng giao dịch', 'Danh từ'],
    ['활성화되다', 'Được thúc đẩy sôi động', 'Động từ'],
  ]],
  [7, 'Buổi 7: So sánh quan điểm, Phản biện & Tranh luận', 'Tranh luận & Phản biện', [
    ['관점', 'Quan điểm, góc nhìn', 'Danh từ'],
    ['시각', 'Góc độ nhìn nhận', 'Danh từ'],
    ['반박하다', 'Phản bác lại ý kiến', 'Động từ'],
    ['비판하다', 'Phê phán, chỉ trích', 'Động từ'],
    ['옹호하다', 'Bênh vực, ủng hộ lập trường', 'Động từ'],
    ['논리적', 'Có tính logic, chặt chẽ', 'Danh từ'],
    ['타당하다', 'Hợp lý, xác đáng', 'Tính từ'],
    ['쟁점', 'Điểm tranh cãi trọng tâm', 'Danh từ'],
  ]],
  [8, 'Buổi 8: Đọc hiểu chuyên sâu về Xã hội & Phúc lợi', 'Phúc lợi xã hội', [
    ['사회보장', 'An sinh xã hội', 'Danh từ'],
    ['취약계층', 'Tầng lớp dễ bị tổn thương', 'Danh từ'],
    ['빈부격차', 'Khoảng cách giàu nghèo', 'Danh từ'],
    ['형평성', 'Tính bình đẳng, công bằng', 'Danh từ'],
    ['세금', 'Thuế', 'Danh từ'],
    ['재정', 'Tài chính công, ngân sách', 'Danh từ'],
    ['수혜자', 'Người thụ hưởng chính sách', 'Danh từ'],
    ['확충하다', 'Mở rộng, bổ sung nguồn lực', 'Động từ'],
  ]],
  [9, 'Buổi 9: Kỹ năng viết câu 53 TOPIK II chuẩn 200–300 chữ', 'Viết câu 53 chuẩn mực', [
    ['도표', 'Bảng biểu, đồ thị', 'Danh từ'],
    ['항목', 'Hạng mục, mục tiêu chí', 'Danh từ'],
    ['순위', 'Thứ hạng', 'Danh từ'],
    ['상위권', 'Nhóm dẫn đầu (Top đầu)', 'Danh từ'],
    ['하위권', 'Nhóm xếp cuối', 'Danh từ'],
    ['격감하다', 'Sụt giảm mạnh', 'Động từ'],
    ['둔화되다', 'Chậm lại, chững lại', 'Động từ'],
    ['배경', 'Bối cảnh, nguyên do sâu xa', 'Danh từ'],
  ]],
  [10, 'Buổi 10: Ôn tập & Động từ lập luận cụm bài 1–9', 'Ôn tập cụm 1 (TC2)', [
    ['제시하다', 'Đưa ra, trình bày (giải pháp)', 'Động từ'],
    ['지적하다', 'Chỉ ra (vấn đề, thiếu sót)', 'Động từ'],
    ['입증하다', 'Chứng minh xác thực', 'Động từ'],
    ['초래하다', 'Gây ra, dẫn đến (hậu quả)', 'Động từ'],
    ['야기하다', 'Làm nảy sinh (vấn đề)', 'Động từ'],
    ['촉구하다', 'Kêu gọi, thúc giục', 'Động từ'],
    ['도출하다', 'Rút ra (kết luận)', 'Động từ'],
    ['수반하다', 'Đi kèm theo, kéo theo', 'Động từ'],
  ]],
  [11, 'Buổi 11: Kinh tế vĩ mô, Lạm phát & Giá cả thị trường', 'Kinh tế vĩ mô', [
    ['인플레이션', 'Lạm phát', 'Danh từ'],
    ['경기침체', 'Suy thoái kinh tế', 'Danh từ'],
    ['수출', 'Xuất khẩu', 'Danh từ'],
    ['수입품', 'Hàng hóa nhập khẩu', 'Danh từ'],
    ['무역', 'Thương mại quốc tế', 'Danh từ'],
    ['내수', 'Tiêu dùng nội địa', 'Danh từ'],
    ['부담감', 'Gánh nặng (tài chính/tâm lý)', 'Danh từ'],
    ['안정화', 'Sự bình ổn hóa', 'Danh từ'],
  ]],
  [12, 'Buổi 12: Giáo dục đại học & Chuyển đổi số trong trường học', 'Chuyển đổi số giáo dục', [
    ['에듀테크', 'Công nghệ giáo dục (EdTech)', 'Danh từ'],
    ['맞춤형', 'Cá nhân hóa theo nhu cầu', 'Danh từ'],
    ['평가방식', 'Phương thức đánh giá', 'Danh từ'],
    ['토론식', 'Hình thức thảo luận', 'Danh từ'],
    ['주입식', 'Kiểu dạy nhồi nhét thụ động', 'Danh từ'],
    ['사교육', 'Giáo dục tư nhân (học thêm)', 'Danh từ'],
    ['공교육', 'Giáo dục công lập', 'Danh từ'],
    ['학업성취', 'Thành tích học tập', 'Danh từ'],
  ]],
  [13, 'Buổi 13: Biến đổi khí hậu & Trung hòa các-bon (탄소중립)', 'Trung hòa các-bon', [
    ['탄소중립', 'Trung hòa các-bon (Net Zero)', 'Danh từ'],
    ['온실가스', 'Khí nhà kính', 'Danh từ'],
    ['재생에너지', 'Năng lượng tái tạo', 'Danh từ'],
    ['화석연료', 'Nhiên liệu hóa thạch', 'Danh từ'],
    ['이상기후', 'Thời tiết cực đoan bất thường', 'Danh từ'],
    ['해수면', 'Mực nước biển', 'Danh từ'],
    ['규제하다', 'Quản lý chặt, đặt quy định hạn chế', 'Động từ'],
    ['감축하다', 'Cắt giảm mạnh (khí thải)', 'Động từ'],
  ]],
  [14, 'Buổi 14: Tâm lý học hành vi & Thói quen quyết định', 'Tâm lý học hành vi', [
    ['무의식', 'Vô thức', 'Danh từ'],
    ['편향', 'Thiên kiến nhận thức', 'Danh từ'],
    ['동조하다', 'Hùa theo, đồng tình theo số đông', 'Động từ'],
    ['자극', 'Sự kích thích, tác động', 'Danh từ'],
    ['반응하다', 'Phản ứng lại', 'Động từ'],
    ['욕구', 'Nhu cầu, khát khao nội tại', 'Danh từ'],
    ['보상', 'Phần thưởng, sự đền đáp', 'Danh từ'],
    ['조절하다', 'Điều tiết, kiểm soát', 'Động từ'],
  ]],
  [15, 'Buổi 15: Công nghệ sinh học & Đạo đức khoa học', 'Công nghệ sinh học', [
    ['유전자', 'Gen di truyền', 'Danh từ'],
    ['생명공학', 'Công nghệ sinh học', 'Danh từ'],
    ['복제', 'Nhân bản vô tính', 'Danh từ'],
    ['줄기세포', 'Tế bào gốc', 'Danh từ'],
    ['난치병', 'Bệnh nan y khó chữa', 'Danh từ'],
    ['논란', 'Tranh cãi gay gắt', 'Danh từ'],
    ['남용하다', 'Lạm dụng', 'Động từ'],
    ['기준선', 'Đường chuẩn, giới hạn chuẩn', 'Danh từ'],
  ]],
  [16, 'Buổi 16: Dữ liệu lớn (Big Data) & Quyền riêng tư', 'Dữ liệu lớn & Bảo mật', [
    ['빅데이터', 'Dữ liệu lớn (Big Data)', 'Danh từ'],
    ['수집하다', 'Thu thập', 'Động từ'],
    ['가공하다', 'Xử lý, chế biến dữ liệu', 'Động từ'],
    ['사생활', 'Đời sống riêng tư', 'Danh từ'],
    ['침해하다', 'Xâm phạm (quyền riêng tư)', 'Động từ'],
    ['동의서', 'Giấy chấp thuận đồng ý', 'Danh từ'],
    ['암호화', 'Mã hóa bảo mật', 'Danh từ'],
    ['투명성', 'Tính minh bạch', 'Danh từ'],
  ]],
  [17, 'Buổi 17: Kiến trúc truyền thống & Quy hoạch không gian sống', 'Quy hoạch không gian', [
    ['조경', 'Cảnh quan kiến trúc', 'Danh từ'],
    ['배치하다', 'Bố trí, sắp đặt', 'Động từ'],
    ['통풍', 'Sự thông gió tự nhiên', 'Danh từ'],
    ['단열', 'Cách nhiệt', 'Danh từ'],
    ['친숙하다', 'Gần gũi, thân thuộc', 'Tính từ'],
    ['쾌적하다', 'Thoáng đãng, dễ chịu', 'Tính từ'],
    ['공동주택', 'Nhà ở tập thể, chung cư', 'Danh từ'],
    ['보행자', 'Người đi bộ', 'Danh từ'],
  ]],
  [18, 'Buổi 18: Văn hóa tiêu dùng đạo đức & Thương mại công bằng', 'Tiêu dùng đạo đức', [
    ['윤리적', 'Có đạo đức, chuẩn mực', 'Danh từ'],
    ['공정무역', 'Thương mại công bằng', 'Danh từ'],
    ['가치소비', 'Tiêu dùng theo giá trị sống', 'Danh từ'],
    ['불매운동', 'Phong trào tẩy chay hàng hóa', 'Danh từ'],
    ['친환경적', 'Mang tính thân thiện môi trường', 'Danh từ'],
    ['포장재', 'Vật liệu bao bì đóng gói', 'Danh từ'],
    ['과대포장', 'Đóng gói thừa thãi quá mức', 'Danh từ'],
    ['선호하다', 'Ưa chuộng, ưu tiên chọn', 'Động từ'],
  ]],
  [19, 'Buổi 19: Nghệ thuật biểu diễn, Điện ảnh & Bản sắc văn hóa', 'Điện ảnh & Biểu diễn', [
    ['예술성', 'Tính nghệ thuật', 'Danh từ'],
    ['상업성', 'Tính thương mại', 'Danh từ'],
    ['무대', 'Sân khấu', 'Danh từ'],
    ['연출하다', 'Dàn dựng, đạo diễn', 'Động từ'],
    ['몰입하다', 'Đắm chìm, nhập tâm', 'Động từ'],
    ['정체성', 'Bản sắc, căn tính', 'Danh từ'],
    ['창작하다', 'Sáng tác, sáng tạo tác phẩm', 'Động từ'],
    ['비평하다', 'Phê bình nghệ thuật', 'Động từ'],
  ]],
  [20, 'Buổi 20: Ôn tập & Tính từ mô tả sắc thái cụm bài 11–19', 'Ôn tập cụm 2 (TC2)', [
    ['현저하다', 'Rõ rệt, nổi bật hẳn lên', 'Tính từ'],
    ['미미하다', 'Nhỏ bé, không đáng kể', 'Tính từ'],
    ['심각하다', 'Nghiêm trọng', 'Tính từ'],
    ['시급하다', 'Cấp bách, khẩn thiết', 'Tính từ'],
    ['바람직하다', 'Đáng mong muốn, tích cực', 'Tính từ'],
    ['불가피하다', 'Không thể tránh khỏi', 'Tính từ'],
    ['확실하다', 'Chắc chắn, xác thực', 'Tính từ'],
    ['애매하다', 'Mơ hồ, không rõ ràng', 'Tính từ'],
  ]],
  [21, 'Buổi 21: Văn hóa doanh nghiệp & Lãnh đạo hiện đại', 'Văn hóa doanh nghiệp', [
    ['조직문화', 'Văn hóa tổ chức/doanh nghiệp', 'Danh từ'],
    ['수평적', 'Bình đẳng, theo chiều ngang', 'Danh từ'],
    ['수직적', 'Phân cấp thứ bậc theo chiều dọc', 'Danh từ'],
    ['리더십', 'Năng lực lãnh đạo', 'Danh từ'],
    ['의사결정', 'Việc ra quyết định', 'Danh từ'],
    ['위임하다', 'Ủy quyền, giao phó', 'Động từ'],
    ['성과', 'Thành quả, hiệu suất đạt được', 'Danh từ'],
    ['보상체계', 'Hệ thống đãi ngộ, khen thưởng', 'Danh từ'],
  ]],
  [22, 'Buổi 22: Quan hệ quốc tế & Hợp tác khu vực châu Á', 'Quan hệ quốc tế', [
    ['외교', 'Ngoại giao', 'Danh từ'],
    ['협정', 'Hiệp định, thỏa ước', 'Danh từ'],
    ['정상회담', 'Hội nghị thượng đỉnh', 'Danh từ'],
    ['상호협력', 'Hợp tác song phương cùng có lợi', 'Danh từ'],
    ['우호적', 'Hữu nghị, thân thiện', 'Danh từ'],
    ['동맹', 'Đồng minh', 'Danh từ'],
    ['분쟁', 'Tranh chấp, xung đột quốc tế', 'Danh từ'],
    ['평화적', 'Hòa bình', 'Danh từ'],
  ]],
  [23, 'Buổi 23: Tội phạm mạng & Chế tài pháp lý', 'An ninh mạng & Pháp lý', [
    ['사이버범죄', 'Tội phạm không gian mạng', 'Danh từ'],
    ['피싱', 'Lừa đảo giả mạo (Phishing)', 'Danh từ'],
    ['처벌하다', 'Xử phạt, trừng phạt', 'Động từ'],
    ['법적책임', 'Trách nhiệm pháp lý', 'Danh từ'],
    ['단속하다', 'Kiểm tra, truy quét xử lý', 'Động từ'],
    ['구제하다', 'Cứu trợ, bảo vệ quyền lợi nạn nhân', 'Động từ'],
    ['감시하다', 'Giám sát, theo dõi', 'Động từ'],
    ['악용하다', 'Lợi dụng cho mục đích xấu', 'Động từ'],
  ]],
  [24, 'Buổi 24: Bình đẳng giới & Thay đổi vai trò xã hội', 'Bình đẳng giới', [
    ['성평등', 'Bình đẳng giới', 'Danh từ'],
    ['고정관념', 'Định kiến rập khuôn', 'Danh từ'],
    ['유리천장', 'Trần kính (rào cản thăng tiến vô hình)', 'Danh từ'],
    ['경력단절', 'Gián đoạn sự nghiệp', 'Danh từ'],
    ['육아휴직', 'Nghỉ phép chăm sóc con nhỏ', 'Danh từ'],
    ['분담하다', 'Chia sẻ, san sẻ trách nhiệm', 'Động từ'],
    ['기회균등', 'Cơ hội bình đẳng', 'Danh từ'],
    ['포용하다', 'Bao dung, đón nhận hòa nhập', 'Động từ'],
  ]],
  [25, 'Buổi 25: Giao tiếp phi ngôn ngữ & Văn hóa bối cảnh cao', 'Giao tiếp phi ngôn ngữ', [
    ['표정', 'Biểu cảm khuôn mặt', 'Danh từ'],
    ['몸짓', 'Cử chỉ, điệu bộ cơ thể', 'Danh từ'],
    ['눈맞춤', 'Giao tiếp bằng ánh mắt', 'Danh từ'],
    ['어조', 'Giọng điệu, ngữ điệu nói', 'Danh từ'],
    ['침묵', 'Sự im lặng', 'Danh từ'],
    ['뉘앙스', 'Sắc thái ý nghĩa tinh tế', 'Danh từ'],
    ['간접적', 'Gián tiếp', 'Danh từ'],
    ['배려심', 'Lòng chu đáo, tinh tế', 'Danh từ'],
  ]],
  [26, 'Buổi 26: Khủng hoảng dân số địa phương & Hồi sinh nông thôn', 'Phát triển địa phương', [
    ['지방소멸', 'Nguy cơ suy giảm dân số địa phương', 'Danh từ'],
    ['귀농하다', 'Về nông thôn làm nông nghiệp', 'Động từ'],
    ['정주여건', 'Điều kiện định cư sinh sống', 'Danh từ'],
    ['기반시설', 'Cơ sở hạ tầng', 'Danh từ'],
    ['균형발전', 'Phát triển cân bằng giữa các vùng', 'Danh từ'],
    ['특화하다', 'Chuyên biệt hóa thế mạnh riêng', 'Động từ'],
    ['유치하다', 'Thu hút (đầu tư, dân cư)', 'Động từ'],
    ['활력', 'Sức sống, sinh khí mới', 'Danh từ'],
  ]],
  [27, 'Buổi 27: Triết lý sống, Hạnh phúc & Giá trị tinh thần', 'Triết lý & Hạnh phúc', [
    ['가치관', 'Hệ giá trị sống, quan niệm sống', 'Danh từ'],
    ['자아실현', 'Sự tự hiện thực hóa bản thân', 'Danh từ'],
    ['행복지수', 'Chỉ số hạnh phúc', 'Danh từ'],
    ['물질적', 'Thuộc về vật chất', 'Danh từ'],
    ['정신적', 'Thuộc về tinh thần', 'Danh từ'],
    ['성찰하다', 'Tự chiêm nghiệm, nhìn lại mình', 'Động từ'],
    ['추구하다', 'Theo đuổi (mục đích, lý tưởng)', 'Động từ'],
    ['충족하다', 'Thỏa mãn, đáp ứng đủ', 'Động từ'],
  ]],
  [28, 'Buổi 28: Ngành công nghiệp sáng tạo & Sở hữu trí tuệ', 'Sở hữu trí tuệ', [
    ['지식재산', 'Tài sản trí tuệ', 'Danh từ'],
    ['상표권', 'Quyền sở hữu nhãn hiệu', 'Danh từ'],
    ['불법복제', 'Sao chép bất hợp pháp', 'Danh từ'],
    ['창작자', 'Nhà sáng tạo nội dung', 'Danh từ'],
    ['로열티', 'Tiền bản quyền (Royalty)', 'Danh từ'],
    ['독점하다', 'Độc quyền, nắm giữ độc tôn', 'Động từ'],
    ['모방하다', 'Bắt chước, mô phỏng', 'Động từ'],
    ['보호법', 'Luật bảo hộ', 'Danh từ'],
  ]],
  [29, 'Buổi 29: Lịch sử chữ Hangeul & Chính sách ngôn ngữ', 'Chữ Hangeul & Ngôn ngữ', [
    ['훈민정음', 'Huấn Dân Chính Âm (tên gốc Hangeul)', 'Danh từ'],
    ['창제하다', 'Sáng chế, tạo lập (chữ viết)', 'Động từ'],
    ['표음문자', 'Chữ viết ghi âm', 'Danh từ'],
    ['문맹률', 'Tỷ lệ mù chữ', 'Danh từ'],
    ['보급하다', 'Phổ cập rộng rãi', 'Động từ'],
    ['순화하다', 'Làm trong sáng ngôn ngữ', 'Động từ'],
    ['맞춤법', 'Quy tắc chính tả', 'Danh từ'],
    ['띄어쓰기', 'Quy tắc viết cách chữ', 'Danh từ'],
  ]],
  [30, 'Buổi 30: Ôn tập & Hán tự ngữ cốt lõi TOPIK II (Phần 1)', 'Từ gốc Hán cốt lõi (P1)', [
    ['근본적', 'Căn bản, cốt lõi tận gốc', 'Danh từ'],
    ['일시적', 'Nhất thời, tạm thời', 'Danh từ'],
    ['장기적', 'Dài hạn, lâu dài', 'Danh từ'],
    ['단기적', 'Ngắn hạn', 'Danh từ'],
    ['전반적', 'Toàn diện, nói chung', 'Danh từ'],
    ['부분적', 'Cục bộ, từng phần', 'Danh từ'],
    ['체계적', 'Có hệ thống, bài bản', 'Danh từ'],
    ['자발적', 'Tự nguyện, tự giác', 'Danh từ'],
  ]],
  [31, 'Buổi 31: Công nghệ Thực tế ảo (VR/AR) & Metaverse', 'Thực tế ảo & Metaverse', [
    ['가상현실', 'Thực tế ảo (VR)', 'Danh từ'],
    ['증강현실', 'Thực tế tăng cường (AR)', 'Danh từ'],
    ['아바타', 'Hình đại diện ảo (Avatar)', 'Danh từ'],
    ['초연결', 'Siêu kết nối', 'Danh từ'],
    ['시공간', 'Không gian và thời gian', 'Danh từ'],
    ['구현하다', 'Hiện thực hóa, triển khai kỹ thuật', 'Động từ'],
    ['상호작용', 'Sự tương tác hai chiều', 'Danh từ'],
    ['현실감', 'Cảm giác chân thực', 'Danh từ'],
  ]],
  [32, 'Buổi 32: Robot, Tự động hóa & Tương lai nghề nghiệp', 'Robot & Tự động hóa', [
    ['로봇공학', 'Kỹ thuật robot', 'Danh từ'],
    ['무인화', 'Không người lái / tự phục vụ', 'Danh từ'],
    ['키오스크', 'Máy đặt hàng tự động (Kiosk)', 'Danh từ'],
    ['생산성', 'Năng suất lao động', 'Danh từ'],
    ['대체되다', 'Bị thay thế bởi máy móc', 'Động từ'],
    ['협업하다', 'Hợp tác làm việc chung', 'Động từ'],
    ['재교육', 'Đào tạo lại kỹ năng nghề', 'Danh từ'],
    ['전환기', 'Giai đoạn chuyển giao', 'Danh từ'],
  ]],
  [33, 'Buổi 33: Quản lý rác thải nhựa & Kinh tế tuần hoàn', 'Kinh tế tuần hoàn', [
    ['순환경제', 'Kinh tế tuần hoàn', 'Danh từ'],
    ['폐기물', 'Chất thải, phế thải', 'Danh từ'],
    ['소각하다', 'Đốt hủy rác thải', 'Động từ'],
    ['매립하다', 'Chôn lấp rác thải', 'Động từ'],
    ['분해되다', 'Bị phân hủy sinh học', 'Động từ'],
    ['새활용', 'Tái chế nâng cấp (Upcycling)', 'Danh từ'],
    ['다회용기', 'Hộp đựng tái sử dụng nhiều lần', 'Danh từ'],
    ['의무화', 'Sự bắt buộc áp dụng theo luật', 'Danh từ'],
  ]],
  [34, 'Buổi 34: Bảo tồn động vật hoang dã & Đa dạng sinh học', 'Đa dạng sinh học', [
    ['멸종위기', 'Nguy cơ tuyệt chủng', 'Danh từ'],
    ['서식지', 'Môi trường sống tự nhiên', 'Danh từ'],
    ['파괴되다', 'Bị tàn phá, hủy hoại', 'Động từ'],
    ['야생동물', 'Động vật hoang dã', 'Danh từ'],
    ['복원하다', 'Phục hồi nguyên trạng', 'Động từ'],
    ['밀렵', 'Săn bắn trái phép', 'Danh từ'],
    ['생물종', 'Loài sinh vật', 'Danh từ'],
    ['생태통로', 'Hành lang sinh thái cho động vật', 'Danh từ'],
  ]],
  [35, 'Buổi 35: Tâm lý tiêu dùng thế hệ MZ & Xu hướng thị trường', 'Thế hệ MZ', [
    ['신세대', 'Thế hệ mới', 'Danh từ'],
    ['맞춤서비스', 'Dịch vụ thiết kế riêng theo khách', 'Danh từ'],
    ['구독경제', 'Kinh tế đăng ký định kỳ (Subscription)', 'Danh từ'],
    ['경험소비', 'Tiêu dùng ưu tiên trải nghiệm', 'Danh từ'],
    ['입소문', 'Truyền miệng (Word of mouth)', 'Danh từ'],
    ['충성도', 'Mức độ trung thành thương hiệu', 'Danh từ'],
    ['신속하다', 'Nhanh chóng, kịp thời', 'Tính từ'],
    ['유연하다', 'Linh hoạt, mềm dẻo', 'Tính từ'],
  ]],
  [36, 'Buổi 36: An toàn thực phẩm & Hệ thống truy xuất nguồn gốc', 'An toàn thực phẩm', [
    ['위생관리', 'Quản lý vệ sinh an toàn', 'Danh từ'],
    ['식중독', 'Ngộ độc thực phẩm', 'Danh từ'],
    ['방부제', 'Chất bảo quản', 'Danh từ'],
    ['영양성분', 'Thành phần dinh dưỡng', 'Danh từ'],
    ['알레르기', 'Dị ứng', 'Danh từ'],
    ['검역', 'Kiểm dịch', 'Danh từ'],
    ['회수하다', 'Thu hồi (sản phẩm lỗi)', 'Động từ'],
    ['안심먹거리', 'Thực phẩm sạch đáng tin cậy', 'Danh từ'],
  ]],
  [37, 'Buổi 37: Đọc hiểu văn học Hàn Quốc hiện đại', 'Văn học hiện đại', [
    ['서사', 'Tự sự, cốt truyện kể', 'Danh từ'],
    ['화자', 'Người kể chuyện', 'Danh từ'],
    ['상징성', 'Tính biểu tượng', 'Danh từ'],
    ['은유', 'Phép ẩn dụ', 'Danh từ'],
    ['묘사하다', 'Miêu tả sinh động', 'Động từ'],
    ['갈등구조', 'Cấu trúc mâu thuẫn trong truyện', 'Danh từ'],
    ['여운', 'Dư âm đọng lại', 'Danh từ'],
    ['해석하다', 'Diễn giải, phân tích ý nghĩa', 'Động từ'],
  ]],
  [38, 'Buổi 38: Thể thao điện tử (eSports) & Ngành công nghiệp game', 'Thể thao điện tử', [
    ['프로게이머', 'Game thủ chuyên nghiệp', 'Danh từ'],
    ['종목', 'Bộ môn thi đấu', 'Danh từ'],
    ['중계하다', 'Tường thuật trực tiếp', 'Động từ'],
    ['몰입감', 'Cảm giác nhập vai cuốn hút', 'Danh từ'],
    ['중독성', 'Tính gây nghiện', 'Danh từ'],
    ['건전하다', 'Lành mạnh, tích cực', 'Tính từ'],
    ['전략적', 'Mang tính chiến lược', 'Danh từ'],
    ['국제대회', 'Giải đấu quốc tế', 'Danh từ'],
  ]],
  [39, 'Buổi 39: Du học, Trao đổi sinh viên & Hội nhập toàn cầu', 'Hội nhập toàn cầu', [
    ['교환학생', 'Sinh viên trao đổi quốc tế', 'Danh từ'],
    ['문화충격', 'Sốc văn hóa', 'Danh từ'],
    ['글로벌', 'Toàn cầu (Global)', 'Danh từ'],
    ['인적네트워크', 'Mạng lưới quan hệ nhân sự', 'Danh từ'],
    ['시야', 'Tầm nhìn, hiểu biết', 'Danh từ'],
    ['넓히다', 'Mở rộng (tầm nhìn/kiến thức)', 'Động từ'],
    ['적응기간', 'Giai đoạn thích nghi', 'Danh từ'],
    ['국제화', 'Quốc tế hóa', 'Danh từ'],
  ]],
  [40, 'Buổi 40: Ôn tập & Thành ngữ 4 chữ (사자성어) thường gặp TOPIK II', 'Thành ngữ 4 chữ (P1)', [
    ['일석이조', 'Một mũi tên trúng hai đích', 'Danh từ'],
    ['금상첨화', 'Thêm hoa trên gấm (tốt càng thêm tốt)', 'Danh từ'],
    ['작심삼일', 'Quyết tâm ba ngày (chóng chán)', 'Danh từ'],
    ['우왕좌왕', 'Lúng túng không biết đi hướng nào', 'Danh từ'],
    ['동문서답', 'Ông nói gà bà nói vịt', 'Danh từ'],
    ['설상가상', 'Họa vô đơn chí (khó khăn chồng chất)', 'Danh từ'],
    ['역지사지', 'Đặt mình vào vị trí của người khác', 'Danh từ'],
    ['과유불급', 'Quá mức cũng không bằng chưa tới', 'Danh từ'],
  ]],
  [41, 'Buổi 41: Kỹ năng đọc nhanh lướt ý chính (Skimming & Scanning)', 'Đọc nhanh TOPIK II', [
    ['요지', 'Ý chính, đại ý bài viết', 'Danh từ'],
    ['핵심문장', 'Câu chủ đề cốt lõi', 'Danh từ'],
    ['세부내용', 'Nội dung chi tiết', 'Danh từ'],
    ['배경지식', 'Kiến thức nền tảng', 'Danh từ'],
    ['유추하다', 'Suy đoán nghĩa từ ngữ cảnh', 'Động từ'],
    ['속독하다', 'Đọc nhanh nắm ý', 'Động từ'],
    ['정독하다', 'Đọc kỹ phân tích sâu', 'Động từ'],
    ['함축하다', 'Hàm chứa, ngụ ý', 'Động từ'],
  ]],
  [42, 'Buổi 42: Kỹ năng nghe bài giảng, Tọa đàm & Phỏng vấn chuyên gia', 'Nghe bài giảng TOPIK II', [
    ['강연', 'Bài diễn thuyết, tọa đàm', 'Danh từ'],
    ['전문가', 'Chuyên gia', 'Danh từ'],
    ['진행자', 'Người dẫn chương trình (MC)', 'Danh từ'],
    ['견해', 'Kiến giải, ý kiến chuyên môn', 'Danh từ'],
    ['언급하다', 'Đề cập, nhắc tới', 'Động từ'],
    ['덧붙이다', 'Nói thêm, bổ sung ý', 'Động từ'],
    ['반론', 'Ý kiến phản bác', 'Danh từ'],
    ['요약본', 'Bản tóm lược', 'Danh từ'],
  ]],
  [43, 'Buổi 43: Cấu trúc bài văn nghị luận (Câu 54 TOPIK II — Mở bài)', 'Nghị luận: Mở bài', [
    ['서론', 'Phần mở bài', 'Danh từ'],
    ['화두', 'Vấn đề gợi mở thảo luận', 'Danh từ'],
    ['제기하다', 'Đặt ra (vấn đề, nghi vấn)', 'Động từ'],
    ['대두되다', 'Nổi lên thành vấn đề lớn', 'Động từ'],
    ['논의하다', 'Bàn luận, nghị luận', 'Động từ'],
    ['관심사', 'Mối quan tâm chung', 'Danh từ'],
    ['양면성', 'Tính hai mặt (lợi và hại)', 'Danh từ'],
    ['출발점', 'Điểm khởi đầu', 'Danh từ'],
  ]],
  [44, 'Buổi 44: Cấu trúc bài văn nghị luận (Câu 54 TOPIK II — Thân bài)', 'Nghị luận: Thân bài', [
    ['본론', 'Phần thân bài', 'Danh từ'],
    ['논거', 'Luận cứ chứng minh', 'Danh từ'],
    ['사례', 'Trường hợp điển hình, ví dụ thực tế', 'Danh từ'],
    ['뒷받침하다', 'Làm chỗ dựa chứng minh cho luận điểm', 'Động từ'],
    ['반증하다', 'Phản chứng, chứng minh điều ngược lại', 'Động từ'],
    ['구분하다', 'Phân biệt rạch ròi', 'Động từ'],
    ['대조하다', 'Đối chiếu, tương phản', 'Động từ'],
    ['심화하다', 'Đào sâu, làm sâu sắc thêm', 'Động từ'],
  ]],
  [45, 'Buổi 45: Cấu trúc bài văn nghị luận (Câu 54 TOPIK II — Kết bài)', 'Nghị luận: Kết bài', [
    ['제언하다', 'Kiến nghị, đề đạt giải pháp', 'Động từ'],
    ['종합하다', 'Tổng hợp lại các ý', 'Động từ'],
    ['모색하다', 'Tìm tòi phương hướng giải quyết', 'Động từ'],
    ['지향하다', 'Hướng tới (mục tiêu lý tưởng)', 'Động từ'],
    ['전제하다', 'Lấy làm tiền đề', 'Động từ'],
    ['합의점', 'Điểm đồng thuận chung', 'Danh từ'],
    ['당부하다', 'Nhắn nhủ, gửi gắm mong muốn', 'Động từ'],
    ['마무리하다', 'Hoàn tất, kết lại trọn vẹn', 'Động từ'],
  ]],
  [46, 'Buổi 46: Đọc hiểu tiêu đề báo chí & Ngôn ngữ báo chí rút gọn', 'Tiêu đề báo chí', [
    ['표제', 'Tiêu đề bài báo', 'Danh từ'],
    ['사설', 'Bài xã luận', 'Danh từ'],
    ['칼럼', 'Chuyên mục bình luận (Column)', 'Danh từ'],
    ['급부상하다', 'Nổi lên nhanh chóng', 'Động từ'],
    ['직면하다', 'Đối mặt trực diện với khó khăn', 'Động từ'],
    ['돌파구', 'Lối thoát, bước đột phá', 'Danh từ'],
    ['청신호', 'Tín hiệu đèn xanh tích cực', 'Danh từ'],
    ['적신호', 'Tín hiệu đèn đỏ cảnh báo', 'Danh từ'],
  ]],
  [47, 'Buổi 47: Kinh tế xanh, ESG & Trách nhiệm doanh nghiệp', 'Quản trị ESG', [
    ['지배구조', 'Cơ cấu quản trị doanh nghiệp', 'Danh từ'],
    ['공헌하다', 'Cống hiến, đóng góp cho xã hội', 'Động từ'],
    ['투명경영', 'Quản trị minh bạch', 'Danh từ'],
    ['상생하다', 'Cùng phát triển bền vững', 'Động từ'],
    ['이해관계자', 'Các bên liên quan', 'Danh từ'],
    ['신뢰도', 'Mức độ tín nhiệm', 'Danh từ'],
    ['윤리경영', 'Kinh doanh có đạo đức', 'Danh từ'],
    ['평판', 'Danh tiếng, uy tín', 'Danh từ'],
  ]],
  [48, 'Buổi 48: Tâm lý học đám đông & Hiệu ứng xã hội', 'Hiệu ứng xã hội', [
    ['군중심리', 'Tâm lý đám đông', 'Danh từ'],
    ['낙인효과', 'Hiệu ứng dán nhãn định kiến', 'Danh từ'],
    ['방관자', 'Người ngoài cuộc thờ ơ', 'Danh từ'],
    ['유대관계', 'Mối quan hệ gắn bó', 'Danh từ'],
    ['신뢰감', 'Cảm giác tin cậy', 'Danh từ'],
    ['공감대', 'Sự đồng cảm chung', 'Danh từ'],
    ['갈등해소', 'Hóa giải mâu thuẫn', 'Danh từ'],
    ['응집력', 'Sức gắn kết tập thể', 'Danh từ'],
  ]],
  [49, 'Buổi 49: Di sản thiên nhiên, Du lịch di sản & UNESCO', 'Di sản UNESCO', [
    ['세계유산', 'Di sản thế giới', 'Danh từ'],
    ['등재되다', 'Được ghi danh, công nhận', 'Động từ'],
    ['무형유산', 'Di sản văn hóa phi vật thể', 'Danh từ'],
    ['보존가치', 'Giá trị bảo tồn', 'Danh từ'],
    ['훼손하다', 'Làm hư hại, tổn hại di tích', 'Động từ'],
    ['전수하다', 'Truyền dạy lại cho thế hệ sau', 'Động từ'],
    ['장인정신', 'Tinh thần nghệ nhân bậc thầy', 'Danh từ'],
    ['후손', 'Con cháu, thế hệ mai sau', 'Danh từ'],
  ]],
  [50, 'Buổi 50: Ôn tập & Phó từ trang trọng văn viết TOPIK II', 'Phó từ văn viết', [
    ['다소', 'Ít nhiều, phần nào', 'Phó từ'],
    ['비교적', 'Tương đối', 'Phó từ'],
    ['상당히', 'Khá là, đáng kể', 'Phó từ'],
    ['지나치게', 'Quá mức, thái quá', 'Phó từ'],
    ['단순히', 'Đơn thuần chỉ là', 'Phó từ'],
    ['궁극적으로', 'Về mặt tối hậu, sau cùng', 'Phó từ'],
    ['본질적으로', 'Về bản chất', 'Phó từ'],
    ['필연적으로', 'Một cách tất yếu', 'Phó từ'],
  ]],
  [51, 'Buổi 51: Luyện đề Đọc hiểu TOPIK II — Dạng câu chọn ngữ pháp & từ đồng nghĩa', 'Đọc hiểu: Ngữ pháp & Từ vựng', [
    ['유의어', 'Từ đồng nghĩa', 'Danh từ'],
    ['반의어', 'Từ trái nghĩa', 'Danh từ'],
    ['다의어', 'Từ đa nghĩa', 'Danh từ'],
    ['문장성분', 'Thành phần câu', 'Danh từ'],
    ['호응하다', 'Tương ứng ăn khớp (chủ-vị/phó từ)', 'Động từ'],
    ['부사어', 'Trạng ngữ', 'Danh từ'],
    ['관형어', 'Định ngữ', 'Danh từ'],
    ['서술어', 'Vị ngữ', 'Danh từ'],
  ]],
  [52, 'Buổi 52: Luyện đề Đọc hiểu TOPIK II — Dạng câu tìm thái độ & mục đích tác giả', 'Đọc hiểu: Thái độ tác giả', [
    ['필자', 'Tác giả bài viết', 'Danh từ'],
    ['우려하다', 'Lo ngại, quan ngại', 'Động từ'],
    ['안타깝다', 'Đáng tiếc, lấy làm tiếc', 'Tính từ'],
    ['경계하다', 'Cảnh giác, đề phòng', 'Động từ'],
    ['낙관하다', 'Lạc quan', 'Động từ'],
    ['비관하다', 'Bi quan', 'Động từ'],
    ['촉진하다', 'Thúc đẩy nhanh', 'Động từ'],
    ['고무적', 'Đáng khích lệ, phấn khởi', 'Danh từ'],
  ]],
  [53, 'Buổi 53: Luyện đề Nghe hiểu TOPIK II — Dạng câu tin tức & Phỏng vấn dài', 'Nghe hiểu: Tin tức dài', [
    ['담화', 'Bài diễn ngôn, đoạn nói chuyện', 'Danh từ'],
    ['핵심내용', 'Nội dung trọng yếu', 'Danh từ'],
    ['청취하다', 'Lắng nghe (đài/bài nghe)', 'Động từ'],
    ['발언하다', 'Phát ngôn, phát biểu', 'Động từ'],
    ['강연자', 'Diễn giả', 'Danh từ'],
    ['질문자', 'Người đặt câu hỏi', 'Danh từ'],
    ['보충하다', 'Bổ sung làm rõ thêm', 'Động từ'],
    ['부연하다', 'Giải thích mở rộng thêm', 'Động từ'],
  ]],
  [54, 'Buổi 54: Luyện viết tổng hợp Câu 51–54 TOPIK II (Chấm lỗi thường gặp)', 'Tổng ôn Viết TOPIK II', [
    ['원고지', 'Giấy ô ly viết văn (Wongoji)', 'Danh từ'],
    ['분량', 'Dung lượng, số lượng chữ', 'Danh từ'],
    ['문어체', 'Văn phong viết trang trọng', 'Danh từ'],
    ['구어체', 'Văn phong nói khẩu ngữ', 'Danh từ'],
    ['어미', 'Đuôi từ kết thúc câu', 'Danh từ'],
    ['조사', 'Tiểu từ (trợ từ)', 'Danh từ'],
    ['퇴고하다', 'Đọc lại và biên tập sửa bài viết', 'Động từ'],
    ['완성도', 'Mức độ hoàn thiện', 'Danh từ'],
  ]],
  [55, 'Buổi 55: Thi thử tổng hợp cuối chặng Trung cấp 2 (TOPIK II Cấp 4)', 'Tổng ôn Trung cấp 2', [
    ['실전감각', 'Cảm giác thực chiến phòng thi', 'Danh từ'],
    ['배점', 'Thang điểm phân bổ từng câu', 'Danh từ'],
    ['감점', 'Điểm bị trừ', 'Danh từ'],
    ['가산점', 'Điểm cộng ưu tiên', 'Danh từ'],
    ['합격선', 'Điểm chuẩn đỗ (ngưỡng đạt)', 'Danh từ'],
    ['답안지', 'Phiếu trả lời (OMR)', 'Danh từ'],
    ['검토하다', 'Rà soát kiểm tra kỹ lại', 'Động từ'],
    ['도달하다', 'Đạt tới (mục tiêu cấp 4)', 'Động từ'],
  ]],
]

function sqlN(str) {
  return `N'${String(str ?? '').replace(/'/g, "''")}'`
}

function runSqlJson(query) {
  const tmp = path.join(os.tmpdir(), `hango_tc2_q_${Date.now()}_${Math.random().toString(36).slice(2)}.sql`)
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
  const tmp = path.join(os.tmpdir(), `hango_tc2_exec_${Date.now()}.sql`)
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
    WHERE ls.LevelId IN (2, 3, 4)
    FOR JSON PATH;
  `)
  const prevWords = new Set(prevRows.map((r) => String(r.KoreanWord || '').trim()))

  if (TRUNGCAP2_CURRICULUM.length !== 55) {
    throw new Error(`Expected 55 lessons, got ${TRUNGCAP2_CURRICULUM.length}`)
  }
  const titleSet = new Set()
  const wordSet = new Map()
  const errors = []

  for (const [num, title, , words] of TRUNGCAP2_CURRICULUM) {
    if (titleSet.has(title)) errors.push(`Duplicate title: ${title}`)
    titleSet.add(title)
    if (words.length !== 8) errors.push(`Lesson ${num} has ${words.length} words`)
    for (const [ko] of words) {
      const k = ko.trim()
      if (wordSet.has(k)) errors.push(`Dup in TC2: "${k}" (B${num} & B${wordSet.get(k)})`)
      if (prevWords.has(k)) errors.push(`Overlap with SC1/SC2/TC1: "${k}" (B${num})`)
      wordSet.set(k, num)
    }
  }
  if (errors.length > 0) {
    throw new Error('Validation failed:\n  - ' + errors.join('\n  - '))
  }
  console.log(`Validated Trung cấp 2: 55 unique lessons, 440 unique words (0 dup in TC2, 0 overlap with SC1/SC2/TC1)!`)

  const lessons = runSqlJson(`
    SELECT LessonId, LessonNumber, Title
    FROM dbo.Lessons
    WHERE LevelId = 5 AND Status = 'Published'
    ORDER BY LessonNumber, LessonId
    FOR JSON PATH;
  `)
  const lessonByNum = new Map()
  for (const ls of lessons) lessonByNum.set(ls.LessonNumber, ls)
  console.log(`Loaded ${lessons.length} published Trung cấp 2 lessons from SQL Server.`)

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

  for (const [lessonNum, title, topicName, words] of TRUNGCAP2_CURRICULUM) {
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
        const code = `TC2_L${String(lessonNum).padStart(2, '0')}_${idx + 1}`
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

  for (const [lessonNum, , , words] of TRUNGCAP2_CURRICULUM) {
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

  console.log(`Executing Step B: Rebuilding ${totalLinks} clean LessonVocabulary links for 55 Trung cấp 2 lessons...`)
  execSqlFile(`BEGIN TRAN;\n${linkStatements.join('\n')}\nCOMMIT TRAN;\n`)
  console.log('DONE! Trung cấp 2 flashcards and lesson titles have been 100% deduplicated.')
}

main().catch((err) => {
  console.error('FAILED:', err.message || err)
  process.exit(1)
})
