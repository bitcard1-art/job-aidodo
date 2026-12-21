/* job.aidodo.kr — 8개국 공식 호소처 1클릭 가이드 (2/2: 독일·호주·싱가포르·UAE)
   출처: 조사미 리서치 「2026-12-21-job-life-info-scope」 §2-3 ⑤ — 보고서에 검증된 기관명·전화·운영시간·언어·URL만 수록.
   ※ 추측 전화번호·운영시간 없음. 확인 기준일 2026-12-21. */
(function () {
  "use strict";
  function P(ko, en, vi, ja, zh) { return { ko: ko, en: en, vi: vi, ja: ja, zh: zh }; }
  var H = window.JOB_HELP = window.JOB_HELP || { checked: "2026-12-21", countries: {} };

  Object.assign(H.countries, {
    /* ── 🇩🇪 독일 ─────────────────────────────────────────── */
    DE: {
      flag: "🇩🇪",
      name: P("독일", "Germany", "Đức", "ドイツ", "德国"),
      agencies: {
        zoll: {
          name: P("Zoll — Finanzkontrolle Schwarzarbeit (재무통제국)", "Zoll — Finanzkontrolle Schwarzarbeit (customs: undeclared work)", "Zoll — Finanzkontrolle Schwarzarbeit (hải quan: lao động chưa khai báo)", "Zoll 財務監督局（不法就労取締り）", "Zoll 财务监督局 (未申报就业)"),
          phones: [{ num: "+49 30 60280028", tag: P("최저임금 상담", "Minimum wage hotline", "Đường dây lương tối thiểu", "最低賃金相談", "最低工资热线") }],
          hours: P("관할 Hauptzollamt 온라인 익명 신고 · 핫라인 운영시간은 공식 안내 확인", "Online anonymous report to local Hauptzollamt · check hotline hours", "Báo cáo ẩn danh trực tuyến tới Hauptzollamt địa phương · xem giờ hotline", "管轄Hauptzollamtへオンライン匿名通報・ホットライン時間は公式案内で確認", "向管辖Hauptzollamt在线匿名举报·热线时间请以官方为准"),
          langs: P("독일어 (통역 상담은 Faire Integration)", "German (interpreting via Faire Integration)", "Tiếng Đức (phiên dịch qua Faire Integration)", "ドイツ語（通訳相談はFaire Integration）", "德语(翻译咨询请找Faire Integration)"),
          url: "https://www.zoll.de/DE/Privatpersonen/Arbeit/Fragen-Antworten/_akkordeon/frage_4.html", site: "zoll.de"
        },
        faire: {
          name: P("Faire Integration (16개 주 무료 상담소)", "Faire Integration (free advice centres in 16 states)", "Faire Integration (trung tâm tư vấn miễn phí ở 16 bang)", "Faire Integration（16州の無料相談所）", "Faire Integration (16州免费咨询中心)"),
          phones: [],
          hours: P("주별 상담소 운영시간 확인", "Check your state centre's hours", "Xem giờ của trung tâm theo bang", "州別相談所の時間を確認", "请确认各州咨询中心时间"),
          langs: P("무료·익명·모국어", "Free · anonymous · native language", "Miễn phí · ẩn danh · tiếng mẹ đẻ", "無料・匿名・母語", "免费·匿名·母语"),
          url: "https://www.faire-integration.de/de/topic/11.beratungsstellen.html", site: "faire-integration.de"
        },
        mig: {
          name: P("Make it in Germany · Ausländerbehörde (외국인청)", "Make it in Germany · Ausländerbehörde (immigration office)", "Make it in Germany · Ausländerbehörde (cơ quan quản lý người nước ngoài)", "Make it in Germany・Ausländerbehörde（外国人局）", "Make it in Germany · Ausländerbehörde (外国人管理局)"),
          phones: [],
          hours: P("공식 포털 · 관할 외국인청 예약 확인", "Official portal · check local office appointments", "Cổng chính thức · xem lịch hẹn cơ quan địa phương", "公式ポータル・管轄外国人局の予約確認", "官方门户·确认管辖区外国人局预约"),
          langs: P("영어·독일어", "English · German", "Tiếng Anh · tiếng Đức", "英語・ドイツ語", "英语·德语"),
          url: "https://www.make-it-in-germany.com/en/arriving-living/getting-started/housing-registration", site: "make-it-in-germany.com"
        },
        emg: {
          name: P("112 (구급·소방) · 110 (경찰)", "112 (ambulance/fire) · 110 (police)", "112 (cấp cứu·cứu hỏa) · 110 (cảnh sát)", "112（救急・消防）・110（警察）", "112 (急救·消防)·110 (警察)"),
          phones: [{ num: "112", tag: P("긴급 신고", "Emergency", "Cấp cứu", "緊急通報", "紧急报警") }, { num: "110", tag: P("경찰", "Police", "Cảnh sát", "警察", "警察") }],
          hours: P("24시간", "24 hours", "24 giờ", "24時間", "24小时"),
          langs: P("독일어 (통역 연결 가능)", "German (interpreting available)", "Tiếng Đức (có phiên dịch)", "ドイツ語（通訳接続可）", "德语(可接翻译)"),
          url: "", site: ""
        }
      },
      cards: {
        wage: {
          a: "zoll",
          docs: P("근로계약서 · 급여명세서 · 근로시간 기록 · 통장 거래내역", "Employment contract · payslips · working-time records · bank statements", "Hợp đồng lao động · phiếu lương · bảng giờ làm · sao kê ngân hàng", "雇用契約書・給与明細・労働時間記録・通帳取引履歴", "劳动合同·工资单·工时记录·银行流水"),
          say: "Mein Arbeitgeber zahlt meinen Lohn nicht. Ich möchte das melden.",
          note: P("최저임금 핫라인 +49 30 60280028. 온라인 익명 신고. 세금 공제를 숨긴 ‘고정 실수령액’ 계약 주의.", "Minimum-wage hotline +49 30 60280028; anonymous online report. Beware ‘fixed net pay’ contracts hiding tax deductions.", "Hotline lương tối thiểu +49 30 60280028; báo cáo ẩn danh. Cảnh giác hợp đồng 'thực nhận cố định' che giấu khấu trừ thuế.", "最低賃金ホットライン+49 30 60280028。オンライン匿名通報。税控除を隠した「固定手取り」契約に注意。", "最低工资热线+49 30 60280028；在线匿名举报。警惕隐瞒税收扣除的‘固定到手’合同。")
        },
        dismissal: {
          a: "faire",
          docs: P("근로계약서 · 해고 통지 · 급여명세서", "Employment contract · dismissal letter · payslips", "Hợp đồng lao động · thư sa thải · phiếu lương", "雇用契約書・解雇通知・給与明細", "劳动合同·解雇通知·工资单"),
          say: "Mir wurde gekündigt. Ich brauche Beratung zu meinen Rechten.",
          note: P("Faire Integration(16개 주) 무료·익명·모국어 상담. 노동 분쟁은 노동법원(Arbeitsgericht).", "Faire Integration (16 states): free, anonymous, native-language advice. Labour disputes: Arbeitsgericht (labour court).", "Faire Integration (16 bang): miễn phí, ẩn danh, tiếng mẹ đẻ. Tranh chấp lao động: Arbeitsgericht (tòa án lao động).", "Faire Integration（16州）無料・匿名・母語相談。労働紛争は労働裁判所（Arbeitsgericht）。", "Faire Integration(16州)免费·匿名·母语咨询。劳动争议向劳动法院(Arbeitsgericht)。")
        },
        injury: {
          a: "faire",
          docs: P("진단서 · 산재 신고서 · 근로계약서", "Medical report · accident report · employment contract", "Báo cáo y tế · báo cáo tai nạn · hợp đồng lao động", "診断書・労災届・雇用契約書", "诊断书·工伤申报·劳动合同"),
          say: "Ich hatte einen Arbeitsunfall und brauche Unterstützung.",
          note: P("노동·사회법 무료 상담은 Faire Integration. 급하면 112.", "Free labour/social-law advice via Faire Integration. Emergency: 112.", "Tư vấn miễn phí về luật lao động·xã hội qua Faire Integration. Khẩn cấp: 112.", "労働・社会法の無料相談はFaire Integration。緊急は112。", "劳动·社会法免费咨询请找Faire Integration。紧急拨112。")
        },
        harass: {
          a: "faire",
          docs: P("일시·장소·상황 기록 · 증인 · 진료 기록", "Date/place/incident notes · witnesses · medical records", "Ghi chú thời gian·địa điểm·sự việc · nhân chứng · hồ sơ y tế", "日時・場所・状況の記録・証人・診療記録", "时间·地点·情况记录·证人·医疗记录"),
          say: "Ich werde bei der Arbeit belästigt oder bedroht.",
          note: P("무료·익명·모국어 상담. 급하면 112.", "Free, anonymous, native-language advice. Emergency: 112.", "Tư vấn miễn phí, ẩn danh, tiếng mẹ đẻ. Khẩn cấp: 112.", "無料・匿名・母語相談。緊急は112。", "免费·匿名·母语咨询。紧急拨112。")
        },
        passport: {
          a: "zoll",
          docs: P("여권 사본(있으면) · 근로계약서 · 거주지 주소", "Passport copy (if any) · employment contract · home address", "Bản sao hộ chiếu (nếu có) · hợp đồng lao động · địa chỉ", "旅券コピー（あれば）・雇用契約書・住居住所", "护照复印件(如有)·劳动合同·居住地址"),
          say: "Mein Arbeitgeber behält meinen Pass ein.",
          note: P("Zoll 온라인 익명 신고, Faire Integration 상담 병행. 급하면 110.", "Report anonymously to Zoll online; also contact Faire Integration. Emergency: 110.", "Báo ẩn danh với Zoll trực tuyến; đồng thời liên hệ Faire Integration. Khẩn cấp: 110.", "Zollへオンライン匿名通報、Faire Integration相談を併用。緊急は110。", "向Zoll在线匿名举报，同时咨询Faire Integration。紧急拨110。")
        },
        visa: {
          a: "mig",
          docs: P("여권 · 주소 등록 확인서 · 근로계약서 · 건강보험 증빙", "Passport · registration certificate · employment contract · health insurance proof", "Hộ chiếu · giấy xác nhận đăng ký địa chỉ · hợp đồng lao động · chứng nhận bảo hiểm y tế", "旅券・住所登録確認書・雇用契約書・健康保険証明", "护照·地址登记证明·劳动合同·健康保险证明"),
          say: "Ich möchte meinen Aufenthalt und die Wohnsitzanmeldung klären.",
          note: P("거주 등록(Anmeldung) 입주 후 2주 이내(Wohnungsgeberbestätigung 필요). 무비자 입국자는 90일 내 체류허가 신청. Opportunity Card 최대 1년·월 €1,091 차단 계좌. 공적 의료보험 가입 증빙이 체류허가 요건.", "Anmeldung within 2 weeks of moving in (needs Wohnungsgeberbestätigung). Visa-free entrants apply for a residence permit within 90 days. Opportunity Card up to 1 year · blocked account €1,091/month. Public health insurance proof is a residence requirement.", "Anmeldung trong 2 tuần sau khi ở (cần Wohnungsgeberbestätigung). Khách miễn visa xin giấy phép cư trú trong 90 ngày. Opportunity Card tối đa 1 năm · tài khoản phong tỏa €1.091/tháng. Bảo hiểm y tế công là điều kiện cư trú.", "居住登録（Anmeldung）は入居後2週間以内（Wohnungsgeberbestätigung必要）。ビザ免除入国者は90日以内に在留許可申請。Opportunity Card最大1年・月€1,091のブロック口座。公的医療保険の加入証明が在留許可要件。", "居住登记(Anmeldung)入住后2周内(需Wohnungsgeberbestätigung)。免签入境者90天内申请居留许可。Opportunity Card最长1年·每月€1,091冻结账户。公共医疗保险证明是居留许可条件。")
        },
        housing: {
          a: "mig",
          docs: P("임대차계약서 · Wohnungsgeberbestätigung · 송금 영수증", "Lease · Wohnungsgeberbestätigung · transfer receipts", "Hợp đồng thuê · Wohnungsgeberbestätigung · biên lai chuyển tiền", "賃貸契約書・Wohnungsgeberbestätigung・送金領収書", "租赁合同·Wohnungsgeberbestätigung·转账收据"),
          say: "Bei der Wohnungssuche wurde Geld ohne Quittung verlangt.",
          note: P("63%가 집 찾기 어렵다(세계 36%). ‘Schwarzmakler’가 현금 €4,000 수수료 요구 사례. 영수증 없는 현금 요구 거절.", "63% find housing hard (global 36%). ‘Schwarzmakler’ charged €4,000 cash; refuse cash demands without receipts.", "63% gặp khó khi tìm nhà (thế giới 36%). 'Schwarzmakler' đòi €4.000 tiền mặt; từ chối yêu cầu tiền mặt không biên lai.", "63%が家探しに苦労（世界36%）。「Schwarzmakler」が現金€4,000を要求した事例。領収書のない現金要求は拒否。", "63%认为找房困难(全球36%)。‘Schwarzmakler’曾索要€4,000现金。拒绝无收据的现金要求。")
        },
        broker: {
          a: "zoll",
          docs: P("구인 공고 · 계약서 · 송금 영수증 · 연락처", "Job ad · contract · transfer receipts · contact", "Tin tuyển dụng · hợp đồng · biên lai chuyển tiền · liên hệ", "求人広告・契約書・送金領収書・連絡先", "招聘广告·合同·转账收据·联系方式"),
          say: "Ein Vermittler verlangt Geld für eine Arbeitsstelle.",
          note: P("필리핀 대사관 2025-04-24 간호사 이직 사기 경고. 미신고 취업·최저임금 위반은 Zoll 신고.", "Philippine Embassy warned on 2025-04-24 about nurse job-transfer scams. Undeclared work/minimum-wage breaches: report to Zoll.", "Đại sứ quán Philippines cảnh báo 2025-04-24 về lừa đảo chuyển việc cho điều dưỡng. Lao động chưa khai báo·dưới lương tối thiểu: báo Zoll.", "フィリピン大使館2025-04-24、看護師の転職詐欺警告。未申告就労・最低賃金違反はZollへ。", "菲律宾大使馆2025-04-24警告护士跳槽诈骗。未申报就业·最低工资违规向Zoll举报。")
        },
        health: {
          a: "mig",
          docs: P("여권 · 체류허가증 · 보험 증빙", "Passport · residence permit · insurance proof", "Hộ chiếu · thẻ cư trú · chứng nhận bảo hiểm", "旅券・在留許可証・保険証明", "护照·居留许可·保险证明"),
          say: "Ich brauche Informationen zur Krankenversicherung.",
          note: P("공적 의료보험 가입 증빙이 체류허가 요건. 급하면 112.", "Public health insurance proof is a residence-permit requirement. Emergency: 112.", "Chứng nhận bảo hiểm y tế công là điều kiện giấy phép cư trú. Khẩn cấp: 112.", "公的医療保険の加入証明が在留許可要件。緊急は112。", "公共医疗保险证明是居留许可条件。紧急拨112。")
        },
        emergency: {
          a: "emg",
          docs: P("현재 주소 · 상황", "Current address · situation", "Địa chỉ hiện tại · tình huống", "現在の住所・状況", "当前地址·情况"),
          say: "Ich brauche sofort Hilfe. Es ist ein Notfall.",
          note: P("112 (구급·소방) · 110 (경찰), 24시간.", "112 (ambulance/fire) · 110 (police), 24h.", "112 (cấp cứu·cứu hỏa) · 110 (cảnh sát), 24 giờ.", "112（救急・消防）・110（警察）、24時間。", "112(急救·消防)·110(警察)，24小时。")
        }
      }
    },

    /* ── 🇦🇺 호주 ─────────────────────────────────────────── */
    AU: {
      flag: "🇦🇺",
      name: P("호주", "Australia", "Úc", "オーストラリア", "澳大利亚"),
      agencies: {
        fwo: {
          name: P("Fair Work Ombudsman", "Fair Work Ombudsman", "Tổng thanh tra Fair Work (FWO)", "Fair Work Ombudsman（公正労働監察官）", "Fair Work Ombudsman (公平工作监察署)"),
          phones: [{ num: "13 13 94", tag: "FWO" }, { num: "131 450", tag: P("TIS 통역", "TIS interpreting", "Phiên dịch TIS", "TIS通訳", "TIS翻译") }],
          hours: P("월~금 08:00~17:30", "Mon–Fri 08:00–17:30", "Thứ 2–6 08:00–17:30", "月~金 08:00~17:30", "周一至周五 08:00–17:30"),
          langs: P("30개 언어 (TIS 통역 131 450)", "30 languages (TIS interpreting 131 450)", "30 ngôn ngữ (phiên dịch TIS 131 450)", "30言語（TIS通訳131 450）", "30种语言(TIS翻译131 450)"),
          url: "https://www.fairwork.gov.au/find-help-for/visa-holders-migrants", site: "fairwork.gov.au"
        },
        tis: {
          name: P("TIS National (무료 통역)", "TIS National (free interpreting)", "TIS National (phiên dịch miễn phí)", "TIS National（無料通訳）", "TIS National (免费翻译)"),
          phones: [{ num: "131 450", tag: "TIS" }],
          hours: P("운영시간은 공식 안내 확인", "Check official hours", "Xem giờ hoạt động chính thức", "運営時間は公式案内で確認", "运营时间请以官方为准"),
          langs: P("30개 이상 언어", "30+ languages", "30+ ngôn ngữ", "30以上の言語", "30多种语言"),
          url: "https://www.tisnational.gov.au", site: "tisnational.gov.au"
        },
        border: {
          name: P("Border Watch (호주 이민성)", "Border Watch (Home Affairs)", "Border Watch (Cơ quan Nội vụ Úc)", "Border Watch（豪州移民省）", "Border Watch (澳大利亚内政部)"),
          phones: [],
          hours: P("온라인 신고 상시", "Online reporting anytime", "Báo cáo trực tuyến mọi lúc", "オンライン通報随時", "在线举报随时"),
          langs: P("익명 가능 · TIS 131 450 통해 통역", "Anonymous · interpreting via TIS 131 450", "Ẩn danh · phiên dịch qua TIS 131 450", "匿名可・TIS 131 450で通訳", "可匿名·经TIS 131 450翻译"),
          url: "https://immi.homeaffairs.gov.au", site: "immi.homeaffairs.gov.au"
        },
        rta: {
          name: P("주 Fair Trading · RTA · 경찰", "State Fair Trading · RTA · police", "Sở Fair Trading bang · RTA · cảnh sát", "州Fair Trading・RTA・警察", "州Fair Trading·RTA·警察"),
          phones: [{ num: "000", tag: P("긴급", "Emergency", "Khẩn cấp", "緊急", "紧急") }],
          hours: P("긴급 000 · 온라인 신고 상시", "Emergency 000 · online reporting anytime", "Khẩn cấp 000 · báo cáo trực tuyến mọi lúc", "緊急000・オンライン通報随時", "紧急000·在线举报随时"),
          langs: P("영어 · TIS 131 450", "English · TIS 131 450", "Tiếng Anh · TIS 131 450", "英語・TIS 131 450", "英语·TIS 131 450"),
          url: "https://www.wa.gov.au/government/announcements/scammers-impersonating-consumer-protection-rental-rip-offs", site: "wa.gov.au"
        },
        immi: {
          name: P("Home Affairs (호주 이민성)", "Home Affairs (Australian immigration)", "Home Affairs (Bộ Nội vụ Úc)", "Home Affairs（豪州移民省）", "Home Affairs (澳大利亚内政部)"),
          phones: [],
          hours: P("공식 포털 · VEVO 확인", "Official portal · VEVO check", "Cổng chính thức · kiểm tra VEVO", "公式ポータル・VEVO確認", "官方门户·VEVO查询"),
          langs: P("영어", "English", "Tiếng Anh", "英語", "英语"),
          url: "https://immi.homeaffairs.gov.au", site: "immi.homeaffairs.gov.au"
        },
        emg: {
          name: P("긴급 000", "Emergency 000", "Khẩn cấp 000", "緊急 000", "紧急 000"),
          phones: [{ num: "000", tag: P("긴급", "Emergency", "Khẩn cấp", "緊急", "紧急") }],
          hours: P("24시간", "24 hours", "24 giờ", "24時間", "24小时"),
          langs: P("영어 · TIS 131 450 통역", "English · TIS 131 450 interpreting", "Tiếng Anh · phiên dịch TIS 131 450", "英語・TIS 131 450通訳", "英语·TIS 131 450翻译"),
          url: "", site: ""
        }
      },
      cards: {
        wage: {
          a: "fwo",
          docs: P("급여명세서 · 근무시간표 · 고용계약서 · 통장 거래내역", "Payslips · timesheets · employment contract · bank statements", "Phiếu lương · bảng giờ làm · hợp đồng lao động · sao kê ngân hàng", "給与明細・勤務時間表・雇用契約書・通帳取引履歴", "工资单·工时表·雇佣合同·银行流水"),
          say: "My employer is underpaying me. I would like to report it.",
          note: P("월~금 08:00~17:30, 익명 신고, 30개 언어. 이주노동자 40% 저임금·국제학생 77% 최저임금 미만. 6년 소급.", "Mon–Fri 08:00–17:30, anonymous, 30 languages. 40% of migrant workers underpaid; 77% of international students below minimum wage. Up to 6 years' back pay.", "Thứ 2–6 08:00–17:30, ẩn danh, 30 ngôn ngữ. 40% lao động nhập cư bị trả thấp; 77% du học sinh dưới lương tối thiểu. Truy lĩnh tối đa 6 năm.", "月~金 08:00~17:30、匿名通報、30言語。移民労働者の40%が低賃金・留学生77%が最低賃金未満。6年遡及。", "周一至周五 08:00–17:30，匿名举报，30种语言。移民工人40%低薪·留学生77%低于最低工资。可追溯6年。")
        },
        dismissal: {
          a: "fwo",
          docs: P("계약서 · 해고 통지 · 급여명세서 · 문자 기록", "Contract · dismissal notice · payslips · messages", "Hợp đồng · thông báo sa thải · phiếu lương · tin nhắn", "契約書・解雇通知・給与明細・メッセージ記録", "合同·解雇通知·工资单·短信记录"),
          say: "I was dismissed and want advice about my rights.",
          note: P("비자 취소 협박에도 FWO에 신고할 수 있고, Assurance Protocol·2025 신고보호 파일럿이 있습니다.", "Even with visa-cancellation threats you can report to FWO — Assurance Protocol and the 2025 reporting-protection pilot apply.", "Dù bị đe dọa hủy visa vẫn có thể báo FWO — Assurance Protocol·thí điểm bảo vệ người tố giác 2025.", "ビザ取消の脅しでもFWOへ通報可能 — Assurance Protocol・2025通報保護パイロットあり。", "即使被威胁取消签证也可向FWO举报 — Assurance Protocol·2025举报保护试点。")
        },
        injury: {
          a: "fwo",
          docs: P("진료 기록 · 사고 보고서 · 급여명세서", "Medical records · incident report · payslips", "Hồ sơ y tế · báo cáo tai nạn · phiếu lương", "診療記録・事故報告書・給与明細", "医疗记录·事故报告·工资单"),
          say: "I was injured at work and need help.",
          note: P("이주노동자 34%가 업무상 부상 경험. 급하면 000.", "34% of migrant workers experienced a work injury. Emergency: 000.", "34% lao động nhập cư từng bị tai nạn lao động. Khẩn cấp: 000.", "移民労働者の34%が仕事中の負傷を経験。緊急は000。", "移民工人34%经历过工伤。紧急拨000。")
        },
        harass: {
          a: "fwo",
          docs: P("일시·장소·문자 기록 · 목격자 연락처", "Dates, places, messages · witness contacts", "Thời gian, địa điểm, tin nhắn · liên hệ nhân chứng", "日時・場所・メッセージ記録・目撃者の連絡先", "时间·地点·短信记录·目击者联系方式"),
          say: "I am experiencing bullying or discrimination at work.",
          note: P("이주노동자 62%가 직장 내 괴롭힘·차별·폭언 경험. 통역 TIS 131 450.", "62% of migrant workers experienced workplace bullying, discrimination or abuse. Interpreting: TIS 131 450.", "62% lao động nhập cư từng bị bắt nạt·phân biệt·lăng mạ tại nơi làm việc. Phiên dịch: TIS 131 450.", "移民労働者の62%が職場での嫌がらせ・差別・暴言を経験。通訳TIS 131 450。", "移民工人62%经历过职场骚扰·歧视·辱骂。翻译TIS 131 450。")
        },
        passport: {
          a: "border",
          docs: P("여권 사본(있으면) · 계약서 · 거주지 주소", "Passport copy (if any) · contract · home address", "Bản sao hộ chiếu (nếu có) · hợp đồng · địa chỉ", "旅券コピー（あれば）・契約書・住居住所", "护照复印件(如有)·合同·居住地址"),
          say: "My passport has been taken and I need help.",
          note: P("Border Watch 익명 신고, TIS 131 450 통해 통역. 급하면 000.", "Report anonymously to Border Watch; interpreting via TIS 131 450. Emergency: 000.", "Báo ẩn danh với Border Watch; phiên dịch qua TIS 131 450. Khẩn cấp: 000.", "Border Watchへ匿名通報、TIS 131 450で通訳。緊急は000。", "向Border Watch匿名举报，经TIS 131 450翻译。紧急拨000。")
        },
        visa: {
          a: "immi",
          docs: P("여권 · 비자 승인서 · VEVO 확인 결과", "Passport · visa grant notice · VEVO check result", "Hộ chiếu · thông báo cấp visa · kết quả kiểm tra VEVO", "旅券・ビザ許可通知・VEVO確認結果", "护照·签证批准通知·VEVO查询结果"),
          say: "I want to check my visa conditions and work limits.",
          note: P("비자 조건·VEVO 확인. Assurance Protocol·2025 신고보호 파일럿, Workplace Justice Visa. TFN·super·myGov.", "Check visa conditions via VEVO. Assurance Protocol, 2025 reporting-protection pilot, Workplace Justice Visa. TFN·super·myGov.", "Kiểm tra điều kiện visa qua VEVO. Assurance Protocol, thí điểm bảo vệ 2025, Workplace Justice Visa. TFN·super·myGov.", "ビザ条件・VEVO確認。Assurance Protocol・2025通報保護パイロット、Workplace Justice Visa。TFN・super・myGov。", "通过VEVO查询签证条件。Assurance Protocol·2025举报保护试点、Workplace Justice Visa。TFN·super·myGov。")
        },
        housing: {
          a: "rta",
          docs: P("임대차계약서 · 송금 영수증 · 매물 공고 · 문자 기록", "Lease · payment receipts · listing · messages", "Hợp đồng thuê · biên lai chuyển tiền · tin đăng · tin nhắn", "賃貸契約書・送金領収書・物件広告・メッセージ記録", "租赁合同·转账收据·房源广告·短信记录"),
          say: "I paid a bond before viewing and think it is a rental scam.",
          note: P("임대 사기 60% 이상이 SNS, 80%가 해외 조직범죄. 퀸즐랜드 평균 피해 A$4,683. 내부 보기 전 송금 금지, NSW bond은 Rental Bonds Online만, 해외 계좌 송금 금지.", "Over 60% of rental scams start on social media; 80% linked to overseas organised crime. Queensland average loss A$4,683. Never pay before viewing; NSW bonds via Rental Bonds Online only; never wire abroad.", "Hơn 60% lừa đảo thuê nhà bắt đầu trên mạng xã hội; 80% liên quan tội phạm có tổ chức nước ngoài. Thiệt hại trung bình Queensland A$4.683. Không trả tiền trước khi xem; bond NSW chỉ qua Rental Bonds Online; không chuyển ra nước ngoài.", "賃貸詐欺の60%以上がSNS発、80%が海外組織犯罪。クイーンズランド平均被害A$4,683。内見前の送金禁止、NSWのbondはRental Bonds Onlineのみ、海外口座送金禁止。", "60%以上租房诈骗来自社交媒体，80%与海外有组织犯罪有关。昆士兰平均损失A$4,683。看房前不付款，NSW押金仅经Rental Bonds Online，禁止向海外账户转账。")
        },
        broker: {
          a: "fwo",
          docs: P("구인 공고 · 문자 기록 · 송금 영수증 · 계약서", "Job ad · messages · payment receipts · contract", "Tin tuyển dụng · tin nhắn · biên lai chuyển tiền · hợp đồng", "求人広告・メッセージ記録・送金領収書・契約書", "招聘广告·短信记录·转账收据·合同"),
          say: "Someone asked me to pay for a job or visa. I want to check if it is legal.",
          note: P("구직자에게 채용비용을 요구하는 것은 신고 대상. FWO 13 13 94 · TIS 131 450.", "Charging job-seekers for a job can be reported. FWO 13 13 94 · TIS 131 450.", "Thu phí tuyển dụng từ người tìm việc có thể bị báo cáo. FWO 13 13 94 · TIS 131 450.", "求職者への採用費用請求は通報対象。FWO 13 13 94・TIS 131 450。", "向求职者收取招聘费可被举报。FWO 13 13 94·TIS 131 450。")
        },
        health: {
          a: "immi",
          docs: P("여권 · 비자 승인서 · 보험 증권", "Passport · visa grant notice · insurance policy", "Hộ chiếu · thông báo cấp visa · giấy bảo hiểm", "旅券・ビザ許可通知・保険証券", "护照·签证批准通知·保险单"),
          say: "I need information about health insurance for temporary visa holders.",
          note: P("Medicare는 시민·영주권자 중심, 임시비자(워킹홀리데이·유학)는 별도 보험 필요. 급하면 000.", "Medicare mainly covers citizens/PRs; temporary visa holders (working holiday/student) need separate cover. Emergency: 000.", "Medicare chủ yếu cho công dân·thường trú; visa tạm thời (working holiday·du học) cần bảo hiểm riêng. Khẩn cấp: 000.", "Medicareは市民・永住権者中心、一時ビザ（ワーホリ・留学）は別途保険が必要。緊急は000。", "Medicare主要面向公民·永久居民，临时签证(打工度假·留学)需另购保险。紧急拨000。")
        },
        emergency: {
          a: "emg",
          docs: P("현재 주소 · 상황", "Current address · situation", "Địa chỉ hiện tại · tình huống", "現在の住所・状況", "当前地址·情况"),
          say: "I need emergency help right now.",
          note: P("000 (24시간). 통역 TIS 131 450.", "000 (24 hours). Interpreting TIS 131 450.", "000 (24 giờ). Phiên dịch TIS 131 450.", "000（24時間）。通訳TIS 131 450。", "000(24小时)。翻译TIS 131 450。")
        }
      }
    },

    /* ── 🇸🇬 싱가포르 ─────────────────────────────────────── */
    SG: {
      flag: "🇸🇬",
      name: P("싱가포르", "Singapore", "Singapore", "シンガポール", "新加坡"),
      agencies: {
        mom: {
          name: P("Ministry of Manpower (MOM)", "Ministry of Manpower (MOM)", "Bộ Nhân lực (MOM)", "シンガポール労働省（MOM）", "新加坡人力部 (MOM)"),
          phones: [{ num: "6438 5122", tag: "MOM" }],
          hours: P("월~금 08:30~17:30 · MOM Services Centre 1500 Bendemeer Rd", "Mon–Fri 08:30–17:30 · MOM Services Centre 1500 Bendemeer Rd", "Thứ 2–6 08:30–17:30 · MOM Services Centre 1500 Bendemeer Rd", "月~金 08:30~17:30・MOM Services Centre 1500 Bendemeer Rd", "周一至周五 08:30–17:30·MOM Services Centre 1500 Bendemeer Rd"),
          langs: P("영어 (통역 요청 가능)", "English (interpreting on request)", "Tiếng Anh (yêu cầu phiên dịch)", "英語（通訳依頼可）", "英语(可要求翻译)"),
          url: "https://www.mom.gov.sg/contact-us/phone", site: "mom.gov.sg"
        },
        mom_pdf: {
          name: P("MOM — Do Not Pay for Employment Costs", "MOM — Do Not Pay for Employment Costs", "MOM — Không trả phí tuyển dụng", "MOM — 採用費用を支払わないで", "MOM — 不要支付招聘费用"),
          phones: []
          ,
          hours: P("온라인 안내", "Online guidance", "Hướng dẫn trực tuyến", "オンライン案内", "在线指南"),
          langs: P("영어", "English", "Tiếng Anh", "英語", "英语"),
          url: "https://www.mom.gov.sg/maintenance/-/media/mom/documents/publications/foreign-workers/kickback-infographic-english.pdf", site: "mom.gov.sg"
        },
        twc2: {
          name: P("TWC2 (Transient Workers Count Too)", "TWC2 (Transient Workers Count Too)", "TWC2 (Transient Workers Count Too)", "TWC2（移住労働者支援団体）", "TWC2 (Transient Workers Count Too)"),
          phones: [{ num: "+65 6297 7564", tag: "WhatsApp" }, { num: "+65 6247 7001", tag: "Office" }],
          hours: P("월~금 09:00~21:00 (WhatsApp 가능) · 사무실 180B Bencoolen St #09-01", "Mon–Fri 09:00–21:00 (WhatsApp ok) · office 180B Bencoolen St #09-01", "Thứ 2–6 09:00–21:00 (WhatsApp được) · văn phòng 180B Bencoolen St #09-01", "月~金 09:00~21:00（WhatsApp可）・事務所 180B Bencoolen St #09-01", "周一至周五 09:00–21:00 (可用WhatsApp)·办公室 180B Bencoolen St #09-01"),
          langs: P("영어·다국어 (무료)", "English & other languages (free)", "Tiếng Anh·đa ngôn ngữ (miễn phí)", "英語・多言語（無料）", "英语·多语言(免费)"),
          url: "https://twc2.org.sg/info-for-clients-2021/basic-info-english/", site: "twc2.org.sg"
        },
        home: {
          name: P("HOME (Humanitarian Organisation for Migration Economics)", "HOME (Humanitarian Organisation for Migration Economics)", "HOME (Tổ chức nhân đạo vì kinh tế di cư)", "HOME（移住労働者支援団体）", "HOME (移民经济人道组织)"),
          phones: [{ num: "+65 6341 5535", tag: P("비가사", "Non-domestic", "Phi hộ gia đình", "家事以外", "非家政") }, { num: "+65 9787 3122", tag: P("가사", "Domestic", "Giúp việc nhà", "家事", "家政") }],
          hours: P("운영시간은 공식 안내 확인 (비가사 +65 6341 5535 · 가사 +65 9787 3122)", "Check official hours (non-domestic +65 6341 5535 · domestic +65 9787 3122)", "Xem giờ chính thức (phi hộ gia đình +65 6341 5535 · giúp việc +65 9787 3122)", "運営時間は公式案内で確認（非家事 +65 6341 5535・家事 +65 9787 3122）", "运营时间请以官方为准(非家政 +65 6341 5535·家政 +65 9787 3122)"),
          langs: P("다국어 (무료)", "Multiple languages (free)", "Đa ngôn ngữ (miễn phí)", "多言語（無料）", "多语言(免费)"),
          url: "https://www.home.org.sg/contact", site: "home.org.sg"
        },
        police: {
          name: P("Singapore Police 999", "Singapore Police 999", "Cảnh sát Singapore 999", "シンガポール警察 999", "新加坡警察 999"),
          phones: [{ num: "999", tag: P("경찰", "Police", "Cảnh sát", "警察", "警察") }],
          hours: P("24시간", "24 hours", "24 giờ", "24時間", "24小时"),
          langs: P("영어", "English", "Tiếng Anh", "英語", "英语"),
          url: "", site: ""
        }
      },
      cards: {
        wage: {
          a: "mom",
          docs: P("고용계약서 · 급여명세서 · 통장 거래내역 · 워크퍼밋(IPA)", "Employment contract · payslips · bank statements · work pass (IPA)", "Hợp đồng lao động · phiếu lương · sao kê ngân hàng · giấy phép lao động (IPA)", "雇用契約書・給与明細・通帳取引履歴・ワークパーミット（IPA）", "雇佣合同·工资单·银行流水·工作准证(IPA)"),
          say: "My employer is not paying my salary correctly. I need help.",
          note: P("MOM 6438 5122 (월~금 08:30~17:30). TWC2 +65 6297 7564 무료 상담·MOM 동행.", "MOM 6438 5122 (Mon–Fri 08:30–17:30). TWC2 +65 6297 7564 free advice, accompanies you to MOM.", "MOM 6438 5122 (Thứ 2–6 08:30–17:30). TWC2 +65 6297 7564 tư vấn miễn phí, đồng hành đến MOM.", "MOM 6438 5122（月~金 08:30~17:30）。TWC2 +65 6297 7564 無料相談・MOM同行。", "MOM 6438 5122(周一至周五 08:30–17:30)。TWC2 +65 6297 7564 免费咨询·陪同去MOM。")
        },
        dismissal: {
          a: "mom",
          docs: P("계약서 · 급여명세서 · 해고 통지 · 문자 기록", "Contract · payslips · termination letter · messages", "Hợp đồng · phiếu lương · thư chấm dứt hợp đồng · tin nhắn", "契約書・給与明細・解雇通知・メッセージ記録", "合同·工资单·解雇通知·短信记录"),
          say: "I was dismissed or told to leave. I want to check my rights.",
          note: P("Work Permit는 고용주 귀속 — 이직 시 MOM 허가, 소송 중 Special Pass 가능. TWC2·HOME 상담.", "Work Permits are tied to the employer — change of employer needs MOM approval; Special Pass possible during proceedings. TWC2·HOME advise.", "Work Permit gắn với chủ lao động — đổi chủ cần MOM chấp thuận; có thể có Special Pass trong quá trình khiếu nại. TWC2·HOME tư vấn.", "Work Permitは雇用主に紐づく — 転職はMOM許可、訴訟中はSpecial Pass可能。TWC2・HOME相談。", "Work Permit绑定雇主 — 换雇主需MOM批准，诉讼期间可获Special Pass。TWC2·HOME咨询。")
        },
        injury: {
          a: "mom",
          docs: P("진료비 영수증 · 사고 보고서 · 워크퍼밋 · 계약서", "Medical bills · incident report · work pass · contract", "Hóa đơn y tế · báo cáo tai nạn · giấy phép lao động · hợp đồng", "診療費領収書・事故報告書・ワークパーミット・契約書", "医疗费收据·事故报告·工作准证·合同"),
          say: "I was injured at work and need help with my medical claim.",
          note: P("Work Permit는 고용주가 기본 상업보험 가입 의무(한도 제한).", "For Work Permit holders the employer must provide basic commercial insurance (capped coverage).", "Với Work Permit, chủ lao động phải mua bảo hiểm thương mại cơ bản (có giới hạn).", "Work Permitは雇用主が基本商業保険に加入する義務（限度あり）。", "Work Permit由雇主必须购买基本商业保险(有上限)。")
        },
        harass: {
          a: "twc2",
          docs: P("일시·장소 기록 · 문자 기록 · 진료 기록", "Dates/places · messages · medical records", "Thời gian·địa điểm · tin nhắn · hồ sơ y tế", "日時・場所の記録・メッセージ記録・診療記録", "时间·地点记录·短信记录·医疗记录"),
          say: "I am being harassed or abused by my employer. I need help.",
          note: P("TWC2(+65 6297 7564, 월~금 09~21시, WhatsApp 가능) 무료. 가사 도우미는 HOME 가사 +65 9787 3122.", "TWC2 (+65 6297 7564, Mon–Fri 09:00–21:00, WhatsApp) free. Domestic helpers: HOME domestic +65 9787 3122.", "TWC2 (+65 6297 7564, Thứ 2–6 09:00–21:00, WhatsApp) miễn phí. Giúp việc gia đình: HOME +65 9787 3122.", "TWC2（+65 6297 7564、月~金 09~21時、WhatsApp可）無料。家事ヘルパーはHOME +65 9787 3122。", "TWC2(+65 6297 7564，周一至周五 09:00–21:00，可WhatsApp)免费。家政帮佣请拨HOME +65 9787 3122。")
        },
        passport: {
          a: "mom",
          docs: P("여권 사본(있으면) · 워크퍼밋 · 계약서", "Passport copy (if any) · work pass · contract", "Bản sao hộ chiếu (nếu có) · giấy phép lao động · hợp đồng", "旅券コピー（あれば）・ワークパーミット・契約書", "护照复印件(如有)·工作准证·合同"),
          say: "My employer is keeping my passport or documents.",
          note: P("MOM 6438 5122 · TWC2·HOME 무료 상담. 급하면 경찰 999.", "MOM 6438 5122 · TWC2·HOME free advice. Emergency: police 999.", "MOM 6438 5122 · TWC2·HOME tư vấn miễn phí. Khẩn cấp: cảnh sát 999.", "MOM 6438 5122・TWC2・HOME無料相談。緊急は警察999。", "MOM 6438 5122·TWC2·HOME免费咨询。紧急拨警察999。")
        },
        visa: {
          a: "mom",
          docs: P("여권 · IPA · 워크퍼밋 카드 · 고용계약서", "Passport · IPA · work pass card · employment contract", "Hộ chiếu · IPA · thẻ giấy phép lao động · hợp đồng lao động", "旅券・IPA・ワークパーミットカード・雇用契約書", "护照·IPA·工作准证卡·雇佣合同"),
          say: "I want to verify my work pass and change of employer rules.",
          note: P("MOM 승인 IPA·급여 조건 확인. 합법 수수료 상한: 계약연도 1개월·최대 2개월. 이직 시 MOM 허가.", "Check MOM-approved IPA and salary terms. Legal fee cap: 1 month's salary per contract year, max 2 months. Change of employer needs MOM approval.", "Kiểm tra IPA được MOM phê duyệt·điều kiện lương. Mức phí hợp pháp: 1 tháng lương/năm hợp đồng, tối đa 2 tháng. Đổi chủ cần MOM chấp thuận.", "MOM承認IPA・給与条件を確認。合法手数料上限：契約年1か月分・最大2か月分。転職はMOM許可。", "确认MOM批准的IPA·工资条件。合法费用上限：合同年1个月工资·最多2个月。换雇主需MOM批准。")
        },
        housing: {
          a: "twc2",
          docs: P("계약서 · 기숙사 주소 · 사진 · 송금 영수증", "Contract · dormitory address · photos · payment receipts", "Hợp đồng · địa chỉ ký túc xá · ảnh · biên lai chuyển tiền", "契約書・寮の住所・写真・送金領収書", "合同·宿舍地址·照片·转账收据"),
          say: "My housing or dormitory is unsafe or overcrowded. I need help.",
          note: P("MOM 6438 5122(숙소·불법 배치 신고). Work Permit 숙소 기준 위반 신고.", "MOM 6438 5122 (report accommodation/illegal deployment). Report breaches of Work Permit housing standards.", "MOM 6438 5122 (báo cáo chỗ ở·bố trí trái phép). Báo vi phạm tiêu chuẩn nhà ở Work Permit.", "MOM 6438 5122（宿舎・違法配置申告）。Work Permit宿舎基準違反を申告。", "MOM 6438 5122(举报宿舍·非法调配)。举报违反Work Permit宿舍标准。")
        },
        broker: {
          a: "mom_pdf",
          docs: P("구인 공고 · 송금 영수증 · 문자 기록 · 계약서 · 에이전트 연락처", "Job ad · payment receipts · messages · contract · agent contact", "Tin tuyển dụng · biên lai chuyển tiền · tin nhắn · hợp đồng · liên hệ đại lý", "求人広告・送金領収書・メッセージ記録・契約書・エージェント連絡先", "招聘广告·转账收据·短信记录·合同·中介联系方式"),
          say: "An agent asked me for a high fee for my job. I want to report it.",
          note: P("건설 신규 채용비용 SGD 13,000~16,000(월급의 최대 20배). 2024년 kickback 조사 250건·51개 사 처분·12개 사 기소·1인 평균 S$6,600. IPA 위조·급여 허위 기재 주의. MOM 6438 5122.", "Construction recruitment costs SGD 13,000–16,000 (up to 20× monthly pay). 2024 kickback probes: 250 cases, 51 firms sanctioned, 12 charged, avg S$6,600 per worker. Beware forged IPAs/false salaries. MOM 6438 5122.", "Chi phí tuyển dụng xây dựng SGD 13.000–16.000 (tới 20 lần lương tháng). Điều tra kickback 2024: 250 vụ, 51 công ty bị xử lý, 12 bị truy tố, trung bình S$6.600/người. Cảnh giác IPA giả·kê lương sai. MOM 6438 5122.", "建設の新規採用費用SGD 13,000~16,000（月給の最大20倍）。2024年kickback調査250件・51社処分・12社起訴・1人平均S$6,600。IPA偽造・給与虚偽記載に注意。MOM 6438 5122。", "建筑业新招聘费SGD 13,000–16,000(最高为月薪20倍)。2024年回扣调查250件·51家被处罚·12家被起诉·人均S$6,600。警惕伪造IPA·虚报工资。MOM 6438 5122。")
        },
        health: {
          a: "mom",
          docs: P("워크퍼밋 · 보험증 · 진료비 영수증", "Work pass · insurance card · medical bills", "Giấy phép lao động · thẻ bảo hiểm · hóa đơn y tế", "ワークパーミット・保険証・診療費領収書", "工作准证·保险卡·医疗费收据"),
          say: "I need help with my medical insurance and hospital bills.",
          note: P("Work Permit는 고용주가 기본 상업보험 가입 의무(한도 제한). 급하면 999.", "For Work Permit holders the employer must provide basic commercial insurance (capped). Emergency: 999.", "Với Work Permit, chủ phải mua bảo hiểm thương mại cơ bản (có giới hạn). Khẩn cấp: 999.", "Work Permitは雇用主が基本商業保険に加入する義務（限度あり）。緊急は999。", "Work Permit由雇主必须购买基本商业保险(有上限)。紧急拨999。")
        },
        emergency: {
          a: "police",
          docs: P("현재 주소 · 상황", "Current address · situation", "Địa chỉ hiện tại · tình huống", "現在の住所・状況", "当前地址·情况"),
          say: "I need emergency help right now.",
          note: P("경찰 999 (24시간).", "Police 999 (24 hours).", "Cảnh sát 999 (24 giờ).", "警察999（24時間）。", "警察999(24小时)。")
        }
      }
    },

    /* ── 🇦🇪 UAE ──────────────────────────────────────────── */
    AE: {
      flag: "🇦🇪",
      name: P("아랍에미리트 (UAE)", "United Arab Emirates (UAE)", "Các Tiểu vương quốc Ả Rập Thống nhất (UAE)", "アラブ首長国連邦（UAE）", "阿联酋 (UAE)"),
      agencies: {
        mohre: {
          name: P("MOHRE (인력·에미리트화부)", "MOHRE (Ministry of Human Resources and Emiratisation)", "MOHRE (Bộ Nguồn nhân lực và Emiratisation)", "MOHRE（人材・自国民雇用省）", "MOHRE (人力资源和本地化部)"),
          phones: [{ num: "600 590 000", tag: P("24시간", "24 hours", "24 giờ", "24時間", "24小时") }],
          hours: P("24시간 다국어 · MOHRE 앱 ‘My Salary’", "24h multilingual · MOHRE app ‘My Salary’", "24 giờ đa ngôn ngữ · ứng dụng MOHRE ‘My Salary’", "24時間多言語・MOHREアプリ「My Salary」", "24小时多语言·MOHRE应用‘My Salary’"),
          langs: P("다국어 24시간", "Multilingual 24h", "Đa ngôn ngữ 24 giờ", "多言語24時間", "多语言24小时"),
          url: "https://www.mohre.gov.ae", site: "mohre.gov.ae"
        },
        mohre_offer: {
          name: P("MOHRE 오퍼레터 바코드 검증 · GDRFA(두바이) · ICP(기타 에미리트)", "MOHRE offer-letter barcode check · GDRFA (Dubai) · ICP (other emirates)", "Kiểm tra mã vạch offer letter MOHRE · GDRFA (Dubai) · ICP (các tiểu vương quốc khác)", "MOHREオファーレターバーコード照会・GDRFA（ドバイ）・ICP（他首長国）", "MOHRE 录用通知条形码验证·GDRFA(迪拜)·ICP(其他酋长国)"),
          phones: [{ num: "901", tag: P("두바이 경찰", "Dubai Police", "Cảnh sát Dubai", "ドバイ警察", "迪拜警察") }],
          hours: P("MOHRE 포털·앱에서 바코드 조회 · 두바이 경찰 901", "Barcode check on MOHRE portal/app · Dubai Police 901", "Tra mã vạch trên cổng/ứng dụng MOHRE · Cảnh sát Dubai 901", "MOHREポータル・アプリでバーコード照会・ドバイ警察901", "在MOHRE门户/应用查询条形码·迪拜警察901"),
          langs: P("다국어", "Multilingual", "Đa ngôn ngữ", "多言語", "多语言"),
          url: "https://www.mohre.gov.ae", site: "mohre.gov.ae"
        },
        police: {
          name: P("두바이 경찰 901 · 긴급 999", "Dubai Police 901 · Emergency 999", "Cảnh sát Dubai 901 · Khẩn cấp 999", "ドバイ警察 901・緊急 999", "迪拜警察 901·紧急 999"),
          phones: [{ num: "901", tag: P("두바이 경찰", "Dubai Police", "Cảnh sát Dubai", "ドバイ警察", "迪拜警察") }, { num: "999", tag: P("긴급", "Emergency", "Khẩn cấp", "緊急", "紧急") }],
          hours: P("24시간", "24 hours", "24 giờ", "24時間", "24小时"),
          langs: P("다국어", "Multilingual", "Đa ngôn ngữ", "多言語", "多语言"),
          url: "https://www.dubaipolice.gov.ae", site: "dubaipolice.gov.ae"
        }
      },
      cards: {
        wage: {
          a: "mohre",
          docs: P("오퍼레터 · 고용계약서 · 급여명세서 · WPS 기록 · Emirates ID/여권", "Offer letter · contract · payslips · WPS records · Emirates ID/passport", "Offer letter · hợp đồng · phiếu lương · hồ sơ WPS · Emirates ID/hộ chiếu", "オファーレター・雇用契約書・給与明細・WPS記録・Emirates ID/旅券", "录用通知·雇佣合同·工资单·WPS记录·Emirates ID/护照"),
          say: "My employer has not paid my wages through WPS. I need help.",
          note: P("MOHRE 600 590 000 (24시간 다국어), MOHRE 앱 ‘My Salary’. 무료, 중재 3~4주(2차 자료).", "MOHRE 600 590 000 (24h multilingual), MOHRE app ‘My Salary’. Free; mediation 3–4 weeks (secondary source).", "MOHRE 600 590 000 (24 giờ đa ngôn ngữ), ứng dụng ‘My Salary’. Miễn phí; hòa giải 3–4 tuần (nguồn thứ cấp).", "MOHRE 600 590 000（24時間多言語）、MOHREアプリ「My Salary」。無料、仲裁3~4週（二次資料）。", "MOHRE 600 590 000(24小时多语言)，MOHRE应用‘My Salary’。免费，调解3–4周(二手资料)。")
        },
        dismissal: {
          a: "mohre",
          docs: P("계약서 · 해고 통지 · 급여명세서 · Emirates ID", "Contract · termination letter · payslips · Emirates ID", "Hợp đồng · thư chấm dứt · phiếu lương · Emirates ID", "契約書・解雇通知・給与明細・Emirates ID", "合同·解雇通知·工资单·Emirates ID"),
          say: "I was dismissed and want to check my rights and dues.",
          note: P("MOHRE 분쟁 절차 — 무료. 계약 변경(contract switching) 주의.", "MOHRE dispute process — free. Beware contract switching.", "Quy trình giải quyết tranh chấp MOHRE — miễn phí. Cảnh giác contract switching.", "MOHRE紛争手続 — 無料。契約変更（contract switching）に注意。", "MOHRE争议程序 — 免费。注意合同变更(contract switching)。")
        },
        injury: {
          a: "mohre",
          docs: P("진단서 · 사고 보고서 · 계약서 · Emirates ID", "Medical report · incident report · contract · Emirates ID", "Báo cáo y tế · báo cáo tai nạn · hợp đồng · Emirates ID", "診断書・事故報告書・契約書・Emirates ID", "诊断书·事故报告·合同·Emirates ID"),
          say: "I was injured at work and need help with my claim.",
          note: P("고용주 의료보험 의무. 급하면 999.", "Employer must provide health insurance. Emergency: 999.", "Chủ lao động có nghĩa vụ bảo hiểm y tế. Khẩn cấp: 999.", "雇用主の医療保険義務。緊急は999。", "雇主有医疗保险义务。紧急拨999。")
        },
        harass: {
          a: "mohre",
          docs: P("일시·장소 기록 · 문자 기록 · 증인 연락처", "Dates/places · messages · witness contacts", "Thời gian·địa điểm · tin nhắn · liên hệ nhân chứng", "日時・場所の記録・メッセージ記録・証人の連絡先", "时间·地点记录·短信记录·证人联系方式"),
          say: "I am being harassed or threatened at work.",
          note: P("MOHRE 600 590 000. 급하면 두바이 경찰 901·긴급 999.", "MOHRE 600 590 000. Urgent: Dubai Police 901 · emergency 999.", "MOHRE 600 590 000. Khẩn: Cảnh sát Dubai 901 · khẩn cấp 999.", "MOHRE 600 590 000。緊急はドバイ警察901・緊急999。", "MOHRE 600 590 000。紧急拨迪拜警察901·紧急999。")
        },
        passport: {
          a: "mohre",
          docs: P("여권 사본(있으면) · 계약서 · Emirates ID", "Passport copy (if any) · contract · Emirates ID", "Bản sao hộ chiếu (nếu có) · hợp đồng · Emirates ID", "旅券コピー（あれば）・契約書・Emirates ID", "护照复印件(如有)·合同·Emirates ID"),
          say: "My employer is keeping my passport. I need help.",
          note: P("여권 보관 금지. MOHRE 600 590 000 · 두바이 경찰 901.", "Keeping a passport is prohibited. MOHRE 600 590 000 · Dubai Police 901.", "Giữ hộ chiếu là bị cấm. MOHRE 600 590 000 · Cảnh sát Dubai 901.", "旅券保管は禁止。MOHRE 600 590 000・ドバイ警察901。", "禁止扣留护照。MOHRE 600 590 000·迪拜警察901。")
        },
        visa: {
          a: "mohre_offer",
          docs: P("여권 · 오퍼레터(바코드) · 취업 입국허가 · Emirates ID", "Passport · offer letter (barcode) · work entry permit · Emirates ID", "Hộ chiếu · offer letter (mã vạch) · giấy phép nhập cảnh làm việc · Emirates ID", "旅券・オファーレター（バーコード）・就労入国許可・Emirates ID", "护照·录用通知(条形码)·工作入境许可·Emirates ID"),
          say: "I want to verify my job offer and work visa.",
          note: P("취업 입국허가(work entry permit) 필요 — 관광·방문비자로는 취업 불가. 두바이 GDRFA·기타 에미리트 ICP.", "A work entry permit is required — tourist/visit visas cannot be used for work. Dubai GDRFA · other emirates ICP.", "Cần giấy phép nhập cảnh làm việc (work entry permit) — visa du lịch·thăm thân không được làm việc. Dubai GDRFA · tiểu vương quốc khác ICP.", "就労入国許可（work entry permit）が必要 — 観光・訪問ビザでは就労不可。ドバイGDRFA・他首長国ICP。", "需要工作入境许可(work entry permit) — 旅游·访问签证不可工作。迪拜GDRFA·其他酋长国ICP。")
        },
        housing: {
          a: "mohre",
          docs: P("계약서 · 숙소 주소 · 사진 · 송금 영수증", "Contract · accommodation address · photos · payment receipts", "Hợp đồng · địa chỉ nơi ở · ảnh · biên lai chuyển tiền", "契約書・宿舎住所・写真・送金領収書", "合同·住宿地址·照片·转账收据"),
          say: "My accommodation provided by the employer is unsafe.",
          note: P("고용주 제공 숙소 기준 위반 신고는 MOHRE 600 590 000.", "Report breaches of employer accommodation standards to MOHRE 600 590 000.", "Báo vi phạm tiêu chuẩn nhà ở do chủ cung cấp tới MOHRE 600 590 000.", "雇用主提供宿舎の基準違反はMOHRE 600 590 000へ。", "举报雇主提供的宿舍标准违规请拨MOHRE 600 590 000。")
        },
        broker: {
          a: "mohre_offer",
          docs: P("오퍼레터 · 송금 영수증 · 문자 기록 · 에이전트 연락처", "Offer letter · payment receipts · messages · agent contact", "Offer letter · biên lai chuyển tiền · tin nhắn · liên hệ đại lý", "オファーレター・送金領収書・メッセージ記録・エージェント連絡先", "录用通知·转账收据·短信记录·中介联系方式"),
          say: "An agent asked me to pay for a job offer. I want to verify it.",
          note: P("2025년 채용비용 민원 10,646건(98% 해결)·위반 적발 29,000건. AI 봇 구인 사기 피해 Dh800 사례. 오퍼레터 바코드 조회.", "2025 recruitment-fee complaints 10,646 (98% resolved); 29,000 violations detected. AI-bot job scam case lost Dh800. Verify the offer-letter barcode.", "Năm 2025: 10.646 khiếu nại phí tuyển dụng (98% giải quyết); phát hiện 29.000 vi phạm. Vụ lừa đảo bằng bot AI thiệt hại Dh800. Kiểm tra mã vạch offer letter.", "2025年の採用費用苦情10,646件（98%解決）・違反摘発29,000件。AIボット求人詐欺の被害Dh800事例。オファーレターのバーコード照会。", "2025年招聘费投诉10,646件(98%解决)·查处违规29,000件。AI机器人招聘诈骗损失Dh800案例。查询录用通知条形码。")
        },
        health: {
          a: "mohre",
          docs: P("Emirates ID · 보험증 · 진료비 영수증", "Emirates ID · insurance card · medical bills", "Emirates ID · thẻ bảo hiểm · hóa đơn y tế", "Emirates ID・保険証・診療費領収書", "Emirates ID·保险卡·医疗费收据"),
          say: "I need help with my employer health insurance.",
          note: P("고용주 의료보험 의무. 긴급 999.", "Employer must provide health insurance. Emergency: 999.", "Chủ lao động có nghĩa vụ bảo hiểm y tế. Khẩn cấp: 999.", "雇用主の医療保険義務。緊急は999。", "雇主有医疗保险义务。紧急拨999。")
        },
        emergency: {
          a: "police",
          docs: P("현재 주소 · 상황", "Current address · situation", "Địa chỉ hiện tại · tình huống", "現在の住所・状況", "当前地址·情况"),
          say: "I need emergency help right now.",
          note: P("긴급 999 · 두바이 경찰 901.", "Emergency 999 · Dubai Police 901.", "Khẩn cấp 999 · Cảnh sát Dubai 901.", "緊急999・ドバイ警察901。", "紧急999·迪拜警察901。")
        }
      }
    }
  });
})();
