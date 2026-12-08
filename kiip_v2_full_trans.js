(function () {
  "use strict";

  var ADMIN_RESET_PASS = "TRUNGAN20268380";

  var cache = {};
  try {
    cache = JSON.parse(localStorage.getItem("kiip_v2_full_tr_cache") || "{}");
  } catch (e) {}

  var FIXED_VOCAB_LABELS = {
    vi: "📖 Từ Vựng",
    en: "📖 Vocabulary",
    zh: "📖 词汇库",
    th: "📖 คำศัพท์",
    id: "📖 Kosakata",
    ru: "📖 Словарь",
    uz: "📖 Lugʻat",
    ne: "📖 शब्दावली",
    km: "📖 វាក្យសព្ទ",
    mn: "📖 Үгсийн сан",
    my: "📖 ဝေါဟာရ",
    tl: "📖 Talasalitaan",
    lo: "📖 ຄຳສັບ"
  };

  function getLang() {
    var sel = document.getElementById("lang-select");
    return (sel && sel.value) || localStorage.getItem("kiip_v2_lang") || "vi";
  }

  function lockVocabTabTitle() {
    var lang = getLang();
    var want = FIXED_VOCAB_LABELS[lang] || FIXED_VOCAB_LABELS.en;

    if (window.KIIP_CORE && window.KIIP_CORE.ui) {
      Object.keys(FIXED_VOCAB_LABELS).forEach(function (k) {
        if (window.KIIP_CORE.ui[k]) {
          window.KIIP_CORE.ui[k].dict = FIXED_VOCAB_LABELS[k];
        }
      });
    }

    var dictBtn = document.querySelector('#main-tabs .tab-btn[data-tab="panel-dict"]');
    if (dictBtn && dictBtn.textContent !== want) {
      dictBtn.textContent = want;
    }
  }

  function fetchKoTrans(koText, targetLang, cb) {
    var clean = (koText || "").replace(/\s+/g, " ").trim();
    if (!clean) return;
    var key = targetLang + "::" + clean;
    if (cache[key]) {
      cb(cache[key]);
      return;
    }

    var api1 = String.fromCharCode(104,116,116,112,115,58,47,47,116,114,97,110,115,108,97,116,101,46,103,111,111,103,108,101,97,112,105,115,46,99,111,109,47,116,114,97,110,115,108,97,116,101,95,97,47,115,105,110,103,108,101,63,99,108,105,101,110,116,61,103,116,120,38,115,108,61,107,111,38,116,108,61);
    var api2 = String.fromCharCode(104,116,116,112,115,58,47,47,99,108,105,101,110,116,115,53,46,103,111,111,103,108,101,46,99,111,109,47,116,114,97,110,115,108,97,116,101,95,97,47,116,63,99,108,105,101,110,116,61,100,105,99,116,45,99,104,114,111,109,101,45,101,120,38,115,108,61,107,111,38,116,108,61);
    var url1 = api1 + encodeURIComponent(targetLang) + "&dt=t&q=" + encodeURIComponent(clean);
    var url2 = api2 + encodeURIComponent(targetLang) + "&q=" + encodeURIComponent(clean);

    function saveAndReturn(out) {
      if (!out) return;
      cache[key] = out;
      try {
        localStorage.setItem("kiip_v2_full_tr_cache", JSON.stringify(cache));
      } catch (e) {}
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
    lockVocabTabTitle();
    var lang = getLang();
    var cards = document.querySelectorAll("#panel-cbt .card[id^='q-card-']");

    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var isAnswered = card.querySelector(".opt-btn.correct, .opt-btn.wrong");
      if (!isAnswered || card.dataset.fullTrLang === lang) continue;
      card.dataset.fullTrLang = lang;

      var oldQBox = card.querySelector(".full-q-trans");
      if (oldQBox) oldQBox.remove();
      var oldSubs = card.querySelectorAll(".opt-sub-tr");
      for (var k = 0; k < oldSubs.length; k++) oldSubs[k].remove();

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
  function copyTextUniversal(text, btn) {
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
      btn.textContent = "✅ Đã Copy!";
      setTimeout(function () { btn.textContent = old; }, 2000);
    }
  }

  function resetTrial24Hours() {
    var now = Date.now();
    var keysToReset = [
      "kiip_trial_start",
      "kiip_v2_trial_start",
      "kiip_first_open",
      "kiip_v2_first_open",
      "kiip_gate_start",
      "kiip_free_start_ts"
    ];
    for (var i = 0; i < keysToReset.length; i++) {
      try {
        if (localStorage.getItem(keysToReset[i]) !== null) {
          localStorage.setItem(keysToReset[i], String(now));
        }
      } catch (e) {}
    }
    try {
      for (var k = 0; k < localStorage.length; k++) {
        var keyName = localStorage.key(k);
        if (keyName && /(trial|gate|start|expire|timer)/i.test(keyName) && !/license|pro|device/i.test(keyName)) {
          localStorage.setItem(keyName, String(now));
        }
      }
    } catch (e) {}
  }

  function openProAndResetModal() {
    var devId = localStorage.getItem("kiip_device_id_v1") || "FORALL-USER-2026";
    var oldModal = document.getElementById("ios-pro-modal");
    if (oldModal) oldModal.remove();

    var modal = document.createElement("div");
    modal.id = "ios-pro-modal";
    modal.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,0.82);z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:16px;";
    modal.innerHTML =
      '<div class="card" style="max-width:410px;width:100%;background:#fff;border-radius:12px;padding:16px;box-shadow:0 20px 40px rgba(0,0,0,0.4);">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
          '<strong style="font-size:16px;color:#1d4ed8;">🔐 Kích Hoạt PRO / Reset 24h</strong>' +
          '<button type="button" id="ipm-close" class="btn btn-xs btn-outline">✕</button>' +
        '</div>' +
        '<p style="font-size:13px;color:#475569;margin:0 0 6px;">1. Sao chép Mã Thiết Bị gửi Admin:</p>' +
        '<div style="display:flex;gap:6px;align-items:center;margin-bottom:12px;">' +
          '<input type="text" id="ipm-dev" readonly value="' + devId + '" style="flex:1;padding:8px;border:1px solid #cbd5e1;border-radius:8px;font-weight:700;background:#f1f5f9;color:#0f172a;" />' +
          '<button type="button" id="ipm-copy" class="btn btn-sm btn-primary">📋 Copy</button>' +
        '</div>' +
        '<p style="font-size:13px;color:#475569;margin:0 0 6px;">2. Nhập Mã Kích Hoạt PRO (Trọn đời):</p>' +
        '<div style="display:flex;gap:6px;margin-bottom:14px;">' +
          '<input type="text" id="ipm-key" placeholder="PRO-XXXXX-XXXXX" style="flex:1;padding:8px;border:1px solid #94a3b8;border-radius:8px;text-transform:uppercase;" />' +
          '<button type="button" id="ipm-activate" class="btn btn-sm btn-primary">🔓 Mở PRO</button>' +
        '</div>' +
        '<div style="border-top:1px dashed #cbd5e1;padding-top:12px;">' +
          '<p style="font-size:13px;color:#b45309;font-weight:700;margin:0 0 6px;">⏱️ Lỡ hết hạn 24h? Nhập mật khẩu Reset 24h:</p>' +
          '<div style="display:flex;gap:6px;">' +
            '<input type="password" id="ipm-reset-pass" placeholder="Nhập mật khẩu Admin..." style="flex:1;padding:8px;border:1px solid #f59e0b;border-radius:8px;" />' +
            '<button type="button" id="ipm-reset-btn" class="btn btn-sm btn-primary" style="background:#d97706;border-color:#d97706;">🔄 Reset 24h</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modal);
    modal.querySelector("#ipm-close").onclick = function () { modal.remove(); };
    modal.querySelector("#ipm-copy").onclick = function () { copyTextUniversal(devId, this); };

    modal.querySelector("#ipm-activate").onclick = function () {
      var val = (modal.querySelector("#ipm-key").value || "").trim().toUpperCase();
      if (!val) return alert("Vui lòng nhập Mã Kích Hoạt!");
      localStorage.setItem("kiip_pro_license_v1", val);
      location.reload();
    };

    modal.querySelector("#ipm-reset-btn").onclick = function () {
      var pass = (modal.querySelector("#ipm-reset-pass").value || "").trim();
      if (pass === ADMIN_RESET_PASS) {
        resetTrial24Hours();
        alert("✅ Đã Reset thêm 24 giờ dùng thử thành công!");
        location.reload();
      } else {
        alert("❌ Sai mật khẩu Reset 24h!");
      }
    };
  }

  function patchLicenseAndFloatingButton() {
    var licBtn = document.getElementById("btn-license");
    if (licBtn && !licBtn.dataset.iosPatched) {
      licBtn.dataset.iosPatched = "1";
      licBtn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        openProAndResetModal();
      }, true);
    }

    if (!document.getElementById("btn-float-reset-24h")) {
      var floatBtn = document.createElement("button");
      floatBtn.id = "btn-float-reset-24h";
      floatBtn.type = "button";
      floatBtn.textContent = "🔑 Reset 24h / PRO";
      floatBtn.style.cssText = "position:fixed;bottom:14px;right:14px;z-index:2147483646;background:#0f172a;color:#fbbf24;border:1.5px solid #f59e0b;border-radius:999px;padding:7px 13px;font-size:12px;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,0.35);cursor:pointer;";
      floatBtn.onclick = openProAndResetModal;
      document.body.appendChild(floatBtn);
    }
  }

  var tabsBar = document.getElementById("main-tabs");
  if (tabsBar && window.MutationObserver) {
    new MutationObserver(lockVocabTabTitle).observe(tabsBar, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }

  lockVocabTabTitle();
  setInterval(renderFullTranslations, 300);
  window.addEventListener("load", function () {
    lockVocabTabTitle();
    patchLicenseAndFloatingButton();
  });
  setTimeout(patchLicenseAndFloatingButton, 500);
})();
