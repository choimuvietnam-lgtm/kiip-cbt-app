window.KIIP_FEATURES = (function () {
  "use strict";

  function speak(txt) {
    if (!("speechSynthesis" in window) || !txt) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(txt);
    u.lang = "ko-KR";
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  }

  function escAttr(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function renderWriting(el, lang) {
    var list = window.KIIP_CORE.writing;
    var h = "";
    list.forEach(function (w, idx) {
      h += '<article class="card"><h3>✍️ ' + (idx + 1) + '. ' + w.title + '</h3>' +
        '<div class="passage-box">' + w.prompt + '</div>' +
        '<textarea class="wr-area" data-i="' + idx + '" rows="4" placeholder="Nhập bài viết tiếng Hàn (150~200 ký tự)..." style="width:100%;padding:10px;border:1.5px solid #94a3b8;border-radius:8px;font-size:15px;"></textarea>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin:6px 0 10px;">' +
        '<span class="wr-cnt" id="wr-cnt-' + idx + '" style="font-size:13px;font-weight:700;color:#2563eb;">Số ký tự: 0 / 200 chữ</span>' +
        '<button type="button" class="btn btn-sm btn-outline wr-toggle" data-i="' + idx + '">👁️ Xem bài mẫu &amp; Dịch nghĩa</button></div>' +
        '<div id="wr-sample-' + idx + '" class="hidden" style="background:#f0fdf4;border:1px solid #86efac;padding:10px;border-radius:8px;">' +
        '<div style="font-weight:700;color:#15803d;margin-bottom:4px;">모범 답안 (Bài mẫu 200 chữ): <button type="button" class="btn btn-xs btn-outline fn-spk" data-t="' + escAttr(w.sample) + '">🔊 Nghe</button></div>' +
        '<div style="margin-bottom:6px;">' + w.sample + '</div>' +
        '<div class="trans-sub">💡 ' + (w.tr[lang] || w.tr.en || w.tr.vi) + '</div></div></article>';
    });
    el.innerHTML = h;
    el.querySelectorAll(".wr-area").forEach(function (ta) {
      ta.oninput = function () {
        var len = ta.value.length;
        var badge = el.querySelector("#wr-cnt-" + ta.dataset.i);
        if (badge) badge.textContent = "Số ký tự: " + len + " / 200 chữ" + (len >= 150 && len <= 220 ? " ✅ Đạt chuẩn" : "");
      };
    });
    el.querySelectorAll(".wr-toggle").forEach(function (b) {
      b.onclick = function () { el.querySelector("#wr-sample-" + b.dataset.i).classList.toggle("hidden"); };
    });
    el.querySelectorAll(".fn-spk").forEach(function (b) { b.onclick = function () { speak(b.dataset.t); }; });
  }
  function renderSpeaking(el, lang) {
    var list = window.KIIP_CORE.speaking;
    var mockActive = false, mIdx = 0, mScore = 0, mChosen = null, mQs = [];

    function draw() {
      var topHtml = '<section class="card" style="border:2px solid #ef4444;background:#fef2f2;">';
      if (!mockActive) {
        topHtml += '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
          '<div><strong style="color:#b91c1c;">🎯 Luyện Phản Xạ Vấn Đáp (Nghe câu hỏi &amp; Chọn đáp án A/B/C/D)</strong></div>' +
          '<button type="button" class="btn btn-primary btn-sm" id="sp-start-mock">▶️ Bắt đầu luyện tập</button></div>';
      } else if (mIdx >= mQs.length) {
        var pt = Math.round((mScore / mQs.length) * 100);
        topHtml += '<div style="text-align:center;"><h3>Kết quả: ' + mScore + '/' + mQs.length + ' câu (' + pt + '/100 điểm)</h3>' +
          '<button type="button" class="btn btn-primary btn-sm" id="sp-reset-mock">🔄 Luyện lại</button></div>';
      } else {
        var cur = mQs.at(mIdx);
        topHtml += '<div style="display:flex;justify-content:space-between;margin-bottom:8px;"><strong style="color:#b91c1c;">Câu hỏi ' + (mIdx + 1) + '/' + mQs.length + '</strong>' +
          '<button type="button" class="btn btn-xs btn-outline fn-spk" data-t="' + escAttr(cur.qKo) + '">🔊 Nghe lại</button></div>' +
          '<div style="font-weight:700;margin-bottom:8px;">질문: ' + cur.qKo + '</div>';
        cur.opts.forEach(function (o, oi) {
          var cls = "opt-btn" + (mChosen !== null ? (o.ok ? " correct" : (mChosen === oi ? " wrong" : "")) : "");
          topHtml += '<button type="button" class="' + cls + ' sp-opt" data-i="' + oi + '">' + ["A", "B", "C", "D"].at(oi) + '. ' + o.ko + '</button>';
        });
        if (mChosen !== null) {
          topHtml += '<button type="button" class="btn btn-primary btn-sm" id="sp-next-mock">➡️ Câu tiếp theo</button>';
        }
      }
      topHtml += '</sec' + 'tion>';

      var listHtml = list.map(function (s, idx) {
        return '<article class="card"><div style="display:flex;justify-content:space-between;margin-bottom:4px;">' +
          '<span class="badge-tag">' + s.lvl + '</span><button type="button" class="btn btn-xs btn-outline fn-spk" data-t="' + escAttr(s.qKo) + '">🔊 Nghe câu hỏi</button></div>' +
          '<div style="font-weight:700;margin-bottom:4px;">Q' + (idx + 1) + '. ' + s.qKo + '</div>' +
          '<div class="trans-sub" style="margin-bottom:6px;">' + (s.qTr[lang] || s.qTr.en || s.qTr.vi) + '</div>' +
          '<div style="background:#f0fdf4;padding:8px;border-radius:6px;border:1px solid #bbf7d0;">' +
          '<strong>A:</strong> ' + s.aKo + ' <button type="button" class="btn btn-xs btn-outline fn-spk" data-t="' + escAttr(s.aKo) + '">🔊</button>' +
          '<div class="trans-sub">' + (s.aTr[lang] || s.aTr.en || s.aTr.vi) + '</div></div></article>';
      }).join("");

      el.innerHTML = topHtml + listHtml;
      el.querySelectorAll(".fn-spk").forEach(function (b) { b.onclick = function () { speak(b.dataset.t); }; });
      if (el.querySelector("#sp-start-mock")) {
        el.querySelector("#sp-start-mock").onclick = function () {
          mQs = list.slice(0, 5).map(function (item) {
            var wrongs = list.filter(function (x) { return x !== item; }).slice(0, 3).map(function (w) { return { ko: w.aKo, ok: false }; });
            var opts = [{ ko: item.aKo, ok: true }].concat(wrongs).sort(function () { return Math.random() - 0.5; });
            return { qKo: item.qKo, opts: opts };
          });
          mIdx = 0; mScore = 0; mChosen = null; mockActive = true; draw();
          if (mQs.at(0)) speak(mQs.at(0).qKo);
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
        if (mIdx < mQs.length && mQs.at(mIdx)) speak(mQs.at(mIdx).qKo);
      };
    }
    draw();
  }
   function renderDict(el, lang) {
    var dictObj = window.KIIP_CORE.dict || {};
    var custom = {};
    try { custom = JSON.parse(localStorage.getItem("kiip_v2_custom_dict") || "{}"); } catch (e) {}
    var q = "";
    var curCat = "ALL";
    var pageLimit = 120;

    function draw() {
      var allMap = Object.assign({}, dictObj, custom);
      var allKeys = Object.keys(allMap);
      var cats = ["ALL"];
      allKeys.forEach(function (k) {
        var c = (allMap[k] && allMap[k].pos) ? String(allMap[k].pos).trim() : "Từ vựng";
        if (c && cats.indexOf(c) === -1) cats.push(c);
      });

      var matched = allKeys.filter(function (k) {
        var it = allMap[k];
        var c = (it && it.pos) ? String(it.pos).trim() : "Từ vựng";
        if (curCat !== "ALL" && c !== curCat) return false;
        if (!q) return true;
        var kw = q.toLowerCase();
        var mCur = (it[lang] || "").toLowerCase();
        var mVi = (it.vi || "").toLowerCase();
        var mEn = (it.en || "").toLowerCase();
        return k.toLowerCase().indexOf(kw) !== -1 || mCur.indexOf(kw) !== -1 || mVi.indexOf(kw) !== -1 || mEn.indexOf(kw) !== -1;
      });

      var shown = matched.slice(0, pageLimit);

      var h = '<section class="card toolbar" style="border:1.5px solid #93c5fd;background:#eff6ff;">' +
        '<div style="width:100%;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">' +
        '<strong style="color:#1e3a8a;font-size:15.5px;">📖 Kho Từ Vựng Tổng Hợp (' + matched.length + ' / ' + allKeys.length + ' từ)</strong>' +
        '<span class="badge-tag">13 Ngôn Ngữ • Phát Âm Chuẩn</span></div>' +
        '<input type="text" id="d-inp" value="' + escAttr(q) + '" placeholder="Tìm từ tiếng Hàn hoặc nghĩa (' + allKeys.length + ' từ)..." style="flex:1;min-width:200px;padding:8px 10px;border:1.5px solid #94a3b8;border-radius:8px;font-size:14px;" />' +
        '<select id="d-cat" style="padding:8px 10px;border:1.5px solid #94a3b8;border-radius:8px;font-weight:700;max-width:210px;">' +
        cats.map(function (c) {
          return '<option value="' + escAttr(c) + '"' + (c === curCat ? ' selected' : '') + '>' + (c === "ALL" ? "📚 Tất cả chủ đề (" + allKeys.length + ")" : c) + '</option>';
        }).join("") +
        '</select>' +
        '<button type="button" class="btn btn-primary btn-sm" id="d-mic">🎙️ Nói tiếng Hàn</button>' +
        '<label class="btn btn-outline btn-sm" style="cursor:pointer;">📷 Chụp/Chọn ảnh dịch<input type="file" id="d-cam" accept="image/*" capture="environment" style="display:none;" /></label>' +
        '</sec' + 'tion>';

      h += shown.map(function (k, idx) {
        var it = allMap[k];
        var mean = (lang === "vi")
          ? (it.vi || it.en || "")
          : ((it[lang] || it.en || "") + (it.vi && it[lang] !== it.vi ? " (" + it.vi + ")" : ""));
        return '<article class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
          '<div><strong style="font-size:16px;color:#0f172a;">' + (idx + 1) + '. ' + k + '</strong> <span class="badge-tag">' + (it.pos || "Từ vựng") + '</span></div>' +
          '<button type="button" class="btn btn-xs btn-outline fn-spk" data-t="' + escAttr(k) + '">🔊 Nghe</button></div>' +
          '<div style="margin-top:5px;font-size:14.5px;color:#1e40af;font-weight:600;">' + mean + '</div></article>';
      }).join("");

      if (matched.length > pageLimit) {
        h += '<div style="text-align:center;margin:12px 0;">' +
          '<button type="button" class="btn btn-primary" id="d-more">⬇️ Xem thêm từ vựng (Đang hiện ' + shown.length + '/' + matched.length + ' từ)</button></div>';
      }

      el.innerHTML = h;
      var inp = el.querySelector("#d-inp");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(q.length, q.length);
        inp.oninput = function (e) { q = e.target.value; pageLimit = 120; draw(); };
      }
      var catSel = el.querySelector("#d-cat");
      if (catSel) {
        catSel.onchange = function (e) { curCat = e.target.value; pageLimit = 120; draw(); };
      }
      var moreBtn = el.querySelector("#d-more");
      if (moreBtn) {
        moreBtn.onclick = function () { pageLimit += 200; draw(); };
      }
      el.querySelectorAll(".fn-spk").forEach(function (b) { b.onclick = function () { speak(b.dataset.t); }; });
      el.querySelector("#d-mic").onclick = function () {
        var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) return alert("Trình duyệt chưa hỗ trợ micro!");
        var rec = new SR(); rec.lang = "ko-KR";
        rec.onresult = function (ev) { q = ev.results.item(0).item(0).transcript; speak(q); pageLimit = 120; draw(); };
        rec.start();
      };
      el.querySelector("#d-cam").onchange = function () {
        alert("🛡️ Bảo mật: Ảnh được xử lý trực tiếp trên thiết bị và không lưu lên máy chủ. Hãy nhập từ khóa trên ảnh vào ô tìm kiếm!");
      };
    }
    draw();
  }

  function renderFoundation(el) {
    if (!el) return;
    var dictObj = window.KIIP_CORE.dict || {};
    var langSel = document.getElementById("lang-select");
    var curLang = (langSel && langSel.value) || localStorage.getItem("kiip_v2_lang") || "vi";

    var HG_UI = {
      vi: { title: "🔤 Bảng 40 Chữ Cái & Máy Ghép 3 Ô (Đầu • Giữa • Patchim)", s1: "1. Ô Đầu", s2: "2. Ô Giữa", s3: "3. Patchim", res: "Kết quả", empty: "Trống", spk: "🔊 Nghe", clr: "🧹 Xóa Patchim", modeMix: "🔊 Chạm đọc: Ghép âm", modeOne: "🔊 Chạm đọc: Từng chữ cái", hint: "💡 Chạm trực tiếp vào chữ cái (hoặc loa 🔊) để nghe phát âm chuẩn &amp; ghép vào 3 ô bên trên:", gCons: "1. Phụ âm cơ bản (14)", gDblCons: "2. Phụ âm kép (5)", gVowel: "3. Nguyên âm cơ bản (10)", gDblVowel: "4. Nguyên âm kép (11)", exTitle: "📖 Từ Vựng Ví Dụ Minh Họa Đầy Đủ 40 Chữ Cái" },
      en: { title: "🔤 Complete 40 Hangeul Chart & 3-Slot Syllable Builder", s1: "1. Initial", s2: "2. Vowel", s3: "3. Batchim", res: "Result", empty: "None", spk: "🔊 Listen", clr: "🧹 Clear Batchim", modeMix: "🔊 Tap Mode: Combine", modeOne: "🔊 Tap Mode: Single Letter", hint: "💡 Tap any letter (or 🔊 icon) to hear standard pronunciation &amp; build syllables:", gCons: "1. Basic Consonants (14)", gDblCons: "2. Double Consonants (5)", gVowel: "3. Basic Vowels (10)", gDblVowel: "4. Compound Vowels (11)", exTitle: "📖 Complete Example Vocabulary (All 40 Letters)" },
      zh: { title: "🔤 完整40个韩文字母表与三格拼字器（初声•中声•收音）", s1: "1. 初声", s2: "2. 中声", s3: "3. 收音", res: "结果", empty: "空", spk: "🔊 朗读", clr: "🧹 清除收音", modeMix: "🔊 点读模式：拼读音节", modeOne: "🔊 点读模式：单个字母", hint: "💡 直接点击字母（或小喇叭 🔊）即可听标准发音并自动拼字：", gCons: "1. 基本辅音 (14)", gDblCons: "2. 双辅音/紧音 (5)", gVowel: "3. 基本元音 (10)", gDblVowel: "4. 复合元音 (11)", exTitle: "📖 40个字母完整示例词汇（附释义与发音）" },
      th: { title: "🔤 ตารางอักษรฮันกึลครบ 40 ตัว และเครื่องผสมคำ 3 ช่อง", s1: "1. พยัญชนะต้น", s2: "2. สระ", s3: "3. ตัวสะกด", res: "ผลลัพธ์", empty: "ว่าง", spk: "🔊 ฟังเสียง", clr: "🧹 ลบตัวสะกด", modeMix: "🔊 แตะอ่าน: ผสมคำ", modeOne: "🔊 แตะอ่าน: ทีละตัวอักษร", hint: "💡 แตะที่ตัวอักษร (หรือไอคอนลำโพง 🔊) เพื่อฟังเสียงอ่านมาตรฐาน:", gCons: "1. พยัญชนะพื้นฐาน (14)", gDblCons: "2. พยัญชนะซ้อน (5)", gVowel: "3. สระพื้นฐาน (10)", gDblVowel: "4. สระประสม (11)", exTitle: "📖 คำศัพท์ตัวอย่างครบ 40 ตัวอักษร" },
      id: { title: "🔤 Tabel 40 Huruf Hangeul & Perangkai 3 Kotak", s1: "1. Awal", s2: "2. Tengah", s3: "3. Batchim", res: "Hasil", empty: "Kosong", spk: "🔊 Dengar", clr: "🧹 Hapus Batchim", modeMix: "🔊 Mode Sentuh: Gabung", modeOne: "🔊 Mode Sentuh: Huruf Tunggal", hint: "💡 Ketuk huruf (atau ikon 🔊) untuk mendengar pelafalan standar:", gCons: "1. Konsonan Dasar (14)", gDblCons: "2. Konsonan Ganda (5)", gVowel: "3. Vokal Dasar (10)", gDblVowel: "4. Vokal Gabungan (11)", exTitle: "📖 Contoh Kosakata Lengkap 40 Huruf" },
      ru: { title: "🔤 Полный алфавит Хангыль (40 букв) и конструктор слогов", s1: "1. Начало", s2: "2. Гласная", s3: "3. Патчим", res: "Итог", empty: "Пусто", spk: "🔊 Слушать", clr: "🧹 Сброс патчима", modeMix: "🔊 Режим: Слог", modeOne: "🔊 Режим: Отдельная буква", hint: "💡 Нажмите на букву (или 🔊), чтобы услышать произношение:", gCons: "1. Базовые согласные (14)", gDblCons: "2. Двойные согласные (5)", gVowel: "3. Базовые гласные (10)", gDblVowel: "4. Составные гласные (11)", exTitle: "📖 Примеры слов ко всем 40 буквам" },
      uz: { title: "🔤 Toʻliq 40 ta Hangul harflari va 3 katakli boʻgʻin yasagich", s1: "1. Bosh", s2: "2. Oʻrta", s3: "3. Patchim", res: "Natija", empty: "Boʻsh", spk: "🔊 Tinglash", clr: "🧹 Patchimni oʻchirish", modeMix: "🔊 Rejim: Boʻgʻin", modeOne: "🔊 Rejim: Alohida harf", hint: "💡 Talaffuzni eshitish uchun harfga (yoki 🔊) bosing:", gCons: "1. Asosiy undoshlar (14)", gDblCons: "2. Qoʻsh undoshlar (5)", gVowel: "3. Asosiy unlilar (10)", gDblVowel: "4. Qoʻshma unlilar (11)", exTitle: "📖 Barcha 40 harf uchun misol soʻzlar" },
      ne: { title: "🔤 पूर्ण ४० हङ्गुल वर्णमाला र ३-कोठा अक्षर संयोजक", s1: "1. सुरु", s2: "2. बीच", s3: "3. फाचिम", res: "नतिजा", empty: "खाली", spk: "🔊 सुन्नुहोस्", clr: "🧹 फाचिम हटाउनुहोस्", modeMix: "🔊 मोड: अक्षर संयोजन", modeOne: "🔊 मोड: एकल वर्ण", hint: "💡 उच्चारण सुन्न कुनै पनि अक्षर (वा 🔊) थिच्नुहोस्:", gCons: "1. आधारभूत व्यञ्जन (14)", gDblCons: "2. संयुक्त व्यञ्जन (5)", gVowel: "3. आधारभूत स्वर (10)", gDblVowel: "4. संयुक्त स्वर (11)", exTitle: "📖 सबै ४० अक्षरका उदाहरण शब्दावली" },
      km: { title: "🔤 តារាងអក្សរកូរ៉េពេញ ៤០ តួ និងឧបករណ៍ផ្សំពាក្យ ៣ ប្រអប់", s1: "1. ដើម", s2: "2. កណ្តាល", s3: "3. បាតឈីម", res: "លទ្ធផល", empty: "ទទេ", spk: "🔊 ស្តាប់", clr: "🧹 លុបបាតឈីម", modeMix: "🔊 របៀបអាន៖ ផ្សំព្យាង្គ", modeOne: "🔊 របៀបអាន៖ អក្សរទោល", hint: "💡 ចុចលើអក្សរណាមួយ (ឬ 🔊) ដើម្បីស្តាប់ការបញ្ចេញសំឡេង៖", gCons: "1. ព្យញ្ជនៈមូលដ្ឋាន (14)", gDblCons: "2. ព្យញ្ជនៈផ្សំ (5)", gVowel: "3. ស្រៈមូលដ្ឋាន (10)", gDblVowel: "4. ស្រៈផ្សំ (11)", exTitle: "📖 ពាក្យឧទាហរណ៍ពេញលេញទាំង ៤០ តួ" },
      mn: { title: "🔤 Бүрэн 40 Хангыл үсэг ба 3 нүдэт үе бүтээгч", s1: "1. Эхлэл", s2: "2. Дунд", s3: "3. Патчим", res: "Үр дүн", empty: "Хоосон", spk: "🔊 Сонсох", clr: "🧹 Патчим арилгах", modeMix: "🔊 Горим: Үе холбох", modeOne: "🔊 Горим: Дан үсэг", hint: "💡 Дуудлага сонсохын тулд үсэг (эсвэл 🔊) дээр дарна уу:", gCons: "1. Үндсэн гийгүүлэгч (14)", gDblCons: "2. Давхар гийгүүлэгч (5)", gVowel: "3. Үндсэн эгшиг (10)", gDblVowel: "4. Нийлмэл эгшиг (11)", exTitle: "📖 Бүх 40 үсгийн жишээ үгс" },
      my: { title: "🔤 ဟန်းဂုလ် အက္ခရာ ၄၀ ပြည့်စုံနှင့် ၃ ကွက် စာလုံးပေါင်းစက်", s1: "1. အစ", s2: "2. အလယ်", s3: "3. အသတ်", res: "ရလဒ်", empty: "ဗလာ", spk: "🔊 နားထောင်ရန်", clr: "🧹 အသတ်ဖျက်ရန်", modeMix: "🔊 ဖတ်ပုံ- စာလုံးပေါင်း", modeOne: "🔊 ဖတ်ပုံ- အက္ခရာတစ်လုံးချင်း", hint: "💡 အသံထွက်နားထောင်ရန် အက္ခရာ (သို့မဟုတ် 🔊) ကို နှိပ်ပါ-", gCons: "1. အခြေခံဗျည်း (14)", gDblCons: "2. ဗျည်းတွဲ (5)", gVowel: "3. အခြေခံသရ (10)", gDblVowel: "4. သရတွဲ (11)", exTitle: "📖 အက္ခရာ ၄၀ ပြည့်စုံ ဥပမာ ဝေါဟာရများ" },
      tl: { title: "🔤 Kumpletong 40 Hangeul Tsart at 3-Slot na Tagabuo", s1: "1. Una", s2: "2. Gitna", s3: "3. Batchim", res: "Resulta", empty: "Wala", spk: "🔊 Pakinggan", clr: "🧹 Burahin ang Batchim", modeMix: "🔊 Modo: Pagsamahin", modeOne: "🔊 Modo: Isang Letra", hint: "💡 Pindutin ang letra (o ang 🔊 icon) para marinig ang tamang bigkas:", gCons: "1. Pangunahing Katinig (14)", gDblCons: "2. Dobleng Katinig (5)", gVowel: "3. Pangunahing Patinig (10)", gDblVowel: "4. Tambalang Patinig (11)", exTitle: "📖 Kumpletong Halimbawang Salita (40 Letra)" },
      lo: { title: "🔤 ຕາຕະລາງຕົວອັກສອນຮັນກຶນຄົບ 40 ຕົວ ແລະ ເຄື່ອງປະສົມຄຳ 3 ຫ້ອງ", s1: "1. ຕົ້ນ", s2: "2. ກາງ", s3: "3. ຕົວສະກົດ", res: "ຜົນລັບ", empty: "ວ່າງ", spk: "🔊 ຟັງສຽງ", clr: "🧹 ລຶບຕົວສະກົດ", modeMix: "🔊 ໂໝດອ່ານ: ປະສົມຄຳ", modeOne: "🔊 ໂໝດອ່ານ: ຕົວອັກສອນດ່ຽວ", hint: "💡 ແຕະໃສ່ຕົວອັກສອນ (ຫຼື 🔊) ເພື່ອຟັງສຽງອ່ານມາດຕະຖານ:", gCons: "1. ພະຍັນຊະນະພື້ນຖານ (14)", gDblCons: "2. ພະຍັນຊະນະຄູ່ (5)", gVowel: "3. ສະຫຼະພື້ນຖານ (10)", gDblVowel: "4. ສະຫຼະປະສົມ (11)", exTitle: "📖 ຄຳສັບຕົວຢ່າງຄົບທັງ 40 ຕົວອັກສອນ" }
    };
    var ui = HG_UI[curLang] || HG_UI.en;

    var FULL_HANGEUL = [
      { ch: "ㄱ", sub: "g / k", grp: 1, ex: "가방" }, { ch: "ㄴ", sub: "n", grp: 1, ex: "나무" },
      { ch: "ㄷ", sub: "d / t", grp: 1, ex: "다리" }, { ch: "ㄹ", sub: "r / l", grp: 1, ex: "라면" },
      { ch: "ㅁ", sub: "m", grp: 1, ex: "모자" }, { ch: "ㅂ", sub: "b / p", grp: 1, ex: "바다" },
      { ch: "ㅅ", sub: "s", grp: 1, ex: "사과" }, { ch: "ㅇ", sub: "ng / âm câm", grp: 1, ex: "아이" },
      { ch: "ㅈ", sub: "j", grp: 1, ex: "자동차" }, { ch: "ㅊ", sub: "ch", grp: 1, ex: "차" },
      { ch: "ㅋ", sub: "k'", grp: 1, ex: "카메라" }, { ch: "ㅌ", sub: "t'", grp: 1, ex: "타조" },
      { ch: "ㅍ", sub: "p'", grp: 1, ex: "포도" }, { ch: "ㅎ", sub: "h", grp: 1, ex: "하늘" },
      { ch: "ㄲ", sub: "kk", grp: 2, ex: "까치" }, { ch: "ㄸ", sub: "tt", grp: 2, ex: "딸기" },
      { ch: "ㅃ", sub: "pp", grp: 2, ex: "빵" }, { ch: "ㅆ", sub: "ss", grp: 2, ex: "쌀" },
      { ch: "ㅉ", sub: "jj", grp: 2, ex: "찌개" },
      { ch: "ㅏ", sub: "a", grp: 3, ex: "아버지" }, { ch: "ㅑ", sub: "ya", grp: 3, ex: "야구" },
      { ch: "ㅓ", sub: "eo", grp: 3, ex: "어머니" }, { ch: "ㅕ", sub: "yeo", grp: 3, ex: "여자" },
      { ch: "ㅗ", sub: "o", grp: 3, ex: "오이" }, { ch: "ㅛ", sub: "yo", grp: 3, ex: "요리" },
      { ch: "ㅜ", sub: "u", grp: 3, ex: "우유" }, { ch: "ㅠ", sub: "yu", grp: 3, ex: "유리" },
      { ch: "ㅡ", sub: "eu", grp: 3, ex: "으뜸" }, { ch: "ㅣ", sub: "i", grp: 3, ex: "이름" },
      { ch: "ㅐ", sub: "ae", grp: 4, ex: "개미" }, { ch: "ㅒ", sub: "yae", grp: 4, ex: "얘기" },
      { ch: "ㅔ", sub: "e", grp: 4, ex: "게" }, { ch: "ㅖ", sub: "ye", grp: 4, ex: "시계" },
      { ch: "ㅘ", sub: "wa", grp: 4, ex: "과자" }, { ch: "ㅙ", sub: "wae", grp: 4, ex: "돼지" },
      { ch: "ㅚ", sub: "oe", grp: 4, ex: "회사" }, { ch: "ㅝ", sub: "wo", grp: 4, ex: "원숭이" },
      { ch: "ㅞ", sub: "we", grp: 4, ex: "스웨터" }, { ch: "ㅟ", sub: "wi", grp: 4, ex: "가위" },
      { ch: "ㅢ", sub: "ui", grp: 4, ex: "의자" }
    ];
    var EX_MEAN = {
      "가방": { vi: "Cặp sách / Túi xách", en: "Bag", zh: "书包 / 手提包", th: "กระเป๋า", id: "Tas", ru: "Сумка / Портфель", uz: "Sumka", ne: "झोला", km: "កាបូប", mn: "Цүнх", my: "လွယ်အိတ်", tl: "Bag", lo: "ກະເປົາ" },
      "나무": { vi: "Cây cối", en: "Tree", zh: "树木", th: "ต้นไม้", id: "Pohon", ru: "Дерево", uz: "Daraxt", ne: "रूख", km: "ដើមឈើ", mn: "Мод", my: "သစ်ပင်", tl: "Puno", lo: "ຕົ້ນໄມ້" },
      "다리": { vi: "Cây cầu / Chân", en: "Bridge / Leg", zh: "桥 / 腿", th: "สะพาน / ขา", id: "Jembatan / Kaki", ru: "Мост / Нога", uz: "Koʻprik / Oyoq", ne: "पुल / खुट्टा", km: "ស្ពាន / ជើង", mn: "Гүүр / Хөл", my: "တံတား / ခြေထောက်", tl: "Tulay / Binti", lo: "ຂົວ / ຂາ" },
      "라면": { vi: "Mì gói", en: "Instant noodles", zh: "方便面", th: "บะหมี่กึ่งสำเร็จรูป", id: "Mi instan", ru: "Лапша быстрого приготовления", uz: "Tezpishar lagʻmon", ne: "चाउचाउ", km: "មីកញ្ចប់", mn: "Бэлэн гоймон", my: "ခေါက်ဆွဲခြောက်", tl: "Instant noodles", lo: "ໝີ່ສຳເລັດຮູບ" },
      "모자": { vi: "Cái mũ", en: "Hat / Cap", zh: "帽子", th: "หมวก", id: "Topi", ru: "Шапка / Кепка", uz: "Bosh kiyim", ne: "टोपी", km: "មួក", mn: "Малгай", my: "ဦးထုပ်", tl: "Sumbrero", lo: "ໝວກ" },
      "바다": { vi: "Biển cả", en: "Sea / Ocean", zh: "大海", th: "ทะเล", id: "Laut", ru: "Море", uz: "Dengiz", ne: "समुद्र", km: "សមុទ្រ", mn: "Далай", my: "ပင်လယ်", tl: "Dagat", lo: "ທະເລ" },
      "사과": { vi: "Quả táo / Xin lỗi", en: "Apple / Apology", zh: "苹果 / 道歉", th: "แอปเปิล / ขอโทษ", id: "Apel / Maaf", ru: "Яблоко / Извинение", uz: "Olma / Uzr", ne: "स्याउ / माफी", km: "ផ្លែប៉ោម / សុំទោស", mn: "Алим / Уучлалт", my: "ပန်းသီး / တောင်းပန်ခြင်း", tl: "Mansanas / Paumanhin", lo: "ໝາກໂປມ / ຂໍໂທດ" },
      "아이": { vi: "Em bé / Trẻ em", en: "Child", zh: "孩子", th: "เด็ก", id: "Anak", ru: "Ребёнок", uz: "Bola", ne: "बच्चा", km: "កុមារ", mn: "Хүүхэд", my: "ကလေး", tl: "Bata", lo: "ເດັກນ້ອຍ" },
      "자동차": { vi: "Xe ô tô", en: "Car", zh: "汽车", th: "รถยนต์", id: "Mobil", ru: "Автомобиль", uz: "Avtomobil", ne: "कार", km: "រថយន្ត", mn: "Автомашин", my: "ကား", tl: "Kotse", lo: "ລົດໃຫຍ່" },
      "차": { vi: "Trà / Xe cộ", en: "Tea / Vehicle", zh: "茶 / 车", th: "ชา / รถ", id: "Teh / Kendaraan", ru: "Чай / Машина", uz: "Choy / Mashina", ne: "चिया / गाडी", km: "តែ / យានយន្ត", mn: "Цай / Машин", my: "လက်ဖက်ရည် / ယာဉ်", tl: "Tsaa / Sasakyan", lo: "ຊາ / ລົດ" },
      "카메라": { vi: "Máy ảnh", en: "Camera", zh: "照相机", th: "กล้องถ่ายรูป", id: "Kamera", ru: "Фотоаппарат", uz: "Kamera", ne: "क्यामेरा", km: "ម៉ាស៊ីនថតរូប", mn: "Зургийн аппарат", my: "ကင်မရာ", tl: "Kamera", lo: "ກ້ອງຖ່າຍຮູບ" },
      "타조": { vi: "Con đà điểu", en: "Ostrich", zh: "鸵鸟", th: "นกกระจอกเทศ", id: "Burung unta", ru: "Страус", uz: "Tuyaqush", ne: "अष्ट्रिच", km: "សត្វអូទ្រីស", mn: "Тэмээн хяруул", my: "ငှက်ကုလားအုတ်", tl: "Ostrich", lo: "ນົກກະຈອກເທດ" },
      "포도": { vi: "Quả nho", en: "Grape", zh: "葡萄", th: "องุ่น", id: "Anggur", ru: "Виноград", uz: "Uzum", ne: "अङ्गुर", km: "ទំពាំងបាយជូរ", mn: "Усан үзэм", my: "စပျစ်သီး", tl: "Ubas", lo: "ໝາກອະງຸ່ນ" },
      "하늘": { vi: "Bầu trời", en: "Sky", zh: "天空", th: "ท้องฟ้า", id: "Langit", ru: "Небо", uz: "Osmon", ne: "आकाश", km: "មេឃ", mn: "Тэнгэр", my: "ကောင်းကင်", tl: "Langit", lo: "ທ້ອງຟ້າ" },
      "까치": { vi: "Chim ác là", en: "Magpie", zh: "喜鹊", th: "นกสาลิกา", id: "Burung murai", ru: "Сорока", uz: "Hakka qushi", ne: "भद्राइ चरा", km: "សត្វចាប", mn: "Шаазгай", my: "သပိတ်လွယ်ငှက်", tl: "Ibon", lo: "ນົກກະຈອກ" },
      "딸기": { vi: "Quả dâu tây", en: "Strawberry", zh: "草莓", th: "สตรอว์เบอร์รี", id: "Stroberi", ru: "Клубника", uz: "Qulupnay", ne: "स्ट्रबेरी", km: "ផ្លែស្ត្របឺរី", mn: "Гүзээлзгэнэ", my: "စတော်ဘယ်ရီသီး", tl: "Presas", lo: "ໝາກສະຕໍເບີຣີ" },
      "빵": { vi: "Bánh mì", en: "Bread", zh: "面包", th: "ขนมปัง", id: "Roti", ru: "Хлеб", uz: "Non", ne: "रोटी / पाउरोटी", km: "នំប៉័ង", mn: "Талх", my: "ပေါင်မုန့်", tl: "Tinapay", lo: "ເຂົ້າຈີ່" },
      "쌀": { vi: "Gạo", en: "Rice", zh: "大米", th: "ข้าวสาร", id: "Beras", ru: "Рис", uz: "Guruch", ne: "चामल", km: "អង្ករ", mn: "Цагаан будаа", my: "ဆန်", tl: "Bigas", lo: "ເຂົ້າສານ" },
      "찌개": { vi: "Canh hầm (Kimchi jjigae)", en: "Stew", zh: "韩式炖汤", th: "แกงกิมจิ", id: "Sup rebusan", ru: "Густой суп (чигэ)", uz: "Shoʻrva (chige)", ne: "कोरियाली झोल तरकारी", km: "សម្លកូរ៉េ", mn: "Шөл (чигэ)", my: "ကိုရီးယားဟင်းရည်", tl: "Nilagang sabaw", lo: "ແກງເກົາຫຼີ" },
      "아버지": { vi: "Bố / Cha", en: "Father", zh: "父亲", th: "คุณพ่อ", id: "Ayah", ru: "Отец", uz: "Ota", ne: "बुबा", km: "ឪពុក", mn: "Аав", my: "အဖေ", tl: "Ama", lo: "ພໍ່" }
    };
    Object.assign(EX_MEAN, {
      "야구": { vi: "Bóng chày", en: "Baseball", zh: "棒球", th: "เบสบอล", id: "Bisbol", ru: "Бейсбол", uz: "Beysbol", ne: "बेसबल", km: "កីឡាបេស្បល", mn: "Бейсбол", my: "ဘေ့စ်ဘော", tl: "Baseball", lo: "ເບສບອລ" },
      "어머니": { vi: "Mẹ", en: "Mother", zh: "母亲", th: "คุณแม่", id: "Ibu", ru: "Мать", uz: "Ona", ne: "आमा", km: "ម្តាយ", mn: "Ээж", my: "အမေ", tl: "Ina", lo: "ແມ່" },
      "여자": { vi: "Phụ nữ / Con gái", en: "Woman", zh: "女人", th: "ผู้หญิง", id: "Perempuan", ru: "Женщина", uz: "Ayol", ne: "महिला", km: "ស្ត្រី", mn: "Эмэгтэй", my: "အမျိုးသမီး", tl: "Babae", lo: "ຜູ້ຍິງ" },
      "오이": { vi: "Quả dưa chuột", en: "Cucumber", zh: "黄瓜", th: "แตงกวา", id: "Mentimun", ru: "Огурец", uz: "Bodring", ne: "काँक्रो", km: "ត្រសក់", mn: "Өргөст хэмх", my: "သခွားသီး", tl: "Pipino", lo: "ໝາກແຕງ" },
      "요리": { vi: "Nấu ăn / Món ăn", en: "Cooking", zh: "料理 / 做饭", th: "ทำอาหาร", id: "Memasak", ru: "Готовка / Блюдо", uz: "Taom tayyorlash", ne: "खाना पकाउने", km: "ការធ្វើម្ហូប", mn: "Хоол хийх", my: "ချက်ပြုတ်ခြင်း", tl: "Pagluluto", lo: "ການເຮັດອາຫານ" },
      "우유": { vi: "Sữa tươi", en: "Milk", zh: "牛奶", th: "นมสด", id: "Susu", ru: "Молоко", uz: "Sut", ne: "दूध", km: "ទឹកដោះគោ", mn: "Сүү", my: "နွားနို့", tl: "Gatas", lo: "ນົມສົດ" },
      "유리": { vi: "Thủy tinh / Kính", en: "Glass", zh: "玻璃", th: "กระจก / แก้ว", id: "Kaca", ru: "Стекло", uz: "Shisha", ne: "सिसा", km: "កញ្ចក់", mn: "Шил", my: "ဖန် / မှန်", tl: "Salamin", lo: "ແກ້ວ" },
      "으뜸": { vi: "Hàng đầu / Số một", en: "The best / Top", zh: "第一 / 最佳", th: "อันดับหนึ่ง", id: "Terbaik", ru: "Лучший / Первый", uz: "Eng yaxshi", ne: "सर्वोत्कृष्ट", km: "លេខមួយ", mn: "Шилдэг", my: "အကောင်းဆုံး", tl: "Pinakamahusay", lo: "ອັນດັບໜຶ່ງ" },
      "이름": { vi: "Tên gọi", en: "Name", zh: "名字", th: "ชื่อ", id: "Nama", ru: "Имя", uz: "Ism", ne: "नाम", km: "ឈ្មោះ", mn: "Нэр", my: "အမည်", tl: "Pangalan", lo: "ຊື່" },
      "개미": { vi: "Con kiến", en: "Ant", zh: "蚂蚁", th: "มด", id: "Semut", ru: "Муравей", uz: "Chumoli", ne: "कमिला", km: "ស្រមោច", mn: "Шоргоолж", my: "ပုရွက်ဆိတ်", tl: "Langgam", lo: "ມົດ" },
      "얘기": { vi: "Câu chuyện / Trò chuyện", en: "Story / Talk", zh: "故事 / 聊天", th: "เรื่องราว / พูดคุย", id: "Cerita", ru: "Рассказ / Разговор", uz: "Hikoya / Suhbat", ne: "कुराकानी", km: "រឿងរ៉ាវ", mn: "Яриа", my: "စကားစမြည်", tl: "Kuwento", lo: "ເລື່ອງລາວ" },
      "게": { vi: "Con cua", en: "Crab", zh: "螃蟹", th: "ปู", id: "Kepiting", ru: "Краб", uz: "Qisqichbaqa", ne: "गङ्गटो", km: "ក្តាម", mn: "Хавч", my: "ဂဏန်း", tl: "Alimango", lo: "ກະປູ" },
      "시계": { vi: "Đồng hồ", en: "Clock / Watch", zh: "钟表", th: "นาฬิกา", id: "Jam", ru: "Часы", uz: "Soat", ne: "घडी", km: "នាឡិកា", mn: "Цаг", my: "နာရီ", tl: "Orasan", lo: "ໂມງ" },
      "과자": { vi: "Bánh kẹo / Snack", en: "Snack / Cookie", zh: "饼干 / 零食", th: "ขนมขบเคี้ยว", id: "Makanan ringan", ru: "Печенье / Снэк", uz: "Pechene", ne: "खाजा / बिस्कुट", km: "នំ", mn: "Жигнэмэг", my: "မုန့်", tl: "Meryenda", lo: "ເຂົ້າໜົມ" },
      "돼지": { vi: "Con lợn / Con heo", en: "Pig", zh: "猪", th: "หมู", id: "Babi", ru: "Свинья", uz: "Choʻchqa", ne: "सुँगुर", km: "ជ្រូក", mn: "Гахай", my: "ဝက်", tl: "Baboy", lo: "ໝູ" },
      "회사": { vi: "Công ty", en: "Company", zh: "公司", th: "บริษัท", id: "Perusahaan", ru: "Компания", uz: "Kompaniya", ne: "कम्पनी", km: "ក្រុមហ៊ុន", mn: "Компани", my: "ကုမ္ပဏီ", tl: "Kumpanya", lo: "ບໍລິສັດ" },
      "원숭이": { vi: "Con khỉ", en: "Monkey", zh: "猴子", th: "ลิง", id: "Monyet", ru: "Обезьяна", uz: "Maymun", ne: "बाँदर", km: "ស្វា", mn: "Сармагчин", my: "မျောက်", tl: "Unggoy", lo: "ລີງ" },
      "스웨터": { vi: "Áo len", en: "Sweater", zh: "毛衣", th: "เสื้อกันหนาวไหมพรม", id: "Sweter", ru: "Свитер", uz: "Sviter", ne: "स्वेटर", km: "អាវរងា", mn: "Ноосон цамц", my: "ဆွယ်တာအင်္ကျီ", tl: "Panglamig", lo: "ເສື້ອກັນໜາວ" },
      "가위": { vi: "Cái kéo", en: "Scissors", zh: "剪刀", th: "กรรไกร", id: "Gunting", ru: "Ножницы", uz: "Qaychi", ne: "कैँची", km: "កន្ត្រៃ", mn: "Хайч", my: "ကတ်ကြေး", tl: "Gunting", lo: "ມີດຕັດ" },
      "의자": { vi: "Cái ghế", en: "Chair", zh: "椅子", th: "เก้าอี้", id: "Kursi", ru: "Стул", uz: "Stul", ne: "मेच", km: "កៅអី", mn: "Сандал", my: "ကုလားထိုင်", tl: "Upuan", lo: "ຕັ່ງອີ້" }
    });

    var CHOSEONG = ["ㄱ","ㄲ","ㄴ","ㄷ","ㄸ","ㄹ","ㅁ","ㅂ","ㅃ","ㅅ","ㅆ","ㅇ","ㅈ","ㅉ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
    var JUNGSEONG = ["ㅏ","ㅐ","ㅑ","ㅒ","ㅓ","ㅔ","ㅕ","ㅖ","ㅗ","ㅘ","ㅙ","ㅚ","ㅛ","ㅜ","ㅝ","ㅞ","ㅟ","ㅠ","ㅡ","ㅢ","ㅣ"];
    var JONGSEONG = ["","ㄱ","ㄲ","ㄳ","ㄴ","ㄵ","ㄶ","ㄷ","ㄹ","ㄺ","ㄻ","ㄼ","ㄽ","ㄾ","ㄿ","ㅀ","ㅁ","ㅂ","ㅄ","ㅅ","ㅆ","ㅇ","ㅈ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
    var LETTER_PHONETIC = {
      "ㄱ": "가", "ㄲ": "까", "ㄴ": "나", "ㄷ": "다", "ㄸ": "따",
      "ㄹ": "라", "ㅁ": "마", "ㅂ": "바", "ㅃ": "빠", "ㅅ": "사",
      "ㅆ": "싸", "ㅇ": "아", "ㅈ": "자", "ㅉ": "짜", "ㅊ": "차",
      "ㅋ": "카", "ㅌ": "타", "ㅍ": "파", "ㅎ": "하",
      "ㅏ": "아", "ㅐ": "애", "ㅑ": "야", "ㅒ": "얘", "ㅓ": "어",
      "ㅔ": "에", "ㅕ": "여", "ㅖ": "예", "ㅗ": "오", "ㅘ": "와",
      "ㅙ": "왜", "ㅚ": "외", "ㅛ": "요", "ㅜ": "우", "ㅝ": "워",
      "ㅞ": "웨", "ㅟ": "위", "ㅠ": "유", "ㅡ": "으", "ㅢ": "의", "ㅣ": "이"
    };
    var cIdx = 0, vIdx = 0, fIdx = 0, activeSlot = 1, readLetterOnly = true;

    function speakKoreanLetter(jamo) {
      var sound = LETTER_PHONETIC[jamo] || jamo;
      if (!("speechSynthesis" in window) || !sound) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(sound);
      u.lang = "ko-KR";
      u.rate = 0.82;
      window.speechSynthesis.speak(u);
    }

    function buildSyllable() {
      return String.fromCharCode(0xAC00 + (cIdx * 21 + vIdx) * 28 + fIdx);
    }

    function lookupExMeaning(word) {
      var exItem = EX_MEAN[word];
      if (exItem && exItem[curLang]) return exItem[curLang];
      var d = dictObj[word];
      if (d && d[curLang]) return d[curLang];
      return (exItem && (exItem.en || exItem.vi)) || (d && (d.en || d.vi)) || "";
    }
    function renderGroup(grpId, label, bgBadge) {
      var items = FULL_HANGEUL.filter(function (c) { return c.grp === grpId; });
      return '<div style="margin-top:10px;"><div style="font-size:12.5px;font-weight:800;color:#1e3a8a;margin-bottom:5px;padding:3px 8px;background:' + bgBadge + ';border-radius:6px;display:inline-block;">' + label + '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:7px;">' +
        items.map(function (c) {
          return '<div class="card hg-tile" data-ch="' + escAttr(c.ch) + '" style="position:relative;text-align:center;cursor:pointer;margin:0;padding:10px 4px 8px;user-select:none;">' +
            '<span class="hg-spk-only" data-ch="' + escAttr(c.ch) + '" style="position:absolute;top:3px;right:4px;font-size:12px;opacity:0.75;">🔊</span>' +
            '<div style="font-size:23px;font-weight:800;color:#0f172a;">' + c.ch + '</div>' +
            '<div style="font-size:11.5px;color:#2563eb;font-weight:700;">' + c.sub + '</div></div>';
        }).join("") + '</div></div>';
    }

    var h =
      '<style>#hg-slot-3::placeholder{font-size:11px;font-weight:600;color:#94a3b8;}.hg-tile:active{transform:scale(0.95);background:#dbeafe !important;}</style>' +
      '<div class="card" style="border:2px solid #2563eb;background:#f8fafc;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">' +
      '<h3 style="margin:0;color:#1e3a8a;">' + ui.title + '</h3>' +
      '<button type="button" class="btn btn-xs btn-outline" id="hg-read-mode" style="font-weight:700;border-color:#2563eb;color:#1d4ed8;background:#fef3c7;">' + ui.modeOne + '</button>' +
      '</div>' +

      '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:center;background:#eff6ff;padding:12px;border-radius:10px;border:1px solid #bfdbfe;margin-bottom:10px;">' +
      '<div style="text-align:center;"><div style="font-size:11px;font-weight:700;color:#1e40af;margin-bottom:3px;">' + ui.s1 + '</div>' +
      '<input type="text" id="hg-slot-1" maxlength="1" value="ㄱ" readonly style="width:54px;height:54px;text-align:center;font-size:26px;font-weight:900;border-radius:10px;border:3px solid #2563eb;background:#fff;cursor:pointer;" /></div>' +
      '<span style="font-weight:900;font-size:18px;margin-top:14px;">+</span>' +

      '<div style="text-align:center;"><div style="font-size:11px;font-weight:700;color:#1e40af;margin-bottom:3px;">' + ui.s2 + '</div>' +
      '<input type="text" id="hg-slot-2" maxlength="1" value="ㅏ" readonly style="width:54px;height:54px;text-align:center;font-size:26px;font-weight:900;border-radius:10px;border:1.5px solid #94a3b8;background:#fff;cursor:pointer;" /></div>' +
      '<span style="font-weight:900;font-size:18px;margin-top:14px;">+</span>' +

      '<div style="text-align:center;"><div style="font-size:11px;font-weight:700;color:#1e40af;margin-bottom:3px;">' + ui.s3 + '</div>' +
      '<input type="text" id="hg-slot-3" maxlength="2" value="" placeholder="' + escAttr(ui.empty) + '" readonly style="width:54px;height:54px;text-align:center;font-size:26px;font-weight:900;border-radius:10px;border:1.5px solid #94a3b8;background:#fff;cursor:pointer;" /></div>' +
      '<span style="font-weight:900;font-size:20px;margin-top:14px;">=</span>' +

      '<div style="text-align:center;"><div style="font-size:11px;font-weight:700;color:#15803d;margin-bottom:3px;">' + ui.res + '</div>' +
      '<div id="hg-res-char" style="min-width:60px;height:54px;line-height:50px;text-align:center;padding:0 12px;font-size:32px;font-weight:900;background:#dcfce7;border:2px solid #16a34a;border-radius:10px;color:#14532d;">가</div></div>' +

      '<div style="display:flex;flex-direction:column;gap:5px;margin-top:14px;">' +
      '<button type="button" class="btn btn-primary btn-sm" id="hg-res-spk">' + ui.spk + '</button>' +
      '<button type="button" class="btn btn-outline btn-sm" id="hg-reset-slots">' + ui.clr + '</button>' +
      '</div></div>' +

      '<div style="font-size:12.5px;color:#475569;margin-bottom:4px;">' + ui.hint + '</div>' +
      renderGroup(1, ui.gCons, "#dbeafe") +
      renderGroup(2, ui.gDblCons, "#fee2e2") +
      renderGroup(3, ui.gVowel, "#dcfce7") +
      renderGroup(4, ui.gDblVowel, "#fef3c7") +
      '</div>' +

      '<div class="card"><h3 style="margin-top:0;">' + ui.exTitle + '</h3>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px;">' +
      FULL_HANGEUL.map(function (c) {
        var meaning = lookupExMeaning(c.ex) || c.ex;
        return '<div class="card" style="margin:0;padding:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;background:#f8fafc;">' +
          '<div><div><span class="badge-tag">' + c.ch + '</span> <strong style="font-size:16px;color:#0f172a;">' + c.ex + '</strong></div>' +
          '<div style="font-size:13px;color:#1d4ed8;font-weight:600;margin-top:3px;">👉 ' + meaning + '</div></div>' +
          '<button type="button" class="btn btn-xs btn-outline fn-spk" data-t="' + escAttr(c.ex) + '">🔊</button></div>';
      }).join("") + '</div></div>';

    el.innerHTML = h;
    var s1 = el.querySelector("#hg-slot-1");
    var s2 = el.querySelector("#hg-slot-2");
    var s3 = el.querySelector("#hg-slot-3");
    var modeBtn = el.querySelector("#hg-read-mode");

    function highlightActiveSlot() {
      [s1, s2, s3].forEach(function (inp, idx) {
        var isAct = (idx + 1 === activeSlot);
        inp.style.border = isAct ? "3px solid #2563eb" : "1.5px solid #94a3b8";
        inp.style.background = isAct ? "#fef9c3" : "#fff";
      });
    }

    function refreshComposer(shouldSpeak) {
      s1.value = CHOSEONG.at(cIdx);
      s2.value = JUNGSEONG.at(vIdx);
      s3.value = JONGSEONG.at(fIdx);
      var syl = buildSyllable();
      var box = el.querySelector("#hg-res-char");
      if (box) box.textContent = syl;
      highlightActiveSlot();
      if (shouldSpeak) speak(syl);
    }

    modeBtn.onclick = function () {
      readLetterOnly = !readLetterOnly;
      modeBtn.textContent = readLetterOnly ? ui.modeOne : ui.modeMix;
      modeBtn.style.background = readLetterOnly ? "#fef3c7" : "";
    };

    s1.onclick = function () { activeSlot = 1; highlightActiveSlot(); speakKoreanLetter(s1.value); };
    s2.onclick = function () { activeSlot = 2; highlightActiveSlot(); speakKoreanLetter(s2.value); };
    s3.onclick = function () { activeSlot = 3; highlightActiveSlot(); if (s3.value) speakKoreanLetter(s3.value); };

    el.querySelectorAll(".hg-spk-only").forEach(function (btn) {
      btn.onclick = function (e) {
        e.stopPropagation();
        speakKoreanLetter(btn.dataset.ch);
      };
    });

    el.querySelectorAll(".hg-tile").forEach(function (tile) {
      tile.onclick = function () {
        var ch = tile.dataset.ch;
        var vPos = JUNGSEONG.indexOf(ch);
        if (vPos !== -1) {
          vIdx = vPos;
          activeSlot = 3;
        } else if (activeSlot === 3) {
          var fPos = JONGSEONG.indexOf(ch);
          if (fPos > 0) fIdx = fPos;
          activeSlot = 1;
        } else {
          var cPos = CHOSEONG.indexOf(ch);
          if (cPos !== -1) {
            cIdx = cPos;
            activeSlot = 2;
          }
        }
        if (readLetterOnly) {
          refreshComposer(false);
          speakKoreanLetter(ch);
        } else {
          refreshComposer(true);
        }
      };
    });

    el.querySelector("#hg-reset-slots").onclick = function () {
      fIdx = 0;
      activeSlot = 1;
      refreshComposer(true);
    };

    el.querySelector("#hg-res-spk").onclick = function () { speak(buildSyllable()); };
    el.querySelectorAll(".fn-spk").forEach(function (b) { b.onclick = function () { speak(b.dataset.t); }; });
    highlightActiveSlot();
  }
  function renderSlang(el, lang) {
    var baseList = Array.isArray(window.KIIP_CORE.slang) ? window.KIIP_CORE.slang : new Array();
    var RAW_100 = new Array();
    RAW_100.push(["꿀잼", "Cực kỳ vui / Hấp dẫn", "Very fun / Hilarious", "Dùng với bạn bè khi xem phim, chơi game (Trái nghĩa: 노잼)"]);
    RAW_100.push(["노잼", "Chán ngắt / Nhạt nhẽo", "Boring / Not fun", "Tránh nói thẳng trước mặt người đang kể chuyện"]);
    RAW_100.push(["대박", "Đỉnh quá / Tuyệt vời / Trời ơi", "Awesome / Jackpot / OMG", "Dùng phổ biến mọi lứa tuổi khi bất ngờ"]);
    RAW_100.push(["헐", "Ôi trời / Cạn lời / Thật á", "OMG / Speechless / What", "Cảm thán khi ngạc nhiên hoặc hơi sốc"]);
    RAW_100.push(["멘붕", "Suy sụp tinh thần / Rối não", "Mental breakdown", "Viết tắt của 멘탈 붕괴, dùng khi gặp sự cố bất ngờ"]);
    RAW_100.push(["갑분싸", "Tự nhiên không khí trầm hẳn xuống", "Suddenly awkward silence", "Viết tắt của 갑자기 분위기 싸해짐"]);
    RAW_100.push(["TMI", "Thông tin thừa / Kể lể chi tiết không cần thiết", "Too Much Information", "Dùng khi chia sẻ chuyện vụn vặt cá nhân"]);
    RAW_100.push(["소확행", "Hạnh phúc nhỏ bé nhưng chắc chắn", "Small but certain happiness", "Từ tích cực, dùng được cả trong bài viết/vấn đáp"]);
    RAW_100.push(["워라밸", "Cân bằng giữa công việc và cuộc sống", "Work-life balance", "Rất hay gặp trong văn hóa công sở Hàn Quốc"]);
    RAW_100.push(["불금", "Thứ Sáu rực lửa / Quẩy tối thứ Sáu", "TGIF / Friday night fun", "Viết tắt của 불타는 금요일"]);
    RAW_100.push(["치맥", "Gà rán và bia", "Chicken and beer", "Văn hóa ẩm thực đặc trưng của Hàn Quốc"]);
    RAW_100.push(["혼밥", "Ăn cơm một mình", "Eating alone", "Viết tắt của 혼자 밥먹기"]);
    RAW_100.push(["혼술", "Uống rượu một mình", "Drinking alone", "Viết tắt của 혼자 술먹기"]);
    RAW_100.push(["먹방", "Phát sóng ăn uống / Ăn thả ga", "Eating broadcast / Feast", "Viết tắt của 먹는 방송"]);
    RAW_100.push(["존맛 / JMT", "Ngon xuất sắc / Ngon nhức nách", "Super delicious", "Tiếng lóng giới trẻ, tránh dùng với người lớn tuổi"]);
    RAW_100.push(["단짠", "Vừa mặn vừa ngọt (gây nghiện)", "Sweet and salty combo", "Dùng khen đồ ăn vặt như bắp rang, gà sốt"]);
    RAW_100.push(["가성비", "Hiệu năng trên giá thành (ngon-bổ-rẻ)", "Good value for money", "Từ thông dụng khi mua sắm, đánh giá quán ăn"]);
    RAW_100.push(["갓성비", "Giá rẻ chất lượng thần thánh", "God-tier value for money", "Kết hợp 갓 (God) + 가성비"]);
    RAW_100.push(["내돈내산", "Tiền túi tự bỏ ra mua (review chân thật)", "Bought with my own money", "Rất phổ biến trên YouTube, blog Hàn Quốc"]);
    RAW_100.push(["플렉스 (FLEX)", "Khoe độ chịu chơi / Tiêu tiền sang chảnh", "Flexing / Splurging", "Dùng vui khi tự thưởng món đồ đắt tiền"]);
    RAW_100.push(["인싸", "Người hướng ngoại / Bắt trend / Hòa đồng", "Insider / Social butterfly", "Trái nghĩa với 아싸 (người hướng nội, ít giao tiếp)"]);
    RAW_100.push(["아싸", "Người sống khép kín / Ít tụ tập", "Outsider / Loner", "Dùng tự nhận vui vẻ, không nên gán ghép người khác"]);
    RAW_100.push(["케미", "Phản ứng hóa học / Ăn ý hợp cạ", "Chemistry (between people)", "Dùng khen cặp đôi hoặc đồng nghiệp phối hợp tốt"]);
    RAW_100.push(["썸", "Mập mờ / Đang tìm hiểu trên mức tình bạn", "Something / Romantic spark", "Cụm từ: 썸 타다 (đang thả thính/tìm hiểu nhau)"]);
    RAW_100.push(["심쿵", "Rung rinh / Tim đập thình thịch", "Heart-fluttering", "Viết tắt của 심장이 쿵쾅거리다"]);
    RAW_100.push(["남사친", "Bạn thân khác giới (con trai)", "Guy friend (platonic)", "Viết tắt của 남자 사람 친구"]);
    RAW_100.push(["여사친", "Bạn thân khác giới (con gái)", "Girl friend (platonic)", "Viết tắt của 여자 사람 친구"]);
    RAW_100.push(["모태솔로 (모솔)", "Ế từ trong trứng nước (chưa từng yêu)", "Single since birth", "Chỉ dùng đùa vui với bạn thân"]);
    RAW_100.push(["금사빠", "Người dễ rung động / Dễ phải lòng", "Falls in love easily", "Viết tắt của 금방 사랑에 빠지는 사람"]);
    RAW_100.push(["츤데레", "Ngoài lạnh trong nóng", "Tsundere (cold outside, warm inside)", "Chỉ người ngoài mặt lạnh lùng nhưng âm thầm quan tâm"]);
    RAW_100.push(["얼죽아", "Chết rét vẫn uống Americano đá", "Iced Americano even in freezing cold", "Viết tắt của 얼어 죽어도 아이스 아메리카노"]);
    RAW_100.push(["아아", "Cà phê Americano đá", "Iced Americano", "Gọi tắt cực phổ biến tại quán cà phê Hàn Quốc"]);
    RAW_100.push(["뜨아", "Cà phê Americano nóng", "Hot Americano", "Viết tắt của 뜨거운 아메리카노"]);
    RAW_100.push(["카공족", "Hội học bài / làm việc ở quán cà phê", "Cafe study/work tribe", "Viết tắt của 카페에서 공부하는 사람들"]);
    RAW_100.push(["스세권", "Khu vực gần cửa hàng Starbucks", "Starbucks-accessible area", "Mô phỏng theo 역세권 (khu vực gần ga tàu điện)"]);
    RAW_100.push(["역세권", "Khu vực gần ga tàu điện ngầm", "Subway station area", "Từ bất động sản/thuê nhà cực kỳ quan trọng ở Hàn"]);
    RAW_100.push(["슬세권", "Khu vực đi dép lê ra tới tiện ích (siêu thị, cafe)", "Slipper-accessible neighborhood", "Chỉ nơi ở tiện nghi ngay dưới chân nhà"]);
    RAW_100.push(["집콕", "Ở lì trong nhà không ra ngoài", "Stuck at home / Homebody", "Thường dùng vào cuối tuần hoặc ngày mưa rét"]);
    RAW_100.push(["방콕", "Ở lì trong phòng (chơi chữ trùng tên Bangkok)", "Stuck in one's room", "Viết tắt của 방에 콕 박혀 있다"]);
    RAW_100.push(["호캉스", "Nghỉ dưỡng ngay tại khách sạn sang trọng", "Hotel vacation (Staycation)", "Kết hợp 호텔 (khách sạn) + 바캉스 (kỳ nghỉ)"]);
    RAW_100.push(["칼퇴", "Tan làm đúng giờ như dao cắt", "Leaving work right on time", "Viết tắt của 칼같이 퇴근하다"]);
    RAW_100.push(["야근", "Làm thêm giờ buổi tối / Tăng ca đêm", "Working overtime at night", "Từ vựng công sở cực kỳ quen thuộc"]);
    RAW_100.push(["월급루팡", "Kẻ trộm lương (làm ít nhưng vẫn nhận lương)", "Paycheck thief", "Chỉ người lười biếng ở công ty, tránh nói với sếp"]);
    RAW_100.push(["취준생", "Người đang chuẩn bị xin việc", "Job seeker", "Viết tắt của 취업 준비생"]);
    RAW_100.push(["알바", "Làm thêm bán thời gian", "Part-time job", "Viết tắt của 아르바이트"]);
    RAW_100.push(["현타", "Tỉnh mộng / Khoảnh khắc nhận ra thực tế phũ phàng", "Reality check moment", "Viết tắt của 현실 자각 타임"]);
    RAW_100.push(["번아웃", "Kiệt sức vì làm việc quá tải", "Burnout", "Dùng phổ biến khi căng thẳng công việc, học tập"]);
    RAW_100.push(["갓생", "Sống chăm chỉ, kỷ luật và năng suất mỗi ngày", "God-tier productive life", "Xu hướng sống tích cực của giới trẻ Hàn"]);
    RAW_100.push(["오운완", "Hôm nay đã hoàn thành tập thể dục", "Today's workout complete", "Hashtag phổ biến trên Instagram (오늘 운동 완료)"]);
    RAW_100.push(["눈바디", "Đo cơ thể bằng mắt qua gương thay vì cân", "Visual body check", "Kết hợp 눈 (mắt) + 인바디 (máy đo InBody)"]);
    RAW_100.push(["인정 (ㅇㅈ)", "Công nhận / Chuẩn luôn", "Agreed / Facts", "Viết tắt phụ âm đầu ㅇㅈ khi nhắn tin"]);
    RAW_100.push(["노인정 (ㄴㅇㅈ)", "Không công nhận / Sai rồi", "Disagreed / No way", "Trái nghĩa với 인정"]);
    RAW_100.push(["ㄹㅇ (레알)", "Thật sự / Chuẩn không cần chỉnh", "For real / Really", "Phiên âm từ tiếng Anh Real"]);
    RAW_100.push(["ㄱㅅ", "Cảm ơn nhé", "Thanks", "Viết tắt phụ âm đầu của 감사 (chỉ dùng nhắn tin bạn bè)"]);
    RAW_100.push(["ㅈㅅ", "Xin lỗi nhé", "Sorry", "Viết tắt của 죄송 (không dùng cho cấp trên)"]);
    RAW_100.push(["ㅊㅋ", "Chúc mừng nhé", "Congrats", "Viết tắt của 축하"]);
    RAW_100.push(["ㅂㅂ / 빠이", "Tạm biệt nhé", "Bye bye", "Viết tắt khi kết thúc cuộc trò chuyện"]);
    RAW_100.push(["ㅎㅇ", "Chào nhé (Hi)", "Hi / Hello", "Viết tắt phụ âm đầu của 하이"]);
    RAW_100.push(["ㅇㅋ", "OK / Đồng ý", "Okay", "Viết tắt của 오케이"]);
    RAW_100.push(["ㄱㄱ", "Triển thôi / Đi thôi (Go Go)", "Let's go", "Rủ rê bạn bè cùng làm gì đó"]);
    RAW_100.push(["당근이지", "Đương nhiên rồi", "Of course", "Chơi chữ từ 당연히 (đương nhiên) sang 당근 (cà rốt)"]);
    RAW_100.push(["복세편살", "Đời phức tạp thì cứ sống thoải mái đi", "Live comfortably in a complex world", "Viết tắt của 복잡한 세상 편하게 살자"]);
    RAW_100.push(["케바케", "Tùy từng trường hợp", "Case by case", "Viết tắt của 케이스 바이 케이스"]);
    RAW_100.push(["사바사", "Tùy từng người", "Person by person", "Viết tắt của 사람 바이 사람"]);
    RAW_100.push(["개이득", "Lãi to / Hời quá trời", "Huge gain / Total win", "Tiếng lóng bạn bè, tránh dùng nơi trang trọng"]);
    RAW_100.push(["손절", "Cắt đứt quan hệ / Bỏ cuộc đúng lúc", "Cut ties / Cut losses", "Vốn là thuật ngữ chứng khoán, nay dùng cho quan hệ"]);
    RAW_100.push(["뇌피셜", "Suy đoán vô căn cứ từ đầu óc cá nhân", "Baseless personal guess", "Kết hợp 뇌 (não) + 오피셜 (official)"]);
    RAW_100.push(["오피셜", "Thông tin chính thức xác thực", "Official news", "Trái nghĩa với 뇌피셜"]);
    RAW_100.push(["스포", "Tiết lộ trước nội dung phim/truyện", "Spoiler", "Viết tắt của 스포일러 (스포 주의: Cảnh báo tiết lộ)"]);
    RAW_100.push(["정주행", "Cày trọn bộ phim/truyện từ tập 1 đến cuối", "Binge-watching from start", "Trái nghĩa: 역주행 (lội ngược dòng bảng xếp hạng)"]);
    RAW_100.push(["역주행", "Bài hát/sản phẩm bất ngờ hot trở lại sau thời gian dài", "Chart reversal / Comeback hit", "Rất phổ biến trong K-Pop"]);
    RAW_100.push(["최애", "Thần tượng / Món đồ yêu thích nhất", "Ultimate favorite / Bias", "Viết tắt của 최고로 애정하는"]);
    RAW_100.push(["덕질", "Đu idol / Đam mê sưu tầm theo đuổi sở thích", "Fangirling / Hobby obsession", "Danh từ chỉ người đam mê: 덕후"]);
    RAW_100.push(["성덕", "Fan thành công (được gặp hoặc làm việc cùng idol)", "Successful fan", "Viết tắt của 성공한 덕후"]);
    RAW_100.push(["입덕", "Bắt đầu lọt hố hâm mộ idol/sở thích mới", "Becoming a fan", "Trái nghĩa: 탈덕 (thoát fan)"]);
    RAW_100.push(["존버", "Kiên trì chịu đựng đến cùng chờ ngày hái quả", "Holding out / Enduring tough times", "Tiếng lóng mạnh, chỉ dùng với bạn bè thân"]);
    RAW_100.push(["억까", "Cố tình dìm hàng / Chê bai vô lý", "Forced hate / Unfair criticism", "Viết tắt của 억지로 까다"]);
    RAW_100.push(["팩폭", "Nói trúng tim đen / Phũ phàng nhưng đúng sự thật", "Fact bombing / Brutal truth", "Viết tắt của 팩트 폭격"]);
    RAW_100.push(["사이다", "Hả dạ / Giải quyết sảng khoái như uống nước ngọt có ga", "Refreshing / Satisfying", "Trái nghĩa: 고구마 (ức chế, nghẹn như ăn khoai lang)"]);
    RAW_100.push(["고구마", "Tình huống gây ức chế, bực bội, chậm chạp", "Frustrating / Stuffy situation", "Thường dùng khi xem phim nhân vật quá nhu nhược"]);
    RAW_100.push(["라떼는 말이야", "Ngày xưa thời của tôi thì... (câu cửa miệng người lớn)", "Back in my day...", "Chơi chữ từ 나 때는 말이야 (꼰대 hay dùng)"]);
    RAW_100.push(["꼰대", "Người bảo thủ, hay lên mặt dạy đời", "Boomer / Condescending person", "Từ mang sắc thái chê bai, tuyệt đối không gọi trực tiếp"]);
    RAW_100.push(["킹받다", "Cực kỳ bực mình / Tức anh ách (nhưng hơi hài)", "Super annoying / Triggered", "Kết hợp King + 열받다"]);
    RAW_100.push(["어쩔티비", "Thì sao nào / Kệ tui (câu trêu đùa trẻ con/Gen Z)", "So what / Whatever", "Câu đùa vui nhộn của học sinh Hàn Quốc"]);
    RAW_100.push(["점메추", "Gợi ý thực đơn bữa trưa nay với", "Recommend lunch menu", "Viết tắt của 점심 메뉴 추천"]);
    RAW_100.push(["저메추", "Gợi ý thực đơn bữa tối nay với", "Recommend dinner menu", "Viết tắt của 저녁 메뉴 추천"]);
    RAW_100.push(["만반잘부", "Rất vui được gặp bạn, mong được giúp đỡ", "Nice to meet you, please take care of me", "Viết tắt của 만나서 반가워 잘 부탁해"]);
    RAW_100.push(["별다줄", "Cái gì cũng viết tắt được", "Abbreviating everything", "Viết tắt của 별걸 다 줄인다"]);
    RAW_100.push(["꾸안꾸", "Ăn mặc như không chải chuốt nhưng vẫn cực đẹp", "Effortlessly stylish", "Viết tắt của 꾸민 듯 안 꾸민 듯"]);
    RAW_100.push(["남친룩", "Phong cách thời trang chuẩn bạn trai ấm áp", "Boyfriend look fashion", "Trang phục đơn giản, lịch sự, dễ tạo thiện cảm"]);
    RAW_100.push(["엄친아", "Con nhà người ta (học giỏi, hoàn hảo mọi mặt)", "Mom's friend's son (perfect kid)", "Viết tắt của 엄마 친구 아들"]);
    RAW_100.push(["금수저", "Ngậm thìa vàng (sinh ra trong gia đình giàu có)", "Silver spoon (born wealthy)", "Ngược lại với 흙수저 (thìa đất - gia cảnh khó khăn)"]);
    RAW_100.push(["영끌", "Vay mượn gom hết mọi nguồn lực để mua nhà/đầu tư", "Scraping together every penny", "Viết tắt của 영혼까지 끌어모으다"]);
    RAW_100.push(["존예", "Xinh đẹp xuất sắc", "Drop-dead gorgeous", "Viết tắt của 존나 예쁘다 (chỉ dùng bạn bè thân)"]);
    RAW_100.push(["존잘", "Đẹp trai xuất sắc / Làm giỏi xuất sắc", "Super handsome / Super skilled", "Viết tắt của 존나 잘생기다 / 잘하다"]);
    RAW_100.push(["핵인싸", "Siêu sao giao tiếp / Nổi bật nhất đám đông", "Mega social butterfly", "Tiền tố 핵 (hạt nhân) nhấn mạnh mức độ cực đại"]);
    RAW_100.push(["비담", "Gương mặt đại diện nhan sắc của nhóm", "Visual member", "Viết tắt của 비주얼 담당"]);
    RAW_100.push(["막내", "Em út trong gia đình hoặc công ty, nhóm nhạc", "The youngest member", "Từ chuẩn mực, dùng được trong mọi ngữ cảnh"]);
    RAW_100.push(["눈치", "Sự tinh ý, biết nhìn sắc mặt và hoàn cảnh", "Social awareness / Tact", "Cụm từ: 눈치가 빠르다 (tinh ý), 눈치가 없다 (vô duyên)"]);
    RAW_100.push(["대충", "Qua loa / Đại khái / Sơ sơ", "Roughly / Half-heartedly", "Từ giao tiếp hằng ngày cực kỳ thông dụng"]);

    var extraList = RAW_100.map(function (r) {
      return {
        word: r.at(0),
        meaning: { vi: r.at(1), en: r.at(2) },
        note: r.at(3)
      };
    });
    var fullList = baseList.concat(extraList);
    var q = "";
    function draw() {
      var filtered = fullList.filter(function (s) {
        if (!q) return true;
        var kw = q.toLowerCase();
        var mVi = (s.meaning.vi || "").toLowerCase();
        var mEn = (s.meaning.en || "").toLowerCase();
        var nt = (s.note || "").toLowerCase();
        return s.word.toLowerCase().indexOf(kw) !== -1 || mVi.indexOf(kw) !== -1 || mEn.indexOf(kw) !== -1 || nt.indexOf(kw) !== -1;
      });

      var h = '<section class="card toolbar" style="border:1.5px solid #fca5a5;background:#fef2f2;">' +
        '<div style="width:100%;margin-bottom:6px;"><strong style="color:#b91c1c;">🔥 Từ Điển Tiếng Lóng &amp; Giao Tiếp MZ (' + filtered.length + '/' + fullList.length + ' từ)</strong></div>' +
        '<input type="text" id="sl-inp" value="' + escAttr(q) + '" placeholder="Tìm từ tiếng Hàn, nghĩa Việt hoặc tiếng Anh..." style="width:100%;padding:8px 10px;border:1.5px solid #94a3b8;border-radius:8px;font-size:14px;" />' +
        '</sec' + 'tion>';

      h += filtered.map(function (s, idx) {
        var meanText = (lang === "vi")
          ? (s.meaning.vi || s.meaning.en)
          : ((s.meaning.en || "") + (s.meaning.vi ? " (" + s.meaning.vi + ")" : ""));
        var spkWord = s.word.split("/").at(0).split("(").at(0).trim();
        return '<article class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
          '<strong style="font-size:16px;color:#dc2626;">🔥 ' + (idx + 1) + '. ' + s.word + '</strong>' +
          '<button type="button" class="btn btn-xs btn-outline fn-spk" data-t="' + escAttr(spkWord) + '">🔊 Nghe</button></div>' +
          '<div style="margin:5px 0;font-size:14.5px;"><strong>' + meanText + '</strong></div>' +
          '<div class="trans-sub">⚠️ ' + s.note + '</div></article>';
      }).join("");
      el.innerHTML = h;
      var inp = el.querySelector("#sl-inp");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(q.length, q.length);
        inp.oninput = function (e) {
          q = e.target.value;
          draw();
        };
      }
      el.querySelectorAll(".fn-spk").forEach(function (b) {
        b.onclick = function () {
          speak(b.dataset.t);
        };
      });
    }
    draw();
  }
  function renderSchedule(el) {
    var list = window.KIIP_CORE.exams;
    var h = '<section class="card toolbar">' +
      '<div><strong>🔗 Cổng Thông Tin Tham Khảo Bên Ngoài (Socinet • KIIP Test • HiKorea)</strong>' +
      '<div style="font-size:12px;color:#64748b;">Liên kết mở trực tiếp trang web của cơ quan quản lý để người học tự tra cứu lịch và thủ tục.</div></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<a href="https://socinet.go.kr" target="_blank" rel="noopener" class="btn btn-primary btn-sm">🔗 Socinet</a>' +
      '<a href="https://kiiptest.org" target="_blank" rel="noopener" class="btn btn-outline btn-sm">🔗 KIIP Test</a>' +
      '<a href="https://hikorea.go.kr" target="_blank" rel="noopener" class="btn btn-outline btn-sm">🔗 HiKorea</a></div></sec' + 'tion>';
    h += list.map(function (e) {
      return '<article class="card"><h4 style="margin:0 0 4px;color:#1d4ed8;">' + e.title + '</h4><div>' + e.desc + '</div></article>';
    }).join("");
    el.innerHTML = h;
  }

  return {
    renderWriting: renderWriting,
    renderSpeaking: renderSpeaking,
    renderDict: renderDict,
    renderFoundation: renderFoundation,
    renderSlang: renderSlang,
    renderSchedule: renderSchedule
  };
})();
