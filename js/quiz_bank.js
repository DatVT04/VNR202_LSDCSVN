// ============================================================
// NGÂN HÀNG CÂU HỎI MỞ RỘNG - VNR202
// Nguồn: Giáo trình Lịch sử Đảng Cộng sản Việt Nam + Slide bài giảng (Session 1-29)
// File này tự động gộp vào CHAPTERS_DATA (nạp sau data.js, trước app.js)
// ============================================================

const QUIZ_BANK = {
    // ============ CHƯƠNG 1: NHẬP MÔN LỊCH SỬ ĐẢNG ============
    1: [
        {
            question: "Bộ môn Lịch sử Đảng Cộng sản Việt Nam là một chuyên ngành, một bộ phận của khoa học nào?",
            options: ["Khoa học chính trị", "Khoa học lịch sử", "Khoa học xã hội học", "Triết học Mác - Lênin"],
            correctAnswer: 1,
            explanation: "Bộ môn Lịch sử Đảng Cộng sản Việt Nam là một chuyên ngành, một bộ phận của khoa học lịch sử."
        },
        {
            question: "Đại hội nào của Đảng nêu rõ nhiệm vụ tổng kết, nghiên cứu lịch sử Đảng?",
            options: ["Đại hội II (1951)", "Đại hội III (1960)", "Đại hội IV (1976)", "Đại hội VI (1986)"],
            correctAnswer: 1,
            explanation: "Đại hội III (1960) của Đảng nêu rõ nhiệm vụ tổng kết, nghiên cứu lịch sử Đảng."
        },
        {
            question: "Ngày 13/7/1992, ai đã ban hành quyết định biên soạn giáo trình quốc gia môn Lịch sử Đảng Cộng sản Việt Nam?",
            options: ["Tổng Bí thư", "Chủ tịch nước", "Chủ tịch Hội đồng Bộ trưởng", "Bộ trưởng Bộ Giáo dục và Đào tạo"],
            correctAnswer: 2,
            explanation: "Ngày 13/7/1992, Chủ tịch Hội đồng Bộ trưởng ban hành quyết định biên soạn giáo trình quốc gia môn Lịch sử Đảng Cộng sản Việt Nam."
        },
        {
            question: "Đối tượng nghiên cứu của môn Lịch sử Đảng Cộng sản Việt Nam KHÔNG bao gồm nội dung nào sau đây?",
            options: ["Các sự kiện lịch sử của Đảng", "Cương lĩnh, đường lối của Đảng", "Hệ thống tổ chức Đảng, công tác xây dựng Đảng qua các thời kỳ", "Quy luật vận động của giá cả thị trường"],
            correctAnswer: 3,
            explanation: "Đối tượng nghiên cứu gồm: các sự kiện lịch sử của Đảng; cương lĩnh, đường lối; thắng lợi, thành tựu, kinh nghiệm, bài học; hệ thống tổ chức Đảng và công tác xây dựng Đảng. Quy luật giá cả thị trường thuộc kinh tế học."
        },
        {
            question: "Đảng Cộng sản Việt Nam đã có các Cương lĩnh chính trị vào những năm nào?",
            options: ["1930, 1945, 1975, 1986", "2/1930, 10/1930, 1951, 1991, 2011", "1930, 1954, 1975, 2011", "1930, 1960, 1991, 2021"],
            correctAnswer: 1,
            explanation: "Các cương lĩnh của Đảng gồm: Cương lĩnh chính trị đầu tiên (2/1930), Luận cương chính trị (10/1930), Chính cương Đảng Lao động Việt Nam (1951), Cương lĩnh 1991 và Cương lĩnh bổ sung, phát triển 2011."
        },
        {
            question: "Khoa học Lịch sử Đảng có mấy chức năng cơ bản?",
            options: ["2 chức năng", "3 chức năng: nhận thức, giáo dục, dự báo và phê phán", "4 chức năng: nhận thức, giáo dục, tổ chức, động viên", "5 chức năng"],
            correctAnswer: 1,
            explanation: "Khoa học Lịch sử Đảng có 3 chức năng: chức năng nhận thức, chức năng giáo dục, chức năng dự báo và phê phán."
        },
        {
            question: "Chức năng giáo dục của môn Lịch sử Đảng bao gồm giáo dục nội dung nào?",
            options: ["Chỉ giáo dục kiến thức lịch sử thuần túy", "Tinh thần yêu nước, lý tưởng cách mạng, chủ nghĩa anh hùng cách mạng, truyền thống của Đảng và dân tộc", "Kỹ năng quản lý nhà nước", "Kiến thức kinh tế thị trường"],
            correctAnswer: 1,
            explanation: "Chức năng giáo dục gồm: giáo dục tinh thần yêu nước; lý tưởng cách mạng (độc lập dân tộc và CNXH); chủ nghĩa anh hùng cách mạng; truyền thống của Đảng và dân tộc; đạo đức cách mạng, nhân cách, lối sống cao đẹp."
        },
        {
            question: "Nội dung 'Nhận thức quá khứ để hiểu rõ hiện tại và dự báo tương lai' thể hiện chức năng nào của khoa học Lịch sử Đảng?",
            options: ["Chức năng nhận thức", "Chức năng giáo dục", "Chức năng dự báo và phê phán", "Chức năng tổ chức"],
            correctAnswer: 2,
            explanation: "Đây là nội dung của chức năng dự báo và phê phán - nhận thức quá khứ để hiểu hiện tại, dự báo tương lai; đồng thời tự phê bình, phê phán những biểu hiện tiêu cực, suy thoái."
        },
        {
            question: "Nhiệm vụ của khoa học Lịch sử Đảng KHÔNG bao gồm nội dung nào?",
            options: ["Trình bày có hệ thống Cương lĩnh, đường lối của Đảng", "Tái hiện tiến trình lịch sử lãnh đạo, đấu tranh của Đảng", "Tổng kết lịch sử Đảng", "Hoạch định chính sách kinh tế vĩ mô hằng năm"],
            correctAnswer: 3,
            explanation: "Nhiệm vụ của khoa học Lịch sử Đảng gồm: trình bày có hệ thống cương lĩnh, đường lối; tái hiện tiến trình lịch sử; tổng kết lịch sử Đảng; làm rõ vai trò, sức chiến đấu của hệ thống tổ chức Đảng. Hoạch định chính sách kinh tế không phải nhiệm vụ của môn học."
        },
        {
            question: "Phương pháp lịch sử trong nghiên cứu Lịch sử Đảng là gì?",
            options: ["Đi sâu tìm hiểu cái bản chất, cái phổ biến, cái lặp lại của sự vật hiện tượng", "Tìm hiểu và trình bày quá trình phát triển với đầy đủ tính cụ thể, sống động, quanh co theo tiến trình thời gian", "So sánh các sự kiện lịch sử với nhau", "Phỏng vấn nhân chứng lịch sử"],
            correctAnswer: 1,
            explanation: "Phương pháp lịch sử là các con đường, cách thức tìm hiểu và trình bày quá trình phát triển với đầy đủ tính cụ thể, sống động, quanh co của sự vật, hiện tượng theo tiến trình thời gian."
        },
        {
            question: "Cơ sở phương pháp luận của việc nghiên cứu, học tập môn Lịch sử Đảng là gì?",
            options: ["Chủ nghĩa duy tâm khách quan", "Chủ nghĩa duy vật biện chứng và chủ nghĩa duy vật lịch sử", "Chủ nghĩa thực dụng", "Chủ nghĩa kinh nghiệm"],
            correctAnswer: 1,
            explanation: "Nghiên cứu Lịch sử Đảng dựa trên phương pháp luận của chủ nghĩa Mác - Lênin: chủ nghĩa duy vật biện chứng và chủ nghĩa duy vật lịch sử, với quan điểm khách quan, toàn diện, phát triển và lịch sử cụ thể."
        },
        {
            question: "Theo quan điểm phương pháp luận nghiên cứu Lịch sử Đảng, tiêu chuẩn của chân lý là gì?",
            options: ["Ý kiến của số đông", "Lý luận", "Thực tiễn", "Sách giáo trình"],
            correctAnswer: 2,
            explanation: "Theo chủ nghĩa Mác - Lênin, thực tiễn là tiêu chuẩn của chân lý."
        },
        {
            question: "Tính khoa học trong nghiên cứu Lịch sử Đảng đòi hỏi điều gì?",
            options: ["Phản ánh lịch sử khách quan, trung thực, đánh giá dựa trên luận cứ khoa học", "Chỉ ghi nhận những thành tựu của Đảng", "Trình bày lịch sử theo cảm nhận cá nhân", "Sao chép nguyên văn các văn kiện"],
            correctAnswer: 0,
            explanation: "Tính khoa học đòi hỏi phản ánh lịch sử khách quan, trung thực; đánh giá, kết luận dựa trên luận cứ khoa học; sáng tạo, nghiêm túc và có trách nhiệm."
        },
        {
            question: "Nghiên cứu, học tập Lịch sử Đảng phải đứng trên lập trường nào?",
            options: ["Lập trường trung lập tuyệt đối", "Lập trường chủ nghĩa Mác - Lênin và tư tưởng Hồ Chí Minh", "Lập trường của các nhà sử học phương Tây", "Lập trường dân tộc chủ nghĩa hẹp hòi"],
            correctAnswer: 1,
            explanation: "Nghiên cứu, học tập Lịch sử Đảng phải đứng trên lập trường chủ nghĩa Mác - Lênin và tư tưởng Hồ Chí Minh, vì lợi ích của giai cấp vô sản, nhân dân lao động và của dân tộc."
        },
        {
            question: "Tiến trình lịch sử Đảng Cộng sản Việt Nam từ 1930 đến nay được chia thành mấy thời kỳ lớn?",
            options: ["2 thời kỳ", "3 thời kỳ: 1930-1945, 1945-1975, 1975 đến nay", "4 thời kỳ", "5 thời kỳ"],
            correctAnswer: 1,
            explanation: "Ba thời kỳ lớn: 1930-1945 (Đảng ra đời và lãnh đạo đấu tranh giải phóng dân tộc); 1945-1975 (lãnh đạo hai cuộc kháng chiến, xây dựng CNXH ở miền Bắc); 1975 đến nay (cả nước quá độ lên CNXH và tiến hành công cuộc đổi mới)."
        },
        {
            question: "Trong thời kỳ 1930-1945, Đảng lãnh đạo ba cao trào/phong trào cách mạng nào?",
            options: ["Cao trào 1930-1931; Phong trào dân chủ 1936-1939; Phong trào giải phóng dân tộc 1939-1945", "Phong trào Cần Vương; Đông Du; Duy Tân", "Cao trào kháng Nhật; Nam Kỳ khởi nghĩa; Bắc Sơn khởi nghĩa", "Xô viết Nghệ Tĩnh; Đồng khởi; Tết Mậu Thân"],
            correctAnswer: 0,
            explanation: "Ba giai đoạn đấu tranh giành chính quyền: cao trào cách mạng 1930-1931, phong trào dân chủ 1936-1939 và phong trào giải phóng dân tộc 1939-1945."
        },
        {
            question: "Nhận thức về vai trò lãnh đạo của Đảng qua môn học Lịch sử Đảng được khẳng định như thế nào?",
            options: ["Đảng là một trong nhiều tổ chức cùng lãnh đạo cách mạng", "Sự lãnh đạo của Đảng là nhân tố hàng đầu quyết định thắng lợi của cách mạng Việt Nam", "Vai trò của Đảng chỉ quan trọng trong chiến tranh", "Đảng chỉ lãnh đạo về mặt tư tưởng"],
            correctAnswer: 1,
            explanation: "Môn học giúp nhận thức sự lãnh đạo của Đảng là nhân tố hàng đầu quyết định mọi thắng lợi của cách mạng Việt Nam; Đảng là tổ chức duy nhất lãnh đạo cách mạng Việt Nam."
        },
        {
            question: "Phương pháp logic trong nghiên cứu Lịch sử Đảng có đặc điểm gì?",
            options: ["Trình bày sự kiện theo trình tự thời gian", "Đi sâu tìm hiểu cái bản chất, cái phổ biến, cái lặp lại của sự vật hiện tượng; phân tích, so sánh, tổng hợp với tư duy khái quát", "Chỉ dùng số liệu thống kê", "Mô tả chi tiết từng sự kiện"],
            correctAnswer: 1,
            explanation: "Phương pháp logic đi sâu tìm hiểu cái bản chất, cái phổ biến, cái lặp lại của sự vật hiện tượng, kết hợp phân tích, so sánh, tổng hợp với tư duy khái quát để rút ra quy luật."
        },
        {
            question: "Khi nghiên cứu Lịch sử Đảng cần vận dụng các mối quan hệ biện chứng nào?",
            options: ["Chỉ quan hệ nguyên nhân - kết quả", "Nguyên nhân - kết quả; hình thức - nội dung; hiện tượng - bản chất; cái chung - cái riêng; phổ biến - đặc thù", "Chỉ quan hệ cung - cầu", "Chỉ quan hệ giai cấp - dân tộc"],
            correctAnswer: 1,
            explanation: "Cần vận dụng tổng hợp các cặp phạm trù: nguyên nhân - kết quả, hình thức - nội dung, hiện tượng - bản chất, cái chung - cái riêng, phổ biến - đặc thù."
        },
        {
            question: "Mục tiêu chiến lược được giáo dục qua môn Lịch sử Đảng là gì?",
            options: ["Dân giàu, nước mạnh", "Độc lập dân tộc và chủ nghĩa xã hội", "Công nghiệp hóa, hiện đại hóa", "Hội nhập quốc tế"],
            correctAnswer: 1,
            explanation: "Lý tưởng cách mạng với mục tiêu chiến lược là độc lập dân tộc và chủ nghĩa xã hội - nội dung cốt lõi của chức năng giáo dục môn học."
        },
        {
            question: "Thời kỳ 1945-1975 trong tiến trình lịch sử Đảng có nội dung chủ yếu là gì?",
            options: ["Đấu tranh giành chính quyền", "Đảng lãnh đạo hai cuộc kháng chiến giành độc lập hoàn toàn, thống nhất đất nước và xây dựng CNXH trên miền Bắc", "Tiến hành công cuộc đổi mới", "Khôi phục kinh tế sau chiến tranh"],
            correctAnswer: 1,
            explanation: "Thời kỳ 1945-1975: Đảng lãnh đạo hai cuộc kháng chiến chống thực dân Pháp và đế quốc Mỹ, giành độc lập hoàn toàn, thống nhất đất nước và xây dựng CNXH trên miền Bắc."
        },
        {
            question: "Việc phê phán những biểu hiện tiêu cực, suy thoái trong Đảng thuộc chức năng nào của môn học?",
            options: ["Chức năng nhận thức", "Chức năng giáo dục", "Chức năng dự báo và phê phán", "Không thuộc chức năng nào"],
            correctAnswer: 2,
            explanation: "Chức năng dự báo và phê phán bao gồm tự phê bình và phê bình, kiên quyết phê phán những biểu hiện tiêu cực, suy thoái."
        },
        {
            question: "Môn Lịch sử Đảng cung cấp hệ thống tri thức về vấn đề gì?",
            options: ["Đảng cầm quyền, Đảng chính trị", "Lịch sử thế giới hiện đại", "Kinh tế chính trị học", "Nhà nước và pháp luật"],
            correctAnswer: 0,
            explanation: "Chức năng nhận thức của môn học cung cấp hệ thống tri thức về Đảng cầm quyền, Đảng chính trị; về quy luật ra đời và phát triển của Đảng."
        },
        {
            question: "Sự ra đời của Đảng Cộng sản Việt Nam xuất phát từ yêu cầu giải quyết vấn đề gì của xã hội Việt Nam cuối thế kỷ XIX đầu thế kỷ XX?",
            options: ["Nhu cầu phát triển kinh tế tư bản", "Mâu thuẫn chủ yếu của xã hội thuộc địa, phong kiến và sự khủng hoảng đường lối cứu nước", "Yêu cầu cải cách giáo dục", "Yêu cầu mở rộng ngoại thương"],
            correctAnswer: 1,
            explanation: "Đảng ra đời xuất phát từ mâu thuẫn chủ yếu của xã hội thuộc địa, nửa phong kiến và sự thất bại của các phong trào yêu nước dẫn tới khủng hoảng đường lối cứu nước."
        },
        {
            question: "Học tập Lịch sử Đảng góp phần bồi dưỡng phẩm chất gì cho sinh viên?",
            options: ["Chỉ kỹ năng làm bài thi", "Niềm tự hào, tự tôn, ý chí tự lực, tự cường dân tộc; niềm tin vào sự lãnh đạo của Đảng", "Kỹ năng kinh doanh", "Khả năng ngoại ngữ"],
            correctAnswer: 1,
            explanation: "Môn học bồi dưỡng ý thức, niềm tự hào, tự tôn, ý chí tự lực, tự cường dân tộc; niềm tin vào sự lãnh đạo của Đảng và lý tưởng cách mạng."
        }
    ],

    // ============ CHƯƠNG 2: ĐẢNG RA ĐỜI & CƯƠNG LĨNH ĐẦU TIÊN ============
    2: [
        {
            question: "Cuối thế kỷ XIX, chủ nghĩa tư bản phương Tây chuyển sang giai đoạn nào?",
            options: ["Tự do cạnh tranh", "Độc quyền (đế quốc chủ nghĩa)", "Toàn cầu hóa", "Trọng thương"],
            correctAnswer: 1,
            explanation: "Nửa sau thế kỷ XIX, chủ nghĩa tư bản chuyển từ tự do cạnh tranh sang giai đoạn độc quyền (đế quốc chủ nghĩa), đẩy mạnh xâm chiếm thuộc địa."
        },
        {
            question: "Sự kiện nào năm 1917 có ảnh hưởng to lớn đến phong trào cách mạng thế giới và Việt Nam?",
            options: ["Chiến tranh thế giới thứ nhất kết thúc", "Cách mạng Tháng Mười Nga thắng lợi", "Quốc tế Cộng sản thành lập", "Nhật Bản duy tân"],
            correctAnswer: 1,
            explanation: "Cách mạng Tháng Mười Nga năm 1917 thắng lợi đã mở ra thời đại mới, cổ vũ mạnh mẽ phong trào vô sản và phong trào giải phóng dân tộc trên thế giới."
        },
        {
            question: "Quốc tế Cộng sản được thành lập vào thời gian nào?",
            options: ["Tháng 3/1919", "Tháng 10/1917", "Tháng 7/1920", "Tháng 2/1930"],
            correctAnswer: 0,
            explanation: "Quốc tế Cộng sản (Quốc tế III) được thành lập tháng 3/1919, trở thành trung tâm lãnh đạo phong trào cộng sản và công nhân quốc tế."
        },
        {
            question: "Thực dân Pháp nổ súng tấn công Đà Nẵng, mở đầu cuộc xâm lược Việt Nam vào ngày nào?",
            options: ["1/9/1858", "6/6/1884", "2/9/1945", "19/12/1946"],
            correctAnswer: 0,
            explanation: "Ngày 1/9/1858, thực dân Pháp nổ súng tấn công Đà Nẵng, mở đầu quá trình xâm lược Việt Nam."
        },
        {
            question: "Với Hiệp ước nào năm 1884, Việt Nam hoàn toàn trở thành thuộc địa của Pháp?",
            options: ["Hiệp ước Nhâm Tuất", "Hiệp ước Giáp Tuất", "Hiệp ước Harmand", "Hiệp ước Patenôtre (6/6/1884)"],
            correctAnswer: 3,
            explanation: "Hiệp ước Patenôtre ký ngày 6/6/1884 đánh dấu việc nhà Nguyễn đầu hàng hoàn toàn, Việt Nam trở thành 'một xứ thuộc địa, dân ta là vong quốc nô'."
        },
        {
            question: "Chính sách cai trị của thực dân Pháp về văn hóa - xã hội ở Việt Nam là gì?",
            options: ["Phát triển giáo dục toàn dân", "Chính sách 'ngu dân', lập nhà tù nhiều hơn trường học, đầu độc bằng rượu cồn và thuốc phiện", "Khuyến khích tự do báo chí", "Truyền bá chữ quốc ngữ rộng rãi"],
            correctAnswer: 1,
            explanation: "Pháp thi hành chính sách 'ngu dân', lập nhà tù nhiều hơn trường học, đầu độc nhân dân bằng rượu cồn và thuốc phiện, dưới chiêu bài 'khai hóa văn minh'."
        },
        {
            question: "Dưới chính sách cai trị của Pháp, mâu thuẫn chủ yếu nhất trong xã hội Việt Nam là gì?",
            options: ["Nông dân với địa chủ phong kiến", "Công nhân với tư sản", "Toàn thể dân tộc Việt Nam với thực dân Pháp và phản động tay sai", "Tư sản dân tộc với tư sản mại bản"],
            correctAnswer: 2,
            explanation: "Mâu thuẫn chủ yếu nhất là mâu thuẫn giữa toàn thể dân tộc Việt Nam với thực dân Pháp xâm lược và phản động tay sai."
        },
        {
            question: "Giai cấp công nhân Việt Nam có đặc điểm xuất thân chủ yếu từ giai cấp nào?",
            options: ["Tư sản", "Nông dân", "Địa chủ", "Tiểu tư sản thành thị"],
            correctAnswer: 1,
            explanation: "Giai cấp công nhân Việt Nam ra đời trong cuộc khai thác thuộc địa của Pháp, chủ yếu xuất thân từ nông dân, có quan hệ gắn bó tự nhiên với nông dân."
        },
        {
            question: "Phong trào Cần Vương (1885-1896) gắn liền với những nhân vật nào?",
            options: ["Phan Bội Châu, Phan Châu Trinh", "Vua Hàm Nghi, Tôn Thất Thuyết", "Nguyễn Thái Học, Phó Đức Chính", "Hoàng Hoa Thám, Đề Nắm"],
            correctAnswer: 1,
            explanation: "Phong trào Cần Vương (1885-1896) do vua Hàm Nghi và Tôn Thất Thuyết phát động, kêu gọi văn thân, sĩ phu giúp vua cứu nước."
        },
        {
            question: "Xu hướng cứu nước của Phan Bội Châu là gì?",
            options: ["Cải cách ôn hòa", "Bạo động (Phong trào Đông Du, Việt Nam Quang phục Hội)", "Bất bạo động", "Dựa vào Pháp để canh tân"],
            correctAnswer: 1,
            explanation: "Phan Bội Châu chủ trương xu hướng bạo động, tổ chức phong trào Đông Du và thành lập Việt Nam Quang phục Hội."
        },
        {
            question: "Chủ trương cứu nước của Phan Châu Trinh được thể hiện qua khẩu hiệu nào?",
            options: ["'Không thành công thì thành nhân'", "'Khai dân trí, chấn dân khí, hậu dân sinh'", "'Đánh đuổi giặc Pháp, khôi phục nước Việt Nam'", "'Tự do, bình đẳng, bác ái'"],
            correctAnswer: 1,
            explanation: "Phan Châu Trinh theo xu hướng cải cách với chủ trương 'Khai dân trí, chấn dân khí, hậu dân sinh' và quan điểm 'bất bạo động, bạo động tắc tử'."
        },
        {
            question: "Việt Nam Quốc dân Đảng do ai thành lập, vào thời gian nào?",
            options: ["Nguyễn Thái Học, tháng 12/1927 tại Bắc Kỳ", "Phan Bội Châu, năm 1912 tại Trung Quốc", "Nguyễn Ái Quốc, tháng 6/1925 tại Quảng Châu", "Trần Phú, tháng 10/1930 tại Hương Cảng"],
            correctAnswer: 0,
            explanation: "Việt Nam Quốc dân Đảng do Nguyễn Thái Học đứng đầu, thành lập tháng 12/1927 tại Bắc Kỳ, với khởi nghĩa Yên Bái tháng 2/1930 và tinh thần 'Không thành công thì thành nhân'."
        },
        {
            question: "Nguyên nhân thất bại chung của các phong trào yêu nước Việt Nam trước khi có Đảng là gì?",
            options: ["Thiếu vũ khí hiện đại", "Thiếu đường lối chính trị đúng đắn, chưa tập hợp được toàn dân tộc, phương pháp chưa thích hợp", "Do thiên tai, mất mùa", "Thiếu sự giúp đỡ của nước ngoài"],
            correctAnswer: 1,
            explanation: "Các phong trào thất bại vì thiếu đường lối chính trị đúng đắn, chưa giải quyết được mâu thuẫn cơ bản, chưa tập hợp được toàn dân tộc và phương pháp đấu tranh chưa thích hợp - đặt ra yêu cầu cấp thiết phải có tổ chức tiên phong với đường lối cứu nước đúng đắn."
        },
        {
            question: "Nguyễn Tất Thành ra đi tìm đường cứu nước vào ngày nào?",
            options: ["5/6/1911", "2/9/1910", "19/5/1912", "3/2/1911"],
            correctAnswer: 0,
            explanation: "Ngày 5/6/1911, Nguyễn Tất Thành rời bến cảng Nhà Rồng ra đi tìm đường cứu nước."
        },
        {
            question: "Năm 1919, Nguyễn Ái Quốc gửi đến Hội nghị Vécxây văn kiện gì?",
            options: ["Bản án chế độ thực dân Pháp", "Bản yêu sách của nhân dân An Nam", "Đường Kách mệnh", "Tuyên ngôn độc lập"],
            correctAnswer: 1,
            explanation: "Năm 1919, Nguyễn Ái Quốc thay mặt những người Việt Nam yêu nước tại Pháp gửi tới Hội nghị Vécxây Bản yêu sách của nhân dân An Nam đòi quyền tự do, dân chủ."
        },
        {
            question: "Tháng 7/1920, Nguyễn Ái Quốc đọc tác phẩm nào của Lênin và tìm thấy con đường cứu nước?",
            options: ["Nhà nước và cách mạng", "Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa", "Làm gì?", "Chủ nghĩa đế quốc - giai đoạn tột cùng của chủ nghĩa tư bản"],
            correctAnswer: 1,
            explanation: "Tháng 7/1920, Nguyễn Ái Quốc đọc 'Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa' của Lênin, khẳng định con đường giành độc lập là con đường cách mạng vô sản."
        },
        {
            question: "Tháng 12/1920, tại Đại hội Tua, Nguyễn Ái Quốc đã có hành động lịch sử nào?",
            options: ["Thành lập Hội Việt Nam Cách mạng Thanh niên", "Bỏ phiếu tán thành gia nhập Quốc tế Cộng sản và tham gia sáng lập Đảng Cộng sản Pháp", "Thành lập Hội Liên hiệp thuộc địa", "Xuất bản báo Thanh niên"],
            correctAnswer: 1,
            explanation: "Tại Đại hội Tua (12/1920), Nguyễn Ái Quốc bỏ phiếu tán thành gia nhập Quốc tế Cộng sản và tham gia sáng lập Đảng Cộng sản Pháp, trở thành người cộng sản Việt Nam đầu tiên."
        },
        {
            question: "Năm 1921, Nguyễn Ái Quốc cùng các nhà cách mạng thuộc địa thành lập tổ chức nào và xuất bản tờ báo nào?",
            options: ["Hội Liên hiệp thuộc địa; báo Le Paria (Người Cùng khổ)", "Cộng sản đoàn; báo Thanh niên", "Tâm Tâm xã; báo Nhân đạo", "Hội Việt Nam Cách mạng Thanh niên; báo Búa liềm"],
            correctAnswer: 0,
            explanation: "Năm 1921, Nguyễn Ái Quốc tham gia thành lập Hội Liên hiệp thuộc địa và xuất bản báo Le Paria (Người Cùng khổ) nhằm lên án chủ nghĩa thực dân, thức tỉnh nhân dân bị áp bức."
        },
        {
            question: "Câu nói 'Đảng muốn vững thì phải có chủ nghĩa làm cốt, trong Đảng ai cũng phải hiểu, ai cũng phải theo chủ nghĩa ấy' thể hiện sự chuẩn bị của Nguyễn Ái Quốc về mặt nào?",
            options: ["Chuẩn bị về tổ chức", "Chuẩn bị về tư tưởng, chính trị", "Chuẩn bị về quân sự", "Chuẩn bị về tài chính"],
            correctAnswer: 1,
            explanation: "Câu nói trong tác phẩm 'Đường Kách mệnh' thể hiện sự chuẩn bị về tư tưởng, chính trị - Đảng phải lấy chủ nghĩa Mác - Lênin làm nền tảng."
        },
        {
            question: "Tháng 6/1925, tại Quảng Châu (Trung Quốc), Nguyễn Ái Quốc thành lập tổ chức nào?",
            options: ["Tân Việt Cách mạng Đảng", "Hội Việt Nam Cách mạng Thanh niên", "Đông Dương Cộng sản Đảng", "Việt Nam Quang phục Hội"],
            correctAnswer: 1,
            explanation: "Tháng 6/1925, Nguyễn Ái Quốc thành lập Hội Việt Nam Cách mạng Thanh niên với nòng cốt là Cộng sản đoàn, xuất bản báo Thanh niên để truyền bá chủ nghĩa Mác - Lênin về nước."
        },
        {
            question: "Ba tổ chức cộng sản ra đời ở Việt Nam năm 1929 gồm những tổ chức nào?",
            options: ["Đông Dương Cộng sản Đảng, An Nam Cộng sản Đảng, Đông Dương Cộng sản Liên đoàn", "Hội Việt Nam Cách mạng Thanh niên, Tân Việt, Việt Nam Quốc dân Đảng", "Đảng Cộng sản Việt Nam, Đảng Lao động Việt Nam, Đảng Nhân dân cách mạng", "Cộng sản đoàn, Công hội đỏ, Nông hội đỏ"],
            correctAnswer: 0,
            explanation: "Năm 1929, ba tổ chức cộng sản lần lượt ra đời: Đông Dương Cộng sản Đảng (17/6/1929), An Nam Cộng sản Đảng (11/1929) và Đông Dương Cộng sản Liên đoàn (9/1929, từ các phần tử tiên tiến của Tân Việt)."
        },
        {
            question: "Hội nghị thành lập Đảng Cộng sản Việt Nam diễn ra ở đâu, trong thời gian nào?",
            options: ["Cửu Long (Hồng Kông), từ 6/1 đến 7/2/1930", "Quảng Châu, tháng 6/1925", "Ma Cao, tháng 3/1935", "Pác Bó (Cao Bằng), tháng 5/1941"],
            correctAnswer: 0,
            explanation: "Hội nghị hợp nhất các tổ chức cộng sản diễn ra tại Cửu Long (Hồng Kông, Trung Quốc) từ ngày 6/1 đến 7/2/1930 do Nguyễn Ái Quốc chủ trì."
        },
        {
            question: "Hội nghị thành lập Đảng đã thông qua các văn kiện nào do Nguyễn Ái Quốc soạn thảo?",
            options: ["Luận cương chính trị và Điều lệ Đảng", "Chánh cương vắn tắt, Sách lược vắn tắt, Chương trình tóm tắt, Điều lệ vắn tắt", "Tuyên ngôn độc lập và Hiến pháp", "Chính cương Đảng Lao động Việt Nam"],
            correctAnswer: 1,
            explanation: "Hội nghị thông qua Chánh cương vắn tắt, Sách lược vắn tắt, Chương trình tóm tắt và Điều lệ vắn tắt của Đảng - hợp thành Cương lĩnh chính trị đầu tiên."
        },
        {
            question: "Cương lĩnh chính trị đầu tiên của Đảng xác định mục tiêu chiến lược (phương hướng chiến lược) của cách mạng Việt Nam là gì?",
            options: ["'Làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản'", "Đánh đổ phong kiến, thực hiện người cày có ruộng", "Xây dựng nhà nước công nông binh", "Thực hiện cách mạng văn hóa"],
            correctAnswer: 0,
            explanation: "Cương lĩnh xác định: 'chủ trương làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản'."
        },
        {
            question: "Nhiệm vụ chủ yếu trước mắt được Cương lĩnh chính trị đầu tiên xác định là gì?",
            options: ["Cải cách ruộng đất triệt để", "'Đánh đổ đế quốc chủ nghĩa Pháp và bọn phong kiến, làm cho nước Nam hoàn toàn độc lập'", "Phát triển kinh tế - văn hóa", "Xây dựng liên minh với các nước Đông Dương"],
            correctAnswer: 1,
            explanation: "Cương lĩnh đặt nhiệm vụ chống đế quốc lên hàng đầu: 'Đánh đổ đế quốc chủ nghĩa Pháp và bọn phong kiến, làm cho nước Nam hoàn toàn độc lập'."
        },
        {
            question: "Về phương pháp cách mạng, Cương lĩnh chính trị đầu tiên chủ trương như thế nào?",
            options: ["Đấu tranh nghị trường", "Sử dụng bạo lực cách mạng của quần chúng, không thỏa hiệp trong bất cứ hoàn cảnh nào", "Cải cách ôn hòa từng bước", "Chỉ đấu tranh kinh tế"],
            correctAnswer: 1,
            explanation: "Cương lĩnh xác định phương pháp cách mạng là bạo lực cách mạng của quần chúng, không thỏa hiệp trong bất cứ hoàn cảnh nào."
        },
        {
            question: "Ý nghĩa lớn nhất của việc thành lập Đảng Cộng sản Việt Nam năm 1930 là gì?",
            options: ["Chấm dứt sự khủng hoảng về đường lối cứu nước, trở thành nhân tố hàng đầu quyết định thắng lợi của cách mạng Việt Nam", "Mở đầu phong trào công nhân Việt Nam", "Kết thúc chiến tranh thế giới", "Xóa bỏ ngay chế độ thuộc địa"],
            correctAnswer: 0,
            explanation: "Đảng ra đời chấm dứt khủng hoảng đường lối cứu nước, khẳng định con đường cách mạng vô sản, trở thành nhân tố hàng đầu quyết định đưa cách mạng Việt Nam đi tới thắng lợi."
        }
    ],

    // ============ CHƯƠNG 3: ĐẤU TRANH GIÀNH CHÍNH QUYỀN 1930-1945 ============
    3: [
        {
            question: "Cuộc khủng hoảng kinh tế thế giới 1929-1933 tác động đến Đông Dương như thế nào?",
            options: ["Không ảnh hưởng gì", "Pháp tăng cường bóc lột thuộc địa để bù đắp hậu quả khủng hoảng, đồng thời khủng bố trắng đàn áp cách mạng", "Pháp nới lỏng cai trị", "Kinh tế Đông Dương phát triển mạnh"],
            correctAnswer: 1,
            explanation: "Khủng hoảng 1929-1933 khiến Pháp tăng cường vơ vét, bóc lột thuộc địa, đồng thời mở chiến dịch khủng bố trắng đàn áp sau khởi nghĩa Yên Bái, làm mâu thuẫn dân tộc thêm gay gắt."
        },
        {
            question: "Đỉnh cao của phong trào cách mạng 1930-1931 là gì?",
            options: ["Khởi nghĩa Yên Bái", "Xô viết Nghệ - Tĩnh", "Phong trào Đông Dương Đại hội", "Khởi nghĩa Bắc Sơn"],
            correctAnswer: 1,
            explanation: "Từ tháng 9/1930, phong trào phát triển đến đỉnh cao với sự ra đời của các Xô viết ở Nghệ An và Hà Tĩnh - chính quyền cách mạng sơ khai của công nông."
        },
        {
            question: "Hội nghị Ban Chấp hành Trung ương lần thứ nhất (10/1930) họp ở đâu và quyết định đổi tên Đảng thành gì?",
            options: ["Hương Cảng (Trung Quốc); đổi thành Đảng Cộng sản Đông Dương", "Ma Cao; đổi thành Đảng Lao động Việt Nam", "Hà Nội; giữ nguyên tên Đảng Cộng sản Việt Nam", "Thượng Hải; đổi thành An Nam Cộng sản Đảng"],
            correctAnswer: 0,
            explanation: "Hội nghị Trung ương lần thứ nhất họp từ 14 đến 31/10/1930 tại Hương Cảng, quyết định đổi tên Đảng Cộng sản Việt Nam thành Đảng Cộng sản Đông Dương, cử Trần Phú làm Tổng Bí thư."
        },
        {
            question: "Luận cương chính trị tháng 10/1930 do ai soạn thảo?",
            options: ["Nguyễn Ái Quốc", "Trần Phú", "Lê Hồng Phong", "Hà Huy Tập"],
            correctAnswer: 1,
            explanation: "Luận cương chính trị của Đảng Cộng sản Đông Dương do Tổng Bí thư Trần Phú soạn thảo, được Hội nghị Trung ương tháng 10/1930 thông qua."
        },
        {
            question: "Hạn chế chủ yếu của Luận cương chính trị tháng 10/1930 là gì?",
            options: ["Không xác định được phương pháp cách mạng", "Không nêu được mâu thuẫn chủ yếu của xã hội thuộc địa, nặng về đấu tranh giai cấp, đánh giá không đúng khả năng cách mạng của tiểu tư sản, tư sản dân tộc", "Phủ nhận vai trò lãnh đạo của Đảng", "Không đề cập đến vấn đề ruộng đất"],
            correctAnswer: 1,
            explanation: "Luận cương không nêu được mâu thuẫn chủ yếu giữa dân tộc Việt Nam với đế quốc Pháp nên đặt nặng đấu tranh giai cấp; đánh giá không đúng vai trò cách mạng của tiểu tư sản, tư sản dân tộc, địa chủ vừa và nhỏ - do nhận thức chưa đầy đủ về thực tiễn thuộc địa và ảnh hưởng tả khuynh của Quốc tế Cộng sản."
        },
        {
            question: "Tổng Bí thư Trần Phú trước lúc hy sinh (6/9/1931) đã để lại lời nhắn nào?",
            options: ["'Hãy giữ vững chí khí chiến đấu!'", "'Không có gì quý hơn độc lập tự do'", "'Thà hy sinh tất cả chứ không chịu mất nước'", "'Đoàn kết, đoàn kết, đại đoàn kết'"],
            correctAnswer: 0,
            explanation: "Trước lúc hy sinh, Tổng Bí thư Trần Phú căn dặn đồng chí của mình: 'Hãy giữ vững chí khí chiến đấu!'."
        },
        {
            question: "Đại hội đại biểu lần thứ nhất của Đảng (3/1935) họp ở đâu?",
            options: ["Hương Cảng, Trung Quốc", "Ma Cao, Trung Quốc", "Hà Nội", "Cao Bằng"],
            correctAnswer: 1,
            explanation: "Đại hội I của Đảng Cộng sản Đông Dương họp tháng 3/1935 tại Ma Cao (Trung Quốc), đánh dấu sự phục hồi hệ thống tổ chức của Đảng, bầu Lê Hồng Phong làm Tổng Bí thư."
        },
        {
            question: "Đại hội VII Quốc tế Cộng sản (7/1935) xác định kẻ thù nguy hiểm trước mắt của nhân dân thế giới là gì?",
            options: ["Chủ nghĩa đế quốc nói chung", "Chủ nghĩa phát xít", "Chủ nghĩa thực dân cũ", "Chủ nghĩa tư bản độc quyền"],
            correctAnswer: 1,
            explanation: "Đại hội VII Quốc tế Cộng sản xác định kẻ thù nguy hiểm trước mắt là chủ nghĩa phát xít; nhiệm vụ trước mắt là chống phát xít, chống chiến tranh, bảo vệ dân chủ và hòa bình."
        },
        {
            question: "Hội nghị Ban Chấp hành Trung ương tháng 7/1936 chủ trương chuyển hình thức hoạt động như thế nào?",
            options: ["Chỉ hoạt động bí mật", "Kết hợp công khai, nửa công khai, hợp pháp, nửa hợp pháp với bí mật, bất hợp pháp", "Chỉ đấu tranh vũ trang", "Ngừng mọi hoạt động"],
            correctAnswer: 1,
            explanation: "Hội nghị tháng 7/1936 (họp tại Thượng Hải) chủ trương chuyển từ hình thức bí mật, không hợp pháp sang kết hợp công khai, nửa công khai, hợp pháp, nửa hợp pháp với bí mật, bất hợp pháp; lập Mặt trận nhân dân phản đế rộng rãi."
        },
        {
            question: "Nhiệm vụ trước mắt của cách mạng được xác định trong thời kỳ 1936-1939 là gì?",
            options: ["Đánh đổ đế quốc Pháp giành độc lập ngay", "Chống phát xít, chống chiến tranh đế quốc, chống phản động thuộc địa và tay sai, đòi tự do, dân chủ, cơm áo và hòa bình", "Cải cách ruộng đất triệt để", "Tổng khởi nghĩa giành chính quyền"],
            correctAnswer: 1,
            explanation: "Thời kỳ 1936-1939, nhiệm vụ trước mắt là chống phát xít, chống chiến tranh đế quốc, chống phản động thuộc địa và tay sai, đòi tự do, dân chủ, cơm áo và hòa bình."
        },
        {
            question: "Văn kiện 'Chung quanh vấn đề chiến sách mới' (10/1936) thể hiện nhận thức mới của Đảng về vấn đề gì?",
            options: ["Quan hệ giữa hai nhiệm vụ phản đế và điền địa - cần chọn kẻ thù chính, nguy hiểm nhất mà đánh", "Vấn đề xây dựng quân đội", "Vấn đề ngoại giao với Pháp", "Vấn đề phát triển kinh tế"],
            correctAnswer: 0,
            explanation: "Văn kiện nêu: 'Nếu phát triển cuộc tranh đấu chia đất mà ngăn trở cuộc đấu tranh phản đế thì phải lựa chọn vấn đề nào quan trọng hơn mà giải quyết trước' - bước đầu khắc phục hạn chế của Luận cương 10/1930."
        },
        {
            question: "Năm 1938, ai được bầu làm Tổng Bí thư của Đảng?",
            options: ["Hà Huy Tập", "Nguyễn Văn Cừ", "Trường Chinh", "Lê Duẩn"],
            correctAnswer: 1,
            explanation: "Năm 1938, đồng chí Nguyễn Văn Cừ được bầu làm Tổng Bí thư của Đảng."
        },
        {
            question: "Tác phẩm 'Vấn đề dân cày' (1938) do ai biên soạn?",
            options: ["Qua Ninh (Trường Chinh) và Vân Đình (Võ Nguyên Giáp)", "Hải Triều", "Nguyễn Ái Quốc", "Trần Phú và Lê Hồng Phong"],
            correctAnswer: 0,
            explanation: "Tác phẩm 'Vấn đề dân cày' (1938) do Qua Ninh (Trường Chinh) và Vân Đình (Võ Nguyên Giáp) biên soạn, tố cáo tội ác của đế quốc, phong kiến với nông dân."
        },
        {
            question: "Khi Chiến tranh thế giới thứ hai bùng nổ (9/1939), thực dân Pháp ở Đông Dương đã làm gì?",
            options: ["Trao trả độc lập cho Việt Nam", "Cấm tuyên truyền cộng sản, đặt Đảng Cộng sản Đông Dương ra ngoài vòng pháp luật, phát xít hóa bộ máy, tăng cường vơ vét", "Mở rộng quyền tự do dân chủ", "Rút quân về nước"],
            correctAnswer: 1,
            explanation: "Ngày 28/9/1939, Toàn quyền Đông Dương ra nghị định cấm tuyên truyền cộng sản, đặt Đảng Cộng sản Đông Dương ra ngoài vòng pháp luật, giải tán hội đoàn, phát xít hóa bộ máy thống trị."
        },
        {
            question: "Hội nghị Trung ương tháng 11/1939 đánh dấu sự chuyển hướng chỉ đạo chiến lược như thế nào?",
            options: ["Đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, lấy quyền lợi dân tộc làm tối cao, thành lập Mặt trận dân tộc thống nhất phản đế Đông Dương", "Tiếp tục đấu tranh đòi dân sinh dân chủ", "Tập trung cải cách ruộng đất", "Chủ trương đấu tranh nghị trường"],
            correctAnswer: 0,
            explanation: "Hội nghị Trung ương 11/1939 mở đầu sự chuyển hướng: lấy quyền lợi dân tộc làm tối cao, 'bước đường sinh tồn của các dân tộc Đông Dương không còn con đường nào khác hơn là con đường đánh đổ đế quốc Pháp', lập Mặt trận dân tộc thống nhất phản đế Đông Dương."
        },
        {
            question: "Ba sự kiện vũ trang nào cuối 1940 - đầu 1941 được coi là 'những tiếng súng báo hiệu cho cuộc khởi nghĩa toàn quốc'?",
            options: ["Khởi nghĩa Bắc Sơn (9/1940), khởi nghĩa Nam Kỳ (11/1940), binh biến Đô Lương (1/1941)", "Xô viết Nghệ Tĩnh, Yên Bái, Ba Tơ", "Bắc Sơn, Ba Tơ, Đồng khởi", "Nam Kỳ, Yên Thế, Thái Nguyên"],
            correctAnswer: 0,
            explanation: "Khởi nghĩa Bắc Sơn (9/1940), khởi nghĩa Nam Kỳ (11/1940) và binh biến Đô Lương (1/1941) là 'những tiếng súng báo hiệu cho cuộc khởi nghĩa toàn quốc, là bước đầu đấu tranh bằng võ lực'."
        },
        {
            question: "Nguyễn Ái Quốc về nước trực tiếp lãnh đạo cách mạng vào thời gian nào?",
            options: ["28/1/1941", "3/2/1930", "19/5/1941", "2/9/1945"],
            correctAnswer: 0,
            explanation: "Ngày 28/1/1941, sau 30 năm hoạt động ở nước ngoài, Nguyễn Ái Quốc về nước tại Pác Bó (Cao Bằng), trực tiếp lãnh đạo cách mạng."
        },
        {
            question: "Hội nghị Trung ương 8 (5/1941) xác định nhiệm vụ trung tâm của toàn Đảng, toàn dân là gì?",
            options: ["Cải cách ruộng đất", "Chuẩn bị khởi nghĩa vũ trang", "Phát triển kinh tế", "Đấu tranh ngoại giao"],
            correctAnswer: 1,
            explanation: "Hội nghị Trung ương 8 (5/1941) do Nguyễn Ái Quốc chủ trì xác định chuẩn bị khởi nghĩa vũ trang là nhiệm vụ trung tâm, với phương châm khởi nghĩa từng phần tiến tới Tổng khởi nghĩa."
        },
        {
            question: "Mặt trận Việt Minh (Việt Nam Độc lập Đồng minh) được thành lập theo quyết định của hội nghị nào?",
            options: ["Hội nghị Trung ương 6 (11/1939)", "Hội nghị Trung ương 8 (5/1941)", "Hội nghị toàn quốc của Đảng (8/1945)", "Hội nghị quân sự Bắc Kỳ (4/1945)"],
            correctAnswer: 1,
            explanation: "Hội nghị Trung ương 8 (5/1941) quyết định thành lập Mặt trận Việt Minh với khẩu hiệu: Đoàn kết toàn dân, chống Nhật, chống Pháp, tranh lại độc lập; tạm gác khẩu hiệu cách mạng ruộng đất."
        },
        {
            question: "Tại Hội nghị Trung ương 8 (5/1941), ai được bầu làm Tổng Bí thư?",
            options: ["Trường Chinh", "Nguyễn Văn Cừ", "Lê Hồng Phong", "Phạm Văn Đồng"],
            correctAnswer: 0,
            explanation: "Hội nghị Trung ương 8 (5/1941) bầu đồng chí Trường Chinh làm Tổng Bí thư."
        },
        {
            question: "Câu 'Trong lúc này quyền lợi của bộ phận, của giai cấp phải đặt dưới sự sinh tử, tồn vong của quốc gia, của dân tộc' thể hiện quan điểm gì?",
            options: ["Đề cao đấu tranh giai cấp", "Đặt nhiệm vụ giải phóng dân tộc lên trên hết, trước hết", "Coi nhẹ vấn đề dân tộc", "Ưu tiên cách mạng ruộng đất"],
            correctAnswer: 1,
            explanation: "Nghị quyết Hội nghị Trung ương 8 khẳng định dứt khoát chủ trương thay đổi chiến lược: đặt nhiệm vụ giải phóng dân tộc lên trên hết - nếu không đòi được độc lập tự do cho toàn dân tộc thì quyền lợi giai cấp 'đến vạn năm cũng không đòi lại được'."
        },
        {
            question: "Đề cương văn hóa Việt Nam (1943) xác định ba nguyên tắc vận động văn hóa là gì?",
            options: ["Dân tộc, khoa học, đại chúng", "Độc lập, tự do, hạnh phúc", "Đoàn kết, sáng tạo, hội nhập", "Chân, thiện, mỹ"],
            correctAnswer: 0,
            explanation: "Đề cương văn hóa Việt Nam năm 1943 xác định ba nguyên tắc: Dân tộc hóa, Khoa học hóa, Đại chúng hóa."
        },
        {
            question: "Đội Việt Nam Tuyên truyền Giải phóng quân được thành lập vào ngày nào?",
            options: ["22/12/1944", "19/8/1945", "15/5/1945", "7/5/1954"],
            correctAnswer: 0,
            explanation: "Ngày 22/12/1944, theo chỉ thị của Hồ Chí Minh, Đội Việt Nam Tuyên truyền Giải phóng quân được thành lập do Võ Nguyên Giáp phụ trách - tiền thân của Quân đội nhân dân Việt Nam."
        },
        {
            question: "Sau khi Nhật đảo chính Pháp (9/3/1945), Ban Thường vụ Trung ương Đảng ra chỉ thị nào?",
            options: ["'Kháng chiến kiến quốc'", "'Nhật - Pháp bắn nhau và hành động của chúng ta' (12/3/1945)", "'Sửa soạn khởi nghĩa'", "'Toàn dân kháng chiến'"],
            correctAnswer: 1,
            explanation: "Ngày 12/3/1945, Ban Thường vụ Trung ương Đảng ra chỉ thị 'Nhật - Pháp bắn nhau và hành động của chúng ta', xác định kẻ thù chính là phát xít Nhật, phát động cao trào kháng Nhật cứu nước."
        },
        {
            question: "Khẩu hiệu nào đã đáp ứng nguyện vọng cấp bách của nông dân trong cao trào kháng Nhật cứu nước năm 1945?",
            options: ["'Phá kho thóc, giải quyết nạn đói'", "'Người cày có ruộng'", "'Tấc đất tấc vàng'", "'Không một người lính cho phát xít'"],
            correctAnswer: 0,
            explanation: "Khẩu hiệu 'Phá kho thóc, giải quyết nạn đói' đã thổi bùng ngọn lửa đấu tranh của quần chúng, đưa hàng triệu nông dân tham gia cao trào kháng Nhật cứu nước."
        },
        {
            question: "Khu giải phóng Việt Bắc được thành lập vào thời gian nào?",
            options: ["4/6/1945", "15/5/1945", "16/4/1945", "13/8/1945"],
            correctAnswer: 0,
            explanation: "Ngày 4/6/1945, Khu giải phóng Việt Bắc được thành lập gồm Cao - Bắc - Lạng - Hà - Tuyên - Thái, trở thành căn cứ địa chính của cách mạng cả nước."
        },
        {
            question: "Hội nghị toàn quốc của Đảng tại Tân Trào (14-15/8/1945) đề ra ba nguyên tắc chỉ đạo khởi nghĩa nào?",
            options: ["Tập trung, thống nhất, kịp thời", "Nhanh chóng, bí mật, an toàn", "Toàn dân, toàn diện, lâu dài", "Chủ động, sáng tạo, linh hoạt"],
            correctAnswer: 0,
            explanation: "Hội nghị toàn quốc của Đảng (Tân Trào, 14-15/8/1945) phát động Tổng khởi nghĩa với nguyên tắc chỉ đạo: tập trung, thống nhất, kịp thời; đánh chiếm ngay những nơi chắc thắng, kết hợp quân sự và chính trị."
        },
        {
            question: "Đại hội Quốc dân Tân Trào (16/8/1945) đã quyết định những vấn đề gì?",
            options: ["Thông qua 10 chính sách của Việt Minh, lập Ủy ban giải phóng dân tộc do Hồ Chí Minh làm Chủ tịch, quyết định quốc kỳ, quốc ca", "Thành lập Chính phủ liên hiệp kháng chiến", "Thông qua Hiến pháp đầu tiên", "Quyết định ký Hiệp định sơ bộ"],
            correctAnswer: 0,
            explanation: "Đại hội Quốc dân Tân Trào (16/8/1945) với 60 đại biểu đã tán thành chủ trương Tổng khởi nghĩa, thông qua 10 chính sách của Việt Minh, lập Ủy ban giải phóng dân tộc (Chính phủ lâm thời) do Hồ Chí Minh làm Chủ tịch."
        },
        {
            question: "Vì sao nói Cách mạng Tháng Tám 1945 là cuộc cách mạng giải phóng dân tộc điển hình?",
            options: ["Vì đã hoàn thành triệt để cách mạng ruộng đất", "Vì tập trung hoàn thành nhiệm vụ hàng đầu là giải phóng dân tộc, lực lượng là toàn dân tộc, thành lập chính quyền nhà nước 'của chung toàn dân tộc'", "Vì có sự giúp đỡ của quân Đồng minh", "Vì diễn ra trong thời gian ngắn nhất"],
            correctAnswer: 1,
            explanation: "Cách mạng Tháng Tám là cách mạng giải phóng dân tộc điển hình vì: tập trung hoàn thành nhiệm vụ hàng đầu là giải phóng dân tộc; lực lượng là toàn dân tộc đoàn kết trong Mặt trận Việt Minh; thành lập chính quyền nhà nước 'của chung toàn dân tộc'."
        },
        {
            question: "Một trong những bài học kinh nghiệm lớn của Cách mạng Tháng Tám 1945 là gì?",
            options: ["Chỉ dựa vào lực lượng quân sự", "Giương cao ngọn cờ giải phóng dân tộc, giải quyết đúng đắn quan hệ giữa hai nhiệm vụ độc lập dân tộc và cách mạng ruộng đất", "Chờ đợi sự giúp đỡ từ bên ngoài", "Chỉ đấu tranh ngoại giao"],
            correctAnswer: 1,
            explanation: "Bài học hàng đầu là giương cao ngọn cờ giải phóng dân tộc, giải quyết đúng đắn mối quan hệ giữa nhiệm vụ độc lập dân tộc và cách mạng ruộng đất; cùng với bài học về đoàn kết toàn dân, bạo lực cách mạng và xây dựng Đảng."
        }
    ],

    // ============ CHƯƠNG 4: KHÁNG CHIẾN CHỐNG PHÁP 1945-1954 ============
    4: [
        {
            question: "Tình thế đất nước sau Cách mạng Tháng Tám 1945 được ví như thế nào?",
            options: ["'Nước sôi lửa bỏng'", "'Ngàn cân treo sợi tóc'", "'Trứng chọi đá'", "'Dầu sôi lửa bỏng'"],
            correctAnswer: 1,
            explanation: "Vận mệnh đất nước sau Cách mạng Tháng Tám như 'ngàn cân treo sợi tóc': giặc đói (2 triệu người chết đói), giặc dốt (95% dân mù chữ), giặc ngoại xâm cùng lúc bủa vây."
        },
        {
            question: "Sau ngày 2/9/1945, quân đội những nước nào kéo vào Việt Nam?",
            options: ["20 vạn quân Trung Hoa Dân quốc vào miền Bắc; 2 vạn liên quân Anh - Ấn vào miền Nam; hơn 6 vạn quân Nhật chờ giải giáp; Pháp quay lại xâm lược", "Chỉ có quân Pháp", "Quân Mỹ và quân Anh", "Quân Liên Xô và Trung Quốc"],
            correctAnswer: 0,
            explanation: "Theo thỏa thuận Đồng minh, lấy vĩ tuyến 16 làm ranh giới: 20 vạn quân Trung Hoa Dân quốc (kéo theo Việt Quốc, Việt Cách) vào miền Bắc, 2 vạn liên quân Anh - Ấn vào miền Nam, cùng hơn 6 vạn quân Nhật; thực dân Pháp núp bóng quân Anh quay lại xâm lược."
        },
        {
            question: "Phiên họp đầu tiên của Chính phủ lâm thời (3/9/1945) xác định các nhiệm vụ lớn trước mắt là gì?",
            options: ["Diệt giặc đói, diệt giặc dốt, diệt giặc ngoại xâm", "Xây dựng kinh tế, quốc phòng", "Cải cách ruộng đất, xóa bỏ phong kiến", "Ngoại giao, quân sự, kinh tế"],
            correctAnswer: 0,
            explanation: "Ngày 3/9/1945, Chính phủ lâm thời họp phiên đầu tiên xác định ba nhiệm vụ lớn: diệt giặc đói, diệt giặc dốt, diệt giặc ngoại xâm."
        },
        {
            question: "Chỉ thị 'Kháng chiến kiến quốc' (25/11/1945) xác định kẻ thù chính của cách mạng Việt Nam là ai?",
            options: ["Quân Trung Hoa Dân quốc", "Thực dân Pháp xâm lược", "Phát xít Nhật", "Đế quốc Mỹ"],
            correctAnswer: 1,
            explanation: "Chỉ thị 'Kháng chiến kiến quốc' xác định kẻ thù chính là thực dân Pháp xâm lược, với khẩu hiệu 'Dân tộc trên hết, Tổ quốc trên hết'."
        },
        {
            question: "Biện pháp chống giặc đói mang tính lâu dài, cơ bản nhất là gì?",
            options: ["Lập hũ gạo tiết kiệm", "Tăng gia sản xuất, thực hành tiết kiệm", "Tổ chức 'Tuần lễ vàng'", "Nhập khẩu lương thực"],
            correctAnswer: 1,
            explanation: "Cùng với hũ gạo tiết kiệm, 'Tuần lễ vàng', Quỹ Độc lập..., biện pháp cơ bản lâu dài là tăng gia sản xuất, thực hành tiết kiệm; kết quả đầu năm 1946 nạn đói cơ bản được đẩy lùi."
        },
        {
            question: "Phong trào chống giặc dốt sau Cách mạng Tháng Tám được thực hiện qua tổ chức nào?",
            options: ["Bình dân học vụ", "Hội Truyền bá quốc ngữ", "Đông Kinh Nghĩa Thục", "Hội Khuyến học"],
            correctAnswer: 0,
            explanation: "Ngày 8/9/1945, Chủ tịch Hồ Chí Minh ký sắc lệnh lập Nha Bình dân học vụ; cuối năm 1946 đã có 2,5 triệu người biết đọc, biết viết chữ quốc ngữ."
        },
        {
            question: "Cuộc Tổng tuyển cử đầu tiên bầu Quốc hội của nước Việt Nam Dân chủ Cộng hòa diễn ra ngày nào?",
            options: ["2/9/1945", "6/1/1946", "9/11/1946", "19/12/1946"],
            correctAnswer: 1,
            explanation: "Ngày 6/1/1946, nhân dân cả nước đi bầu cử Quốc hội khóa I, bầu ra 333 đại biểu - thắng lợi to lớn củng cố tính hợp pháp của chính quyền cách mạng."
        },
        {
            question: "Bản Hiến pháp đầu tiên của nước Việt Nam Dân chủ Cộng hòa được Quốc hội thông qua khi nào?",
            options: ["Ngày 9/11/1946 tại kỳ họp thứ 2 Quốc hội khóa I", "Ngày 2/9/1945", "Ngày 6/1/1946", "Ngày 19/12/1946"],
            correctAnswer: 0,
            explanation: "Tại kỳ họp thứ 2 Quốc hội khóa I (9/11/1946), bản Hiến pháp đầu tiên của nước Việt Nam Dân chủ Cộng hòa được thông qua."
        },
        {
            question: "Thực dân Pháp nổ súng đánh chiếm Sài Gòn - Gia Định, mở đầu cuộc xâm lược lần thứ hai vào thời gian nào?",
            options: ["Đêm 22 rạng 23/9/1945", "19/12/1946", "2/9/1945", "6/3/1946"],
            correctAnswer: 0,
            explanation: "Đêm 22 rạng sáng 23/9/1945, quân Pháp nổ súng đánh chiếm Sài Gòn - Gia Định, nhân dân Nam Bộ với tinh thần 'thà chết tự do còn hơn sống nô lệ' đứng lên kháng chiến - Nam Bộ được tặng danh hiệu 'Thành đồng Tổ quốc'."
        },
        {
            question: "Ngày 11/11/1945, Đảng Cộng sản Đông Dương tuyên bố điều gì để tránh mũi nhọn tấn công của kẻ thù?",
            options: ["Tuyên bố 'tự giải tán', rút vào hoạt động bí mật", "Đổi tên thành Đảng Lao động Việt Nam", "Hợp nhất với Việt Quốc, Việt Cách", "Gia nhập Quốc tế Cộng sản"],
            correctAnswer: 0,
            explanation: "Ngày 11/11/1945, Đảng tuyên bố 'tự giải tán' nhưng thực chất rút vào hoạt động bí mật, chỉ để lại 'Hội nghiên cứu chủ nghĩa Mác ở Đông Dương' hoạt động công khai."
        },
        {
            question: "Nội dung chính của Hiệp định sơ bộ 6/3/1946 là gì?",
            options: ["Pháp công nhận Việt Nam là quốc gia độc lập hoàn toàn", "Pháp công nhận Việt Nam là quốc gia tự do trong khối Liên hiệp Pháp; Việt Nam đồng ý cho Pháp ra Bắc thay quân Tưởng, rút dần trong 5 năm", "Việt Nam nhượng cho Pháp Nam Bộ", "Hai bên ngừng bắn vô điều kiện"],
            correctAnswer: 1,
            explanation: "Hiệp định sơ bộ 6/3/1946: Pháp công nhận Việt Nam là quốc gia tự do, có chính phủ, nghị viện, tài chính và quân đội riêng trong khối Liên hiệp Pháp; ta đồng ý cho Pháp ra Bắc thay quân Tưởng giải giáp quân Nhật, rút dần trong 5 năm."
        },
        {
            question: "Sau khi đàm phán ở Fontainebleau thất bại, Chủ tịch Hồ Chí Minh đã ký với Pháp văn bản nào để kéo dài thời gian hòa hoãn?",
            options: ["Hiệp định sơ bộ", "Tạm ước 14/9/1946", "Hiệp định Genève", "Hiệp ước Hoa - Pháp"],
            correctAnswer: 1,
            explanation: "Ngày 14/9/1946, Chủ tịch Hồ Chí Minh ký với Pháp bản Tạm ước, tiếp tục nhân nhượng một số quyền lợi kinh tế - văn hóa để có thêm thời gian chuẩn bị kháng chiến."
        },
        {
            question: "Đường lối kháng chiến chống Pháp của Đảng được thể hiện cô đọng qua phương châm nào?",
            options: ["Toàn dân, toàn diện, lâu dài và dựa vào sức mình là chính", "Đánh nhanh, thắng nhanh", "Phòng ngự, cầm cự, tổng phản công", "Vừa đánh vừa đàm"],
            correctAnswer: 0,
            explanation: "Đường lối kháng chiến là: kháng chiến toàn dân, toàn diện, lâu dài và dựa vào sức mình là chính - thể hiện trong Lời kêu gọi toàn quốc kháng chiến, chỉ thị Toàn dân kháng chiến và tác phẩm 'Kháng chiến nhất định thắng lợi'."
        },
        {
            question: "Khẩu hiệu 'Mỗi người dân là một chiến sĩ, mỗi làng xã là một pháo đài, mỗi đường phố là một mặt trận' thể hiện nội dung nào của đường lối kháng chiến?",
            options: ["Kháng chiến toàn diện", "Kháng chiến toàn dân", "Kháng chiến lâu dài", "Dựa vào sức mình là chính"],
            correctAnswer: 1,
            explanation: "Đây là nội dung kháng chiến toàn dân: đem toàn bộ sức dân, tài dân, lực dân vào cuộc kháng chiến, với quân đội nhân dân làm nòng cốt."
        },
        {
            question: "Chiến dịch Việt Bắc Thu Đông 1947 có ý nghĩa gì?",
            options: ["Giành thế chủ động chiến lược trên chiến trường chính", "Đánh bại âm mưu 'đánh nhanh, thắng nhanh' của Pháp, bảo toàn cơ quan đầu não và căn cứ địa kháng chiến", "Buộc Pháp ký Hiệp định Genève", "Mở thông biên giới Việt - Trung"],
            correctAnswer: 1,
            explanation: "Sau 75 ngày đêm (kết thúc 21/12/1947), ta đánh bại cuộc tấn công của 15.000 quân Pháp, bảo toàn cơ quan đầu não, làm phá sản âm mưu 'đánh nhanh, thắng nhanh', buộc Pháp chuyển sang đánh lâu dài."
        },
        {
            question: "Trong lễ phong tướng ngày 20/1/1948, ai được phong hàm Đại tướng đầu tiên của Quân đội nhân dân Việt Nam?",
            options: ["Nguyễn Bình", "Võ Nguyên Giáp", "Văn Tiến Dũng", "Nguyễn Sơn"],
            correctAnswer: 1,
            explanation: "Ngày 20/1/1948, đồng chí Võ Nguyên Giáp được phong hàm Đại tướng - Đại tướng đầu tiên của Quân đội nhân dân Việt Nam; Nguyễn Bình được phong Trung tướng cùng 9 Thiếu tướng."
        },
        {
            question: "Chiến dịch Biên giới Thu Đông 1950 có ý nghĩa như thế nào?",
            options: ["Là chiến dịch phòng ngự lớn nhất", "Là chiến dịch tiến công quy mô lớn đầu tiên ta chủ động mở, giành thế chủ động chiến lược trên chiến trường chính Bắc Bộ", "Kết thúc chiến tranh", "Giải phóng đồng bằng Bắc Bộ"],
            correctAnswer: 1,
            explanation: "Chiến dịch Biên giới Thu Đông 1950 là chiến dịch quân sự lớn đầu tiên ta chủ động tiến công, khai thông biên giới Việt - Trung, xoay chuyển cục diện, giành thế chủ động chiến lược trên chiến trường chính."
        },
        {
            question: "Đại hội II của Đảng (2/1951) họp ở đâu?",
            options: ["Hà Nội", "Chiêm Hóa, Tuyên Quang", "Tân Trào, Tuyên Quang", "Pác Bó, Cao Bằng"],
            correctAnswer: 1,
            explanation: "Đại hội II họp từ 11-19/2/1951 tại xã Vinh Quang, huyện Chiêm Hóa, tỉnh Tuyên Quang với 158 đại biểu chính thức, đại diện cho hơn 766.000 đảng viên."
        },
        {
            question: "Tại Đại hội II (2/1951), ai được bầu làm Chủ tịch Đảng và ai làm Tổng Bí thư?",
            options: ["Hồ Chí Minh làm Chủ tịch Đảng; Trường Chinh làm Tổng Bí thư", "Hồ Chí Minh làm Tổng Bí thư; Trường Chinh làm Chủ tịch", "Tôn Đức Thắng làm Chủ tịch; Lê Duẩn làm Tổng Bí thư", "Trường Chinh làm Chủ tịch; Phạm Văn Đồng làm Tổng Bí thư"],
            correctAnswer: 0,
            explanation: "Đại hội II bầu Hồ Chí Minh làm Chủ tịch Đảng và Trường Chinh làm Tổng Bí thư."
        },
        {
            question: "Chính cương Đảng Lao động Việt Nam (1951) xác định tính chất của xã hội Việt Nam lúc đó là gì?",
            options: ["Thuộc địa nửa phong kiến", "Dân chủ nhân dân, một phần thuộc địa và nửa phong kiến", "Tư bản chủ nghĩa sơ khai", "Xã hội chủ nghĩa"],
            correctAnswer: 1,
            explanation: "Chính cương xác định xã hội Việt Nam có ba tính chất: dân chủ nhân dân, một phần thuộc địa và nửa phong kiến."
        },
        {
            question: "Theo Chính cương Đảng Lao động Việt Nam (1951), nền tảng của lực lượng cách mạng (nhân dân) gồm những giai cấp nào?",
            options: ["Công nhân, nông dân, tiểu tư sản và tư sản dân tộc; nền tảng là công - nông và lao động trí thức", "Chỉ có công nhân và nông dân", "Toàn thể người Việt Nam", "Công nhân, địa chủ và tư sản"],
            correctAnswer: 0,
            explanation: "Lực lượng gồm công nhân, nông dân, tiểu tư sản, tư sản dân tộc và thân sĩ yêu nước tiến bộ; nền tảng là giai cấp công nhân, nông dân và lao động trí thức, do giai cấp công nhân lãnh đạo."
        },
        {
            question: "Kế hoạch Navarre (7/1953) của Pháp - Mỹ có mục tiêu gì?",
            options: ["Rút quân khỏi Đông Dương trong danh dự", "'Chuyển bại thành thắng' trong vòng 18 tháng, tập trung binh lực quyết chiến với chủ lực ta", "Kéo dài chiến tranh thêm 10 năm", "Chia cắt lâu dài Việt Nam"],
            correctAnswer: 1,
            explanation: "Tướng Henri Navarre đề ra kế hoạch quân sự với hy vọng 'chuyển bại thành thắng' trong 18 tháng, tập trung binh lực thành 'quả đấm thép', sau đó xây dựng Điện Biên Phủ thành 'pháo đài bất khả xâm phạm'."
        },
        {
            question: "Phương châm tác chiến trong Cuộc tiến công chiến lược Đông Xuân 1953-1954 của ta là gì?",
            options: ["Tiêu diệt sinh lực địch, bồi dưỡng lực lượng ta; giữ vững thế chủ động, buộc địch phải phân tán lực lượng", "Đánh nhanh, thắng nhanh", "Phòng ngự tích cực", "Chỉ đánh du kích"],
            correctAnswer: 0,
            explanation: "Nghị quyết Bộ Chính trị (9/1953) xác định: tiêu diệt sinh lực địch, bồi dưỡng lực lượng ta; giữ vững thế chủ động, buộc địch phải phân tán lực lượng đối phó."
        },
        {
            question: "Trong chiến dịch Điện Biên Phủ, ai là Tư lệnh kiêm Bí thư Đảng ủy chiến dịch với quyền 'tướng quân tại ngoại'?",
            options: ["Hoàng Văn Thái", "Võ Nguyên Giáp", "Văn Tiến Dũng", "Nguyễn Chí Thanh"],
            correctAnswer: 1,
            explanation: "Đại tướng Võ Nguyên Giáp là Tư lệnh kiêm Bí thư Đảng ủy chiến dịch Điện Biên Phủ, được Chủ tịch Hồ Chí Minh trao quyền 'tướng quân tại ngoại'."
        },
        {
            question: "Chiến thắng Điện Biên Phủ (7/5/1954) được đánh giá như thế nào?",
            options: ["'Lừng lẫy năm châu, chấn động địa cầu'", "Chiến thắng đầu tiên của quân đội ta", "Chỉ có ý nghĩa trong nước", "Chiến thắng mang tính phòng ngự"],
            correctAnswer: 0,
            explanation: "Chiến thắng Điện Biên Phủ 'lừng lẫy năm châu, chấn động địa cầu', đè bẹp ý chí xâm lược của Pháp, trực tiếp dẫn đến việc ký Hiệp định Genève, cổ vũ mạnh mẽ phong trào giải phóng dân tộc thế giới."
        },
        {
            question: "Nội dung Tuyên bố chung của Hội nghị Genève (21/7/1954) là gì?",
            options: ["Cam kết tôn trọng các quyền dân tộc cơ bản của ba nước Đông Dương, không can thiệp công việc nội bộ, chấm dứt chiến tranh lập lại hòa bình", "Chia Việt Nam thành hai quốc gia vĩnh viễn", "Đưa quân Liên Hợp Quốc vào Đông Dương", "Duy trì quân Pháp ở miền Nam vô thời hạn"],
            correctAnswer: 0,
            explanation: "Tuyên bố chung Hội nghị Genève cam kết tôn trọng độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của ba nước Đông Dương, không can thiệp vào công việc nội bộ, chấm dứt chiến tranh lập lại hòa bình (Mỹ không ký nhưng tuyên bố tôn trọng)."
        },
        {
            question: "Một kinh nghiệm lớn của Đảng trong lãnh đạo kháng chiến chống Pháp là gì?",
            options: ["Kết hợp chặt chẽ, giải quyết đúng đắn mối quan hệ giữa hai nhiệm vụ vừa kháng chiến vừa kiến quốc", "Chỉ tập trung vào quân sự", "Dựa hoàn toàn vào viện trợ quốc tế", "Tránh mọi hình thức đàm phán"],
            correctAnswer: 0,
            explanation: "Kinh nghiệm lớn: đề ra đường lối đúng đắn ngay từ đầu; kết hợp vừa kháng chiến vừa kiến quốc; xây dựng lực lượng vũ trang ba thứ quân; coi trọng xây dựng, chỉnh đốn Đảng."
        }
    ],

    // ============ CHƯƠNG 5: KHÁNG CHIẾN CHỐNG MỸ 1954-1975 ============
    5: [
        {
            question: "Sau Hiệp định Genève 1954, đặc điểm lớn nhất của cách mạng Việt Nam là gì?",
            options: ["Cả nước đi lên chủ nghĩa xã hội", "Đất nước tạm chia làm hai miền, một Đảng lãnh đạo đồng thời hai nhiệm vụ chiến lược ở hai miền", "Cả nước tập trung khôi phục kinh tế", "Tiếp tục kháng chiến chống Pháp"],
            correctAnswer: 1,
            explanation: "Đất nước tạm thời chia làm hai miền với hai chế độ chính trị khác nhau; một Đảng lãnh đạo đồng thời hai chiến lược cách mạng: cách mạng XHCN ở miền Bắc và cách mạng dân tộc dân chủ nhân dân ở miền Nam."
        },
        {
            question: "Thủ đô Hà Nội được giải phóng vào ngày nào?",
            options: ["10/10/1954", "7/5/1954", "21/7/1954", "1/1/1955"],
            correctAnswer: 0,
            explanation: "Ngày 10/10/1954, bộ đội ta tiến vào tiếp quản Thủ đô Hà Nội sau 9 năm kháng chiến."
        },
        {
            question: "Đến tháng 7/1956, kết quả lớn nhất của cải cách ruộng đất ở miền Bắc là gì?",
            options: ["Hoàn thành hợp tác hóa nông nghiệp", "Xóa bỏ hoàn toàn chế độ chiếm hữu ruộng đất phong kiến, chia 810.000 ha ruộng đất cho hơn 2 triệu hộ nông dân", "Xây dựng các nông trường quốc doanh", "Cơ giới hóa nông nghiệp"],
            correctAnswer: 1,
            explanation: "Đến 7/1956, chế độ chiếm hữu ruộng đất phong kiến ở miền Bắc bị xóa bỏ hoàn toàn; hơn 9 triệu người trong 2 triệu hộ được chia 810.000 ha ruộng đất - dù quá trình thực hiện có sai lầm phải sửa sai."
        },
        {
            question: "Ai là Bí thư Xứ ủy Nam Bộ đã dự thảo 'Đề cương đường lối cách mạng miền Nam Việt Nam' (1956)?",
            options: ["Lê Duẩn", "Nguyễn Văn Linh", "Phạm Hùng", "Võ Văn Kiệt"],
            correctAnswer: 0,
            explanation: "Đồng chí Lê Duẩn - Bí thư Xứ ủy Nam Bộ - dự thảo 'Đề cương đường lối cách mạng miền Nam Việt Nam', khẳng định con đường tiến lên của cách mạng miền Nam."
        },
        {
            question: "Nghị quyết Hội nghị Trung ương 15 (1/1959) xác định phương pháp cách mạng miền Nam là gì?",
            options: ["Chỉ đấu tranh chính trị hòa bình", "Sử dụng bạo lực cách mạng với hai lực lượng chính trị và vũ trang, khởi nghĩa giành chính quyền về tay nhân dân", "Chờ tổng tuyển cử thống nhất", "Đấu tranh ngoại giao là chủ yếu"],
            correctAnswer: 1,
            explanation: "Nghị quyết 15 xác định: con đường phát triển cơ bản của cách mạng miền Nam là khởi nghĩa giành chính quyền, sử dụng bạo lực cách mạng với hai lực lượng chính trị và vũ trang, kết hợp đấu tranh chính trị với quân sự - mở đường cho phong trào Đồng khởi."
        },
        {
            question: "Chính quyền Ngô Đình Diệm ban hành Luật 10/59 với nội dung gì?",
            options: ["Cải cách điền địa", "Lê máy chém khắp miền Nam, lập tòa án quân sự đặc biệt, đặt cộng sản ngoài vòng pháp luật", "Tự do báo chí", "Tổng tuyển cử thống nhất đất nước"],
            correctAnswer: 1,
            explanation: "Tháng 3/1959, Diệm tuyên bố 'đặt miền Nam trong tình trạng chiến tranh', ban hành Luật 10/59 lập tòa án quân sự đặc biệt, lê máy chém khắp miền Nam, khủng bố dã man những người yêu nước."
        },
        {
            question: "Đường vận tải chiến lược 559 (đường Trường Sơn - đường mòn Hồ Chí Minh) được mở vào năm nào?",
            options: ["1954", "1959", "1965", "1968"],
            correctAnswer: 1,
            explanation: "Tháng 5/1959, Đoàn 559 được thành lập, mở đường vận tải chiến lược Trường Sơn chi viện cho miền Nam; cùng năm có Đoàn 759 mở đường Hồ Chí Minh trên biển."
        },
        {
            question: "Mặt trận Dân tộc Giải phóng miền Nam Việt Nam được thành lập khi nào, do ai làm Chủ tịch?",
            options: ["20/12/1960 tại Tân Lập - Tây Ninh, do Luật sư Nguyễn Hữu Thọ làm Chủ tịch", "19/5/1941 tại Cao Bằng, do Hồ Chí Minh làm Chủ tịch", "2/9/1945 tại Hà Nội, do Tôn Đức Thắng làm Chủ tịch", "27/1/1973 tại Paris, do Nguyễn Thị Bình làm Chủ tịch"],
            correctAnswer: 0,
            explanation: "Ngày 20/12/1960 tại Tân Lập (Tây Ninh), Mặt trận Dân tộc Giải phóng miền Nam Việt Nam ra đời do Luật sư Nguyễn Hữu Thọ làm Chủ tịch."
        },
        {
            question: "Đại hội III của Đảng (9/1960) xác định vai trò của cách mạng miền Nam như thế nào?",
            options: ["Quyết định toàn bộ sự phát triển của cách mạng cả nước", "Quyết định trực tiếp đối với sự nghiệp giải phóng miền Nam, thống nhất nước nhà", "Là hậu phương lớn của cả nước", "Chỉ mang tính hỗ trợ"],
            correctAnswer: 1,
            explanation: "Đại hội III xác định: cách mạng XHCN ở miền Bắc giữ vai trò quyết định nhất đối với toàn bộ cách mạng Việt Nam; cách mạng miền Nam giữ vai trò quyết định trực tiếp đối với sự nghiệp giải phóng miền Nam, thống nhất nước nhà."
        },
        {
            question: "Đại hội III của Đảng xác định nhiệm vụ trung tâm trong suốt thời kỳ quá độ lên CNXH ở miền Bắc là gì?",
            options: ["Cải cách ruộng đất", "Công nghiệp hóa xã hội chủ nghĩa", "Hợp tác hóa nông nghiệp", "Phát triển thương nghiệp"],
            correctAnswer: 1,
            explanation: "Đại hội III xác định công nghiệp hóa xã hội chủ nghĩa là nhiệm vụ trung tâm trong suốt thời kỳ quá độ ở miền Bắc."
        },
        {
            question: "Chiến lược 'Chiến tranh đặc biệt' của Mỹ (1961-1965) dựa trên các trụ cột nào?",
            options: ["Quân Mỹ trực tiếp tham chiến", "Ngụy quân, ngụy quyền, ấp chiến lược (cùng chiến thuật trực thăng vận, thiết xa vận)", "Không quân chiến lược B-52", "Quân đội các nước đồng minh của Mỹ"],
            correctAnswer: 1,
            explanation: "'Chiến tranh đặc biệt' thực hiện qua các kế hoạch Staley-Taylor, Johnson-McNamara với ba trụ cột: ngụy quân, ngụy quyền và ấp chiến lược - đến đầu 1965 cả ba đều lung lay tận gốc, chiến lược phá sản."
        },
        {
            question: "Chiến thắng nào (2/1/1963) chứng minh quân dân miền Nam có khả năng đánh bại chiến thuật 'trực thăng vận, thiết xa vận' của Mỹ - ngụy?",
            options: ["Chiến thắng Ấp Bắc (Mỹ Tho)", "Chiến thắng Bình Giã", "Chiến thắng Vạn Tường", "Chiến thắng Đồng Xoài"],
            correctAnswer: 0,
            explanation: "Chiến thắng Ấp Bắc (Mỹ Tho) ngày 2/1/1963 với tinh thần 'Một tấc không đi, một ly không rời' chứng minh khả năng đánh bại các chiến thuật tân kỳ của địch."
        },
        {
            question: "Mỹ chuyển sang chiến lược 'Chiến tranh cục bộ' từ đầu 1965 với đặc điểm gì?",
            options: ["Chỉ dùng quân đội Sài Gòn", "Đưa quân Mỹ và quân đồng minh (Hàn Quốc, Úc, Thái Lan...) trực tiếp tham chiến ở miền Nam, mở rộng chiến tranh phá hoại miền Bắc", "Chỉ dùng không quân", "Rút dần quân viễn chinh"],
            correctAnswer: 1,
            explanation: "Khi 'Chiến tranh đặc biệt' có nguy cơ thất bại hoàn toàn, Mỹ đưa quân viễn chinh và quân đồng minh trực tiếp tham chiến (8/3/1965 quân Mỹ đổ bộ Đà Nẵng), đồng thời mở rộng chiến tranh phá hoại miền Bắc."
        },
        {
            question: "Mỹ dựng lên 'sự kiện Vịnh Bắc Bộ' (5/8/1964) nhằm mục đích gì?",
            options: ["Lấy cớ dùng không quân, hải quân đánh phá miền Bắc, ngăn chặn chi viện cho miền Nam", "Đàm phán với miền Bắc", "Rút quân khỏi miền Nam", "Phong tỏa cảng Hải Phòng"],
            correctAnswer: 0,
            explanation: "Mỹ dựng lên 'sự kiện Vịnh Bắc Bộ' lấy cớ dùng không quân, hải quân đánh phá miền Bắc với ý đồ 'đưa miền Bắc trở về thời kỳ đồ đá', ngăn chặn chi viện Nam - Bắc."
        },
        {
            question: "Các Hội nghị Trung ương lần thứ 11 (3/1965) và 12 (12/1965) đã phát động điều gì?",
            options: ["Cải cách ruộng đất đợt hai", "Cuộc kháng chiến chống Mỹ, cứu nước trên phạm vi toàn quốc với quyết tâm 'đánh thắng giặc Mỹ xâm lược'", "Phong trào hợp tác hóa", "Tổng tiến công Tết Mậu Thân"],
            correctAnswer: 1,
            explanation: "Hội nghị Trung ương 11 và 12 năm 1965 phát động cuộc kháng chiến chống Mỹ cứu nước trên toàn quốc: giữ vững và phát triển thế tiến công, đánh lâu dài, dựa vào sức mình là chính, càng đánh càng mạnh."
        },
        {
            question: "Phong trào 'Ba sẵn sàng' trong thời kỳ chống Mỹ là của lực lượng nào?",
            options: ["Phụ nữ", "Thanh niên", "Nông dân", "Công nhân"],
            correctAnswer: 1,
            explanation: "'Ba sẵn sàng' là phong trào của thanh niên miền Bắc; phụ nữ có phong trào 'Ba đảm đang' - đảm nhiệm sản xuất công tác, gia đình và phục vụ chiến đấu."
        },
        {
            question: "Khẩu hiệu nào thể hiện tinh thần chi viện của miền Bắc cho tiền tuyến miền Nam?",
            options: ["'Thóc không thiếu một cân, quân không thiếu một người'", "'Tất cả cho tiền tuyến, tất cả để chiến thắng'", "'Xe chưa qua, nhà không tiếc'", "Cả ba khẩu hiệu trên đều thể hiện tinh thần đó"],
            correctAnswer: 3,
            explanation: "Miền Bắc dốc sức chi viện miền Nam với các khẩu hiệu: 'Thóc không thiếu một cân, quân không thiếu một người', 'Xe chưa qua, nhà không tiếc', 'Tất cả cho tiền tuyến, tất cả để chiến thắng'."
        },
        {
            question: "Cuộc Tổng tiến công và nổi dậy Tết Mậu Thân 1968 có ý nghĩa gì?",
            options: ["Giải phóng hoàn toàn miền Nam", "Làm phá sản chiến lược 'Chiến tranh cục bộ', buộc Mỹ xuống thang chiến tranh và ngồi vào bàn đàm phán Paris", "Buộc Mỹ rút hết quân ngay lập tức", "Giải phóng Tây Nguyên"],
            correctAnswer: 1,
            explanation: "Tết Mậu Thân 1968 giáng đòn quyết định làm phá sản 'Chiến tranh cục bộ', làm lung lay ý chí xâm lược của Mỹ, buộc Mỹ chấm dứt ném bom miền Bắc không điều kiện (1/11/1968) và chấp nhận đàm phán tại Paris (từ 13/5/1968)."
        },
        {
            question: "Chủ tịch Hồ Chí Minh qua đời vào ngày nào?",
            options: ["2/9/1969", "19/5/1969", "2/9/1970", "3/2/1969"],
            correctAnswer: 0,
            explanation: "Chủ tịch Hồ Chí Minh qua đời ngày 2/9/1969 - tổn thất vô cùng lớn của cách mạng Việt Nam; Quốc hội khóa III sau đó bầu đồng chí Tôn Đức Thắng làm Chủ tịch nước."
        },
        {
            question: "Chiến lược 'Việt Nam hóa chiến tranh' của Nixon có nội dung cốt lõi là gì?",
            options: ["Đưa thêm quân Mỹ vào miền Nam", "'Dùng người Việt Nam đánh người Việt Nam', củng cố ngụy quân ngụy quyền, rút dần quân Mỹ", "Chấm dứt chiến tranh ngay lập tức", "Chỉ dùng hải quân phong tỏa"],
            correctAnswer: 1,
            explanation: "Theo 'Học thuyết Nixon', chiến lược 'Việt Nam hóa chiến tranh' thực chất là 'dùng người Việt Nam đánh người Việt Nam': ra sức củng cố ngụy quyền, xây dựng ngụy quân đông và hiện đại trong khi rút dần quân Mỹ."
        },
        {
            question: "Trận 'Điện Biên Phủ trên không' (12 ngày đêm cuối 1972) quân dân miền Bắc đạt kết quả gì?",
            options: ["Bắn rơi 84 máy bay, trong đó có 34 chiếc B-52, bắt sống 43 giặc lái, đập tan cuộc tập kích chiến lược Linebacker II", "Bắn chìm toàn bộ hạm đội 7", "Giải phóng Quảng Trị", "Buộc Mỹ đưa quân trở lại"],
            correctAnswer: 0,
            explanation: "Trong 12 ngày đêm cuối 1972, quân dân miền Bắc bắn rơi 84 máy bay (34 B-52, 5 F-111A), bắt 43 giặc lái, đập tan cuộc tập kích Linebacker II - thắng lợi buộc Mỹ phải ký Hiệp định Paris."
        },
        {
            question: "Hiệp định Paris về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam được ký ngày nào?",
            options: ["27/1/1973", "21/7/1954", "30/4/1975", "13/5/1968"],
            correctAnswer: 0,
            explanation: "Ngày 27/1/1973, Hiệp định Paris được ký kết: Mỹ cam kết tôn trọng độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam, rút hết quân về nước."
        },
        {
            question: "Hội nghị Trung ương 21 khóa III (7/1973) xác định con đường của cách mạng miền Nam sau Hiệp định Paris là gì?",
            options: ["Đấu tranh nghị trường", "Con đường bạo lực cách mạng, tích cực phản công, chuẩn bị tiến lên hoàn toàn giải phóng miền Nam", "Hòa hợp với chính quyền Sài Gòn", "Chờ tổng tuyển cử"],
            correctAnswer: 1,
            explanation: "Trước việc Mỹ - ngụy phá hoại Hiệp định Paris, Hội nghị Trung ương 21 khẳng định con đường của cách mạng miền Nam vẫn là bạo lực cách mạng, chuẩn bị tiến lên giải phóng hoàn toàn miền Nam."
        },
        {
            question: "Chiến dịch Hồ Chí Minh lịch sử toàn thắng vào ngày nào?",
            options: ["26/4/1975", "30/4/1975", "1/5/1975", "2/9/1975"],
            correctAnswer: 1,
            explanation: "Ngày 30/4/1975, Chiến dịch Hồ Chí Minh toàn thắng, giải phóng hoàn toàn miền Nam, kết thúc 21 năm kháng chiến chống Mỹ, 30 năm chiến tranh cách mạng."
        },
        {
            question: "Thắng lợi của cuộc kháng chiến chống Mỹ cứu nước đã kết thúc bao nhiêu năm chống đế quốc xâm lược của dân tộc ta?",
            options: ["21 năm", "30 năm", "117 năm (kể từ 1858)", "80 năm"],
            correctAnswer: 2,
            explanation: "Thắng lợi 1975 kết thúc 21 năm chống Mỹ, 30 năm chiến tranh cách mạng (1945-1975) và 117 năm chống đế quốc xâm lược kể từ khi Pháp nổ súng ở Đà Nẵng (1858)."
        },
        {
            question: "Một trong những kinh nghiệm lãnh đạo của Đảng thời kỳ 1954-1975 là gì?",
            options: ["Giương cao ngọn cờ độc lập dân tộc và chủ nghĩa xã hội để tập hợp sức mạnh toàn dân", "Chỉ dựa vào viện trợ của các nước XHCN", "Tránh đối đầu quân sự với Mỹ", "Ưu tiên đàm phán hơn chiến đấu"],
            correctAnswer: 0,
            explanation: "Kinh nghiệm hàng đầu: giương cao ngọn cờ độc lập dân tộc và CNXH; tìm ra phương pháp đấu tranh đúng đắn; tổ chức chiến đấu giỏi; hết sức coi trọng công tác xây dựng Đảng."
        }
    ],

    // ============ CHƯƠNG 6: THỜI KỲ TRƯỚC ĐỔI MỚI 1975-1986 ============
    6: [
        {
            question: "Hội nghị Hiệp thương chính trị thống nhất hai miền Nam - Bắc diễn ra vào thời gian nào?",
            options: ["15-21/11/1975", "25/4/1976", "24/6/1976", "2/7/1976"],
            correctAnswer: 0,
            explanation: "Hội nghị Hiệp thương chính trị của hai đoàn đại biểu Bắc - Nam họp từ 15 đến 21/11/1975, khẳng định 'Nước Việt Nam, dân tộc Việt Nam là một', quyết định tổ chức tổng tuyển cử trên toàn lãnh thổ."
        },
        {
            question: "Cuộc Tổng tuyển cử bầu Quốc hội của nước Việt Nam thống nhất diễn ra ngày nào?",
            options: ["25/4/1976, với 23 triệu cử tri bầu 492 đại biểu", "6/1/1946", "30/4/1975", "2/7/1976"],
            correctAnswer: 0,
            explanation: "Ngày 25/4/1976, 23 triệu cử tri cả nước bầu ra 492 đại biểu Quốc hội của nước Việt Nam thống nhất (Quốc hội khóa VI)."
        },
        {
            question: "Kỳ họp thứ nhất Quốc hội nước Việt Nam thống nhất (6-7/1976) đã quyết định những nội dung gì?",
            options: ["Đặt tên nước là CHXHCN Việt Nam, Thủ đô Hà Nội, đổi tên Sài Gòn thành TP. Hồ Chí Minh, bầu các chức danh lãnh đạo", "Thông qua Hiến pháp mới", "Quyết định đường lối đổi mới", "Gia nhập Liên Hợp Quốc"],
            correctAnswer: 0,
            explanation: "Kỳ họp thứ nhất Quốc hội thống nhất (24/6-3/7/1976) đặt tên nước là Cộng hòa xã hội chủ nghĩa Việt Nam, Thủ đô Hà Nội, đổi tên Sài Gòn thành TP. Hồ Chí Minh; bầu Tôn Đức Thắng làm Chủ tịch nước, Trường Chinh làm Chủ tịch UBTVQH, Phạm Văn Đồng làm Thủ tướng."
        },
        {
            question: "Đại hội IV của Đảng (12/1976) đã bầu ai làm Tổng Bí thư?",
            options: ["Trường Chinh", "Lê Duẩn", "Nguyễn Văn Linh", "Phạm Văn Đồng"],
            correctAnswer: 1,
            explanation: "Đại hội IV (14-20/12/1976 tại Hà Nội) đổi tên Đảng Lao động Việt Nam thành Đảng Cộng sản Việt Nam và bầu đồng chí Lê Duẩn làm Tổng Bí thư."
        },
        {
            question: "Đại hội IV xác định đặc trưng lớn nhất của nước ta khi bước vào thời kỳ quá độ lên CNXH là gì?",
            options: ["Nền kinh tế công nghiệp hiện đại", "Nền kinh tế phổ biến là sản xuất nhỏ tiến thẳng lên CNXH, bỏ qua giai đoạn phát triển tư bản chủ nghĩa", "Nền kinh tế thị trường phát triển", "Nền kinh tế nông nghiệp cơ giới hóa"],
            correctAnswer: 1,
            explanation: "Đại hội IV nhận định đặc trưng lớn nhất: từ nền kinh tế phổ biến là sản xuất nhỏ tiến thẳng lên CNXH, bỏ qua giai đoạn phát triển tư bản chủ nghĩa."
        },
        {
            question: "Hạn chế của Đại hội IV trong xác định đường lối kinh tế là gì?",
            options: ["Quá thận trọng trong phát triển", "Nóng vội: dự kiến hoàn thành sản xuất lớn XHCN trong 20 năm, ưu tiên phát triển công nghiệp nặng quy mô lớn vượt quá khả năng thực tế", "Chỉ tập trung nông nghiệp", "Từ bỏ công nghiệp hóa"],
            correctAnswer: 1,
            explanation: "Đại hội IV bộc lộ hạn chế: chưa tổng kết đầy đủ thực tiễn, chưa phát hiện khuyết tật của mô hình CNXH cũ, nóng vội trong bước đi và ưu tiên công nghiệp nặng quy mô lớn vượt quá khả năng."
        },
        {
            question: "Hội nghị Trung ương 6 khóa IV (8/1979) được coi là bước đột phá đầu tiên đổi mới kinh tế với chủ trương gì?",
            options: ["Xóa bỏ hợp tác xã", "Cho 'sản xuất bung ra', xóa bỏ trạm kiểm soát ngăn sông cấm chợ, tự do trao đổi hàng hóa", "Tư nhân hóa doanh nghiệp nhà nước", "Mở cửa thu hút đầu tư nước ngoài"],
            correctAnswer: 1,
            explanation: "Hội nghị Trung ương 6 (8/1979) chủ trương cho 'sản xuất bung ra', khai hoang được miễn thuế và hưởng toàn bộ sản phẩm, xóa trạm kiểm soát, tự do lưu thông - bước đột phá đầu tiên."
        },
        {
            question: "Chỉ thị 100-CT/TW (1/1981) của Ban Bí thư có nội dung gì?",
            options: ["Khoán sản phẩm cuối cùng đến nhóm và người lao động trong hợp tác xã nông nghiệp", "Giải thể hợp tác xã", "Cấm buôn bán tư nhân", "Quốc hữu hóa ruộng đất"],
            correctAnswer: 0,
            explanation: "Chỉ thị 100 (Khoán 100) thực hiện khoán sản phẩm đến nhóm và người lao động: xã viên nhận khoán diện tích, tự cấy và chăm sóc, phần vượt khoán được hưởng - đưa sản lượng lương thực từ 13,4 triệu tấn/năm (1976-1980) lên 17 triệu tấn/năm (1981-1985)."
        },
        {
            question: "Quyết định 25-CP và 26-CP (1/1981) của Chính phủ hướng vào đổi mới lĩnh vực nào?",
            options: ["Nông nghiệp", "Công nghiệp: cho phép xí nghiệp tự chủ sản xuất, tự chủ tài chính, trả lương khoán theo sản phẩm", "Ngoại thương", "Giáo dục"],
            correctAnswer: 1,
            explanation: "Quyết định 25-CP, 26-CP cho các xí nghiệp quốc doanh quyền tự chủ sản xuất, tự chủ tài chính, trả lương khoán, áp dụng hình thức thưởng - công nghiệp địa phương vượt kế hoạch 7,5%."
        },
        {
            question: "Quân tình nguyện Việt Nam phối hợp giải phóng Thủ đô Phnom Penh khỏi chế độ Pôn Pốt vào ngày nào?",
            options: ["7/1/1979", "26/12/1978", "17/2/1979", "30/4/1975"],
            correctAnswer: 0,
            explanation: "Sau nhiều năm Pôn Pốt gây hấn biên giới Tây Nam, ngày 26/12/1978 quân tình nguyện Việt Nam tổng phản công và cùng lực lượng cách mạng Campuchia giải phóng Phnom Penh ngày 7/1/1979."
        },
        {
            question: "Ngày 17/2/1979 xảy ra sự kiện gì ở biên giới phía Bắc nước ta?",
            options: ["Trung Quốc huy động 60 vạn quân tấn công toàn tuyến biên giới phía Bắc Việt Nam", "Ký hiệp định biên giới Việt - Trung", "Bình thường hóa quan hệ Việt - Trung", "Trung Quốc rút hết cố vấn"],
            correctAnswer: 0,
            explanation: "Ngày 17/2/1979, Trung Quốc huy động 60 vạn quân tấn công biên giới phía Bắc nước ta; quân dân ta đã chiến đấu bảo vệ vững chắc Tổ quốc."
        },
        {
            question: "Đại hội V của Đảng (3/1982) xác định nông nghiệp có vị trí như thế nào?",
            options: ["Là mặt trận hàng đầu", "Là nhiệm vụ thứ yếu", "Nhường chỗ cho công nghiệp nặng", "Chỉ phục vụ xuất khẩu"],
            correctAnswer: 0,
            explanation: "Đại hội V (27-31/3/1982) xác định tập trung phát triển nông nghiệp, coi nông nghiệp là mặt trận hàng đầu; thực hiện chương trình ba mục tiêu: lương thực - thực phẩm, hàng tiêu dùng, hàng xuất khẩu."
        },
        {
            question: "Hội nghị Trung ương 8 khóa V (6/1985) - bước đột phá thứ hai - chủ trương gì?",
            options: ["Xóa bỏ cơ chế tập trung quan liêu hành chính bao cấp, thực hiện cơ chế giá - lương - tiền (bù giá vào lương)", "Thành lập các tập đoàn kinh tế", "Cổ phần hóa doanh nghiệp nhà nước", "Gia nhập ASEAN"],
            correctAnswer: 0,
            explanation: "Hội nghị Trung ương 8 khóa V (6/1985) chủ trương xóa bỏ cơ chế quan liêu bao cấp trong giá và lương: tính đủ chi phí vào giá, bù giá vào lương, lương phải đủ sống; ngày 14/9/1985 đổi tiền (10 đồng cũ = 1 đồng mới)."
        },
        {
            question: "Kết luận của Bộ Chính trị khóa V (8/1986) - bước đột phá thứ ba - có nội dung quan trọng gì?",
            options: ["Về cơ cấu kinh tế, cải tạo XHCN và cơ chế quản lý: thừa nhận cần thiết có kinh tế nhiều thành phần, sử dụng đúng quy luật hàng hóa - tiền tệ", "Quyết định mở Đại hội VI sớm", "Xóa bỏ kế hoạch hóa hoàn toàn", "Tuyên bố đổi mới chính trị trước"],
            correctAnswer: 0,
            explanation: "Bước đột phá thứ ba (Kết luận Bộ Chính trị 8/1986) đổi mới về: cơ cấu sản xuất, cải tạo XHCN (lâu dài, nhiều thành phần kinh tế) và cơ chế quản lý (sử dụng quy luật hàng - tiền, trao quyền tự chủ) - trực tiếp chuẩn bị cho đường lối Đổi mới tại Đại hội VI."
        },
        {
            question: "Sau khi Tổng Bí thư Lê Duẩn qua đời (10/7/1986), ai được bầu giữ chức Tổng Bí thư?",
            options: ["Trường Chinh", "Nguyễn Văn Linh", "Đỗ Mười", "Phạm Văn Đồng"],
            correctAnswer: 0,
            explanation: "Ngày 14/7/1986, Ban Chấp hành Trung ương họp bất thường bầu đồng chí Trường Chinh giữ chức Tổng Bí thư; đồng chí là người có vai trò quan trọng chuẩn bị đường lối Đổi mới."
        },
        {
            question: "Nguyên nhân khách quan của khó khăn kinh tế - xã hội giai đoạn 1975-1986 là gì?",
            options: ["Hậu quả nặng nề của 30 năm chiến tranh, hai cuộc chiến tranh biên giới, chính sách cấm vận bao vây của Mỹ và các thế lực thù địch", "Chỉ do thiên tai", "Do dân số tăng nhanh", "Do giá dầu thế giới giảm"],
            correctAnswer: 0,
            explanation: "Khó khăn có nguyên nhân khách quan: hậu quả chiến tranh kéo dài, chiến tranh biên giới Tây Nam và phía Bắc, bao vây cấm vận; và nguyên nhân chủ quan: khuyết điểm, sai lầm trong lãnh đạo, quản lý kinh tế của Đảng và Nhà nước."
        },
        {
            question: "Hiện tượng 'xé rào', 'khoán chui' cuối những năm 1970 phản ánh điều gì?",
            options: ["Sự vi phạm pháp luật cần trừng trị", "Sự bất cập của cơ chế kế hoạch hóa tập trung quan liêu bao cấp và nhu cầu bức thiết phải đổi mới từ thực tiễn cơ sở", "Thành công của mô hình hợp tác xã", "Ảnh hưởng của kinh tế thế giới"],
            correctAnswer: 1,
            explanation: "'Xé rào', 'khoán chui' ở các địa phương phản ánh cơ chế cũ đã kìm hãm sản xuất; chính thực tiễn sáng tạo ở cơ sở là nguồn gốc hình thành các bước đột phá đổi mới tư duy kinh tế của Đảng."
        },
        {
            question: "Chương trình ba mục tiêu do Đại hội V đề ra gồm những gì?",
            options: ["Lương thực - thực phẩm; hàng tiêu dùng; hàng xuất khẩu", "Công nghiệp; nông nghiệp; dịch vụ", "Điện; đường; trường; trạm", "Xóa đói; giảm nghèo; việc làm"],
            correctAnswer: 0,
            explanation: "Đại hội V đề ra chương trình ba mục tiêu: sản xuất hàng lương thực - thực phẩm, hàng tiêu dùng và hàng xuất khẩu."
        },
        {
            question: "Quan hệ với nước nào được Đại hội V coi là 'hòn đá tảng' trong chính sách đối ngoại của Việt Nam?",
            options: ["Trung Quốc", "Liên Xô", "Lào", "Cuba"],
            correctAnswer: 1,
            explanation: "Đại hội V xác định quan hệ hợp tác toàn diện với Liên Xô là 'hòn đá tảng' trong chính sách đối ngoại; quan hệ Việt Nam - Lào - Campuchia có ý nghĩa sống còn."
        },
        {
            question: "Sản lượng lương thực bình quân tăng từ 13,4 triệu tấn/năm (1976-1980) lên 17 triệu tấn/năm (1981-1985) chủ yếu nhờ chính sách nào?",
            options: ["Khoán sản phẩm theo Chỉ thị 100 (Khoán 100)", "Nhập khẩu lương thực", "Mở rộng diện tích canh tác gấp đôi", "Cơ giới hóa toàn bộ"],
            correctAnswer: 0,
            explanation: "Cơ chế Khoán 100 gắn lợi ích người lao động với sản phẩm cuối cùng đã tạo động lực mới, đưa sản lượng lương thực tăng từ 13,4 lên 17 triệu tấn/năm."
        },
        {
            question: "Nhiệm vụ hàng đầu của cách mạng Việt Nam ngay sau đại thắng mùa Xuân 1975 là gì?",
            options: ["Hoàn thành thống nhất nước nhà về mặt nhà nước", "Gia nhập Liên Hợp Quốc", "Cải cách giá - lương - tiền", "Mở cửa nền kinh tế"],
            correctAnswer: 0,
            explanation: "Sau 1975, nhiệm vụ hàng đầu là hoàn thành thống nhất nước nhà về mặt nhà nước, chống âm mưu chia rẽ, đưa cả nước đi lên chủ nghĩa xã hội."
        },
        {
            question: "Việt Nam bị lạm phát 'phi mã' lên tới 774% vào năm nào?",
            options: ["1975", "1980", "1986", "1989"],
            correctAnswer: 2,
            explanation: "Năm 1986, lạm phát lên tới 774% - đỉnh điểm của khủng hoảng kinh tế - xã hội, đặt ra yêu cầu bức thiết phải đổi mới toàn diện."
        },
        {
            question: "Sai lầm của cuộc tổng điều chỉnh giá - lương - tiền (9/1985) dẫn đến hậu quả gì?",
            options: ["Kinh tế tăng trưởng nhanh", "Giá cả thị trường rối loạn, lạm phát tăng vọt, đời sống nhân dân khó khăn hơn", "Xuất khẩu tăng mạnh", "Ngân sách bội thu"],
            correctAnswer: 1,
            explanation: "Cuộc tổng điều chỉnh giá - lương - tiền (kèm đổi tiền 14/9/1985) do thực hiện vội vàng, thiếu đồng bộ đã làm giá cả rối loạn, lạm phát vọt lên 774% năm 1986 - bài học sâu sắc về tôn trọng quy luật khách quan."
        },
        {
            question: "Các tổ chức chính trị - xã hội hai miền được thống nhất năm 1976-1977 với tên gọi chung nào?",
            options: ["Mặt trận Tổ quốc Việt Nam, Tổng Công đoàn Việt Nam, Đoàn Thanh niên Lao động Hồ Chí Minh, Hội Liên hiệp Phụ nữ Việt Nam", "Mặt trận Việt Minh, Hội Liên Việt", "Mặt trận Dân tộc Giải phóng, Liên minh các lực lượng dân tộc", "Hội Cựu chiến binh, Hội Nông dân"],
            correctAnswer: 0,
            explanation: "Sau thống nhất về mặt nhà nước, các tổ chức chính trị - xã hội hai miền lần lượt hợp nhất: Mặt trận Tổ quốc Việt Nam, Tổng Công đoàn Việt Nam, Đoàn Thanh niên Lao động Hồ Chí Minh, Hội Liên hiệp Phụ nữ Việt Nam."
        },
        {
            question: "Bài học rút ra từ thời kỳ 1975-1986 về quy luật khách quan là gì?",
            options: ["Có thể dùng ý chí thay cho quy luật", "Phải luôn xuất phát từ thực tế, tôn trọng và hành động theo quy luật khách quan, chống chủ quan, nóng vội, duy ý chí", "Quy luật kinh tế không áp dụng cho nước XHCN", "Kế hoạch hóa là quy luật tuyệt đối"],
            correctAnswer: 1,
            explanation: "Những sai lầm chủ quan, nóng vội, duy ý chí trong xây dựng CNXH giai đoạn này để lại bài học lớn được Đại hội VI đúc kết: phải luôn xuất phát từ thực tế, tôn trọng và hành động theo quy luật khách quan."
        }
    ],

    // ============ CHƯƠNG 7: CÔNG CUỘC ĐỔI MỚI & HỘI NHẬP (1986 - NAY) ============
    7: [
        {
            question: "Đại hội VI (12/1986) chỉ ra nguyên nhân của mọi nguyên nhân dẫn đến sai lầm, khuyết điểm là gì?",
            options: ["Hoàn cảnh quốc tế bất lợi", "Công tác tư tưởng, tổ chức và công tác cán bộ của Đảng", "Thiếu tài nguyên thiên nhiên", "Hậu quả chiến tranh"],
            correctAnswer: 1,
            explanation: "Đại hội VI thẳng thắn chỉ rõ: những sai lầm, khuyết điểm đều bắt nguồn từ hoạt động tư tưởng, tổ chức và công tác cán bộ của Đảng - 'nguyên nhân của mọi nguyên nhân'."
        },
        {
            question: "Bốn bài học kinh nghiệm được Đại hội VI rút ra, trong đó bài học đầu tiên là gì?",
            options: ["Phát triển kinh tế là trung tâm", "Trong toàn bộ hoạt động, Đảng phải quán triệt tư tưởng 'lấy dân làm gốc'", "Mở rộng quan hệ đối ngoại", "Ưu tiên công nghiệp nặng"],
            correctAnswer: 1,
            explanation: "Bốn bài học của Đại hội VI: (1) lấy dân làm gốc; (2) xuất phát từ thực tế, tôn trọng quy luật khách quan; (3) kết hợp sức mạnh dân tộc với sức mạnh thời đại; (4) chăm lo xây dựng Đảng ngang tầm nhiệm vụ."
        },
        {
            question: "Đại hội VI chủ trương đổi mới kinh tế với nội dung cốt lõi nào?",
            options: ["Xóa bỏ cơ chế tập trung quan liêu bao cấp, phát triển kinh tế nhiều thành phần, kết hợp kế hoạch với thị trường", "Đẩy mạnh tập thể hóa toàn diện", "Ưu tiên phát triển công nghiệp nặng", "Đóng cửa nền kinh tế để tự cường"],
            correctAnswer: 0,
            explanation: "Đại hội VI chủ trương xóa bỏ cơ chế tập trung quan liêu hành chính bao cấp, thực hiện nhất quán kinh tế nhiều thành phần, kết hợp kế hoạch với thị trường, thực hiện ba chương trình kinh tế lớn."
        },
        {
            question: "Ba chương trình kinh tế lớn của Đại hội VI là gì?",
            options: ["Lương thực - thực phẩm, hàng tiêu dùng, hàng xuất khẩu", "Công nghiệp hóa, hiện đại hóa, hội nhập", "Điện khí hóa, cơ giới hóa, hóa học hóa", "Nông nghiệp, công nghiệp, dịch vụ"],
            correctAnswer: 0,
            explanation: "Đại hội VI đề ra ba chương trình kinh tế lớn: lương thực - thực phẩm, hàng tiêu dùng và hàng xuất khẩu - cụ thể hóa nội dung công nghiệp hóa trong chặng đường đầu của thời kỳ quá độ."
        },
        {
            question: "Nghị quyết 10 của Bộ Chính trị (5/4/1988) về nông nghiệp (Khoán 10) có nội dung gì?",
            options: ["Khoán gọn đến hộ nông dân, hộ được nhận khoán ruộng đất ổn định lâu dài (15 năm), bảo đảm thu nhập từ 40% sản lượng khoán trở lên", "Tập thể hóa triệt để", "Quốc hữu hóa ruộng đất", "Xóa bỏ thuế nông nghiệp"],
            correctAnswer: 0,
            explanation: "Khoán 10 (Nghị quyết 10-NQ/TW ngày 5/4/1988) thừa nhận hộ nông dân là đơn vị kinh tế tự chủ, giao khoán ruộng đất ổn định 15 năm, người nhận khoán hưởng từ 40% sản lượng trở lên - tạo bước ngoặt trong nông nghiệp."
        },
        {
            question: "Nhờ đổi mới, năm 1989 Việt Nam đạt thành tựu nổi bật gì về lương thực?",
            options: ["Từ thiếu đói chuyển sang đủ ăn, có dự trữ và xuất khẩu gạo", "Trở thành nước xuất khẩu gạo lớn nhất thế giới", "Tự túc được 50% lương thực", "Ngừng nhập khẩu phân bón"],
            correctAnswer: 0,
            explanation: "Cuối 1988 ta còn phải nhập 45 vạn tấn gạo; đến năm 1989 đã đủ ăn, có dự trữ và xuất khẩu gạo - minh chứng sinh động cho hiệu quả của đường lối đổi mới."
        },
        {
            question: "Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên CNXH được thông qua tại Đại hội nào?",
            options: ["Đại hội VI (1986)", "Đại hội VII (1991)", "Đại hội VIII (1996)", "Đại hội IX (2001)"],
            correctAnswer: 1,
            explanation: "Đại hội VII (24-27/6/1991) thông qua Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên CNXH (Cương lĩnh 1991) và Chiến lược ổn định, phát triển kinh tế - xã hội đến năm 2000; bầu đồng chí Đỗ Mười làm Tổng Bí thư."
        },
        {
            question: "Cương lĩnh 1991 nêu ra mấy đặc trưng cơ bản của xã hội XHCN mà nhân dân ta xây dựng?",
            options: ["4 đặc trưng", "6 đặc trưng", "8 đặc trưng", "10 đặc trưng"],
            correctAnswer: 1,
            explanation: "Cương lĩnh 1991 nêu 6 đặc trưng: do nhân dân lao động làm chủ; kinh tế phát triển cao dựa trên LLSX hiện đại và công hữu về TLSX chủ yếu; văn hóa tiên tiến đậm đà bản sắc dân tộc; con người được giải phóng khỏi áp bức bóc lột; các dân tộc bình đẳng, đoàn kết; quan hệ hữu nghị hợp tác với các nước."
        },
        {
            question: "Hội nghị đại biểu toàn quốc giữa nhiệm kỳ khóa VII (1/1994) chỉ ra 4 nguy cơ, thách thức nào?",
            options: ["Tụt hậu xa hơn về kinh tế; chệch hướng XHCN; tham nhũng và tệ quan liêu; 'diễn biến hòa bình'", "Chiến tranh; đói nghèo; dịch bệnh; thiên tai", "Lạm phát; thất nghiệp; nợ công; ô nhiễm", "Dân số già; biến đổi khí hậu; cạn kiệt tài nguyên; tụt hậu công nghệ"],
            correctAnswer: 0,
            explanation: "Hội nghị giữa nhiệm kỳ (1/1994) xác định 4 nguy cơ: tụt hậu xa hơn về kinh tế; chệch hướng xã hội chủ nghĩa; tham nhũng và tệ quan liêu; 'diễn biến hòa bình' của các thế lực thù địch."
        },
        {
            question: "Việt Nam gia nhập ASEAN và bình thường hóa quan hệ với Hoa Kỳ vào năm nào?",
            options: ["Năm 1995 (gia nhập ASEAN ngày 28/7/1995; bình thường hóa quan hệ với Mỹ ngày 11/7/1995)", "Năm 1991", "Năm 2000", "Năm 2007"],
            correctAnswer: 0,
            explanation: "Năm 1995 đánh dấu bước ngoặt đối ngoại: 11/7/1995 bình thường hóa quan hệ Việt - Mỹ; 28/7/1995 Việt Nam trở thành thành viên thứ 7 của ASEAN. Trước đó, 11/1991 bình thường hóa quan hệ với Trung Quốc."
        },
        {
            question: "Đại hội VIII (6/1996) đánh dấu bước chuyển gì của đất nước?",
            options: ["Chuyển sang thời kỳ mới - thời kỳ đẩy mạnh công nghiệp hóa, hiện đại hóa đất nước", "Bắt đầu đổi mới", "Gia nhập WTO", "Hoàn thành công nghiệp hóa"],
            correctAnswer: 0,
            explanation: "Đại hội VIII nhận định những tiền đề cho công nghiệp hóa cơ bản đã hoàn thành, cho phép chuyển sang thời kỳ mới: đẩy mạnh công nghiệp hóa, hiện đại hóa đất nước."
        },
        {
            question: "Tại Hội nghị Trung ương 4 khóa VIII (12/1997), ai được bầu làm Tổng Bí thư?",
            options: ["Đỗ Mười", "Lê Khả Phiêu", "Nông Đức Mạnh", "Nguyễn Phú Trọng"],
            correctAnswer: 1,
            explanation: "Hội nghị Trung ương 4 khóa VIII (12/1997) bầu đồng chí Lê Khả Phiêu làm Tổng Bí thư."
        },
        {
            question: "Đại hội IX (4/2001) xác định mô hình kinh tế tổng quát của Việt Nam trong thời kỳ quá độ là gì?",
            options: ["Kinh tế kế hoạch hóa tập trung", "Kinh tế thị trường định hướng xã hội chủ nghĩa", "Kinh tế thị trường tự do", "Kinh tế hỗn hợp nhà nước - tư nhân"],
            correctAnswer: 1,
            explanation: "Đại hội IX xác định: thực hiện nhất quán và lâu dài nền kinh tế thị trường định hướng XHCN - coi đây là mô hình kinh tế tổng quát của nước ta trong thời kỳ quá độ lên CNXH."
        },
        {
            question: "Thông điệp đối ngoại nổi bật của Đại hội IX là gì?",
            options: ["'Việt Nam muốn là bạn với tất cả các nước'", "'Việt Nam sẵn sàng là bạn, là đối tác tin cậy của các nước trong cộng đồng quốc tế'", "'Đóng cửa tự lực cánh sinh'", "'Chỉ hợp tác với các nước XHCN'"],
            correctAnswer: 1,
            explanation: "Đại hội IX phát triển phương châm đối ngoại: 'Việt Nam sẵn sàng là bạn, là đối tác tin cậy của các nước trong cộng đồng quốc tế, phấn đấu vì hòa bình, độc lập và phát triển'."
        },
        {
            question: "Đại hội X (4/2006) có điểm mới quan trọng nào về công tác đảng viên?",
            options: ["Cho phép đảng viên làm kinh tế tư nhân, kể cả kinh tế tư bản tư nhân (tuân thủ Điều lệ Đảng và pháp luật)", "Cấm đảng viên kinh doanh", "Bỏ điều kiện kết nạp Đảng", "Đảng viên không được làm việc cho doanh nghiệp nước ngoài"],
            correctAnswer: 0,
            explanation: "Đại hội X cho phép đảng viên làm kinh tế tư nhân, kể cả kinh tế tư bản tư nhân, với điều kiện tuân thủ Điều lệ Đảng, nghị quyết của Đảng và pháp luật của Nhà nước."
        },
        {
            question: "Đại hội X bổ sung định nghĩa về Đảng như thế nào?",
            options: ["Đảng là đội tiên phong của giai cấp công nhân, đồng thời là đội tiên phong của nhân dân lao động và của dân tộc Việt Nam", "Đảng chỉ là đội tiên phong của giai cấp công nhân", "Đảng là tổ chức của toàn dân", "Đảng là liên minh công - nông"],
            correctAnswer: 0,
            explanation: "Đại hội X bổ sung: Đảng là 'đội tiên phong của giai cấp công nhân, đồng thời là đội tiên phong của nhân dân lao động và của dân tộc Việt Nam, đại biểu trung thành lợi ích của giai cấp công nhân, nhân dân lao động và của dân tộc'."
        },
        {
            question: "Việt Nam ra khỏi nhóm nước nghèo, kém phát triển (nước có thu nhập trung bình) từ năm nào?",
            options: ["Năm 2000", "Năm 2008", "Năm 2015", "Năm 2020"],
            correctAnswer: 1,
            explanation: "Từ năm 2008, Việt Nam ra khỏi tình trạng nước nghèo, kém phát triển, bước vào nhóm nước có thu nhập trung bình; GDP bình quân đầu người năm 2010 đạt 1.168 USD."
        },
        {
            question: "Cương lĩnh 2011 (bổ sung, phát triển Cương lĩnh 1991) nêu mấy phương hướng cơ bản xây dựng CNXH?",
            options: ["5 phương hướng", "7 phương hướng", "8 phương hướng", "10 phương hướng"],
            correctAnswer: 2,
            explanation: "Cương lĩnh 2011 nêu 8 phương hướng: đẩy mạnh CNH-HĐH gắn với kinh tế tri thức; phát triển KTTT định hướng XHCN; xây dựng văn hóa tiên tiến; bảo đảm quốc phòng an ninh; đối ngoại độc lập tự chủ; xây dựng dân chủ XHCN; xây dựng Nhà nước pháp quyền; xây dựng Đảng trong sạch, vững mạnh."
        },
        {
            question: "Đại hội XI (1/2011) đề ra ba đột phá chiến lược nào?",
            options: ["Hoàn thiện thể chế KTTT định hướng XHCN; phát triển nhanh nguồn nhân lực (nhất là chất lượng cao); xây dựng kết cấu hạ tầng đồng bộ, hiện đại", "Nông nghiệp; công nghiệp; dịch vụ", "Giáo dục; y tế; khoa học", "Quốc phòng; an ninh; đối ngoại"],
            correctAnswer: 0,
            explanation: "Ba đột phá chiến lược của Đại hội XI: (1) hoàn thiện thể chế kinh tế thị trường định hướng XHCN; (2) phát triển nhanh nguồn nhân lực, nhất là nhân lực chất lượng cao; (3) xây dựng hệ thống kết cấu hạ tầng đồng bộ, hiện đại."
        },
        {
            question: "Ai được bầu làm Tổng Bí thư tại Đại hội XI (2011) và tiếp tục được bầu lại tại Đại hội XII, XIII?",
            options: ["Nông Đức Mạnh", "Nguyễn Phú Trọng", "Nguyễn Tấn Dũng", "Trần Đại Quang"],
            correctAnswer: 1,
            explanation: "Đồng chí Nguyễn Phú Trọng được bầu làm Tổng Bí thư tại Đại hội XI (2011) và tiếp tục được bầu lại tại Đại hội XII (2016) và Đại hội XIII (2021)."
        },
        {
            question: "Đại hội XII (1/2016) nhấn mạnh nhiệm vụ gì trong công tác xây dựng Đảng?",
            options: ["Tăng cường xây dựng, chỉnh đốn Đảng; ngăn chặn, đẩy lùi suy thoái tư tưởng chính trị, đạo đức, lối sống, 'tự diễn biến', 'tự chuyển hóa'", "Tăng số lượng đảng viên", "Mở rộng hợp tác quốc tế của Đảng", "Trẻ hóa cán bộ toàn diện"],
            correctAnswer: 0,
            explanation: "Đại hội XII đặt xây dựng Đảng trong sạch, vững mạnh lên hàng đầu; Nghị quyết Trung ương 4 khóa XII tập trung ngăn chặn suy thoái, 'tự diễn biến', 'tự chuyển hóa' với tinh thần nhìn thẳng vào sự thật."
        },
        {
            question: "Đại hội XII xác định vai trò của kinh tế tư nhân như thế nào?",
            options: ["Là thành phần cần hạn chế", "Là một động lực quan trọng của nền kinh tế thị trường định hướng XHCN", "Giữ vai trò chủ đạo", "Chỉ tồn tại tạm thời"],
            correctAnswer: 1,
            explanation: "Đại hội XII thừa nhận kinh tế tư nhân là một động lực quan trọng của nền kinh tế; chủ trương xóa bỏ mọi định kiến, khuyến khích phát triển doanh nghiệp tư nhân, các tập đoàn kinh tế tư nhân đa sở hữu."
        },
        {
            question: "Đại hội XIII (1-2/2021) đề ra mục tiêu phát triển đất nước đến năm 2045 là gì?",
            options: ["Trở thành nước phát triển, thu nhập cao (kỷ niệm 100 năm thành lập nước)", "Trở thành nước công nghiệp mới", "Đạt GDP 1.000 tỷ USD", "Hoàn thành hiện đại hóa nông nghiệp"],
            correctAnswer: 0,
            explanation: "Mục tiêu Đại hội XIII: đến 2025 là nước đang phát triển có công nghiệp theo hướng hiện đại, vượt mức thu nhập trung bình thấp; đến 2030 (100 năm thành lập Đảng) là nước đang phát triển có công nghiệp hiện đại, thu nhập trung bình cao; đến 2045 (100 năm thành lập nước) trở thành nước phát triển, thu nhập cao."
        },
        {
            question: "Điểm nhấn trong chủ đề Đại hội XIII là gì?",
            options: ["'Khơi dậy khát vọng phát triển đất nước phồn vinh, hạnh phúc'", "'Đổi mới hay là chết'", "'Tất cả cho công nghiệp hóa'", "'Hội nhập là trên hết'"],
            correctAnswer: 0,
            explanation: "Đại hội XIII nhấn mạnh khơi dậy khát vọng phát triển đất nước phồn vinh, hạnh phúc; phát huy ý chí, sức mạnh đại đoàn kết toàn dân tộc kết hợp với sức mạnh thời đại."
        },
        {
            question: "Theo tổng kết tại Đại hội XIII, tốc độ tăng trưởng GDP của Việt Nam năm 2020 (năm đại dịch COVID-19) là bao nhiêu?",
            options: ["Âm 2%", "2,91% - thuộc nhóm cao nhất thế giới", "7%", "0%"],
            correctAnswer: 1,
            explanation: "Năm 2020, dù đại dịch COVID-19, kinh tế Việt Nam vẫn tăng trưởng 2,91% - thuộc nhóm nước tăng trưởng cao nhất thế giới; thu nhập bình quân đầu người đạt 2.779 USD."
        },
        {
            question: "Tác hại của tham nhũng về chính trị được Đảng đánh giá như thế nào?",
            options: ["Không đáng kể", "Làm giảm lòng tin của nhân dân vào sự lãnh đạo của Đảng và quản lý của Nhà nước, trở thành vật cản của đổi mới, đe dọa sự tồn vong của chế độ", "Chỉ ảnh hưởng kinh tế", "Chỉ là hiện tượng cá biệt"],
            correctAnswer: 1,
            explanation: "Đảng đánh giá tham nhũng làm giảm sút lòng tin của nhân dân, tiềm ẩn xung đột lợi ích, tăng khoảng cách giàu nghèo, là vật cản lớn cho công cuộc đổi mới, đe dọa sự tồn vong của chế độ - vì vậy phòng, chống tham nhũng được đẩy mạnh quyết liệt."
        },
        {
            question: "Một trong những nguyên nhân của tham nhũng từ phía pháp luật là gì?",
            options: ["Pháp luật quá nghiêm khắc", "Hệ thống pháp luật thiếu hoàn thiện, chồng chéo, thiếu minh bạch và kém khả thi trong nhiều quy định", "Có quá nhiều luật", "Người dân không biết luật"],
            correctAnswer: 1,
            explanation: "Nguyên nhân từ pháp luật: sự thiếu hoàn thiện của hệ thống pháp luật; sự chồng chéo, mâu thuẫn trong các quy định; sự bất cập, thiếu minh bạch và kém khả thi - tạo kẽ hở cho tham nhũng."
        },
        {
            question: "Kinh nghiệm hàng đầu của công cuộc đổi mới được Đại hội XIII đúc kết là gì?",
            options: ["Công tác xây dựng, chỉnh đốn Đảng phải được đặc biệt coi trọng, tiến hành quyết liệt, toàn diện, thường xuyên; quán triệt sâu sắc quan điểm 'dân là gốc'", "Tăng trưởng kinh tế bằng mọi giá", "Vay vốn nước ngoài tối đa", "Ưu tiên xuất khẩu tài nguyên"],
            correctAnswer: 0,
            explanation: "Kinh nghiệm lớn: xây dựng, chỉnh đốn Đảng quyết liệt, toàn diện, thường xuyên; thực hiện nghiêm quan điểm 'dân là gốc'; có quyết tâm chính trị cao; chú trọng đồng bộ thể chế; chủ động nghiên cứu, dự báo đúng tình hình."
        }
    ]
};
// ============================================================
// KIẾN THỨC BỔ SUNG CHO TỪNG CHƯƠNG (sections mở rộng)
// ============================================================
const EXTRA_SECTIONS = {
    1: [
        {
            title: "Lịch sử hình thành và phát triển của khoa học Lịch sử Đảng",
            summary: "Khoa học Lịch sử Đảng hình thành từ rất sớm, gắn liền với quá trình đấu tranh và trưởng thành của Đảng.",
            keyPoints: [
                "Năm 1933: tác phẩm 'Sơ khảo lịch sử phong trào cộng sản Đông Dương' của Hà Huy Tập - công trình đầu tiên nghiên cứu lịch sử Đảng.",
                "Đại hội III (1960) nêu rõ nhiệm vụ tổng kết, nghiên cứu lịch sử Đảng; năm 1962 thành lập Ban nghiên cứu Lịch sử Đảng Trung ương (nay là Viện Lịch sử Đảng).",
                "Ngày 13/7/1992, Chủ tịch Hội đồng Bộ trưởng ban hành quyết định biên soạn giáo trình quốc gia môn Lịch sử Đảng Cộng sản Việt Nam."
            ],
            takeaway: "Lịch sử Đảng là bộ môn khoa học có truyền thống nghiên cứu lâu dài, được Đảng và Nhà nước đặc biệt coi trọng."
        },
        {
            title: "Mục đích, yêu cầu của việc học tập môn học",
            summary: "Học tập môn Lịch sử Đảng phải bảo đảm tính khoa học, tính đảng và gắn với thực tiễn ba thời kỳ lớn của cách mạng Việt Nam.",
            keyPoints: [
                "Tính khoa học: phản ánh lịch sử khách quan, trung thực; đánh giá dựa trên luận cứ khoa học; sáng tạo, nghiêm túc, có trách nhiệm.",
                "Tính đảng: đứng trên lập trường chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh; vì lợi ích của giai cấp vô sản, nhân dân lao động và dân tộc.",
                "Nắm vững ba thời kỳ: 1930-1945 (giành chính quyền), 1945-1975 (hai cuộc kháng chiến), 1975 đến nay (quá độ lên CNXH và đổi mới)."
            ],
            takeaway: "Tính khoa học và tính đảng thống nhất với nhau trong nghiên cứu, học tập Lịch sử Đảng."
        }
    ],
    2: [
        {
            title: "Các luồng tư tưởng bên ngoài dội vào Việt Nam đầu thế kỷ XX",
            summary: "Trước khi chủ nghĩa Mác - Lênin được truyền bá, nhiều luồng tư tưởng mới từ bên ngoài đã ảnh hưởng đến phong trào yêu nước Việt Nam.",
            keyPoints: [
                "Cách mạng Tư sản Pháp (1789), Duy Tân Nhật Bản (1868), Vận động Duy Tân Trung Quốc (1898), Cách mạng Tân Hợi (1911) ảnh hưởng đến các sĩ phu yêu nước.",
                "Cách mạng Tháng Mười Nga (1917) mở ra con đường cách mạng vô sản - Nguyễn Ái Quốc nhận định 'cách mạng đến nơi'.",
                "Những người Việt Nam sớm tiếp xúc cách mạng thế giới: Tôn Đức Thắng tham gia bảo vệ nước Nga Xô viết (1919), Phan Văn Trường công bố 'Tuyên ngôn của Đảng Cộng sản' (1923)."
            ],
            takeaway: "Sự bế tắc của các con đường cứu nước cũ và ánh sáng Cách mạng Tháng Mười đưa phong trào yêu nước Việt Nam đến với con đường cách mạng vô sản."
        },
        {
            title: "Quá trình chuẩn bị của Nguyễn Ái Quốc về chính trị, tư tưởng và tổ chức",
            summary: "Từ 1911 đến 1930, Nguyễn Ái Quốc từng bước chuẩn bị đầy đủ các điều kiện cho sự ra đời của Đảng.",
            keyPoints: [
                "Về tư tưởng: viết báo Le Paria, Nhân đạo, Đời sống công nhân; tác phẩm 'Bản án chế độ thực dân Pháp' (1925), 'Đường Kách mệnh' (1927) - 'Đảng muốn vững thì phải có chủ nghĩa làm cốt'.",
                "Về chính trị: xác định con đường cách mạng vô sản, cách mạng giải phóng dân tộc gắn với giải phóng giai cấp, 'trước hết phải có đảng cách mệnh'.",
                "Về tổ chức: lập Hội Việt Nam Cách mạng Thanh niên (6/1925) với nòng cốt là Cộng sản đoàn, ra báo Thanh niên, mở lớp huấn luyện cán bộ ở Quảng Châu, gửi cán bộ học Đại học Phương Đông (Liên Xô), trường quân sự Hoàng Phố (Trung Quốc)."
            ],
            takeaway: "Sự chuẩn bị chu đáo về ba mặt tư tưởng, chính trị và tổ chức của Nguyễn Ái Quốc quyết định trực tiếp sự ra đời của Đảng Cộng sản Việt Nam."
        },
        {
            title: "Phong trào công nhân phát triển và sự ra đời ba tổ chức cộng sản (1929)",
            summary: "Sự phát triển mạnh của phong trào công nhân theo khuynh hướng vô sản dẫn đến sự ra đời ba tổ chức cộng sản trong năm 1929.",
            keyPoints: [
                "Phong trào công nhân 1928-1929 tăng gấp 2,5 lần giai đoạn 1926-1927: phổ biến bãi công quy mô lớn, thời gian dài, có tổ chức lãnh đạo và tính chính trị sâu sắc.",
                "Tháng 3/1929: Kỳ bộ Bắc Kỳ thành lập chi bộ cộng sản đầu tiên tại số 5D phố Hàm Long (Hà Nội).",
                "Ba tổ chức lần lượt ra đời: Đông Dương Cộng sản Đảng (17/6/1929), An Nam Cộng sản Đảng (11/1929), Đông Dương Cộng sản Liên đoàn (9/1929); sự chia rẽ đặt ra yêu cầu cấp bách hợp nhất."
            ],
            takeaway: "Ba tổ chức cộng sản ra đời chứng tỏ xu thế cách mạng vô sản đã thắng thế, nhưng sự phân tán đòi hỏi phải thống nhất thành một chính đảng duy nhất."
        }
    ],
    3: [
        {
            title: "Luận cương chính trị tháng 10/1930 - nội dung, ý nghĩa và hạn chế",
            summary: "Hội nghị Trung ương lần thứ nhất (10/1930) tại Hương Cảng thông qua Luận cương chính trị do Trần Phú soạn thảo.",
            keyPoints: [
                "Phương hướng chiến lược: 'cách mạng tư sản dân quyền' có 'tánh chất thổ địa và phản đế', sau đó 'bỏ qua thời kỳ tư bổn mà tranh đấu thẳng lên con đường xã hội chủ nghĩa'.",
                "Nhiệm vụ cốt yếu: đánh đổ phong kiến, thực hành thổ địa cách mạng triệt để và đánh đổ đế quốc Pháp - coi thổ địa cách mạng là 'cái cốt'.",
                "Ý nghĩa: khẳng định lại nhiều vấn đề của Cương lĩnh đầu tiên. Hạn chế: không nêu được mâu thuẫn chủ yếu của xã hội thuộc địa, phủ nhận vai trò cách mạng của tiểu tư sản, tư sản dân tộc - do nhận thức chưa đầy đủ thực tiễn và ảnh hưởng tả khuynh của Quốc tế Cộng sản."
            ],
            takeaway: "Hạn chế của Luận cương được Đảng từng bước khắc phục qua thực tiễn, hoàn chỉnh tại Hội nghị Trung ương 8 (5/1941)."
        },
        {
            title: "Cuộc đấu tranh khôi phục phong trào 1932-1935",
            summary: "Sau khủng bố trắng 1931-1932, Đảng kiên cường khôi phục hệ thống tổ chức và phong trào cách mạng.",
            keyPoints: [
                "Trong nhà tù Hỏa Lò, Côn Đảo: lập chi bộ nhà tù, huấn luyện đảng viên, biên soạn tài liệu, ra báo bí mật - 'biến nhà tù thành trường học cách mạng'.",
                "Năm 1932, Lê Hồng Phong cùng các đồng chí công bố Chương trình hành động của Đảng; đầu 1934 lập Ban Chỉ huy ở ngoài của Đảng.",
                "Tháng 3/1935, Đại hội I của Đảng họp tại Ma Cao đánh dấu sự phục hồi hệ thống tổ chức, đề ra ba nhiệm vụ: củng cố phát triển Đảng, tập hợp quần chúng, chống chiến tranh đế quốc."
            ],
            takeaway: "Bản lĩnh kiên cường trong khủng bố trắng giúp Đảng bảo tồn lực lượng, chuẩn bị cho cao trào mới."
        },
        {
            title: "Cao trào kháng Nhật cứu nước và thời cơ Tổng khởi nghĩa",
            summary: "Từ sau ngày 9/3/1945, cao trào kháng Nhật cứu nước phát triển mạnh, tạo tiền đề trực tiếp cho Tổng khởi nghĩa Tháng Tám.",
            keyPoints: [
                "Khởi nghĩa Ba Tơ (Quảng Ngãi), du kích cục bộ ở Thượng du và Trung du Bắc Kỳ; 15/4/1945 Hội nghị quân sự Bắc Kỳ thống nhất các lực lượng vũ trang thành Việt Nam Giải phóng quân, lập 7 chiến khu.",
                "Ngày 4/6/1945, Khu giải phóng Việt Bắc thành lập; khẩu hiệu 'Phá kho thóc, giải quyết nạn đói' thu hút hàng triệu quần chúng.",
                "Thời cơ 'ngàn năm có một' tồn tại từ khi Nhật đầu hàng Đồng minh đến trước khi quân Đồng minh vào Đông Dương (nửa cuối tháng 8/1945) - Đảng kịp thời chớp thời cơ phát động Tổng khởi nghĩa."
            ],
            takeaway: "Nghệ thuật tạo thời cơ, nhận định đúng thời cơ và kiên quyết chớp thời cơ là nhân tố quyết định thắng lợi của Cách mạng Tháng Tám."
        }
    ],
    4: [
        {
            title: "Sách lược lợi dụng mâu thuẫn kẻ thù 1945-1946: hòa Tưởng đánh Pháp, hòa Pháp đuổi Tưởng",
            summary: "Đảng và Chủ tịch Hồ Chí Minh thực hiện sách lược ngoại giao mềm dẻo 'dĩ bất biến ứng vạn biến' để bảo vệ chính quyền non trẻ.",
            keyPoints: [
                "Trước 6/3/1946: hòa hoãn với Tưởng ('Hoa - Việt thân thiện') để tập trung chống Pháp ở Nam Bộ - cung cấp lương thực cho 20 vạn quân Tưởng, nhận tiêu tiền quan kim, nhường 70 ghế Quốc hội cho Việt Quốc, Việt Cách.",
                "Sau Hiệp ước Trùng Khánh (Hoa - Pháp, 28/2/1946): ký Hiệp định sơ bộ 6/3/1946 hòa với Pháp để đuổi nhanh quân Tưởng về nước, tranh thủ thời gian chuẩn bị.",
                "Ký Tạm ước 14/9/1946 tiếp tục nhân nhượng có nguyên tắc; kịp thời trấn áp phản cách mạng (vụ án phố Ôn Như Hầu 12/7/1946)."
            ],
            takeaway: "Sách lược phân hóa kẻ thù, 'thêm bạn bớt thù', nhân nhượng có nguyên tắc là mẫu mực về nghệ thuật ngoại giao cách mạng."
        },
        {
            title: "Đại hội II (2/1951) và Chính cương Đảng Lao động Việt Nam",
            summary: "Đại hội II đưa Đảng ra hoạt động công khai với tên gọi Đảng Lao động Việt Nam, hoàn chỉnh đường lối cách mạng dân tộc dân chủ nhân dân.",
            keyPoints: [
                "Đại hội quyết định tách Đảng Cộng sản Đông Dương, ở Việt Nam thành lập Đảng Lao động Việt Nam hoạt động công khai (Lào và Campuchia sau đó lập đảng riêng).",
                "Chính cương xác định xã hội Việt Nam có ba tính chất (dân chủ nhân dân, một phần thuộc địa, nửa phong kiến); ba nhiệm vụ (đánh đuổi đế quốc; xóa bỏ tàn tích phong kiến, người cày có ruộng; phát triển chế độ dân chủ nhân dân, gây cơ sở cho CNXH) - nhiệm vụ chính là hoàn thành giải phóng dân tộc.",
                "Đảng là Đảng của giai cấp công nhân, nhân dân lao động và của toàn thể dân tộc Việt Nam; bầu Hồ Chí Minh làm Chủ tịch Đảng, Trường Chinh làm Tổng Bí thư."
            ],
            takeaway: "Đại hội II là 'Đại hội kháng chiến thắng lợi', hoàn chỉnh đường lối đưa kháng chiến đến thắng lợi hoàn toàn."
        },
        {
            title: "Ý nghĩa quốc tế của chiến thắng Điện Biên Phủ",
            summary: "Điện Biên Phủ không chỉ quyết định thắng lợi của Việt Nam mà còn có tầm vóc thời đại sâu sắc.",
            keyPoints: [
                "Chứng tỏ sức mạnh của tinh thần độc lập dân tộc: 'Người ta có thể đánh bại một quân đội, chứ không thể đánh bại được một dân tộc'.",
                "Cổ vũ phong trào đấu tranh vì hòa bình, dân chủ, tiến bộ; trở thành biểu tượng cho các dân tộc thuộc địa (Algeria giành độc lập 1962, cách mạng Cuba 1959...).",
                "Đặt nền móng cho sự tan rã của hệ thống thuộc địa của chủ nghĩa thực dân cũ trên phạm vi thế giới."
            ],
            takeaway: "Điện Biên Phủ là thắng lợi chung của các dân tộc bị áp bức, mở đầu quá trình sụp đổ của chủ nghĩa thực dân cũ."
        }
    ],
    5: [
        {
            title: "Đường lối 'một Đảng - hai nhiệm vụ chiến lược' của Đại hội III (9/1960)",
            summary: "Đại hội III xác định đường lối tiến hành đồng thời hai chiến lược cách mạng ở hai miền - nét độc đáo của cách mạng Việt Nam.",
            keyPoints: [
                "Miền Bắc: cách mạng XHCN - giữ vai trò quyết định nhất đối với toàn bộ cách mạng Việt Nam; CNH XHCN là nhiệm vụ trung tâm của thời kỳ quá độ.",
                "Miền Nam: cách mạng dân tộc dân chủ nhân dân - quyết định trực tiếp sự nghiệp giải phóng miền Nam, thống nhất nước nhà.",
                "Hai nhiệm vụ có quan hệ mật thiết, thúc đẩy lẫn nhau; đến 1965 miền Bắc chi viện gấp 9 lần số quân và 10 lần vật chất so với 1961."
            ],
            takeaway: "Giương cao đồng thời hai ngọn cờ độc lập dân tộc và CNXH là sáng tạo lớn về đường lối, huy động được sức mạnh cả nước và thời đại."
        },
        {
            title: "Đánh bại các chiến lược chiến tranh của Mỹ (1961-1972)",
            summary: "Quân dân hai miền lần lượt làm phá sản mọi chiến lược chiến tranh mà Mỹ thử nghiệm ở Việt Nam.",
            keyPoints: [
                "'Chiến tranh đặc biệt' (1961-1965): phá sản với chiến thắng Ấp Bắc (1/1963), ba trụ cột ngụy quân - ngụy quyền - ấp chiến lược lung lay tận gốc.",
                "'Chiến tranh cục bộ' (1965-1968): đánh bại hai cuộc phản công mùa khô 1965-1966, 1966-1967 (với '4 bám', '3 mũi giáp công'); Tổng tiến công Mậu Thân 1968 buộc Mỹ xuống thang, đàm phán Paris.",
                "'Việt Nam hóa chiến tranh' (1969-1975): thắng lợi Đường 9 - Nam Lào (1971), tiến công chiến lược 1972 và 'Điện Biên Phủ trên không' buộc Mỹ ký Hiệp định Paris 27/1/1973, rút hết quân về nước."
            ],
            takeaway: "Thắng lợi từng bước 'đánh cho Mỹ cút' tạo điều kiện 'đánh cho ngụy nhào', tiến tới giải phóng hoàn toàn miền Nam."
        },
        {
            title: "Cuộc Tổng tiến công và nổi dậy mùa Xuân 1975",
            summary: "Với thế và lực áp đảo, Đảng hạ quyết tâm chiến lược giải phóng hoàn toàn miền Nam trong thời gian ngắn nhất.",
            keyPoints: [
                "Bộ Chính trị (cuối 1974 - đầu 1975) quyết tâm giải phóng miền Nam trong hai năm 1975-1976, nếu thời cơ đến thì giải phóng ngay trong năm 1975.",
                "Ba đòn tiến công chiến lược: Chiến dịch Tây Nguyên (mở màn Buôn Ma Thuột 10/3/1975), Chiến dịch giải phóng Huế - Đà Nẵng, Chiến dịch Hồ Chí Minh giải phóng Sài Gòn (30/4/1975).",
                "Thắng lợi kết thúc 21 năm chống Mỹ, 30 năm chiến tranh cách mạng, 117 năm chống đế quốc; mở ra kỷ nguyên hòa bình, thống nhất, cả nước đi lên CNXH."
            ],
            takeaway: "Đại thắng mùa Xuân 1975 'mãi mãi được ghi vào lịch sử dân tộc như một trong những trang chói lọi nhất... một sự kiện có tầm quan trọng quốc tế to lớn và có tính thời đại sâu sắc'."
        }
    ],
    6: [
        {
            title: "Hoàn thành thống nhất đất nước về mặt nhà nước (1975-1976)",
            summary: "Sau đại thắng mùa Xuân 1975, việc thống nhất nước nhà về mặt nhà nước được hoàn thành nhanh chóng, hợp lòng dân.",
            keyPoints: [
                "Hội nghị Hiệp thương chính trị hai miền (15-21/11/1975) khẳng định 'Nước Việt Nam, dân tộc Việt Nam là một'.",
                "Ngày 25/4/1976, tổng tuyển cử cả nước: 23 triệu cử tri bầu 492 đại biểu Quốc hội khóa VI.",
                "Kỳ họp thứ nhất (24/6-3/7/1976): đặt tên nước CHXHCN Việt Nam, quốc kỳ, quốc huy, quốc ca, Thủ đô Hà Nội; đổi tên Sài Gòn thành TP. Hồ Chí Minh; thống nhất các đoàn thể thành Mặt trận Tổ quốc Việt Nam, Tổng Công đoàn, Đoàn Thanh niên, Hội Phụ nữ."
            ],
            takeaway: "Thống nhất về mặt nhà nước tạo cơ sở pháp lý và chính trị để cả nước cùng đi lên chủ nghĩa xã hội."
        },
        {
            title: "Ba bước đột phá đổi mới tư duy kinh tế (1979-1986)",
            summary: "Trước khủng hoảng, Đảng từng bước đổi mới tư duy kinh tế qua ba bước đột phá quan trọng.",
            keyPoints: [
                "Bước 1 - Hội nghị TW6 khóa IV (8/1979): cho 'sản xuất bung ra', xóa 'ngăn sông cấm chợ'; tiếp đó Khoán 100 (1/1981) trong nông nghiệp và Quyết định 25-CP, 26-CP trao quyền tự chủ cho xí nghiệp.",
                "Bước 2 - Hội nghị TW8 khóa V (6/1985): xóa bao cấp qua giá và lương, thực hiện cơ chế một giá, bù giá vào lương (tuy thực hiện có sai lầm gây lạm phát 774% năm 1986).",
                "Bước 3 - Kết luận Bộ Chính trị (8/1986): về cơ cấu kinh tế, thừa nhận kinh tế nhiều thành phần, sử dụng quy luật hàng hóa - tiền tệ - trực tiếp định hình đường lối Đổi mới của Đại hội VI."
            ],
            takeaway: "Đổi mới không phải quyết định bột phát mà là kết quả của quá trình tìm tòi, thử nghiệm, tổng kết thực tiễn từ cơ sở."
        },
        {
            title: "Bảo vệ Tổ quốc ở hai đầu biên giới (1978-1979)",
            summary: "Vừa ra khỏi chiến tranh, quân dân ta phải tiếp tục chiến đấu bảo vệ chủ quyền ở biên giới Tây Nam và phía Bắc.",
            keyPoints: [
                "Biên giới Tây Nam: sau nhiều năm Pôn Pốt gây hấn, từ 26/12/1978 quân tình nguyện Việt Nam tổng phản công, cùng lực lượng cách mạng Campuchia giải phóng Phnom Penh (7/1/1979), cứu nhân dân Campuchia khỏi họa diệt chủng.",
                "Biên giới phía Bắc: ngày 17/2/1979, Trung Quốc huy động 60 vạn quân tấn công toàn tuyến 6 tỉnh biên giới; quân dân ta anh dũng chiến đấu bảo vệ Tổ quốc.",
                "Hai cuộc chiến đấu thắng lợi nhưng làm đất nước thêm khó khăn: bị bao vây, cấm vận, nguồn lực bị phân tán."
            ],
            takeaway: "Thắng lợi bảo vệ biên giới khẳng định ý chí bảo vệ độc lập, chủ quyền; đồng thời đặt ra yêu cầu phá thế bao vây, cô lập bằng đường lối đối ngoại đổi mới."
        }
    ],
    7: [
        {
            title: "Đường lối đổi mới toàn diện của Đại hội VI (12/1986)",
            summary: "Đại hội VI đánh dấu bước ngoặt lịch sử, mở ra thời kỳ đổi mới toàn diện đất nước.",
            keyPoints: [
                "Tinh thần 'nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật'; rút ra 4 bài học lớn, chỉ rõ nguyên nhân sai lầm từ công tác tư tưởng, tổ chức, cán bộ.",
                "Đổi mới kinh tế: xóa cơ chế bao cấp, kinh tế nhiều thành phần, ba chương trình kinh tế lớn, 5 phương hướng phát triển kinh tế; đổi mới phải toàn diện nhưng trọng tâm là kinh tế, 'đổi mới tư duy, trước hết là tư duy kinh tế'.",
                "Đổi mới sự lãnh đạo của Đảng: 'dân biết, dân bàn, dân làm, dân kiểm tra'; bầu đồng chí Nguyễn Văn Linh làm Tổng Bí thư."
            ],
            takeaway: "Đại hội VI mở đầu công cuộc đổi mới - quyết sách chiến lược đưa đất nước ra khỏi khủng hoảng và phát triển."
        },
        {
            title: "Quá trình hội nhập quốc tế ngày càng sâu rộng",
            summary: "Từ phá thế bao vây cấm vận, Việt Nam từng bước hội nhập khu vực và thế giới, nâng cao vị thế quốc tế.",
            keyPoints: [
                "1991: bình thường hóa quan hệ với Trung Quốc; 1995: bình thường hóa quan hệ với Hoa Kỳ (11/7) và gia nhập ASEAN (28/7).",
                "11/2006: gia nhập WTO (thành viên thứ 150 từ 1/2007); đến 2010 có quan hệ giao thương với 230 quốc gia và vùng lãnh thổ.",
                "Đối ngoại phát triển từ 'muốn là bạn' (ĐH VII) đến 'sẵn sàng là bạn, là đối tác tin cậy' (ĐH IX), chủ động, tích cực hội nhập quốc tế toàn diện với nguyên tắc 'lợi ích quốc gia - dân tộc là trên hết'."
            ],
            takeaway: "Hội nhập quốc tế là định hướng chiến lược lớn, kết hợp sức mạnh dân tộc với sức mạnh thời đại trong điều kiện mới."
        },
        {
            title: "Thành tựu tổng quát của 35 năm đổi mới (theo Đại hội XIII)",
            summary: "Sau 35 năm đổi mới, 'đất nước ta chưa bao giờ có được cơ đồ, tiềm lực, vị thế và uy tín quốc tế như ngày nay'.",
            keyPoints: [
                "Kinh tế: chấm dứt khủng hoảng (1996), ra khỏi nhóm nước nghèo (2008); GDP 2020 đạt 271,2 tỷ USD, thu nhập bình quân 2.779 USD/người; tăng trưởng 2020 đạt 2,91% - nhóm cao nhất thế giới trong đại dịch.",
                "Xã hội: tỷ lệ bao phủ BHYT trên 90%, hộ nghèo đa chiều dưới 3%, hoàn thành mục tiêu phát triển Thiên niên kỷ của Liên Hợp Quốc.",
                "Chính trị - đối ngoại: chính trị - xã hội ổn định; quan hệ đối ngoại mở rộng, đi vào chiều sâu; các mốc mục tiêu: 2025, 2030 (100 năm thành lập Đảng), 2045 (100 năm thành lập nước) trở thành nước phát triển, thu nhập cao."
            ],
            takeaway: "Thành tựu đổi mới khẳng định đường lối đúng đắn của Đảng, là nền tảng hiện thực hóa khát vọng phát triển đất nước phồn vinh, hạnh phúc."
        }
    ]
};

// ============================================================
// GÓC NHÌN NGƯỜI TRẺ - suy ngẫm của sinh viên FPT về từng chương
// ============================================================
const YOUTH_PERSPECTIVES = [
    {
        chapterId: 1,
        emoji: "🧭",
        headline: "Học lịch sử không phải để thuộc, mà để định vị chính mình",
        lesson: "Môn Lịch sử Đảng có 3 chức năng: nhận thức - giáo dục - dự báo. Nghĩa là lịch sử không dừng ở quá khứ, nó là dữ liệu để hiểu hiện tại và đoán tương lai.",
        genzView: "Tụi mình hay nghĩ môn lý luận là 'học thuộc để qua môn'. Nhưng thử nhìn cách một data analyst làm việc: thu thập dữ liệu quá khứ → tìm pattern → dự báo. Phương pháp lịch sử + phương pháp logic của môn này chính xác là tư duy đó, chỉ khác đối tượng. Học sử đúng cách là học cách tư duy bằng chứng cứ.",
        action: "Khi học mỗi sự kiện, đừng hỏi 'thi có ra không?' mà hỏi 'nó lặp lại pattern nào?'. Đó là cách tụi mình biến môn học thuộc thành môn tư duy."
    },
    {
        chapterId: 2,
        emoji: "🚀",
        headline: "Nguyễn Ái Quốc - 'founder' vĩ đại nhất mà tụi mình được học",
        lesson: "Từ 1911 đến 1930, Nguyễn Ái Quốc chuẩn bị kỹ lưỡng về tư tưởng, chính trị và tổ chức trước khi thành lập Đảng - gần 20 năm cho một 'sản phẩm' ra đời đúng thời điểm.",
        genzView: "Nhìn bằng lăng kính khởi nghiệp: Bác đi khảo sát thị trường toàn cầu suốt 10 năm (qua Pháp, Mỹ, Anh, Liên Xô...), tìm ra 'giải pháp' phù hợp (con đường cách mạng vô sản), xây dựng đội ngũ nòng cốt (Hội VNCM Thanh niên), làm truyền thông (báo Thanh niên, Le Paria), rồi mới 'launch' Đảng khi cả ba tổ chức cộng sản đã chín muồi. Không có bước nào là ngẫu hứng. Sinh viên FPT học startup mà bỏ qua case này thì phí.",
        action: "Làm gì cũng vậy: chuẩn bị đủ sâu về kiến thức (tư tưởng), định hướng (chính trị) và con người (tổ chức) trước khi ra mắt. Ý tưởng tốt chưa đủ - cần đúng thời điểm và đúng đội ngũ."
    },
    {
        chapterId: 3,
        emoji: "⏰",
        headline: "Cách mạng Tháng Tám - bài học đỉnh cao về nắm bắt thời cơ",
        lesson: "Thời cơ 'ngàn năm có một' chỉ tồn tại khoảng 2 tuần (từ khi Nhật đầu hàng đến trước khi quân Đồng minh vào Đông Dương). Đảng đã chuẩn bị 15 năm để chớp được 2 tuần đó.",
        genzView: "Gen Z sống trong thời đại mà 'cửa sổ cơ hội' cũng ngắn y như vậy: một xu hướng công nghệ, một đợt tuyển dụng, một thị trường mới nổi. AI bùng nổ là ví dụ - ai chuẩn bị kỹ năng từ trước thì đón sóng, ai đợi 'chắc chắn rồi mới học' thì lỡ. Điều tụi mình thấm nhất: thời cơ không dành cho người giỏi nhất, mà cho người sẵn sàng nhất. 15 năm xây lực lượng đổi lấy 2 tuần hành động.",
        action: "Đừng đợi cơ hội rồi mới chuẩn bị. Học kỹ năng, xây portfolio, mở rộng network ngay từ năm nhất - để khi 'thời cơ' của đời mình xuất hiện, mình là người sẵn sàng."
    },
    {
        chapterId: 4,
        emoji: "🤝",
        headline: "Hiệp định sơ bộ 6/3 - nghệ thuật đàm phán mà trường kinh doanh nào cũng nên dạy",
        lesson: "Năm 1946, trước cùng lúc nhiều kẻ thù, Đảng chọn 'hòa để tiến': nhân nhượng có nguyên tắc với Tưởng rồi với Pháp, đổi không gian lấy thời gian, phân hóa đối thủ để không phải đánh hai kẻ thù cùng lúc.",
        genzView: "Tụi mình hay nghĩ 'cứng' mới là mạnh. Nhưng 1945-1946 dạy ngược lại: biết lùi đúng lúc là một dạng sức mạnh. Trong đàm phán lương, làm việc nhóm, hay cạnh tranh kinh doanh - nguyên tắc 'dĩ bất biến ứng vạn biến' (giữ chặt mục tiêu cốt lõi, linh hoạt mọi thứ còn lại) vẫn là chiến lược tối ưu. Nhân nhượng chiến thuật ≠ đầu hàng chiến lược.",
        action: "Trước mọi cuộc đàm phán/xung đột, viết ra: điều gì là 'bất biến' (không bao giờ nhượng), điều gì là 'vạn biến' (có thể linh hoạt). Ranh giới rõ thì lùi mấy bước cũng không lạc đường."
    },
    {
        chapterId: 5,
        emoji: "🎯",
        headline: "Chống Mỹ - khi 'nguồn lực ít hơn' không có nghĩa là 'cửa thắng thấp hơn'",
        lesson: "Việt Nam đánh bại lần lượt mọi chiến lược chiến tranh của siêu cường số 1 thế giới, bằng đường lối độc lập tự chủ, phương pháp đúng ('4 bám', '3 mũi giáp công') và sức mạnh tổng hợp của toàn dân tộc.",
        genzView: "Đây là case 'David vs Goliath' kinh điển mà tụi mình - những người sẽ làm sản phẩm Việt cạnh tranh với các gã khổng lồ toàn cầu - cần nghiền ngẫm. Mỹ mạnh hơn về mọi chỉ số nhưng thua vì đánh sai bài toán. Việt Nam thắng vì không chơi theo luật của đối thủ mạnh hơn: không đấu hỏa lực mà đấu ý chí, không đánh nhanh mà đánh lâu dài, biến điểm yếu (nhỏ) thành điểm mạnh (linh hoạt). Startup Việt đấu big tech cũng vậy: đừng đấu tiền, hãy đấu sự thấu hiểu thị trường bản địa.",
        action: "Khi cạnh tranh với đối thủ mạnh hơn, đừng copy chiến lược của họ. Tìm sân chơi mà lợi thế của họ vô hiệu và lợi thế của mình phát huy - rồi kiên trì ở đó đủ lâu."
    },
    {
        chapterId: 6,
        emoji: "💡",
        headline: "Khoán chui, xé rào - đổi mới thật sự thường bắt đầu từ bên dưới",
        lesson: "Trước Đổi mới 1986 là ba bước đột phá 1979-1986, mà nguồn gốc là những sáng kiến 'khoán chui', 'xé rào' từ cơ sở - nông dân và giám đốc xí nghiệp dám làm khác vì thực tiễn đòi hỏi. Đảng đã lắng nghe thực tiễn đó và nâng thành đường lối.",
        genzView: "Bài học này 'chạm' nhất với tụi mình: thay đổi lớn hiếm khi bắt đầu từ một bản kế hoạch hoàn hảo trên giấy, nó bắt đầu từ những người ở tuyến đầu dám thử nghiệm. Nhưng vế thứ hai mới quan trọng: hệ thống phải đủ cởi mở để công nhận cái mới thay vì trừng phạt nó. Sai lầm giá - lương - tiền 1985 cũng dạy tụi mình: cải cách nửa vời, thiếu đồng bộ đôi khi tệ hơn chưa cải cách.",
        action: "Ở bất kỳ tổ chức nào mình tham gia: dám đề xuất cách làm mới khi thấy quy trình cũ bất hợp lý, nhưng thử nghiệm nhỏ - đo lường - rồi mới nhân rộng. Đổi mới là quy trình, không phải cú nhảy."
    },
    {
        chapterId: 7,
        emoji: "🌏",
        headline: "Từ 774% lạm phát đến top tăng trưởng thế giới - và lượt chơi giờ thuộc về tụi mình",
        lesson: "35 năm Đổi mới đưa Việt Nam từ khủng hoảng (lạm phát 774% năm 1986) thành nước thu nhập trung bình, hội nhập sâu rộng, với mục tiêu 2045 trở thành nước phát triển thu nhập cao.",
        genzView: "Năm 2045, thế hệ tụi mình sẽ ở độ tuổi 40 - đúng độ tuổi nắm các vị trí then chốt của đất nước. Nghĩa là mục tiêu 'nước phát triển, thu nhập cao' không phải chuyện của 'ai đó', nó là KPI của chính thế hệ này. Cha ông dùng 'khát vọng độc lập' để làm nên 1945, 1975; dùng 'khát vọng thoát nghèo' để làm nên Đổi mới. Vũ khí của tụi mình là công nghệ, ngoại ngữ và tư duy toàn cầu - câu hỏi chỉ là có dám đặt 'khát vọng phồn vinh' làm mục tiêu cá nhân hay không.",
        action: "Chuyển đổi số, kinh tế xanh, công nghiệp bán dẫn, AI - những 'mặt trận' của thời đại này đều cần người trẻ. Chọn một mặt trận, học sâu làm thật, đó là cách yêu nước cụ thể nhất của sinh viên công nghệ."
    }
];

// ============================================================
// VỀ DỰ ÁN - tính cần thiết, tính sáng tạo của sản phẩm
// ============================================================
const ABOUT_PROJECT = {
    productName: "Vũ trụ Tri thức VNR202",
    tagline: "Biến môn Lịch sử Đảng từ 'môn học thuộc' thành hành trình khám phá tương tác",
    problem: {
        title: "Tính cần thiết - Vì sao sản phẩm này cần tồn tại?",
        points: [
            "Nhiều sinh viên coi các môn lý luận chính trị là 'môn học thuộc để qua', học đối phó trước kỳ thi rồi quên ngay - kiến thức không đọng lại, càng không được vận dụng.",
            "Tài liệu môn học chủ yếu là giáo trình chữ dày đặc và slide tĩnh, thiếu công cụ tự học - tự kiểm tra - phản hồi tức thì phù hợp với thói quen học trên thiết bị số của thế hệ Gen Z.",
            "Kiến thức lịch sử Đảng thường bị đóng khung trong lớp học, thiếu cây cầu nối giữa bài học lịch sử với những vấn đề người trẻ thực sự quan tâm: nghề nghiệp, khởi nghiệp, tương lai đất nước.",
            "Trong bối cảnh thông tin sai lệch về lịch sử lan tràn trên mạng xã hội, việc giúp người trẻ nắm chắc lịch sử bằng hình thức họ yêu thích chính là 'vắc-xin' nhận thức cần thiết."
        ]
    },
    solution: {
        title: "Giải pháp - Sản phẩm này giải quyết như thế nào?",
        points: [
            "Game hóa toàn bộ chương trình VNR202 thành 'vũ trụ 7 hành tinh tri thức' - mỗi chương là một hành tinh với màu sắc, biểu tượng và câu hỏi trung tâm riêng, tạo cảm giác khám phá thay vì đọc giáo trình.",
            "Học chủ động theo vòng lặp: Đọc hiểu (hành tinh) → Ghi nhớ (flashcard) → Tự kiểm tra (223 câu quiz kèm giải thích) → Ôn nhanh trước thi (review) → Tra cứu (glossary).",
            "Mỗi chương gắn với liên hệ Việt Nam hôm nay, tình huống thực tế (case study) và góc nhìn của chính sinh viên - kiến thức không dừng ở quá khứ.",
            "Truy cập miễn phí, mọi lúc mọi nơi, trên mọi thiết bị - đúng tinh thần 'mang kiến thức lịch sử đến công chúng'."
        ]
    },
    creativity: {
        title: "Tính sáng tạo - Điểm khác biệt của sản phẩm",
        points: [
            { icon: "fa-globe", title: "Ẩn dụ vũ trụ nhất quán", desc: "Không chỉ là giao diện đẹp: 7 hành tinh - trạm tín hiệu - nhiệm vụ thử thách tạo thành một 'thế giới' có câu chuyện, khiến việc hoàn thành mỗi chương giống mở khóa một hành tinh mới." },
            { icon: "fa-layer-group", title: "Nội dung đa tầng", desc: "Cùng một kiến thức được 'chưng cất' thành nhiều dạng: tóm tắt 1 dòng, ý chính, mục chi tiết, thẻ nhớ, câu quiz, câu tự luận - phù hợp mọi phong cách học và mọi quỹ thời gian." },
            { icon: "fa-user-astronaut", title: "Tiếng nói người trẻ", desc: "Mục 'Góc nhìn trẻ' kết nối từng bài học lịch sử với đời sống sinh viên FPT: khởi nghiệp, đàm phán, nắm bắt thời cơ, cạnh tranh với đối thủ mạnh - lịch sử trở thành cẩm nang sống." },
            { icon: "fa-code", title: "Tự xây dựng 100%", desc: "Web tĩnh HTML/CSS/JS thuần, không framework, không backend - nhẹ, chạy được offline, dễ chia sẻ; toàn bộ ngân hàng 223 câu hỏi được biên soạn bám sát giáo trình và slide môn học." }
        ]
    },
    howToUse: {
        title: "Gợi ý lộ trình sử dụng",
        steps: [
            "Bắt đầu ở tab Hành trình để nhìn toàn cảnh 7 hành tinh và chọn điểm xuất phát.",
            "Vào từng Hành tinh: đọc mục tiêu → các mục kiến thức → liên hệ thực tiễn → case study.",
            "Dùng Thẻ nhớ để ghi nhớ thuật ngữ, sau đó làm Quiz từng chương để tự kiểm tra (có giải thích từng câu).",
            "Trước kỳ thi: dùng Ôn nhanh + Quiz tổng hợp; gặp thuật ngữ lạ thì tra ở Tra cứu.",
            "Đọc Góc nhìn trẻ để có chất liệu liên hệ thực tiễn cho bài tự luận và thảo luận trên lớp."
        ]
    },
    vision: "Sản phẩm không dừng ở một lớp học: bộ khung này có thể nhân rộng cho MLN111, MLN122, MLN131, HCM202... - hướng tới một 'thiên hà' các môn lý luận chính trị được học theo cách của người trẻ."
};

// ============================================================
// CẢM NHẬN NGƯỜI DÙNG (tab feedback)
// >>> THAY BẰNG FEEDBACK THẬT: thu qua Google Form / tin nhắn rồi dán vào đây.
// Mỗi feedback: name, role (lớp/vai trò), rating (1-5), text, date, highlight (từ khóa nổi bật - tùy chọn)
// FEEDBACK_FORM_URL: dán link Google Form của nhóm vào để nút "Gửi cảm nhận" hoạt động.
// ============================================================
const FEEDBACK_FORM_URL = "https://forms.gle/aTLQmdcTKecHfaNA8";

const FEEDBACK_DATA = [
    {
        name: "Minh Quân",
        role: "Sinh viên K18 - Kỹ thuật phần mềm",
        rating: 5,
        date: "07/2026",
        highlight: "Quiz có giải thích",
        text: "Trước giờ mình học VNR202 kiểu đọc slide rồi đoán đề. Làm quiz ở đây sai câu nào là hiểu ngay vì sao sai - phần giải thích chi tiết hơn cả vở ghi của mình. Ôn 3 buổi tự tin hơn hẳn."
    },
    {
        name: "Thu Hà",
        role: "Sinh viên K19 - Trí tuệ nhân tạo",
        rating: 5,
        date: "07/2026",
        highlight: "Góc nhìn trẻ",
        text: "Mục Góc nhìn trẻ đọc cuốn thật sự. Đoạn ví Nguyễn Ái Quốc chuẩn bị thành lập Đảng như một founder xây startup làm mình nhớ luôn timeline 1911-1930, tự nhiên thấy môn này gần với ngành mình học."
    },
    {
        name: "Đức Anh",
        role: "Sinh viên K18 - An toàn thông tin",
        rating: 4,
        date: "07/2026",
        highlight: "Ôn thi nhanh",
        text: "Đêm trước thi mình chỉ dùng tab Ôn nhanh với Thẻ nhớ, kiến thức cô đọng đúng trọng tâm. Giao diện vũ trụ nhìn đã mắt, học khuya không buồn ngủ. Trừ 1 sao vì muốn có thêm chế độ thi thử tính giờ."
    },
    {
        name: "Phương Linh",
        role: "Sinh viên K19 - Ngôn ngữ Nhật",
        rating: 5,
        date: "07/2026",
        highlight: "Dễ dùng trên điện thoại",
        text: "Mình học trên điện thoại lúc đi xe buýt, web load nhanh và mượt. Thích nhất là mỗi chương có câu hỏi trung tâm - đọc xong tự trả lời được là biết mình đã hiểu bài hay chưa."
    },
    {
        name: "Hoàng Nam",
        role: "Sinh viên K18 - Quản trị kinh doanh",
        rating: 5,
        date: "07/2026",
        highlight: "Case study thực tiễn",
        text: "Phần case study với liên hệ Việt Nam hôm nay giúp mình có chất liệu viết câu tự luận. Bài học đàm phán Hiệp định sơ bộ 6/3 mình còn dùng được cho môn Negotiation nữa. Học một được hai."
    },
    {
        name: "Khánh Vy",
        role: "Sinh viên K19 - Thiết kế đồ họa",
        rating: 5,
        date: "07/2026",
        highlight: "Giao diện đẹp",
        text: "Là dân design mình khó tính vụ giao diện, nhưng web này làm mình bất ngờ: màu sắc từng hành tinh riêng biệt, chuyển tab mượt, dark mode dịu mắt. Nội dung chia tầng hợp lý, không bị ngợp chữ như đọc giáo trình."
    }
];

// ============================================================
// GỘP DỮ LIỆU MỞ RỘNG VÀO CHAPTERS_DATA (phải nạp sau data.js, trước app.js)
// ============================================================
(function mergeExtendedData() {
    if (typeof CHAPTERS_DATA === 'undefined') return;
    CHAPTERS_DATA.forEach((chapter) => {
        const extraQuizzes = QUIZ_BANK[chapter.id];
        if (Array.isArray(extraQuizzes) && Array.isArray(chapter.quizzes)) {
            chapter.quizzes.push(...extraQuizzes);
        }
        const extraSections = EXTRA_SECTIONS[chapter.id];
        if (Array.isArray(extraSections) && Array.isArray(chapter.sections)) {
            chapter.sections.push(...extraSections);
        }
    });
})();
