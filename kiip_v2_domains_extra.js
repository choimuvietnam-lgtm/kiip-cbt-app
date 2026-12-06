(function () {
  "use strict";
  if (!window.KIIP_CORE || !window.KIIP_CORE.questions) return;

  var Q = window.KIIP_CORE.questions;

  var EXTRA = {
    level1: [
      { topic: "Thể thao & Vận động", q: "가: 무슨 운동을 좋아합니까?\n나: 저는 주말마다 공원에서 축구를 (          ).", tr: { vi: "Cuối tuần nào tôi cũng đá bóng ở công viên.", en: "I play soccer at the park every weekend." }, opts: ["합니다", "봅니다", "읽습니다", "마십니다"], ans: 0, exp: "Chơi các môn thể thao như bóng đá, bóng rổ dùng động từ 하다 (축구를 하다)." },
      { topic: "Y tế & Bệnh viện", q: "이가 너무 아파서 오늘 오후에 (          )에 가려고 합니다.", tr: { vi: "Vì đau răng quá nên chiều nay tôi định đi nha khoa.", en: "My tooth hurts so much that I plan to go to the dentist this afternoon." }, opts: ["치과", "안과", "내과", "이비인후과"], ans: 0, exp: "Đau răng (이가 아프다) thì đến Nha khoa (치과); mắt: 안과, nội khoa: 내과, tai mũi họng: 이비인후과." }
    ],
    level2: [
      { topic: "Trường học & Học tập", p: "한국의 초등학교는 보통 3월에 새 학기가 시작됩니다. 입학식 날에는 신입생과 부모님이 함께 학교에 가서 선생님을 만나고 교실을 둘러봅니다.", q: "한국 초등학교의 새 학기는 몇 월에 시작합니까?", tr: { vi: "Học kỳ mới của trường tiểu học Hàn Quốc bắt đầu vào tháng 3.", en: "The new school year for Korean elementary schools starts in March." }, opts: ["3월", "1월", "6월", "9월"], ans: 0, exp: "Năm học mới tại Hàn Quốc bắt đầu vào tháng 3 (3월 새 학기)." },
      { topic: "Cứu hộ & An toàn", p: "물놀이를 할 때는 들어가기 전에 반드시 준비운동을 해야 합니다. 만약 물에 빠진 사람을 발견하면 직접 뛰어들지 말고 주위에 큰 소리로 알린 뒤 119에 신고하고 구명조끼나 튜브를 던져 주어야 합니다.", q: "물에 빠진 사람을 발견했을 때 올바른 구조 방법은 무엇입니까?", tr: { vi: "Hô hoán xung quanh, gọi 119 và ném áo phao hoặc phao cứu sinh.", en: "Alert others loudly, call 119, and throw a life jacket or tube." }, opts: ["119에 신고하고 주위의 튜브나 구명조끼를 던져 줍니다.", "수영을 못해도 즉시 물속으로 직접 뛰어듭니다.", "아무에게도 알리지 않고 조용히 집으로 돌아갑니다.", "구조대가 올 때까지 사진만 찍으며 기다립니다."], ans: 0, exp: "Nguyên tắc cứu hộ đuối nước: Không tự ý nhảy xuống, gọi 119 và ném vật nổi." }
    ],
    level3: [
      { topic: "Thể thao & Văn hóa cổ vũ", p: "한국에서는 태권도가 대표적인 전통 무예이자 국기(國技)로 널리 보급되어 있습니다. 또한 프로야구와 프로축구 경기가 열리면 관중들이 응원가를 함께 부르며 열정적으로 응원하는 독특한 스포츠 문화를 볼 수 있습니다.", q: "한국의 전통 무예이자 세계적인 올림픽 종목으로 자리 잡은 운동은 무엇입니까?", tr: { vi: "Taekwondo là môn võ truyền thống tiêu biểu của Hàn Quốc.", en: "Taekwondo is Korea's representative traditional martial art." }, opts: ["태권도", "스모", "쿵후", "크리켓"], ans: 0, exp: "Quốc võ truyền thống của Hàn Quốc là Taekwondo (태권도)." },
      { topic: "Y tế & Cấp cứu", p: "밤늦은 시간이나 공휴일에 갑자기 배가 아프거나 열이 날 때는 문을 연 동네 병원이나 '휴일지킴이약국'을 인터넷이나 119, 129(보건복지상담센터) 전화를 통해 안내받을 수 있습니다.", q: "주말이나 밤에 문을 연 병원과 약국을 안내받을 수 있는 전화번호는 무엇입니까?", tr: { vi: "Có thể hỏi thông tin bệnh viện/nhà thuốc mở cửa ban đêm qua 119 hoặc 129.", en: "You can find open hospitals and pharmacies at night via 119 or 129." }, opts: ["119 또는 129", "114", "131", "182"], ans: 0, exp: "Tổng đài tư vấn Y tế & Phúc lợi 129 hoặc Cấp cứu 119 hỗ trợ tìm bệnh viện trực đêm/ngày lễ." }
    ],
    level4: [
      { topic: "Báo chí & Truyền thông", p: "언론(신문, 방송, 인터넷 뉴스)은 사회의 주요 사건을 신속하고 정확하게 전달하여 국민의 알 권리를 보장하고, 권력 기관을 감시·비판하는 중요한 역할을 합니다. 따라서 기자는 사실에 근거한 공정한 보도를 해야 합니다.", q: "민주 사회에서 언론이 수행하는 가장 중요한 역할로 알맞은 것을 고르십시오.", tr: { vi: "Đảm bảo quyền được biết của người dân và giám sát, phản biện quyền lực một cách công bằng.", en: "Guarantee citizens' right to know and fairly monitor and critique power." }, opts: ["사실에 근거한 공정한 보도로 국민의 알 권리를 보장합니다.", "확인되지 않은 소문을 과장하여 조회수만 높입니다.", "특정 집단의 이익만을 위해 편파적인 기사를 씁니다.", "정부의 정책을 무조건 칭찬하고 비판은 금지합니다."], ans: 0, exp: "Vai trò cốt lõi của báo chí (언론): 국민의 알 권리 보장 (đảm bảo quyền được biết) & 공정 보도 (đưa tin công bằng)." },
      { topic: "Trường học & Học bổng", p: "한국의 대학과 지방자치단체에서는 외국인 유학생과 다문화가정 자녀들이 학업에 전념할 수 있도록 성적 우수 장학금, 생활비 지원 장학금, 한국어 능력 우수 장학금 등 다양한 장학 제도를 운영하고 있습니다.", q: "윗글의 내용과 일치하는 것을 고르십시오.", tr: { vi: "Các trường đại học và địa phương có nhiều chế độ học bổng cho du học sinh và con em gia đình đa văn hóa.", en: "Universities and local governments offer various scholarships for international students and multicultural children." }, opts: ["다문화가정 자녀와 외국인 유학생을 위한 다양한 장학 제도가 있습니다.", "외국인 학생은 성적이 좋아도 장학금을 받을 수 없습니다.", "장학금은 오직 초등학생에게만 지급됩니다.", "한국어 능력과 관련된 장학금은 전혀 없습니다."], ans: 0, exp: "Chính sách hỗ trợ giáo dục cho du học sinh và con em gia đình đa văn hóa tại Hàn Quốc." }
    ],
    level5_basic: [
      { topic: "Cứu hộ & Kỹ năng sinh tồn", p: "심정지 환자가 발생했을 때 최초 목격자가 즉시 심폐소생술(CPR)을 시행하면 환자의 생존율을 2배 이상 높일 수 있습니다. 119에 먼저 신고한 뒤, 가슴 중앙을 분당 100~120회 속도로 강하고 빠르게 압박해야 합니다.", q: "심정지 환자를 발견했을 때 올바른 응급처치 순서와 방법은 무엇입니까?", tr: { vi: "Gọi 119 trước, sau đó ép tim ngoài lồng ngực (CPR) 100–120 lần/phút.", en: "Call 119 first, then perform chest compressions (CPR) at 100–120 beats per minute." }, opts: ["119에 신고한 후 가슴 중앙을 분당 100~120회 속도로 압박합니다.", "환자에게 찬물을 많이 마시게 한 뒤 눕혀 둡니다.", "119 신고는 나중에 하고 혼자서 1시간 동안 기다립니다.", "환자의 팔과 다리를 주무르며 움직이지 못하게 묶어 둡니다."], ans: 0, exp: "Quy trình cấp cứu ngừng tim (심폐소생술 CPR): Gọi 119 → Ép tim 100~120 lần/phút." },
      { topic: "Báo chí & Quyền riêng tư", p: "언론 보도로 인해 개인의 사생활이 침해되거나 잘못된 기사로 명예가 훼손된 경우, 피해자는 언론중재위원회에 정정보도나 반론보도 및 손해배상을 청구하여 권리를 구제받을 수 있습니다.", q: "잘못된 언론 보도로 피해를 입었을 때 구제를 신청할 수 있는 기관은 어디입니까?", tr: { vi: "Có thể khiếu nại lên Ủy ban Trọng tài Báo chí (언론중재위원회) để yêu cầu cải chính.", en: "You can apply for relief at the Press Arbitration Commission for inaccurate media reports." }, opts: ["언론중재위원회", "기상청", "관세청", "산림청"], ans: 0, exp: "Cơ quan giải quyết khiếu nại sai phạm báo chí: 언론중재위원회 (Ủy ban Trọng tài Báo chí)." }
    ],
    level5_adv: [
      { topic: "Thể thao & Sự kiện quốc tế", p: "대한민국은 1988년 서울 하계 올림픽, 2002년 한·일 월드컵, 2018년 평창 동계 올림픽 등 세계적인 국제 스포츠 대회를 성공적으로 개최하여 국가 위상을 높이고 세계 평화와 화합에 기여했습니다.", q: "대한민국이 개최한 국제 스포츠 대회에 대한 설명으로 옳은 것을 고르십시오.", tr: { vi: "Hàn Quốc đã tổ chức thành công Olympic Mùa hè Seoul 1988, World Cup 2002 và Olympic Mùa đông PyeongChang 2018.", en: "South Korea successfully hosted the 1988 Seoul Summer Olympics, 2002 World Cup, and 2018 PyeongChang Winter Olympics." }, opts: ["1988년 서울 하계 올림픽과 2018년 평창 동계 올림픽을 모두 개최했습니다.", "대한민국은 아직 한 번도 올림픽을 개최한 적이 없습니다.", "2002년 월드컵은 평창에서 단독으로 개최되었습니다.", "1988년 서울 올림픽은 동계 올림픽이었습니다."], ans: 0, exp: "Các sự kiện thể thao quốc tế tiêu biểu của Hàn Quốc: 1988 서울 올림픽, 2002 월드컵, 2018 평창 동계올림픽." },
      { topic: "Y tế & Hiến máu nhân đạo", p: "헌혈은 수혈이 필요한 환자의 생명을 구하는 유일한 수단으로, 건강한 국민이 자신의 혈액을 무상으로 기증하는 고귀한 생명 나눔 활동입니다. 헌혈에 참여하면 기본적인 혈액 검사 결과도 확인할 수 있습니다.", q: "헌혈에 대한 설명으로 옳은 것을 고르십시오.", tr: { vi: "Hiến máu là hoạt động tự nguyện không thù lao giúp cứu sống bệnh nhân cần truyền máu.", en: "Blood donation is a voluntary, unpaid act that saves lives of patients needing transfusions." }, opts: ["수혈이 필요한 환자의 생명을 구하기 위해 무상으로 혈액을 기증하는 활동입니다.", "헌혈을 하면 반드시 높은 금전적 대가를 법적으로 지급받습니다.", "혈액은 공장에서 인공적으로 대량 생산할 수 있어 헌혈이 필요 없습니다.", "미성년자나 성인 모두 평생 단 한 번만 헌혈할 수 있습니다."], ans: 0, exp: "Ý nghĩa của Hiến máu (헌혈): 무상 기증 (hiến tặng tự nguyện không thù lao) & 생명 나눔 (chia sẻ sự sống)." }
    ]
  };

  // Đưa các câu hỏi 5 lĩnh vực mới lên đầu mỗi cấp độ để luôn xuất hiện trong đề 40 câu
  Object.keys(EXTRA).forEach(function (lvl) {
    if (!Array.isArray(Q[lvl])) return;
    var exist = {};
    Q[lvl].forEach(function (item) { exist[item.q] = true; });
    var added = EXTRA[lvl].filter(function (item) { return !exist[item.q]; });
    Q[lvl] = added.concat(Q[lvl]).slice(0, 40);
  });
})();
