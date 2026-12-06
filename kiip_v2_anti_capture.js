(function () {
  "use strict";

  var WARN_13 = {
    vi: "🛡️ BẢO VỆ BẢN QUYỀN: Không được phép chụp màn hình, in ấn hoặc sao chép nội dung!",
    en: "🛡️ COPYRIGHT PROTECTION: Screenshots, printing, and copying content are prohibited!",
    zh: "🛡️ 版权保护：禁止截屏、打印或复制本软件内容！",
    th: "🛡️ คุ้มครองลิขสิทธิ์: ห้ามบันทึกภาพหน้าจอ พิมพ์ หรือคัดลอกเนื้อหา!",
    id: "🛡️ PERLINDUNGAN HAK CIPTA: Dilarang mengambil tangkapan layar, mencetak, atau menyalin konten!",
    ru: "🛡️ ЗАЩИТА АВТОРСКИХ ПРАВ: Скриншоты, печать и копирование запрещены!",
    uz: "🛡️ MUALLIFLIK HUQUQI: Ekranni rasmga olish, chop etish va nusxalash taqiqlanadi!",
    ne: "🛡️ प्रतिलिपि अधिकार सुरक्षा: स्क्रिनसट लिन, प्रिन्ट गर्न वा प्रतिलिपि गर्न निषेध छ!",
    km: "🛡️ ការការពារកម្មសិទ្ធិបញ្ញា៖ ហាមថតអេក្រង់ បោះពុម្ព ឬចម្លងខ្លឹមសារ!",
    mn: "🛡️ ЗОХИОГЧИЙН ЭРХ: Дэлгэцийн зураг авах, хэвлэх, хуулахыг хориглоно!",
    my: "🛡️ မူပိုင်ခွင့် ကာကွယ်မှု- ဖန်သားပြင်ဓာတ်ပုံရိုက်ခြင်း၊ ပရင့်ထုတ်ခြင်းနှင့် ကူးယူခြင်း မပြုရ!",
    tl: "🛡️ PROTEKSYON SA COPYRIGHT: Ipinagbabawal ang pag-screenshot, pag-print, at pagkopya!",
    lo: "🛡️ ການປົກປ້ອງລິຂະສິດ: ຫ້າມຖ່າຍພາບໜ້າຈໍ, ພິມ ຫຼື ຄັດລອກເນື້ອຫາ!"
  };

  function getWarn() {
    var sel = document.getElementById("lang-select");
    var code = (sel && sel.value) || localStorage.getItem("kiip_v2_lang") || "vi";
    return WARN_13[code] || WARN_13.en;
  }

  var st = document.createElement("style");
  st.textContent = "body, .card, .passage-box, .opt-btn { -webkit-user-select: none; user-select: none; } textarea, input { -webkit-user-select: text; user-select: text; } @media print { body { display: none !important; } }";
  document.head.appendChild(st);

  var shield = document.createElement("div");
  shield.id = "anti-cap-shield";
  shield.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,0.97);backdrop-filter:blur(20px);color:#f8fafc;z-index:99999;display:none;align-items:center;justify-content:center;text-align:center;padding:20px;font-weight:800;font-size:17px;";
  document.body.appendChild(shield);

  var shieldTimer = null;
  function showShield(autoHideMs) {
    shield.textContent = getWarn();
    shield.style.display = "flex";
    if (shieldTimer) clearTimeout(shieldTimer);
    if (autoHideMs) shieldTimer = setTimeout(hideShield, autoHideMs);
  }
  function hideShield() { shield.style.display = "none"; }

  window.addEventListener("blur", function () { showShield(0); });
  window.addEventListener("focus", hideShield);
  document.addEventListener("visibilitychange", function () { if (document.hidden) showShield(0); else hideShield(); });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Meta" || e.key === "OS" || e.key === "PrintScreen") { showShield(2500); return; }
    if ((e.ctrlKey || e.metaKey) && /^(p|s|c)$/i.test(e.key) && !/^(TEXTAREA|INPUT)$/.test((e.target && e.target.tagName) || "")) {
      e.preventDefault(); showShield(2000);
    }
  }, true);

  document.addEventListener("keyup", function (e) {
    if (e.key === "PrintScreen") {
      try { navigator.clipboard.writeText(""); } catch (err) {}
      showShield(2500);
    }
  }, true);
})();
