(function () {
  "use strict";

  var PRO_LABELS = {
    vi: { sub: "Công cụ tự học tiếng Hàn, luyện tập mô phỏng & Cẩm nang đời sống xã hội tại Hàn Quốc (Tài liệu tự biên soạn độc lập • Tôn trọng bản quyền)", pro: "🔓 Mở khóa PRO (10.000₩)", active: "👑 PRO Đã Kích Hoạt" },
    en: { sub: "Independent Korean Study, Mock Practice & Social Life Guide for Foreigners in Korea (Self-Authored Content • Copyright Compliant)", pro: "🔓 Unlock PRO (10,000₩)", active: "👑 PRO Activated" },
    zh: { sub: "在韩外国人韩语自学、模拟练习与社会生活指南工具（独立原创资料 • 尊重版权）", pro: "🔓 解锁PRO版 (10,000₩)", active: "👑 PRO已激活" },
    th: { sub: "เครื่องมือฝึกภาษาเกาหลีด้วยตนเอง แบบฝึกหัดจำลอง และคู่มือการใช้ชีวิตในเกาหลี (เนื้อหาเรียบเรียงอิสระ • เคารพลิขสิทธิ์)", pro: "🔓 ปลดล็อก PRO (10,000₩)", active: "👑 เปิดใช้งาน PRO แล้ว" },
    id: { sub: "Alat Belajar Mandiri Bahasa Korea, Latihan Simulasi & Panduan Kehidupan Sosial di Korea (Materi Mandiri • Patuh Hak Cipta)", pro: "🔓 Buka PRO (10.000₩)", active: "👑 PRO Aktif" },
    ru: { sub: "Независимый самоучитель корейского языка, тренировочные тесты и гид по жизни в Корее (Авторские материалы • Соблюдение авторских прав)", pro: "🔓 Активировать PRO (10,000₩)", active: "👑 PRO Активирован" },
    uz: { sub: "Koreyada yashovchi chet elliklar uchun mustaqil koreys tili, mashq testlari va ijtimoiy hayot qoʻllanmasi (Mustaqil tuzilgan)", pro: "🔓 PRO ochish (10,000₩)", active: "👑 PRO Faollashtirilgan" },
    ne: { sub: "कोरियामा विदेशीहरूका लागि स्वतन्त्र कोरियाली भाषा, अभ्यास र सामाजिक जीवन गाइड (स्वतन्त्र रूपले तयार पारिएको)", pro: "🔓 PRO खोल्नुहोस् (10,000₩)", active: "👑 PRO सक्रिय छ" },
    km: { sub: "កម្មវិធីស្វ័យសិក្សាភាសាកូរ៉េ លំហាត់សាកល្បង និងមគ្គុទ្ទេសក៍ជីវិតសង្គមនៅកូរ៉េ (រៀបរៀងដោយឯករាជ្យ)", pro: "🔓 ដោះសោ PRO (10,000₩)", active: "👑 PRO បានដំណើរការ" },
    mn: { sub: "Солонгос дахь гадаадын иргэдэд зориулсан бие даан суралцах, дадлага тест ба нийгмийн амьдралын гарын авлага", pro: "🔓 PRO нээх (10,000₩)", active: "👑 PRO Идэвхжсэн" },
    my: { sub: "ကိုရီးယားရှိ နိုင်ငံခြားသားများအတွက် ကိုရီးယားဘာသာ ကိုယ်တိုင်လေ့လာရေးနှင့် လူမှုဘဝလမ်းညွှန် (သီးခြားပြုစုထားသည်)", pro: "🔓 PRO ဖွင့်ရန် (10,000₩)", active: "👑 PRO ဖွင့်ပြီးပါပြီ" },
    tl: { sub: "Independent Korean Self-Study, Mock Practice & Social Life Guide in Korea (Self-Authored Content)", pro: "🔓 I-unlock ang PRO (10,000₩)", active: "👑 PRO Activated" },
    lo: { sub: "ເຄື່ອງມືຮຽນພາສາເກົາຫຼີດ້ວຍຕົນເອງ, ບົດຝຶກຫັດຈຳລອງ ແລະ ຄູ່ມືຊີວິດສັງຄົມໃນເກົາຫຼີ (ຮຽບຮຽງອິດສະຫຼະ)", pro: "🔓 ປົດລັອກ PRO (10,000₩)", active: "👑 PRO ເປີດໃຊ້ງານແລ້ວ" }
  };

  function polishHeaderLang() {
    var sel = document.getElementById("lang-select");
    var code = (sel && sel.value) || localStorage.getItem("kiip_v2_lang") || "vi";
    var pack = PRO_LABELS[code] || PRO_LABELS.en;
    var subEl = document.querySelector(".brand-sub");
    if (subEl) subEl.textContent = pack.sub;
    var licBtn = document.getElementById("btn-license");
    if (licBtn) {
      var isActivated = (localStorage.getItem("kiip_pro_license_v1") || "").trim() !== "";
      licBtn.textContent = isActivated ? pack.active : pack.pro;
    }
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", polishHeaderLang);
  } else {
    polishHeaderLang();
  }
  setInterval(function () {
    var sel = document.getElementById("lang-select");
    if (sel && !sel._i18nPolished) {
      sel._i18nPolished = true;
      sel.addEventListener("change", polishHeaderLang);
    }
  }, 400);
})();
