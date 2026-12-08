(function () {
  "use strict";

  var cache = {};
  try { cache = JSON.parse(localStorage.getItem("kiip_v2_full_tr_cache") || "{}"); } catch (e) {}

  function getLang() {
    var sel = document.getElementById("lang-select");
    return (sel && sel.value) || localStorage.getItem("kiip_v2_lang") || "vi";
  }

  // Hàm dịch tương thích 100% mọi đời iPhone/Safari (không dùng .at(0), có API dự phòng)
  function fetchKoTrans(koText, targetLang, cb) {
    var clean = (koText || "").replace(/\s+/g, " ").trim();
    if (!clean) return;
    var key = targetLang + "::" + clean;
    if (cache[key]) { cb(cache[key]); return; }

    var url1 = "https://googleapis.com" +
               encodeURIComponent(targetLang) + "&dt=t&q=" + encodeURIComponent(clean);
    var url2 = "https://google.com" +
               encodeURIComponent(targetLang) + "&q=" + encodeURIComponent(clean);

    function saveAndReturn(out) {
      if (!out) return;
      cache[key] = out;
      try { localStorage.setItem("kiip_v2_full_tr_cache", JSON.stringify(cache)); } catch (e) {}
      cb(out);
    }

    fetch(url1)
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var rows = (Array.isArray(d) && d[0]) ? d[0] : null;
        var out = Array.isArray(rows)
          ? rows.map(function (s) { return (Array.isArray(s) && s[0]) ? s[0] : ""; }).join("")
          : "";
        if (out) {
          saveAndReturn(out);
        } else {
          throw new Error("empty");
        }
      })
      .catch(function () {
        // Nguồn dự phòng khi Safari / iCloud Private Relay chặn nguồn 1
        fetch(url2)
          .then(function (r) { return r.json(); })
          .then(function (d2) {
            var out2 = "";
            if (Array.isArray(d2) && typeof d2[0] === "string") out2 = d2[0];
            else if (Array.isArray(d2) && Array.isArray(d2[0])) out2 = d2[0][0] || "";
            if (out2) saveAndReturn(out2);
          })
          .catch(function () {});
      });
  }

  function renderFullTranslations() {
    var lang = getLang();
    var cards = document.querySelectorAll("#panel-cbt .card[id^='q-card-']");
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var isAnswered = card.querySelector(".opt-btn.correct, .opt-btn.wrong");
      if (!isAnswered || card.dataset.fullTrLang === lang) continue;
      card.dataset.fullTrLang = lang;

      // Xóa bản dịch cũ nếu người dùng vừa đổi ngôn ngữ khác
      var oldQBox = card.querySelector(".full-q-trans");
      if (oldQBox) oldQBox.remove();
      var oldSubs = card.querySelectorAll(".opt-sub-tr");
      for (var k = 0; k < oldSubs.length; k++) oldSubs[k].remove();

      // 1. Dịch đoạn văn & câu hỏi tiếng Hàn ngay sau khi chọn đáp án
      var passage = card.querySelector(".passage-box");
      var qTitle = card.querySelector("div[style*='font-weight:700']");
      var koParts = [];
      if (passage) koParts.push(passage.textContent.trim());
      if (qTitle) koParts.push(qTitle.textContent.trim());

      if (koParts.length > 0) {
        var qBox = document.createElement("div");
        qBox.className = "full-q-trans";
        qBox.style.cssText = "margin:6px 0 8px;padding:7px 10px;background:#f8fafc;border-left:3px solid #0ea5e9;border-radius:6px;font-size:13px;color:#334155;line-height:1.45;";
        qBox.textContent = "🌐 Đang dịch...";
        var firstOpt = card.querySelector(".opt-btn");
        if (firstOpt && firstOpt.parentElement && firstOpt.parentElement.parentElement) {
          firstOpt.parentElement.parentElement.insertBefore(qBox, firstOpt.parentElement);
        }
        (function (boxEl) {
          fetchKoTrans(koParts.join(" / "), lang, function (res) {
            boxEl.textContent = "🌐 " + res;
          });
        })(qBox);
      }

      // 2. Dịch toàn bộ 4 đáp án ① ② ③ ④ ngay bên dưới từng lựa chọn
      var opts = card.querySelectorAll(".opt-btn");
      for (var j = 0; j < opts.length; j++) {
        (function (opt) {
          var clone = opt.cloneNode(true);
          var existSub = clone.querySelector(".opt-sub-tr");
          if (existSub) existSub.remove();
          var rawOpt = (clone.textContent || "").replace(/^[①②③④]\s*/, "").trim();
          if (!rawOpt) return;

          var sub = document.createElement("div");
          sub.className = "opt-sub-tr";
          sub.style.cssText = "font-size:12.5px;font-weight:400;color:#475569;margin-top:4px;padding-left:18px;line-height:1.4;";
          sub.textContent = "↳ ...";
          opt.appendChild(sub);

          fetchKoTrans(rawOpt, lang, function (res) {
            sub.textContent = "↳ " + res;
          });
        })(opts[j]);
      }
    }
  }

  // 3. Nâng cấp nút PRO trên iPhone để Copy Mã Máy cực dễ (thay thế prompt() khó copy trên iOS)
  function copyTextIOS(text, btn) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, 99999);
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () {});
    }
    if (btn) {
      var old = btn.textContent;
      btn.textContent = "✅ Đã Copy Mã!";
      setTimeout(function () { btn.textContent = old; }, 2000);
    }
  }

  function patchLicenseModalForIOS() {
    var licBtn = document.getElementById("btn-license");
    if (!licBtn || licBtn.dataset.iosPatched) return;
    licBtn.dataset.iosPatched = "1";

    licBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();

      var devId = localStorage.getItem("kiip_device_id_v1") || "FORALL-USER-2026";
      var oldModal = document.getElementById("ios-pro-modal");
      if (oldModal) oldModal.remove();

      var modal = document.createElement("div");
      modal.id = "ios-pro-modal";
      modal.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,0.78);z-index:10005;display:flex;align-items:center;justify-content:center;padding:16px;";
      modal.innerHTML =
        '<div class="card" style="max-width:400px;width:100%;background:#fff;border-radius:12px;padding:16px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
            '<strong style="font-size:16px;color:#1d4ed8;">🔐 Kích Hoạt Bản PRO (10.000₩)</strong>' +
            '<button type="button" id="ipm-close" class="btn btn-xs btn-outline">✕</button>' +
          '</div>' +
          '<p style="font-size:13px;color:#475569;margin:0 0 6px;">1. Bấm nút bên dưới để sao chép Mã Thiết Bị gửi Admin:</p>' +
          '<div style="display:flex;gap:6px;align-items:center;margin-bottom:12px;">' +
            '<input type="text" id="ipm-dev" readonly value="' + devId + '" style="flex:1;padding:8px;border:1px solid #cbd5e1;border-radius:8px;font-weight:700;background:#f1f5f9;color:#0f172a;" />' +
            '<button type="button" id="ipm-copy" class="btn btn-sm btn-primary">📋 Copy</button>' +
          '</div>' +
          '<p style="font-size:13px;color:#475569;margin:0 0 6px;">2. Nhập Mã Kích Hoạt (License Key) nhận từ Admin:</p>' +
          '<input type="text" id="ipm-key" placeholder="PRO-XXXXX-XXXXX" style="width:100%;box-sizing:border-box;padding:9px;border:1px solid #94a3b8;border-radius:8px;margin-bottom:12px;text-transform:uppercase;" />' +
          '<button type="button" id="ipm-activate" class="btn btn-primary" style="width:100%;padding:10px;">🔓 Xác Nhận Mở Khóa</button>' +
        '</div>';

      document.body.appendChild(modal);
      modal.querySelector("#ipm-close").onclick = function () { modal.remove(); };
      modal.querySelector("#ipm-copy").onclick = function () { copyTextIOS(devId, this); };
      modal.querySelector("#ipm-activate").onclick = function () {
        var val = (modal.querySelector("#ipm-key").value || "").trim().toUpperCase();
        if (!val) return alert("Vui lòng nhập Mã Kích Hoạt!");
        localStorage.setItem("kiip_pro_license_v1", val);
        location.reload();
      };
    }, true);
  }

  setInterval(renderFullTranslations, 350);
  window.addEventListener("load", patchLicenseModalForIOS);
  setTimeout(patchLicenseModalForIOS, 500);
})();
