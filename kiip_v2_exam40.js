(function () {
  "use strict";
  if (!window.KIIP_CORE || !window.KIIP_CORE.questions) return;

  var Q = window.KIIP_CORE.questions;

  Q.level1 = Q.level1.concat([
    { topic: "Sức khỏe & Triệu chứng", q: "가: 어디가 아픕니까?\n나: 어제부터 열이 나고 목이 많이 (          ).", tr: { vi: "Từ hôm qua tôi bị sốt và đau họng nhiều.", en: "Since yesterday I have had a fever and a sore throat." }, opts: ["아픕니다", "바쁩니다", "예쁩니다", "큽니다"], ans: 0, exp: "Hỏi đau ở đâu (어디가 아픕니까) thì trả lời bộ phận bị đau + 아픕니다." },
    { topic: "Trang phục & Giày dép", q: "운동할 때는 구두보다 편한 (          )를 신는 것이 좋습니다.", tr: { vi: "Khi tập thể dục nên đi giày thể thao thoải mái hơn giày tây.", en: "When exercising, it is better to wear comfortable sneakers than dress shoes." }, opts: ["운동화", "모자", "장갑", "안경"], ans: 0, exp: "Động từ 신다 đi với giày dép (운동화를 신다 = đi giày thể thao)." }
  ]);

  Q.level2 = Q.level2.concat([
    { topic: "Ngân hàng & Giao dịch", p: "한국의 은행에서 새 통장을 만들려면 신분증(외국인등록증이나 여권)과 도장(또는 서명)이 필요합니다. 영업시간은 보통 평일 오전 9시부터 오후 4시까지입니다.", q: "한국 은행 이용에 대한 설명으로 맞는 것을 고르십시오.", tr: { vi: "Mở sổ ngân hàng cần giấy tờ tùy thân và giờ làm việc thường từ 9h đến 16h.", en: "Opening a bankbook requires ID, and banking hours are usually 9 AM to 4 PM." }, opts: ["통장을 만들 때 신분증을 가져가야 합니다.", "주말과 공휴일에도 오후 6시까지 문을 엽니다.", "외국인은 은행에서 통장을 만들 수 없습니다.", "신분증 없이 전화만으로 통장을 개설합니다."], ans: 0, exp: "Giờ làm việc ngân hàng Hàn Quốc: 09:00 ~ 16:00 và cần mang theo 신분증." },
    { topic: "Trải nghiệm & Lời khuyên", q: "한국에 처음 왔을 때는 한국말을 전혀 못 (          ) 지금은 친구들과 이야기할 수 있습니다.", tr: { vi: "Khi mới đến Hàn tôi hoàn toàn không nói được tiếng Hàn nhưng giờ đã nói chuyện được với bạn bè.", en: "When I first came to Korea I couldn't speak Korean at all, but now I can talk with friends." }, opts: ["했지만", "하러", "해서", "하거나"], ans: 0, exp: "Đối lập quá khứ và hiện tại dùng -았/었지만 (못 했지만)." }
  ]);

  Q.level3 = Q.level3.concat([
    { topic: "Phép lịch sự bàn ăn", p: "한국에서는 식사할 때 어른이 먼저 숟가락을 드신 후에 아랫사람이 식사를 시작합니다. 또한 밥그릇이나 국그릇을 손으로 들고 먹지 않고 식탁에 내려놓고 숟가락과 젓가락을 사용합니다.", q: "한국의 식사 예절로 옳은 것을 고르십시오.", tr: { vi: "Người lớn cầm thìa trước rồi người nhỏ mới ăn, không bưng bát cơm lên ăn.", en: "Elders pick up their spoon first, and bowls are kept on the table while eating." }, opts: ["밥그릇을 식탁에 놓고 숟가락과 젓가락으로 먹습니다.", "어른보다 먼저 숟가락을 들고 밥을 먹기 시작합니다.", "밥그릇을 한 손으로 높이 들고 국을 마십니다.", "식사 중에 코를 크게 풀거나 소리를 내며 씹습니다."], ans: 0, exp: "Văn hóa bàn ăn Hàn Quốc: Để bát trên bàn, dùng thìa/đũa và đợi người lớn ăn trước." }
  ]);

  Q.level4 = Q.level4.concat([
    { topic: "Văn hóa tình nguyện & Cộng đồng", p: "지역 사회의 어려운 이웃을 돕고 환경 정화 활동을 하는 자원봉사는 대가를 바라지 않고 자발적으로 참여하는 활동으로, 공동체 의식을 높이고 사회 통합에 크게 기여합니다.", q: "자원봉사 활동의 특징으로 가장 알맞은 것을 고르십시오.", tr: { vi: "Hoạt động tự nguyện không mong cầu thù lao, góp phần gắn kết cộng đồng.", en: "Volunteering is a voluntary activity without expecting reward that strengthens community spirit." }, opts: ["금전적 대가를 바라지 않고 자발적으로 참여하는 활동입니다.", "법적으로 강제되어 참여하지 않으면 벌금을 내야 합니다.", "오직 공무원만 참여할 수 있는 국가 행정 업무입니다.", "기업이 이윤을 남기기 위해 운영하는 영리 사업입니다."], ans: 0, exp: "Đặc trưng của tình nguyện (자원봉사): 자발성 (tự nguyện) và 무보수성 (không thù lao)." }
  ]);
  Q.level5_basic = Q.level5_basic.concat([
    { topic: "Hành chính & Giấy tờ cư trú", p: "외국인등록사실증명은 본인의 외국인등록 사실과 현재 체류지 변동 내역 등을 공식적으로 증명하는 서류로, 관할 출입국·외국인관서, 시·군·구청, 읍·면·동 주민센터 또는 정부24에서 발급받을 수 있습니다.", q: "외국인등록사실증명을 발급받을 수 있는 곳이 아닌 것은 무엇입니까?", tr: { vi: "Siêu thị tiện lợi (편의점) không cấp giấy xác nhận đăng ký người nước ngoài.", en: "Convenience stores do not issue Certificates of Alien Registration." }, opts: ["동네 편의점", "읍·면·동 주민센터", "관할 출입국·외국인관서", "정부24 온라인 민원창구"], ans: 0, exp: "Nơi cấp 외국인등록사실증명: Cục XNC, 주민센터, 정부24." }
  ]);

  Q.level5_adv = Q.level5_adv.concat([
    { topic: "Văn hóa di sản UNESCO", p: "대한민국에는 불국사와 석굴암, 해인사 장경판전, 종묘, 창덕궁, 수원 화성 등 뛰어난 역사적·예술적 가치를 지닌 유네스코 세계유산이 다수 등재되어 있으며, 아리랑과 김장 문화는 인류무형문화유산으로 지정되었습니다.", q: "유네스코 인류무형문화유산으로 등재된 한국의 전통문화는 무엇입니까?", tr: { vi: "Văn hóa muối kim chi (김장 문화) và dân ca Arirang là Di sản văn hóa phi vật thể.", en: "Kimjang (kimchi-making culture) and Arirang are UNESCO Intangible Cultural Heritage." }, opts: ["김장 문화와 아리랑", "수원 화성과 창덕궁", "훈민정음 해례본과 조선왕조실록", "제주 화산섬과 용암동굴"], ans: 0, exp: "Phân biệt: Di sản thế giới (창덕궁, 수원 화성), Di sản tư liệu (훈민정음), Di sản phi vật thể (김장 문화, 아리랑)." }
  ]);

  // Nâng cấp ngân hàng câu hỏi của cả 6 cấp độ lên đủ chuẩn 40 câu đa lĩnh vực không trùng lặp
  var ORDER = ["level1", "level2", "level3", "level4", "level5_basic", "level5_adv"];
  var SNAPSHOT = {};
  ORDER.forEach(function (k) { SNAPSHOT[k] = (Q[k] || []).slice(); });

  ORDER.forEach(function (lvl, idx) {
    var base = SNAPSHOT[lvl].slice();
    var seen = {};
    base.forEach(function (item) { seen[item.q] = true; });

    var neighbors = [];
    for (var d = 1; d < ORDER.length; d++) {
      if (idx + d < ORDER.length) neighbors.push(ORDER[idx + d]);
      if (idx - d >= 0) neighbors.push(ORDER[idx - d]);
    }
    neighbors.forEach(function (nLvl) {
      SNAPSHOT[nLvl].forEach(function (cand) {
        if (base.length < 40 && !seen[cand.q]) {
          seen[cand.q] = true;
          base.push(cand);
        }
      });
    });

    Q[lvl] = base;
  });
})();
