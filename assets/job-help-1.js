/* job.aidodo.kr — 8개국 공식 호소처 1클릭 가이드 (1/2: 한국·일본·베트남·미국)
   출처: 조사미 리서치 「2026-12-21-job-life-info-scope」 §2-3 ⑤ — 보고서에 검증된 기관명·전화·운영시간·언어·URL만 수록.
   ※ 추측 전화번호·운영시간 없음. 변경 가능성이 있으므로 방문·전화 전 공식 사이트 확인 고지. 확인 기준일 2026-12-21. */
window.JOB_HELP = window.JOB_HELP || { checked: "2026-12-21", countries: {} };
(function () {
  "use strict";
  function P(ko, en, vi, ja, zh) { return { ko: ko, en: en, vi: vi, ja: ja, zh: zh }; }
  var H = window.JOB_HELP;

  H.situations = [
    { id: "wage", icon: "💰", label: P("임금체불·최저임금", "Unpaid wages · minimum wage", "Chậm lương · lương tối thiểu", "賃金未払い・最低賃金", "拖欠工资·最低工资") },
    { id: "dismissal", icon: "🚪", label: P("부당해고·계약 위반", "Unfair dismissal · contract breach", "Sa thải trái luật · vi phạm hợp đồng", "不当解雇・契約違反", "不当解雇·合同违约") },
    { id: "injury", icon: "🩹", label: P("산재·업무상 부상", "Workplace injury", "Tai nạn lao động", "労災・仕事中のけが", "工伤·职业伤害") },
    { id: "harass", icon: "📢", label: P("괴롭힘·폭언·폭행", "Harassment · abuse", "Quấy rối · bạo hành", "嫌がらせ・暴言・暴行", "骚扰·辱骂·暴力") },
    { id: "passport", icon: "🛂", label: P("여권 압수·강제노동", "Passport confiscation · forced labour", "Giữ hộ chiếu · lao động cưỡng bức", "旅券押収・強制労働", "扣留护照·强迫劳动") },
    { id: "visa", icon: "📄", label: P("비자·체류·고용변경", "Visa · stay · changing employer", "Visa · cư trú · đổi nơi làm việc", "ビザ・在留・雇用変更", "签证·居留·变更雇主") },
    { id: "housing", icon: "🏠", label: P("주거·보증금·임대 사기", "Housing · deposit · rental scam", "Nhà ở · tiền cọc · lừa đảo thuê nhà", "住まい・敷金・賃貸詐欺", "住房·押金·租房诈骗") },
    { id: "broker", icon: "⚠️", label: P("불법 브로커·채용비 사기", "Illegal broker · recruitment fee scam", "Môi giới bất hợp pháp · lừa phí tuyển dụng", "違法ブローカー・紹介料詐欺", "非法中介·招聘费诈骗") },
    { id: "health", icon: "🏥", label: P("의료·보험·병원", "Healthcare · insurance · hospital", "Y tế · bảo hiểm · bệnh viện", "医療・保険・病院", "医疗·保险·医院") },
    { id: "emergency", icon: "🚨", label: P("긴급 상황", "Emergency", "Khẩn cấp", "緊急時", "紧急情况") }
  ];

  Object.assign(H.countries, {
    /* ── 🇰🇷 한국 ─────────────────────────────────────────── */
    KR: {
      flag: "🇰🇷",
      name: P("한국", "South Korea", "Hàn Quốc", "韓国", "韩国"),
      agencies: {
        g1350: {
          name: P("고용노동부 고객상담센터", "Ministry of Employment and Labor — Customer Counseling Center", "Tổng đài tư vấn Bộ Việc làm và Lao động", "雇用労働部 顧客相談センター", "雇佣劳动部 顾客咨询中心"),
          phones: [{ num: "1350", tag: "1350" }],
          hours: P("평일 09:00~18:00", "Mon–Fri 09:00–18:00", "Thứ 2–6 09:00–18:00", "平日 09:00~18:00", "周一至周五 09:00–18:00"),
          langs: P("한국어 (통역은 외국인종합안내센터 1345 연계)", "Korean (interpreting via 1345)", "Tiếng Hàn (phiên dịch qua 1345)", "韓国語（通訳は1345連携）", "韩语（翻译经1345对接）"),
          url: "https://www.moel.go.kr", site: "moel.go.kr"
        },
        hrd: {
          name: P("외국인력상담센터 (HRD Korea)", "Foreign Workforce Counseling Center (HRD Korea)", "Trung tâm tư vấn lao động nước ngoài (HRD Korea)", "外国人雇用相談センター（HRD Korea）", "外国人力咨询中心 (HRD Korea)"),
          phones: [{ num: "1577-0071", tag: P("17개 언어", "17 languages", "17 ngôn ngữ", "17言語", "17种语言") }],
          hours: P("운영시간은 공식 안내 확인", "Check official hours", "Xem giờ hoạt động chính thức", "運営時間は公式案内で確認", "运营时间请以官方为准"),
          langs: P("17개 언어", "17 languages", "17 ngôn ngữ", "17言語", "17种语言"),
          url: "https://eps.hrdkorea.or.kr", site: "eps.hrdkorea.or.kr"
        },
        i1345: {
          name: P("외국인종합안내센터 (1345)", "Foreigner Information Center (1345)", "Tổng đài thông tin cho người nước ngoài (1345)", "外国人総合案内センター（1345）", "外国人综合咨询中心 (1345)"),
          phones: [{ num: "1345", tag: P("24시간", "24 hours", "24 giờ", "24時間", "24小时") }],
          hours: P("24시간", "24 hours", "24 giờ", "24時間", "24小时"),
          langs: P("20개 언어 (야간·휴일은 한국어·영어·중국어)", "20 languages (nights/holidays: KO·EN·ZH)", "20 ngôn ngữ (ban đêm·ngày lễ: Hàn·Anh·Trung)", "20言語（夜間・休日は韓国語・英語・中国語）", "20种语言（夜间·节假日为韩·英·中）"),
          url: "https://www.hikorea.go.kr", site: "hikorea.go.kr"
        },
        comwel: {
          name: P("근로복지공단 (산재보험)", "Korea Workers' Compensation & Welfare Service", "Tổng công ty Phúc lợi lao động Hàn Quốc (bảo hiểm tai nạn)", "勤労福祉公団（労災保険）", "勤劳福祉公团 (工伤保险)"),
          phones: [{ num: "1588-0075", tag: P("산재", "Work injury", "Tai nạn lao động", "労災", "工伤") }],
          hours: P("운영시간은 공식 안내 확인", "Check official hours", "Xem giờ hoạt động chính thức", "運営時間は公式案内で確認", "运营时间请以官方为准"),
          langs: P("한국어 (통역 1345)", "Korean (interpreting 1345)", "Tiếng Hàn (phiên dịch 1345)", "韓国語（通訳1345）", "韩语（翻译1345）"),
          url: "https://total.comwel.or.kr", site: "total.comwel.or.kr"
        },
        klac: {
          name: P("대한법률구조공단", "Korea Legal Aid Corporation", "Tổ chức Trợ giúp pháp lý Hàn Quốc", "大韓法律救助公団", "大韩法律救助公团"),
          phones: [{ num: "132", tag: P("무료 법률", "Free legal aid", "Pháp lý miễn phí", "無料法律相談", "免费法律") }],
          hours: P("운영시간은 공식 안내 확인", "Check official hours", "Xem giờ hoạt động chính thức", "運営時間は公式案内で確認", "运营时间请以官方为准"),
          langs: P("한국어 (외국인 노동자 지원센터 병행)", "Korean (with local migrant worker centers)", "Tiếng Hàn (kết hợp trung tâm hỗ trợ lao động nước ngoài)", "韓国語（外国人労働者支援センター併行）", "韩语（并行外国人劳动者支援中心）"),
          url: "https://www.klac.or.kr", site: "klac.or.kr"
        },
        p112: {
          name: P("경찰 112 · 소방·구급 119", "Police 112 · Fire/Ambulance 119", "Cảnh sát 112 · Cứu hỏa/Cấp cứu 119", "警察 112・消防・救急 119", "警察 112 · 消防急救 119"),
          phones: [{ num: "112", tag: P("경찰", "Police", "Cảnh sát", "警察", "警察") }, { num: "119", tag: P("구급", "Ambulance", "Cấp cứu", "救急", "急救") }],
          hours: P("24시간", "24 hours", "24 giờ", "24時間", "24小时"),
          langs: P("한국어 (1345 통역 연계)", "Korean (1345 interpreting)", "Tiếng Hàn (phiên dịch 1345)", "韓国語（1345通訳連携）", "韩语（1345翻译对接）"),
          url: "", site: ""
        }
      },
      cards: {
        wage: {
          a: "g1350",
          docs: P("근로계약서 · 급여명세서 · 출퇴근 기록 · 통장 입금내역 · 외국인등록증", "Employment contract · payslips · timesheets · bank statements · ARC", "Hợp đồng lao động · phiếu lương · bảng chấm công · sao kê ngân hàng · thẻ cư trú", "雇用契約書・給与明細・勤怠記録・通帳入出金・外国人登録証", "劳动合同·工资单·考勤记录·银行流水·外国人登录证"),
          say: "임금이 지급되지 않았습니다. 진정 접수를 도와주세요.",
          note: P("관할 고용노동관서에 진정 접수. 외국인 노동인권 집중 신고 3주간 1,247건 중 77.3%(965건)가 임금·퇴직금 체불.", "File a complaint with the local employment labour office. 77.3% (965 of 1,247) of migrant labour-rights reports over 3 weeks were unpaid wages/severance.", "Gửi đơn khiếu nại đến cơ quan lao động địa phương. 77,3% (965/1.247) đơn vi phạm quyền lao động người nước ngoài trong 3 tuần là chậm lương·trợ cấp thôi việc.", "管轄の雇用労働官署に陳情受付。外国人労働人権集中申告3週間1,247件のうち77.3%（965件）が賃金・退職金未払い。", "向管辖雇佣劳动官署申诉。3周内1,247件外国人劳动人权集中举报中77.3%(965件)为拖欠工资·退职金。")
        },
        dismissal: {
          a: "g1350",
          docs: P("근로계약서 · 해고 통지(문자·문서) · 급여명세서 · 출퇴근 기록", "Contract · dismissal notice (text/document) · payslips · timesheets", "Hợp đồng · thông báo sa thải (tin nhắn·văn bản) · phiếu lương · bảng chấm công", "雇用契約書・解雇通知（SMS・文書）・給与明細・勤怠記録", "劳动合同·解雇通知(短信·文件)·工资单·考勤记录"),
          say: "해고 사유와 절차를 확인하고 싶습니다. 상담을 도와주세요.",
          note: P("부당처우·사업장 변경은 외국인력상담센터 1577-0071(17개 언어). 계약 종료 후 1개월 내 신청, 3년간 3회+1년10개월간 2회 제한, 부당처우 등은 횟수 제한 없음.", "For unfair treatment or changing workplace call 1577-0071 (17 languages). Apply within 1 month after the contract ends; limits: 3 times in 3 years + 2 times in 1 yr 10 months; no limit for unfair treatment.", "Đổi nơi làm việc do đối xử bất công: gọi 1577-0071 (17 ngôn ngữ). Nộp trong 1 tháng sau khi hết hợp đồng; giới hạn 3 lần/3 năm + 2 lần/1 năm 10 tháng; đối xử bất công không giới hạn.", "不当な扱い・事業場変更は1577-0071（17言語）。契約終了後1か月内に申請、3年間3回＋1年10か月間2回の制限、不当な扱いは回数制限なし。", "不当待遇·变更工作场所拨打1577-0071(17种语言)。合同结束后1个月内申请，3年内3次+1年10个月内2次限制，不当待遇不受次数限制。")
        },
        injury: {
          a: "comwel",
          docs: P("재해 경위서 · 진단서·진료비 영수증 · 근로계약서 · 출퇴근 기록", "Incident report · medical certificate/receipts · contract · timesheets", "Báo cáo tai nạn · giấy chẩn đoán/hóa đơn · hợp đồng · bảng chấm công", "災害経緯書・診断書・診療費領収書・雇用契約書・勤怠記録", "事故经过书·诊断书/医疗费收据·劳动合同·考勤记录"),
          say: "업무 중 다쳤습니다. 산재 신청 방법을 알려주세요.",
          note: P("사업주 동의 불필요(2018년~). 산재는 체류자격과 별개로, 불법체류자도 신청 가능(4일 이상 진료). 3년(장해·유족 5년).", "No employer consent needed (since 2018). Separate from visa status — even undocumented workers can apply (4+ days of treatment). 3 years (5 for disability/death).", "Không cần sự đồng ý của chủ (từ 2018). Tách biệt tư cách cư trú — lao động không giấy tờ vẫn có thể nộp (điều trị từ 4 ngày). 3 năm (tàn tật/tử vong 5 năm).", "事業主の同意不要（2018年~）。在留資格と別で、不法滞在者も申請可能（4日以上診療）。3年（障害・遺族5年）。", "无需雇主同意(2018年起)。与居留资格无关，非法滞留者也可申请(诊疗4天以上)。3年(伤残·遗属5年)。")
        },
        harass: {
          a: "hrd",
          docs: P("일시·장소·상황 기록 · 증인 연락처 · 문자·녹음(가능한 경우) · 진단서", "Dates/places/incident notes · witness contacts · texts/recordings (if any) · medical certificate", "Ghi chú thời gian·địa điểm·sự việc · liên hệ nhân chứng · tin nhắn/ghi âm (nếu có) · giấy chẩn đoán", "日時・場所・状況の記録・証人の連絡先・SMS・録音（可能なら）・診断書", "时间·地点·情况记录·证人联系方式·短信/录音(如有可能)·诊断书"),
          say: "직장에서 폭언과 괴롭힘을 당하고 있습니다. 도움을 받고 싶습니다.",
          note: P("외국인력상담센터 1577-0071(17개 언어) 또는 고용노동부 1350. 급하면 경찰 112.", "Call 1577-0071 (17 languages) or 1350. In danger call police 112.", "Gọi 1577-0071 (17 ngôn ngữ) hoặc 1350. Nguy cấp gọi cảnh sát 112.", "1577-0071（17言語）または1350。危険なら警察112。", "拨打1577-0071(17种语言)或1350。危险时拨警察112。")
        },
        passport: {
          a: "hrd",
          docs: P("여권 사본(있으면) · 외국인등록증 · 근로계약서 · 회사·기숙사 주소", "Passport copy (if any) · ARC · contract · company/dormitory address", "Bản sao hộ chiếu (nếu có) · thẻ cư trú · hợp đồng · địa chỉ công ty/ký túc xá", "旅券のコピー（あれば）・外国人登録証・雇用契約書・会社・寮の住所", "护照复印件(如有)·外国人登录证·劳动合同·公司/宿舍地址"),
          say: "여권과 신분증을 돌려받지 못하고 있습니다. 도와주세요.",
          note: P("신분증·통장 압수는 인권침해 신고 대상(고용노동부 안내). 급하면 경찰 112.", "Taking ID cards or bankbooks is a human-rights violation reportable to MOEL. In danger call 112.", "Giữ giấy tờ tùy thân·sổ ngân hàng là vi phạm nhân quyền, có thể báo cáo Bộ Lao động. Nguy cấp gọi 112.", "身分証・通帳の押収は人権侵害の申告対象（雇用労働部案内）。危険なら警察112。", "扣留身份证·存折属于侵犯人权，可向雇佣劳动部举报。危险时拨112。")
        },
        visa: {
          a: "i1345",
          docs: P("여권 · 외국인등록증 · 임대차계약서(체류지 변경) · 재직증명서", "Passport · ARC · lease (address change) · employment certificate", "Hộ chiếu · thẻ cư trú · hợp đồng thuê nhà (đổi địa chỉ) · giấy xác nhận làm việc", "旅券・外国人登録証・賃貸契約書（居所変更）・在職証明書", "护照·外国人登录证·租赁合同(变更居所)·在职证明"),
          say: "체류지 변경과 체류 기간을 확인하고 싶습니다.",
          note: P("외국인등록 입국 후 90일 이내 · 체류지 변경 15일 이내(법령, EPS·F-4 안내 14일) · 고용변동 신고(고용주) 15일 이내 · 근로개시 신고 취업 후 14일 이내. Hi Korea 전자민원 평일 07:00~22:00, 전자팩스 1577-1346.", "ARC within 90 days of entry · address change within 15 days (law; EPS/F-4 guides say 14) · employer change report by employer within 15 days · start-of-work report within 14 days. Hi Korea e-service Mon–Fri 07:00–22:00, e-fax 1577-1346.", "Thẻ cư trú trong 90 ngày sau nhập cảnh · đổi địa chỉ trong 15 ngày (luật; EPS·F-4 hướng dẫn 14 ngày) · chủ báo thay đổi việc làm trong 15 ngày · báo bắt đầu làm việc trong 14 ngày. Hi Korea T2–6 07:00–22:00, fax điện tử 1577-1346.", "外国人登録は入国後90日以内・居所変更15日以内（法令、EPS・F-4案内は14日）・雇用変動申告（事業主）15日以内・就業開始申告は就業後14日以内。Hi Korea電子民願は平日07:00~22:00、電子ファックス1577-1346。", "外国人登录入境后90天内·变更居所15天内(法令，EPS·F-4指南14天)·雇佣变动申报(雇主)15天内·开始工作申报就业后14天内。Hi Korea电子民愿平日07:00–22:00，电子传真1577-1346。")
        },
        housing: {
          a: "klac",
          docs: P("임대차계약서 · 등기부등본 · 계약금·보증금 송금 내역 · 집주인 신분증·연락처", "Lease · property register · deposit transfer records · landlord ID/contact", "Hợp đồng thuê · sổ đăng ký bất động sản · chứng từ chuyển tiền cọc · giấy tờ chủ nhà", "賃貸契約書・登記事項証明書・契約金・保証金の送金記録・家主の身分証・連絡先", "租赁合同·登记簿誊本·定金/押金转账记录·房东身份证/联系方式"),
          say: "보증금을 돌려받지 못했습니다. 법률 상담을 받고 싶습니다.",
          note: P("계약 전 등기부등본·확정일자·전입/체류지 변경 신고, 공인중개사 경유, HUG 보증보험, LH 긴급주거(외국인 최대 6년). 외국인 임대인 보증사고 2024년 53건·140억 원. 급하면 경찰 112.", "Before signing: check the property register, get a fixed date, report address change, use a licensed agent, HUG deposit insurance, LH emergency housing (migrants up to 6 years). Foreign-landlord deposit incidents 2024: 53 cases, KRW 14bn. In danger call 112.", "Trước khi ký: kiểm tra sổ đăng ký, đóng dấu ngày cố định, khai đổi địa chỉ, qua môi giới có phép, bảo hiểm tiền cọc HUG, nhà khẩn cấp LH (tối đa 6 năm). Sự cố tiền cọc chủ nhà người nước ngoài 2024: 53 vụ, 14 tỷ KRW.", "契約前に登記事項証明書・確定日付・転入/居所変更届・公認仲介士経由・HUG保証保険・LH緊急住居（外国人最大6年）。外国人家主の保証事故2024年53件・140億ウォン。危険なら警察112。", "签约前查登记簿誊本·确定日期·转入/变更居所申报，经公认中介士，HUG保证保险，LH紧急住房(外国人最长6年)。外国房东保证金事故2024年53件·140亿韩元。危险时拨112。")
        },
        broker: {
          a: "hrd",
          docs: P("모집 공고 · 송금 내역 · 영수증 · 계약서 · 브로커 연락처", "Job ad · transfer records · receipts · contract · broker contact", "Tin tuyển dụng · chứng từ chuyển tiền · biên lai · hợp đồng · liên hệ môi giới", "募集広告・送金記録・領収書・契約書・ブローカーの連絡先", "招聘广告·转账记录·收据·合同·中介联系方式"),
          say: "브로커가 과도한 비용을 요구했습니다. 확인해 주세요.",
          note: P("한국 E-9는 AIDODO 직접 지원이 아니며, 공식 절차는 EPS-TOPIK·고용허가제뿐입니다. 유료 알선·비자 대행을 가장한 브로커 요구에 주의하세요.", "Korea E-9 is not an AIDODO direct application; the only official route is EPS-TOPIK / Employment Permit System. Beware brokers posing as paid placement or visa agencies.", "E-9 Hàn Quốc không phải đơn trực tiếp của AIDODO; con đường chính thức chỉ là EPS-TOPIK·hệ thống giấy phép lao động. Cảnh giác môi giới giả danh dịch vụ visa·giới thiệu việc làm.", "韓国E-9はAIDODO直接申請ではなく、公式手続はEPS-TOPIK・雇用許可制のみ。有料紹介・ビザ代行を装うブローカーの要求に注意。", "韩国E-9不是AIDODO直接申请，官方程序只有EPS-TOPIK·雇佣许可制。警惕冒充收费介绍·签证代办的中介。")
        },
        health: {
          a: "i1345",
          docs: P("외국인등록증 · 보험증 · 여권 · 진료비 영수증", "ARC · insurance card · passport · medical receipts", "Thẻ cư trú · thẻ bảo hiểm · hộ chiếu · hóa đơn viện phí", "外国人登録証・保険証・旅券・診療費領収書", "外国人登录证·保险证·护照·医疗费收据"),
          say: "병원 진료와 건강보험 가입을 문의하고 싶습니다.",
          note: P("외국인등록 후 국민건강보험 가입(직장가입은 회사 처리, 지역가입은 공단 문의). 질병관리청 상담 1339(24시간).", "After ARC, join National Health Insurance (employer handles workplace enrolment; ask NHIS for regional). KDCA counselling 1339 (24h).", "Sau thẻ cư trú, tham gia Bảo hiểm Y tế Quốc gia (chủ xử lý nếu đi làm; tự nguyện hỏi cơ quan bảo hiểm). Tư vấn 1339 (24 giờ).", "外国人登録後に国民健康保険へ加入（職場加入は会社が処理、地域加入は公団へ）。疾病管理庁相談1339（24時間）。", "外国人登录后加入国民健康保险(职场加入由公司办理，地区加入咨询公团)。疾病管理厅咨询1339(24小时)。")
        },
        emergency: {
          a: "p112",
          docs: P("현재 위치(주소·건물명) · 상황 설명", "Current location (address/building) · what is happening", "Vị trí hiện tại (địa chỉ·tòa nhà) · tình huống", "現在地（住所・建物名）・状況", "当前位置(地址·建筑名)·情况说明"),
          say: "도움이 필요합니다. 지금 위험한 상황입니다.",
          note: P("경찰 112 · 소방·구급 119 (24시간). 통역이 필요하면 1345.", "Police 112 · Fire/Ambulance 119 (24h). Interpreting: 1345.", "Cảnh sát 112 · Cứu hỏa/Cấp cứu 119 (24 giờ). Phiên dịch: 1345.", "警察112・消防・救急119（24時間）。通訳は1345。", "警察112·消防急救119(24小时)。翻译请拨1345。")
        }
      }
    },

    /* ── 🇯🇵 일본 ─────────────────────────────────────────── */
    JP: {
      flag: "🇯🇵",
      name: P("일본", "Japan", "Nhật Bản", "日本", "日本"),
      agencies: {
        mhlw: {
          name: P("후생노동성 외국인 노동자 상담 다이얼", "MHLW Consultation Dial for Foreign Workers", "Tổng đài tư vấn lao động nước ngoài (Bộ Y tế·Lao động·Phúc lợi Nhật)", "厚生労働省 外国人労働者向け相談ダイヤル", "厚生劳动省 外国人劳动者咨询热线"),
          phones: [
            { num: "0570-001-709", tag: "KO" },
            { num: "0570-001-701", tag: "EN" },
            { num: "0570-001-706", tag: "VI" },
            { num: "0570-001-702", tag: "ZH" }
          ],
          hours: P("10:00~15:00 (12:00~13:00 제외) · 통화료 유료", "10:00–15:00 (closed 12:00–13:00) · toll call", "10:00–15:00 (nghỉ 12:00–13:00) · có phí gọi", "10:00~15:00（12:00~13:00除く）・通話料有料", "10:00–15:00 (12:00–13:00 除外)·通话收费"),
          langs: P("13개 언어 (한국어·영어·베트남어·중국어 등)", "13 languages (KO·EN·VI·ZH …)", "13 ngôn ngữ (Hàn·Anh·Việt·Trung…)", "13言語（韓国語・英語・ベトナム語・中国語など）", "13种语言(韩·英·越·中等)"),
          url: "https://www.check-roudou.mhlw.go.jp/soudan/foreigner_eng.html", site: "check-roudou.mhlw.go.jp"
        },
        hotline: {
          name: P("노동조건 상담 핫라인", "Working Conditions Consultation Hotline", "Đường dây tư vấn điều kiện làm việc", "労働条件相談ほっとライン", "劳动条件咨询热线"),
          phones: [{ num: "0120-811-610", tag: "JA" }, { num: "0120-531-401", tag: "EN" }],
          hours: P("평일 17:00~22:00 · 주말·휴일 09:00~21:00", "Weekdays 17:00–22:00 · weekends/holidays 09:00–21:00", "Ngày thường 17:00–22:00 · cuối tuần·lễ 09:00–21:00", "平日17:00~22:00・週末・祝日09:00~21:00", "工作日17:00–22:00·周末/节假日09:00–21:00"),
          langs: P("일본어·영어", "Japanese · English", "Tiếng Nhật · tiếng Anh", "日本語・英語", "日语·英语"),
          url: "https://www.check-roudou.mhlw.go.jp/soudan/foreigner_eng.html", site: "check-roudou.mhlw.go.jp"
        },
        otit: {
          name: P("OTIT 모국어 상담 (기능실습생)", "OTIT Native-language Consultation (Technical Interns)", "Tư vấn tiếng mẹ đẻ OTIT (thực tập sinh kỹ năng)", "OTIT 母国語相談（技能実習生）", "OTIT 母语咨询 (技能实习生)"),
          phones: [{ num: "0120-250-147", tag: "EN" }, { num: "0120-250-168", tag: "VI" }],
          hours: P("영어: 화·목 11:00~19:00, 토 09:00~17:00 · 베트남어: 월~토 11:00~19:00(토 09:00~17:00) · 웹·메일 24시간 접수", "EN: Tue/Thu 11:00–19:00, Sat 09:00–17:00 · VI: Mon–Sat 11:00–19:00 (Sat 09:00–17:00) · web/mail 24h", "EN: Thứ 3·5 11:00–19:00, Thứ 7 09:00–17:00 · VI: Thứ 2–7 11:00–19:00 (Thứ 7 09:00–17:00) · web/mail 24 giờ", "英語：火・木11:00~19:00、土09:00~17:00・ベトナム語：月~土11:00~19:00（土09:00~17:00）・ウェブ・メール24時間受付", "英语：周二/四11:00–19:00，周六09:00–17:00·越南语：周一至周六11:00–19:00(周六09:00–17:00)·网页/邮件24小时受理"),
          langs: P("영어·베트남어", "English · Vietnamese", "Tiếng Anh · tiếng Việt", "英語・ベトナム語", "英语·越南语"),
          url: "https://www.support.otit.go.jp/soudan/en/", site: "support.otit.go.jp"
        },
        isa: {
          name: P("출입국재류관리국 · 시·구청 주소지 변경 창구", "Immigration Services Agency · city/ward office address desk", "Cục Quản lý Xuất nhập cảnh·Lưu trú · văn phòng đổi địa chỉ tại quận/thành phố", "出入国在留管理庁・市・区役所の住所変更窓口", "出入国在留管理厅·市/区役所地址变更窗口"),
          phones: [],
          hours: P("운영시간은 공식 안내 확인", "Check official hours", "Xem giờ hoạt động chính thức", "運営時間は公式案内で確認", "运营时间请以官方为准"),
          langs: P("일본어 중심 (통역은 외국인 노동자 상담 다이얼)", "Mainly Japanese (interpreting via consultation dial)", "Chủ yếu tiếng Nhật (phiên dịch qua tổng đài tư vấn)", "日本語中心（通訳は相談ダイヤル）", "以日语为主(翻译请用咨询热线)"),
          url: "https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri10_00023.html", site: "moj.go.jp"
        },
        nhi: {
          name: P("전국건강보험협회 (국민건강보험)", "National Health Insurance (Japan Health Insurance Association)", "Bảo hiểm Y tế Quốc gia (Hiệp hội Bảo hiểm Y tế Nhật Bản)", "全国健康保険協会（国民健康保険）", "全国健康保险协会 (国民健康保险)"),
          phones: [],
          hours: P("운영시간은 공식 안내 확인", "Check official hours", "Xem giờ hoạt động chính thức", "運営時間は公式案内で確認", "运营时间请以官方为准"),
          langs: P("일본어", "Japanese", "Tiếng Nhật", "日本語", "日语"),
          url: "https://www.kyoukaikenpo.or.jp/", site: "kyoukaikenpo.or.jp"
        },
        emg: {
          name: P("경찰 110 · 소방·구급 119", "Police 110 · Fire/Ambulance 119", "Cảnh sát 110 · Cứu hỏa/Cấp cứu 119", "警察 110・消防・救急 119", "警察 110 · 消防急救 119"),
          phones: [{ num: "110", tag: P("경찰", "Police", "Cảnh sát", "警察", "警察") }, { num: "119", tag: P("구급", "Ambulance", "Cấp cứu", "救急", "急救") }],
          hours: P("24시간", "24 hours", "24 giờ", "24時間", "24小时"),
          langs: P("일본어", "Japanese", "Tiếng Nhật", "日本語", "日语"),
          url: "", site: ""
        }
      },
      cards: {
        wage: {
          a: "mhlw",
          docs: P("재류카드 · 근로계약서 · 급여명세서 · 타임카드 · 통장 입출금 기록", "Residence card · employment contract · payslips · time card · bank statements", "Thẻ cư trú · hợp đồng lao động · phiếu lương · thẻ chấm công · sao kê ngân hàng", "在留カード・雇用契約書・給与明細・タイムカード・通帳の入出金記録", "在留卡·劳动合同·工资单·考勤卡·银行流水"),
          say: "賃金が支払われていません。相談したいです。",
          note: P("2023년 기능실습 사업장 10,378곳 점검 중 73%가 법령 위반(안전 24%·초과근무 수당 미지급 16%·건강진단 16%). 야간·주말은 노동조건 상담 핫라인.", "In 2023, 73% of 10,378 technical-intern workplaces inspected had violations (safety 24%, unpaid overtime 16%, health checks 16%). Nights/weekends: Working Conditions Hotline.", "Năm 2023, 73% trong 10.378 nơi thực tập kỹ năng bị kiểm tra có vi phạm (an toàn 24%, không trả lương làm thêm 16%, khám sức khỏe 16%). Ban đêm·cuối tuần: Hotline điều kiện làm việc.", "2023年技能実習事業場10,378か所の点検で73%が法令違反（安全24%・時間外手当未払い16%・健康診断16%）。夜間・週末は労働条件相談ほっとライン。", "2023年对10,378处技能实习单位检查中73%违法(安全24%·未付加班费16%·健康检查16%)。夜间/周末请拨劳动条件咨询热线。")
        },
        dismissal: {
          a: "mhlw",
          docs: P("근로계약서 · 해고 통지 · 급여명세서 · 출퇴근 기록", "Contract · dismissal notice · payslips · attendance records", "Hợp đồng · thông báo sa thải · phiếu lương · bảng chấm công", "雇用契約書・解雇通知・給与明細・出勤記録", "劳动合同·解雇通知·工资单·考勤记录"),
          say: "解雇について相談したいです。",
          note: P("노동국 상담 1만 건 중 ‘해고’ 10%. 관할 노동기준감독서·Hello Work에서도 상담.", "Among 10,000 labour bureau consultations, dismissal was 10%. Local Labour Standards Inspection Office and Hello Work also advise.", "Trong 10.000 cuộc tư vấn của cục lao động, 'sa thải' chiếm 10%. Cũng có thể hỏi tại Văn phòng Thanh tra Tiêu chuẩn Lao động·Hello Work.", "労働局相談1万件のうち「解雇」10%。管轄の労働基準監督署・Hello Workでも相談。", "劳动局咨询1万件中‘解雇’占10%。也可向管辖劳动基准监督署·Hello Work咨询。")
        },
        injury: {
          a: "mhlw",
          docs: P("진단서 · 치료비 영수증 · 사고 경위 메모 · 근로계약서", "Medical certificate · treatment receipts · incident notes · contract", "Giấy chẩn đoán · hóa đơn điều trị · ghi chú sự cố · hợp đồng", "診断書・治療費領収書・事故経緯メモ・雇用契約書", "诊断书·治疗费收据·事故经过记录·劳动合同"),
          say: "仕事中にけがをしました。労災について相談したいです。",
          note: P("노동조건 상담은 후생노동성 외국인 노동자 상담 다이얼(13개 언어). 급하면 119.", "Working-condition advice via the MHLW Foreign Workers Dial (13 languages). Emergency: 119.", "Tư vấn điều kiện lao động qua tổng đài Bộ Y tế·Lao động·Phúc lợi (13 ngôn ngữ). Khẩn cấp: 119.", "労働条件相談は厚生労働省外国人労働者相談ダイヤル（13言語）。緊急は119。", "劳动条件咨询请拨厚生劳动省外国人劳动者咨询热线(13种语言)。紧急拨119。")
        },
        harass: {
          a: "otit",
          docs: P("일시·장소·상황 메모 · 증인 연락처 · 진단서(있으면)", "Notes on date/place/incident · witness contacts · medical certificate (if any)", "Ghi chú thời gian·địa điểm·sự việc · liên hệ nhân chứng · giấy chẩn đoán (nếu có)", "日時・場所・状況のメモ・証人の連絡先・診断書（あれば）", "时间·地点·情况记录·证人联系方式·诊断书(如有)"),
          say: "職場で暴言や嫌がらせを受けています。助けてください。",
          note: P("기능실습생 임금·폭력·여권 압수는 OTIT 모국어 상담(영어·베트남어). 웹·메일 24시간 접수.", "Technical interns facing unpaid wages, violence or passport seizure: OTIT native-language line (EN·VI). Web/mail accepted 24h.", "Thực tập sinh gặp vấn đề lương·bạo lực·giữ hộ chiếu: OTIT tư vấn tiếng mẹ đẻ (Anh·Việt). Web/mail 24 giờ.", "技能実習生の賃金・暴力・旅券押収はOTIT母国語相談（英語・ベトナム語）。ウェブ・メール24時間受付。", "技能实习生工资·暴力·扣留护照请拨OTIT母语咨询(英语·越南语)。网页/邮件24小时受理。")
        },
        passport: {
          a: "otit",
          docs: P("재류카드 · 근로계약서 · 회사·기숙사 주소", "Residence card · contract · company/dormitory address", "Thẻ cư trú · hợp đồng · địa chỉ công ty/ký túc xá", "在留カード・雇用契約書・会社・寮の住所", "在留卡·劳动合同·公司/宿舍地址"),
          say: "パスポートを取り戻せません。助けてください。",
          note: P("기능실습생 여권 압수·폭력 상담은 OTIT. 급하면 경찰 110.", "OTIT handles passport seizure/violence for technical interns. Emergency: police 110.", "OTIT xử lý việc giữ hộ chiếu·bạo lực với thực tập sinh. Khẩn cấp: cảnh sát 110.", "技能実習生の旅券押収・暴力相談はOTIT。緊急は警察110。", "技能实习生护照被扣·暴力咨询请找OTIT。紧急拨警察110。")
        },
        visa: {
          a: "isa",
          docs: P("재류카드 · 주민표 · 임대차계약서 · 재직 증명서", "Residence card · resident certificate · lease · employment certificate", "Thẻ cư trú · giấy chứng nhận cư trú · hợp đồng thuê nhà · giấy xác nhận làm việc", "在留カード・住民票・賃貸契約書・勤務先の証明書", "在留卡·住民票·租赁合同·在职证明"),
          say: "住所変更と在留期間の更新について確認したいです。",
          note: P("주소지 변경·이전 신고 이전 후 14일 이내(시·구청·정·촌). 재류기간 갱신은 만료 전 출입국재류관리국. 특정기능 1호 최대 5년, 2호 가족 동반 가능.", "Address change report within 14 days of moving (city/ward office). Renewal before expiry at ISA. SSW (i) up to 5 years; SSW (ii) allows family.", "Khai đổi địa chỉ trong 14 ngày sau khi chuyển (văn phòng quận/thành phố). Gia hạn trước khi hết hạn tại Cục Xuất nhập cảnh. Đặc định kỹ năng 1 tối đa 5 năm, 2 được đưa gia đình.", "住所変更・転居届は移動後14日以内（市・区役所・町村）。在留期間更新は満了前に出入国在留管理庁。特定技能1号は最大5年、2号は家族帯同可能。", "地址变更·迁移申报在搬迁后14天内(市·区役所·町村)。在留期间更新请在到期前向出入国在留管理厅申请。特定技能1号最长5年，2号可携带家属。")
        },
        housing: {
          a: "isa",
          docs: P("임대차계약서 · 집세·보증금 송금 기록 · 부동산회사 연락처", "Lease · rent/deposit transfer records · real-estate agency contact", "Hợp đồng thuê · chứng từ chuyển tiền thuê·cọc · liên hệ công ty bất động sản", "賃貸契約書・家賃・敷金の振込記録・不動産会社の連絡先", "租赁合同·房租/押金转账记录·房产公司联系方式"),
          say: "部屋の契約について確認したいです。日本語が難しいので通訳をお願いします。",
          note: P("외국인 입주 거절 경험 22.0%, 거절 이유 1위 ‘외국인이라서’ 69.7%. 부동산회사 1,008곳 중 60.3%가 일본어 계약서 이해 불가 상담. 보증회사·외국인 가능 매물 확인.", "22.0% were refused housing; top reason ‘because foreigner’ 69.7%. Of 1,008 agencies, 60.3% had clients who could not understand Japanese contracts. Check guarantor companies and foreigner-friendly listings.", "22,0% từng bị từ chối thuê nhà; lý do số 1 'vì là người nước ngoài' 69,7%. Trong 1.008 công ty bất động sản, 60,3% có khách không hiểu hợp đồng tiếng Nhật. Kiểm tra công ty bảo lãnh và nhà cho người nước ngoài.", "外国人入居拒否経験22.0%、拒否理由1位「外国人だから」69.7%。不動産会社1,008社のうち60.3%が日本語契約書の不理解相談。保証会社・外国人可物件を確認。", "外国人被拒租房经历22.0%，拒租理由第一‘因为是外国人’69.7%。1,008家房产公司中60.3%有无法理解日语合同的咨询。请确认保证公司·外国人可租房源。")
        },
        broker: {
          a: "mhlw",
          docs: P("모집 요강 · 송금 기록 · 영수증 · 계약서 · 브로커 연락처", "Recruitment terms · transfer records · receipts · contract · broker contact", "Điều kiện tuyển dụng · chứng từ chuyển tiền · biên lai · hợp đồng · liên hệ môi giới", "募集要項・送金記録・領収書・契約書・ブローカーの連絡先", "招聘简章·转账记录·收据·合同·中介联系方式"),
          say: "紹介費用について相談したいです。",
          note: P("불법취업 단속 1.4만 건 돌파, 브로커 소개비 50만~150만 엔 사례. TITP 베트남인 평균 송출비용 US$5,023·80%가 부채.", "Illegal-work crackdowns topped 14,000 cases; broker fees of JPY 500,000–1,500,000. Average Vietnamese TITP sending cost US$5,023; 80% in debt.", "Đợt kiểm tra lao động bất hợp pháp vượt 14.000 vụ; phí môi giới 500.000–1.500.000 yên. Chi phí gửi TITP trung bình của người Việt US$5.023; 80% mắc nợ.", "不法就労取締り1.4万件突破、ブローカー紹介料50万~150万円の事例。TITPベトナム人の平均送出費用US$5,023・80%が負債。", "非法就业查处突破1.4万件，中介介绍费50万–150万日元案例。TITP越南人平均送出费用US$5,023·80%负债。")
        },
        health: {
          a: "nhi",
          docs: P("재류카드 · 건강보험증 · 여권", "Residence card · health insurance card · passport", "Thẻ cư trú · thẻ bảo hiểm y tế · hộ chiếu", "在留カード・健康保険証・旅券", "在留卡·健康保险证·护照"),
          say: "国民健康保険の加入方法を教えてください。",
          note: P("외국인 거주자는 국민건강보험 가입 의무(ILO). 회사 가입은 고용주가 처리.", "Foreign residents must join National Health Insurance (ILO). Employer enrols workplace members.", "Người nước ngoài cư trú phải tham gia Bảo hiểm Y tế Quốc gia (ILO). Nơi làm việc do chủ tuyển dụng đăng ký.", "外国人住民は国民健康保険の加入義務（ILO）。会社加入は雇用主が処理。", "外国居民有义务加入国民健康保险(ILO)。职场加入由雇主办理。")
        },
        emergency: {
          a: "emg",
          docs: P("현재 위치(주소·건물명) · 상황", "Current location (address/building) · situation", "Vị trí hiện tại (địa chỉ·tòa nhà) · tình huống", "現在地（住所・建物名）・状況", "当前位置(地址·建筑名)·情况"),
          say: "助けてください。危険な状況です。",
          note: P("경찰 110 · 소방·구급 119 (24시간).", "Police 110 · Fire/Ambulance 119 (24h).", "Cảnh sát 110 · Cứu hỏa/Cấp cứu 119 (24 giờ).", "警察110・消防・救急119（24時間）。", "警察110·消防急救119(24小时)。")
        }
      }
    },

    /* ── 🇻🇳 베트남 (송출국) ────────────────────────────────── */
    VN: {
      flag: "🇻🇳",
      name: P("베트남", "Vietnam", "Việt Nam", "ベトナム", "越南"),
      agencies: {
        dolab: {
          name: P("Cục Quản lý lao động ngoài nước (ĐOLAB, Bộ Nội vụ)", "Department of Overseas Labour (ĐOLAB, Ministry of Home Affairs)", "Cục Quản lý lao động ngoài nước (ĐOLAB, Bộ Nội vụ)", "海外労働管理局（ĐOLAB、内務省）", "海外劳工管理局 (ĐOLAB，内务部)"),
          phones: [],
          hours: P("공식 포털·허가업체 명단 상시 확인", "Official portal · licensed-agency list online", "Cổng chính thức · danh sách doanh nghiệp được cấp phép", "公式ポータル・許可業者リスト随時確認", "官方门户·许可企业名单随时查询"),
          langs: P("베트남어", "Vietnamese", "Tiếng Việt", "ベトナム語", "越南语"),
          url: "https://dolab.gov.vn", site: "dolab.gov.vn"
        },
        police: {
          name: P("Công an địa phương (지방 경찰)", "Local police (Công an)", "Công an địa phương", "地方公安（Công an）", "地方公安 (Công an)"),
          phones: [{ num: "113", tag: P("경찰", "Police", "Công an", "警察", "警察") }],
          hours: P("24시간", "24 hours", "24 giờ", "24時間", "24小时"),
          langs: P("베트남어", "Vietnamese", "Tiếng Việt", "ベトナム語", "越南语"),
          url: "https://bocongan.gov.vn", site: "bocongan.gov.vn"
        },
        bhxh: {
          name: P("Bảo hiểm xã hội Việt Nam (사회보험)", "Vietnam Social Security", "Bảo hiểm xã hội Việt Nam", "ベトナム社会保険", "越南社会保险"),
          phones: [],
          hours: P("운영시간은 공식 안내 확인", "Check official hours", "Xem giờ hoạt động chính thức", "運営時間は公式案内で確認", "运营时间请以官方为准"),
          langs: P("베트남어", "Vietnamese", "Tiếng Việt", "ベトナム語", "越南语"),
          url: "https://baohiemxahoi.gov.vn", site: "baohiemxahoi.gov.vn"
        },
        emg: {
          name: P("Công an 113 · Cứu hỏa 114 · Cấp cứu 115", "Police 113 · Fire 114 · Ambulance 115", "Công an 113 · Cứu hỏa 114 · Cấp cứu 115", "警察113・消防114・救急115", "公安113·消防114·急救115"),
          phones: [{ num: "113", tag: P("경찰", "Police", "Công an", "警察", "警察") }, { num: "114", tag: P("소방", "Fire brigade", "Cứu hỏa", "消防", "消防") }, { num: "115", tag: P("구급", "Ambulance", "Cấp cứu", "救急", "急救") }],
          hours: P("24시간", "24 hours", "24 giờ", "24時間", "24小时"),
          langs: P("베트남어", "Vietnamese", "Tiếng Việt", "ベトナム語", "越南语"),
          url: "", site: ""
        }
      },
      cards: {
        wage: {
          a: "dolab",
          docs: P("근로계약서 · 급여명세서 · 통장 거래내역 · 신분증", "Employment contract · payslips · bank statements · ID", "Hợp đồng lao động · phiếu lương · sao kê ngân hàng · giấy tờ tùy thân", "雇用契約書・給与明細・通帳取引履歴・身分証", "劳动合同·工资单·银行流水·身份证件"),
          say: "Tôi muốn được hướng dẫn cách báo cáo việc chậm lương ở nước ngoài.",
          note: P("베트남은 송출국 — 해외 체류 약 86만 명. 2025년 해외 파견 144,345명(일본 64,600·대만 57,000·한국 11,600).", "Vietnam is a sending country — about 860,000 workers abroad. 2025 deployments: 144,345 (Japan 64,600, Taiwan 57,000, Korea 11,600).", "Việt Nam là nước phái cử — khoảng 860.000 lao động ở nước ngoài. Năm 2025 phái cử 144.345 người (Nhật 64.600, Đài Loan 57.000, Hàn Quốc 11.600).", "ベトナムは送出し国 — 海外在留約86万人。2025年海外派遣144,345人（日本64,600・台湾57,000・韓国11,600）。", "越南是派出国 — 海外约86万人。2025年派出144,345人(日本64,600·台湾57,000·韩国11,600)。")
        },
        dismissal: {
          a: "dolab",
          docs: P("근로계약서 · 해고 결정서 · 급여명세서", "Employment contract · termination decision · payslips", "Hợp đồng lao động · quyết định thôi việc · phiếu lương", "雇用契約書・解雇決定書・給与明細", "劳动合同·解雇决定书·工资单"),
          say: "Tôi muốn hỏi về quyền lợi khi bị chấm dứt hợp đồng ở nước ngoài.",
          note: P("계약 조건 확인·변경은 ĐOLAB 또는 지방 Sở Nội vụ·Công an에 신고.", "For contract terms/changes, contact ĐOLAB or the provincial Sở Nội vụ·Công an.", "Về điều kiện·thay đổi hợp đồng, liên hệ ĐOLAB hoặc Sở Nội vụ·Công an địa phương.", "契約条件の確認・変更はĐOLABまたは地方のSở Nội vụ・Công anへ。", "合同条件确认·变更请向ĐOLAB或地方Sở Nội vụ·Công an申报。")
        },
        injury: {
          a: "dolab",
          docs: P("진단서 · 병원비 영수증 · 근로계약서", "Medical certificate · hospital receipts · employment contract", "Giấy chẩn đoán · hóa đơn viện phí · hợp đồng lao động", "診断書・病院費領収書・雇用契約書", "诊断书·医院费收据·劳动合同"),
          say: "Tôi bị tai nạn lao động, xin hướng dẫn thủ tục.",
          note: P("해외 취업·체류 관련 절차는 ĐOLAB와 지방 Sở Nội vụ·Công an에서 안내받으세요.", "Ask ĐOLAB and provincial Sở Nội vụ·Công an for overseas work and stay procedures.", "Liên hệ ĐOLAB và Sở Nội vụ·Công an địa phương để được hướng dẫn thủ tục làm việc·cư trú ở nước ngoài.", "海外就労・在留の手続はĐOLABと地方のSở Nội vụ・Công anへ。", "海外就业·居留手续请咨询ĐOLAB和地方Sở Nội vụ·Công an。")
        },
        harass: {
          a: "police",
          docs: P("일시·장소·상황 메모 · 증인 · 문자·녹음(있으면)", "Notes on date/place/incident · witnesses · texts/recordings (if any)", "Ghi chú thời gian·địa điểm·sự việc · nhân chứng · tin nhắn/ghi âm (nếu có)", "日時・場所・状況メモ・証人・SMS・録音（あれば）", "时间·地点·情况记录·证人·短信/录音(如有)"),
          say: "Tôi bị đe dọa hoặc quấy rối, cần được bảo vệ.",
          note: P("급하면 Công an 113. ĐOLAB·지방 Sở Nội vụ·Công an에도 신고할 수 있습니다.", "In danger call Công an 113. You can also report to ĐOLAB and provincial Sở Nội vụ·Công an.", "Nguy cấp gọi Công an 113. Cũng có thể báo ĐOLAB và Sở Nội vụ·Công an địa phương.", "危険ならCông an 113。ĐOLAB・地方のSở Nội vụ・Công anにも申告可能。", "危险时拨Công an 113。也可向ĐOLAB·地方Sở Nội vụ·Công an申报。")
        },
        passport: {
          a: "police",
          docs: P("여권 사본(있으면) · 근로계약서 · 거주지 주소", "Passport copy (if any) · employment contract · home address", "Bản sao hộ chiếu (nếu có) · hợp đồng lao động · địa chỉ cư trú", "旅券コピー（あれば）・雇用契約書・住居住所", "护照复印件(如有)·劳动合同·居住地址"),
          say: "Tôi bị giữ hộ chiếu, xin giúp đỡ.",
          note: P("Công an 113. ĐOLAB·지방 Sở Nội vụ·Công an에 신고.", "Công an 113. Report to ĐOLAB and provincial Sở Nội vụ·Công an.", "Công an 113. Báo ĐOLAB và Sở Nội vụ·Công an địa phương.", "Công an 113。ĐOLAB・地方のSở Nội vụ・Công anへ申告。", "Công an 113。向ĐOLAB·地方Sở Nội vụ·Công an申报。")
        },
        visa: {
          a: "dolab",
          docs: P("여권 · 계약서 · 워크퍼밋", "Passport · contract · work permit", "Hộ chiếu · hợp đồng · giấy phép lao động", "旅券・契約書・就労許可", "护照·合同·工作许可"),
          say: "Tôi muốn kiểm tra visa và giấy phép lao động có hợp lệ không.",
          note: P("45일 무비자는 취업 허가가 아니므로 워크퍼밋과 LD2 비자·임시거류카드가 필요합니다.", "A 45-day visa-free stay is not a work permit; you need a work permit, LD2 visa and temporary residence card.", "Miễn visa 45 ngày không phải giấy phép lao động; cần giấy phép lao động, visa LD2 và thẻ tạm trú.", "45日間のビザ免除は就労許可ではなく、就労許可・LD2ビザ・一時滞在カードが必要。", "45天免签不是工作许可，需要工作许可、LD2签证和临时居留卡。")
        },
        housing: {
          a: "police",
          docs: P("임대차계약서 · 송금 영수증 · 신분증", "Lease · transfer receipts · ID", "Hợp đồng thuê nhà · biên lai chuyển tiền · giấy tờ tùy thân", "賃貸契約書・送金領収書・身分証", "租赁合同·转账收据·身份证件"),
          say: "Tôi gặp vấn đề về tiền cọc thuê nhà, xin được hướng dẫn.",
          note: P("Đăng ký tạm trú tại Công an phường/xã; 계약서·영수증을 보관하세요.", "Register temporary residence (tạm trú) at the ward/commune Công an; keep the contract and receipts.", "Đăng ký tạm trú tại Công an phường/xã; giữ hợp đồng và biên lai.", "Công an坊・社で暫定居住登録。契約書・領収書を保管。", "在坊/社Công an办理暂住登记；保管合同·收据。")
        },
        broker: {
          a: "dolab",
          docs: P("채용 전단 · 송금 영수증 · 계약서 · 브로커 연락처", "Job flyer · transfer receipts · contract · broker contact", "Tờ rơi tuyển dụng · biên lai chuyển tiền · hợp đồng · liên hệ môi giới", "募集チラシ・送金領収書・契約書・ブローカーの連絡先", "招聘传单·转账收据·合同·中介联系方式"),
          say: "Công ty môi giới yêu cầu phí quá cao, xin kiểm tra giấy phép.",
          note: P("공식 EPS 비용: 시험 24~28달러 + 비자·항공 630달러 + 예치금 1억 동(귀국 시 반환). 무허가 브로커가 1인 US$18,000~20,000 현금 요구 사례. ĐOLAB 허가업체 명단 확인.", "Official EPS cost: test USD 24–28 + visa/flight USD 630 + deposit VND 100m (refunded on return). Unlicensed brokers have demanded USD 18,000–20,000 cash per person. Check the ĐOLAB licensed list.", "Chi phí EPS chính thức: thi 24–28 USD + visa·vé máy bay 630 USD + tiền ký quỹ 100 triệu đồng (hoàn khi về nước). Môi giới không phép từng đòi 18.000–20.000 USD tiền mặt/người. Kiểm tra danh sách ĐOLAB.", "公式EPS費用：試験24~28ドル＋ビザ・航空券630ドル＋預託金1億ドン（帰国時返還）。無許可ブローカーが1人18,000~20,000ドルの現金要求事例。ĐOLAB許可業者リストを確認。", "官方EPS费用：考试24–28美元+签证·机票630美元+保证金1亿越南盾(回国时返还)。无照中介曾要求每人18,000–20,000美元现金。查询ĐOLAB许可企业名单。")
        },
        health: {
          a: "bhxh",
          docs: P("보험증 · 여권 · 병원비 영수증", "Insurance card · passport · hospital receipts", "Thẻ bảo hiểm · hộ chiếu · hóa đơn viện phí", "保険証・旅券・病院費領収書", "保险证·护照·医院费收据"),
          say: "Tôi muốn hỏi về quyền lợi bảo hiểm y tế.",
          note: P("해외 취업자 보험·체류 절차는 ĐOLAB 안내를 확인하세요.", "Check ĐOLAB guidance for overseas workers' insurance and stay procedures.", "Xem hướng dẫn của ĐOLAB về bảo hiểm·cư trú cho lao động ở nước ngoài.", "海外就労者の保険・在留手続はĐOLAB案内を確認。", "海外就业者保险·居留手续请确认ĐOLAB指南。")
        },
        emergency: {
          a: "emg",
          docs: P("현재 주소 · 상황", "Current address · situation", "Địa chỉ hiện tại · tình huống", "現在の住所・状況", "当前地址·情况"),
          say: "Tôi cần giúp đỡ ngay, tình huống rất nguy hiểm.",
          note: P("Công an 113 · Cứu hỏa 114 · Cấp cứu 115 (24시간).", "Công an 113 · Fire 114 · Ambulance 115 (24h).", "Công an 113 · Cứu hỏa 114 · Cấp cứu 115 (24 giờ).", "Công an 113・消防114・救急115（24時間）。", "Công an 113·消防114·急救115(24小时)。")
        }
      }
    },

    /* ── 🇺🇸 미국 ─────────────────────────────────────────── */
    US: {
      flag: "🇺🇸",
      name: P("미국", "United States", "Hoa Kỳ", "アメリカ", "美国"),
      agencies: {
        whd: {
          name: P("DOL Wage and Hour Division (WHD)", "U.S. DOL Wage and Hour Division (WHD)", "Cục Tiền lương và Giờ làm việc — Bộ Lao động Hoa Kỳ", "米国労働省 賃金・労働時間課（WHD）", "美国劳工部 工资与工时处 (WHD)"),
          phones: [{ num: "1-866-487-9243", tag: "WHD" }],
          hours: P("월~금 08:00~16:30 (현지시간)", "Mon–Fri 08:00–16:30 local time", "Thứ 2–6 08:00–16:30 giờ địa phương", "月~金 08:00~16:30（現地時間）", "周一至周五 08:00–16:30 (当地时间)"),
          langs: P("영어 (통역은 WHD·주 노동국 문의)", "English (ask WHD/state labour office for interpreting)", "Tiếng Anh (hỏi WHD·văn phòng lao động bang về phiên dịch)", "英語（通訳はWHD・州労働局へ）", "英语(翻译请咨询WHD·州劳动局)"),
          url: "https://www.dol.gov/agencies/whd/contact/complaints", site: "dol.gov"
        },
        rights: {
          name: P("EEOC · NLRB · 주 노동국", "EEOC · NLRB · state labour office", "EEOC · NLRB · Sở lao động bang", "EEOC・NLRB・州労働局", "EEOC · NLRB · 州劳动局"),
          phones: [],
          hours: P("운영시간은 공식 안내 확인", "Check official hours", "Xem giờ hoạt động chính thức", "運営時間は公式案内で確認", "运营时间请以官方为准"),
          langs: P("영어", "English", "Tiếng Anh", "英語", "英语"),
          url: "https://www.dol.gov", site: "dol.gov"
        },
        uscis: {
          name: P("USCIS (미국 이민국)", "USCIS (U.S. Citizenship and Immigration Services)", "USCIS (Cơ quan Di trú Hoa Kỳ)", "USCIS（米国市民権・移民局）", "USCIS (美国移民局)"),
          phones: [],
          hours: P("공식 포털·온라인 계정", "Official portal · online account", "Cổng chính thức · tài khoản trực tuyến", "公式ポータル・オンラインアカウント", "官方门户·在线账户"),
          langs: P("영어", "English", "Tiếng Anh", "英語", "英语"),
          url: "https://www.uscis.gov", site: "uscis.gov"
        },
        usagov: {
          name: P("USA.gov (연방 정부 안내)", "USA.gov (U.S. government guide)", "USA.gov (cổng thông tin chính phủ Hoa Kỳ)", "USA.gov（米国政府案内）", "USA.gov (美国联邦政府指南)"),
          phones: [],
          hours: P("공식 포털 상시", "Official portal online", "Cổng chính thức trực tuyến", "公式ポータル随時", "官方门户随时"),
          langs: P("영어·스페인어", "English · Spanish", "Tiếng Anh · Tây Ban Nha", "英語・スペイン語", "英语·西班牙语"),
          url: "https://www.usa.gov", site: "usa.gov"
        },
        hhs: {
          name: P("HealthCare.gov", "HealthCare.gov", "HealthCare.gov", "HealthCare.gov", "HealthCare.gov"),
          phones: [],
          hours: P("공식 포털 상시", "Official portal online", "Cổng chính thức trực tuyến", "公式ポータル随時", "官方门户随时"),
          langs: P("영어·스페인어", "English · Spanish", "Tiếng Anh · Tây Ban Nha", "英語・スペイン語", "英语·西班牙语"),
          url: "https://www.healthcare.gov", site: "healthcare.gov"
        },
        emg: {
          name: P("911", "911", "911", "911", "911"),
          phones: [{ num: "911", tag: P("긴급", "Emergency", "Khẩn cấp", "緊急", "紧急") }],
          hours: P("24시간", "24 hours", "24 giờ", "24時間", "24小时"),
          langs: P("영어 (통역 연결 가능)", "English (interpreting available)", "Tiếng Anh (có phiên dịch)", "英語（通訳接続可）", "英语(可接翻译)"),
          url: "", site: ""
        }
      },
      cards: {
        wage: {
          a: "whd",
          docs: P("급여명세서 · 근무시간표 · 고용계약서 · 통장 입금내역", "Pay stubs · timesheets · employment contract · bank statements", "Phiếu lương · bảng giờ làm · hợp đồng lao động · sao kê ngân hàng", "給与明細・勤務時間表・雇用契約書・通帳入出金", "工资单·工时表·雇佣合同·银行流水"),
          say: "My employer has not paid my wages. I would like to file a complaint.",
          note: P("신고 비밀 보장, 이민 신분과 무관하게 적용, 보복 금지, 2년(고의 3년) 소급. 매년 최저임금 미만 근로자 400만 명·피해액 130억 달러 추정.", "Confidential, applies regardless of immigration status, retaliation banned, back pay 2 years (3 if wilful). Est. 4 million workers below minimum wage / USD 13bn a year.", "Bảo mật, áp dụng bất kể tình trạng nhập cư, cấm trả thù, truy lĩnh 2 năm (3 năm nếu cố ý). Ước 4 triệu lao động dưới lương tối thiểu·13 tỷ USD/năm.", "申告は秘密厳守、移民身分に関係なく適用、報復禁止、2年（故意は3年）遡及。毎年最低賃金未満の労働者400万人・被害額130億ドル推定。", "申诉保密，不论移民身份均适用，禁止报复，2年(故意3年)追溯。每年低于最低工资劳动者400万人·损失130亿美元估计。")
        },
        dismissal: {
          a: "rights",
          docs: P("오퍼레터 · 계약서 · 해고 통지 · 급여명세서 · 관련 이메일", "Offer letter · contract · termination notice · pay stubs · emails", "Thư mời làm việc · hợp đồng · thông báo sa thải · phiếu lương · email", "オファーレター・契約書・解雇通知・給与明細・関連メール", "录用通知·合同·解雇通知·工资单·相关邮件"),
          say: "I was dismissed and want to know my rights.",
          note: P("at-will 고용. 차별·보복은 EEOC·NLRB·주 노동국.", "At-will employment. Discrimination/retaliation: EEOC·NLRB·state labour office.", "Việc làm at-will. Phân biệt đối xử·trả thù: EEOC·NLRB·Sở lao động bang.", "at-will雇用。差別・報復はEEOC・NLRB・州労働局。", "at-will雇佣。歧视·报复请找EEOC·NLRB·州劳动局。")
        },
        injury: {
          a: "rights",
          docs: P("진료 기록 · 사고 보고서 · 목격자 이름 · 급여명세서", "Medical records · incident report · witness names · pay stubs", "Hồ sơ y tế · báo cáo tai nạn · tên nhân chứng · phiếu lương", "診療記録・事故報告書・目撃者名・給与明細", "医疗记录·事故报告·目击者姓名·工资单"),
          say: "I was injured at work and need help with a claim.",
          note: P("주별 산재 절차는 주 노동국·고용주 보험 안내 확인. 급하면 911.", "State workers' compensation procedures: state labour office / employer insurer. Emergency: 911.", "Thủ tục tai nạn lao động theo bang: Sở lao động bang·bảo hiểm chủ lao động. Khẩn cấp: 911.", "州別の労災手続は州労働局・雇用主保険の案内を確認。緊急は911。", "各州工伤程序请查州劳动局·雇主保险指南。紧急拨911。")
        },
        harass: {
          a: "rights",
          docs: P("일시·장소·문자 기록 · 목격자 · 진료 기록", "Dates, places, messages · witnesses · medical records", "Thời gian, địa điểm, tin nhắn · nhân chứng · hồ sơ y tế", "日時・場所・メッセージ記録・目撃者・診療記録", "时间·地点·短信记录·目击者·医疗记录"),
          say: "I am experiencing harassment or discrimination at work.",
          note: P("차별·괴롭힘은 EEOC·NLRB·주 노동국. 급하면 911.", "Discrimination/harassment: EEOC·NLRB·state labour office. Emergency: 911.", "Phân biệt đối xử·quấy rối: EEOC·NLRB·Sở lao động bang. Khẩn cấp: 911.", "差別・嫌がらせはEEOC・NLRB・州労働局。緊急は911。", "歧视·骚扰请找EEOC·NLRB·州劳动局。紧急拨911。")
        },
        passport: {
          a: "whd",
          docs: P("여권 사본(있으면) · 계약서 · 문자 기록 · 급여명세서", "Passport copy (if any) · contract · messages · pay stubs", "Bản sao hộ chiếu (nếu có) · hợp đồng · tin nhắn · phiếu lương", "旅券コピー（あれば）・契約書・メッセージ記録・給与明細", "护照复印件(如有)·合同·短信记录·工资单"),
          say: "My employer is holding my passport and threatening me.",
          note: P("이민 신분과 무관하게 WHD 적용. 위협·감금이 있으면 911.", "WHD applies regardless of immigration status. Threats or confinement: 911.", "WHD áp dụng bất kể tình trạng nhập cư. Đe dọa·giam giữ: 911.", "移民身分に関係なくWHD適用。脅迫・監禁があれば911。", "不论移民身份均适用WHD。有威胁·拘禁请拨911。")
        },
        visa: {
          a: "uscis",
          docs: P("여권 · I-20/I-797 · SEVIS 기록 · 취업허가서", "Passport · I-20/I-797 · SEVIS record · EAD", "Hộ chiếu · I-20/I-797 · hồ sơ SEVIS · giấy phép làm việc", "旅券・I-20/I-797・SEVIS記録・就労許可書", "护照·I-20/I-797·SEVIS记录·工作许可"),
          say: "I want to check my visa status and reporting deadlines.",
          note: P("F-1/OPT는 실업 기한·SEVIS 보고 유지. H-1B 신규 해외발 청원 $100,000(2025-09-21 이후, 미국 내 신분변경 면제). ESTA 무비자 90일은 관광·상용만, 취업 금지. 신분변경 중 해외여행 시 청원 포기 간주→$100k 부과 위험.", "F-1/OPT: keep unemployment limits and SEVIS reporting. New H-1B petitions from abroad: USD 100,000 (from 2025-09-21; change of status inside the U.S. exempt). ESTA 90 days is visitor/business only — no work. Travelling abroad during change of status can be treated as abandoning the petition → USD 100k risk.", "F-1/OPT: tuân thủ giới hạn thất nghiệp·báo cáo SEVIS. H-1B mới từ nước ngoài: 100.000 USD (từ 2025-09-21; đổi diện tại Mỹ được miễn). ESTA 90 ngày chỉ du lịch·công tác — không được làm việc. Du lịch nước ngoài khi đang đổi diện có thể bị coi là bỏ đơn → nguy cơ 100.000 USD.", "F-1/OPTは失業期限・SEVIS報告を維持。H-1B新規海外申請$100,000（2025-09-21以降、米国内での身分変更は免除）。ESTAビザ免除90日は観光・商用のみで就労不可。身分変更中の海外旅行は申請放棄と見なされ$100k賦課の危険。", "F-1/OPT须维持失业期限·SEVIS报告。H-1B海外新申请$100,000(2025-09-21起，美国境内身份转换豁免)。ESTA免签90天仅限旅游·商务，禁止工作。身份转换期间出境旅行可能被视为放弃申请→$100k风险。")
        },
        housing: {
          a: "usagov",
          docs: P("임대차계약서 · 송금 영수증 · 매물 공고 · 문자 기록", "Lease · payment receipts · listing · messages", "Hợp đồng thuê · biên lai chuyển tiền · tin đăng · tin nhắn", "賃貸契約書・送金領収書・物件広告・メッセージ記録", "租赁合同·转账收据·房源广告·短信记录"),
          say: "I paid a deposit and the rental listing looks like a scam.",
          note: P("신용 이력·원격 계약 사기 주의. 내부 보기 전 송금 금지, 해외 계좌 송금 금지. 급하면 911.", "Beware credit-history and remote-contract scams. Never pay before viewing; never wire to a foreign account. Emergency: 911.", "Cảnh giác lừa đảo lịch sử tín dụng·hợp đồng từ xa. Không chuyển tiền trước khi xem nhà, không chuyển ra tài khoản nước ngoài. Khẩn cấp: 911.", "信用履歴・遠隔契約詐欺に注意。内見前の送金禁止、海外口座への送金禁止。緊急は911。", "注意信用记录·远程合同诈骗。看房前不转账，不向海外账户转账。紧急拨911。")
        },
        broker: {
          a: "whd",
          docs: P("채용 공고 · 문자 기록 · 송금 영수증 · 계약서", "Job offer · messages · payment receipts · contract", "Tin tuyển dụng · tin nhắn · biên lai chuyển tiền · hợp đồng", "求人広告・メッセージ記録・送金領収書・契約書", "招聘广告·短信记录·转账收据·合同"),
          say: "A recruiter asked for money for a job offer. I want to report it.",
          note: P("국제학생 사기 유형 1위 ‘일자리 기회’ 43.8%, 정부 사칭 31.3%. H-1B ‘스폰서’ 명목 선불 요구 주의.", "Top scam targeting international students: ‘job opportunity’ 43.8%, fake government 31.3%. Beware upfront fees for H-1B ‘sponsorship’.", "Lừa đảo nhắm du học sinh: 'cơ hội việc làm' 43,8%, giả cơ quan chính phủ 31,3%. Cảnh giác phí trả trước cho 'bảo lãnh' H-1B.", "留学生詐欺の1位「仕事の機会」43.8%、政府なりすまし31.3%。H-1B「スポンサー」名目の前払い要求に注意。", "针对留学生的诈骗第一‘工作机会’43.8%、冒充政府31.3%。警惕以H-1B‘担保’名义索要预付款。")
        },
        health: {
          a: "hhs",
          docs: P("여권 · 비자 서류 · 소득 증빙", "Passport · visa documents · proof of income", "Hộ chiếu · giấy tờ visa · chứng minh thu nhập", "旅券・ビザ書類・所得証明", "护照·签证文件·收入证明"),
          say: "I need help finding health insurance.",
          note: P("비시민권자 28%·미등록자 45% 무보험(2018). 응급실·FQHC·주별 프로그램 이용, 급하면 911.", "28% of non-citizens and 45% of undocumented residents were uninsured (2018). Use ER, FQHC and state programmes; emergency 911.", "28% người không phải công dân·45% người không giấy tờ không có bảo hiểm (2018). Dùng cấp cứu·FQHC·chương trình bang; khẩn cấp 911.", "非市民28%・無登録者45%が無保険（2018）。救急・FQHC・州プログラムを利用、緊急は911。", "非公民28%·无证者45%无保险(2018)。利用急诊·FQHC·州项目，紧急拨911。")
        },
        emergency: {
          a: "emg",
          docs: P("현재 주소 · 상황", "Current address · situation", "Địa chỉ hiện tại · tình huống", "現在の住所・状況", "当前地址·情况"),
          say: "I need emergency help right now.",
          note: P("911 (24시간).", "911 (24 hours).", "911 (24 giờ).", "911（24時間）。", "911(24小时)。")
        }
      }
    }
  });
})();
