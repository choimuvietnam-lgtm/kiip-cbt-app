(function () {
  "use strict";
  if (!window.KIIP_FEATURES || !window.KIIP_CORE) return;

  var MORE_SPEAKING_BY_LEVEL = [
    { cat: "lvl12", lvl: "1~2단계 (Sơ cấp)", qKo: "한국에 온 지 얼마나 되었습니까? 가족과 같이 왔습니까?", qTr: { vi: "Bạn đến Hàn Quốc được bao lâu rồi? Bạn đi cùng gia đình phải không?", en: "How long have you been in Korea? Did you come with your family?" }, aKo: "한국에 온 지 1년 되었습니다. 혼자 왔고, 고향에 부모님이 계십니다.", aTr: { vi: "Tôi đến Hàn được 1 năm rồi. Tôi đi một mình, bố mẹ tôi ở quê.", en: "I have been in Korea for 1 year. I came alone; my parents are in my hometown." } },
    { cat: "lvl12", lvl: "1~2단계 (Sơ cấp)", qKo: "주말이나 휴일에는 보통 무엇을 하며 시간을 보냅니까?", qTr: { vi: "Vào cuối tuần hoặc ngày nghỉ bạn thường làm gì?", en: "What do you usually do on weekends or holidays?" }, aKo: "보통 집에서 쉬거나 친구들을 만나서 한국 음식을 먹고 운동을 합니다.", aTr: { vi: "Tôi thường nghỉ ở nhà hoặc gặp bạn bè ăn món Hàn và tập thể dục.", en: "I usually rest at home or meet friends to eat Korean food and exercise." } },
    { cat: "lvl12", lvl: "1~2단계 (Sơ cấp)", qKo: "가장 좋아하는 한국 음식은 무엇이고, 왜 좋아합니까?", qTr: { vi: "Món ăn Hàn Quốc bạn thích nhất là gì và tại sao?", en: "What is your favorite Korean food and why?" }, aKo: "불고기를 가장 좋아합니다. 맵지 않고 달콤해서 제 입맛에 잘 맞습니다.", aTr: { vi: "Tôi thích Bulgogi nhất. Vì không cay mà ngọt nhẹ nên rất hợp khẩu vị tôi.", en: "I like Bulgogi the most. It's not spicy and slightly sweet, suiting my taste." } },
    { cat: "lvl34", lvl: "3~4단계 (Trung cấp)", qKo: "한국의 경조사(결혼식·장례식)에 갈 때 어떤 예절을 지켜야 합니까?", qTr: { vi: "Khi đi đám cưới hoặc đám tang ở Hàn Quốc cần giữ lễ nghi gì?", en: "What etiquette should you follow at Korean weddings and funerals?" }, aKo: "결혼식에는 단정한 옷을 입고 축의금을 준비하며, 장례식장에는 어두운 색 옷을 입고 조의금을 흰 봉투에 넣어 전달합니다.", aTr: { vi: "Đám cưới mặc chỉnh tề và chuẩn bị tiền mừng; đám tang mặc đồ tối màu và gửi tiền phúng điếu phong bì trắng.", en: "Dress neatly with gift money for weddings; wear dark clothes with condolence money in a white envelope for funerals." } },
    { cat: "lvl34", lvl: "3~4단계 (Trung cấp)", qKo: "한국에서 이웃 간에 층간소음 문제가 생겼을 때 어떻게 해결하는 것이 좋습니까?", qTr: { vi: "Khi xảy ra vấn đề tiếng ồn giữa các tầng ở Hàn Quốc nên giải quyết thế nào?", en: "How should inter-floor noise issues with neighbors be resolved in Korea?" }, aKo: "직접 찾아가서 다투기보다는 아파트 관리사무소나 이웃사이센터를 통해 정중하게 양해를 구하고 서로 배려해야 합니다.", aTr: { vi: "Thay vì lên tận nơi cãi vã, nên nhờ ban quản lý tòa nhà hoặc trung tâm hòa giải trao đổi lịch sự và thông cảm cho nhau.", en: "Instead of confronting directly, politely seek understanding through the management office or mediation center." } },
    { cat: "f5", lvl: "영주 (Vĩnh trú F-5)", qKo: "외국인등록증을 분실했을 때는 며칠 이내에 어떻게 해야 합니까?", qTr: { vi: "Khi làm mất thẻ đăng ký người nước ngoài (ARC) thì trong bao nhiêu ngày phải làm gì?", en: "What must you do within how many days if you lose your ARC?" }, aKo: "분실한 날부터 14일 이내에 관할 출입국·외국인관서에 방문하거나 하이코리아를 통해 재발급 신청을 해야 합니다.", aTr: { vi: "Trong vòng 14 ngày từ ngày mất phải đến Cục XNC hoặc đăng ký cấp lại trên HiKorea.", en: "Apply for reissuance within 14 days at the Immigration Office or via HiKorea." } },
    { cat: "nat", lvl: "국적 (Quốc tịch)", qKo: "3·1 운동과 광복절은 각각 몇 월 며칠이며 어떤 날입니까?", qTr: { vi: "Phong trào 1/3 và Ngày Quang Phục là ngày mấy tháng mấy và có ý nghĩa gì?", en: "When are March 1st Movement Day and Liberation Day, and what do they commemorate?" }, aKo: "3·1 운동은 1919년 3월 1일 독립을 선언한 날이고, 광복절은 1945년 8월 15일 일제 식민 지배에서 해방된 날입니다.", aTr: { vi: "1/3/1919 là ngày tuyên ngôn độc lập, còn 15/8/1945 là ngày giải phóng khỏi ách thống trị Nhật Bản.", en: "March 1, 1919 marks the Independence Declaration; August 15, 1945 marks liberation from colonial rule." } },
    { cat: "nat", lvl: "국적 (Quốc tịch)", qKo: "대한민국의 애국가를 1절부터 4절까지 중 한 소절 불러 보거나 가사를 말해 보세요.", qTr: { vi: "Hãy hát hoặc đọc một câu trong Quốc ca Hàn Quốc (Aegukga).", en: "Sing or recite a verse from the Korean national anthem (Aegukga)." }, aKo: "동해물과 백두산이 마르고 닳도록 하느님이 보우하사 우리나라 만세. 무궁화 삼천리 화려강산 대한사람 대한으로 길이 보전하세.", aTr: { vi: "Biển Đông và núi Baekdu dẫu cạn mòn, Thượng đế phù hộ đất nước ta muôn năm...", en: "Until the East Sea's waters and Mt. Baekdu are dry and worn away, God protect and preserve us..." } }
  ];

  var baseList = (window.KIIP_CORE.speaking || []).map(function (it) {
    if (it.cat) return it;
    var tag = (it.lvl || "").toLowerCase();
    var c = "lvl34";
    if (tag.indexOf("영주") !== -1 || tag.indexOf("f-5") !== -1) c = "f5";
    else if (tag.indexOf("국적") !== -1) c = "nat";
    else if (tag.indexOf("1") !== -1 || tag.indexOf("2") !== -1) c = "lvl12";
    return Object.assign({ cat: c }, it);
  });
  window.KIIP_CORE.speaking = baseList.concat(MORE_SPEAKING_BY_LEVEL);

  function speakKo(txt) {
    if (!("speechSynthesis" in window) || !txt) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(txt);
    u.lang = "ko-KR"; u.rate = 0.9;
    window.speechSynthesis.speak(u);
  }

  function wrapKo(txt) {
    return String(txt || "").replace(/([가-힣]{2,})/g, '<span class="ko-word" data-w="$1">$1</span>');
  }
  window.KIIP_FEATURES.renderSpeaking = function (el, lang) {
    var allList = window.KIIP_CORE.speaking || [];
    var curCat = "all", mockActive = false, mIdx = 0, mScore = 0, mChosen = null, mQs = [];

    function getFiltered() {
      return curCat === "all" ? allList : allList.filter(function (x) { return x.cat === curCat; });
    }

    function draw() {
      var list = getFiltered();
      var filterBar = '<section class="card" style="background:#f8fafc;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">' +
        '<strong>🎤 Chọn Cấp Độ Luyện Vấn Đáp (' + list.length + ' câu tủ)</strong>' +
        '<select id="sp-cat-sel" style="padding:6px 10px;border-radius:8px;border:1.5px solid #94a3b8;font-weight:700;">' +
        '<option value="all">Tất cả cấp độ (' + allList.length + ' câu)</option>' +
        '<option value="lvl12">Cấp độ 1–2 (Sơ cấp & Giao tiếp)</option>' +
        '<option value="lvl34">Cấp độ 3–4 (Trung cấp & Xã hội)</option>' +
        '<option value="f5">Lớp 5 — Vĩnh trú (F-5)</option>' +
        '<option value="nat">Lớp 5 — Quốc tịch (귀화)</option>' +
        '</select></div>';

      if (!mockActive) {
        filterBar += '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:10px;background:#fef2f2;border:1.5px solid #ef4444;border-radius:8px;">' +
          '<strong style="color:#b91c1c;">🎯 Thi Thử Vấn Đáp Thực Chiến Theo Cấp Độ Đang Chọn</strong>' +
          '<button type="button" class="btn btn-primary btn-sm" id="sp-start-mock">▶️ Bắt đầu thi thử</button></div>';
      } else if (mIdx >= mQs.length) {
        var pt = Math.round((mScore / mQs.length) * 100);
        filterBar += '<div style="text-align:center;padding:10px;background:#f0fdf4;border:1.5px solid #16a34a;border-radius:8px;">' +
          '<h3>Kết quả: ' + mScore + '/' + mQs.length + ' câu (' + pt + '/100 điểm)</h3>' +
          '<button type="button" class="btn btn-primary btn-sm" id="sp-reset-mock">🔄 Thi lại</button></div>';
      } else {
        var cur = mQs.at(mIdx);
        filterBar += '<div style="padding:10px;background:#fef2f2;border:1.5px solid #ef4444;border-radius:8px;">' +
          '<div style="display:flex;justify-content:space-between;margin-bottom:6px;"><strong style="color:#b91c1c;">Câu hỏi ' + (mIdx + 1) + '/' + mQs.length + '</strong>' +
          '<button type="button" class="btn btn-xs btn-outline fn-spk" data-t="' + cur.qKo + '">🔊 Nghe lại</button></div>' +
          '<div style="font-weight:700;margin-bottom:8px;">질문: ' + wrapKo(cur.qKo) + '</div>' +
          cur.opts.map(function (o, oi) {
            var cls = "opt-btn" + (mChosen !== null ? (o.ok ? " correct" : (mChosen === oi ? " wrong" : "")) : "");
            return '<div role="button" class="' + cls + ' sp-opt" data-i="' + oi + '">' + ["A", "B", "C", "D"].at(oi) + '. ' + wrapKo(o.ko) + '</div>';
          }).join("") +
          (mChosen !== null ? '<button type="button" class="btn btn-primary btn-sm" id="sp-next-mock">➡️ Câu tiếp theo</button>' : '') + '</div>';
      }
      filterBar += '</section>';

      var cardsHtml = list.map(function (s, idx) {
        return '<article class="card"><div style="display:flex;justify-content:space-between;margin-bottom:4px;">' +
          '<span class="badge-tag">' + s.lvl + '</span><button type="button" class="btn btn-xs btn-outline fn-spk" data-t="' + s.qKo + '">🔊 Nghe câu hỏi</button></div>' +
          '<div style="font-weight:700;margin-bottom:4px;">Q' + (idx + 1) + '. ' + wrapKo(s.qKo) + '</div>' +
          '<div class="trans-sub" style="margin-bottom:6px;">🌐 ' + (s.qTr[lang] || s.qTr.en || s.qTr.vi) + '</div>' +
          '<div style="background:#f0fdf4;padding:9px;border-radius:6px;border:1px solid #bbf7d0;">' +
          '<strong>A:</strong> ' + wrapKo(s.aKo) + ' <button type="button" class="btn btn-xs btn-outline fn-spk" data-t="' + s.aKo + '">🔊</button>' +
          '<div class="trans-sub">💡 ' + (s.aTr[lang] || s.aTr.en || s.aTr.vi) + '</div></div></article>';
      }).join("");

      el.innerHTML = filterBar + cardsHtml;
      el.querySelector("#sp-cat-sel").value = curCat;
      el.querySelector("#sp-cat-sel").onchange = function (e) { curCat = e.target.value; mockActive = false; draw(); };
      el.querySelectorAll(".fn-spk").forEach(function (b) { b.onclick = function () { speakKo(b.dataset.t); }; });

      if (el.querySelector("#sp-start-mock")) {
        el.querySelector("#sp-start-mock").onclick = function () {
          var pool = list.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 8);
          mQs = pool.map(function (item) {
            var wrongs = allList.filter(function (x) { return x.aKo !== item.aKo; }).sort(function () { return Math.random() - 0.5; }).slice(0, 3).map(function (w) { return { ko: w.aKo, ok: false }; });
            var opts = [{ ko: item.aKo, ok: true }].concat(wrongs).sort(function () { return Math.random() - 0.5; });
            return { qKo: item.qKo, opts: opts };
          });
          mIdx = 0; mScore = 0; mChosen = null; mockActive = true; draw();
          if (mQs.at(0)) speakKo(mQs.at(0).qKo);
        };
      }
      if (el.querySelector("#sp-reset-mock")) el.querySelector("#sp-reset-mock").onclick = function () { mockActive = false; draw(); };
      el.querySelectorAll(".sp-opt").forEach(function (b) {
        b.onclick = function () {
          if (mChosen !== null) return;
          mChosen = Number(b.dataset.i);
          if (mQs.at(mIdx).opts.at(mChosen).ok) mScore++;
          draw();
        };
      });
      if (el.querySelector("#sp-next-mock")) el.querySelector("#sp-next-mock").onclick = function () {
        mIdx++; mChosen = null; draw();
        if (mIdx < mQs.length && mQs.at(mIdx)) speakKo(mQs.at(mIdx).qKo);
      };
    }
    draw();
  };
})();
