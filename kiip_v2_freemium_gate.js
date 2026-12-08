(function () {
  "use strict";

  var SECRET_SALT = "TRUNGAN_KIIP_2026_10000KRW";
  var QUOTA_KEY = "kiip_v2_daily_quota_v1";
  var TRIAL_KEY = "kiip_v2_first_install_ts_v1";
  var TRIAL_MS = 36 * 60 * 60 * 1000;

  var GATE_UI = {
    vi: {
      trialBar: "🎁 Dùng thử toàn bộ tính năng PRO miễn phí: còn {h} giờ {m} phút",
      lockTabTitle: "🔒 Đã Hết 24 Giờ Dùng Thử — Tính Năng PRO",
      lockTabDesc: "Thời gian 24h trải nghiệm PRO đã kết thúc (hoặc đang mở ở chế độ Ẩn danh). Nâng cấp bản quyền 1 lần duy nhất để mở khóa trọn đời cho thiết bị này!",
      unlockBtn: "🔓 Nhập Mã Kích Hoạt PRO (10.000₩)",
      l12Limit: "⏳ Bạn đã dùng hết 2 lượt thi miễn phí hôm nay cho Lớp 1–2. Quay lại ngày mai hoặc mở khóa PRO!",
      l35PickLimit: "⏳ Hôm nay bạn đã chọn đủ 2 cấp độ miễn phí ({picked}) trong nhóm Lớp 3–5. Các cấp độ khác mở lại vào ngày mai!",
      l35MoreLock: "🔒 Gói Miễn Phí chỉ mở 5 câu đầu/ngày cho Lớp 3–5. Mở khóa PRO để làm trọn vẹn 40 câu/đề!",
      badgeFree: "Gói Miễn Phí • Lớp 1–2 còn {left}/2 lượt hôm nay • Lớp 3–5 chọn tối đa 2 lớp (5 câu/ngày)"
    },
    en: {
      trialBar: "🎁 24h Full PRO Free Trial Active: {h}h {m}m remaining",
      lockTabTitle: "🔒 24h Trial Ended — PRO Exclusive Feature",
      lockTabDesc: "Your 24-hour full PRO trial has ended (or Incognito mode is active). Unlock PRO once for lifetime access on this single device!",
      unlockBtn: "🔓 Enter PRO License Key (10,000₩)",
      l12Limit: "⏳ You used all 2 free Level 1–2 attempts today. Come back tomorrow or unlock PRO!",
      l35PickLimit: "⏳ You already selected 2 free levels today ({picked}) in Level 3–5. Other levels reset tomorrow!",
      l35MoreLock: "🔒 Free plan unlocks only the first 5 questions/day for Level 3–5. Unlock PRO for all 40!",
      badgeFree: "Free Plan • Lv 1–2: {left}/2 left today • Lv 3–5: max 2 levels/day (5 Qs each)"
    },
    zh: {
      trialBar: "🎁 24小时全功能PRO免费试用中：剩余 {h}小时 {m}分钟",
      lockTabTitle: "🔒 24小时试用已结束 — PRO专属功能",
      lockTabDesc: "您的24小时PRO试用已到期（或正处于无痕模式）。一次激活PRO授权，本设备终身畅享全部功能！",
      unlockBtn: "🔓 输入PRO激活码 (10,000₩)",
      l12Limit: "⏳ 今日1-2级免费次数(2次)已用完。请明天再来或解锁PRO版！",
      l35PickLimit: "⏳ 您今日在3-5级中已选择2个级别({picked})，其余级别将于明日重置！",
      l35MoreLock: "🔒 免费版3-5级每天仅开放前5题。解锁PRO畅做完整40题！",
      badgeFree: "免费版 • 1-2级今日剩余 {left}/2 次 • 3-5级每日限选2个级别(各5题)"
    },
    th: {
      trialBar: "🎁 ทดลองใช้ PRO ฟรีครบทุกฟังก์ชัน 24 ชม.: เหลือเวลา {h} ชม. {m} นาที",
      lockTabTitle: "🔒 หมดเวลาทดลองใช้ 24 ชม. — เฉพาะเวอร์ชัน PRO",
      lockTabDesc: "เวลาทดลองใช้ PRO ฟรี 24 ชั่วโมงสิ้นสุดลงแล้ว (หรือเปิดในโหมดไม่ระบุตัวตน) ปลดล็อก PRO ครั้งเดียวใช้งานได้ตลอดชีพ!",
      unlockBtn: "🔓 กรอกรหัสเปิดใช้งาน PRO (10,000₩)",
      l12Limit: "⏳ ใช้สิทธิ์สอบฟรีระดับ 1–2 ครบ 2 ครั้งวันนี้แล้ว กรุณารอพรุ่งนี้หรือปลดล็อก PRO!",
      l35PickLimit: "⏳ วันนี้คุณเลือกระดับ 3–5 ครบ 2 ตัวเลือกแล้ว ({picked}) รีเซ็ตใหม่วันพรุ่งนี้!",
      l35MoreLock: "🔒 แพ็กเกจฟรีเปิด 5 ข้อแรก/วันสำหรับระดับ 3–5 ปลดล็อก PRO เพื่อทำครบ 40 ข้อ!",
      badgeFree: "แพ็กเกจฟรี • ระดับ 1–2 เหลือ {left}/2 ครั้งวันนี้ • ระดับ 3–5 เลือกได้ 2 ระดับ/วัน (5 ข้อ)"
    },
    id: {
      trialBar: "🎁 Uji Coba Gratis PRO 24 Jam Aktif: sisa {h}j {m}m",
      lockTabTitle: "🔒 Masa Uji Coba 24 Jam Berakhir — Fitur PRO",
      lockTabDesc: "Uji coba gratis 24 jam telah berakhir (atau mode Samaran aktif). Buka PRO sekali untuk akses seumur hidup di perangkat ini!",
      unlockBtn: "🔓 Masukkan Kode PRO (10.000₩)",
      l12Limit: "⏳ Batas 2 ujian gratis Level 1–2 hari ini selesai. Kembali besok atau buka PRO!",
      l35PickLimit: "⏳ Anda sudah memilih 2 level gratis hari ini ({picked}) di Level 3–5. Reset besok!",
      l35MoreLock: "🔒 Paket Gratis hanya membuka 5 soal pertama/hari untuk Level 3–5. Buka PRO!",
      badgeFree: "Gratis • Lv 1–2 sisa {left}/2 hari ini • Lv 3–5 maks 2 level/hari (5 soal)"
    },
    ru: {
      trialBar: "🎁 Бесплатный 24ч доступ ко всем функциям PRO: осталось {h}ч {m}м",
      lockTabTitle: "🔒 24-часовой пробный период окончен — Функция PRO",
      lockTabDesc: "24 часа бесплатного доступа PRO истекли (или включен режим Инкогнито). Активируйте лицензию PRO навсегда!",
      unlockBtn: "🔓 Ввести ключ PRO (10,000₩)",
      l12Limit: "⏳ 2 бесплатные попытки (Ур. 1–2) на сегодня исчерпаны. Приходите завтра или откройте PRO!",
      l35PickLimit: "⏳ Сегодня уже выбраны 2 уровня ({picked}) в группе 3–5. Сброс завтра!",
      l35MoreLock: "🔒 В бесплатной версии доступны только первые 5 вопросов в день для 3–5 уровней. Откройте PRO!",
      badgeFree: "Бесплатно • Ур. 1–2: {left}/2 сегодня • Ур. 3–5: макс 2 уровня (по 5 вопр.)"
    }
  };
  Object.assign(GATE_UI, {
    uz: { trialBar: "🎁 24 soatlik toʻliq PRO bepul sinov: {h} soat {m} daqiqa qoldi", lockTabTitle: "🔒 24 soatlik sinov muddati tugadi — PRO funksiya", lockTabDesc: "24 soatlik bepul PRO sinov muddati tugadi. Ushbu qurilma uchun umrbod PRO kalitini faollashtiring!", unlockBtn: "🔓 PRO kalitini kiriting (10,000₩)", l12Limit: "⏳ Bugungi 1–2 daraja uchun 2 ta bepul urinish tugadi. Ertaga keling yoki PRO oching!", l35PickLimit: "⏳ Bugun 3–5 darajadan 2 ta boʻlim tanlandi ({picked}). Ertaga yangilanadi!", l35MoreLock: "🔒 3–5 darajalar uchun kuniga faqat 5 ta savol ochiq. PRO oching!", badgeFree: "Bepul • 1–2 daraja: {left}/2 qoldi • 3–5 daraja: kuniga 2 ta boʻlim (5 savol)" },
    ne: { trialBar: "🎁 २४ घण्टा पूर्ण PRO निःशुल्क परीक्षण: {h} घण्टा {m} मिनेट बाँकी", lockTabTitle: "🔒 २४ घण्टा परीक्षण समाप्त भयो — PRO सुविधा", lockTabDesc: "तपाईंको २४ घण्टाको निःशुल्क PRO परीक्षण समाप्त भयो। यो डिभाइसको लागि आजीवन PRO खोल्नुहोस्!", unlockBtn: "🔓 PRO कोड हाल्नुहोस् (10,000₩)", l12Limit: "⏳ आजको तह १–२ को २ प्रयास सकियो। भोलि आउनुहोस् वा PRO खोल्नुहोस्!", l35PickLimit: "⏳ आज तह ३–५ मा २ स्तर ({picked}) छानिसकियो। भोलि पुनः खुल्नेछ!", l35MoreLock: "🔒 तह ३–५ को दैनिक ५ प्रश्न मात्र खुल्छ। PRO खोल्नुहोस्!", badgeFree: "निःशुल्क • तह १–२: {left}/2 बाँकी • तह ३–५: दिनमा २ स्तर (५ प्रश्न)" },
    km: { trialBar: "🎁 សាកល្បងប្រើ PRO ឥតគិតថ្លៃ ២៤ម៉ោង៖ នៅសល់ {h}ម៉ោង {m}នាទី", lockTabTitle: "🔒 អស់សុពលភាពសាកល្បង ២៤ម៉ោង — មុខងារ PRO", lockTabDesc: "ការសាកល្បង PRO ២៤ម៉ោងបានបញ្ចប់ហើយ។ បញ្ចូលលេខកូដ PRO ដើម្បីប្រើបានមួយជីវិតលើឧបករណ៍នេះ!", unlockBtn: "🔓 បញ្ចូលលេខកូដ PRO (10,000₩)", l12Limit: "⏳ ប្រើអស់ 2 ដងសម្រាប់កម្រិត 1–2 ថ្ងៃនេះហើយ។", l35PickLimit: "⏳ ថ្ងៃនេះអ្នកបានជ្រើសរើស 2 កម្រិត ({picked}) ក្នុងកម្រិត 3–5 រួចហើយ។", l35MoreLock: "🔒 បើកតែ 5 សំណួរដំបូងក្នុងមួយថ្ងៃសម្រាប់កម្រិត 3–5។ បើក PRO!", badgeFree: "ឥតគិតថ្លៃ • កម្រិត 1–2 សល់ {left}/2 • កម្រិត 3–5 រើសបាន 2 កម្រិត/ថ្ងៃ" },
    mn: { trialBar: "🎁 24 цагийн PRO бүрэн туршилт идэвхтэй: {h} цаг {m} мин үлдлээ", lockTabTitle: "🔒 24 цагийн туршилт дууслаа — PRO хувилбар", lockTabDesc: "24 цагийн үнэгүй PRO туршилт дууслаа. Энэ төхөөрөмж дээр насан туршдаа ашиглах PRO нээнэ үү!", unlockBtn: "🔓 PRO түлхүүр оруулах (10,000₩)", l12Limit: "⏳ Өнөөдрийн 1–2 түвшний 2 эрх дууслаа. Маргааш дахин оролдоно уу!", l35PickLimit: "⏳ Өнөөдөр 3–5 түвшнээс 2 ангилал ({picked}) сонгосон байна. Маргааш шинэчлэгдэнэ!", l35MoreLock: "🔒 3–5 түвшний эхний 5 асуулт л нээлттэй. PRO нээнэ үү!", badgeFree: "Үнэгүй • 1–2 түвшин: {left}/2 үлдсэн • 3–5 түвшин: өдөрт 2 сонголт (5 асуулт)" },
    my: { trialBar: "🎁 ၂၄ နာရီ PRO အခမဲ့ အစမ်းသုံးခွင့်- {h} နာရီ {m} မိနစ် ကျန်ပါသေးသည်", lockTabTitle: "🔒 ၂၄ နာရီ အစမ်းသုံးချိန် ပြည့်သွားပါပြီ — PRO သီးသန့်", lockTabDesc: "၂၄ နာရီ PRO အခမဲ့ အစမ်းသုံးခွင့် ပြီးဆုံးသွားပါပြီ။ ဤစက်အတွက် တစ်သက်စာ PRO ဖွင့်ပါ!", unlockBtn: "🔓 PRO ကုဒ်ထည့်သွင်းရန် (10,000₩)", l12Limit: "⏳ ယနေ့ အဆင့် ၁–၂ အခမဲ့ ၂ ကြိမ် ပြည့်သွားပါပြီ။", l35PickLimit: "⏳ ယနေ့ အဆင့် ၃–၅ မှ ၂ ခု ({picked}) ရွေးချယ်ပြီးပါပြီ။ မနက်ဖြန် ပြန်ပွင့်ပါမည်!", l35MoreLock: "🔒 အဆင့် ၃–၅ အတွက် တစ်နေ့ ၅ ပုဒ်သာ ဖွင့်ပေးထားပါသည်။ PRO ဖွင့်ပါ!", badgeFree: "အခမဲ့ • အဆင့် ၁–၂: {left}/2 ကျန် • အဆင့် ၃–၅: တစ်နေ့ ၂ ခု (၅ ပုဒ်စီ)" },
    tl: { trialBar: "🎁 24-Oras na Libreng Pagsubok sa PRO: {h} oras {m} min ang natitira", lockTabTitle: "🔒 Tapos na ang 24-Oras na Pagsubok — PRO Feature", lockTabDesc: "Natapos na ang iyong 24-oras na libreng PRO trial. I-unlock ang PRO panghabambuhay sa device na ito!", unlockBtn: "🔓 Ilagay ang PRO Key (10,000₩)", l12Limit: "⏳ Nagamit mo na ang 2 subok sa Level 1–2 ngayong araw.", l35PickLimit: "⏳ Nakapili ka na ng 2 level ngayong araw ({picked}) sa Level 3–5. Magre-reset ito bukas!", l35MoreLock: "🔒 Unang 5 tanong lang/araw ang bukas sa Level 3–5. Mag-PRO para sa 40 tanong!", badgeFree: "Free • Lv 1–2: {left}/2 natitira • Lv 3–5: max 2 level/araw (5 tanong)" },
    lo: { trialBar: "🎁 ທົດລອງໃຊ້ PRO ຟຣີ 24 ຊົ່ວໂມງ: ເຫຼືອເວລາ {h} ຊົ່ວໂມງ {m} ນາທີ", lockTabTitle: "🔒 ໝົດເວລາທົດລອງ 24 ຊົ່ວໂມງ — ສະເພາະ PRO", lockTabDesc: "ເວລາທົດລອງໃຊ້ PRO ຟຣີ 24 ຊົ່ວໂມງສິ້ນສຸດແລ້ວ. ປົດລັອກ PRO ຄັ້ງດຽວໃຊ້ໄດ້ຕະຫຼອດຊີບສຳລັບເຄື່ອງນີ້!", unlockBtn: "🔓 ໃສ່ລະຫັດ PRO (10,000₩)", l12Limit: "⏳ ໃຊ້ສິດສອບລະດັບ 1–2 ຄົບ 2 ຄັ້ງມື້ນີ້ແລ້ວ.", l35PickLimit: "⏳ ມື້ນີ້ທ່ານເລືອກຄົບ 2 ລະດັບແລ້ວ ({picked}) ໃນກຸ່ມລະດັບ 3–5. ຈະຣີເຊັດໃໝ່ມື້ອື່ນ!", l35MoreLock: "🔒 ເປີດໃຫ້ເຮັດພຽງ 5 ຂໍ້ທຳອິດຕໍ່ມື້ສຳລັບລະດັບ 3–5. ປົດລັອກ PRO!", badgeFree: "ຟຣີ • ລະດັບ 1–2 ເຫຼືອ {left}/2 ມື້ນີ້ • ລະດັບ 3–5 ເລືອກໄດ້ 2 ລະດັບ/ມື້ (5 ຂໍ້)" }
  });
  function getLang() {
    var sel = document.getElementById("lang-select");
    return (sel && sel.value) || localStorage.getItem("kiip_v2_lang") || "vi";
  }

  function getTxt() {
    return GATE_UI[getLang()] || GATE_UI.en;
  }

  function isProActivated() {
    var dev = (localStorage.getItem("kiip_device_id_v1") || "").trim().toUpperCase();
    var saved = (localStorage.getItem("kiip_pro_license_v1") || "").trim().toUpperCase();
    if (!dev || !saved) return false;
    var raw = dev + "|" + SECRET_SALT;
    var h1 = 5381, h2 = 2166136261;
    for (var i = 0; i < raw.length; i++) {
      var ch = raw.charCodeAt(i);
      h1 = ((h1 << 5) + h1) ^ ch;
      h2 ^= ch;
      h2 = Math.imul(h2, 16777619);
    }
    var p1 = Math.abs(h1).toString(36).toUpperCase().padStart(5, "0").slice(0, 5);
    var p2 = Math.abs(h2).toString(36).toUpperCase().padStart(5, "0").slice(0, 5);
    return saved === ("PRO-" + p1 + "-" + p2);
  }

  var idbExpiredFlag = false;
  (function syncIdbTrial() {
    if (!window.indexedDB) return;
    try {
      var req = indexedDB.open("KTestTrialDB", 1);
      req.onupgradeneeded = function (e) {
        e.target.result.createObjectStore("meta");
      };
      req.onsuccess = function (e) {
        var db = e.target.result;
        var tx = db.transaction("meta", "readwrite");
        var store = tx.objectStore("meta");
        var getReq = store.get("first_ts");
        getReq.onsuccess = function () {
          var lsTs = Number(localStorage.getItem(TRIAL_KEY) || "0");
          var dbTs = Number(getReq.result || "0");
          var earliest = (lsTs && dbTs) ? Math.min(lsTs, dbTs) : (lsTs || dbTs || Date.now());
          localStorage.setItem(TRIAL_KEY, String(earliest));
          store.put(earliest, "first_ts");
          if (Date.now() - earliest >= TRIAL_MS) idbExpiredFlag = true;
        };
      };
    } catch (err) {}
  })();

  var isIncognitoMode = false;
  if (location.protocol !== "file:" && navigator.storage && navigator.storage.estimate) {
    navigator.storage.estimate().then(function (est) {
      if (est && est.quota && est.quota < 150 * 1024 * 1024) isIncognitoMode = true;
    }).catch(function () {});
  }
  function getTrialRemainingMs() {
    if (isIncognitoMode || idbExpiredFlag) return 0;
    var first = Number(localStorage.getItem(TRIAL_KEY) || "0");
    if (!first) {
      first = Date.now();
      try { localStorage.setItem(TRIAL_KEY, String(first)); } catch (e) {}
    }
    return Math.max(0, TRIAL_MS - (Date.now() - first));
  }

  function getTodayStr() {
    var d = new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }

  function loadQuota() {
    var today = getTodayStr();
    var q = { date: today, l12Count: 0, l35Levels: [] };
    try {
      var raw = JSON.parse(localStorage.getItem(QUOTA_KEY) || "null");
      if (raw && raw.date === today) q = raw;
    } catch (e) {}
    localStorage.setItem(QUOTA_KEY, JSON.stringify(q));
    return q;
  }

  function saveQuota(q) {
    try { localStorage.setItem(QUOTA_KEY, JSON.stringify(q)); } catch (e) {}
  }

  function openLicensePrompt() {
    var btn = document.getElementById("btn-license");
    if (btn) btn.click();
  }

  function renderLockedPanel(panelEl) {
    if (!panelEl) return;
    var t = getTxt();
    panelEl.innerHTML =
      '<div class="card" style="text-align:center;padding:32px 18px;border:2px dashed #f59e0b;background:#fffbeb;">' +
      '<h2 style="margin-top:0;color:#b45309;">' + t.lockTabTitle + '</h2>' +
      '<p style="max-width:520px;margin:0 auto 16px;color:#334155;font-size:15px;">' + t.lockTabDesc + '</p>' +
      '<button type="button" class="btn btn-primary" id="gate-unlock-btn">' + t.unlockBtn + '</button></div>';
    var b = panelEl.querySelector("#gate-unlock-btn");
    if (b) b.onclick = openLicensePrompt;
  }
  var lastTrackedExamSig = "";

  function enforceFreemiumRules() {
    if (isProActivated()) {
      var tb = document.getElementById("trial-status-bar");
      if (tb) tb.remove();
      return;
    }
    var t = getTxt(), remMs = getTrialRemainingMs(), cbtPanel = document.getElementById("panel-cbt");
    if (remMs > 0) {
      var hrs = Math.floor(remMs / 3600000), mins = Math.floor((remMs % 3600000) / 60000);
      if (cbtPanel) {
        var toolbar = cbtPanel.querySelector(".toolbar"), bar = document.getElementById("trial-status-bar");
        if (toolbar && !bar) {
          bar = document.createElement("div");
          bar.id = "trial-status-bar";
          bar.style.cssText = "padding:7px 12px;margin-bottom:10px;border-radius:8px;background:#dcfce7;border:1px solid #16a34a;color:#14532d;font-size:12.5px;font-weight:700;";
          toolbar.parentElement.insertBefore(bar, toolbar.nextSibling);
        }
        if (bar) bar.textContent = t.trialBar.replace("{h}", hrs).replace("{m}", mins);
      }
      return;
    }
    var q = loadQuota();
    renderLockedPanel(document.getElementById("panel-writing"));
    renderLockedPanel(document.getElementById("panel-speaking"));
    var lvlSel = document.getElementById("cbt-lvl");
    if (!lvlSel || !cbtPanel) return;

    var curLvl = lvlSel.value || "level1";
    var isL12 = (curLvl === "level1" || curLvl === "level2");
    var firstQ = cbtPanel.querySelector("#q-card-0");
    var sig = curLvl + "::" + (firstQ ? firstQ.textContent.slice(0, 35) : "");

    if (isL12) {
      if (sig !== lastTrackedExamSig) {
        if (q.l12Count >= 2) {
          var layout = cbtPanel.querySelector(".cbt-layout");
          if (layout) {
            layout.innerHTML =
              '<div class="card" style="text-align:center;padding:28px;border:2px solid #ef4444;background:#fef2f2;">' +
              '<p style="font-size:15px;font-weight:700;color:#b91c1c;">' + t.l12Limit + '</p>' +
              '<button type="button" class="btn btn-primary" id="gate-l12-btn">' + t.unlockBtn + '</button></div>';
            layout.querySelector("#gate-l12-btn").onclick = openLicensePrompt;
          }
          return;
        }
        q.l12Count++;
        saveQuota(q);
        lastTrackedExamSig = sig;
      }
    } else {
      if (q.l35Levels.indexOf(curLvl) === -1) {
        if (q.l35Levels.length >= 2) {
          var layout35 = cbtPanel.querySelector(".cbt-layout");
          if (layout35) {
            layout35.innerHTML =
              '<div class="card" style="text-align:center;padding:28px;border:2px solid #ef4444;background:#fef2f2;">' +
              '<p style="font-size:15px;font-weight:700;color:#b91c1c;">' + t.l35PickLimit.replace("{picked}", q.l35Levels.join(", ")) + '</p>' +
              '<button type="button" class="btn btn-primary" id="gate-l35-btn">' + t.unlockBtn + '</button></div>';
            layout35.querySelector("#gate-l35-btn").onclick = openLicensePrompt;
          }
          return;
        }
        q.l35Levels.push(curLvl);
        saveQuota(q);
      }
      lastTrackedExamSig = sig;

      var cards = cbtPanel.querySelectorAll(".card[id^='q-card-']");
      if (cards.length > 5) {
        for (var i = 5; i < cards.length; i++) cards[i].style.display = "none";
        if (!cbtPanel.querySelector("#gate-more-qs")) {
          var banner = document.createElement("div");
          banner.id = "gate-more-qs";
          banner.className = "card";
          banner.style.cssText = "text-align:center;padding:20px;border:2px dashed #3b82f6;background:#eff6ff;";
          banner.innerHTML =
            '<p style="font-weight:700;color:#1e3a8a;margin-top:0;">' + t.l35MoreLock + '</p>' +
            '<button type="button" class="btn btn-primary" id="gate-more-btn">' + t.unlockBtn + '</button>';
          cards.item(0).parentElement.appendChild(banner);
          banner.querySelector("#gate-more-btn").onclick = openLicensePrompt;
        }
      }
    }

    var toolbar2 = cbtPanel.querySelector(".toolbar"), bar2 = document.getElementById("trial-status-bar");
    if (toolbar2 && !bar2) {
      bar2 = document.createElement("div");
      bar2.id = "trial-status-bar";
      toolbar2.parentElement.insertBefore(bar2, toolbar2.nextSibling);
    }
    if (bar2) {
      bar2.style.cssText = "padding:7px 12px;margin-bottom:10px;border-radius:8px;background:#fef3c7;border:1px solid #f59e0b;color:#92400e;font-size:12.5px;font-weight:700;";
      bar2.textContent = t.badgeFree.replace("{left}", Math.max(0, 2 - q.l12Count));
    }
  }
  function triggerAdminResetPrompt() {
    var oldBox = document.getElementById("admin-reset-modal-ios");
    if (oldBox) oldBox.remove();

    var wrap = document.createElement("div");
    wrap.id = "admin-reset-modal-ios";
    wrap.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,0.82);z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:16px;";
    wrap.innerHTML =
      '<div style="max-width:360px;width:100%;background:#fff;border-radius:12px;padding:16px;box-shadow:0 20px 40px rgba(0,0,0,0.45);font-family:sans-serif;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
          '<strong style="font-size:15px;color:#b45309;">🔐 Reset 24h Dùng Thử (Admin)</strong>' +
          '<button type="button" id="arm-close" style="border:1px solid #cbd5e1;background:#f8fafc;border-radius:6px;padding:4px 10px;font-weight:700;cursor:pointer;">✕</button>' +
        '</div>' +
        '<p style="font-size:13px;color:#475569;margin:0 0 8px;">Nhập mật khẩu Admin để đặt lại thời gian 24h & lượt thi ngày:</p>' +
        '<input type="text" id="arm-input" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Nhập mật khẩu..." style="width:100%;box-sizing:border-box;padding:10px;font-size:16px;border:1.5px solid #f59e0b;border-radius:8px;margin-bottom:10px;-webkit-user-select:text;user-select:text;" />' +
        '<div style="display:flex;gap:8px;">' +
          '<button type="button" id="arm-submit" style="flex:1;padding:10px;background:#d97706;color:#fff;border:none;border-radius:8px;font-size:14px;font-weight:700;cursor:pointer;">🔄 Xác Nhận Reset 24h</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(wrap);

    var inp = wrap.querySelector("#arm-input");
    var btnClose = wrap.querySelector("#arm-close");
    var btnSubmit = wrap.querySelector("#arm-submit");

    setTimeout(function () { if (inp) inp.focus(); }, 100);

    btnClose.onclick = function () { wrap.remove(); };

    function doResetNow() {
      var pass = (inp.value || "").trim().toUpperCase();
      if (pass !== "TRUNGAN20268380") {
        alert("❌ Sai mật khẩu Admin!");
        return;
      }

      var nowTs = Date.now();
      try {
        localStorage.setItem(TRIAL_KEY, String(nowTs));
        localStorage.removeItem(QUOTA_KEY);
      } catch (e) {}

      function finishReload() {
        wrap.remove();
        alert("✅ Đã đặt lại 24h dùng thử & hạn mức ngày thành công!");
        window.location.href = window.location.pathname + "?reset=" + nowTs;
      }

      if (window.indexedDB) {
        try {
          var req = indexedDB.open("KTestTrialDB", 1);
          req.onupgradeneeded = function (ev) {
            ev.target.result.createObjectStore("meta");
          };
          req.onsuccess = function (ev) {
            var db = ev.target.result;
            var tx = db.transaction("meta", "readwrite");
            tx.objectStore("meta").put(nowTs, "first_ts");
            tx.oncomplete = function () { db.close(); finishReload(); };
            tx.onerror = function () { finishReload(); };
          };
          req.onerror = finishReload;
          return;
        } catch (err) {}
      }
      finishReload();
    }

    btnSubmit.onclick = doResetNow;
    btnSubmit.ontouchend = function (e) {
      e.preventDefault();
      doResetNow();
    };
  }

  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey && e.altKey && (e.key === "0" || e.code === "Digit0")) {
      e.preventDefault();
      triggerAdminResetPrompt();
    }
  }, true);

  var tapResetCount = 0, tapResetTimer = null;
  document.addEventListener("click", function (e) {
    if (e.target && (e.target.id === "trial-status-bar" || (e.target.closest && e.target.closest("#trial-status-bar")))) {
      tapResetCount++;
      clearTimeout(tapResetTimer);
      tapResetTimer = setTimeout(function () { tapResetCount = 0; }, 1500);
      if (tapResetCount >= 5) {
        tapResetCount = 0;
        triggerAdminResetPrompt();
      }
    }
  }, true);
  function getOrCreateDeviceId() {
    var id = (localStorage.getItem("kiip_device_id_v1") || "").trim().toUpperCase();
    if (!id || id.length < 6) {
      var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      var rnd = "";
      for (var i = 0; i < 8; i++) rnd += chars.charAt(Math.floor(Math.random() * chars.length));
      id = "KIIP-" + rnd;
      try { localStorage.setItem("kiip_device_id_v1", id); } catch (e) {}
    }
    return id;
  }

  var GUIDE_13 = {
    vi: {
      tab: "📲 Cài Đặt & Mã Máy",
      idTitle: "🆔 MÃ THIẾT BỊ CỦA BẠN (Gửi mã này để nhận Key PRO)",
      copy: "📋 Sao chép Mã Máy",
      copied: "✅ Đã sao chép Mã Máy!",
      stepTitle: "📲 Hướng Dẫn Mở App & Tạo Biểu Tượng Ngoài Màn Hình Chính",
      android: "🤖 Điện thoại Android (Samsung, LG...):<br/>• <b>Mở app:</b> Tải tệp HTML về máy → Mở ứng dụng <b>Tệp của bạn (My Files)</b> → Vào <b>Tải về (Downloads)</b> → Nhấn vào tệp và chọn mở bằng <b>Chrome</b> hoặc <b>Samsung Internet</b>.<br/>• <b>Ghim ra màn hình chính:</b> Ngay trong ứng dụng <b>Tệp của bạn (My Files)</b>, nhấn giữ vào tệp HTML → bấm dấu <b>3 chấm (⋮)</b> góc dưới → chọn <b>Thêm vào màn hình chính</b>.",
      ios: "🍎 Điện thoại iPhone (iOS):<br/>• <b>Mở app (Quan trọng):</b> Trình xem mặc định của iPhone khóa nút bấm khi mở trực tiếp. Hãy nhấn giữ tệp trong ứng dụng <b>Tệp (Files)</b> → bấm <b>Chia sẻ (Share)</b> → chọn mở bằng <b>Chrome</b> (hoặc Edge).<br/>• <b>Ghim ra màn hình chính:</b> Mở app <b>Phím tắt (Shortcuts)</b> → bấm <b>(+)</b> → chọn <b>Mở tệp (Open File)</b> → chọn tệp HTML và đổi ứng dụng mở thành <b>Chrome</b> → bấm <b>Chia sẻ</b> → <b>Thêm vào MH chính</b>.",
      pc: "💻 Máy tính (Windows / Mac): Tải tệp về máy và nhấp đúp chuột để mở trực tiếp bằng Chrome hoặc Edge (chạy hoàn toàn không cần mạng Internet)."
    },
    en: {
      tab: "📲 Install & Device ID",
      idTitle: "🆔 YOUR DEVICE ID (Send this ID to get PRO Key)",
      copy: "📋 Copy Device ID",
      copied: "✅ Device ID Copied!",
      stepTitle: "📲 How to Open App & Add Icon to Home Screen",
      android: "🤖 Android (Samsung, LG...):<br/>• <b>Open App:</b> Download HTML file → Open <b>My Files</b> → <b>Downloads</b> → Tap file and open with <b>Chrome</b> or <b>Samsung Internet</b>.<br/>• <b>Pin to Home Screen:</b> Inside <b>My Files</b>, press & hold the HTML file → tap <b>More (⋮)</b> → select <b>Add to Home screen</b>.",
      ios: "🍎 iPhone (iOS):<br/>• <b>Open App:</b> Tap file in KakaoTalk/Zalo → Tap <b>Share</b> → <b>Save to Files</b> → Open <b>Files</b> app and tap the file.<br/>• <b>Pin to Home Screen:</b> Open Apple <b>Shortcuts</b> app → tap <b>(+)</b> → add <b>Open File</b> action → pick the HTML file → tap <b>Share</b> → <b>Add to Home Screen</b>.",
      pc: "💻 PC (Windows / Mac): Download the file and double-click to open directly in Chrome or Edge (works 100% offline)."
    },
    zh: {
      tab: "📲 安装与设备码",
      idTitle: "🆔 您的设备码（发送此码获取PRO激活码）",
      copy: "📋 复制设备码",
      copied: "✅ 已复制设备码！",
      stepTitle: "📲 打开应用及添加到手机桌面指南",
      android: "🤖 安卓手机 (三星/LG等)：<br/>• <b>打开方式：</b>下载HTML文件 → 打开<b>“我的文件 (My Files)”</b> → 进入<b>“下载 (Downloads)”</b> → 点击文件用 <b>Chrome</b> 或<b>三星浏览器</b>打开。<br/>• <b>添加到桌面：</b>在<b>“我的文件”</b>中长按该HTML文件 → 点击右下角<b>更多 (⋮)</b> → 选择<b>“添加到主屏幕”</b>。",
      ios: "🍎 苹果手机 (iPhone)：<br/>• <b>打开方式：</b>在KakaoTalk/微信中点击文件 → 点击<b>分享</b> → <b>存储到文件</b> → 打开手机<b>“文件”</b>App点击运行。<br/>• <b>添加到桌面：</b>打开系统自带<b>“快捷指令 (Shortcuts)”</b> → 点右上角 <b>(+)</b> → 添加<b>“打开文件”</b> → 选定该HTML文件 → 点底部分享 → <b>添加到主屏幕</b>。",
      pc: "💻 电脑 (Windows / Mac)：下载文件后直接双击用 Chrome 或 Edge 浏览器打开（支持完全离线使用）。"
    },
    th: {
      tab: "📲 ติดตั้ง & รหัสเครื่อง",
      idTitle: "🆔 รหัสเครื่องของคุณ (ส่งรหัสนี้เพื่อรับคีย์ PRO)",
      copy: "📋 คัดลอกรหัสเครื่อง",
      copied: "✅ คัดลอกรหัสเครื่องแล้ว!",
      stepTitle: "📲 วิธีเปิดแอปและสร้างไอคอนบนหน้าจอหลัก",
      android: "🤖 Android: ดาวน์โหลดไฟล์ HTML → เปิดแอป <b>ไฟล์ส่วนตัว (My Files)</b> → เข้า <b>ดาวน์โหลด</b> → แตะเปิดด้วย Chrome <b>(สร้างไอคอน: กดค้างที่ไฟล์ใน My Files → กด (⋮) → เพิ่มลงในหน้าจอหลัก)</b>",
      ios: "🍎 iPhone: แตะไฟล์ → กดแชร์ → <b>บันทึกไปยังแอปไฟล์</b> → เปิดแอปไฟล์ <b>(สร้างไอคอน: เปิดแอป คำสั่งลัด (Shortcuts) → กด (+) → เปิดไฟล์ → แชร์ → เพิ่มไปยังหน้าจอโฮม)</b>",
      pc: "💻 คอมพิวเตอร์: ดาวน์โหลดไฟล์แล้วดับเบิลคลิกเปิดใน Chrome หรือ Edge ได้ทันที"
    },
    id: {
      tab: "📲 Pasang & ID Perangkat",
      idTitle: "🆔 ID PERANGKAT ANDA (Kirim ID ini untuk Kunci PRO)",
      copy: "📋 Salin ID Perangkat",
      copied: "✅ ID Perangkat Disalin!",
      stepTitle: "📲 Cara Membuka & Menambahkan Ikon ke Layar Utama",
      android: "🤖 Android: Unduh file HTML → Buka <b>File Saya (My Files)</b> → <b>Unduhan</b> → Buka dengan Chrome <b>(Ikon layar utama: tekan lama file di My Files → ketuk (⋮) → Tambahkan ke layar Utama)</b>",
      ios: "🍎 iPhone: Ketuk file → Bagikan → <b>Simpan ke File</b> → Buka aplikasi File <b>(Ikon layar utama: buka aplikasi Pintasan/Shortcuts → (+) → Buka File → Bagikan → Tambah ke Layar Utama)</b>",
      pc: "💻 PC (Windows/Mac): Unduh file dan klik dua kali untuk membuka di Chrome atau Edge."
    },
    ru: {
      tab: "📲 Установка и ID",
      idTitle: "🆔 ID ВАШЕГО УСТРОЙСТВА (Отправьте для ключа PRO)",
      copy: "📋 Копировать ID",
      copied: "✅ ID скопирован!",
      stepTitle: "📲 Как открыть и добавить ярлык на главный экран",
      android: "🤖 Android: Скачайте HTML → Откройте <b>Мои файлы</b> → <b>Загрузки</b> → Откройте в Chrome <b>(Ярлык: удерживайте файл в Моих файлах → (⋮) → Добавить на гл. экран)</b>",
      ios: "🍎 iPhone: Нажмите на файл → Поделиться → <b>Сохранить в Файлы</b> <b>(Ярлык: откройте приложение Команды/Shortcuts → (+) → Открыть файл → Поделиться → На экран «Домой»)</b>",
      pc: "💻 ПК: Скачайте файл и откройте двойным щелчком в Chrome или Edge."
    }
  };
  Object.assign(GUIDE_13, {
    uz: { tab: "📲 Oʻrnatish va ID", idTitle: "🆔 QURILMA ID RAQAMINGIZ (PRO kalit uchun yuboring)", copy: "📋 ID nusxalash", copied: "✅ Qurilma ID nusxalandi!", stepTitle: "📲 Ochish va asosiy ekranga belgi qoʻshish", android: "🤖 Android: HTML faylni yuklang → <b>Mening fayllarim (My Files)</b> → <b>Yuklanmalar</b> → Chrome orqali oching (Belgi uchun: faylni bosib turing → (⋮) → Asosiy ekranga qoʻshish).", ios: "🍎 iPhone: Faylni bosing → Ulashish → <b>Fayllarga saqlash</b> (Belgi uchun: <b>Shortcuts</b> ilovasini oching → (+) → Open File → Ulashish → Add to Home Screen).", pc: "💻 Kompyuter: Faylni yuklab oling va Chrome yoki Edge orqali oching." },
    ne: { tab: "📲 इन्स्टल र डिभाइस ID", idTitle: "🆔 तपाईंको डिभाइस ID (PRO की को लागि पठाउनुहोस्)", copy: "📋 ID कपी गर्नुहोस्", copied: "✅ डिभाइस ID कपी भयो!", stepTitle: "📲 एप खोल्ने र होम स्क्रिनमा आइकन राख्ने तरिका", android: "🤖 Android: HTML फाइल डाउनलोड गर्नुहोस् → <b>My Files</b> → <b>Downloads</b> → Chrome बाट खोल्नुहोस् (आइकनको लागि: My Files मा फाइल थिचिराख्नुहोस् → (⋮) → Add to Home screen)।", ios: "🍎 iPhone: फाइलमा थिच्नुहोस् → Share → <b>Save to Files</b> (आइकनको लागि: <b>Shortcuts</b> एप खोल्नुहोस् → (+) → Open File → Share → Add to Home Screen)।", pc: "💻 कम्प्युटर: फाइल डाउनलोड गरी Chrome वा Edge मा डबल-क्लिक गरेर खोल्नुहोस्।" },
    km: { tab: "📲 ដំឡើង & លេខកូដម៉ាស៊ីន", idTitle: "🆔 លេខកូដឧបករណ៍របស់អ្នក (ផ្ញើកូដនេះដើម្បីទទួល Key PRO)", copy: "📋 ចម្លងលេខកូដ", copied: "✅ បានចម្លងលេខកូដ!", stepTitle: "📲 របៀបបើក និងបង្កើតរូបតំណាងលើអេក្រង់ដើម", android: "🤖 Android: ទាញយក HTML → បើក <b>My Files</b> → <b>Downloads</b> → បើកដោយ Chrome (បង្កើតរូបតំណាង៖ ចុចសង្កត់លើឯកសារក្នុង My Files → (⋮) → Add to Home screen)។", ios: "🍎 iPhone: ចុចលើឯកសារ → Share → <b>Save to Files</b> (បង្កើតរូបតំណាង៖ បើកកម្មវិធី <b>Shortcuts</b> → (+) → Open File → Share → Add to Home Screen)។", pc: "💻 កុំព្យូទ័រ: ទាញយកឯកសារ ហើយចុចពីរដងដើម្បីបើកក្នុង Chrome ឬ Edge។" },
    mn: { tab: "📲 Суулгах & Төхөөрөмжийн ID", idTitle: "🆔 ТАНЫ ТӨХӨӨРӨМЖИЙН ID (PRO түлхүүр авахдаа илгээнэ үү)", copy: "📋 ID хуулах", copied: "✅ Төхөөрөмжийн ID хуулагдлаа!", stepTitle: "📲 Нээх ба дэлгэц дээр дүрс нэмэх заавар", android: "🤖 Android: HTML татах → <b>My Files</b> → <b>Downloads</b> → Chrome-оор нээх (Дүрс нэмэх: My Files дотор файл дээр удаан дарж → (⋮) → Add to Home screen).", ios: "🍎 iPhone: Файл дээр дарах → Share → <b>Save to Files</b> (Дүрс нэмэх: <b>Shortcuts</b> апп → (+) → Open File → Share → Add to Home Screen).", pc: "💻 Компьютер: Файлыг татаж Chrome эсвэл Edge дээр шууд нээнэ үү." },
    my: { tab: "📲 ထည့်သွင်းနည်း & စက်ကုဒ်", idTitle: "🆔 သင့်စက်၏ ID နံပါတ် (PRO ကုဒ်ယူရန် ဤကုဒ်ကိုပို့ပါ)", copy: "📋 စက်ကုဒ် ကူးယူရန်", copied: "✅ စက်ကုဒ် ကူးယူပြီးပါပြီ!", stepTitle: "📲 ဖွင့်နည်းနှင့် ဖုန်းမျက်နှာပြင်ပေါ်သို့ အိုင်ကွန်ထည့်နည်း", android: "🤖 Android: HTML ဖိုင်ဒေါင်းလုဒ်ဆွဲပါ → <b>My Files</b> → <b>Downloads</b> → Chrome ဖြင့်ဖွင့်ပါ (အိုင်ကွန်ထည့်ရန်: My Files ထဲတွင် ဖိုင်ကိုဖိထားပါ → (⋮) → Add to Home screen)။", ios: "🍎 iPhone: ဖိုင်ကိုနှိပ်ပါ → Share → <b>Save to Files</b> (အိုင်ကွန်ထည့်ရန်: <b>Shortcuts</b> အက်ပ်ဖွင့်ပါ → (+) → Open File → Share → Add to Home Screen)။", pc: "💻 ကွန်ပျူတာ: ဖိုင်ကိုဒေါင်းလုဒ်ဆွဲပြီး Chrome သို့မဟုတ် Edge ဖြင့် နှစ်ချက်နှိပ်ဖွင့်ပါ။" },
    tl: { tab: "📲 Install & Device ID", idTitle: "🆔 IYONG DEVICE ID (Ipadala ito para makuha ang PRO Key)", copy: "📋 Kopyahin ang ID", copied: "✅ Nakopya na ang Device ID!", stepTitle: "📲 Paano Buksan at Ilagay ang Icon sa Home Screen", android: "🤖 Android: I-download ang HTML → Buksan ang <b>My Files</b> → <b>Downloads</b> → Buksan sa Chrome (Para sa icon: pindutin nang matagal ang file sa My Files → (⋮) → Add to Home screen).", ios: "🍎 iPhone: Pindutin ang file → Share → <b>Save to Files</b> (Para sa icon: buksan ang <b>Shortcuts</b> app → (+) → Open File → Share → Add to Home Screen).", pc: "💻 PC: I-download ang file at i-double click para buksan sa Chrome o Edge." },
    lo: { tab: "📲 ຕິດຕັ້ງ & ລະຫັດເຄື່ອງ", idTitle: "🆔 ລະຫັດເຄື່ອງຂອງທ່ານ (ສົ່ງລະຫັດນີ້ເພື່ອຮັບ Key PRO)", copy: "📋 ຄັດລອກລະຫັດເຄື່ອງ", copied: "✅ ຄັດລອກລະຫັດເຄື່ອງແລ້ວ!", stepTitle: "📲 ວິທີເປີດ ແລະ ສ້າງໄອຄອນລົງໜ້າຈໍຫຼັກ", android: "🤖 Android: ດາວໂຫຼດ HTML → ເປີດ <b>My Files</b> → <b>Downloads</b> → ເປີດດ້ວຍ Chrome (ສ້າງໄອຄອນ: ກົດຄ້າງໄຟລ໌ໃນ My Files → (⋮) → Add to Home screen).", ios: "🍎 iPhone: ກົດໄຟລ໌ → Share → <b>Save to Files</b> (ສ້າງໄອຄອນ: ເປີດແອັບ <b>Shortcuts</b> → (+) → Open File → Share → Add to Home Screen).", pc: "💻 ຄອມພິວເຕີ: ດາວໂຫຼດໄຟລ໌ແລ້ວດັບເບິ້ນຄລິກເປີດໃນ Chrome ຫຼື Edge." }
  });
  function renderGuidePanelContent() {
    var p = document.getElementById("panel-guide-id");
    if (!p) return;
    var devId = getOrCreateDeviceId();
    var curG = GUIDE_13[getLang()] || GUIDE_13.en;
    var proOk = isProActivated();
    p.innerHTML =
      '<section class="card" style="border:2px solid #2563eb;background:#eff6ff;text-align:center;">' +
      '<h3 style="margin-top:0;color:#1e3a8a;">' + curG.idTitle + '</h3>' +
      '<div style="font-size:24px;font-weight:900;letter-spacing:2px;color:#0f172a;background:#fff;border:2px dashed #3b82f6;border-radius:10px;padding:12px 18px;display:inline-block;margin:6px 0 12px;">' + devId + '</div><br/>' +
      '<button type="button" class="btn btn-primary" id="btn-copy-dev-id">' + curG.copy + '</button>' +
      (proOk ? '<div style="margin-top:10px;color:#15803d;font-weight:700;">✅ PRO LIFETIME ACTIVATED</div>' : '') +
      '</sec' + 'tion>' +
      '<section class="card">' +
      '<h3 style="margin-top:0;color:#0f172a;">' + curG.stepTitle + '</h3>' +
      '<div style="padding:10px 12px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;margin-bottom:10px;font-size:14px;line-height:1.55;">' + curG.android + '</div>' +
      '<div style="padding:10px 12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;margin-bottom:10px;font-size:14px;line-height:1.55;">' + curG.ios + '</div>' +
      '<div style="padding:10px 12px;background:#fffbeb;border:1px solid #fde68a;border-radius:8px;font-size:14px;line-height:1.55;">' + curG.pc + '</div>' +
      '</sec' + 'tion>';
    var cpBtn = p.querySelector("#btn-copy-dev-id");
    if (cpBtn) {
      cpBtn.onclick = function () {
        var ta = document.createElement("textarea");
        ta.value = devId;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        ta.setSelectionRange(0, 99999);
        try { document.execCommand("copy"); } catch (e) {}
        ta.remove();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(devId).catch(function () {});
        }
        alert(curG.copied + " (" + devId + ")");
      };

      if (!p.querySelector("#btn-admin-reset-24h")) {
        var rstBtn = document.createElement("button");
        rstBtn.type = "button";
        rstBtn.id = "btn-admin-reset-24h";
        rstBtn.className = "btn btn-sm btn-outline";
        rstBtn.style.cssText = "margin-top:8px;margin-left:6px;border-color:#d97706;color:#b45309;font-weight:700;cursor:pointer;touch-action:manipulation;";
        rstBtn.textContent = "🔄 Reset 24h (Admin)";
        rstBtn.onclick = function (e) {
          e.preventDefault();
          triggerAdminResetPrompt();
        };
        rstBtn.ontouchend = function (e) {
          e.preventDefault();
          triggerAdminResetPrompt();
        };
        cpBtn.parentElement.insertBefore(rstBtn, cpBtn.nextSibling);
      }

      if (!proOk && !p.querySelector("#direct-pro-box")) {
        var box = document.createElement("div");
        box.id = "direct-pro-box";
        box.style.cssText = "margin-top:14px;padding-top:12px;border-top:1px dashed #93c5fd;";
        box.innerHTML =
          '<div style="font-size:13px;font-weight:700;color:#1e3a8a;margin-bottom:6px;">🔓 Nhập Mã Kích Hoạt PRO (PRO-XXXXX-XXXXX):</div>' +
          '<input type="text" id="direct-pro-input" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" placeholder="PRO-XXXXX-XXXXX" style="width:100%;max-width:260px;padding:9px 10px;font-size:16px;font-weight:700;text-align:center;border:1.5px solid #2563eb;border-radius:8px;text-transform:uppercase;-webkit-user-select:text;user-select:text;" />' +
          '<br/><button type="button" id="direct-pro-btn" class="btn btn-sm" style="margin-top:8px;background:#16a34a;color:#fff;border:none;font-weight:800;padding:8px 16px;cursor:pointer;touch-action:manipulation;">✅ Kích Hoạt PRO Trọn Đời</button>';
        cpBtn.parentElement.appendChild(box);

        var pInp = box.querySelector("#direct-pro-input");
        var pBtn = box.querySelector("#direct-pro-btn");

        function activateProNow() {
          var val = (pInp.value || "").trim().toUpperCase().replace(/\s+/g, "");
          if (!val) {
            alert("Vui lòng dán mã PRO-XXXXX-XXXXX!");
            return;
          }
          localStorage.setItem("kiip_device_id_v1", devId);
          localStorage.setItem("kiip_pro_license_v1", val);
          if (isProActivated()) {
            alert("🎉 Kích hoạt PRO trọn đời thành công!");
            window.location.href = window.location.pathname + "?pro=" + Date.now();
          } else {
            localStorage.removeItem("kiip_pro_license_v1");
            alert("❌ Mã Key không khớp với Mã Thiết Bị (" + devId + "). Vui lòng kiểm tra lại!");
          }
        }

        pBtn.onclick = function (e) { e.preventDefault(); activateProNow(); };
        pBtn.ontouchend = function (e) { e.preventDefault(); activateProNow(); };
      }
    }
  }

  function ensureGuideAndDeviceTab() {
    getOrCreateDeviceId();
    var firstTab = document.querySelector(".tab-btn");
    var cbtPanel = document.getElementById("panel-cbt");
    if (!firstTab || !firstTab.parentElement || !cbtPanel || !cbtPanel.parentElement) return;

    var curG = GUIDE_13[getLang()] || GUIDE_13.en;
    var tabBtn = document.getElementById("tab-btn-guide-id");
    if (!tabBtn) {
      tabBtn = document.createElement("button");
      tabBtn.type = "button";
      tabBtn.id = "tab-btn-guide-id";
      tabBtn.className = firstTab.className.replace(/\bactive\b/g, "").trim();
      tabBtn.setAttribute("data-tab", "panel-guide-id");
      firstTab.parentElement.appendChild(tabBtn);
    }
    if (tabBtn.textContent !== curG.tab) tabBtn.textContent = curG.tab;

    var panel = document.getElementById("panel-guide-id");
    if (!panel) {
      panel = document.createElement("div");
      panel.id = "panel-guide-id";
      panel.className = cbtPanel.className.replace(/\bactive\b/g, "").trim();
      panel.style.display = "none";
      cbtPanel.parentElement.appendChild(panel);
    }
  }

  document.addEventListener("click", function (e) {
    var clickedTab = e.target && e.target.closest ? e.target.closest(".tab-btn") : null;
    if (!clickedTab) return;
    var guidePanel = document.getElementById("panel-guide-id");
    var guideBtn = document.getElementById("tab-btn-guide-id");
    if (!guidePanel || !guideBtn) return;

    if (clickedTab.id === "tab-btn-guide-id") {
      e.preventDefault();
      e.stopImmediatePropagation();
      document.querySelectorAll(".tab-btn").forEach(function (b) { b.classList.remove("active"); });
      document.querySelectorAll('[id^="panel-"]').forEach(function (p) {
        p.classList.remove("active");
        p.style.display = "none";
      });
      guideBtn.classList.add("active");
      guidePanel.classList.add("active");
      guidePanel.style.display = "block";
      renderGuidePanelContent();
    } else {
      guideBtn.classList.remove("active");
      guidePanel.classList.remove("active");
      guidePanel.style.display = "none";
      document.querySelectorAll('[id^="panel-"]').forEach(function (p) {
        if (p.id !== "panel-guide-id") p.style.display = "";
      });
    }
  }, true);
  var SAVE_BTN_13 = {
    vi: "💾 Lưu App về máy",
    en: "💾 Save App File",
    zh: "💾 保存应用文件",
    th: "💾 บันทึกแอปลงเครื่อง",
    id: "💾 Simpan File App",
    ru: "💾 Скачать файл",
    uz: "💾 Ilovani saqlash",
    ne: "💾 एप सेभ गर्नुहोस्",
    km: "💾 រក្សាទុកកម្មវិធី",
    mn: "💾 Апп татах",
    my: "💾 အက်ပ်သိမ်းရန်",
    tl: "💾 I-save ang App",
    lo: "💾 ບັນທຶກແອັບລົງເຄື່ອງ"
  };

  function downloadCurrentAppHtml() {
    var htmlContent = "<!DOCTYPE html>\n" + document.documentElement.outerHTML;
    var blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
    var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    if (isIOS) {
      var file = new File([blob], "KOREAN_TEST_PRO_V2.html", { type: "text/html" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: "KOREAN TEST PRO V2" }).catch(function () {});
        return;
      }
      alert("📲 Trên iPhone trong Messenger/Zalo:\nHãy bấm biểu tượng Chia sẻ (mũi tên lên ↑) hoặc dấu 3 chấm (•••) ở góc màn hình → chọn 'Lưu vào Tệp (Save to Files)' hoặc 'Mở bằng trình duyệt' nhé!");
      return;
    }

    try {
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "KOREAN_TEST_PRO_V2.html";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        URL.revokeObjectURL(url);
        a.remove();
      }, 1500);
    } catch (err) {
      var gBtn = document.getElementById("tab-btn-guide-id");
      if (gBtn) gBtn.click();
    }
  }

  function ensureSaveAppButton() {
    var hdr = document.querySelector(".header-controls");
    if (!hdr) return;
    var btn = document.getElementById("btn-save-offline-app");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "btn-save-offline-app";
      btn.className = "btn btn-sm";
      btn.style.cssText = "background:#10b981;color:#fff;border:none;font-weight:700;";
      btn.onclick = downloadCurrentAppHtml;
      hdr.appendChild(btn);
    }
    var label = SAVE_BTN_13[getLang()] || SAVE_BTN_13.en;
    if (btn.textContent !== label) btn.textContent = label;
  }

  document.addEventListener("click", function (e) {
    var clicked = e.target && e.target.closest ? e.target.closest("#tab-btn-guide-id") : null;
    if (clicked) {
      setTimeout(function () {
        var gp = document.getElementById("panel-guide-id");
        if (gp && gp.scrollIntoView) gp.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  }, false);
  function setupAntiCaptureShield() {
    if (document.getElementById("kiip-anti-capture-style")) return;

    var st = document.createElement("style");
    st.id = "kiip-anti-capture-style";
    st.textContent =
      "body, .card, .q-text, .opt-btn { -webkit-user-select: none !important; user-select: none !important; -webkit-touch-callout: none !important; }" +
      "input, textarea, select { -webkit-user-select: text !important; user-select: text !important; }" +
      "@media print { body * { display: none !important; } body::after { content: '⚠️ BẢN QUYỀN KOREAN TEST PRO - CẤM IN ẤN & SAO CHÉP'; display: block; text-align: center; font-size: 22px; margin-top: 40vh; color: #b91c1c; font-weight: bold; } }";
    document.head.appendChild(st);

    var shield = document.createElement("div");
    shield.id = "kiip-privacy-shield";
    shield.style.cssText = "position:fixed;inset:0;z-index:999999;background:#0f172a;color:#f8fafc;display:none;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;";
    shield.innerHTML =
      '<div style="font-size:42px;margin-bottom:12px;">🛡️</div>' +
      '<div style="font-size:18px;font-weight:800;color:#fbbf24;margin-bottom:8px;">BẢO VỆ BẢN QUYỀN NỘI DUNG</div>' +
      '<div style="font-size:14px;color:#cbd5e1;max-width:340px;">Nội dung đề thi tạm ẩn khi chuyển ứng dụng hoặc chụp màn hình. Chạm vào màn hình để tiếp tục ôn luyện!</div>';
    document.body.appendChild(shield);

    function showShield(autoHideMs) {
      shield.style.display = "flex";
      if (autoHideMs) {
        setTimeout(function () {
          if (!document.hidden) shield.style.display = "none";
        }, autoHideMs);
      }
    }

    shield.addEventListener("click", function () {
      shield.style.display = "none";
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) showShield(0);
    });

    window.addEventListener("blur", function () {
      if (document.getElementById("admin-reset-modal-ios")) return;
      showShield(1800);
    });

    document.addEventListener("keyup", function (e) {
      if (e.key === "PrintScreen" || e.code === "PrintScreen") {
        showShield(2500);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText("⚠️ Nội dung được bảo vệ bản quyền bởi KOREAN TEST PRO.").catch(function () {});
        }
      }
    }, true);

    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && (e.key === "p" || e.key === "P" || e.key === "s" || e.key === "S" || e.key === "u" || e.key === "U")) {
        e.preventDefault();
        showShield(1500);
      }
      if (e.metaKey && e.shiftKey && (e.key === "s" || e.key === "S" || e.key === "3" || e.key === "4" || e.key === "5")) {
        showShield(2500);
      }
    }, true);

    document.addEventListener("contextmenu", function (e) {
      if (e.target && e.target.tagName !== "INPUT" && e.target.tagName !== "TEXTAREA") e.preventDefault();
    }, true);

    var wm = document.createElement("div");
    wm.id = "kiip-dynamic-watermark";
    document.body.appendChild(wm);

    function refreshWatermark() {
      var isMobile = window.innerWidth <= 768;
      var devId = getOrCreateDeviceId();
      var now = new Date();
      var stamp = devId + " • " + now.getHours().toString().padStart(2, "0") + ":" + now.getMinutes().toString().padStart(2, "0");
      var modeKey = (isMobile ? "M:" : "D:") + stamp;

      if (wm.getAttribute("data-stamp") === modeKey) return;
      wm.setAttribute("data-stamp", modeKey);

      if (isMobile) {
        wm.style.cssText = "position:fixed;inset:0;z-index:99998;pointer-events:none;overflow:hidden;opacity:0.065;display:flex;flex-direction:column;justify-content:space-evenly;align-items:center;transform:rotate(-20deg);";
        wm.innerHTML =
          '<span style="font-size:12px;font-weight:700;color:#0f172a;white-space:nowrap;">' + stamp + '</span>' +
          '<span style="font-size:12px;font-weight:700;color:#0f172a;white-space:nowrap;">' + stamp + '</span>';
      } else {
        wm.style.cssText = "position:fixed;inset:0;z-index:99998;pointer-events:none;overflow:hidden;opacity:0.13;display:flex;flex-wrap:wrap;align-content:space-around;justify-content:space-around;transform:rotate(-24deg) scale(1.25);";
        var html = "";
        for (var i = 0; i < 18; i++) {
          html += '<span style="font-size:13px;font-weight:900;color:#0f172a;padding:18px 22px;white-space:nowrap;">' + stamp + '</span>';
        }
        wm.innerHTML = html;
      }
    }
    refreshWatermark();
    setInterval(refreshWatermark, 15000);
  }

  setInterval(function () {
    enforceFreemiumRules();
    ensureGuideAndDeviceTab();
    ensureSaveAppButton();
    setupAntiCaptureShield();
  }, 350);
})();
