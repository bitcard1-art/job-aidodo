/* job.aidodo.kr — dữ liệu hướng dẫn giá thuê nhà · y tế · ổn định tuần đầu theo thành phố (VI) — giá tham khảo & thủ tục chính thức, kiểm tra 2026-12-20 */
window.JOB_SETTLE = window.JOB_SETTLE || {};
window.JOB_SETTLE.vi = {
  links: {
    KR: [
      { label: "HiKorea — đặt lịch xuất nhập cảnh", url: "https://www.hikorea.go.kr" },
      { label: "Bảo hiểm y tế quốc gia Hàn Quốc (NHIS)", url: "https://www.nhis.or.kr" },
      { label: "Bộ Đất đai — giá giao dịch thuê thực tế", url: "https://rt.molit.go.kr" },
      { label: "Cổng đăng ký bất động sản (Internet Registry)", url: "https://www.iros.go.kr" }
    ],
    US: [
      { label: "USCIS (xuất nhập cảnh Mỹ)", url: "https://www.uscis.gov" },
      { label: "HealthCare.gov (bảo hiểm y tế)", url: "https://www.healthcare.gov" },
      { label: "USA.gov", url: "https://www.usa.gov" }
    ],
    JP: [
      { label: "Cục Quản lý Xuất nhập cảnh và Lưu trú (ISA)", url: "https://www.moj.go.jp/isa/" },
      { label: "Bộ Y tế Lao động Nhật — dịch vụ việc làm cho người nước ngoài", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/gaikokujin/index.html" },
      { label: "Hiệp hội Bảo hiểm Y tế Nhật Bản", url: "https://www.kyoukaikenpo.or.jp/" }
    ],
    DE: [
      { label: "Make it in Germany", url: "https://www.make-it-in-germany.com/en/" },
      { label: "BAMF (Cục Di trú Liên bang)", url: "https://www.bamf.de/EN/" },
      { label: "Đăng ký địa chỉ Berlin (Anmeldung)", url: "https://service.berlin.de/dienstleistung/120686/" }
    ],
    AU: [
      { label: "Bộ Nội vụ Úc (Home Affairs)", url: "https://immi.homeaffairs.gov.au" },
      { label: "Dịch vụ phiên dịch TIS National", url: "https://www.tisnational.gov.au" }
    ],
    VN: [
      { label: "Cục Quản lý Xuất nhập cảnh Việt Nam", url: "https://xuatnhapcanh.gov.vn" }
    ]
  },
  cities: [
    {
      id: "kr-seoul", country: "KR", flag: "🇰🇷", name: "Seoul",
      tagline: "Thủ đô Hàn Quốc — nơi tập trung dày đặc việc làm, bệnh viện và giao thông. Tháng đầu nên bắt đầu bằng phòng trọ, gosi-tel (phòng giá rẻ) hoặc nhà ở ghép gần nơi làm để giảm chi phí.",
      emergency: "112 · 119", emergencyNote: "Cảnh sát 112 · Cứu hỏa & cấp cứu 119 (24/7, có thể kết nối phiên dịch)",
      housing: {
        rent: "Phòng trọ: tiền cọc 5–10 triệu KRW · thuê 500–900 nghìn KRW/tháng / Gosi-tel hoặc nhà ghép: cọc 0–1 triệu · 400–700 nghìn KRW/tháng (tham khảo 2026, tùy khu vực và tiện nghi)",
        routes: [
          "Ký túc xá hoặc nhà ở công ty luôn an toàn và rẻ nhất. Hãy kiểm tra điều kiện nhà ở trong hướng dẫn nhập việc trước.",
          "Ký hợp đồng tại văn phòng môi giới có giấy phép: kiểm tra giấy đăng ký kinh doanh và chứng chỉ môi giới, ghi rõ tiền cọc, tiền thuê, phí quản lý và ngày hoàn cọc vào hợp đồng.",
          "Ngay trước khi ký, trích lục sổ đăng ký bất động sản tại Internet Registry để kiểm tra chủ sở hữu và thế chấp, đối chiếu với căn cước chủ nhà.",
          "Sau khi vào ở, khai báo địa chỉ tại văn phòng phường hoặc Government24 và xin dấu ngày xác định — việc này giúp bảo vệ tiền cọc."
        ],
        scams: [
          "Không chuyển tiền cọc trước khi kiểm tra sổ đăng ký bất động sản. Đừng tin lời 'tôi là người đại diện chủ nhà' khi không có giấy tờ.",
          "Nhà rẻ hơn giá thị trường nhiều, hoặc bị giục trả tiền mặt gấp, có thể là lừa đảo (cảnh giác bẫy tiền cọc 'jeonse').",
          "Từ chối yêu cầu chuyển tiền chỉ qua tin nhắn mà không có hợp đồng, và yêu cầu ghi rõ mọi phí môi giới, phí quản lý bằng văn bản."
        ]
      },
      medical: {
        insurance: "Sau khi đăng ký người nước ngoài, bạn tham gia Bảo hiểm Y tế Quốc gia (loại qua chủ sử dụng do công ty làm; loại theo khu vực thì hỏi NHIS). Du học sinh (D-2) và các diện khác có thể tham gia khác nhau tùy tư cách cư trú.",
        hospital: "Gọi 119 khi cấp cứu; triệu chứng nhẹ thì đến phòng khám và nhà thuốc gần nhà. Bệnh viện lớn có phòng khám quốc tế hỗ trợ tiếng Anh và phiên dịch.",
        language: "1345 Trung tâm thông tin cho người nước ngoài (24/7; tiếng Việt, Anh, Trung…), 1339 đường dây y tế (24/7). Có thể hỏi bệnh viện về hỗ trợ phiên dịch miễn phí.",
        tips: [
          "Mang hộ chiếu, thẻ đăng ký người nước ngoài và thẻ bảo hiểm khi đi khám. Trước khi ký giấy tờ nào chưa hiểu, hãy hỏi 1345 hoặc phiên dịch.",
          "Nhờ dược sĩ phân biệt thuốc không cần đơn và thuốc kê đơn."
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM & di động", desc: "Kích hoạt SIM trả trước (hoặc eSIM) bằng hộ chiếu tại sân bay, cửa hàng tiện lợi hoặc cửa hàng nhà mạng." },
        { day: "D+1~3", title: "Chỗ ở tạm", desc: "Vào ký túc xá công ty, gosi-tel hoặc nhà ghép trước để xem phòng thong thả." },
        { day: "D+1~7", title: "Đặt lịch đăng ký người nước ngoài", desc: "Trong vòng 90 ngày sau khi nhập cảnh, đặt lịch trên HiKorea đến cơ quan xuất nhập cảnh. Chuẩn bị hộ chiếu, ảnh và giấy xác nhận công việc." },
        { day: "D+1~7", title: "Tài khoản ngân hàng & thẻ giao thông", desc: "Khi có thẻ đăng ký người nước ngoài, mở tài khoản ngân hàng và mua thẻ giao thông T-money tại cửa hàng tiện lợi." },
        { day: "D+7", title: "Kiểm tra bảo hiểm y tế", desc: "Sau khi đăng ký, xác nhận bảo hiểm y tế với NHIS (1577-1000) hoặc phòng nhân sự công ty." },
        { day: "D+7", title: "Lưu số khẩn cấp", desc: "Lưu 119, 112, 1345, 1339, công ty và đại sứ quán vào điện thoại." },
        { day: "D+30", title: "Hoàn tất địa chỉ & hợp đồng", desc: "Khai báo địa chỉ, xin dấu ngày xác định và lưu ảnh hợp đồng, biên lai." }
      ]
    },
    {
      id: "kr-ansan", country: "KR", flag: "🇰🇷", name: "Ansan",
      tagline: "Thành phố tập trung lao động nước ngoài cạnh khu công nghiệp Banwol–Sihwa — Wongok-dong và Seonbu-dong có nhiều cửa hàng đa văn hóa và hỗ trợ phiên dịch, rất dễ bắt đầu.",
      emergency: "112 · 119", emergencyNote: "Cảnh sát 112 · Cứu hỏa & cấp cứu 119 · Xuất nhập cảnh Ansan bắt buộc đặt lịch trên HiKorea",
      housing: {
        rent: "Phòng trọ: tiền cọc 3–10 triệu KRW · thuê 300–600 nghìn KRW/tháng / Nhà yên tĩnh hoặc gosi-tel: 200–400 nghìn KRW/tháng (tham khảo 2026)",
        routes: [
          "Nhiều nơi làm việc có ký túc xá hoặc nhà ở. Hãy chắc chắn hợp đồng lao động ghi rõ điều kiện nhà ở và khoản khấu trừ.",
          "Ký tại văn phòng môi giới có giấy phép ở Wongok-dong hoặc Seonbu-dong, nhờ Trung tâm Hỗ trợ Cư dân Nước ngoài hoặc Trung tâm Hỗ trợ Gia đình Đa văn hóa phiên dịch.",
          "Trước khi ký, kiểm tra sổ đăng ký bất động sản và căn cước chủ nhà; sau khi vào ở, khai báo địa chỉ và xin dấu ngày xác định.",
          "Xác nhận tiền thuê đã bao gồm phí quản lý, nước, gas chưa và ghi vào hợp đồng."
        ],
        scams: [
          "Từ chối yêu cầu chuyển cọc vào tài khoản của người thứ ba thay vì chủ nhà.",
          "Nhà 'không cọc, chỉ trả tiền thuê' có thể phát sinh thêm chi phí khôi phục phòng, phí quản lý khi trả nhà.",
          "Môi giới nhận tiền mặt không hợp đồng hoặc lén cho xem phòng đang khóa là lừa đảo."
        ]
      },
      medical: {
        insurance: "Sau khi đi làm (E-9…), bảo hiểm y tế quốc gia theo diện người lao động là quy định và công ty làm thay. Khi có thẻ đăng ký người nước ngoài, kiểm tra thông tin tham gia tại NHIS.",
        hospital: "Cấp cứu 119. Có bệnh viện lớn (Ansan Central Hospital, Korea University Ansan Hospital) cùng phòng khám, nhà thuốc gần nhà; nhiều cơ sở hỗ trợ phiên dịch đa văn hóa.",
        language: "1345 (24/7 đa ngôn ngữ), 1644-0644 hỗ trợ lao động nước ngoài (phiên dịch miễn phí), 1339. Trung tâm Hỗ trợ Cư dân Nước ngoài và Trung tâm Gia đình Đa văn hóa cũng hỗ trợ phiên dịch, tư vấn.",
        tips: [
          "Tư vấn về lương chậm trả hoặc tai nạn lao động: gọi 1350 (Bộ Việc làm và Lao động, miễn phí).",
          "Khi đi khám cần phiên dịch, hãy hỏi 'hỗ trợ phiên dịch' trước khi đăng ký."
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM & di động", desc: "Kích hoạt SIM trả trước bằng hộ chiếu tại sân bay, cửa hàng tiện lợi hoặc nhà mạng." },
        { day: "D+1~3", title: "Kiểm tra ký túc xá & nhà ở", desc: "Chụp ảnh phòng và điều khoản khấu trừ chi phí nhà ở trong ký túc xá công ty." },
        { day: "D+1~7", title: "Đặt lịch đến xuất nhập cảnh", desc: "Trong vòng 90 ngày sau nhập cảnh, đặt lịch trên HiKorea cho Văn phòng Xuất nhập cảnh Ansan — không có lịch hẹn sẽ không được tiếp nhận." },
        { day: "D+1~7", title: "Nộp đơn đăng ký người nước ngoài", desc: "Chuẩn bị hộ chiếu, ảnh, giấy xác nhận công việc và địa chỉ, sau đó nộp đơn đăng ký người nước ngoài." },
        { day: "D+7", title: "Tài khoản & thẻ giao thông", desc: "Dùng thẻ đăng ký người nước ngoài mở tài khoản ngân hàng và mua thẻ giao thông." },
        { day: "D+7", title: "Hợp đồng lao động & bảo hiểm", desc: "Giữ bản sao hợp đồng lao động, xác nhận lương, tiền làm thêm và bảo hiểm y tế." },
        { day: "D+30", title: "Lưu số hỗ trợ", desc: "Lưu 1345, 1644-0644, 1350, 119 vào điện thoại và giữ ảnh hợp đồng, biên lai." }
      ]
    },
    {
      id: "vn-hcmc", country: "VN", flag: "🇻🇳", name: "TP. Hồ Chí Minh",
      tagline: "Trung tâm thương mại lớn nhất Việt Nam — nhiều bệnh viện quốc tế và cộng đồng người nước ngoài, giá thuê nhà khác nhau lớn giữa các quận.",
      emergency: "113 · 114 · 115", emergencyNote: "Cảnh sát 113 · Cứu hỏa 114 · Cấp cứu 115",
      housing: {
        rent: "Căn hộ dịch vụ 1PN 400–800 USD/tháng (Quận 7, Thảo Điền, Bình Thạnh) / Phòng trọ địa phương 150–350 USD/tháng (3,5–8,5 triệu VND) / Tiền cọc thường 1–2 tháng (tham khảo 2026)",
        routes: [
          "Xem trước căn hộ hoặc chỗ ở công ty giới thiệu, và ghi rõ thời hạn, tiền cọc, phí quản lý, giá điện vào hợp đồng thuê nhà.",
          "Kiểm tra thông tin môi giới, công ty quản lý và căn cước, giấy chứng nhận sở hữu (sổ đỏ) của chủ nhà.",
          "Sau khi vào ở, xác nhận chủ nhà hoặc chủ sử dụng lao động đăng ký tạm trú cho bạn — gắn với tư cách cư trú và giấy phép lao động.",
          "Nhận hợp đồng tiếng Việt kèm bản tiếng Anh, trả tiền thuê bằng chuyển khoản và giữ biên lai."
        ],
        scams: [
          "Từ chối yêu cầu chuyển cọc trước khi xem phòng.",
          "Yêu cầu chuyển cọc vào tài khoản không phải của chủ nhà (người thân, môi giới) là dấu hiệu nguy hiểm.",
          "Nhà rẻ bất thường, chỉ gửi ảnh rồi giục ký hợp đồng có thể là lừa đảo."
        ]
      },
      medical: {
        insurance: "Chủ sử dụng lao động phải đóng bảo hiểm xã hội và bảo hiểm y tế (BHYT) theo quy định. Xác nhận công ty đã đóng, và nên mua thêm bảo hiểm du lịch, tai nạn, răng miệng để dùng ở bệnh viện quốc tế.",
        hospital: "Cấp cứu 115. Bệnh viện quốc tế như FV Hospital (Quận 7, tiếng Anh/Pháp), Vinmec, Hoan My; nhà thuốc có thể bán thuốc kê đơn đơn giản.",
        language: "Bệnh viện quốc tế có phiên dịch tiếng Anh. Lưu sẵn số đại sứ quán, cộng đồng người Hàn và phòng nhân sự công ty.",
        tips: [
          "Mang hộ chiếu, thẻ bảo hiểm và bản sao giấy phép lao động khi đến cấp cứu.",
          "Đặt lịch trước khi đến bệnh viện lớn để giảm thời gian chờ."
        ]
      },
      checklist: [
        { day: "D+1", title: "Đăng ký SIM", desc: "Đăng ký và kích hoạt SIM bằng hộ chiếu tại cửa hàng Viettel hoặc Mobifone." },
        { day: "D+1~3", title: "Đăng ký tạm trú", desc: "Xác nhận chủ nhà hoặc chủ sử dụng lao động làm đăng ký tạm trú — địa chỉ dùng cho giấy phép lao động và TRC." },
        { day: "D+1~7", title: "Bản sao hợp đồng & giấy phép lao động", desc: "Giữ bản giấy và ảnh của hợp đồng lao động, giấy phép lao động và TRC." },
        { day: "D+1~7", title: "Tài khoản ngân hàng", desc: "Mở tài khoản tại Techcombank, VCB… bằng hộ chiếu và giấy phép lao động." },
        { day: "D+7", title: "Ứng dụng sinh hoạt & di chuyển", desc: "Cài Grab, Zalo và lưu địa chỉ công ty, nhà trọ bằng tiếng Việt." },
        { day: "D+7", title: "Bệnh viện & bảo hiểm", desc: "Xác nhận bảo hiểm y tế công ty (BHYT) và lưu vị trí bệnh viện quốc tế, nhà thuốc gần nhất." },
        { day: "D+30", title: "Lưu số khẩn cấp", desc: "Lưu 115, 113, đại sứ quán và công ty vào điện thoại." }
      ]
    },
    {
      id: "vn-hanoi", country: "VN", flag: "🇻🇳", name: "Hà Nội",
      tagline: "Thủ đô và trung tâm công nghiệp, IT miền Bắc — căn hộ người nước ngoài và khu người Hàn tập trung ở Tây Hồ, Cầu Giấy, Ba Đình.",
      emergency: "113 · 114 · 115", emergencyNote: "Cảnh sát 113 · Cứu hỏa 114 · Cấp cứu 115",
      housing: {
        rent: "Căn hộ dịch vụ 1PN 350–700 USD/tháng (Tây Hồ, Cầu Giấy, Ba Đình) / Phòng trọ địa phương 120–300 USD/tháng (3–7 triệu VND) / Tiền cọc thường 1–2 tháng (tham khảo 2026)",
        routes: [
          "Xem trước chỗ ở hoặc căn hộ dịch vụ công ty giới thiệu, ghi rõ thời hạn, tiền cọc, phí quản lý, giá điện vào hợp đồng.",
          "Kiểm tra căn cước chủ nhà, giấy chứng nhận sở hữu (sổ đỏ) và thông tin môi giới; nếu có thể, đi xem cùng người biết tiếng Việt hoặc phiên dịch.",
          "Sau khi vào ở, xác nhận chủ nhà hoặc chủ sử dụng lao động làm đăng ký tạm trú.",
          "Kiểm tra hệ thống sưởi, nước nóng mùa đông và dự phòng mất điện; trả tiền thuê bằng chuyển khoản và giữ biên lai."
        ],
        scams: [
          "Từ chối yêu cầu chuyển cọc trước khi xem phòng.",
          "Tài khoản nhận tiền không đúng tên chủ nhà, hoặc đòi tiền mặt không hợp đồng là rủi ro.",
          "Nhà rẻ bất thường, chỉ gửi ảnh rồi giục ký hợp đồng có thể là lừa đảo."
        ]
      },
      medical: {
        insurance: "Chủ sử dụng lao động phải đóng bảo hiểm xã hội và bảo hiểm y tế (BHYT). Xác nhận công ty đã đóng và mua thêm bảo hiểm du lịch, tai nạn cho bệnh viện quốc tế.",
        hospital: "Cấp cứu 115. Có thể khám tại Vinmec, Hanoi French Hospital, Bệnh viện Bạch Mai (quốc gia)…; nhà thuốc có ở khắp nơi.",
        language: "Bệnh viện, phòng khám quốc tế có phiên dịch tiếng Anh. Lưu số cộng đồng người Hàn, đại sứ quán và phòng nhân sự.",
        tips: [
          "Mang hộ chiếu, thẻ bảo hiểm và bản sao giấy phép lao động khi đến cấp cứu.",
          "Mùa đông bệnh hô hấp tăng — chuẩn bị khẩu trang và thuốc thông thường."
        ]
      },
      checklist: [
        { day: "D+1", title: "Đăng ký SIM", desc: "Đăng ký và kích hoạt SIM bằng hộ chiếu tại cửa hàng Viettel hoặc Mobifone." },
        { day: "D+1~3", title: "Đăng ký tạm trú", desc: "Xác nhận chủ nhà hoặc chủ sử dụng lao động làm đăng ký tạm trú." },
        { day: "D+1~7", title: "Bản sao hợp đồng & giấy phép lao động", desc: "Giữ bản giấy và ảnh của hợp đồng lao động, giấy phép lao động và TRC." },
        { day: "D+1~7", title: "Tài khoản ngân hàng", desc: "Mở tài khoản tại Techcombank, VCB… bằng hộ chiếu và giấy phép lao động." },
        { day: "D+7", title: "Ứng dụng sinh hoạt & di chuyển", desc: "Cài Grab, Zalo và lưu địa chỉ công ty, nhà trọ bằng tiếng Việt." },
        { day: "D+7", title: "Phòng khám & bảo hiểm", desc: "Xác nhận bảo hiểm y tế công ty và lưu vị trí phòng khám quốc tế, nhà thuốc gần nhất." },
        { day: "D+30", title: "Lưu số khẩn cấp", desc: "Lưu 115, 113, đại sứ quán và công ty vào điện thoại." }
      ]
    },
    {
      id: "us-nyc", country: "US", flag: "🇺🇸", name: "New York",
      tagline: "Thị trường lao động lớn nhất thế giới — tiền thuê và tiền cọc cao, nên kiểm tra phương án ở ghép và hỗ trợ thuê nhà của công ty trước.",
      emergency: "911", emergencyNote: "Cảnh sát, cứu hỏa & cấp cứu 911 · Thông tin không khẩn cấp 311",
      housing: {
        rent: "Phòng ở ghép $1,100–2,000/tháng · Studio $2,400–3,500/tháng · Cọc 1 tháng + phí môi giới thường 1 tháng (~15% tiền thuê năm) (tham khảo 2026)",
        routes: [
          "Kiểm tra hỗ trợ relocation hoặc nhà ở của công ty trước, rồi chọn khu (borough) hợp ngân sách.",
          "Làm việc với môi giới bất động sản có giấy phép và nhận hợp đồng thuê, văn bản đồng ý cho thuê lại, nội quy tòa nhà bằng văn bản.",
          "Xem phòng trực tiếp hoặc qua video trước khi ký, chuẩn bị hộ chiếu, visa, giấy tờ việc làm và bảng lương để kiểm tra tín dụng, thu nhập.",
          "Sau khi vào ở, ghi tên lên hộp thư và chuyển tài khoản điện, internet sang tên mình."
        ],
        scams: [
          "Yêu cầu chuyển cọc trước bằng Zelle, chuyển khoản hay crypto có thể là lừa đảo. Tuyệt đối không chuyển tiền trước khi xem phòng.",
          "Cảnh giác chủ nhà 'đang ở nước ngoài, làm việc với người đại diện' chỉ gửi ảnh, hoặc tin đăng lấy trộm ảnh nhà khác.",
          "Từ chối giao dịch tiền mặt không hợp đồng và phòng rẻ hơn thị trường quá nhiều; kiểm tra giấy phép môi giới."
        ]
      },
      medical: {
        insurance: "Mỹ không có bảo hiểm y tế công toàn quốc nên bảo hiểm của chủ sử dụng (PPO/HMO) là quan trọng nhất. Ngày đầu đi làm hãy kiểm tra thẻ bảo hiểm và phạm vi chi trả (network, deductible), và xem thêm gói Marketplace tùy visa.",
        hospital: "Cấp cứu 911. Nguy hiểm tính mạng vào ER; triệu chứng nhẹ dùng urgent care hoặc clinic gần nhà (chi phí khác nhau nhiều). Thuốc kê đơn mua tại CVS, Walgreens…",
        language: "Có thể yêu cầu phiên dịch y tế miễn phí tại bệnh viện, phòng khám. 311 cung cấp thông tin đa ngôn ngữ.",
        tips: [
          "Mang thẻ bảo hiểm, giấy tờ tùy thân và hộ chiếu; kiểm tra ER có trong network không trước khi đến.",
          "Mua thuốc kê đơn trong danh sách hiệu thuốc của bảo hiểm để giảm chi phí."
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM & eSIM", desc: "Kích hoạt SIM trả trước hoặc eSIM bằng hộ chiếu tại sân bay hoặc cửa hàng T-Mobile, AT&T." },
        { day: "D+1~3", title: "Chỗ ở tạm & địa chỉ", desc: "Bắt đầu từ khách sạn, chỗ ở ngắn hạn rồi chuyển vào nhà đã ký và ghi tên lên hộp thư." },
        { day: "D+1~7", title: "Kiểm tra I-94 & giấy tờ", desc: "Xác nhận hồ sơ I-94 và tình trạng visa, kiểm tra lịch xin giấy phép làm việc, SSN." },
        { day: "D+1~7", title: "Tài khoản ngân hàng", desc: "Mở tài khoản tại Chase, Bank of America… bằng hộ chiếu, visa và giấy chứng minh địa chỉ." },
        { day: "D+7", title: "Thẻ giao thông", desc: "Dùng OMNY hoặc thẻ, ứng dụng MTA cho tàu điện ngầm và xe buýt." },
        { day: "D+7", title: "Xác nhận bảo hiểm y tế", desc: "Nhận thẻ bảo hiểm công ty và lưu vị trí urgent care, nhà thuốc gần nhà." },
        { day: "D+30", title: "SSN & thuế", desc: "Xác nhận thẻ SSN đã đến và lưu phiếu lương đầu tiên, giấy tờ W-4." }
      ]
    },
    {
      id: "us-sv", country: "US", flag: "🇺🇸", name: "Thung lũng Silicon",
      tagline: "Nơi tập trung các công ty công nghệ hàng đầu — hãy so sánh tổng thu nhập bao gồm xe đưa đón công ty, hỗ trợ nhà ở, thưởng và cổ phiếu (RSU).",
      emergency: "911", emergencyNote: "Cảnh sát, cứu hỏa & cấp cứu 911 · Thông tin không khẩn cấp 311",
      housing: {
        rent: "Phòng ở ghép $1,200–1,900/tháng · Căn hộ 1PN $2,600–3,600/tháng (San Jose, Santa Clara, Mountain View) · Cọc 1 tháng+ (tham khảo 2026)",
        routes: [
          "Kiểm tra gói hỗ trợ nhà ở, relocation của công ty trước, rồi chọn khu theo tuyến xe đưa đón và thời gian đi làm.",
          "Ký với môi giới hoặc công ty quản lý căn hộ có giấy phép; xác nhận điều kiện hợp đồng, chỗ đỗ xe, tiện ích bằng văn bản.",
          "Xem trực tiếp hoặc qua video trước khi ký; chuẩn bị bảng lương gần nhất và offer letter để kiểm tra tín dụng, thu nhập.",
          "Sau khi vào ở, đăng ký địa chỉ và bảo hiểm xe nếu có xe; nếu không, tìm hiểu tuyến xe công ty, Caltrain, VTA."
        ],
        scams: [
          "Từ chối yêu cầu chuyển cọc hoặc tiền thuê tháng đầu trước khi xem phòng.",
          "Chủ nhà 'ở nước ngoài' bảo giao dịch với người đại diện, hoặc tin đăng lấy trộm ảnh là lừa đảo.",
          "Tránh phòng rẻ bất thường và giao dịch tiền mặt không hợp đồng; kiểm tra giấy phép môi giới."
        ]
      },
      medical: {
        insurance: "Bảo hiểm của chủ sử dụng (PPO/HMO) là quan trọng nhất. Kiểm tra network của Kaiser, Stanford Health, PAMF…, và xác nhận thẻ bảo hiểm, phạm vi chi trả trước kỳ lương đầu.",
        hospital: "Cấp cứu 911. ER khi nguy hiểm tính mạng, triệu chứng nhẹ dùng urgent care hoặc clinic. Nhà thuốc như CVS, Walgreens.",
        language: "Có thể yêu cầu phiên dịch miễn phí tại bệnh viện; 211 và 311 cung cấp thông tin đa ngôn ngữ.",
        tips: [
          "Mang thẻ bảo hiểm và giấy tờ tùy thân; kiểm tra network trước khi khám.",
          "Mua thuốc kê đơn trong danh sách hiệu thuốc của bảo hiểm để giảm chi phí."
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM & eSIM", desc: "Kích hoạt SIM trả trước hoặc eSIM bằng hộ chiếu tại sân bay hoặc cửa hàng T-Mobile, AT&T." },
        { day: "D+1~3", title: "Chỗ ở tạm & địa chỉ", desc: "Bắt đầu từ khách sạn, chỗ ở ngắn hạn rồi chuyển vào phòng hoặc căn hộ đã ký." },
        { day: "D+1~7", title: "Kiểm tra I-94 & giấy tờ", desc: "Xác nhận hồ sơ I-94 và tình trạng visa, kiểm tra lịch giấy phép làm việc và SSN." },
        { day: "D+1~7", title: "Tài khoản ngân hàng", desc: "Mở tài khoản ngân hàng bằng hộ chiếu, visa và giấy chứng minh địa chỉ." },
        { day: "D+7", title: "Đi lại hàng ngày", desc: "Cài ứng dụng xe công ty, Caltrain, VTA và lưu tuyến đi làm." },
        { day: "D+7", title: "Xác nhận bảo hiểm y tế", desc: "Nhận thẻ bảo hiểm công ty và lưu vị trí urgent care, nhà thuốc gần nhà." },
        { day: "D+30", title: "SSN & thuế", desc: "Xác nhận thẻ SSN đã đến và lưu phiếu lương, W-4, thông tin cổ phiếu (RSU)." }
      ]
    },
    {
      id: "jp-tokyo", country: "JP", flag: "🇯🇵", name: "Tokyo",
      tagline: "Thành phố an toàn và tiện lợi — nhưng chi phí ban đầu (shikikin, reikin, công ty bảo lãnh) cao, hãy kiểm tra tổng chi phí vào ở trong hợp đồng.",
      emergency: "110 · 119", emergencyNote: "Cảnh sát 110 · Cứu hỏa & cấp cứu 119",
      housing: {
        rent: "1K (phòng đơn) 80.000–120.000 yên/tháng · trung tâm 120.000–150.000 / Nhà ghép 50.000–80.000 yên · Shikikin 1–2 tháng + Reikin 1–2 tháng + phí môi giới 1 tháng (+thuế) (tham khảo 2026)",
        routes: [
          "Nếu công ty có nhà ở (社宅) hoặc ký túc xá thì tốt nhất. Nếu không, hãy hỏi công ty bất động sản về nhà chấp nhận người nước ngoài.",
          "Trước khi ký, nhận Giải thích các điểm quan trọng (重要事項説明) và bảng chi tiết chi phí ban đầu bằng văn bản.",
          "Thường phải dùng công ty bảo lãnh (保証会社) — kiểm tra phí gia nhập và phí bảo lãnh.",
          "Trong vòng 14 ngày sau nhập cảnh, đăng ký địa chỉ tại văn phòng quận (住民登録) — địa chỉ được ghi mặt sau thẻ lưu trú.",
          "Một bài đăng working holiday Tokyo (2024): phòng thuê 70.000 yên/tháng tốn 288.400 yên tháng đầu, tính cả phí phạt hợp đồng 3,5 tháng là 566.400 yên (khoảng 5 lần tiền thuê). Hãy xem tổng trên báo giá trước."
        ],
        scams: [
          "Từ chối yêu cầu chuyển shikikin hoặc tiền thuê trước khi xem phòng.",
          "Với tin đăng rẻ bất thường hoặc phí môi giới cao bất thường, hãy kiểm tra số đăng ký của công ty bất động sản.",
          "Từ chối bị giục trả tiền khi chưa có hợp đồng hoặc Giải thích các điểm quan trọng, và kiểm tra điều khoản khôi phục hiện trạng.",
          "Có người bị từ chối vì là người nước ngoài, vì không có địa chỉ·số điện thoại tại Nhật, hoặc không có người bảo lãnh Nhật. Hãy hỏi trước về nhà nhận người nước ngoài, công ty bảo lãnh và giấy tờ cần thiết."
        ]
      },
      medical: {
        insurance: "Tùy tư cách lưu trú, bạn tham gia Bảo hiểm Y tế Quốc gia (đăng ký tại văn phòng quận) hoặc bảo hiểm của công ty. Đóng phí xong, phần tự trả khi khám là 30%.",
        hospital: "Cấp cứu 119. Bệnh viện lớn có phòng khám quốc tế, quầy phiên dịch; triệu chứng nhẹ đến clinic và nhà thuốc gần nhà (cần đơn thuốc).",
        language: "Văn phòng quận, bệnh viện đôi khi có dịch vụ phiên dịch hoặc máy dịch. Bộ Y tế Lao động có dịch vụ tư vấn việc làm cho người nước ngoài.",
        tips: [
          "Khi cấp cứu, hãy ghi sẵn câu '救急車をお願いします' (gọi xe cứu thương) và địa chỉ nhà.",
          "Mang theo thẻ bảo hiểm, thẻ lưu trú và hộ chiếu.",
          "Một bài đăng năm 2018: khám zona 10 phút tốn khoảng 150.000 won tiền khám cộng tiền thuốc khi không có bảo hiểm; khám cảm cúm 2.500–3.000 yên (gấp đôi nếu không có bảo hiểm). NHI vẫn tự trả 30% — hãy so sánh bảo hiểm tư nhân trước khi xuất cảnh."
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM & internet", desc: "Kích hoạt SIM/eSIM bằng hộ chiếu và thẻ lưu trú tại sân bay hoặc cửa hàng điện tử." },
        { day: "D+1~3", title: "Chỗ ở tạm", desc: "Bắt đầu ở ký túc xá công ty, nhà ghép hoặc khách sạn rồi ký với công ty bất động sản." },
        { day: "D+1~14", title: "Đăng ký tại văn phòng quận", desc: "Mang thẻ lưu trú và hộ chiếu; trong vòng 14 ngày đăng ký cư trú và xin Bảo hiểm Y tế Quốc gia." },
        { day: "D+1~7", title: "Tài khoản ngân hàng", desc: "Khi có thẻ lưu trú, mở tài khoản tại Ngân hàng Bưu điện (ゆうちょ) hoặc tương tự." },
        { day: "D+7", title: "Thẻ IC giao thông", desc: "Mua Suica hoặc PASMO và lưu tuyến nhà–công ty." },
        { day: "D+7", title: "Sổ bảo hiểm y tế", desc: "Nhận thẻ bảo hiểm và lưu vị trí clinic, nhà thuốc gần nhà." },
        { day: "D+30", title: "Giấy tờ & số điện thoại", desc: "Lưu 119, 110, số công ty, đại sứ quán và giữ bản sao giấy chứng nhận cư trú (住民票)." }
      ]
    },
    {
      id: "de-berlin", country: "DE", flag: "🇩🇪", name: "Berlin",
      tagline: "Trung tâm khởi nghiệp và IT của châu Âu — Anmeldung (đăng ký địa chỉ) là chìa khóa để mở tài khoản, bảo hiểm y tế và hợp đồng di động.",
      emergency: "112", emergencyNote: "Cứu hỏa & cấp cứu 112 · Cảnh sát 110",
      housing: {
        rent: "Phòng ở ghép WG €500–800/tháng · Căn hộ 1 phòng €900–1,300/tháng · Kaution (tiền cọc) tối đa 3 tháng thuê (tham khảo 2026)",
        routes: [
          "Kiểm tra hỗ trợ của công ty hoặc dịch vụ relocation, tìm trên WG-Gesucht, Immobilienscout24 và xác minh chủ nhà, môi giới.",
          "Đi xem nhà (Besichtigung) trước khi ký, ghi rõ thời hạn, Kaution và Nebenkosten (phí phụ trợ) vào Mietvertrag (hợp đồng thuê).",
          "Trong vòng 14 ngày sau khi chuyển nhà, đặt lịch Anmeldung tại Bürgeramt — cần cho tài khoản ngân hàng, bảo hiểm, di động.",
          "Đặt Kaution vào tài khoản riêng, giữ biên lai, và lập Übergabeprotokoll khi trả nhà."
        ],
        scams: [
          "Chủ nhà nói 'đang ở nước ngoài' và đòi cọc hoặc tiền thuê tháng đầu trước khi xem nhà là kiểu lừa đảo điển hình.",
          "Từ chối nếu tên chủ tài khoản khác chủ nhà, và không chuyển tiền khi chưa có Mietvertrag.",
          "Tố giác hoặc chặn tin đăng rẻ bất thường, tin đăng dùng ảnh trộm cắp."
        ]
      },
      medical: {
        insurance: "Đức bắt buộc tham gia bảo hiểm y tế công (GKV: TK, AOK, Barmer…). Ngày đầu đi làm có thể cần giấy tờ chứng minh bảo hiểm — hãy hỏi công ty hoặc hãng bảo hiểm.",
        hospital: "Cấp cứu 112. Nguy hiểm tính mạng vào Notaufnahme (phòng cấp cứu), triệu chứng nhẹ đặt lịch rồi đến Hausarzt (bác sĩ gia đình). Nhà thuốc là Apotheke (kiểm tra Notdienst cho nhà thuốc trực đêm).",
        language: "Hỏi bệnh viện, hãng bảo hiểm xem có hỗ trợ tiếng Anh/phiên dịch không, và nhờ công ty hoặc cộng đồng phiên dịch nếu cần.",
        tips: [
          "Nhờ dược sĩ phân biệt thuốc không cần đơn và thuốc kê đơn.",
          "Mang theo thẻ bảo hiểm, hộ chiếu và giấy xác nhận Anmeldung."
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM & eSIM", desc: "Kích hoạt SIM trả trước hoặc eSIM như Aldi Talk, Lidl Connect." },
        { day: "D+1~3", title: "Chỗ ở tạm", desc: "Bắt đầu từ khách sạn, chỗ ở ngắn hạn rồi tìm WG hoặc căn hộ. Bắt buộc phải đi xem nhà (Besichtigung)." },
        { day: "D+1~14", title: "Anmeldung", desc: "Đặt lịch tại Bürgeramt và đăng ký địa chỉ. Cần giấy Wohnungsgeberbestätigung của chủ nhà." },
        { day: "D+1~7", title: "Bảo hiểm y tế", desc: "Xác nhận bảo hiểm công (TK, AOK, Barmer…) và nộp giấy chứng minh cho công ty." },
        { day: "D+7", title: "Tài khoản ngân hàng", desc: "Mở tài khoản tại N26, Sparkasse… (cần giấy xác nhận Anmeldung)." },
        { day: "D+7", title: "Giao thông & Steuer-ID", desc: "Mua Deutschlandticket và chờ thư Steuer-ID (mã số thuế) gửi về." },
        { day: "D+30", title: "Giữ giấy tờ & số điện thoại", desc: "Chụp ảnh Mietvertrag, biên lai Kaution, giấy bảo hiểm và lưu 112, 110." }
      ]
    },
    {
      id: "au-sydney", country: "AU", flag: "🇦🇺", name: "Sydney",
      tagline: "Thành phố cảng — nhà ở ghép là phổ biến, và bond (tiền cọc) thường được lưu tại NSW Rental Bond Online.",
      emergency: "000", emergencyNote: "Cảnh sát, cứu hỏa & cấp cứu 000 · Tư vấn sức khỏe không khẩn cấp 13 11 26",
      housing: {
        rent: "Phòng ở ghép AUD 350–500/tuần · Căn hộ 1PN AUD 550–750/tuần · Bond 4 tuần (tham khảo 2026)",
        routes: [
          "Kiểm tra hỗ trợ hoặc thông tin relocation của công ty, sau đó tìm trên Flatmates, realestate.com.au và đặt lịch inspection (đi xem).",
          "Nộp đơn với agent bất động sản có giấy phép (đăng ký NSW Fair Trading) — chuẩn bị hộ chiếu, visa, giấy tờ việc làm, số dư ngân hàng.",
          "Nộp bond qua NSW Rental Bond Online và giữ biên lai; chụp ảnh condition report khi nhận nhà.",
          "Hợp đồng thường tính theo tuần, nên kiểm tra thời hạn báo trước (notice period) khi trả nhà."
        ],
        scams: [
          "Từ chối yêu cầu chuyển bond vào tài khoản cá nhân — ở NSW bond được lưu tại Rental Bond Online.",
          "Yêu cầu chuyển tiền trước khi xem phòng, hoặc phòng rẻ bất thường có thể là lừa đảo.",
          "Kiểm tra giấy phép và tên công ty của agent trên NSW Fair Trading; tránh vào ở mà không có condition report."
        ]
      },
      medical: {
        insurance: "Tùy tư cách cư trú, bạn dùng Medicare (kể cả thỏa thuận tương hỗ), Bảo hiểm Y tế Khách Thăm quan (OVHC) hoặc bảo hiểm của công ty. Visa working holiday, 482… cần kiểm tra điều kiện OVHC.",
        hospital: "Cấp cứu 000. Nguy hiểm tính mạng vào ED (phòng cấp cứu), triệu chứng nhẹ đặt hẹn GP — có thể gọi healthdirect 13 11 26. Nhà thuốc như Chemist Warehouse.",
        language: "Có thể yêu cầu phiên dịch, dịch thuật miễn phí qua TIS National 131 450; GP và bệnh viện cũng hỗ trợ phiên dịch.",
        tips: [
          "Đặt lịch trước khi đi GP và mang theo thẻ Medicare/OVHC.",
          "Khi cấp cứu, hãy ghi sẵn địa chỉ và tình huống bằng tiếng Anh."
        ]
      },
      checklist: [
        { day: "D+1", title: "SIM", desc: "Kích hoạt SIM trả trước hoặc eSIM tại Optus, Telstra, Amaysim… bằng hộ chiếu và địa chỉ." },
        { day: "D+1~3", title: "Chỗ ở tạm", desc: "Bắt đầu từ hostel hoặc thuê ngắn hạn rồi đi xem, nộp đơn thuê nhà ghép." },
        { day: "D+1~7", title: "Đăng ký TFN", desc: "Đăng ký trực tuyến miễn phí mã số thuế (TFN) tại ATO." },
        { day: "D+1~7", title: "Tài khoản ngân hàng", desc: "Mở tài khoản tại CommBank, Westpac… bằng hộ chiếu, visa và địa chỉ." },
        { day: "D+7", title: "Super & bảo hiểm", desc: "Kiểm tra tài khoản Superannuation (quỹ hưu trí) và nhận thẻ Medicare/OVHC." },
        { day: "D+7", title: "Giao thông & GP", desc: "Đăng ký thẻ Opal và lưu vị trí GP, nhà thuốc gần nhà." },
        { day: "D+30", title: "Giữ giấy tờ nhà ở", desc: "Giữ ảnh biên lai bond, condition report và lưu 000, 131 450." }
      ]
    }
  ]
};
