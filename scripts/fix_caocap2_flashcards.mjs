import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

// ============================================================================
// Bộ dữ liệu chuẩn hóa 45 buổi học Cao cấp 2 (LevelId = 7 - TOPIK II Cấp 6)
// - 45 tiêu đề buổi học riêng biệt, không trùng lặp chủ đề
// - 45 x 8 = 360 từ vựng học thuật / chuyên sâu TOPIK 6 (C2) độc nhất:
//     * 0 từ trùng trong cùng 1 buổi
//     * 0 từ trùng giữa 45 buổi của Cao cấp 2
//     * 0 từ trùng với 1.880 từ của SC1, SC2, TC1, TC2 (LevelId IN (2,3,4,5))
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
      ko: `학계에서는 이를 심층적으로 ${stem}해야 한다는 목소리가 높다.`,
      vi: `Giới học thuật có nhiều tiếng nói cho rằng cần ${shortVi.toLowerCase()} vấn đề này một cách sâu sắc.`,
    }
  }
  if (pos === 'Tính từ' && ko.endsWith('하다')) {
    const stem = ko.slice(0, -2)
    return {
      ko: `해당 정책의 파급력은 매우 ${stem}한 것으로 평가된다.`,
      vi: `Sức lan tỏa của chính sách này được đánh giá là vô cùng ${shortVi.toLowerCase()}.`,
    }
  }
  if (pos === 'Động từ' || pos === 'Tính từ') {
    return {
      ko: `토픽 6급 학술 지문에서 '${ko}' 표현은 논지를 강화하는 데 쓰인다.`,
      vi: `Trong văn bản học thuật TOPIK 6, biểu hiện '${ko}' (${shortVi}) được dùng để củng cố luận điểm.`,
    }
  }
  if (pos === 'Phó từ' || pos === 'Liên từ' || pos === 'Biểu hiện') {
    return {
      ko: `고급 논설문에서 '${ko}' 표현을 적재적소에 구사하면 설득력이 높아진다.`,
      vi: `Trong bài nghị luận cao cấp, vận dụng đúng chỗ '${ko}' (${shortVi}) giúp tăng tính thuyết phục.`,
    }
  }
  const b = hasBatchim(ko)
  const obj = b ? '을' : '를'
  const subj = b ? '이' : '가'
  const templates = [
    { ko: `현대 인문학 담론에서 ${ko}${subj} 차지하는 위상은 지대하다.`, vi: `Vị thế của ${shortVi.toLowerCase()} (${ko}) trong diễn ngôn nhân văn hiện đại là vô cùng to lớn.` },
    { ko: `이번 국제 학술대회에서는 ${ko}${obj} 둘러싼 쟁점이 집중 논의되었다.`, vi: `Tại hội thảo khoa học quốc tế lần này, các tranh luận xoay quanh ${shortVi.toLowerCase()} (${ko}) đã được bàn sâu.` },
    { ko: `${ko}에 대한 다각적인 고찰 없이는 근본적 해법을 찾기 어렵다.`, vi: `Nếu không khảo sát đa chiều về ${shortVi.toLowerCase()} (${ko}), khó có thể tìm ra giải pháp căn cơ.` },
    { ko: `전문가들은 ${ko}의 구조적 한계를 극복할 제도적 보완을 촉구했다.`, vi: `Các chuyên gia kêu gọi bổ sung thể chế nhằm khắc phục hạn chế cấu trúc của ${shortVi.toLowerCase()} (${ko}).` },
  ]
  return templates[idx % templates.length]
}

// 45 buổi học Cao cấp 2 — mỗi phần tử: [lessonNumber, title, topicName, [[ko, vi, pos], ...8 từ]]
const CAOCAP2_CURRICULUM = [
  [1, 'Bài 1: Đạo đức AI và Xã hội tương lai (인공지능 윤리와 미래 사회)', 'Đạo đức AI & Tương lai', [
    ['윤리규범', 'Quy chuẩn đạo đức', 'Danh từ'],
    ['책임소재', 'Trách nhiệm thuộc về ai', 'Danh từ'],
    ['편향성', 'Tính thiên lệch (của mô hình AI)', 'Danh từ'],
    ['투명화', 'Quá trình minh bạch hóa', 'Danh từ'],
    ['특이점', 'Điểm kỳ dị công nghệ (Singularity)', 'Danh từ'],
    ['통제력', 'Năng lực kiểm soát', 'Danh từ'],
    ['인간존엄', 'Phẩm giá con người', 'Danh từ'],
    ['공존방안', 'Phương án cùng tồn tại', 'Danh từ'],
  ]],
  [2, 'Buổi 2: Triết học hiện đại, Nhân văn & Giá trị con người', 'Triết học & Nhân văn', [
    ['인문학', 'Khoa học nhân văn', 'Danh từ'],
    ['존재론', 'Bản thể luận', 'Danh từ'],
    ['인식론', 'Nhận thức luận', 'Danh từ'],
    ['실존주의', 'Chủ nghĩa hiện sinh', 'Danh từ'],
    ['사유하다', 'Tư duy sâu sắc, suy tưởng', 'Động từ'],
    ['담론', 'Diễn ngôn học thuật', 'Danh từ'],
    ['보편성', 'Tính phổ quát', 'Danh từ'],
    ['성찰력', 'Năng lực tự chiêm nghiệm', 'Danh từ'],
  ]],
  [3, 'Buổi 3: Thể chế chính trị, Hiến pháp & Quản trị quốc gia', 'Chính trị & Hiến pháp', [
    ['헌법', 'Hiến pháp', 'Danh từ'],
    ['입법부', 'Cơ quan lập pháp', 'Danh từ'],
    ['행정부', 'Cơ quan hành pháp', 'Danh từ'],
    ['사법부', 'Cơ quan tư pháp', 'Danh từ'],
    ['견제하다', 'Kiểm soát, kiềm chế quyền lực', 'Động từ'],
    ['주권', 'Chủ quyền quốc gia', 'Danh từ'],
    ['민주주의', 'Chủ nghĩa dân chủ', 'Danh từ'],
    ['거버넌스', 'Quản trị công (Governance)', 'Danh từ'],
  ]],
  [4, 'Buổi 4: Kinh tế vĩ mô, Chính sách tiền tệ & Thương mại toàn cầu', 'Chính sách tiền tệ', [
    ['통화정책', 'Chính sách tiền tệ', 'Danh từ'],
    ['긴축재정', 'Chính sách tài khóa thắt chặt', 'Danh từ'],
    ['기준금리', 'Lãi suất cơ bản điều hành', 'Danh từ'],
    ['무역수지', 'Cán cân thương mại', 'Danh từ'],
    ['보호무역', 'Chủ nghĩa bảo hộ thương mại', 'Danh từ'],
    ['관세', 'Thuế quan xuất nhập khẩu', 'Danh từ'],
    ['공급망', 'Chuỗi cung ứng toàn cầu', 'Danh từ'],
    ['경착륙', 'Hạ cánh cứng (kinh tế)', 'Danh từ'],
  ]],
  [5, 'Buổi 5: Thành ngữ 4 chữ (사자성어) học thuật cấp 6 — Phần 1', 'Thành ngữ cấp 6 (P1)', [
    ['어불성설', 'Vô lý, không hợp logic chút nào', 'Danh từ'],
    ['유명무실', 'Hữu danh vô thực', 'Danh từ'],
    ['자승자박', 'Tự buộc mình bằng chính lời nói/hành động', 'Danh từ'],
    ['진퇴양난', 'Tiến thoái lưỡng nan', 'Danh từ'],
    ['사면초가', 'Tứ bề thọ địch, rơi vào thế bí', 'Danh từ'],
    ['대동소이', 'Đại đồng tiểu dị (gần như giống nhau)', 'Danh từ'],
    ['부화뇌동', 'A dua, hùa theo người khác thiếu chính kiến', 'Danh từ'],
    ['견물생심', 'Thấy vật nảy sinh lòng tham', 'Danh từ'],
  ]],
  [6, 'Buổi 6: Đọc hiểu tốc độ cao bài báo học thuật & Chuyên khảo', 'Đọc hiểu chuyên khảo', [
    ['학술지', 'Tạp chí khoa học chuyên ngành', 'Danh từ'],
    ['초록', 'Tóm tắt nghiên cứu (Abstract)', 'Danh từ'],
    ['가설', 'Giả thuyết khoa học', 'Danh từ'],
    ['검증력', 'Năng lực kiểm chứng', 'Danh từ'],
    ['표본', 'Mẫu khảo sát (Sample)', 'Danh từ'],
    ['변인', 'Biến số nghiên cứu', 'Danh từ'],
    ['상관관계', 'Mối quan hệ tương quan', 'Danh từ'],
    ['인과관계', 'Mối quan hệ nhân quả', 'Danh từ'],
  ]],
  [7, 'Buổi 7: Nghe hiểu tọa đàm học thuật & Phản biện chuyên sâu', 'Tọa đàm học thuật', [
    ['좌담회', 'Buổi tọa đàm chuyên đề', 'Danh từ'],
    ['발제자', 'Người trình bày tham luận mở đầu', 'Danh từ'],
    ['토론자', 'Người tham gia phản biện', 'Danh từ'],
    ['논점', 'Luận điểm trọng tâm', 'Danh từ'],
    ['전제조건', 'Điều kiện tiên quyết', 'Danh từ'],
    ['반문하다', 'Hỏi vặn lại, chất vấn ngược', 'Động từ'],
    ['수긍하다', 'Chấp nhận, đồng tình trước lý lẽ', 'Động từ'],
    ['절충안', 'Phương án dung hòa trung gian', 'Danh từ'],
  ]],
  [8, 'Buổi 8: Lập luận phản biện nâng cao (Câu 54 đạt điểm tối đa)', 'Lập luận Câu 54 Cấp 6', [
    ['논증하다', 'Chứng minh lập luận chặt chẽ', 'Động từ'],
    ['설득력', 'Sức thuyết phục', 'Danh từ'],
    ['일관성', 'Tính nhất quán xuyên suốt', 'Danh từ'],
    ['타당성', 'Tính xác đáng, hợp lý', 'Danh từ'],
    ['반례', 'Phản ví dụ bác bỏ', 'Danh từ'],
    ['비약하다', 'Nhảy cóc lập luận (ngụy biện)', 'Động từ'],
    ['구체화하다', 'Cụ thể hóa', 'Động từ'],
    ['명제', 'Mệnh đề luận lý', 'Danh từ'],
  ]],
  [9, 'Buổi 9: Chiến thuật đạt TOPIK 6 (≥ 230/300 điểm)', 'Chiến thuật TOPIK 6', [
    ['고득점', 'Điểm số cao xuất sắc', 'Danh từ'],
    ['변별력', 'Độ phân hóa thí sinh của đề thi', 'Danh từ'],
    ['함정', 'Cái bẫy (trong câu hỏi trắc nghiệm)', 'Danh từ'],
    ['소거법', 'Phương pháp loại trừ đáp án', 'Danh từ'],
    ['문두', 'Đầu câu / mở đầu đoạn văn', 'Danh từ'],
    ['문미', 'Cuối câu / kết thúc đoạn văn', 'Danh từ'],
    ['응용력', 'Năng lực vận dụng linh hoạt', 'Danh từ'],
    ['숙달되다', 'Thuần thục, tinh thông bậc cao', 'Động từ'],
  ]],
  [10, 'Buổi 10: Ôn tập & Động từ học thuật cấp 6 cụm bài 1–9', 'Ôn tập cụm 1 (CC2)', [
    ['고찰하다', 'Khảo sát, nghiên cứu kỹ lưỡng', 'Động từ'],
    ['규명하다', 'Làm sáng tỏ bản chất/nguyên nhân', 'Động từ'],
    ['천명하다', 'Tuyên bố công khai rõ ràng', 'Động từ'],
    ['역설하다', 'Nhấn mạnh mạnh mẽ quan điểm', 'Động từ'],
    ['간과하다', 'Bỏ sót, xem nhẹ vấn đề quan trọng', 'Động từ'],
    ['배제하다', 'Loại trừ, gạt bỏ ra ngoài', 'Động từ'],
    ['수렴하다', 'Tổng hợp tiếp thu (ý kiến)', 'Động từ'],
    ['파급되다', 'Lan rộng gây ảnh hưởng dây chuyền', 'Động từ'],
  ]],
  [11, 'Buổi 11: Tiếng Hàn học thuật & Phương pháp viết luận văn', 'Viết luận văn học thuật', [
    ['학위논문', 'Luận văn tốt nghiệp/học vị', 'Danh từ'],
    ['선행연구', 'Nghiên cứu đi trước', 'Danh từ'],
    ['연구방법', 'Phương pháp nghiên cứu', 'Danh từ'],
    ['각주', 'Chú thích cuối trang (Footnote)', 'Danh từ'],
    ['참고문헌', 'Tài liệu tham khảo', 'Danh từ'],
    ['심사위원', 'Thành viên hội đồng chấm luận văn', 'Danh từ'],
    ['객관화하다', 'Khách quan hóa', 'Động từ'],
    ['체계화하다', 'Hệ thống hóa', 'Động từ'],
  ]],
  [12, 'Buổi 12: Văn học cổ điển Hàn Quốc & Mỹ học phương Đông', 'Văn học cổ điển', [
    ['고전문학', 'Văn học cổ điển', 'Danh từ'],
    ['시조', 'Thơ Sijo truyền thống Hàn Quốc', 'Danh từ'],
    ['판소리', 'Nghệ thuật hát kể chuyện Pansori', 'Danh từ'],
    ['풍자하다', 'Châm biếm, đả kích thói hư', 'Động từ'],
    ['해학', 'Tính hài hước hóm hỉnh dân gian', 'Danh từ'],
    ['미학', 'Mỹ học', 'Danh từ'],
    ['서정적', 'Trữ tình', 'Danh từ'],
    ['비유법', 'Biện pháp tu từ ví von', 'Danh từ'],
  ]],
  [13, 'Buổi 13: Luật quốc tế, Nhân quyền & Các tổ chức đa phương', 'Luật quốc tế & Nhân quyền', [
    ['국제법', 'Luật pháp quốc tế', 'Danh từ'],
    ['인권', 'Nhân quyền, quyền con người', 'Danh từ'],
    ['난민', 'Người tị nạn', 'Danh từ'],
    ['인도주의', 'Chủ nghĩa nhân đạo', 'Danh từ'],
    ['조약', 'Điều ước quốc tế', 'Danh từ'],
    ['비준하다', 'Phê chuẩn (hiệp ước)', 'Động từ'],
    ['제재하다', 'Áp đặt lệnh trừng phạt', 'Động từ'],
    ['중재하다', 'Hòa giải, làm trung gian phân xử', 'Động từ'],
  ]],
  [14, 'Buổi 14: Thị trường tài chính, Tiền kỹ thuật số & Fintech', 'Tài chính & Fintech', [
    ['핀테크', 'Công nghệ tài chính (Fintech)', 'Danh từ'],
    ['가상자산', 'Tài sản ảo / tiền mã hóa', 'Danh từ'],
    ['블록체인', 'Chuỗi khối (Blockchain)', 'Danh từ'],
    ['변동성', 'Tính biến động mạnh (giá tài sản)', 'Danh từ'],
    ['유동성', 'Tính thanh khoản', 'Danh từ'],
    ['시가총액', 'Vốn hóa thị trường', 'Danh từ'],
    ['배당금', 'Cổ tức', 'Danh từ'],
    ['분산투자', 'Đầu tư đa dạng hóa phân tán rủi ro', 'Danh từ'],
  ]],
  [15, 'Buổi 15: Tục ngữ Hàn Quốc (속담) nâng cao trong đề thi TOPIK 6', 'Tục ngữ nâng cao', [
    ['소 잃고 외양간 고친다', 'Mất bò mới lo làm chuồng', 'Biểu hiện'],
    ['티끌 모아 태산', 'Tích tiểu thành đại', 'Biểu hiện'],
    ['등잔 밑이 어둡다', 'Tối ngay dưới chân đèn (quên điều ngay trước mắt)', 'Biểu hiện'],
    ['우물 안 개구리', 'Ếch ngồi đáy giếng', 'Biểu hiện'],
    ['가는 말이 고와야 오는 말이 곱다', 'Lời nói đi đẹp thì lời nói về mới đẹp', 'Biểu hiện'],
    ['백지장도 맞들면 낫다', 'Một tờ giấy trắng hai người khiêng vẫn nhẹ hơn', 'Biểu hiện'],
    ['호랑이도 제 말 하면 온다', 'Nhắc Tào Tháo, Tào Tháo đến', 'Biểu hiện'],
    ['천 리 길도 한 걸음부터', 'Đường ngàn dặm bắt đầu từ bước chân đầu tiên', 'Biểu hiện'],
  ]],
  [16, 'Buổi 16: Y học chính xác, Thần kinh học & Tâm lý lâm sàng', 'Y học thần kinh', [
    ['뇌과학', 'Khoa học thần kinh não bộ', 'Danh từ'],
    ['인지기능', 'Chức năng nhận thức', 'Danh từ'],
    ['치매', 'Chứng sa sút trí tuệ (Alzheimer)', 'Danh từ'],
    ['트라우마', 'Chấn thương tâm lý (Trauma)', 'Danh từ'],
    ['정신분석', 'Phân tâm học', 'Danh từ'],
    ['자율신경', 'Hệ thần kinh thực vật', 'Danh từ'],
    ['호르몬', 'Nội tiết tố (Hormone)', 'Danh từ'],
    ['정밀의료', 'Y học chính xác cá thể hóa', 'Danh từ'],
  ]],
  [17, 'Buổi 17: Địa chính trị, An ninh năng lượng & Tài nguyên chiến lược', 'An ninh năng lượng', [
    ['지정학', 'Địa chính trị học', 'Danh từ'],
    ['에너지안보', 'An ninh năng lượng quốc gia', 'Danh từ'],
    ['원자력', 'Năng lượng hạt nhân', 'Danh từ'],
    ['수소경제', 'Nền kinh tế hydro xanh', 'Danh từ'],
    ['희토류', 'Đất hiếm (tài nguyên chiến lược)', 'Danh từ'],
    ['패권', 'Quyền bá chủ, vị thế dẫn đầu', 'Danh từ'],
    ['의존도', 'Mức độ phụ thuộc', 'Danh từ'],
    ['자립도', 'Mức độ tự chủ', 'Danh từ'],
  ]],
  [18, 'Buổi 18: Kiến trúc bền vững, Di sản đô thị & Bảo tồn ký ức', 'Kiến trúc & Ký ức đô thị', [
    ['도시재생', 'Tái sinh đô thị bền vững', 'Danh từ'],
    ['젠트리피케이션', 'Quá trình thương mại hóa đẩy dân gốc đi', 'Danh từ'],
    ['공공공간', 'Không gian công cộng', 'Danh từ'],
    ['스카이라인', 'Đường chân trời đô thị', 'Danh từ'],
    ['보존지구', 'Khu vực bảo tồn kiến trúc', 'Danh từ'],
    ['역사성', 'Tính lịch sử', 'Danh từ'],
    ['조화롭다', 'Hài hòa cân đối', 'Tính từ'],
    ['경관', 'Cảnh quan tổng thể', 'Danh từ'],
  ]],
  [19, 'Buổi 19: Xã hội học truyền thông & Văn hóa thuật toán', 'Xã hội học truyền thông', [
    ['확증편향', 'Thiên kiến xác nhận (chỉ tin điều mình muốn)', 'Danh từ'],
    ['필터버블', 'Bong bóng bộ lọc thông tin', 'Danh từ'],
    ['여론조작', 'Thao túng dư luận', 'Danh từ'],
    ['알고리즘편향', 'Sự thiên vị do thuật toán đề xuất', 'Danh từ'],
    ['디지털격차', 'Khoảng cách số giữa các nhóm dân cư', 'Danh từ'],
    ['정보과잉', 'Quá tải thông tin', 'Danh từ'],
    ['문해력', 'Năng lực đọc hiểu văn bản (Literacy)', 'Danh từ'],
    ['비판적사고', 'Tư duy phản biện', 'Danh từ'],
  ]],
  [20, 'Buổi 20: Ôn tập & Tính từ học thuật cấp 6 cụm bài 11–19', 'Ôn tập cụm 2 (CC2)', [
    ['지대하다', 'To lớn, sâu rộng vô cùng', 'Tính từ'],
    ['방대하다', 'Đồ sộ, khổng lồ (dữ liệu/khối lượng)', 'Tính từ'],
    ['치열하다', 'Khốc liệt, gay gắt (cạnh tranh)', 'Tính từ'],
    ['첨예하다', 'Sắc bén, căng thẳng tột độ (mâu thuẫn)', 'Tính từ'],
    ['견고하다', 'Vững chắc, kiên cố', 'Tính từ'],
    ['취약하다', 'Mong manh, dễ tổn thương', 'Tính từ'],
    ['모호하다', 'Mập mờ, thiếu minh bạch', 'Tính từ'],
    ['명료하다', 'Sáng tỏ, rõ ràng khúc chiết', 'Tính từ'],
  ]],
  [21, 'Buổi 21: Quản trị khủng hoảng & Truyền thông doanh nghiệp', 'Quản trị khủng hoảng', [
    ['위기관리', 'Quản trị khủng hoảng', 'Danh từ'],
    ['선제적', 'Chủ động đi trước một bước', 'Danh từ'],
    ['대응매뉴얼', 'Quy trình hướng dẫn ứng phó', 'Danh từ'],
    ['신뢰회복', 'Khôi phục lòng tin công chúng', 'Danh từ'],
    ['책임경영', 'Quản trị có trách nhiệm', 'Danh từ'],
    ['공시하다', 'Công bố thông tin minh bạch', 'Động từ'],
    ['해명하다', 'Giải trình, làm rõ hiểu lầm', 'Động từ'],
    ['재발방지', 'Ngăn ngừa tái diễn sự cố', 'Danh từ'],
  ]],
  [22, 'Buổi 22: Nghệ thuật đương đại, Bảo tàng số & Công nghiệp văn hóa', 'Nghệ thuật đương đại', [
    ['현대미술', 'Mỹ thuật đương đại', 'Danh từ'],
    ['미디어아트', 'Nghệ thuật truyền thông đa phương tiện', 'Danh từ'],
    ['큐레이터', 'Giám tuyển triển lãm (Curator)', 'Danh từ'],
    ['아카이브', 'Kho lưu trữ tư liệu (Archive)', 'Danh từ'],
    ['심미적', 'Thuộc về thẩm mỹ', 'Danh từ'],
    ['전위적', 'Tiên phong, phá cách (Avant-garde)', 'Danh từ'],
    ['대중화', 'Đại chúng hóa nghệ thuật', 'Danh từ'],
    ['향유하다', 'Thụ hưởng giá trị văn hóa tinh thần', 'Động từ'],
  ]],
  [23, 'Buổi 23: Tòa án hiến pháp, Án lệ & Pháp quyền hiện đại', 'Pháp quyền hiện đại', [
    ['법치주의', 'Chủ nghĩa pháp quyền', 'Danh từ'],
    ['판례', 'Án lệ xét xử', 'Danh từ'],
    ['위헌', 'Vi hiến (trái với Hiến pháp)', 'Danh từ'],
    ['무죄추정', 'Nguyên tắc suy đoán vô tội', 'Danh từ'],
    ['공소시효', 'Thời hiệu truy cứu trách nhiệm hình sự', 'Danh từ'],
    ['배심원', 'Bồi thẩm đoàn', 'Danh từ'],
    ['입증책임', 'Nghĩa vụ chứng minh trước tòa', 'Danh từ'],
    ['선고하다', 'Tuyên án', 'Động từ'],
  ]],
  [24, 'Buổi 24: Khủng hoảng nhân khẩu học & Chính sách nhập cư tương lai', 'Chính sách nhập cư', [
    ['인구절벽', 'Vực thẳm dân số (sụt giảm đột ngột)', 'Danh từ'],
    ['생산인구', 'Dân số trong độ tuổi lao động', 'Danh từ'],
    ['이민정책', 'Chính sách nhập cư', 'Danh từ'],
    ['사회통합', 'Hòa nhập và gắn kết xã hội', 'Danh từ'],
    ['정주지원', 'Hỗ trợ ổn định định cư lâu dài', 'Danh từ'],
    ['출산율', 'Tỷ suất sinh', 'Danh từ'],
    ['부양비', 'Tỷ lệ phụ thuộc / gánh nặng phụng dưỡng', 'Danh từ'],
    ['지속가능성', 'Tính bền vững lâu dài', 'Danh từ'],
  ]],
  [25, 'Buổi 25: Thành ngữ 4 chữ (사자성어) học thuật cấp 6 — Phần 2', 'Thành ngữ cấp 6 (P2)', [
    ['새옹지마', 'Tái ông thất mã (trong họa có phúc)', 'Danh từ'],
    ['전화위복', 'Chuyển họa thành phúc', 'Danh từ'],
    ['온고지신', 'Ôn cố tri tân (học cũ biết mới)', 'Danh từ'],
    ['고진감래', 'Khổ tận cam lai (hết khổ tới vui)', 'Danh từ'],
    ['동병상련', 'Đồng bệnh tương lân', 'Danh từ'],
    ['다다익선', 'Đa đa ích thiện (càng nhiều càng tốt)', 'Danh từ'],
    ['인과응보', 'Nhân quả báo ứng', 'Danh từ'],
    ['백전백승', 'Trăm trận trăm thắng', 'Danh từ'],
  ]],
  [26, 'Buổi 26: Vật lý lượng tử, Bán dẫn & Cuộc đua công nghệ lõi', 'Công nghệ lõi & Bán dẫn', [
    ['반도체', 'Chất bán dẫn, chip bán dẫn', 'Danh từ'],
    ['양자컴퓨터', 'Máy tính lượng tử', 'Danh từ'],
    ['초전도체', 'Vật liệu siêu dẫn', 'Danh từ'],
    ['원천기술', 'Công nghệ lõi, công nghệ nguồn', 'Danh từ'],
    ['기술패권', 'Vị thế bá chủ công nghệ', 'Danh từ'],
    ['상용화하다', 'Thương mại hóa ứng dụng rộng rãi', 'Động từ'],
    ['연구개발', 'Nghiên cứu và phát triển (R&D)', 'Danh từ'],
    ['특허출원', 'Nộp đơn đăng ký sáng chế', 'Danh từ'],
  ]],
  [27, 'Buổi 27: Sinh thái biển, Đại dương học & Khai thác bền vững', 'Sinh thái biển', [
    ['해양생태', 'Hệ sinh thái biển', 'Danh từ'],
    ['산호초', 'Rạn san hô', 'Danh từ'],
    ['미세플라스틱', 'Vi nhựa trong đại dương', 'Danh từ'],
    ['남획하다', 'Đánh bắt thủy sản quá mức', 'Động từ'],
    ['해양오염', 'Ô nhiễm môi trường biển', 'Danh từ'],
    ['조력발전', 'Điện năng từ thủy triều', 'Danh từ'],
    ['어족자원', 'Nguồn lợi thủy hải sản', 'Danh từ'],
    ['보전하다', 'Bảo toàn nguyên vẹn', 'Động từ'],
  ]],
  [28, 'Buổi 28: Ngôn ngữ học xã hội & Tiến hóa ngôn ngữ số', 'Ngôn ngữ học xã hội', [
    ['언어학', 'Ngôn ngữ học', 'Danh từ'],
    ['음운변동', 'Biến đổi âm vị trong phát âm', 'Danh từ'],
    ['어원', 'Từ nguyên (nguồn gốc của từ)', 'Danh từ'],
    ['의미확장', 'Sự mở rộng nghĩa của từ', 'Danh từ'],
    ['언어습득', 'Sự thụ đắc ngôn ngữ', 'Danh từ'],
    ['이중언어', 'Song ngữ (Bilingual)', 'Danh từ'],
    ['화용론', 'Ngữ dụng học', 'Danh từ'],
    ['담화표지', 'Dấu hiệu liên kết diễn ngôn', 'Danh từ'],
  ]],
  [29, 'Buổi 29: Lịch sử tư tưởng Đông Á & Giao lưu văn minh', 'Tư tưởng Đông Á', [
    ['유교', 'Nho giáo', 'Danh từ'],
    ['불교', 'Phật giáo', 'Danh từ'],
    ['도교', 'Đạo giáo', 'Danh từ'],
    ['실학', 'Thực học (phong trào tư tưởng Joseon)', 'Danh từ'],
    ['근대화', 'Hiện đại hóa xã hội', 'Danh từ'],
    ['문명교류', 'Giao lưu giữa các nền văn minh', 'Danh từ'],
    ['사상가', 'Nhà tư tưởng', 'Danh từ'],
    ['전통사상', 'Tư tưởng truyền thống', 'Danh từ'],
  ]],
  [30, 'Buổi 30: Ôn tập & Cặp từ dễ nhầm lẫn trình độ cao cấp', 'Từ dễ nhầm cao cấp', [
    ['결제', 'Thanh toán tiền bạc', 'Danh từ'],
    ['결재', 'Phê duyệt văn bản (cấp trên)', 'Danh từ'],
    ['개발', 'Phát triển (công nghệ/tài nguyên)', 'Danh từ'],
    ['계발', 'Khai phá, phát huy (năng lực/trí tuệ)', 'Danh từ'],
    ['보전', 'Gìn giữ bảo toàn nguyên vẹn', 'Danh từ'],
    ['보존', 'Bảo tồn lưu giữ lâu dài', 'Danh từ'],
    ['지양하다', 'Tránh xa, không hướng tới', 'Động từ'],
    ['개정하다', 'Sửa đổi bổ sung (luật/quy định)', 'Động từ'],
  ]],
  [31, 'Buổi 31: Kinh tế nền tảng, Độc quyền số & Quy định chống độc quyền', 'Kinh tế nền tảng', [
    ['독과점', 'Độc quyền và độc quyền nhóm', 'Danh từ'],
    ['공정거래', 'Giao dịch thương mại công bằng', 'Danh từ'],
    ['시장지배력', 'Sức mạnh chi phối thị trường', 'Danh từ'],
    ['수수료율', 'Tỷ lệ phần trăm phí sàn', 'Danh từ'],
    ['소상공인', 'Tiểu thương, hộ kinh doanh nhỏ', 'Danh từ'],
    ['상생협력', 'Hợp tác cùng có lợi', 'Danh từ'],
    ['규제완화', 'Nới lỏng quy định quản lý', 'Danh từ'],
    ['소비자권익', 'Quyền và lợi ích người tiêu dùng', 'Danh từ'],
  ]],
  [32, 'Buổi 32: Tương lai giáo dục đại học & Đổi mới nghiên cứu liên ngành', 'Nghiên cứu liên ngành', [
    ['융합학문', 'Khoa học liên ngành tích hợp', 'Danh từ'],
    ['학제간', 'Liên khoa, liên ngành', 'Danh từ'],
    ['산학협력', 'Hợp tác giữa doanh nghiệp và đại học', 'Danh từ'],
    ['인재양성', 'Đào tạo bồi dưỡng nhân tài', 'Danh từ'],
    ['비판적독해', 'Đọc hiểu mang tính phê phán', 'Danh từ'],
    ['문제해결력', 'Năng lực giải quyết vấn đề', 'Danh từ'],
    ['창의융합', 'Sáng tạo tích hợp đa lĩnh vực', 'Danh từ'],
    ['연구윤리', 'Đạo đức nghiên cứu khoa học', 'Danh từ'],
  ]],
  [33, 'Buổi 33: Năng lượng sạch, Giao thông xanh & Thành phố trung hòa khí thải', 'Thành phố xanh', [
    ['친환경차', 'Xe thân thiện môi trường', 'Danh từ'],
    ['충전인프라', 'Hạ tầng trạm sạc điện', 'Danh từ'],
    ['대중교통망', 'Mạng lưới giao thông công cộng', 'Danh từ'],
    ['탄소발자국', 'Dấu chân các-bon', 'Danh từ'],
    ['배출권거래', 'Giao dịch tín chỉ phát thải các-bon', 'Danh từ'],
    ['녹색성장', 'Tăng trưởng xanh', 'Danh từ'],
    ['에너지효율', 'Hiệu suất sử dụng năng lượng', 'Danh từ'],
    ['저탄소', 'Phát thải các-bon thấp', 'Danh từ'],
  ]],
  [34, 'Buổi 34: Tâm lý học tích cực & Khả năng phục hồi tinh thần (Resilience)', 'Khả năng phục hồi tinh thần', [
    ['회복탄력성', 'Khả năng phục hồi sau nghịch cảnh', 'Danh từ'],
    ['자기효능감', 'Niềm tin vào năng lực bản thân', 'Danh từ'],
    ['번아웃', 'Hội chứng kiệt sức nghề nghiệp (Burnout)', 'Danh từ'],
    ['정서안정', 'Sự ổn định cảm xúc', 'Danh từ'],
    ['공감능력', 'Năng lực thấu cảm', 'Danh từ'],
    ['내면화하다', 'Nội tâm hóa, thấm nhuần bên trong', 'Động từ'],
    ['극복의지', 'Ý chí vượt qua thử thách', 'Danh từ'],
    ['심리상담', 'Tham vấn tâm lý chuyên sâu', 'Danh từ'],
  ]],
  [35, 'Buổi 35: Dịch thuật chuyên ngành Hàn–Việt & Chuyển ngữ văn hóa', 'Dịch thuật chuyên ngành', [
    ['직역하다', 'Dịch sát từng chữ (dịch trực tiếp)', 'Động từ'],
    ['의역하다', 'Dịch thoát ý tự nhiên', 'Động từ'],
    ['오역', 'Lỗi dịch sai nghĩa', 'Danh từ'],
    ['전문용어', 'Thuật ngữ chuyên ngành', 'Danh từ'],
    ['문맥파악', 'Nắm bắt ngữ cảnh chính xác', 'Danh từ'],
    ['문화적맥락', 'Bối cảnh văn hóa', 'Danh từ'],
    ['감수하다', 'Hiệu đính, thẩm định bản dịch', 'Động từ'],
    ['등가성', 'Tính tương đương ngôn ngữ', 'Danh từ'],
  ]],
  [36, 'Buổi 36: Đàm phán kinh doanh & Hợp đồng thương mại quốc tế', 'Đàm phán thương mại', [
    ['계약조항', 'Điều khoản hợp đồng', 'Danh từ'],
    ['위약금', 'Tiền phạt vi phạm hợp đồng', 'Danh từ'],
    ['비밀유지', 'Bảo mật thông tin (NDA)', 'Danh từ'],
    ['독점계약', 'Hợp đồng độc quyền', 'Danh từ'],
    ['납기일', 'Ngày giao hàng theo cam kết', 'Danh từ'],
    ['견적서', 'Bảng báo giá', 'Danh từ'],
    ['체결하다', 'Ký kết (hợp đồng/hiệp định)', 'Động từ'],
    ['이행하다', 'Thi hành, thực hiện đúng cam kết', 'Động từ'],
  ]],
  [37, 'Buổi 37: Đọc hiểu văn bản pháp lý, Thông cáo báo chí & Báo cáo thường niên', 'Văn bản hành chính & Pháp lý', [
    ['보도자료', 'Thông cáo báo chí', 'Danh từ'],
    ['연차보고서', 'Báo cáo thường niên', 'Danh từ'],
    ['시행령', 'Nghị định hướng dẫn thi hành', 'Danh từ'],
    ['부칙', 'Điều khoản bổ sung phụ lục', 'Danh từ'],
    ['명시하다', 'Ghi rõ, quy định minh thị', 'Động từ'],
    ['준수하다', 'Tuân thủ nghiêm ngặt', 'Động từ'],
    ['유예기간', 'Thời gian gia hạn ân hạn', 'Danh từ'],
    ['효력', 'Hiệu lực pháp lý', 'Danh từ'],
  ]],
  [38, 'Buổi 38: Khám phá vũ trụ, Hàng không & Công nghệ vệ tinh mới', 'Công nghệ vũ trụ mới', [
    ['우주탐사', 'Thám hiểm vũ trụ', 'Danh từ'],
    ['발사체', 'Tên lửa đẩy phóng vệ tinh', 'Danh từ'],
    ['궤도', 'Quỹ đạo bay', 'Danh từ'],
    ['우주쓰레기', 'Rác thải không gian vũ trụ', 'Danh từ'],
    ['무중력', 'Trạng thái không trọng lực', 'Danh từ'],
    ['민간우주', 'Ngành vũ trụ tư nhân', 'Danh từ'],
    ['통신위성', 'Vệ tinh viễn thông', 'Danh từ'],
    ['개척하다', 'Khai phá, mở đường tiên phong', 'Động từ'],
  ]],
  [39, 'Buổi 39: Phê bình văn học, Điện ảnh & Phân tích diễn ngôn nghệ thuật', 'Phê bình nghệ thuật', [
    ['미장센', 'Nghệ thuật dàn cảnh (Mise-en-scène)', 'Danh từ'],
    ['서사구조', 'Cấu trúc tự sự tác phẩm', 'Danh từ'],
    ['복선', 'Chi tiết dự báo ẩn (Foreshadowing)', 'Danh từ'],
    ['카타르시스', 'Sự thanh lọc cảm xúc (Catharsis)', 'Danh từ'],
    ['알레고리', 'Phép phúng dụ (Allegory)', 'Danh từ'],
    ['비평가', 'Nhà phê bình chuyên nghiệp', 'Danh từ'],
    ['재해석하다', 'Tái diễn giải theo góc nhìn mới', 'Động từ'],
    ['작품성', 'Giá trị nghệ thuật của tác phẩm', 'Danh từ'],
  ]],
  [40, 'Buổi 40: Ôn tập & Biểu hiện trang trọng nâng tầm văn viết TOPIK 6', 'Văn phong viết TOPIK 6', [
    ['불구하다', 'Bất chấp, mặc cho', 'Động từ'],
    ['비롯되다', 'Bắt nguồn từ, khởi phát từ', 'Động từ'],
    ['기인하다', 'Do nguyên nhân từ', 'Động từ'],
    ['초월하다', 'Vượt qua, siêu việt khỏi giới hạn', 'Động từ'],
    ['부합하다', 'Phù hợp khớp với tiêu chuẩn', 'Động từ'],
    ['상충하다', 'Xung đột mâu thuẫn lẫn nhau', 'Động từ'],
    ['결여되다', 'Bị thiếu hụt, khiếm khuyết', 'Động từ'],
    ['함양하다', 'Bồi dưỡng, nuôi dưỡng (phẩm chất)', 'Động từ'],
  ]],
  [41, 'Buổi 41: Luyện đề Đọc hiểu TOPIK 6 — Nhóm câu 42–50 (Văn học & Nghị luận dài)', 'Đọc hiểu Cấp 6 (Câu 42–50)', [
    ['심리묘사', 'Miêu tả diễn biến tâm lý nhân vật', 'Danh từ'],
    ['어조변화', 'Sự chuyển biến giọng điệu văn bản', 'Danh từ'],
    ['논지전개', 'Triển khai mạch lập luận', 'Danh từ'],
    ['함축의미', 'Ý nghĩa hàm ẩn sâu xa', 'Danh từ'],
    ['추론문제', 'Dạng câu hỏi suy luận', 'Danh từ'],
    ['사실확인', 'Đối chiếu xác nhận chi tiết đúng/sai', 'Danh từ'],
    ['핵심주장', 'Luận điểm chủ đạo', 'Danh từ'],
    ['문단요약', 'Tóm lược ý từng đoạn văn', 'Danh từ'],
  ]],
  [42, 'Buổi 42: Luyện đề Nghe hiểu TOPIK 6 — Nhóm câu 37–50 (Bài giảng & Thảo luận dài)', 'Nghe hiểu Cấp 6 (Câu 37–50)', [
    ['강의내용', 'Nội dung bài giảng học thuật', 'Danh từ'],
    ['화자의도', 'Dụng ý của người nói', 'Danh từ'],
    ['대립의견', 'Ý kiến đối lập trái chiều', 'Danh từ'],
    ['핵심근거', 'Căn cứ lập luận chính', 'Danh từ'],
    ['속기록', 'Bản ghi chép tốc ký', 'Danh từ'],
    ['집중청취', 'Nghe tập trung cao độ', 'Danh từ'],
    ['메모전략', 'Chiến lược ghi chú nhanh khi nghe', 'Danh từ'],
    ['어휘확장', 'Mở rộng vốn từ vựng học thuật', 'Danh từ'],
  ]],
  [43, 'Buổi 43: Luyện viết Câu 54 TOPIK 6 — Đề tài Xã hội, Công nghệ & Môi trường', 'Viết Câu 54: Công nghệ & Xã hội', [
    ['사회적합의', 'Sự đồng thuận của toàn xã hội', 'Danh từ'],
    ['제도적장치', 'Cơ chế, công cụ thể chế pháp lý', 'Danh từ'],
    ['윤리의식', 'Ý thức đạo đức cộng đồng', 'Danh từ'],
    ['균형점', 'Điểm cân bằng tối ưu', 'Danh từ'],
    ['부작용최소화', 'Giảm thiểu tối đa tác dụng phụ', 'Danh từ'],
    ['미래지향적', 'Hướng tới tương lai', 'Danh từ'],
    ['다각적접근', 'Cách tiếp cận đa chiều', 'Danh từ'],
    ['실효성', 'Tính hiệu quả thực thi', 'Danh từ'],
  ]],
  [44, 'Buổi 44: Luyện viết Câu 54 TOPIK 6 — Đề tài Giáo dục, Văn hóa & Con người', 'Viết Câu 54: Giáo dục & Con người', [
    ['인성교육', 'Giáo dục nhân cách đạo đức', 'Danh từ'],
    ['자아정체성', 'Bản sắc cái tôi cá nhân', 'Danh từ'],
    ['문화상대주의', 'Thuyết tương đối văn hóa', 'Danh từ'],
    ['창의적사고', 'Tư duy sáng tạo đột phá', 'Danh từ'],
    ['공동체의식', 'Ý thức trách nhiệm cộng đồng', 'Danh từ'],
    ['세대화합', 'Sự hòa hợp giữa các thế hệ', 'Danh từ'],
    ['인간소외', 'Sự tha hóa, cô lập con người', 'Danh từ'],
    ['공공선', 'Lợi ích công cộng, điều thiện chung', 'Danh từ'],
  ]],
  [45, 'Buổi 45: Thi thử tổng hợp thực chiến chinh phục TOPIK II Cấp 6', 'Tổng ôn TOPIK 6', [
    ['최종점검', 'Rà soát tổng kiểm tra lần cuối', 'Danh từ'],
    ['만점전략', 'Chiến lược hướng tới điểm tối đa', 'Danh từ'],
    ['심화복습', 'Ôn tập chuyên sâu nâng cao', 'Danh từ'],
    ['실전모의', 'Thi thử mô phỏng sát đề thật', 'Danh từ'],
    ['시간엄수', 'Tuân thủ nghiêm ngặt thời gian', 'Danh từ'],
    ['평정심', 'Sự bình tĩnh, tâm lý vững vàng', 'Danh từ'],
    ['최고등급', 'Cấp bậc cao nhất (TOPIK 6)', 'Danh từ'],
    ['완주하다', 'Hoàn thành trọn vẹn toàn lộ trình', 'Động từ'],
  ]],
]

function sqlN(str) {
  return `N'${String(str ?? '').replace(/'/g, "''")}'`
}

function runSqlJson(query) {
  const tmp = path.join(os.tmpdir(), `hango_cc2_q_${Date.now()}_${Math.random().toString(36).slice(2)}.sql`)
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
  const tmp = path.join(os.tmpdir(), `hango_cc2_exec_${Date.now()}.sql`)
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
    WHERE ls.LevelId IN (2, 3, 4, 5)
    FOR JSON PATH;
  `)
  const prevWords = new Set(prevRows.map((r) => String(r.KoreanWord || '').trim()))

  if (CAOCAP2_CURRICULUM.length !== 45) {
    throw new Error(`Expected 45 lessons, got ${CAOCAP2_CURRICULUM.length}`)
  }
  const titleSet = new Set()
  const wordSet = new Map()
  const errors = []

  for (const [num, title, , words] of CAOCAP2_CURRICULUM) {
    if (titleSet.has(title)) errors.push(`Duplicate title: ${title}`)
    titleSet.add(title)
    if (words.length !== 8) errors.push(`Lesson ${num} has ${words.length} words`)
    for (const [ko] of words) {
      const k = ko.trim()
      if (wordSet.has(k)) errors.push(`Dup in CC2: "${k}" (B${num} & B${wordSet.get(k)})`)
      if (prevWords.has(k)) errors.push(`Overlap with SC1-TC2: "${k}" (B${num})`)
      wordSet.set(k, num)
    }
  }
  if (errors.length > 0) {
    throw new Error('Validation failed:\n  - ' + errors.join('\n  - '))
  }
  console.log(`Validated Cao cấp 2: 45 unique lessons, 360 unique words (0 dup in CC2, 0 overlap with SC1-TC2)!`)

  const lessons = runSqlJson(`
    SELECT LessonId, LessonNumber, Title
    FROM dbo.Lessons
    WHERE LevelId = 7 AND Status = 'Published'
    ORDER BY LessonNumber, LessonId
    FOR JSON PATH;
  `)
  const lessonByNum = new Map()
  for (const ls of lessons) lessonByNum.set(ls.LessonNumber, ls)
  console.log(`Loaded ${lessons.length} published Cao cấp 2 lessons from SQL Server.`)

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

  for (const [lessonNum, title, topicName, words] of CAOCAP2_CURRICULUM) {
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
        const code = `CC2_L${String(lessonNum).padStart(2, '0')}_${idx + 1}`
        insertStatements.push(
          `IF NOT EXISTS (SELECT 1 FROM dbo.Vocabulary WHERE KoreanWord = ${sqlN(ko)}) ` +
            `INSERT INTO dbo.Vocabulary (VocabCode, KoreanWord, Romanization, VietnameseMeaning, PartOfSpeech, ExampleSentenceKo, ExampleSentenceVi, TopikLevel, TopicName, IsAiCompiled, NeedsExpertReview, Status, CreatedAt, UpdatedAt) ` +
            `VALUES (${sqlN(code)}, ${sqlN(ko)}, ${sqlN(roman)}, ${sqlN(vi)}, ${sqlN(pos)}, ${sqlN(ex.ko)}, ${sqlN(ex.vi)}, N'TOPIK II', ${sqlN(topicName)}, 0, 0, 'Published', SYSDATETIME(), SYSDATETIME());`,
        )
      }
    }
  }

  console.log(`Executing Step A: ${insertedCount} new vocabularies to insert, ${reusedCount} existing to reuse/polish, 45 lesson titles to update...`)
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

  for (const [lessonNum, , , words] of CAOCAP2_CURRICULUM) {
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

  console.log(`Executing Step B: Rebuilding ${totalLinks} clean LessonVocabulary links for 45 Cao cấp 2 lessons...`)
  execSqlFile(`BEGIN TRAN;\n${linkStatements.join('\n')}\nCOMMIT TRAN;\n`)
  console.log('DONE! Cao cấp 2 flashcards and lesson titles have been 100% deduplicated.')
}

main().catch((err) => {
  console.error('FAILED:', err.message || err)
  process.exit(1)
})
