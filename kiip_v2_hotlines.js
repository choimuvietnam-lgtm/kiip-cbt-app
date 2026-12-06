(function () {
  "use strict";

  var UI_HOTLINE = {
    vi: { tab: "📞 Tổng Đài & Gọi Điện", callBtn: "📞 Gọi ngay", freeTag: "Miễn phí 100%", paidTag: "Tính cước viễn thông", askFree: "🚨 Xác nhận gọi số khẩn cấp {num} ({name})?\n• Cuộc gọi hoàn toàn MIỄN PHÍ.\n• Lưu ý: Chỉ gọi khi thực sự cần thiết, không bấm thử.", askPaid: "📞 Thông báo cước cuộc gọi:\nKết nối tới {num} ({name}) có thể phát sinh cước viễn thông thông thường theo gói cước điện thoại của bạn.\n\nBạn có xác nhận kết nối cuộc gọi ngay không?" },
    en: { tab: "📞 Hotlines & Call Guide", callBtn: "📞 Call Now", freeTag: "100% Free", paidTag: "Standard Call Rate", askFree: "🚨 Confirm emergency call to {num} ({name})?\n• This call is 100% FREE.\n• Please call only for real emergencies.", askPaid: "📞 Call Charge Notice:\nCalling {num} ({name}) may incur standard carrier call charges depending on your mobile plan.\n\nDo you confirm connecting the call now?" },
    zh: { tab: "📞 援助热线与拨号指南", callBtn: "📞 立即拨打", freeTag: "100%免费", paidTag: "按常规通话计费", askFree: "🚨 确认拨打紧急电话 {num} ({name}) 吗？\n• 此通话完全免费。\n• 请仅在真正紧急时拨打。", askPaid: "📞 通话资费提示：\n拨打 {num} ({name}) 可能会根据您的手机套餐产生常规通话费用。\n\n您确认现在接通通话吗？" },
    th: { tab: "📞 สายด่วนและวิธีโทร", callBtn: "📞 โทรเลย", freeTag: "โทรฟรี 100%", paidTag: "คิดค่าโทรตามโปรโมชัน", askFree: "🚨 ยืนยันการโทรฉุกเฉินไปยัง {num} ({name})?\n• โทรฟรี 100%\n• โปรดโทรเฉพาะกรณีฉุกเฉินจริงเท่านั้น", askPaid: "📞 แจ้งเตือนค่าบริการโทรศัพท์:\nการโทรไปยัง {num} ({name}) อาจมีค่าบริการตามแพ็กเกจมือถือของคุณ\n\nคุณยืนยันที่จะเชื่อมต่อสายตอนนี้หรือไม่?" },
    id: { tab: "📞 Hotline & Panduan Telepon", callBtn: "📞 Telepon Sekarang", freeTag: "Gratis 100%", paidTag: "Tarif Telepon Standar", askFree: "🚨 Konfirmasi panggilan darurat ke {num} ({name})?\n• Panggilan ini 100% GRATIS.\n• Hubungi hanya untuk keadaan darurat.", askPaid: "📞 Pemberitahuan Biaya Telepon:\nMenghubungi {num} ({name}) dapat dikenakan biaya panggilan standar sesuai paket seluler Anda.\n\nApakah Anda setuju menyambungkan panggilan sekarang?" },
    ru: { tab: "📞 Горячие линии и звонки", callBtn: "📞 Позвонить", freeTag: "Бесплатно 100%", paidTag: "Обычный тариф связи", askFree: "🚨 Подтвердите экстренный вызов на {num} ({name})?\n• Звонок БЕСПЛАТНЫЙ.\n• Звоните только в экстренных случаях.", askPaid: "📞 Уведомление о стоимости звонка:\nЗвонок на номер {num} ({name}) может оплачиваться по стандартному тарифу вашего оператора.\n\nПодтверждаете соединение?" },
    uz: { tab: "📞 Ishonch telefonlari", callBtn: "📞 Qoʻngʻiroq qilish", freeTag: "100% Bepul", paidTag: "Oddiy aloqa tarifi", askFree: "🚨 {num} ({name}) favqulodda raqamiga qoʻngʻiroq qilishni tasdiqlaysizmi?\n• Qoʻngʻiroq mutlaqo BEPUL.", askPaid: "📞 Qoʻngʻiroq toʻlovi haqida ogohlantirish:\n{num} ({name}) raqamiga ulanish mobil tarifingiz boʻyicha xarajat keltirishi mumkin.\n\nQoʻngʻiroqni ulashni tasdiqlaysizmi?" },
    ne: { tab: "📞 हटलाइन र कल गाइड", callBtn: "📞 अहिले कल गर्नुहोस्", freeTag: "१००% निःशुल्क", paidTag: "सामान्य कल शुल्क लाग्ने", askFree: "🚨 आपतकालीन नम्बर {num} ({name}) मा कल गर्ने पुष्टि गर्नुहुन्छ?\n• यो कल पूर्ण रूपमा निःशुल्क छ।", askPaid: "📞 कल शुल्क सूचना:\n{num} ({name}) मा कल गर्दा तपाईंको मोबाइल प्याकेज अनुसार सामान्य शुल्क लाग्न सक्छ।\n\nके तपाईं अहिले कल जोड्न चाहनुहुन्छ?" },
    km: { tab: "📞 លេខទូរស័ព្ទជំនួយ", callBtn: "📞 ហៅឥឡូវនេះ", freeTag: "ឥតគិតថ្លៃ ១០០%", paidTag: "គិតថ្លៃសេវាទូរស័ព្ទធម្មតា", askFree: "🚨 បញ្ជាក់ការហៅបន្ទាន់ទៅកាន់ {num} ({name})?\n• ការហៅនេះឥតគិតថ្លៃ ១០០%។", askPaid: "📞 ការជូនដំណឹងអំពីថ្លៃសេវាទូរស័ព្ទ៖\nការហៅទៅកាន់ {num} ({name}) អាចអស់ថ្លៃសេវាទូរស័ព្ទតាមគម្រោងរបស់អ្នក។\n\nតើអ្នកយល់ព្រមភ្ជាប់ការហៅឥឡូវនេះទេ?" },
    mn: { tab: "📞 Тусламжийн утас", callBtn: "📞 Одоо залгах", freeTag: "100% Үнэгүй", paidTag: "Энгийн ярианы тариф", askFree: "🚨 {num} ({name}) яаралтай дугаар руу залгахыг баталгаажуулах уу?\n• Дуудлага 100% ҮНЭГҮЙ.", askPaid: "📞 Ярианы төлбөрийн анхааруулга:\n{num} ({name}) дугаар руу залгахад таны багцын дагуу төлбөр гарч болзошгүй.\n\nОдоо холбох уу?" },
    my: { tab: "📞 အရေးပေါ်ဖုန်းနံပါတ်များ", callBtn: "📞 ယခုဖုန်းခေါ်မည်", freeTag: "၁၀၀% အခမဲ့", paidTag: "ပုံမှန်ဖုန်းခကျသင့်နိုင်သည်", askFree: "🚨 အရေးပေါ်နံပါတ် {num} ({name}) သို့ ခေါ်ဆိုရန် အတည်ပြုပါသလား?\n• ဤခေါ်ဆိုမှုသည် လုံးဝ အခမဲ့ ဖြစ်ပါသည်။", askPaid: "📞 ဖုန်းခေါ်ဆိုခ သတိပေးချက်-\n{num} ({name}) သို့ ခေါ်ဆိုပါက သင့်ဖုန်းအစီအစဉ်အရ ပုံမှန်ဖုန်းခ ကျသင့်နိုင်ပါသည်။\n\nယခု ဖုန်းခေါ်ဆိုရန် အတည်ပြုပါသလား?" },
    tl: { tab: "📞 Mga Hotline at Tawag", callBtn: "📞 Tumawag Ngayon", freeTag: "100% Libre", paidTag: "May Karaniwang Bayad", askFree: "🚨 Kumpirmahin ang emergency call sa {num} ({name})?\n• Ang tawag na ito ay 100% LIBRE.", askPaid: "📞 Abiso sa Bayad sa Tawag:\nAng pagtawag sa {num} ({name}) ay maaaring may karaniwang singil ayon sa iyong mobile plan.\n\nKumpirmahin ba ang pagtawag ngayon?" },
    lo: { tab: "📞 ສາຍດ່ວນ ແລະ ວິທີໂທ", callBtn: "📞 ໂທດຽວນີ້", freeTag: "ໂທຟຣີ 100%", paidTag: "ຄິດຄ່າໂທຕາມແພັກເກັດ", askFree: "🚨 ຢືນຢັນການໂທສຸກເສີນຫາ {num} ({name})?\n• ການໂທນີ້ແມ່ນ ຟຣີ 100%.", askPaid: "📞 ແຈ້ງເຕືອນຄ່າບໍລິການໂທລະສັບ:\nການໂທຫາ {num} ({name}) ອາດມີຄ່າບໍລິການຕາມແພັກເກັດມືຖືຂອງທ່ານ.\n\nທ່ານຢືນຢັນທີ່ຈະເຊື່ອມຕໍ່ສາຍດຽວນີ້ບໍ່?" }
  };

  var HOTLINE_DATA = [
    { num: "1345", free: false, name: "외국인종합안내센터 (Tổng đài Xuất nhập cảnh Hàn Quốc)", desc: "Tổng đài quan trọng nhất cho người nước ngoài: tư vấn visa, gia hạn cư trú, đổi địa chỉ, đăng ký lớp KIIP bằng 20 ngôn ngữ (09:00 ~ 22:00).", how: "Bấm 1345 → Bấm 1 (có thẻ cư trú ARC) hoặc 2 (chưa có ARC) → Chọn nhánh ngôn ngữ (Anh: 1*, Trung: 2*, Nhật: 3*, Việt: 4*, Thái: 5*, Indo: 6*, Nga: 7*, Mông Cổ: 8*...)." },
    { num: "112", free: true, name: "범죄신고 (Cảnh sát / Báo tội phạm & Lừa đảo)", desc: "Hỗ trợ phiên dịch tiếng nước ngoài 24/7 khi bị mất cắp, bạo lực, lừa đảo Voice Phishing.", how: "Bấm thẳng 112 (không bấm mã vùng). Gọi miễn phí ngay cả khi khóa màn hình hoặc hết tiền." },
    { num: "119", free: true, name: "화재·응급환자 (Cứu hỏa / Cấp cứu y tế)", desc: "Gọi xe cấp cứu, báo cháy, tai nạn nghiêm trọng 24/7 (có kết nối phiên dịch y tế 3 bên).", how: "Bấm thẳng 119. Nói rõ địa chỉ hoặc đọc tên tòa nhà, ga tàu điện, cột đèn đường gần nhất." },
    { num: "1577-1366", free: false, name: "다누리콜센터 (Tổng đài Gia đình đa văn hóa Danuri)", desc: "Tư vấn đời sống, bạo lực gia đình, hỗ trợ phiên dịch 3 bên 24/7 bằng 13 ngôn ngữ.", how: "Bấm đủ 1577-1366 → Nghe hướng dẫn và bấm phím chọn tiếng mẹ đẻ để gặp tổng đài viên." },
    { num: "1350", free: false, name: "고용노동부 고객상담센터 (Bộ Việc làm & Lao động)", desc: "Khiếu nại nợ lương (임금체불), trợ cấp thôi việc, tai nạn lao động, chuyển xưởng.", how: "Bấm 1350 → Bấm phím 2 (Tư vấn người nước ngoài) → Chọn ngôn ngữ hỗ trợ." },
    { num: "1577-0071", free: false, name: "외국인력상담센터 (Trung tâm Hỗ trợ Lao động EPS)", desc: "Tư vấn chuyên sâu cho lao động visa E-9, H-2 về hợp đồng, bảo hiểm hồi hương.", how: "Bấm 1577-0071 → Chọn nhánh ngôn ngữ quốc gia của bạn." },
    { num: "1577-1000", free: false, name: "국민건강보험공단 (Tổng đài Bảo hiểm Y tế Quốc dân)", desc: "Kiểm tra đóng phí bảo hiểm y tế, đăng ký người phụ thuộc, hoàn tiền viện phí.", how: "Bấm 1577-1000 (hoặc 033-811-2000 cho đường dây tư vấn tiếng nước ngoài)." },
    { num: "132", free: false, name: "대한법률구조공단 (Tổng công ty Trợ giúp Pháp lý)", desc: "Tư vấn pháp luật miễn phí về tranh chấp thuê nhà (tiền cọc), lao động, dân sự.", how: "Bấm thẳng 132 trong giờ hành chính (09:00 ~ 18:00)." },
    { num: "1339", free: true, name: "질병관리청 콜센터 (Trung tâm Kiểm soát Dịch bệnh)", desc: "Tư vấn bệnh truyền nhiễm, tiêm chủng, cấp cứu y tế khẩn cấp 24/7.", how: "Bấm thẳng 1339 (miễn phí cước gọi trên toàn quốc)." },
    { num: "110", free: true, name: "정부민원안내콜센터 (Tổng đài Hành chính Chính phủ)", desc: "Hướng dẫn mọi thủ tục hành chính công, kết nối phiên dịch đa ngôn ngữ.", how: "Bấm thẳng 110 (miễn phí cước gọi)." },
    { num: "1332", free: false, name: "금융감독원 콜센터 (Cơ quan Giám sát Tài chính)", desc: "Báo khóa tài khoản khẩn cấp khi bị lừa đảo chuyển tiền qua mạng / Voice Phishing.", how: "Bấm thẳng 1332 để yêu cầu phong tỏa tài khoản lừa đảo ngay lập tức." },
    { num: "120", free: false, name: "다산콜센터 (Tổng đài Giải đáp Đời sống & Giao thông Đô thị)", desc: "Hỏi đường, tìm đồ thất lạc trên xe buýt/tàu điện, hỏi lịch thu gom rác địa phương.", how: "Bấm 120 (hoặc mã vùng + 120 nếu gọi từ tỉnh khác)." }
  ];
  var CALL_GUIDE = [
    { title: "1. Quy tắc bấm số tổng đài tại Hàn Quốc (Không bấm mã vùng)", body: "Các đầu số ngắn 3–4 chữ số như 1345, 112, 119, 1350, 132, 110 và đầu số 1577-XXXX bấm trực tiếp từ điện thoại di động, tuyệt đối KHÔNG thêm mã vùng (02, 031...) phía trước." },
    { title: "2. Cách gọi khẩn cấp 112 / 119 khi SIM hết tiền hoặc khóa máy", body: "Trên màn hình khóa điện thoại, bấm vào nút 'Cuộc gọi khẩn cấp' (긴급통화 / Emergency Call), nhập 112 (Cảnh sát) hoặc 119 (Cấp cứu/Cứu hỏa) rồi bấm gọi. Cuộc gọi luôn được ưu tiên kết nối miễn phí 100%." },
    { title: "3. Mẹo báo vị trí chính xác cho xe cấp cứu / cảnh sát", body: "Nếu không nhớ địa chỉ nhà, hãy nhìn lên cột đèn đường gần nhất (có biển số quản lý 전봇대 번호) hoặc đọc tên cửa hàng tiện lợi (GS25, CU), ga tàu điện ngầm gần nhất." }
  ];

  var PHRASES = [
    { cat: "🌐 Nhờ phiên dịch", ko: "한국어를 잘 못해요. 통역 서비스를 연결해 주세요.", mean: "Tôi không giỏi tiếng Hàn. Xin hãy kết nối dịch vụ phiên dịch giúp tôi." },
    { cat: "🌐 Nhờ phiên dịch", ko: "베트남어(영어/중국어) 통역사를 부탁합니다.", mean: "Xin cho tôi gặp phiên dịch viên tiếng Việt (tiếng Anh / tiếng Trung)." },
    { cat: "🛂 Xuất nhập cảnh (1345)", ko: "체류기간 연장 허가 신청 방법을 알고 싶습니다.", mean: "Tôi muốn biết cách đăng ký gia hạn thời hạn lưu trú." },
    { cat: "🛂 Xuất nhập cảnh (1345)", ko: "이사를 해서 체류지 변경신고를 하려고 합니다.", mean: "Tôi đã chuyển nhà nên muốn khai báo thay đổi nơi cư trú." },
    { cat: "🛂 Xuất nhập cảnh (1345)", ko: "외국인등록증을 분실했는데 재발급 절차가 어떻게 됩니까?", mean: "Tôi làm mất thẻ cư trú người nước ngoài (ARC), thủ tục cấp lại thế nào ạ?" },
    { cat: "🛂 Xuất nhập cảnh (1345)", ko: "사회통합프로그램(KIIP) 사전평가 신청 기간을 알려 주세요.", mean: "Xin cho tôi biết thời gian đăng ký thi xếp lớp đầu vào chương trình KIIP." },
    { cat: "🚑 Cấp cứu & Cứu hỏa (119)", ko: "여기는 [주소/지하철역] 근처입니다. 구급차를 빨리 보내 주세요.", mean: "Ở đây là gần [Địa chỉ / Ga tàu điện]. Xin hãy gửi xe cấp cứu tới gấp." },
    { cat: "🚑 Cấp cứu & Cứu hỏa (119)", ko: "사람이 쓰러져서 의식이 없습니다. 빨리 와 주세요.", mean: "Có người ngất xỉu và bất tỉnh rồi. Xin hãy đến nhanh giúp tôi." },
    { cat: "🚑 Cấp cứu & Cứu hỏa (119)", ko: "불이 났어요! 소방차를 빨리 보내 주세요.", mean: "Cháy rồi! Xin hãy gửi xe cứu hỏa tới ngay lập tức." },
    { cat: "🚑 Cấp cứu & Cứu hỏa (119)", ko: "작업 중에 기계를 다루다가 손을 크게 다쳤습니다.", mean: "Trong lúc làm việc vận hành máy móc tôi bị thương nặng ở tay." },
    { cat: "🚓 Cảnh sát & Lừa đảo (112)", ko: "지갑과 여권을 잃어버렸습니다. 분실신고를 하고 싶어요.", mean: "Tôi bị mất ví và hộ chiếu. Tôi muốn khai báo mất đồ." },
    { cat: "🚓 Cảnh sát & Lừa đảo (112)", ko: "보이스피싱 전화를 받고 돈을 송금했어요. 계좌를 정지해 주세요.", mean: "Tôi nhận cuộc gọi lừa đảo và đã chuyển tiền. Xin hãy khóa tài khoản giúp tôi." },
    { cat: "🚓 Cảnh sát & Lừa đảo (112)", ko: "교통사고가 났습니다. 경찰과 구급차를 보내 주세요.", mean: "Có tai nạn giao thông xảy ra. Xin hãy cử cảnh sát và xe cấp cứu tới." },
    { cat: "💼 Lao động & Tiền lương (1350)", ko: "회사에서 석 달째 월급을 주지 않아서 임금체불 신고를 하고 싶습니다.", mean: "Công ty 3 tháng rồi không trả lương nên tôi muốn khiếu nại nợ lương." },
    { cat: "💼 Lao động & Tiền lương (1350)", ko: "1년 이상 일하고 퇴직했는데 퇴직금을 못 받았습니다.", mean: "Tôi làm trên 1 năm và nghỉ việc nhưng chưa nhận được tiền trợ cấp thôi việc." },
    { cat: "💼 Lao động & Tiền lương (1350)", ko: "사업장 변경(이직) 절차와 필요한 서류를 상담받고 싶습니다.", mean: "Tôi muốn được tư vấn thủ tục chuyển xưởng và giấy tờ cần thiết." },
    { cat: "🏠 Thuê nhà & Pháp lý (132)", ko: "계약이 끝났는데 집주인이 보증금을 돌려주지 않습니다.", mean: "Hết hạn hợp đồng rồi nhưng chủ nhà không trả lại tiền đặt cọc cho tôi." },
    { cat: "🏠 Thuê nhà & Pháp lý (132)", ko: "전입신고와 확정일자를 받으려면 어떤 서류가 필요합니까?", mean: "Để khai báo chuyển đến và đóng dấu xác nhận ngày hợp đồng nhà cần giấy tờ gì?" },
    { cat: "🏥 Bảo hiểm & Y tế (1577-1000)", ko: "건강보험료 자동이체를 신청하고 싶습니다.", mean: "Tôi muốn đăng ký tự động trích nộp phí bảo hiểm y tế." },
    { cat: "🏥 Bảo hiểm & Y tế (1577-1000)", ko: "가족을 건강보험 피부양자로 등록하려면 어떻게 해야 합니까?", mean: "Để đăng ký người thân làm người phụ thuộc bảo hiểm y tế thì phải làm thế nào?" }
  ];
  function getLang() {
    var sel = document.getElementById("lang-select");
    return (sel && sel.value) || localStorage.getItem("kiip_v2_lang") || "vi";
  }

  function speakKo(txt) {
    if (!("speechSynthesis" in window) || !txt) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(txt);
    u.lang = "ko-KR"; u.rate = 0.9;
    window.speechSynthesis.speak(u);
  }

  function triggerSafeCall(item) {
    if (!item) return;
    var lang = getLang();
    var pack = UI_HOTLINE[lang] || UI_HOTLINE.en;
    var msg = (item.free ? pack.askFree : pack.askPaid)
      .replace("{num}", item.num)
      .replace("{name}", item.name);
    if (confirm(msg)) {
      window.location.href = "tel:" + item.num.replace(/[^0-9]/g, "");
    }
  }

  function renderHotlinesPanel() {
    var panel = document.getElementById("panel-hotlines");
    if (!panel) return;
    var lang = getLang();
    var pack = UI_HOTLINE[lang] || UI_HOTLINE.en;

    var guideHtml = '<section class="card" style="background:#eff6ff;border:1.5px solid #93c5fd;">' +
      '<h3 style="margin-top:0;color:#1e3a8a;">📖 Hướng Dẫn Gọi Điện & Nhờ Phiên Dịch Tại Hàn Quốc</h3>' +
      CALL_GUIDE.map(function (g) {
        return '<div style="margin-bottom:8px;"><strong>' + g.title + '</strong><div style="font-size:13.5px;color:#334155;">' + g.body + '</div></div>';
      }).join("") +
      '<div style="margin-top:10px;padding-top:8px;border-top:1px dashed #93c5fd;"><strong>🗣️ 20 Câu Mẫu Tiếng Hàn Thực Chiến Khi Gọi Tổng Đài:</strong>' +
      PHRASES.map(function (p, i) {
        return '<div style="background:#fff;padding:8px 10px;border-radius:7px;margin-top:6px;border:1px solid #cbd5e1;display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
          '<div><span class="badge-tag" style="margin-right:6px;">' + p.cat + '</span><strong style="color:#0f172a;">' + (i + 1) + '. ' + p.ko + '</strong><div class="trans-sub">' + p.mean + '</div></div>' +
          '<button type="button" class="btn btn-xs btn-outline hl-spk" data-t="' + p.ko + '">🔊</button></div>';
      }).join("") + '</div></section>';

    var cardsHtml = HOTLINE_DATA.map(function (it, idx) {
      var badge = it.free
        ? '<span style="background:#dcfce7;color:#15803d;padding:2px 8px;border-radius:99px;font-size:11.5px;font-weight:800;">' + pack.freeTag + '</span>'
        : '<span style="background:#fef3c7;color:#b45309;padding:2px 8px;border-radius:99px;font-size:11.5px;font-weight:800;">' + pack.paidTag + '</span>';
      return '<article class="card"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
        '<div><strong style="font-size:19px;color:#dc2626;">' + it.num + '</strong> — <strong>' + it.name + '</strong> ' + badge + '</div>' +
        '<button type="button" class="btn btn-primary btn-sm hl-call" data-i="' + idx + '">' + pack.callBtn + '</button></div>' +
        '<div style="margin:6px 0 4px;font-size:14px;">' + it.desc + '</div>' +
        '<div style="font-size:13px;color:#1d4ed8;background:#f8fafc;padding:6px 9px;border-radius:6px;">💡 ' + it.how + '</div></article>';
    }).join("");

    panel.innerHTML = guideHtml + cardsHtml;
    panel.querySelectorAll(".hl-spk").forEach(function (b) { b.onclick = function () { speakKo(b.dataset.t); }; });
    panel.querySelectorAll(".hl-call").forEach(function (b) {
      b.onclick = function () { triggerSafeCall(HOTLINE_DATA.at(Number(b.dataset.i))); };
    });
  }

  function initHotlines() {
    var tabBtn = document.querySelector('#main-tabs .tab-btn[data-tab="panel-hotlines"]');
    var sel = document.getElementById("lang-select");
    if (tabBtn) {
      tabBtn.textContent = (UI_HOTLINE[getLang()] || UI_HOTLINE.en).tab;
      tabBtn.addEventListener("click", renderHotlinesPanel);
    }
    if (sel) {
      sel.addEventListener("change", function () {
        if (tabBtn) tabBtn.textContent = (UI_HOTLINE[getLang()] || UI_HOTLINE.en).tab;
        renderHotlinesPanel();
      });
    }
    renderHotlinesPanel();
  }

  initHotlines();
})();
