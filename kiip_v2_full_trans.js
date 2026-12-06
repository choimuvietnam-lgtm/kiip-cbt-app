(function () {
  "use strict";

  var cache = {};
  try { cache = JSON.parse(localStorage.getItem("kiip_v2_full_tr_cache") || "{}"); } catch (e) {}

  function getLang() {
    var sel = document.getElementById("lang-select");
    return (sel && sel.value) || localStorage.getItem("kiip_v2_lang") || "vi";
  }

   function fetchKoTrans(koText, targetLang, cb) {
    var clean = (koText || "").replace(/\s+/g, " ").trim();
    if (!clean) return;
    var key = targetLang + "::" + clean;
    if (cache[key]) { cb(cache[key]); return; }
    if (!navigator.onLine) return;
    var host = "https://" + "translate." + "googleapis.com" + "/translate_a/single?client=gtx&sl=ko&tl=";
    fetch(host + encodeURIComponent(targetLang) + "&dt=t&q=" + encodeURIComponent(clean))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var rows = Array.isArray(d) ? d.at(0) : null;
        var out = Array.isArray(rows) ? rows.map(function (s) { return (Array.isArray(s) ? s.at(0) : "") || ""; }).join("") : "";
        if (out) {
          cache[key] = out;
          try { localStorage.setItem("kiip_v2_full_tr_cache", JSON.stringify(cache)); } catch (e) {}
          cb(out);
        }
      }).catch(function () {});
  }

  function renderFullTranslations() {
    var lang = getLang();
    document.querySelectorAll("#panel-cbt .card[id^='q-card-']").forEach(function (card) {
      var isAnswered = card.querySelector(".opt-btn.correct, .opt-btn.wrong");
      if (!isAnswered || card.dataset.fullTrLang === lang) return;
      card.dataset.fullTrLang = lang;

      // 1. Dịch đoạn văn & câu hỏi tiếng Hàn ngay sau khi chọn đáp án
      var passage = card.querySelector(".passage-box");
      var qTitle = card.querySelector("div[style*='font-weight:700']");
      var koParts = [];
      if (passage) koParts.push(passage.textContent.trim());
      if (qTitle) koParts.push(qTitle.textContent.trim());

      if (koParts.length > 0 && !card.querySelector(".full-q-trans")) {
        var qBox = document.createElement("div");
        qBox.className = "full-q-trans";
        qBox.style.cssText = "margin:6px 0 8px;padding:7px 10px;background:#f8fafc;border-left:3px solid #0ea5e9;border-radius:6px;font-size:13px;color:#334155;";
        qBox.textContent = "🌐 ...";
        var firstOpt = card.querySelector(".opt-btn");
        if (firstOpt && firstOpt.parentElement) firstOpt.parentElement.parentElement.insertBefore(qBox, firstOpt.parentElement);
        fetchKoTrans(koParts.join(" / "), lang, function (res) { qBox.textContent = "🌐 " + res; });
      }

      // 2. Dịch toàn bộ 4 đáp án ① ② ③ ④ ngay bên dưới từng lựa chọn
      card.querySelectorAll(".opt-btn").forEach(function (opt) {
        if (opt.querySelector(".opt-sub-tr")) return;
        var rawOpt = (opt.textContent || "").replace(/^[①②③④]\s*/, "").trim();
        if (!rawOpt) return;
        var sub = document.createElement("div");
        sub.className = "opt-sub-tr";
        sub.style.cssText = "font-size:12.5px;font-weight:400;color:#475569;margin-top:3px;padding-left:18px;";
        sub.textContent = "↳ ...";
        opt.appendChild(sub);
        fetchKoTrans(rawOpt, lang, function (res) { sub.textContent = "↳ " + res; });
      });
    });
  }

  setInterval(renderFullTranslations, 350);
})();
