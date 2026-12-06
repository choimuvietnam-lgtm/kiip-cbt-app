(function () {
  "use strict";

  var CORE = window.KIIP_CORE;
  var FEAT = window.KIIP_FEATURES;
  var SECRET_SALT = "TRUNGAN_KIIP_2026_10000KRW";
  var SYNC_ENDPOINT = "";
  var TTL_72H = 72 * 60 * 60 * 1000;
  var SESSION_KEY = "kiip_v2_active_session_v1";

  var state = { lang: localStorage.getItem("kiip_v2_lang") || "vi", level: "level1", showTrans: false, submitted: false, instant: true, exam: [], answers: {} };
  var wordCache = {};
  var communityPatches = {};
  try { wordCache = JSON.parse(localStorage.getItem("kiip_v2_wcache") || "{}"); } catch (e) {}
  try { communityPatches = JSON.parse(localStorage.getItem("kiip_v2_patches_72h") || "{}"); } catch (e) {}

  function esc(str) {
    return String(str == null ? "" : str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function getHwSig() {
    var raw = [navigator.platform || "", screen.width + "x" + screen.height, navigator.hardwareConcurrency || 1, Intl.DateTimeFormat().resolvedOptions().timeZone || ""].join("|");
    var h = 2166136261;
    for (var i = 0; i < raw.length; i++) { h ^= raw.charCodeAt(i); h = Math.imul(h, 16777619); }
    return Math.abs(h).toString(36).toUpperCase().slice(0, 4);
  }

  function getDeviceId() {
    var id = localStorage.getItem("kiip_device_id_v1");
    if (id && /^FORALL-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(id)) return id;
    var c = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    function blk() { var s = ""; for (var i = 0; i < 4; i++) s += c.charAt(Math.floor(Math.random() * c.length)); return s; }
    id = "FORALL-" + blk() + "-" + blk();
    localStorage.setItem("kiip_device_id_v1", id);
    localStorage.setItem("kiip_hw_bind_v1", getHwSig());
    return id;
  }

  function expectedKey(dev) {
    var raw = (dev || "").trim().toUpperCase() + "|" + SECRET_SALT;
    var h1 = 5381, h2 = 2166136261;
    for (var i = 0; i < raw.length; i++) {
      var ch = raw.charCodeAt(i);
      h1 = ((h1 << 5) + h1) ^ ch;
      h2 ^= ch; h2 = Math.imul(h2, 16777619);
    }
    var p1 = Math.abs(h1).toString(36).toUpperCase().padStart(5, "0").slice(0, 5);
    var p2 = Math.abs(h2).toString(36).toUpperCase().padStart(5, "0").slice(0, 5);
    return "PRO-" + p1 + "-" + p2;
  }

  function isPro() {
    var dev = getDeviceId();
    var saved = (localStorage.getItem("kiip_pro_license_v1") || "").trim().toUpperCase();
    var hwSaved = localStorage.getItem("kiip_hw_bind_v1");
    if (hwSaved && hwSaved !== getHwSig()) return false;
    return saved !== "" && saved === expectedKey(dev);
  }

  function speak(txt) {
    if (!("speechSynthesis" in window) || !txt) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(txt);
    u.lang = "ko-KR"; u.rate = 0.9;
    window.speechSynthesis.speak(u);
  }

  function wrapWords(text) {
    return esc(text).replace(/([가-힣]{2,})/g, '<span class="ko-word" data-w="$1">$1</span>');
  }

  function translateAuto(srcText, sl, callback) {
    var clean = (srcText || "").trim();
    if (!clean || (sl === "vi" && state.lang === "vi")) { callback(clean); return; }
    var cKey = sl + "->" + state.lang + "::" + clean;
    if (wordCache[cKey]) { callback(wordCache[cKey]); return; }
    if (!navigator.onLine) return;
    var apiHost = "https://" + "translate." + "googleapis.com" + "/translate_a/single?client=gtx&sl=" + encodeURIComponent(sl) + "&tl=";
    fetch(apiHost + encodeURIComponent(state.lang) + "&dt=t&q=" + encodeURIComponent(clean))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var rows = Array.isArray(d) ? d.at(0) : null;
        var out = Array.isArray(rows) ? rows.map(function (s) { return (Array.isArray(s) ? s.at(0) : "") || ""; }).join("") : "";
        if (out) {
          wordCache[cKey] = out;
          try { localStorage.setItem("kiip_v2_wcache", JSON.stringify(wordCache)); } catch (e) {}
          callback(out);
        }
      }).catch(function () {});
  }
  function savePatchesLocal() { try { localStorage.setItem("kiip_v2_patches_72h", JSON.stringify(communityPatches)); } catch (e) {} }

  function pushPatchRemote(k, record) {
    if (!SYNC_ENDPOINT || !/^https?:\/\//i.test(SYNC_ENDPOINT.trim())) return;
    var url = SYNC_ENDPOINT.trim().replace(/\.json$/, "") + "/" + encodeURIComponent(k) + ".json";
    fetch(url, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(record) }).catch(function () {});
  }

  function evaluatePatchState(k) {
    var p = communityPatches[k];
    if (!p || typeof p.val !== "string") return null;
    if (p.status === "verified") return p;
    if (Date.now() - p.ts > TTL_72H) {
      var oCnt = Array.isArray(p.oUsers) ? p.oUsers.length : 0;
      var xCnt = Array.isArray(p.xUsers) ? p.xUsers.length : 0;
      if (oCnt >= 3 && oCnt > xCnt * 2) { p.status = "verified"; savePatchesLocal(); pushPatchRemote(k, p); return p; }
      else { delete communityPatches[k]; savePatchesLocal(); return null; }
    }
    return p;
  }

  function syncCommunityPatches() {
    Object.keys(communityPatches).forEach(evaluatePatchState);
    updateBellBadge();
    if (!SYNC_ENDPOINT || !/^https?:\/\//i.test(SYNC_ENDPOINT.trim())) return;
    fetch(SYNC_ENDPOINT.trim()).then(function (r) { return r.json(); }).then(function (remote) {
      if (!remote || typeof remote !== "object") return;
      Object.keys(remote).forEach(function (k) {
        var rItem = remote[k];
        if (rItem && typeof rItem.val === "string" && rItem.val.length <= 150) communityPatches[k] = rItem;
        evaluatePatchState(k);
      });
      savePatchesLocal(); updateBellBadge();
    }).catch(function () {});
  }

  function votePatch(word, lang, isCorrect) {
    var k = lang + "::" + word, p = evaluatePatchState(k);
    if (!p || p.status === "verified") return;
    var dev = getDeviceId();
    p.oUsers = (p.oUsers || []).filter(function (id) { return id !== dev; });
    p.xUsers = (p.xUsers || []).filter(function (id) { return id !== dev; });
    if (isCorrect) p.oUsers.push(dev); else p.xUsers.push(dev);
    savePatchesLocal(); pushPatchRemote(k, p); updateBellBadge();
  }

  function updateBellBadge() {
    var btn = document.getElementById("btn-comm-bell");
    if (!btn) return;
    var pending = Object.keys(communityPatches).filter(function (k) { var p = evaluatePatchState(k); return p && p.status !== "verified" && k.indexOf(state.lang + "::") === 0; });
    btn.textContent = "🔔 Duyệt từ (" + pending.length + ")";
  }

  function canSubmitProposalToday() {
    var today = new Date().toISOString().slice(0, 10), rec = { date: today, count: 0 };
    try { var saved = JSON.parse(localStorage.getItem("kiip_v2_prop_limit") || "null"); if (saved && saved.date === today) rec = saved; } catch (e) {}
    if (rec.count >= 3) return false;
    rec.count++; localStorage.setItem("kiip_v2_prop_limit", JSON.stringify(rec));
    return true;
  }

  function openCommunityModal() {
    var m = document.getElementById("comm-modal");
    if (!m) { m = document.createElement("div"); m.id = "comm-modal"; m.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,0.75);z-index:10000;display:flex;align-items:center;justify-content:center;padding:14px;"; document.body.appendChild(m); }
    var keys = Object.keys(communityPatches).filter(function (k) { var p = evaluatePatchState(k); return p && p.status !== "verified" && k.indexOf(state.lang + "::") === 0; });
    var listHtml = keys.length === 0 ? '<p style="color:#475569;">Hiện chưa có từ đề xuất sửa nào cần bình chọn trong ngôn ngữ này.</p>' :
      keys.map(function (k) {
        var w = k.split("::").slice(1).join("::"), p = communityPatches[k], hLeft = Math.max(1, Math.ceil((TTL_72H - (Date.now() - p.ts)) / 3600000));
        return '<div style="border:1px solid #cbd5e1;border-radius:8px;padding:10px;margin-bottom:8px;background:#f8fafc;"><div style="display:flex;justify-content:space-between;"><strong>' + esc(w) + '</strong><span style="font-size:12px;color:#d97706;">⏱️ Còn ' + hLeft + 'h</span></div><div style="margin:4px 0 8px;">Đề xuất: <strong style="color:#1d4ed8;">' + esc(p.val) + '</strong></div><div style="display:flex;gap:8px;"><button type="button" class="btn btn-xs btn-primary cm-vo" data-w="' + esc(w) + '">⭕ Đúng (' + (p.oUsers ? p.oUsers.length : 0) + ')</button><button type="button" class="btn btn-xs btn-danger cm-vx" data-w="' + esc(w) + '">❌ Sai (' + (p.xUsers ? p.xUsers.length : 0) + ')</button></div></div>';
      }).join("");
    m.innerHTML = '<div class="card" style="max-width:440px;width:100%;max-height:80vh;overflow-y:auto;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><strong>🔔 Cộng Đồng Bình Chọn Sửa Từ (72 Giờ)</strong><button type="button" id="cm-close" class="btn btn-xs btn-outline">✕</button></div><p style="font-size:12.5px;color:#475569;margin-top:0;">Sau 72h, từ đạt tối thiểu 3 phiếu đồng thuận (⭕ Đúng gấp đôi ❌ Sai) sẽ cập nhật chính thức.</p>' + listHtml + '</div>';
    m.style.display = "flex";
    m.querySelector("#cm-close").onclick = function () { m.style.display = "none"; };
    m.querySelectorAll(".cm-vo").forEach(function (b) { b.onclick = function () { votePatch(b.dataset.w, state.lang, true); openCommunityModal(); }; });
    m.querySelectorAll(".cm-vx").forEach(function (b) { b.onclick = function () { votePatch(b.dataset.w, state.lang, false); openCommunityModal(); }; });
  }
  function showWordPopup(word, anchorEl, ev) {
    var clean = word.replace(/(은|는|이|가|을|를|에|에서|으로|로|와|과|의|도|입니다|습니다|합니다|해야|하는|입니까|습니까)$/, "");
    var entry = CORE.dict[word] || CORE.dict[clean], k = state.lang + "::" + word, patch = evaluatePatchState(k);
    var baseMean = entry ? (entry[state.lang] || entry.en || entry.vi) : (wordCache["ko->" + state.lang + "::" + word] || "⏳ ...");
    var pop = document.getElementById("word-pop");
    if (!pop) { pop = document.createElement("div"); pop.id = "word-pop"; pop.style.cssText = "position:fixed;max-width:335px;background:#0f172a;color:#fff;padding:11px 14px;border-radius:10px;border:2px solid #3b82f6;z-index:9999;box-shadow:0 10px 25px rgba(0,0,0,0.38);"; document.body.appendChild(pop); }
    var voteBox = "", canEdit = true;
    if (patch && patch.status === "verified") baseMean = "✅ " + patch.val;
    else if (patch) {
      canEdit = false;
      var hLeft = Math.max(1, Math.ceil((TTL_72H - (Date.now() - patch.ts)) / 3600000));
      voteBox = '<div style="margin-top:7px;padding:7px;background:#1e293b;border-radius:7px;border:1px solid #475569;font-size:12.5px;"><div style="color:#fbbf24;font-weight:700;margin-bottom:4px;">🔔 Đề xuất sửa (còn ' + hLeft + 'h): "' + esc(patch.val) + '"</div><div style="display:flex;gap:6px;"><button type="button" id="wp-vote-o" class="btn btn-xs btn-primary">⭕ Đúng (' + (patch.oUsers ? patch.oUsers.length : 0) + ')</button><button type="button" id="wp-vote-x" class="btn btn-xs btn-danger">❌ Sai (' + (patch.xUsers ? patch.xUsers.length : 0) + ')</button></div></div>';
    }
    pop.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;gap:6px;"><strong style="font-size:16px;color:#60a5fa;">' + esc(word) + '</strong><div style="display:flex;gap:4px;"><button type="button" id="wp-spk" class="btn btn-xs btn-primary">🔊</button>' + (canEdit ? '<button type="button" id="wp-edit" class="btn btn-xs btn-outline">✏️ Sửa</button>' : '') + '<button type="button" id="wp-cls" class="btn btn-xs btn-outline">✕</button></div></div><div id="wp-mean" style="font-size:14px;line-height:1.45;">' + esc(baseMean) + '</div>' + voteBox;
    pop.style.display = "block";
    var rect = anchorEl && anchorEl.getBoundingClientRect ? anchorEl.getBoundingClientRect() : null;
    var baseX = (rect && rect.width > 0) ? rect.left : (ev ? ev.clientX : 20), baseY = (rect && rect.height > 0) ? rect.bottom : (ev ? ev.clientY : 20);
    pop.style.left = Math.min(window.innerWidth - 345, Math.max(10, baseX)) + "px";
    pop.style.top = ((baseY + 145 > window.innerHeight) ? Math.max(10, baseY - 140) : (baseY + 10)) + "px";
    pop.querySelector("#wp-spk").onclick = function () { speak(word); };
    pop.querySelector("#wp-cls").onclick = function () { pop.style.display = "none"; };
    if (pop.querySelector("#wp-vote-o")) pop.querySelector("#wp-vote-o").onclick = function () { votePatch(word, state.lang, true); showWordPopup(word, anchorEl, ev); };
    if (pop.querySelector("#wp-vote-x")) pop.querySelector("#wp-vote-x").onclick = function () { votePatch(word, state.lang, false); showWordPopup(word, anchorEl, ev); };
    if (pop.querySelector("#wp-edit")) {
      pop.querySelector("#wp-edit").onclick = function () {
        if (!canSubmitProposalToday()) return alert("⚠️ Bạn đã gửi tối đa 3 đề xuất sửa từ trong hôm nay.");
        var fixed = prompt("✏️ Đề xuất nghĩa chuẩn cho '" + word + "' (" + state.lang.toUpperCase() + ", tối đa 120 ký tự):");
        if (fixed && fixed.trim()) {
          var rec = { val: fixed.trim().slice(0, 120), ts: Date.now(), status: "pending", oUsers: [getDeviceId()], xUsers: [] };
          communityPatches[k] = rec; savePatchesLocal(); pushPatchRemote(k, rec); updateBellBadge(); showWordPopup(word, anchorEl, ev);
        }
      };
    }
    speak(word);
    if (!entry && !patch) translateAuto(word, "ko", function (out) { var mEl = document.getElementById("wp-mean"); if (mEl && !evaluatePatchState(k)) mEl.textContent = out; });
  }

  var examSeconds = 50 * 60, examTimer = null;
  function saveExamSession() { try { sessionStorage.setItem(SESSION_KEY, JSON.stringify({ level: state.level, exam: state.exam, answers: state.answers, submitted: state.submitted, instant: state.instant, seconds: examSeconds })); } catch (e) {} }
  function restoreExamSession() {
    try {
      var raw = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
      if (raw && Array.isArray(raw.exam) && raw.exam.length > 0) {
        state.level = raw.level || "level1"; state.exam = raw.exam; state.answers = raw.answers || {}; state.submitted = !!raw.submitted; state.instant = raw.instant !== undefined ? !!raw.instant : true;
        examSeconds = typeof raw.seconds === "number" ? raw.seconds : 50 * 60; return true;
      }
    } catch (e) {}
    return false;
  }

  function fisherYates(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = a[i]; a[i] = a[j]; a[j] = tmp; }
    return a;
  }

  function formatClock(sec) { var m = Math.floor(sec / 60), s = sec % 60; return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s; }

  function announceResult(isTimeout) {
    var score = 0; state.exam.forEach(function (q, i) { if (state.answers[i] === q.ansIdx) score++; });
    var pct = state.exam.length ? Math.round((score / state.exam.length) * 100) : 0;
    alert((isTimeout ? "⏰ Hết thời gian làm bài (50:00)!\n" : "📋 Đã nộp bài thành công!\n") + "• Số câu đúng: " + score + "/" + state.exam.length + "\n• Điểm quy đổi: " + pct + "/100 điểm " + (pct >= 60 ? "(🎉 ĐẠT CHUẨN ≥ 60đ)" : "(⚠️ CHƯA ĐẠT < 60đ)"));
  }

  function startExamClock(reset) {
    if (reset) examSeconds = 50 * 60;
    if (examTimer) clearInterval(examTimer);
    examTimer = setInterval(function () {
      if (state.submitted) { clearInterval(examTimer); return; }
      examSeconds--; saveExamSession();
      var el = document.getElementById("cbt-clock");
      if (el) { el.textContent = "⏱️ " + formatClock(Math.max(0, examSeconds)); if (examSeconds <= 300) el.style.color = "#dc2626"; }
      if (examSeconds <= 0) { clearInterval(examTimer); state.submitted = true; saveExamSession(); applyLang(); announceResult(true); }
    }, 1000);
  }

      function buildUniqueExam(lvl) {
    var list = fisherYates(CORE.questions[lvl] || CORE.questions.level1);
    return list.slice(0, 40).map(function (item) {
      var validAns = (typeof item.ans === "number" && item.ans >= 0 && item.ans < item.opts.length) ? item.ans : 0;
      var correctTxt = item.opts[validAns], opts = fisherYates(item.opts);
      return { topic: item.topic, p: item.p || "", q: item.q, tr: item.tr || {}, opts: opts, ansIdx: opts.indexOf(correctTxt), exp: item.exp || "" };
    });
  }
  function renderCBT() {
    var el = document.getElementById("panel-cbt"), t = CORE.ui[state.lang] || CORE.ui.en, score = 0;
    state.exam.forEach(function (q, i) { if (state.answers[i] === q.ansIdx) score++; });
    var pct = state.exam.length ? Math.round((score / state.exam.length) * 100) : 0;
    var bar = '<section class="card toolbar"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;"><select id="cbt-lvl" style="padding:6px 10px;border-radius:8px;border:1px solid #94a3b8;font-weight:700;"><option value="level1">Lớp 1 (Sơ cấp 1)</option><option value="level2">Lớp 2 (Sơ cấp 2)</option><option value="level3">Lớp 3 (Trung cấp 1)</option><option value="level4">Lớp 4 (Trung cấp 2)</option><option value="level5_basic">Lớp 5 — Vĩnh trú (F-5)</option><option value="level5_adv">Lớp 5 — Quốc tịch</option></select><button type="button" class="btn btn-primary btn-sm" id="cbt-new">' + esc(t.random) + '</button><button type="button" class="btn btn-outline btn-sm" id="cbt-tr">' + esc(t.showTrans) + '</button><button type="button" class="btn btn-outline btn-sm" id="cbt-mode">' + (state.instant ? "⚡ Chấm ngay" : "📝 Nộp bài mới chấm") + '</button></div><button type="button" class="btn btn-danger btn-sm" id="cbt-sub">' + esc(t.submit) + '</button></section>';
    var qsHtml = state.exam.map(function (q, idx) {
      var userAns = state.answers[idx], revealed = state.submitted || (state.instant && userAns !== undefined);
      var rawSub = q.tr[state.lang] || wordCache["vi->" + state.lang + "::" + (q.tr.vi || "")] || q.tr.vi || "";
      var subTrans = state.showTrans ? '<div class="trans-sub">🌐 ' + esc(rawSub) + '</div>' : '';
      var optsHtml = q.opts.map(function (o, oi) {
        var cls = "opt-btn" + (!revealed && userAns === oi ? " selected" : "") + (revealed ? (oi === q.ansIdx ? " correct" : (userAns === oi ? " wrong" : "")) : "");
        return '<div role="button" tabindex="0" class="' + cls + '" data-qi="' + idx + '" data-oi="' + oi + '">' + ["①", "②", "③", "④"].at(oi) + ' ' + wrapWords(o) + '</div>';
      }).join("");
      var expTxt = wordCache["vi->" + state.lang + "::" + q.exp] || q.exp;
      var expBox = (revealed && expTxt) ? '<div style="margin-top:8px;padding:9px 11px;background:#eff6ff;border-left:4px solid #2563eb;border-radius:6px;font-size:13.5px;"><strong>💡 Giải thích:</strong> ' + esc(expTxt) + '</div>' : '';
      return '<article class="card" id="q-card-' + idx + '"><div style="display:flex;justify-content:space-between;margin-bottom:6px;"><strong style="color:#1d4ed8;">Câu ' + (idx + 1) + '</strong><span class="badge-tag">' + esc(q.topic) + '</span></div>' + (q.p ? '<div class="passage-box">' + wrapWords(q.p) + '</div>' : '') + '<div style="font-weight:700;margin-bottom:8px;white-space:pre-line;">' + wrapWords(q.q) + '</div>' + subTrans + '<div style="margin-top:8px;">' + optsHtml + '</div>' + expBox + '</article>';
    }).join("");
    var omrCells = state.exam.map(function (q, i) {
      var u = state.answers[i], rev = state.submitted || (state.instant && u !== undefined), cls = "omr-cell" + (!rev && u !== undefined ? " answered" : "") + (rev ? (u === q.ansIdx ? " correct" : " wrong") : "");
      return '<div class="' + cls + '" data-jump="' + i + '">' + (i + 1) + '</div>';
    }).join("");
    var omr = '<aside class="card omr-box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><strong>📋 Phiếu OMR</strong><span id="cbt-clock" style="font-weight:800;font-size:15px;color:' + (examSeconds <= 300 ? '#dc2626' : '#1d4ed8') + ';background:#eff6ff;padding:2px 8px;border-radius:6px;">⏱️ ' + formatClock(examSeconds) + '</span></div>' + (state.submitted ? '<div style="margin:6px 0;padding:8px;border-radius:8px;background:' + (pct >= 60 ? '#dcfce7;color:#15803d' : '#fee2e2;color:#b91c1c') + ';font-weight:800;">Kết quả: ' + score + '/' + state.exam.length + ' (' + pct + 'đ)</div>' : '') + '<div class="omr-grid">' + omrCells + '</div></aside>';
    el.innerHTML = bar + '<div class="cbt-layout"><div>' + qsHtml + '</div>' + omr + '</div>';
    el.querySelector("#cbt-lvl").value = state.level;
    el.querySelector("#cbt-lvl").onchange = function (e) { state.level = e.target.value; state.exam = buildUniqueExam(state.level); state.answers = {}; state.submitted = false; saveExamSession(); startExamClock(true); applyLang(); };
    el.querySelector("#cbt-new").onclick = function () { state.exam = buildUniqueExam(state.level); state.answers = {}; state.submitted = false; saveExamSession(); startExamClock(true); applyLang(); };
    el.querySelector("#cbt-tr").onclick = function () { state.showTrans = !state.showTrans; applyLang(); };
    el.querySelector("#cbt-mode").onclick = function () { state.instant = !state.instant; saveExamSession(); applyLang(); };
    el.querySelector("#cbt-sub").onclick = function () { if (!state.submitted) { state.submitted = true; saveExamSession(); applyLang(); announceResult(false); } };
    el.querySelectorAll(".opt-btn").forEach(function (b) { b.onclick = function () { if (!state.submitted) { state.answers[Number(b.dataset.qi)] = Number(b.dataset.oi); saveExamSession(); applyLang(); } }; });
    el.querySelectorAll(".omr-cell").forEach(function (c) { c.onclick = function () { var t = document.getElementById("q-card-" + c.dataset.jump); if (t) t.scrollIntoView({ behavior: "smooth" }); }; });
  }

  function translateAllRemainingNodes() {
    if (state.lang === "vi") return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false), node;
    while ((node = walker.nextNode())) {
      var pe = node.parentElement;
      if (!pe || pe.closest(".hidden") || pe.closest("#lang-select") || pe.closest("#word-pop") || pe.closest(".ko-word") || /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(pe.tagName)) continue;
      var orig = node._origVi || node.nodeValue, trim = (orig || "").trim();
      if (trim.length < 2 || !/[a-zA-ZÀ-ỹ]/.test(trim)) continue;
      if (!node._origVi) node._origVi = orig;
      if (node._doneLang === state.lang || node._inFlightLang === state.lang) continue;
      node._inFlightLang = state.lang;
      (function (targetNode, rawText, cleanText, targetLang) {
        translateAuto(cleanText, "vi", function (out) {
          targetNode._inFlightLang = "";
          if (state.lang === targetLang && out) { targetNode.nodeValue = rawText.replace(cleanText, out); targetNode._doneLang = targetLang; }
        });
      })(node, orig, trim, state.lang);
    }
  }

  function applyLang() {
    var t = CORE.ui[state.lang] || CORE.ui.en;
    var map = { "panel-cbt": t.cbt, "panel-writing": t.writing, "panel-speaking": t.speaking, "panel-dict": t.dict, "panel-foundation": t.foundation, "panel-slang": t.slang, "panel-schedule": t.schedule };
    document.querySelectorAll("#main-tabs .tab-btn").forEach(function (b) { if (map[b.dataset.tab]) b.textContent = map[b.dataset.tab]; });
    renderCBT(); FEAT.renderWriting(document.getElementById("panel-writing"), state.lang); FEAT.renderSpeaking(document.getElementById("panel-speaking"), state.lang); FEAT.renderDict(document.getElementById("panel-dict"), state.lang); FEAT.renderFoundation(document.getElementById("panel-foundation")); FEAT.renderSlang(document.getElementById("panel-slang"), state.lang); FEAT.renderSchedule(document.getElementById("panel-schedule"));
    updateBellBadge(); setTimeout(translateAllRemainingNodes, 120);
  }

  function init() {
    var sel = document.getElementById("lang-select");
    CORE.langs.forEach(function (l) { var o = document.createElement("option"); o.value = l.code; o.textContent = l.label; sel.appendChild(o); });
    sel.value = state.lang;
    sel.onchange = function () { state.lang = sel.value; localStorage.setItem("kiip_v2_lang", state.lang); applyLang(); };
    var hdrCtrl = document.querySelector(".header-controls");
    if (hdrCtrl && !document.getElementById("btn-comm-bell")) {
      var bell = document.createElement("button"); bell.type = "button"; bell.id = "btn-comm-bell"; bell.className = "btn btn-sm btn-outline"; bell.textContent = "🔔 Duyệt từ (0)"; bell.onclick = openCommunityModal;
      hdrCtrl.insertBefore(bell, hdrCtrl.firstChild);
    }
    document.querySelectorAll("#main-tabs .tab-btn").forEach(function (b) {
      b.onclick = function () {
        document.querySelectorAll("#main-tabs .tab-btn").forEach(function (x) { x.classList.remove("active"); }); b.classList.add("active");
        document.querySelectorAll(".main-content").forEach(function (p) { p.classList.add("hidden"); }); document.getElementById(b.dataset.tab).classList.remove("hidden");
        setTimeout(translateAllRemainingNodes, 100);
      };
    });
    document.addEventListener("click", function (ev) { if (ev.target && ev.target.classList.contains("ko-word")) showWordPopup(ev.target.dataset.w, ev.target, ev); }, true);
    var licBtn = document.getElementById("btn-license");
    if (isPro()) licBtn.textContent = "👑 PRO Đã Kích Hoạt";
    licBtn.onclick = function () {
      var dev = getDeviceId();
      var code = prompt("🔐 Kích hoạt bản PRO (10.000 KRW trọn đời)\nMã Thiết Bị của bạn: " + dev + "\n\nNhập Mã Kích Hoạt (License Key) nhận từ Admin:");
      if (!code) return;
      if (code.trim().toUpperCase() === expectedKey(dev)) {
        localStorage.setItem("kiip_pro_license_v1", code.trim().toUpperCase()); localStorage.setItem("kiip_hw_bind_v1", getHwSig());
        alert("🎉 Kích hoạt bản quyền PRO thành công cho thiết bị " + dev + "!"); location.reload();
      } else alert("❌ Mã kích hoạt không hợp lệ cho thiết bị " + dev);
    };
    syncCommunityPatches();
    if (!restoreExamSession()) { state.exam = buildUniqueExam(state.level); saveExamSession(); }
    startExamClock(false); applyLang();
  }

  init();
})();
