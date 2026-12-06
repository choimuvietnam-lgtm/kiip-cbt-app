(function () {
  "use strict";
  if (!window.KIIP_CORE || !window.KIIP_CORE.questions) return;

  // Đường dẫn Firebase Realtime DB chính thức của KOREAN TEST PRO:
  var OTA_ENDPOINT = "https://firebasedatabase.app";
  var STORE_KEY = "kiip_v2_ota_bank_v2";
  var VER_KEY = "kiip_v2_ota_ver_v2";

  var MSG_13 = {
    vi: { btn: "🔄 Cập nhật đề", ask: "📶 Bạn có thể đang dùng mạng di động (4G/5G). Tải gói câu hỏi mới có thể phát sinh phí Internet. Cho phép tải ngay?", ok: "✅ Đã cập nhật {n} câu hỏi KIIP mới nhất!", latest: "ℹ️ Bạn đang sử dụng bộ đề mới nhất rồi!", err: "⚠️ Không thể kết nối máy chủ cập nhật. Vui lòng thử lại sau!", off: "📴 Thiết bị đang ngoại tuyến (Offline)." },
    en: { btn: "🔄 Update Exam", ask: "📶 You may be on mobile data (4G/5G). Downloading new questions may incur data charges. Download now?", ok: "✅ Updated {n} latest KIIP questions!", latest: "ℹ️ You already have the latest exam bank!", err: "⚠️ Cannot reach update server. Please try again later!", off: "📴 Device is currently offline." },
    zh: { btn: "🔄 更新题库", ask: "📶 您可能正在使用移动数据(4G/5G)，下载新题库可能产生流量费用。是否立即下载？", ok: "✅ 已更新 {n} 道最新KIIP题目！", latest: "ℹ️ 当前已是最新题库！", err: "⚠️ 无法连接更新服务器，请稍后再试！", off: "📴 设备处于离线状态。" },
    th: { btn: "🔄 อัปเดตข้อสอบ", ask: "📶 คุณอาจกำลังใช้เน็ตมือถือ (4G/5G) การดาวน์โหลดอาจมีค่าบริการอินเทอร์เน็ต ต้องการดาวน์โหลดทันทีหรือไม่?", ok: "✅ อัปเดตข้อสอบ KIIP ใหม่ {n} ข้อแล้ว!", latest: "ℹ️ คุณใช้คลังข้อสอบล่าสุดอยู่แล้ว!", err: "⚠️ ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์อัปเดตได้!", off: "📴 อุปกรณ์ออฟไลน์อยู่" },
    id: { btn: "🔄 Perbarui Soal", ask: "📶 Anda mungkin menggunakan data seluler (4G/5G). Mengunduh soal baru dapat dikenakan biaya data. Unduh sekarang?", ok: "✅ Memperbarui {n} soal KIIP terbaru!", latest: "ℹ️ Anda sudah menggunakan bank soal terbaru!", err: "⚠️ Gagal terhubung ke server pembaruan!", off: "📴 Perangkat sedang offline." },
    ru: { btn: "🔄 Обновить базу", ask: "📶 Возможно, используется мобильная сеть (4G/5G). Загрузка может повлечь расходы за трафик. Скачать сейчас?", ok: "✅ Обновлено {n} новых вопросов KIIP!", latest: "ℹ️ У вас уже установлена последняя версия базы!", err: "⚠️ Не удалось подключиться к серверу обновлений!", off: "📴 Нет подключения к сети." },
    uz: { btn: "🔄 Testni yangilash", ask: "📶 Mobil internetdan (4G/5G) foydalanayotgan boʻlishingiz mumkin. Yuklab olish xarajat keltirishi mumkin. Hozir yuklansinmi?", ok: "✅ {n} ta yangi KIIP savoli yangilandi!", latest: "ℹ️ Sizda eng soʻnggi savollar bazasi mavjud!", err: "⚠️ Yangilash serveriga ulanib boʻlmadi!", off: "📴 Qurilma oflayn rejimda." },
    ne: { btn: "🔄 प्रश्न अपडेट", ask: "📶 तपाईं मोबाइल डाटा (4G/5G) प्रयोग गर्दै हुनुहुन्छ। डाउनलोड गर्दा शुल्क लाग्न सक्छ। अहिले डाउनलोड गर्ने?", ok: "✅ {n} नयाँ KIIP प्रश्नहरू अपडेट भयो!", latest: "ℹ️ तपाईंसँग पहिले नै नवीनतम प्रश्न बैंक छ!", err: "⚠️ अपडेट सर्भरमा जडान हुन सकेन!", off: "📴 उपकरण अफलाइन छ।" },
    km: { btn: "🔄 ធ្វើបច្ចុប្បន្នភាព", ask: "📶 អ្នកប្រហែលជាកំពុងប្រើអ៊ីនធឺណិតទូរស័ព្ទ (4G/5G) ការទាញយកអាចអស់ថ្លៃសេវា។ ទាញយកឥឡូវនេះឬ?", ok: "✅ បានធ្វើបច្ចុប្បន្នភាពសំណួរថ្មីចំនួន {n}!", latest: "ℹ️ អ្នកមានវិញ្ញាសាថ្មីបំផុតរួចហើយ!", err: "⚠️ មិនអាចភ្ជាប់ទៅម៉ាស៊ីនមេបានទេ!", off: "📴 ឧបករណ៍កំពុងគ្មានអ៊ីនធឺណិត។" },
    mn: { btn: "🔄 Шинэчлэх", ask: "📶 Та гар утасны дата (4G/5G) ашиглаж байж магадгүй. Татахад төлбөр гарч болзошгүй. Одоо татах уу?", ok: "✅ {n} шинэ KIIP асуулт шинэчлэгдлээ!", latest: "ℹ️ Танд хамгийн сүүлийн үеийн сан байна!", err: "⚠️ Шинэчлэх сервертэй холбогдож чадсангүй!", off: "📴 Интернэт холболтгүй байна." },
    my: { btn: "🔄 မေးခွန်းအသစ်ယူရန်", ask: "📶 မိုဘိုင်းဒေတာ (4G/5G) အသုံးပြုနေနိုင်ပါသည်။ ဒေါင်းလုဒ်ဆွဲပါက အင်တာနက်ခ ကျသင့်နိုင်ပါသည်။ ယခု ဒေါင်းလုဒ်ဆွဲမလား?", ok: "✅ KIIP မေးခွန်းအသစ် {n} ပုဒ် အပ်ဒိတ်လုပ်ပြီးပါပြီ!", latest: "ℹ️ နောက်ဆုံးပေါ် မေးခွန်းဘဏ် ရှိပြီးသားဖြစ်ပါသည်!", err: "⚠️ အပ်ဒိတ်ဆာဗာသို့ ချိတ်ဆက်၍မရပါ!", off: "📴 အင်တာနက် ချိတ်ဆက်ထားခြင်း မရှိပါ။" },
    tl: { btn: "🔄 I-update", ask: "📶 Maaaring gumagamit ka ng mobile data (4G/5G). Maaaring may bayad sa data ang pag-download. I-download na ba?", ok: "✅ Na-update ang {n} pinakabagong KIIP questions!", latest: "ℹ️ Nasa iyo na ang pinakabagong exam bank!", err: "⚠️ Hindi makakonekta sa update server!", off: "📴 Kasalukuyang offline ang device." },
    lo: { btn: "🔄 ອັບເດດຂໍ້ສອບ", ask: "📶 ທ່ານອາດກຳລັງໃຊ້ເນັດມືຖື (4G/5G) ການດາວໂຫຼດອາດມີຄ່າບໍລິການອິນເຕີເນັດ. ຕ້ອງການດາວໂຫຼດເລີຍບໍ່?", ok: "✅ ອັບເດດຂໍ້ສອບ KIIP ໃໝ່ {n} ຂໍ້ແລ້ວ!", latest: "ℹ️ ທ່ານມີຄັງຂໍ້ສອບຫຼ້າສຸດຢູ່ແລ້ວ!", err: "⚠️ ບໍ່ສາມາດເຊື່ອມຕໍ່ເຊີບເວີອັບເດດໄດ້!", off: "📴 ອຸປະກອນກຳລັງອອບລາຍຢູ່." }
  };

  function getMsg() {
    var sel = document.getElementById("lang-select");
    var code = (sel && sel.value) || localStorage.getItem("kiip_v2_lang") || "vi";
    return MSG_13[code] || MSG_13.en;
  }

  function isValidQuestion(item) {
    return item && typeof item === "object" &&
      typeof item.q === "string" && item.q.trim().length >= 5 &&
      Array.isArray(item.opts) && item.opts.length === 4 &&
      item.opts.every(function (o) { return typeof o === "string" && o.trim().length > 0; }) &&
      typeof item.ans === "number" && item.ans >= 0 && item.ans <= 3;
  }

  function applyStoredOta() {
    var addedTotal = 0;
    try {
      var saved = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      Object.keys(saved).forEach(function (lvl) {
        if (!Array.isArray(saved[lvl]) || !window.KIIP_CORE.questions[lvl]) return;
        var exist = {};
        window.KIIP_CORE.questions[lvl].forEach(function (x) { exist[x.q.trim()] = true; });
        var validBatch = saved[lvl].filter(isValidQuestion).slice(0, 100);
        validBatch.reverse().forEach(function (item) {
          var key = item.q.trim();
          if (!exist[key]) {
            window.KIIP_CORE.questions[lvl].unshift(item);
            exist[key] = true;
            addedTotal++;
          }
        });
      });
    } catch (e) {}
    return addedTotal;
  }

  function downloadOtaBank(manual) {
    if (!OTA_ENDPOINT || !/^https?:\/\//i.test(OTA_ENDPOINT.trim())) {
      if (manual) alert(getMsg().err);
      return;
    }
    fetch(OTA_ENDPOINT.trim(), { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (data) {
        if (!data || typeof data !== "object") throw new Error("Invalid JSON");
        var rawStr = JSON.stringify(data);
        var prevStr = localStorage.getItem(VER_KEY) || "";
        localStorage.setItem(STORE_KEY, rawStr);
        localStorage.setItem(VER_KEY, rawStr);
        var count = applyStoredOta();
        if (manual) {
          if (count > 0 || rawStr !== prevStr) alert(getMsg().ok.replace("{n}", count));
          else alert(getMsg().latest);
        }
      })
      .catch(function () {
        if (manual) alert(getMsg().err);
      });
  }

  function checkNetworkAndSync(manual) {
    if (!navigator.onLine) {
      if (manual) alert(getMsg().off);
      return;
    }
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    var netType = conn && (conn.type || conn.effectiveType) ? String(conn.type || conn.effectiveType).toLowerCase() : "";
    var isMobileDevice = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
    var mayBeCellular = (netType === "cellular" || netType === "2g" || netType === "3g" || netType === "4g" || netType === "5g") || (isMobileDevice && !conn);

    if (mayBeCellular) {
      if (!manual) return;
      if (confirm(getMsg().ask)) downloadOtaBank(true);
    } else {
      downloadOtaBank(manual);
    }
  }

  applyStoredOta();
  setTimeout(function () { checkNetworkAndSync(false); }, 1500);

  window.addEventListener("DOMContentLoaded", function () {
    var hdr = document.querySelector(".header-controls");
    if (hdr && !document.getElementById("btn-ota-sync")) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.id = "btn-ota-sync";
      btn.className = "btn btn-sm btn-outline";
      btn.textContent = getMsg().btn;
      btn.onclick = function () { checkNetworkAndSync(true); };
      hdr.insertBefore(btn, hdr.firstChild);
    }
    var sel = document.getElementById("lang-select");
    if (sel) sel.addEventListener("change", function () { var b = document.getElementById("btn-ota-sync"); if (b) b.textContent = getMsg().btn; });
  });
})();
