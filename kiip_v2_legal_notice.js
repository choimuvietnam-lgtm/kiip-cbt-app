(function () {
  "use strict";

  // [QUAN TRỌNG] Điền thông tin liên hệ hỗ trợ thực tế của bạn trước khi xuất bán:
  var SELLER_INFO = {
    brand: "K-LIFE STUDY PRO (Independent Study & Life Guide)",
    owner: "[Tên người phụ trách / Hộ kinh doanh]",
    bizNo: "[Mã số kinh doanh nếu có / Quy mô nhỏ miễn đăng ký theo quy định KFTC]",
    contact: "[KakaoTalk ID / Zalo / Email hỗ trợ]"
  };

  var LEGAL_DATA = {
    vi: {
      footer: "⚠️ Miễn trừ trách nhiệm & Cam kết bản quyền: K-LIFE STUDY PRO là ứng dụng tự học tiếng Hàn và cẩm nang hướng dẫn đời sống xã hội độc lập dành cho người nước ngoài tại Hàn Quốc. Ứng dụng KHÔNG trực thuộc, không liên kết và không được chứng nhận bởi Bộ Tư pháp Hàn Quốc (법무부) hay Quỹ Di trú Hàn Quốc (한국이민재단). Toàn bộ câu hỏi, bài đọc và từ vựng đều do nhóm phát triển tự biên soạn độc lập, cam kết không sao chép tài liệu cấm thương mại và tôn trọng đầy đủ quyền sở hữu trí tuệ.",
      btn: "⚖️ Điều khoản • Hoàn tiền • Bảo mật • Liên hệ",
      modalTitle: "⚖️ THÔNG TIN PHÁP LÝ, ĐIỀU KHOẢN & BẢO MẬT",
      modalBody:
        "1. MỤC ĐÍCH HỖ TRỢ & CAM KẾT BẢN QUYỀN:\n" +
        "• Ứng dụng được xây dựng nhằm hỗ trợ học tập tiếng Hàn và cung cấp cẩm nang đời sống xã hội thiết yếu cho người nước ngoài tại Hàn Quốc.\n" +
        "• Đây là công cụ tự học độc lập, không đại diện cho Bộ Tư pháp Hàn Quốc (법무부) hay 한국이민재단 (kiiptest.org). Toàn bộ nội dung luyện tập đều được biên soạn độc lập, cam kết không vi phạm bản quyền của bất kỳ cá nhân hay tổ chức nào.\n\n" +
        "2. ĐIỀU KHOẢN SỬ DỤNG (이용약관):\n" +
        "• Bản quyền PRO cấp quyền sử dụng cá nhân trên 01 thiết bị. Nghiêm cấm sao chép mã nguồn, chụp màn hình hàng loạt hoặc phân phối lại trái phép.\n\n" +
        "3. DÙNG THỬ 24 GIỜ & CHÍNH SÁCH HOÀN TIỀN NỘI DUNG SỐ (환불정책):\n" +
        "• Người dùng được sử dụng miễn phí 100% tính năng PRO trong 24 giờ đầu tiên để trải nghiệm đầy đủ và kiểm tra tương thích thiết bị trước khi thanh toán.\n" +
        "• Theo Điều 17 Luật Bảo vệ Người tiêu dùng trong Thương mại Điện tử Hàn Quốc (전자상거래법), đối với nội dung số đã cung cấp đầy đủ thời gian dùng thử trước khi mua, sau khi Mã Kích Hoạt PRO (10.000 KRW) được cấp và kích hoạt thành công, giao dịch không áp dụng hoàn tiền do thay đổi ý định, trừ trường hợp lỗi kỹ thuật nghiêm trọng từ phần mềm không thể khắc phục trong 7 ngày.\n\n" +
        "4. CHÍNH SÁCH QUYỀN RIÊNG TƯ (개인정보처리방침):\n" +
        "• Ứng dụng không thu thập họ tên, số điện thoại hay số thẻ cư trú (ARC). Dữ liệu tiến độ học tập chỉ lưu cục bộ trên trình duyệt của bạn (localStorage).\n\n" +
        "5. THÔNG TIN NGƯỜI BÁN & KÊNH HỖ TRỢ (사업자 정보 및 문의처):\n" +
        "• Dịch vụ: " + SELLER_INFO.brand + "\n" +
        "• Người phụ trách: " + SELLER_INFO.owner + "\n" +
        "• Thông tin đăng ký: " + SELLER_INFO.bizNo + "\n" +
        "• Kênh hỗ trợ khách hàng: " + SELLER_INFO.contact
    },
    ko: {
      footer: "⚠️ 면책 고지 및 저작권 준수 안내: K-LIFE STUDY PRO는 재한 외국인의 한국어 자습과 사회생활 안내를 돕기 위한 독립 학습 도구이며, 대한민국 법무부 및 한국이민재단(kiiptest.org)과 공식적인 제휴·인증 관계가 없습니다. 수록된 모든 문항과 자료는 자체 제작된 연습 콘텐츠이며 타인의 저작권을 침해하지 않음을 약속합니다.",
      btn: "⚖️ 이용약관 • 환불규정 • 개인정보처리방침 • 문의처",
      modalTitle: "⚖️ 이용약관, 환불 규정 및 개인정보처리방침",
      modalBody:
        "1. 비공식 학습 도구 고지 및 저작권 준수:\n" +
        "• 본 앱은 재한 외국인의 학습과 생활 적응을 지원하기 위해 제작된 독립 소프트웨어이며, 법무부 및 한국이민재단과 무관합니다.\n" +
        "• 모든 문제, 모범 답안, 구술 문항 및 다국어 데이터는 자체 제작된 저작물로서 어떠한 저작권도 침해하지 않으며, 무단 복제·캡처·재배포를 금지합니다.\n\n" +
        "2. 이용약관:\n" +
        "• 구매한 PRO 라이선스는 1개 기기 영구 귀속형 개인 사용권이며 타인에게 양도하거나 공유할 수 없습니다.\n\n" +
        "3. 24시간 무료 체험 및 디지털 콘텐츠 환불 규정 (전자상거래법 준수):\n" +
        "• 최초 실행 시 24시간 동안 PRO 전체 기능을 무료로 체험하여 기기 호환성과 학습 내용을 충분히 확인할 수 있습니다.\n" +
        "• 전자상거래법 제17조 제2항에 따라 사전에 무료 체험 기회가 충분히 제공된 디지털 콘텐츠이므로, 라이선스 키 발급 및 기기 활성화 완료 후에는 단순 변심에 의한 청약철회(환불)가 제한됩니다. 단, 소프트웨어의 중대한 기술적 결함으로 정상 이용이 불가능하고 7일 이내에 복구되지 않는 경우 전액 환불해 드립니다.\n\n" +
        "4. 개인정보처리방침:\n" +
        "• 본 앱은 성명, 전화번호, 외국인등록번호 등 개인식별정보를 수집하지 않으며, 학습 기록은 이용자 기기의 브라우저 저장소에만 보관됩니다.\n\n" +
        "5. 판매자 정보 및 고객 문의처:\n" +
        "• 서비스명: " + SELLER_INFO.brand + "\n" +
        "• 대표자: " + SELLER_INFO.owner + "\n" +
        "• 사업자 정보: " + SELLER_INFO.bizNo + "\n" +
        "• 고객지원 연락처: " + SELLER_INFO.contact
    },
    en: {
      footer: "⚠️ Disclaimer & Copyright Commitment: K-LIFE STUDY PRO is an independent Korean self-study and social life guide tool for foreigners in Korea. It is NOT affiliated with, endorsed by, or certified by the Ministry of Justice (법무부) or Korea Immigration Service Foundation (한국이민재단). All questions and study materials are independently authored with strict respect for intellectual property rights.",
      btn: "⚖️ Terms • Refund • Privacy • Contact",
      modalTitle: "⚖️ TERMS OF USE, REFUND & PRIVACY POLICY",
      modalBody:
        "1. PURPOSE & COPYRIGHT COMPLIANCE:\n" +
        "• Built to support Korean learning and daily life guidance for foreigners in Korea.\n" +
        "• This is an independent study tool unrelated to the Ministry of Justice or KISF (kiiptest.org). All content is self-authored without infringing any third-party copyrights.\n\n" +
        "2. TERMS OF USE:\n" +
        "• Each PRO license grants a personal, non-transferable lifetime right on one device.\n\n" +
        "3. 24-HOUR FREE TRIAL & REFUND POLICY:\n" +
        "• Users get 24 hours of full PRO access upon first launch to test compatibility and quality.\n" +
        "• Under Article 17(2) of the Korean E-Commerce Act, because a full trial is provided prior to purchase, once a PRO License Key (10,000 KRW) is issued and activated, refunds for change of mind are restricted, except for unresolvable technical defects not fixed within 7 days.\n\n" +
        "4. PRIVACY POLICY:\n" +
        "• We do not collect names, phone numbers, or Alien Registration Numbers. Progress is stored locally in your browser.\n\n" +
        "5. SELLER INFO & SUPPORT CONTACT:\n" +
        "• Service: " + SELLER_INFO.brand + "\n" +
        "• Representative: " + SELLER_INFO.owner + "\n" +
        "• Business Info: " + SELLER_INFO.bizNo + "\n" +
        "• Support Contact: " + SELLER_INFO.contact
    }
  };

  function getPack() {
    var sel = document.getElementById("lang-select");
    var code = (sel && sel.value) || localStorage.getItem("kiip_v2_lang") || "vi";
    return LEGAL_DATA[code] || LEGAL_DATA.en;
  }

  function openLegalModal() {
    var p = getPack();
    var m = document.getElementById("kiip-legal-modal");
    if (!m) {
      m = document.createElement("div");
      m.id = "kiip-legal-modal";
      m.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,0.82);z-index:10001;display:flex;align-items:center;justify-content:center;padding:14px;";
      document.body.appendChild(m);
    }
    m.innerHTML = '<div class="card" style="max-width:620px;width:100%;max-height:84vh;overflow-y:auto;line-height:1.6;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;border-bottom:1px solid #e2e8f0;padding-bottom:8px;">' +
      '<strong style="color:#0f172a;font-size:15px;">' + p.modalTitle + '</strong>' +
      '<button type="button" id="klm-close" class="btn btn-xs btn-outline">✕</button></div>' +
      '<div style="white-space:pre-line;font-size:13.5px;color:#334155;">' + p.modalBody + '</div></div>';
    m.style.display = "flex";
    m.querySelector("#klm-close").onclick = function () { m.style.display = "none"; };
  }

  function renderLegalFooter() {
    var p = getPack();
    var ft = document.getElementById("kiip-legal-footer");
    if (!ft) {
      ft = document.createElement("footer");
      ft.id = "kiip-legal-footer";
      ft.style.cssText = "max-width:1100px;margin:22px auto 32px;padding:14px 16px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;font-size:12.5px;color:#475569;line-height:1.55;";
      document.body.appendChild(ft);
    }
    ft.innerHTML = '<div>' + p.footer + '</div>' +
      '<div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
      '<span style="font-size:12px;color:#64748b;">© 2026 ' + SELLER_INFO.brand + '</span>' +
      '<button type="button" id="btn-open-legal" class="btn btn-xs btn-outline">' + p.btn + '</button></div>';
    ft.querySelector("#btn-open-legal").onclick = openLegalModal;
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", renderLegalFooter);
  } else {
    renderLegalFooter();
  }
  setInterval(function () {
    var sel = document.getElementById("lang-select");
    if (sel && !sel._legalHooked) {
      sel._legalHooked = true;
      sel.addEventListener("change", renderLegalFooter);
    }
  }, 400);
})();
