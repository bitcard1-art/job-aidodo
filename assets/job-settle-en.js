/* job.aidodo.kr — city rent · medical · first-week settlement guide data (EN) — reference prices & official procedures, checked 2026-12-20 */
window.JOB_SETTLE = window.JOB_SETTLE || {};
window.JOB_SETTLE.en = {
  links: {
    KR: [
      { label: "HiKorea immigration booking", url: "https://www.hikorea.go.kr" },
      { label: "National Health Insurance Service (NHIS)", url: "https://www.nhis.or.kr" },
      { label: "MOLIT actual rent transactions", url: "https://rt.molit.go.kr" },
      { label: "Internet Registry (property register)", url: "https://www.iros.go.kr" }
    ],
    US: [
      { label: "USCIS (US immigration)", url: "https://www.uscis.gov" },
      { label: "HealthCare.gov (health insurance)", url: "https://www.healthcare.gov" },
      { label: "USA.gov", url: "https://www.usa.gov" }
    ],
    JP: [
      { label: "Immigration Services Agency (ISA)", url: "https://www.moj.go.jp/isa/" },
      { label: "MHLW foreign employment service", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/gaikokujin/index.html" },
      { label: "Japan Health Insurance Association", url: "https://www.kyoukaikenpo.or.jp/" }
    ],
    DE: [
      { label: "Make it in Germany", url: "https://www.make-it-in-germany.com/en/" },
      { label: "BAMF (Federal Office for Migration)", url: "https://www.bamf.de/EN/" },
      { label: "Berlin address registration (Anmeldung)", url: "https://service.berlin.de/dienstleistung/120686/" }
    ],
    AU: [
      { label: "Australian Home Affairs", url: "https://immi.homeaffairs.gov.au" },
      { label: "TIS National interpreting service", url: "https://www.tisnational.gov.au" }
    ],
    VN: [
      { label: "Vietnam Immigration Department", url: "https://xuatnhapcanh.gov.vn" }
    ]
  },
  cities: [
    {
      id: "kr-seoul", country: "KR", flag: "🇰🇷", name: "Seoul",
      tagline: "Korea's capital — the densest mix of jobs, hospitals and transit. For the first month, start with a studio, gosi-tel (budget room) or share house near work to keep costs low.",
      emergency: "112 · 119", emergencyNote: "Police 112 · Fire & ambulance 119 (24h, interpreter connection available)",
      housing: {
        rent: "Studio: deposit KRW 5–10M · rent KRW 500–900K/mo / Gosi-tel or share house: deposit KRW 0–1M · KRW 400–700K/mo (2026 reference; varies by area and options)",
        routes: [
          "Company dormitory or staff housing is the safest and cheapest option. Check the housing terms in your onboarding guide first.",
          "Sign through a licensed real-estate office: check its business registration and agent licence, and write the deposit, rent, maintenance fee and refund date into the contract.",
          "Right before signing, pull the property register from the Internet Registry to check the owner and mortgages, and match it with the landlord's ID.",
          "After moving in, file your address change at the community center or Government24 and get a fixed date stamp — this helps protect your deposit."
        ],
        scams: [
          "Never send a deposit before checking the property register. Do not trust 'I'm the landlord's agent' without documents.",
          "Deals far below market rent, or someone rushing you to pay cash, may be fraud (watch for 'jeonse' deposit traps).",
          "Refuse money requests by text only with no contract, and get every brokerage fee and maintenance item in writing."
        ]
      },
      medical: {
        insurance: "After alien registration you join the National Health Insurance (employer-based is handled by your company; regional coverage: ask NHIS). Students (D-2) and others may join differently by status.",
        hospital: "Call 119 for emergencies; for minor symptoms use a local clinic and pharmacy. Large hospitals have international clinics with English and interpreter support.",
        language: "1345 Foreigner Information Center (24h; Vietnamese, English, Chinese and more), 1339 KDCA health line (24h). Ask a hospital for an interpreter — free support is sometimes available.",
        tips: [
          "Bring your passport, alien registration card and insurance card to the hospital. Before signing any document you do not understand, check with 1345 or an interpreter.",
          "Ask the pharmacist to explain which medicines are over-the-counter and which need a prescription."
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM & mobile service", desc: "Activate a prepaid SIM (or eSIM) with your passport at the airport or a convenience store, or visit a carrier store." },
        { day: "D+1~3", title: "Temporary housing", desc: "Move into a company dorm, gosi-tel or share house first and look at rooms without rushing." },
        { day: "D+1~7", title: "Book alien registration", desc: "Within 90 days of arrival, book a visit to your local immigration office on HiKorea. Prepare passport, photo and employment proof." },
        { day: "D+1~7", title: "Bank account & transit card", desc: "Once your alien registration card arrives, open a bank account and buy a T-money transit card at a convenience store." },
        { day: "D+7", title: "Check health insurance", desc: "Confirm your National Health Insurance coverage with NHIS (1577-1000) or your HR team after registration." },
        { day: "D+7", title: "Save emergency numbers", desc: "Save 119, 112, 1345, 1339, your company and your embassy in your phone." },
        { day: "D+30", title: "Tidy address & contract", desc: "File the address change and fixed date, and keep photos of your contract and receipts." }
      ]
    },
    {
      id: "kr-ansan", country: "KR", flag: "🇰🇷", name: "Ansan",
      tagline: "A foreign-worker hub next to the Banwol–Sihwa industrial complex — Wongok-dong and Seonbu-dong have multicultural shops and interpreting support, so it is an easy place to start.",
      emergency: "112 · 119", emergencyNote: "Police 112 · Fire & ambulance 119 · Ansan Immigration requires a HiKorea advance booking",
      housing: {
        rent: "Studio: deposit KRW 3–10M · rent KRW 300–600K/mo / Quiet house or gosi-tel: KRW 200–400K/mo (2026 reference)",
        routes: [
          "Many workplaces provide dormitories or staff housing. Make sure the labour contract states the housing and deduction terms.",
          "Sign at a licensed real-estate office in Wongok-dong or Seonbu-dong, and ask the Foreign Residents Support Center or Multicultural Family Support Center for interpreting help.",
          "Before signing, check the property register and landlord ID; after moving in, file your address change and fixed date stamp.",
          "Confirm whether utilities (water, gas, maintenance) are included in the rent and write it into the contract."
        ],
        scams: [
          "Refuse any request to send a deposit to a third party's account instead of the landlord's.",
          "'No deposit, rent only' deals may cost more later through restoration charges or maintenance fees at move-out.",
          "A fake agent taking cash without a contract, or showing a locked room secretly, is a scam."
        ]
      },
      medical: {
        insurance: "After starting work (E-9 etc.), National Health Insurance as an employee is standard and your company handles it. Once your alien registration card arrives, check your coverage with NHIS.",
        hospital: "Emergency 119. There are large hospitals (Ansan Central Hospital, Korea University Ansan Hospital) plus local clinics and pharmacies, and many bodies offer multicultural interpreting.",
        language: "1345 (24h multilingual), 1644-0644 foreign-worker support (free interpreting), 1339. The Foreign Residents Support Center and Multicultural Family Support Center also help with interpretation and counselling.",
        tips: [
          "Unpaid wages or industrial injuries: call 1350 (Ministry of Employment and Labor, free).",
          "If you need interpreting at a hospital, ask for 'interpreter support' before registering."
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM & mobile service", desc: "Activate a prepaid SIM with your passport at the airport, a convenience store or a carrier store." },
        { day: "D+1~3", title: "Check dorm & housing", desc: "Photograph your room and the housing cost deduction terms in your company dorm or housing." },
        { day: "D+1~7", title: "Book immigration visit", desc: "Within 90 days of arrival, book Ansan Immigration Office on HiKorea — walk-ins without a booking are not accepted." },
        { day: "D+1~7", title: "Apply for alien registration", desc: "Prepare passport, photo, employment proof and your address, then apply for alien registration." },
        { day: "D+7", title: "Bank account & transit card", desc: "Use your alien registration card to open a bank account and buy a transit card." },
        { day: "D+7", title: "Labour contract & insurance", desc: "Keep a copy of your labour contract and confirm wages, overtime pay and health insurance enrolment." },
        { day: "D+30", title: "Save help lines", desc: "Save 1345, 1644-0644, 1350 and 119 in your phone, and keep photos of contracts and receipts." }
      ]
    },
    {
      id: "vn-hcmc", country: "VN", flag: "🇻🇳", name: "Ho Chi Minh City",
      tagline: "Vietnam's largest commercial city — plenty of international hospitals and expat community, with big rent differences between districts (Quận).",
      emergency: "113 · 114 · 115", emergencyNote: "Police 113 · Fire 114 · Ambulance 115",
      housing: {
        rent: "Serviced apartment 1BR USD 400–800/mo (Quận 7, Thảo Điền, Bình Thạnh) / Local studio or room USD 150–350/mo (3.5–8.5 million VND) / Deposit usually 1–2 months (2026 reference)",
        routes: [
          "Check the apartment or housing your company introduces first, and write the term, deposit, maintenance fee and electricity rate into the lease (hợp đồng thuê nhà).",
          "Check the agent or management company and the landlord's ID and ownership proof (sổ đỏ).",
          "After moving in, confirm that the landlord or employer registers your temporary residence (đăng ký tạm trú) — it links to your stay status and work permit.",
          "Get the lease in Vietnamese plus an English copy, and pay rent by bank transfer with a receipt."
        ],
        scams: [
          "Refuse any request to transfer a deposit before you have seen the room.",
          "Being told to send the deposit to an account in someone else's name (relative or agent) is a red flag.",
          "Deals far below market rate or ads showing only photos and rushing you to sign can be fraud."
        ]
      },
      medical: {
        insurance: "Employers must enrol you in statutory social insurance (Bảo hiểm xã hội) and health insurance (BHYT). Confirm that your company does this, and add travel, accident and dental cover for private international hospitals.",
        hospital: "Emergency 115. International hospitals include FV Hospital (Quận 7, English/French), Vinmec and Hoan My; pharmacies (nhà thuốc) can fill simple prescriptions.",
        language: "International hospitals offer English interpreting. Save the numbers of your embassy, the Korean community and your HR team in advance.",
        tips: [
          "Bring your passport, insurance card and a copy of your work permit when visiting the emergency room.",
          "Booking large hospitals ahead reduces waiting time."
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM registration", desc: "Register and activate a SIM with your passport at a Viettel or Mobifone store." },
        { day: "D+1~3", title: "Temporary residence", desc: "Confirm your landlord or employer files đăng ký tạm trú — the address is used for your work permit and TRC." },
        { day: "D+1~7", title: "Contract & work permit copies", desc: "Keep paper and photo copies of your labour contract, work permit and TRC." },
        { day: "D+1~7", title: "Bank account", desc: "Open an account at Techcombank, VCB or similar with your passport and work permit." },
        { day: "D+7", title: "Daily & transport apps", desc: "Install Grab and Zalo and save your company and home addresses in Vietnamese." },
        { day: "D+7", title: "Hospital & insurance check", desc: "Confirm your company health insurance (BHYT) and save nearby international hospitals and pharmacies." },
        { day: "D+30", title: "Save emergency numbers", desc: "Save 115, 113, your embassy and your company in your phone." }
      ]
    },
    {
      id: "vn-hanoi", country: "VN", flag: "🇻🇳", name: "Hanoi",
      tagline: "The capital and northern industry/IT hub — expat apartments and a Korean community gather around Tây Hồ, Cầu Giấy and Ba Đình.",
      emergency: "113 · 114 · 115", emergencyNote: "Police 113 · Fire 114 · Ambulance 115",
      housing: {
        rent: "Serviced apartment 1BR USD 350–700/mo (Tây Hồ, Cầu Giấy, Ba Đình) / Local room or studio USD 120–300/mo (3–7 million VND) / Deposit usually 1–2 months (2026 reference)",
        routes: [
          "Check the housing or serviced apartment your company introduces first, and write the term, deposit, maintenance fee and electricity rate into the lease.",
          "Verify the landlord's ID, ownership proof (sổ đỏ) and agent details; if possible, visit with a Vietnamese-speaking friend or interpreter.",
          "After moving in, confirm the landlord or employer handles temporary residence registration (đăng ký tạm trú).",
          "Check winter heating and hot water, and prepare for power cuts; pay rent by bank transfer and keep receipts."
        ],
        scams: [
          "Refuse any request to transfer a deposit before you have seen the room.",
          "An account in someone else's name, or cash-only demands without a contract, are risky.",
          "Deals far below market rate or photo-only ads that rush you to sign can be fraud."
        ]
      },
      medical: {
        insurance: "Employers must enrol you in statutory social insurance and health insurance (BHYT). Confirm your company's enrolment and add travel and accident cover for international hospitals.",
        hospital: "Emergency 115. You can use Vinmec, Hanoi French Hospital, the national Bach Mai Hospital and others; pharmacies (nhà thuốc) are everywhere.",
        language: "International hospitals and clinics offer English interpreting. Save the numbers of the Korean community, your embassy and your HR team.",
        tips: [
          "Bring your passport, insurance card and a copy of your work permit when visiting the emergency room.",
          "Respiratory illness rises in winter — prepare masks and basic medicine."
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM registration", desc: "Register and activate a SIM with your passport at a Viettel or Mobifone store." },
        { day: "D+1~3", title: "Temporary residence", desc: "Confirm your landlord or employer files đăng ký tạm trú." },
        { day: "D+1~7", title: "Contract & work permit copies", desc: "Keep paper and photo copies of your labour contract, work permit and TRC." },
        { day: "D+1~7", title: "Bank account", desc: "Open an account at Techcombank, VCB or similar with your passport and work permit." },
        { day: "D+7", title: "Daily & transport apps", desc: "Install Grab and Zalo and save your company and home addresses in Vietnamese." },
        { day: "D+7", title: "Clinic & insurance check", desc: "Confirm your company health insurance and save nearby international clinics and pharmacies." },
        { day: "D+30", title: "Save emergency numbers", desc: "Save 115, 113, your embassy and your company in your phone." }
      ]
    },
    {
      id: "us-nyc", country: "US", flag: "🇺🇸", name: "New York",
      tagline: "The world's biggest labour market — rent and deposits are high, so check roommate options and company rental support first.",
      emergency: "911", emergencyNote: "Police, fire & ambulance 911 · Non-emergency information 311",
      housing: {
        rent: "Roommate room $1,100–2,000/mo · Studio $2,400–3,500/mo · Deposit 1 month + broker fee often 1 month (~15% of annual rent) (2026 reference)",
        routes: [
          "Check your company's relocation or housing support first, then pick a borough that fits your budget.",
          "Work with a licensed real-estate broker and get the lease, sublease consent and building rules in writing.",
          "View the room in person or by video before signing, and prepare passport, visa, employment and pay documents for credit and income checks.",
          "After moving in, put your name on the mailbox and move electricity and internet accounts into your name."
        ],
        scams: [
          "Requests to send a deposit by Zelle, wire transfer or crypto first may be fraud. Never wire money before viewing the room.",
          "Beware of 'I'm overseas, deal with my agent' landlords who send only photos, or ads that steal another listing's photos.",
          "Refuse cash deals without a lease and rooms far below market rent, and verify the broker's licence."
        ]
      },
      medical: {
        insurance: "The US has no universal public health insurance, so employer cover (PPO/HMO) is key. On day one check your insurance card and coverage (network, deductible), and review Marketplace plans depending on your visa status.",
        hospital: "Emergency 911. Go to the ER for life-threatening issues; for minor symptoms use urgent care or a local clinic (costs differ a lot). Prescriptions are filled at pharmacies like CVS or Walgreens.",
        language: "You can ask hospitals and clinics for a free medical interpreter. 311 offers multilingual information.",
        tips: [
          "Carry your insurance card, ID and passport, and check whether the ER is in your network before visiting.",
          "Fill prescriptions within your insurance pharmacy list to keep costs down."
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM & eSIM", desc: "Activate a prepaid SIM or eSIM with your passport at the airport or a T-Mobile or AT&T store." },
        { day: "D+1~3", title: "Temporary housing & address", desc: "Start at a hotel or short stay, move into your lease and put your name on the mailbox." },
        { day: "D+1~7", title: "Check I-94 & documents", desc: "Verify your I-94 record and visa status, and check the schedule for work authorization and SSN application." },
        { day: "D+1~7", title: "Bank account", desc: "Open an account at Chase, Bank of America or similar with your passport, visa and proof of address." },
        { day: "D+7", title: "Transit card", desc: "Use OMNY or an MTA card or app for subway and buses." },
        { day: "D+7", title: "Confirm health insurance", desc: "Get your company insurance card and save nearby urgent care and pharmacy locations." },
        { day: "D+30", title: "SSN & taxes", desc: "Confirm your SSN card arrived and keep your first pay stub and W-4 documents." }
      ]
    },
    {
      id: "us-sv", country: "US", flag: "🇺🇸", name: "Silicon Valley",
      tagline: "Home of the world's leading tech firms — compare total compensation including commute shuttles, housing support, bonus and stock (RSU).",
      emergency: "911", emergencyNote: "Police, fire & ambulance 911 · Non-emergency information 311",
      housing: {
        rent: "Roommate room $1,200–1,900/mo · 1BR apartment $2,600–3,600/mo (San Jose, Santa Clara, Mountain View) · Deposit 1 month+ (2026 reference)",
        routes: [
          "Check the company's housing assistance or relocation package first, and choose an area by shuttle and commute time.",
          "Sign with a licensed broker or apartment management company and confirm lease, parking and utility terms in writing.",
          "Visit or take a video tour before signing, and prepare recent pay stubs and your offer letter for credit and income checks.",
          "After moving in, register your address and car insurance if you drive; otherwise check company shuttle, Caltrain and VTA routes."
        ],
        scams: [
          "Refuse requests to send a deposit or first month's rent before viewing the room.",
          "An 'overseas' landlord asking you to deal with an agent, or ads using stolen photos, are scams.",
          "Avoid rooms far below market rent and cash deals without a lease, and verify the broker's licence."
        ]
      },
      medical: {
        insurance: "Employer insurance (PPO/HMO) is key. Check whether Kaiser, Stanford Health, PAMF and others are in your network, and confirm your insurance card and coverage before your first payday.",
        hospital: "Emergency 911. ER for life-threatening issues, urgent care or a clinic for minor symptoms. Pharmacies include CVS and Walgreens.",
        language: "You can ask hospitals for a free interpreter, and 211 and 311 offer multilingual information.",
        tips: [
          "Carry your insurance card and ID, and check network coverage before an appointment.",
          "Fill prescriptions within your insurance pharmacy list to keep costs down."
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM & eSIM", desc: "Activate a prepaid SIM or eSIM with your passport at the airport or a T-Mobile or AT&T store." },
        { day: "D+1~3", title: "Temporary housing & address", desc: "Start at a hotel or short stay, then move into your leased room or apartment." },
        { day: "D+1~7", title: "Check I-94 & documents", desc: "Verify your I-94 record and visa status, and check the work authorization and SSN schedule." },
        { day: "D+1~7", title: "Bank account", desc: "Open a bank account with your passport, visa and proof of address." },
        { day: "D+7", title: "Commute", desc: "Install company shuttle, Caltrain and VTA apps and save your commute routes." },
        { day: "D+7", title: "Confirm health insurance", desc: "Get your company insurance card and save nearby urgent care and pharmacy locations." },
        { day: "D+30", title: "SSN & taxes", desc: "Confirm your SSN card arrived and keep pay stubs, W-4 and RSU information." }
      ]
    },
    {
      id: "jp-tokyo", country: "JP", flag: "🇯🇵", name: "Tokyo",
      tagline: "Safe and well-connected — but upfront costs (shikikin, reikin, guarantor company) are high, so check the total move-in cost in the contract.",
      emergency: "110 · 119", emergencyNote: "Police 110 · Fire & ambulance 119",
      housing: {
        rent: "1K studio: ¥80,000–120,000/mo · central ¥120,000–150,000 / Share house ¥50,000–80,000 · Shikikin 1–2 months + Reikin 1–2 months + agency fee 1 month (+tax) (2026 reference)",
        routes: [
          "Company housing (社宅) or dorm is best if available. Otherwise ask a real-estate agency for foreigner-friendly listings.",
          "Before signing, receive the Important Matters Explanation (重要事項説明) and a written breakdown of initial costs.",
          "A guarantor company (保証会社) is standard — check the joining and guarantee fees.",
          "Within 14 days of arrival, register your address at the ward office (住民登録) — your address goes on the back of your residence card.",
          "A 2024 Tokyo working-holiday review: a room at ¥70,000/month cost ¥288,400 in the first month, and ¥566,400 including a 3.5-month cancellation penalty (about 5× the rent). Check the total on the written estimate first."
        ],
        scams: [
          "Refuse requests to wire shikikin or rent before viewing the room.",
          "Check the agency's registration number for listings far below market or abnormally high agency fees.",
          "Refuse payment pressure without a contract or Important Matters Explanation, and check the restoration-cost terms.",
          "Some workers were refused for being foreign, for having no Japanese address or phone number, or for having no Japanese guarantor. Ask first about foreigner-friendly listings, guarantor companies and required documents."
        ]
      },
      medical: {
        insurance: "Depending on your status you join National Health Insurance (at the ward office after registration) or your company health insurance. Paying premiums leaves you with a 30% copay.",
        hospital: "Emergency 119. Large hospitals have international clinics and interpreter desks; for minor symptoms use a local clinic and pharmacy (prescription fill).",
        language: "Ward offices and hospitals sometimes offer interpreting services or translation devices. The MHLW foreign employment service can also advise.",
        tips: [
          "Memorise '救急車をお願いします' (please call an ambulance) and write your address down in advance.",
          "Carry your insurance card, residence card and passport together.",
          "A 2018 review: a 10-minute shingles consultation cost about KRW 150,000 plus medicine without insurance; a cold costs ¥2,500–3,000 (about double without insurance). NHI still leaves a 30% copay — compare private insurance before departure."
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM & internet", desc: "Activate a SIM or eSIM with your passport and residence card at the airport or an electronics store." },
        { day: "D+1~3", title: "Temporary housing", desc: "Start in company dorm, share house or hotel, then sign with a real-estate agency." },
        { day: "D+1~14", title: "Ward office registration", desc: "Bring your residence card and passport; within 14 days register your address at the city/ward office and apply for National Health Insurance." },
        { day: "D+1~7", title: "Bank account", desc: "Once your residence card arrives, open an account at Japan Post Bank or similar." },
        { day: "D+7", title: "Transit IC card", desc: "Buy a Suica or PASMO and save your home–work route." },
        { day: "D+7", title: "Insurance card", desc: "Get your insurance card and save nearby clinic and pharmacy locations." },
        { day: "D+30", title: "Records & numbers", desc: "Save 119, 110, company and embassy numbers, and keep a copy of your residence certificate (juminhyo)." }
      ]
    },
    {
      id: "de-berlin", country: "DE", flag: "🇩🇪", name: "Berlin",
      tagline: "Europe's startup and IT hub — Anmeldung (address registration) is the key to banking, health insurance and mobile contracts.",
      emergency: "112", emergencyNote: "Fire & ambulance 112 · Police 110",
      housing: {
        rent: "WG (shared) room €500–800/mo · 1-room apartment €900–1,300/mo · Kaution (deposit) up to 3 months' rent (2026 reference)",
        routes: [
          "Check company support or relocation services, search WG-Gesucht or Immobilienscout24 and verify the landlord or agent.",
          "Attend a viewing (Besichtigung) before signing, and write the term, Kaution and Nebenkosten (utilities) into the Mietvertrag.",
          "Within 14 days of moving, book an Anmeldung at the Bürgeramt — needed for banking, health insurance and mobile contracts.",
          "Deposit the Kaution into a separate account, keep the receipt, and complete an Übergabeprotokoll at move-out."
        ],
        scams: [
          "A landlord who says they are abroad and asks for a deposit or first month's rent before a viewing is the classic scam.",
          "Refuse if the account holder's name differs from the landlord's, and never transfer money without a Mietvertrag.",
          "Report or block listings far below market rate or ads that use stolen photos."
        ]
      },
      medical: {
        insurance: "Germany requires public health insurance (GKV: TK, AOK, Barmer and others). Your employer may need proof of enrolment on day one — check with the insurer or HR.",
        hospital: "Emergency 112. Go to the Notaufnahme (ER) for life-threatening issues; for minor symptoms book a Hausarzt (family doctor). Pharmacies are Apotheke (check Notdienst for night pharmacies).",
        language: "Ask hospitals and insurers about English or interpreting support, and request company or community interpreting if needed.",
        tips: [
          "Ask the pharmacy to explain which medicines are available without prescription and which need one.",
          "Carry your insurance card, passport and Anmeldung confirmation."
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM & eSIM", desc: "Activate a prepaid SIM or eSIM such as Aldi Talk or Lidl Connect." },
        { day: "D+1~3", title: "Temporary housing", desc: "Start at a hotel or short stay and look for a WG or apartment. A viewing (Besichtigung) is essential." },
        { day: "D+1~14", title: "Anmeldung", desc: "Book at the Bürgeramt and register your address. You need a Wohnungsgeberbestätigung from the landlord." },
        { day: "D+1~7", title: "Health insurance", desc: "Confirm public cover with TK, AOK, Barmer or similar and submit proof of insurance to your employer." },
        { day: "D+7", title: "Bank account", desc: "Open an account at N26, Sparkasse or similar (Anmeldung confirmation required)." },
        { day: "D+7", title: "Transit & Steuer-ID", desc: "Buy a Deutschlandticket and watch for your Steuer-ID (tax ID) by post." },
        { day: "D+30", title: "Keep documents & numbers", desc: "Photograph your Mietvertrag, Kaution receipt and insurance proof, and save 112 and 110." }
      ]
    },
    {
      id: "au-sydney", country: "AU", flag: "🇦🇺", name: "Sydney",
      tagline: "Harbour city — share houses are the norm, and your bond is normally lodged with NSW Rental Bond Online.",
      emergency: "000", emergencyNote: "Police, fire & ambulance 000 · Non-urgent health advice 13 11 26",
      housing: {
        rent: "Share house room AUD 350–500/week · 1BR apartment AUD 550–750/week · Bond 4 weeks (2026 reference)",
        routes: [
          "Check company support or relocation info, then search Flatmates or realestate.com.au and book an inspection.",
          "Fill in the application with a licensed agent (registered with NSW Fair Trading) — prepare passport, visa, employment and bank balance documents.",
          "Pay the bond through NSW Rental Bond Online and keep the receipt; photograph the condition report at move-in.",
          "Leases are usually weekly, so check the notice period before moving out."
        ],
        scams: [
          "Refuse requests to send the bond to a personal account — in NSW it is lodged with Rental Bond Online.",
          "Requests to transfer money before a viewing, or rooms far below market rate, can be fraud.",
          "Verify the agent's licence and company with NSW Fair Trading, and avoid moving in without a condition report."
        ]
      },
      medical: {
        insurance: "Depending on your residency status you enrol in Medicare (including reciprocal agreements), Overseas Visitor Health Cover (OVHC) or workplace cover. Working holiday and 482 visas should check OVHC conditions.",
        hospital: "Emergency 000. Go to the ED (emergency department) for life-threatening issues; for minor symptoms book a GP — healthdirect on 13 11 26 can advise. Pharmacies include Chemist Warehouse.",
        language: "You can ask for free interpreting and translating via TIS National on 131 450; GPs and hospitals also arrange interpreters.",
        tips: [
          "Book your GP visit in advance and bring your Medicare or OVHC card.",
          "For emergencies, write down your address and situation in English in advance."
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM", desc: "Activate a prepaid SIM or eSIM at Optus, Telstra, Amaysim or similar with your passport and address." },
        { day: "D+1~3", title: "Temporary housing", desc: "Start in a hostel or short-term rental, then inspect and apply for share houses." },
        { day: "D+1~7", title: "Apply for TFN", desc: "Apply online for a free Tax File Number (TFN) with the ATO." },
        { day: "D+1~7", title: "Bank account", desc: "Open an account at CommBank, Westpac or similar with your passport, visa and address." },
        { day: "D+7", title: "Super & insurance", desc: "Check your Superannuation account and get your Medicare or OVHC card." },
        { day: "D+7", title: "Transit & GP", desc: "Register an Opal card and save nearby GP and pharmacy locations." },
        { day: "D+30", title: "Keep housing documents", desc: "Keep photos of the bond receipt and condition report, and save 000 and 131 450." }
      ]
    }
  ]
};
