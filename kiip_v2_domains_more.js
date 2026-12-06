(function () {
  "use strict";
  if (!window.KIIP_CORE || !window.KIIP_CORE.questions) return;

  var Q = window.KIIP_CORE.questions;

  var MORE = {
    level1: [
      { topic: "Du lịch & Đặt vé", q: "가: 이번 휴가에 어디에 갈 겁니까?\n나: 기차표를 (          ) 부산에 가려고 합니다.", tr: { vi: "Tôi định đặt vé tàu hỏa để đi Busan vào kỳ nghỉ này.", en: "I plan to reserve a train ticket to go to Busan this vacation." }, opts: ["예매해서", "입어서", "신어서", "마셔서"], ans: 0, exp: "Đặt trước vé tàu/xe/phim dùng động từ 예매하다 (기차표를 예매하다)." },
      { topic: "Đi viện & Khám bệnh", q: "열이 나고 기침을 많이 해서 내과에서 (          )을 받았습니다.", tr: { vi: "Vì bị sốt và ho nhiều nên tôi đã khám bệnh ở khoa nội.", en: "Because I had a fever and coughed a lot, I got examined at internal medicine." }, opts: ["진료", "요리", "쇼핑", "운동"], ans: 0, exp: "Khám chữa bệnh tại bệnh viện dùng từ 진료 (진료를 받다 = được khám bệnh)." }
    ],
    level2: [
      { topic: "Tìm việc & Xin việc", p: "한국 회사에 취직하려면 먼저 자신의 학력과 경력, 자격증 등을 적은 '이력서'와 지원 동기를 쓴 '자기소개서'를 준비하여 회사에 제출해야 합니다.", q: "회사에 취직하기 위해 자신의 경력과 학력을 적어 내는 서류는 무엇입니까?", tr: { vi: "Sơ yếu lý lịch (이력서) ghi học vấn và kinh nghiệm để xin việc.", en: "A resume (이력서) listing education and work experience for job applications." }, opts: ["이력서", "처방전", "영수증", "성적표"], ans: 0, exp: "Hồ sơ xin việc cơ bản: 이력서 (Sơ yếu lý lịch/CV) và 자기소개서 (Thư tự giới thiệu)." },
      { topic: "Du lịch & Lưu trú", p: "경주는 신라의 천년 고도로 불국사, 석굴암, 첨성대 등 수많은 문화유산이 잘 보존되어 있어 국내외 관광객들이 많이 찾는 대표적인 역사 관광 도시입니다.", q: "신라의 수도였으며 불국사와 첨성대가 있는 역사 관광 도시는 어디입니까?", tr: { vi: "Gyeongju là cố đô nghìn năm của Silla với chùa Bulguksa và đài Cheomseongdae.", en: "Gyeongju is the thousand-year capital of Silla featuring Bulguksa and Cheomseongdae." }, opts: ["경주", "인천", "울산", "대전"], ans: 0, exp: "Cố đô của vương triều Silla (신라의 수도): Gyeongju (경주)." }
    ],
    level3: [
      { topic: "Tư vấn & Hỗ trợ cư trú", p: "한국에 거주하는 외국인이나 다문화가족이 언어 소통의 어려움이나 생활·법률 문제로 상담이 필요할 때는 다누리콜센터(1577-1366)나 외국인종합안내센터(1345)를 통해 모국어로 무료 상담을 받을 수 있습니다.", q: "외국인이 비자·체류 문제에 대해 모국어로 전화 상담을 받을 수 있는 대표 번호는 무엇입니까?", tr: { vi: "Tổng đài tư vấn tổng hợp cho người nước ngoài 1345.", en: "The Immigration Contact Center hotline 1345 for visa and stay inquiries." }, opts: ["1345", "114", "131", "119"], ans: 0, exp: "Tổng đài Xuất nhập cảnh 1345 tư vấn visa/cư trú bằng 20 ngôn ngữ." },
      { topic: "Đi viện & Bảo hiểm y tế", p: "국민건강보험에 가입된 직장인이나 지역가입자는 2년에 한 번씩 국가에서 실시하는 '일반건강검진'을 무료(또는 아주 적은 비용)로 받아 질병을 조기에 예방할 수 있습니다.", q: "한국의 국가 건강검진 제도에 대한 설명으로 옳은 것을 고르십시오.", tr: { vi: "Người tham gia bảo hiểm y tế được khám sức khỏe tổng quát định kỳ 2 năm/lần.", en: "Health insurance subscribers receive regular general health checkups every 2 years." }, opts: ["건강보험 가입자는 주기적으로 국가 건강검진을 받을 수 있습니다.", "건강검진은 한국 국적자만 받을 수 있고 외국인은 제외됩니다.", "병원에 입원해 수술을 받은 사람만 검진 대상이 됩니다.", "건강검진을 받으려면 매년 수백만 원의 비용을 내야 합니다."], ans: 0, exp: "Người nước ngoài tham gia 국민건강보험 được hưởng chế độ khám sức khỏe định kỳ (국가건강검진)." }
    ],
    level4: [
      { topic: "Tìm việc & Phỏng vấn", p: "면접시험은 지원자의 직무 능력과 태도를 직접 평가하는 중요한 과정입니다. 면접 시간 10분 전까지 도착하여 단정한 복장을 갖추고, 질문자의 눈을 바라보며 공손하고 명확하게 대답하는 것이 좋습니다.", q: "면접시험에 임하는 올바른 태도로 알맞은 것을 고르십시오.", tr: { vi: "Đến trước 10 phút, ăn mặc chỉnh tề và trả lời lịch sự, rõ ràng.", en: "Arrive 10 minutes early, dress neatly, and answer politely and clearly." }, opts: ["면접 시간보다 여유 있게 도착해 단정한 태도로 질문에 답합니다.", "면접관의 질문이 끝나기 전에 말을 끊고 자기 이야기만 합니다.", "편안한 인상을 주기 위해 슬리퍼와 반바지 차림으로 참석합니다.", "정확한 시간보다 20분 정도 늦게 도착하는 것이 예의입니다."], ans: 0, exp: "Kỹ năng phỏng vấn xin việc (면접 예절): Đến sớm 10 phút, trang phục lịch sự, trả lời rõ ràng." },
      { topic: "Tư vấn tâm lý & Việc làm", p: "지방자치단체가 운영하는 '외국인주민지원센터'와 고용노동부의 '고용복지플러스센터'에서는 구직자를 위한 무료 취업 알선, 직업 훈련 교육, 심리 상담 및 한국 생활 적응 프로그램을 제공하고 있습니다.", q: "취업을 준비하는 외국인이 직업 훈련과 구직 상담을 받을 수 있는 기관은 어디입니까?", tr: { vi: "Trung tâm Việc làm & Phúc lợi (고용복지플러스센터) và Trung tâm Hỗ trợ cư dân nước ngoài.", en: "Employment Welfare Plus Centers and Foreign Resident Support Centers." }, opts: ["고용복지플러스센터 및 외국인주민지원센터", "한국은행 화폐박물관", "기상청 예보국", "국립중앙과학관"], ans: 0, exp: "Nơi tư vấn việc làm và đào tạo nghề miễn phí: 고용복지플러스센터 & 외국인주민지원센터." }
    ],
    level5_basic: [
      { topic: "Lịch sử Hàn Quốc (Cổ - Trung đại)", p: "고려는 918년 왕건이 건국한 나라로, 불교를 숭상하여 팔만대장경을 조판하였고 세계 최초로 금속활자를 발명하였으며 아름다운 비취색의 고려청자를 제작하는 등 찬란한 문화를 꽃피웠습니다.", q: "고려 시대의 문화유산과 업적으로 옳지 않은 것은 무엇입니까?", tr: { vi: "Hangeul (훈민정음) được sáng tạo vào thời Joseon, không phải thời Goryeo.", en: "Hangeul (Hunminjeongeum) was created during Joseon, not Goryeo." }, opts: ["훈민정음 창제", "팔만대장경 조판", "세계 최초 금속활자 발명", "상감청자(고려청자) 제작"], ans: 0, exp: "Goryeo: 팔만대장경, 금속활자, 고려청자. Còn 훈민정음 do Vua Sejong sáng tạo thời Joseon." },
      { topic: "Tư vấn & Giải quyết tranh chấp", p: "한국 생활 중 법률 문제나 임금체불, 임대차 분쟁 등이 발생했을 때 무료 법률 상담을 원하면 '대한법률구조공단(132)'을 이용하고, 물건 구매 후 피해 구제는 '한국소비자원(1372)'에 상담을 신청할 수 있습니다.", q: "소비자 피해 구제 상담 전화번호와 무료 법률 상담 전화번호가 바르게 짝지어진 것은 무엇입니까?", tr: { vi: "Tư vấn người tiêu dùng là 1372, tư vấn pháp luật miễn phí là 132.", en: "Consumer counseling is 1372, and free legal aid is 132." }, opts: ["소비자 상담: 1372 / 법률 상담: 132", "소비자 상담: 112 / 법률 상담: 119", "소비자 상담: 131 / 법률 상담: 114", "소비자 상담: 1339 / 법률 상담: 182"], ans: 0, exp: "Đầu số tư vấn chuyên biệt: 한국소비자원 (1372) và 대한법률구조공단 (132)." }
    ],
    level5_adv: [
      { topic: "Lịch sử Cận - Hiện đại Hàn Quốc", p: "1919년 3·1 운동 직후 독립운동가들은 중국 상하이에 '대한민국 임시정부'를 수립하여 체계적인 독립운동을 전개하였고, 1945년 8월 15일 광복을 맞이한 뒤 1948년 8월 15일 대한민국 정부가 수립되었습니다.", q: "대한민국 임시정부가 수립된 계기가 된 역사적 사건은 무엇입니까?", tr: { vi: "Chính phủ lâm thời Đại Hàn Dân Quốc được thành lập ngay sau Phong trào 1/3 (1919).", en: "The Provisional Government of the Republic of Korea was established right after the March 1st Movement (1919)." }, opts: ["1919년 3·1 운동", "1950년 6·25 전쟁", "1988년 서울 올림픽", "1997년 외환 위기"], ans: 0, exp: "Mốc lịch sử: 3·1 운동 (3/1919) → Thành lập 대한민국 임시정부 tại Thượng Hải (4/1919)." },
      { topic: "Du lịch & Di sản thiên nhiên", p: "제주도는 한라산, 성산 일출봉, 만장굴 등 독특한 화산 지형과 아름다운 자연경관을 간직하고 있어 유네스코 세계자연유산, 생물권보전지역, 세계지질공원의 3관왕을 달성한 대한민국 대표 관광지입니다.", q: "제주도가 유네스코 자연과학 분야 3관왕으로 지정된 주요 배경은 무엇입니까?", tr: { vi: "Nhờ địa hình núi lửa độc đáo như núi Hallasan, đỉnh Seongsan Ilchulbong và hang dung nham Manjanggul.", en: "Due to unique volcanic landforms like Mt. Hallasan, Seongsan Ilchulbong, and Manjanggul Lava Tube." }, opts: ["한라산과 용암동굴 등 뛰어난 화산 지형과 자연경관", "조선 시대 왕궁과 종묘가 집중되어 있어서", "고려 시대의 금속활자 인쇄소가 위치해 있어서", "한국의 최대 중화학 공업 단지가 밀집해 있어서"], ans: 0, exp: "Đảo Jeju nổi tiếng với địa chất núi lửa (화산 지형) và đạt danh hiệu 3 vương miện UNESCO." }
    ]
  };

  Object.keys(MORE).forEach(function (lvl) {
    if (!Array.isArray(Q[lvl])) return;
    var exist = {};
    Q[lvl].forEach(function (item) { exist[item.q] = true; });
    var added = MORE[lvl].filter(function (item) { return !exist[item.q]; });
    Q[lvl] = added.concat(Q[lvl]).slice(0, 40);
  });
})();
