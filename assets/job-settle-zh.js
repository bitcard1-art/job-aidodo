/* job.aidodo.kr — 城市房价·医疗·初期安顿指南数据 (ZH) — 参考行情与官方程序，2026-12-20 确认基准 */
window.JOB_SETTLE = window.JOB_SETTLE || {};
window.JOB_SETTLE.zh = {
  links: {
    KR: [
      { label: "HiKorea 出入境·外国人预约", url: "https://www.hikorea.go.kr" },
      { label: "国民健康保险公团 (NHIS)", url: "https://www.nhis.or.kr" },
      { label: "国土部 全租房·月租房实际交易价", url: "https://rt.molit.go.kr" },
      { label: "互联网登记所", url: "https://www.iros.go.kr" }
    ],
    US: [
      { label: "USCIS (美国移民局)", url: "https://www.uscis.gov" },
      { label: "HealthCare.gov (健康保险)", url: "https://www.healthcare.gov" },
      { label: "USA.gov", url: "https://www.usa.gov" }
    ],
    JP: [
      { label: "出入国在留管理厅 (ISA)", url: "https://www.moj.go.jp/isa/" },
      { label: "厚生劳动省 外国人就业服务", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/gaikokujin/index.html" },
      { label: "全国健康保险协会", url: "https://www.kyoukaikenpo.or.jp/" }
    ],
    DE: [
      { label: "Make it in Germany", url: "https://www.make-it-in-germany.com/en/" },
      { label: "BAMF (联邦移民局)", url: "https://www.bamf.de/EN/" },
      { label: "柏林住址登记 (Anmeldung)", url: "https://service.berlin.de/dienstleistung/120686/" }
    ],
    AU: [
      { label: "澳大利亚内政部 (Home Affairs)", url: "https://immi.homeaffairs.gov.au" },
      { label: "TIS National 口译服务", url: "https://www.tisnational.gov.au" }
    ],
    VN: [
      { label: "越南出入境管理局", url: "https://xuatnhapcanh.gov.vn" }
    ]
  },
  cities: [
    {
      id: "kr-seoul", country: "KR", flag: "🇰🇷", name: "首尔",
      tagline: "韩国首都 — 工作、医院和交通最密集的城市。第一个月先住公司附近的单间、考试院或合租房，负担会小很多。",
      emergency: "112 · 119", emergencyNote: "警察 112 · 火灾·急救 119 (24小时，可连接口译)",
      housing: {
        rent: "单间：保证金 500万~1,000万韩元 · 月租 50万~90万韩元 / 考试院·合租房：保证金 0~100万 · 月 40万~70万韩元 (2026年基准，因地区和选项而异)",
        routes: [
          "公司宿舍或员工住房最安全也最省钱。先确认入职指南中的住房条件。",
          "通过持牌房地产中介签约：确认营业执照和中介资格，并在合同中写明保证金、月租、管理费和返还日期。",
          "签约前在互联网登记所打印登记事项证明书，确认所有者和抵押权，并与房东身份证核对。",
          "入住后办理迁入申报（居民中心或 Government24）并取得确定日期，有助于保护保证金。"
        ],
        scams: [
          "确认登记事项证明书之前不要转保证金。不要只听『我是房东代理人』就相信。",
          "远低于行情的房源、催你付现金的房源可能是诈骗（注意全租保证金陷阱）。",
          "没有合同只在短信里要求转账就拒绝，中介费·管理费的所有项目都要书面确认。"
        ]
      },
      medical: {
        insurance: "外国人登记后加入国民健康保险（职场加入由公司办理，地区加入请咨询公团）。留学生（D-2）等根据居留资格加入方式不同。",
        hospital: "急救打119，轻微症状去附近诊所和药店。大医院设有国际诊疗中心，可提供英语和口译支持。",
        language: "1345 外国人综合咨询中心（24小时，越南语·英语·中文等）、1339 疾病管理厅咨询（24小时）。向医院请求口译有时可获得免费支持。",
        tips: [
          "去医院时带上护照、外国人登录证和保险证。看不懂的文件签字前先向1345或口译确认。",
          "在药店请药师区分处方药和非处方药。"
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM·开通手机", desc: "在机场或便利店用护照开通预付费SIM（含eSIM），或去运营商门店办理。" },
        { day: "D+1~3", title: "找临时住处", desc: "先住公司宿舍、考试院或合租房，再从容地看房。" },
        { day: "D+1~7", title: "预约外国人登记", desc: "入境后90天内通过HiKorea预约管辖区出入境。准备护照、照片和在职证明。" },
        { day: "D+1~7", title: "银行账户·交通卡", desc: "外国人登录证出来后在银行开户，并在便利店购买交通卡（T-money）。" },
        { day: "D+7", title: "确认健康保险", desc: "外国人登记后向公团（1577-1000）或公司人事确认健康保险加入情况。" },
        { day: "D+7", title: "保存紧急电话", desc: "把119·112·1345·1339、公司和大使馆号码存进手机。" },
        { day: "D+30", title: "整理住址·合同", desc: "办理迁入申报和确定日期，把合同和收据拍照留存。" }
      ]
    },
    {
      id: "kr-ansan", country: "KR", flag: "🇰🇷", name: "安山",
      tagline: "紧邻半月·始华产业园的外国劳动者聚居城市 — 元谷洞、仙府洞一带有多元文化商店和口译支持，起步比较安心。",
      emergency: "112 · 119", emergencyNote: "警察 112 · 火灾·急救 119 · 安山出入境须提前在HiKorea预约",
      housing: {
        rent: "单间：保证金 300万~1,000万韩元 · 月租 30万~60万韩元 / 安静住宅·考试院 月 20万~40万韩元 (2026年基准)",
        routes: [
          "很多工作单位提供公司宿舍或员工住房。务必确认劳动合同中的住房提供和扣款条件。",
          "在元谷洞·仙府洞的持牌中介签约，并可请外国人居民支援本部或多文化家庭支援中心协助口译。",
          "签约前确认登记事项证明书和房东身份证，入住后办理迁入申报和确定日期。",
          "务必确认月租是否包含管理费·水费·燃气费，并写进合同。"
        ],
        scams: [
          "拒绝把保证金转到房东以外第三方账户的要求。",
          "『免保证金只付月租』的房源，退房时可能以恢复原状费、管理费名义多收费。",
          "没有合同只收现金、偷偷带你看上锁房间的代理人都是诈骗。"
        ]
      },
      medical: {
        insurance: "就业（E-9等）后以国民健康保险职场加入为原则，由公司办理。外国人登录证出来后到公团确认加入情况。",
        hospital: "急救119。有安山中央医院、高丽大安山医院等大型医院和附近诊所、药店，也有许多多元文化口译支援机构。",
        language: "1345（24小时多语言）、1644-0644 外国劳动者支援（免费口译）、1339。外国人居民支援本部·多文化家庭支援中心也提供口译和咨询。",
        tips: [
          "拖欠工资·工伤咨询可打1350（雇佣劳动部，免费）。",
          "医院需要口译时，挂号前先说『需要口译支援』。"
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM·开通手机", desc: "在机场、便利店或运营商门店用护照开通预付费SIM。" },
        { day: "D+1~3", title: "确认宿舍·住房", desc: "把公司宿舍·住房的房间和管理费扣款条件拍照留存。" },
        { day: "D+1~7", title: "预约访问出入境", desc: "入境后90天内通过HiKorea预约安山出入境·外国人事事务所 — 没有预约不能办理。" },
        { day: "D+1~7", title: "申请外国人登记", desc: "准备护照、照片、在职证明和住址，申请外国人登记。" },
        { day: "D+7", title: "账户·交通卡", desc: "用外国人登录证开银行账户并购买交通卡。" },
        { day: "D+7", title: "劳动合同·健康保险", desc: "保管劳动合同副本，确认工资、加班费和健康保险加入。" },
        { day: "D+30", title: "保存咨询电话", desc: "保存1345·1644-0644·1350·119，并把合同、收据拍照留存。" }
      ]
    },
    {
      id: "vn-hcmc", country: "VN", flag: "🇻🇳", name: "胡志明市",
      tagline: "越南最大商业城市 — 国际医院和外国人社区很多，不同郡（Quận）的房租差距很大。",
      emergency: "113 · 114 · 115", emergencyNote: "警察 113 · 消防 114 · 急救 115",
      housing: {
        rent: "服务式公寓 1BR 400~800 美元/月 (Quận 7·Thảo Điền·Bình Thạnh) / 本地单间·寄宿 150~350 美元/月 (350万~850万越盾) / 押金通常 1~2 个月 (2026年参考)",
        routes: [
          "优先看公司介绍的公寓或住处，并在合同（hợp đồng thuê nhà）中写明期限、押金、管理费和电价。",
          "确认中介或管理公司信息，以及房东身份证和产权证明（sổ đỏ）。",
          "入住后确认房东或雇主是否办理暂住登记（đăng ký tạm trú）— 与居留和劳动许可相关。",
          "同时拿到越南语原件和英语版合同，房租用银行转账并保留收据。"
        ],
        scams: [
          "没看房就被要求先转押金，直接拒绝。",
          "要求把押金转到房东以外的账户（亲戚、中介账户）是危险信号。",
          "远低于行情的房源、只发照片就催签约的房源可能是诈骗。"
        ]
      },
      medical: {
        insurance: "雇主有义务缴纳法定社会保险（Bảo hiểm xã hội）和医疗保险（BHYT）。确认公司是否办理，并另备旅行·意外·牙科保险以应对国际医院诊疗。",
        hospital: "急救115。有 FV Hospital（Quận 7，英语·法语）、Vinmec、Hoan My 等国际医院，药店（nhà thuốc）可购买简单处方药。",
        language: "国际医院提供英语口译。提前保存韩国领事馆、韩人会、公司人事的号码。",
        tips: [
          "去急诊时带上护照、保险证和劳动许可副本。",
          "大医院先预约再去，可缩短等待时间。"
        ]
      },
      checklist: [
        { day: "D+1", title: "开通SIM", desc: "在 Viettel·Mobifone 门店用护照登记并开通SIM。" },
        { day: "D+1~3", title: "暂住登记", desc: "确认房东或雇主办理 đăng ký tạm trú — 住址会用于劳动许可和TRC。" },
        { day: "D+1~7", title: "合同·劳动许可副本", desc: "把劳动合同、劳动许可、TRC 副本以纸质和照片保存。" },
        { day: "D+1~7", title: "银行账户", desc: "在 Techcombank·VCB 等用护照和劳动许可开户。" },
        { day: "D+7", title: "生活·交通应用", desc: "安装 Grab·Zalo，并用越南语保存公司和住处地址。" },
        { day: "D+7", title: "医院·保险确认", desc: "确认公司医疗保险（BHYT），保存附近国际医院和药店位置。" },
        { day: "D+30", title: "保存紧急电话", desc: "把115·113·大使馆·公司号码存入手机。" }
      ]
    },
    {
      id: "vn-hanoi", country: "VN", flag: "🇻🇳", name: "河内",
      tagline: "首都兼北部产业·IT基地 — Tây Hồ、Cầu Giấy、Ba Đình 一带聚集着外国人公寓和韩国人街区。",
      emergency: "113 · 114 · 115", emergencyNote: "警察 113 · 消防 114 · 急救 115",
      housing: {
        rent: "服务式公寓 1BR 350~700 美元/月 (Tây Hồ·Cầu Giấy·Ba Đình) / 本地寄宿·单间 120~300 美元/月 (300万~700万越盾) / 押金通常 1~2 个月 (2026年参考)",
        routes: [
          "优先看公司介绍的住处或服务式公寓，并在合同中写明期限、押金、管理费和电价。",
          "确认房东身份证、产权证明（sổ đỏ）和中介信息；条件允许时请懂越南语的熟人或口译陪同看房。",
          "入住后确认房东或雇主办理暂住登记（đăng ký tạm trú）。",
          "确认冬季取暖·热水方式和停电应对，房租用银行转账并保留收据。"
        ],
        scams: [
          "没看房就被要求先转押金，直接拒绝。",
          "转到非房东账户、没有合同只收现金，都很危险。",
          "远低于行情的房源、只发照片就催签约的房源可能是诈骗。"
        ]
      },
      medical: {
        insurance: "雇主有义务缴纳法定社会保险和医疗保险（BHYT）。确认公司加入情况，并备好旅行·意外保险以应对国际医院诊疗。",
        hospital: "急救115。可在 Vinmec、Hanoi French Hospital、国立 Bach Mai 医院等就诊，药店（nhà thuốc）遍布各处。",
        language: "国际医院·诊所提供英语口译。保存韩人会、大使馆、公司人事的号码。",
        tips: [
          "去急诊时带上护照、保险证和劳动许可副本。",
          "冬季呼吸道疾病增多，可准备口罩和常用药。"
        ]
      },
      checklist: [
        { day: "D+1", title: "开通SIM", desc: "在 Viettel·Mobifone 门店用护照登记并开通SIM。" },
        { day: "D+1~3", title: "暂住登记", desc: "确认房东或雇主办理 đăng ký tạm trú。" },
        { day: "D+1~7", title: "合同·劳动许可副本", desc: "把劳动合同、劳动许可、TRC 副本以纸质和照片保存。" },
        { day: "D+1~7", title: "银行账户", desc: "在 Techcombank·VCB 等用护照和劳动许可开户。" },
        { day: "D+7", title: "生活·交通应用", desc: "安装 Grab·Zalo，并用越南语保存公司和住处地址。" },
        { day: "D+7", title: "诊所·保险确认", desc: "确认公司医疗保险，保存附近国际诊所和药店位置。" },
        { day: "D+30", title: "保存紧急电话", desc: "把115·113·大使馆·公司号码存入手机。" }
      ]
    },
    {
      id: "us-nyc", country: "US", flag: "🇺🇸", name: "纽约",
      tagline: "世界最大劳动力市场 — 房租和押金都高，先确认合租和公司的租房支持。",
      emergency: "911", emergencyNote: "警察·消防·急救 911 · 非紧急咨询 311",
      housing: {
        rent: "合租房间 $1,100~2,000/月 · 单间公寓 $2,400~3,500/月 · 押金1个月 + 中介费(broker fee)通常1个月(年租的15%) (2026年参考)",
        routes: [
          "先确认公司的 relocation·住房支持，再选符合预算的区域（borough）。",
          "与持牌房地产中介签约，书面拿到 lease、转租同意和楼宇规则。",
          "签约前实地或视频看房，并准备护照、签证、在职和工资文件用于信用·收入审查。",
          "入住后在信箱写上名字，并把水电、网络账户转到自己名下。"
        ],
        scams: [
          "要求先用 Zelle、汇款或加密货币转押金可能是诈骗。看房前绝对不要汇款。",
          "以『人在国外，和代理人交易』为由只发照片的房东、盗用他人房源照片的广告要当心。",
          "没有合同的现金交易、远低于行情的房间要拒绝，并核对中介执照。"
        ]
      },
      medical: {
        insurance: "美国没有全国统一的公共医疗保险，雇主保险（PPO/HMO）是关键。入职第一天确认保险卡和保障范围（network·deductible），并按签证身份考虑 Marketplace 保险。",
        hospital: "急救911。危及生命去 ER，轻微症状去 urgent care 或附近 clinic（费用差距大）。处方药在 CVS·Walgreens 等药店取。",
        language: "可以向医院·诊所要求免费医疗口译（interpreter）。311 提供多语言咨询。",
        tips: [
          "随身带保险卡·身份证·护照，去 ER 前确认保险是否适用（network）。",
          "在保险药店名单内取处方药，费用更低。"
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM·eSIM", desc: "在机场或 T-Mobile·AT&T 门店用护照开通预付费SIM·eSIM。" },
        { day: "D+1~3", title: "临时住处·住址", desc: "先住酒店或短租，再搬到已签约的房间，并在信箱写上名字。" },
        { day: "D+1~7", title: "确认 I-94·文件", desc: "确认 I-94 记录和签证状态，查看工作许可和 SSN 申请日程。" },
        { day: "D+1~7", title: "银行账户", desc: "用护照·签证·地址证明在 Chase·Bank of America 等开户。" },
        { day: "D+7", title: "交通卡", desc: "用 OMNY·MTA 卡或应用乘坐地铁和公交。" },
        { day: "D+7", title: "确认健康保险", desc: "拿到公司保险卡，保存附近 urgent care·药店位置。" },
        { day: "D+30", title: "SSN·税务", desc: "确认 SSN 卡到达，保管第一份工资单（pay stub）和 W-4 文件。" }
      ]
    },
    {
      id: "us-sv", country: "US", flag: "🇺🇸", name: "硅谷",
      tagline: "世界尖端企业聚集地 — 用包含公司班车、住房支持、奖金和股票（RSU）的总薪酬来比较。",
      emergency: "911", emergencyNote: "警察·消防·急救 911 · 非紧急咨询 311",
      housing: {
        rent: "合租房间 $1,200~1,900/月 · 1BR 公寓 $2,600~3,600/月 (San Jose·Santa Clara·Mountain View) · 押金1个月+ (2026年参考)",
        routes: [
          "先确认公司 housing assistance·relocation 方案，再按班车和通勤时间选区域。",
          "与持牌中介或公寓管理公司签约，书面确认 lease、停车和 utility 条件。",
          "签约前实地·视频看房，并准备最近工资单和 offer letter 用于信用·收入审查。",
          "入住后，有车就登记住址和保险；没有车就查看公司班车、Caltrain、VTA 线路。"
        ],
        scams: [
          "看房前要求转押金或首月房租的，直接拒绝。",
          "『人在海外』让你和代理人交易、盗用照片的房源广告都是诈骗。",
          "避开远低于行情的房间和无合同现金交易，核对中介执照。"
        ]
      },
      medical: {
        insurance: "雇主保险（PPO/HMO）是关键。确认 Kaiser·Stanford Health·PAMF 等是否在 network 内，并在第一份工资前确认保险卡和保障范围。",
        hospital: "急救911。危及生命去 ER，轻微症状去 urgent care·clinic。药店有 CVS·Walgreens 等。",
        language: "可向医院要求免费口译（interpreter），211·311 提供多语言咨询。",
        tips: [
          "随身带保险卡和身份证，就诊前确认 network。",
          "在保险药店名单内取处方药，费用更低。"
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM·eSIM", desc: "在机场或 T-Mobile·AT&T 门店用护照开通预付费SIM·eSIM。" },
        { day: "D+1~3", title: "临时住处·住址", desc: "先住酒店或短租，再搬到已签约的房间或公寓。" },
        { day: "D+1~7", title: "确认 I-94·文件", desc: "确认 I-94 记录和签证状态，查看工作许可和 SSN 日程。" },
        { day: "D+1~7", title: "银行账户", desc: "用护照·签证·地址证明开银行账户。" },
        { day: "D+7", title: "交通·通勤", desc: "安装公司班车·Caltrain·VTA 应用，保存通勤路线。" },
        { day: "D+7", title: "确认健康保险", desc: "拿到公司保险卡，保存附近 urgent care·药店位置。" },
        { day: "D+30", title: "SSN·税务", desc: "确认 SSN 卡到达，保管工资单、W-4 和股票（RSU）说明。" }
      ]
    },
    {
      id: "jp-tokyo", country: "JP", flag: "🇯🇵", name: "东京",
      tagline: "安全便利的城市 — 但初期费用（敷金·礼金·保证公司）较高，务必确认合同中的总初期费用。",
      emergency: "110 · 119", emergencyNote: "警察 110 · 火灾·急救 119",
      housing: {
        rent: "1K（单间）月 8万~12万日元 · 中心区 12万~15万日元 / 合租房 5万~8万日元 · 敷金1~2个月 + 礼金1~2个月 + 中介费1个月（另税） (2026年参考)",
        routes: [
          "有公司社宅·寮最好。没有就在不动产公司查找可租给外国人的房源。",
          "签约前接受重要事项说明（重要事項説明），并拿到初期费用明细书面材料。",
          "通常需要保证公司（保証会社），确认加入费和保证费。",
          "入境后14天内到区役所办理转入申报（住民登録）— 地址会写在在留卡背面。",
          "2024年东京打工度假后记：月租7万日元的房间首月支付28万8400日元，加上3.5个月合同违约金合计56万6400日元（约为月租的5倍）。先用报价单确认总额。"
        ],
        scams: [
          "没看房就被要求先汇敷金·房租，直接拒绝。",
          "远低于行情的房源、中介费异常的中介，先查不动产公司的登记编号。",
          "没有合同·重要事项说明就催款就拒绝，并确认原状恢复条款。",
          "有人因是外国人、没有日本地址·电话、没有日本人保证人而被拒。请先确认可接待外国人的房源、保证公司和所需材料。"
        ]
      },
      medical: {
        insurance: "根据在留资格加入国民健康保险（区役所登记后办理）或公司健康保险。缴纳保费后个人负担为30%。",
        hospital: "急救119。大医院有国际诊疗科·口译窗口，轻微症状去附近诊所和药局（凭处方配药）。",
        language: "区役所·医院有时提供口译服务或翻译机。厚生劳动省外国人就业服务也可咨询。",
        tips: [
          "急救时提前记好『救急車をお願いします』（请叫救护车）和自家地址。",
          "随身携带保险证·在留卡·护照。",
          "2018年后记：没有保险时带状疱疹10分钟诊疗花约15万韩元加药费；感冒诊疗2500~3000日元（无保险约翻倍）。NHI也要自付30%，请出发前比较民间保险。"
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM·网络", desc: "在机场·电器街用护照·在留卡开通SIM·eSIM。" },
        { day: "D+1~3", title: "临时住处", desc: "先住公司寮·合租房·酒店，再到不动产公司签约。" },
        { day: "D+1~14", title: "区役所转入申报", desc: "带在留卡·护照，14天内办理住民登记并申请国民健康保险。" },
        { day: "D+1~7", title: "银行账户", desc: "在留卡出来后到邮贮银行（ゆうちょ）等开户。" },
        { day: "D+7", title: "交通IC卡", desc: "购买 Suica·PASMO，保存公司·家路线。" },
        { day: "D+7", title: "健康保险证", desc: "领取保险证（手册），保存附近诊所·药局位置。" },
        { day: "D+30", title: "申报·号码保存", desc: "保存119·110·公司·大使馆号码，并保管住民票副本。" }
      ]
    },
    {
      id: "de-berlin", country: "DE", flag: "🇩🇪", name: "柏林",
      tagline: "欧洲初创·IT中心 — Anmeldung（住址登记）是开户、健康保险和通信的关键。",
      emergency: "112", emergencyNote: "消防·急救 112 · 警察 110",
      housing: {
        rent: "WG（合租）房间 €500~800/月 · 一居室公寓 €900~1,300/月 · Kaution（押金）不超过3个月房租 (2026年参考)",
        routes: [
          "确认公司支持·relocation 服务，在 WG-Gesucht·Immobilienscout24 等查找房源并核实房东·中介。",
          "签约前看房（Besichtigung），在 Mietvertrag（合同）中写明期限、Kaution、Nebenkosten（管理费）。",
          "搬家后14天内在 Bürgeramt 预约 Anmeldung（住址登记）— 开户·健康保险·通信都需要。",
          "Kaution 存入专用账户并保留收据，退房时填写 Übergabeprotokoll（交接单）。"
        ],
        scams: [
          "房东说『人在国外』、没看房就先要押金·首月房租，是典型诈骗。",
          "账户户名与房东不一致就拒绝，没有 Mietvertrag 不要转账。",
          "远低于行情的房源、盗用照片的广告要举报·屏蔽。"
        ]
      },
      medical: {
        insurance: "德国原则上必须参加公共健康保险（GKV：TK·AOK·Barmer 等）。入职时可能需要保险加入证明，向公司·保险公司确认。",
        hospital: "急救112。危及生命去 Notaufnahme（急诊），轻微症状预约 Hausarzt（家庭医生）。药局是 Apotheke（夜间药局查 Notdienst）。",
        language: "向医院·保险公司询问是否有英语·口译支持，需要时请公司或社区口译协助。",
        tips: [
          "在药局请药师区分非处方药和处方药。",
          "随身携带保险卡·护照·Anmeldung 确认书。"
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM·eSIM", desc: "开通 Aldi Talk·Lidl Connect 等预付费SIM或eSIM。" },
        { day: "D+1~3", title: "临时住处", desc: "先住酒店·短租，再找 WG·公寓。看房（Besichtigung）是必须的。" },
        { day: "D+1~14", title: "Anmeldung", desc: "预约 Bürgeramt 登记住址。需要 Wohnungsgeberbestätigung。" },
        { day: "D+1~7", title: "健康保险", desc: "确认 TK·AOK·Barmer 等公共保险加入，并向公司提交保险证明。" },
        { day: "D+7", title: "银行账户", desc: "在 N26·Sparkasse 等开户（需要 Anmeldung 确认书）。" },
        { day: "D+7", title: "交通·Steuer-ID", desc: "购买 Deutschlandticket，确认 Steuer-ID（税号）邮寄到达。" },
        { day: "D+30", title: "保管文件·号码", desc: "把 Mietvertrag·Kaution 收据·保险证明拍照保存，并保存112·110。" }
      ]
    },
    {
      id: "au-sydney", country: "AU", flag: "🇦🇺", name: "悉尼",
      tagline: "海港城市 — 合租房是常态，bond（押金）正常应存放在 NSW Rental Bond Online。",
      emergency: "000", emergencyNote: "警察·消防·急救 000 · 非紧急健康咨询 13 11 26",
      housing: {
        rent: "合租房间 AUD 350~500/周 · 1BR 公寓 AUD 550~750/周 · bond 4周 (2026年参考)",
        routes: [
          "确认公司支持·relocation 信息后，在 Flatmates·realestate.com.au 等搜索房源并预约 inspection（看房）。",
          "与持牌 agent（在 NSW Fair Trading 登记）填写申请 — 准备护照·签证·在职·银行余额文件。",
          "bond 通过 NSW Rental Bond Online 缴纳并保留收据，入住时给 condition report 拍照。",
          "合同通常按周计（weekly rent），入住前确认退房通知期（notice period）。"
        ],
        scams: [
          "要求把 bond 转到个人账户的，直接拒绝。NSW 通过 Rental Bond Online 保管。",
          "没看房就要求转账、远低于行情的房源可能是诈骗。",
          "在 NSW Fair Trading 核对 agent 执照·公司名，没有 condition report 不要入住。"
        ]
      },
      medical: {
        insurance: "根据居留资格加入 Medicare（含互惠协定）、海外访客健康保险（OVHC）或公司保险。打工度假·482 等请确认 OVHC 条件。",
        hospital: "急救000。危及生命去 ED（急诊），轻微症状预约 GP — 可打 13 11 26 healthdirect 咨询。药局有 Chemist Warehouse 等。",
        language: "可请求免费口译·翻译服务（TIS National 131 450），GP·医院也提供口译支持。",
        tips: [
          "看 GP 前先预约，并带上 Medicare/OVHC 卡。",
          "急救时把地址和情况用英语先记下来。"
        ]
      },
      checklist: [
        { day: "D+1", title: "开通SIM", desc: "在 Optus·Telstra·Amaysim 等用护照和住址开通预付费SIM·eSIM。" },
        { day: "D+1~3", title: "临时住处", desc: "先住青旅·短租，再去看房、申请合租房。" },
        { day: "D+1~7", title: "申请TFN", desc: "在 ATO 在线免费申请税号（TFN）。" },
        { day: "D+1~7", title: "银行账户", desc: "在 CommBank·Westpac 等用护照·签证·住址开户。" },
        { day: "D+7", title: "Super·保险", desc: "确认 Superannuation（养老金）账户，领取 Medicare/OVHC 卡。" },
        { day: "D+7", title: "交通·GP", desc: "登记 Opal 卡，保存附近 GP·药局位置。" },
        { day: "D+30", title: "保管住房文件", desc: "保管 bond 收据·condition report 照片，并保存000·131 450。" }
      ]
    }
  ]
};
