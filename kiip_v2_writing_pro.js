(function () {
  "use strict";
  if (!window.KIIP_FEATURES || !window.KIIP_CORE) return;

  var trCache = {};
  try { trCache = JSON.parse(localStorage.getItem("kiip_v2_wr_tr_cache") || "{}"); } catch (e) {}

  function speakKo(txt) {
    if (!("speechSynthesis" in window) || !txt) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(txt);
    u.lang = "ko-KR"; u.rate = 0.9;
    window.speechSynthesis.speak(u);
  }

  // Phần đề bài hiển thị tự nhiên (vẫn bấm vào chữ để tra từ được)
  function wrapPlainKo(txt) {
    return String(txt || "").replace(/([가-힣]{2,})/g, '<span class="ko-word" data-w="$1">$1</span>');
  }

  // Phần bài văn mẫu trả lời chia từng ô từ sắc nét
  function wrapWordPills(txt) {
    return String(txt || "").split(/(\s+)/).map(function (part) {
      if (!/[가-힣]/.test(part)) return part;
      var clean = part.replace(/[.,!?~()\[\]"']/g, "");
      return '<span class="ko-word" data-w="' + clean + '" style="display:inline-block;background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:2px 7px;margin:3px 2px;box-shadow:0 1px 1px rgba(0,0,0,0.03);">' + part + '</span>';
    }).join("");
  }

  function autoTranslateText(srcText, sl, tl, cb) {
    var clean = (srcText || "").trim();
    if (!clean || (sl === tl)) { cb(clean); return; }
    var k = sl + "->" + tl + "::" + clean;
    if (trCache[k]) { cb(trCache[k]); return; }
    var host = "https://" + "translate." + "googleapis.com" + "/translate_a/single?client=gtx&sl=" + encodeURIComponent(sl) + "&tl=";
    fetch(host + encodeURIComponent(tl) + "&dt=t&q=" + encodeURIComponent(clean))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var rows = Array.isArray(d) ? d.at(0) : null;
        var out = Array.isArray(rows) ? rows.map(function (s) { return (Array.isArray(s) ? s.at(0) : "") || ""; }).join("") : "";
        if (out) {
          trCache[k] = out;
          try { localStorage.setItem("kiip_v2_wr_tr_cache", JSON.stringify(trCache)); } catch (e) {}
          cb(out);
        }
      }).catch(function () {});
  }

  window.KIIP_FEATURES.renderWriting = function (el, lang) {
    var list = window.KIIP_CORE.writing || [];
    var selIdx = 0, mode = 2, showPromptTr = true, draftTxt = "";

    function draw() {
      var w = list[selIdx] || list[0];
      if (!w) return;
      var tipVi = (w.tr && (w.tr[lang] || w.tr.vi)) || "";

      var topSelect = '<div class="card" style="background:#f8fafc;">' +
        '<div style="font-size:12px;font-weight:700;color:#475569;margin-bottom:4px;">CHỌN ĐỀ LUYỆN VIẾT (작문형 - 200자)</div>' +
        '<select id="wr2-sel" style="width:100%;padding:8px 10px;border-radius:8px;border:1.5px solid #94a3b8;font-weight:700;margin-bottom:10px;">' +
        list.map(function (it, i) { return '<option value="' + i + '">' + (i + 1) + '. ' + it.title + '</option>'; }).join("") +
        '</select>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '<button type="button" id="wr2-m1" class="btn btn-sm ' + (mode === 1 ? 'btn-primary' : 'btn-outline') + '">Chế độ 1: Tự viết & Đánh giá</button>' +
        '<button type="button" id="wr2-m2" class="btn btn-sm ' + (mode === 2 ? 'btn-primary' : 'btn-outline') + '">Chế độ 2: Bài văn mẫu điểm cao</button>' +
        '</div></div>';

      var promptCard = '<div class="card">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">' +
        '<span class="badge-tag">3~5단계 작문형 (200자)</span>' +
        '<div style="display:flex;gap:6px;"><button type="button" id="wr2-spk-p" class="btn btn-xs btn-outline">🔊 ko-KR</button>' +
        '<button type="button" id="wr2-tr-p" class="btn btn-xs btn-outline">🌐 Hiện/Ẩn bản dịch đề bài</button></div></div>' +
        '<h3 style="margin:4px 0 8px;">' + w.title + '</h3>' +
        '<div class="passage-box" style="background:#fff;line-height:1.7;">' + wrapPlainKo(w.prompt) + '</div>' +
        (showPromptTr ? '<div id="wr2-prompt-tr" class="trans-sub" style="padding:8px 10px;background:#eff6ff;border-left:3px solid #2563eb;border-radius:6px;font-size:13.5px;">🌐 ...</div>' : '') +
        '</div>';

      var bodyCard = "";
      if (mode === 1) {
        var len = draftTxt.length;
        var okLen = len >= 150 && len <= 220;
        var hasEnding = /(습니다|니다|는다|ㄴ다|다\.)/.test(draftTxt);
        bodyCard = '<div class="card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
          '<strong>✍️ Khung làm bài thi thực tế (150 ~ 200 ký tự)</strong>' +
          '<span id="wr2-cnt" style="font-weight:800;color:' + (okLen ? '#16a34a' : '#2563eb') + ';">' + len + ' / 200자</span></div>' +
          '<textarea id="wr2-ta" rows="6" placeholder="여기에 한국어로 답안을 작성하십시오..." style="width:100%;padding:12px;border:2px solid #94a3b8;border-radius:8px;font-size:15.5px;line-height:1.7;">' + draftTxt + '</textarea>' +
          '<div id="wr2-eval" style="margin-top:8px;padding:10px;background:#f8fafc;border-radius:8px;border:1px solid #cbd5e1;font-size:13px;">' +
          '<strong>📊 Đánh giá nhanh:</strong> Độ dài: <b>' + len + ' ký tự</b> ' + (okLen ? '✅ Đạt chuẩn phòng thi' : '(Cần 150~200 ký tự)') +
          ' | Văn phong viết (-습니다/-는다): ' + (hasEnding ? '✅ Đúng chuẩn' : '⚠️ Nên dùng đuôi câu văn viết') +
          '</div></div>';
      } else {
        bodyCard = '<div class="card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
          '<h3 style="margin:0;">Bài văn mẫu chuẩn điểm cao</h3>' +
          '<button type="button" id="wr2-spk-s" class="btn btn-xs btn-outline">🔊 ko-KR</button></div>' +
          '<div style="padding:8px 10px;background:#fefce8;border:1px solid #fde047;border-radius:6px;font-size:12.5px;margin-bottom:10px;">' +
          '💡 <strong>Mẹo:</strong> Bấm trực tiếp vào từng ô từ tiếng Hàn bên dưới để tra nghĩa & nghe phát âm chuẩn.</div>' +
          '<div class="passage-box" style="font-size:15.5px;line-height:2.1;background:#fff;">' + wrapWordPills(w.sample) + '</div>' +
          '<div style="margin-top:12px;"><strong>Bản dịch bài văn mẫu</strong>' +
          '<div id="wr2-sample-tr" style="margin-top:4px;padding:10px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;font-size:13.5px;">🌐 ...</div></div>' +
          '<div style="margin-top:12px;"><strong>Điểm ăn điểm của bài mẫu</strong>' +
          '<div id="wr2-tip-tr" style="margin-top:4px;padding:10px;background:#f0fdf4;border-left:4px solid #16a34a;border-radius:6px;font-size:13.5px;">' + tipVi + '</div></div></div>';
      }

      el.innerHTML = topSelect + promptCard + bodyCard;
      el.querySelector("#wr2-sel").value = String(selIdx);
      el.querySelector("#wr2-sel").onchange = function (e) { selIdx = Number(e.target.value); draftTxt = ""; draw(); };
      el.querySelector("#wr2-m1").onclick = function () { mode = 1; draw(); };
      el.querySelector("#wr2-m2").onclick = function () { mode = 2; draw(); };
      el.querySelector("#wr2-spk-p").onclick = function () { speakKo(w.prompt); };
      el.querySelector("#wr2-tr-p").onclick = function () { showPromptTr = !showPromptTr; draw(); };
      if (el.querySelector("#wr2-spk-s")) el.querySelector("#wr2-spk-s").onclick = function () { speakKo(w.sample); };

      if (showPromptTr && el.querySelector("#wr2-prompt-tr")) {
        autoTranslateText(w.prompt, "ko", lang, function (res) { var b = el.querySelector("#wr2-prompt-tr"); if (b) b.textContent = "🌐 " + res; });
      }
      if (mode === 2 && el.querySelector("#wr2-sample-tr")) {
        autoTranslateText(w.sample, "ko", lang, function (res) { var s = el.querySelector("#wr2-sample-tr"); if (s) s.textContent = res; });
      }
      if (mode === 2 && lang !== "vi" && tipVi && el.querySelector("#wr2-tip-tr")) {
        autoTranslateText(tipVi, "vi", lang, function (res) { var t = el.querySelector("#wr2-tip-tr"); if (t) t.textContent = res; });
      }
      if (el.querySelector("#wr2-ta")) {
        var ta = el.querySelector("#wr2-ta");
        ta.oninput = function () {
          draftTxt = ta.value;
          var l = draftTxt.length, ok = l >= 150 && l <= 220, endOk = /(습니다|니다|는다|ㄴ다|다\.)/.test(draftTxt);
          el.querySelector("#wr2-cnt").textContent = l + " / 200자";
          el.querySelector("#wr2-cnt").style.color = ok ? "#16a34a" : "#2563eb";
          el.querySelector("#wr2-eval").innerHTML = "<strong>📊 Đánh giá nhanh:</strong> Độ dài: <b>" + l + " ký tự</b> " + (ok ? "✅ Đạt chuẩn phòng thi" : "(Cần 150~200 ký tự)") + " | Văn phong viết (-습니다/-는다): " + (endOk ? "✅ Đúng chuẩn" : "⚠️ Nên dùng đuôi câu văn viết");
        };
      }
    }
    draw();
  };
})();
