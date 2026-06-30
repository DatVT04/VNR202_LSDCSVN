/**
 * VNR202 - Lịch sử Đảng Cộng sản Việt Nam
 * Dữ liệu học tập: 7 chương học, timeline lịch sử, sơ đồ khái niệm và câu hỏi ôn tập.
 * Được trích xuất và tổng hợp từ hệ thống slide bài giảng chuẩn môn học Lịch sử Đảng.
 */

const CHAPTERS_DATA = [
    {
        id: 1,
        title: "Đối tượng, chức năng, nhiệm vụ và phương pháp nghiên cứu, học tập Lịch sử Đảng",
        shortTitle: "Nhập môn Lịch sử Đảng",
        description: "Khái quát đối tượng, chức năng, nhiệm vụ và các phương pháp khoa học nhằm nghiên cứu, học tập hiệu quả lịch sử Đảng Cộng sản Việt Nam.",
        objectives: {
            knowledge: "Hiểu rõ đối tượng nghiên cứu của khoa học Lịch sử Đảng; nắm được các chức năng nhận thức, giáo dục, dự báo và phê phán của môn học.",
            skills: "Vận dụng phương pháp lịch sử và phương pháp logic trong phân tích các sự kiện lịch sử; phân biệt giữa sự kiện lịch sử cụ thể và quy luật lịch sử.",
            attitude: "Bồi dưỡng niềm tự hào, niềm tin vào sự lãnh đạo của Đảng và lý tưởng cách mạng, phát huy truyền thống yêu nước của dân tộc."
        },
        sections: [
            {
                title: "Đối tượng nghiên cứu của môn Lịch sử Đảng",
                summary: "Đối tượng nghiên cứu là tiến trình lịch sử Đảng ra đời, phát triển và lãnh đạo cách mạng Việt Nam thông qua hệ thống sự kiện, cương lĩnh, đường lối chính trị.",
                keyPoints: [
                    "Các sự kiện lịch sử phong phú của Đảng gắn liền với tiến trình cách mạng Việt Nam.",
                    "Hệ thống đường lối, chủ trương, chính sách của Đảng qua các Cương lĩnh (1930, 1951, 1991, 2011).",
                    "Tổng kết thành tựu, thất bại, bài học kinh nghiệm và quy luật phát triển của cách mạng dưới sự lãnh đạo của Đảng."
                ],
                takeaway: "Đối tượng nghiên cứu giúp làm rõ vai trò lãnh đạo độc tôn của Đảng là nhân tố quyết định mọi thắng lợi của cách mạng nước ta."
            },
            {
                title: "Chức năng và nhiệm vụ của khoa học Lịch sử Đảng",
                summary: "Môn học thực hiện các chức năng khoa học cơ bản và gánh vác các nhiệm vụ quan trọng trong hệ thống giáo dục chính trị quốc gia.",
                keyPoints: [
                    "Ba chức năng cơ bản: Chức năng nhận thức (hiểu quy luật lịch sử), Chức năng giáo dục (bồi dưỡng nhân cách, lý tưởng), Chức năng dự báo và phê phán.",
                    "Nhiệm vụ tái hiện tiến trình lịch sử đấu tranh của Đảng một cách khách quan, hệ thống.",
                    "Tổng kết kinh nghiệm lịch sử, làm rõ công tác xây dựng Đảng và sức chiến đấu của hệ thống tổ chức Đảng."
                ],
                takeaway: "Nhận thức quá khứ để hiểu rõ hiện tại và dự báo chính xác xu thế phát triển trong tương lai."
            },
            {
                title: "Phương pháp nghiên cứu và học tập môn học",
                summary: "Sử dụng các phương pháp luận của chủ nghĩa Mác - Lênin và phương pháp nghiên cứu chuyên ngành lịch sử.",
                keyPoints: [
                    "Phương pháp lịch sử: Tái hiện sự vật hiện tượng theo đúng tiến trình thời gian thực tế, sinh động và quanh co.",
                    "Phương pháp logic: Đi sâu nghiên cứu bản chất, cái phổ biến, cái lặp lại của sự vật hiện tượng, khái quát hóa bằng tư duy khoa học.",
                    "Tính khoa học kết hợp tính đảng: Phản ánh lịch sử khách quan, trung thực đứng trên lập trường lợi ích của giai cấp công nhân và nhân dân lao động."
                ],
                takeaway: "Kết hợp lôgích và lịch sử là chìa khóa vàng để tìm ra bản chất của các sự kiện và bài học cách mạng."
            }
        ],
        keyTerms: [
            {
                term: "Lịch sử Đảng Cộng sản Việt Nam",
                definition: "Khoa học nghiên cứu tiến trình hoạt động của Đảng, từ khi chuẩn bị thành lập, ra đời cho đến quá trình lãnh đạo cách mạng giải phóng và xây dựng đất nước.",
                memoryHint: "Khoa học nghiên cứu quy luật và tiến trình lãnh đạo cách mạng của Đảng."
            },
            {
                term: "Phương pháp lịch sử",
                definition: "Phương pháp xem xét sự vật, hiện tượng theo trình tự thời gian xuất hiện, quá trình phát triển cụ thể và thực tế của nó.",
                memoryHint: "Nghiên cứu theo tiến trình thời gian, sự kiện cụ thể."
            },
            {
                term: "Phương pháp logic",
                definition: "Phương pháp nghiên cứu sự vật ở giai đoạn phát triển cao nhất, nhằm tìm ra bản chất, quy luật chung nhất và hệ thống hóa bằng lý luận.",
                memoryHint: "Nghiên cứu bản chất, quy luật, lược bỏ chi tiết ngẫu nhiên."
            },
            {
                term: "Chức năng giáo dục",
                definition: "Chức năng bồi dưỡng tình cảm cách mạng, lòng yêu nước, ý thức tự hào dân tộc, đạo đức và nhân cách cho người học.",
                memoryHint: "Bồi dưỡng niềm tin, lý tưởng và lòng tự hào dân tộc."
            },
            {
                term: "Tính Đảng",
                definition: "Nguyên tắc đứng trên lập trường của giai cấp công nhân, bảo vệ lợi ích của nhân dân và quốc gia khi nghiên cứu và trình bày lịch sử.",
                memoryHint: "Lập trường giai cấp vô sản kết hợp với tính khách quan khoa học."
            }
        ],
        flashcards: [
            {
                question: "Môn Lịch sử Đảng Cộng sản Việt Nam có mấy chức năng cơ bản? Kể tên.",
                answer: "3 chức năng: (1) Nhận thức – hiểu quy luật và tiến trình cách mạng; (2) Giáo dục – bồi dưỡng nhân cách, lý tưởng cách mạng; (3) Dự báo và Phê phán – định hướng tương lai và bác bỏ sai lầm.",
                hint: "Nhận thức – Giáo dục – Dự báo & Phê phán"
            },
            {
                question: "Phân biệt phương pháp lịch sử và phương pháp logic trong nghiên cứu Lịch sử Đảng.",
                answer: "Phương pháp lịch sử tái hiện sự kiện theo đúng tiến trình thời gian thực tế. Phương pháp logic đi sâu vào bản chất, quy luật chung, gạt bỏ chi tiết ngẫu nhiên và khái quát hóa bằng tư duy khoa học.",
                hint: "Lịch sử = tiến trình; Logic = bản chất, quy luật"
            },
            {
                question: "Đối tượng nghiên cứu của môn Lịch sử Đảng là gì?",
                answer: "Tiến trình lịch sử Đảng ra đời, phát triển và lãnh đạo cách mạng Việt Nam qua hệ thống sự kiện lịch sử, cương lĩnh, đường lối chính trị và bài học kinh nghiệm của Đảng qua các thời kỳ.",
                hint: "Sự kiện – Cương lĩnh – Đường lối – Bài học của Đảng"
            },
            {
                question: "'Tính Đảng' trong nghiên cứu Lịch sử Đảng có nghĩa là gì?",
                answer: "Đứng trên lập trường giai cấp công nhân và lợi ích nhân dân khi nghiên cứu, trình bày lịch sử, kết hợp chặt chẽ với tính khách quan khoa học – không bịa đặt, không che giấu sự thật.",
                hint: "Lập trường giai cấp vô sản + khách quan khoa học"
            },
            {
                question: "Ban nghiên cứu Lịch sử Đảng Trung ương (nay là Viện Lịch sử Đảng) được thành lập vào năm nào?",
                answer: "Năm 1962, nhằm tổ chức tổng kết và biên soạn lịch sử Đảng một cách khoa học và chính thống.",
                hint: "Thành lập năm 1962"
            }
        ],
        vietnamConnection: "Tại Việt Nam, việc nghiên cứu Lịch sử Đảng giữ vị trí đặc biệt quan trọng trong việc xây dựng hệ tư tưởng, giáo dục truyền thống cách mạng cho thế hệ trẻ, củng cố sự đồng thuận xã hội đối với con đường đổi mới đi lên chủ nghĩa xã hội.",
        essayQuestions: [
            "Phân tích đối tượng nghiên cứu của môn Lịch sử Đảng Cộng sản Việt Nam.",
            "Hãy làm rõ mối quan hệ biện chứng giữa phương pháp lịch sử và phương pháp logic trong học tập môn học này.",
            "Trình bày các chức năng cơ bản của khoa học Lịch sử Đảng và lấy ví dụ minh họa về chức năng giáo dục."
        ],
        examTips: [
            "Nắm vững 3 chức năng: nhận thức, giáo dục, dự báo & phê phán.",
            "Chú ý mốc lịch sử 1962: Thành lập Ban nghiên cứu Lịch sử Đảng Trung ương (nay là Viện Lịch sử Đảng).",
            "Phân biệt rõ: Phương pháp lịch sử phản ánh sự kiện sinh động, cụ thể; Phương pháp logic khái quát bản chất, quy luật.",
            "Nguyên tắc phương pháp luận tối cao là đứng trên lập trường chủ nghĩa Mác-Lênin, tư tưởng Hồ Chí Minh.",
            "Thực tiễn cách mạng Việt Nam chính là thước đo kiểm nghiệm tính đúng đắn của đường lối Đảng."
        ],
        quizzes: [
            {
                question: "Tác phẩm lịch sử phong trào cộng sản Đông Dương xuất bản năm 1933 do ai biên soạn?",
                options: [
                    "Nguyễn Ai Quốc",
                    "Trần Phú",
                    "Hà Huy Tập",
                    "Lê Hồng Phong"
                ],
                correctAnswer: 2,
                explanation: "Tác phẩm 'Sơ khảo lịch sử phong trào cộng sản Đông Dương' xuất bản năm 1933 do đồng chí Hà Huy Tập soạn thảo."
            },
            {
                question: "Ban nghiên cứu Lịch sử Đảng Trung ương (nay là Viện Lịch sử Đảng) được thành lập vào năm nào?",
                options: [
                    "Năm 1930",
                    "Năm 1945",
                    "Năm 1954",
                    "Năm 1962"
                ],
                correctAnswer: 3,
                explanation: "Ban nghiên cứu Lịch sử Đảng Trung ương được thành lập năm 1962 nhằm tổ chức tổng kết và biên soạn lịch sử Đảng chính thống."
            },
            {
                question: "Chức năng nào dưới đây giúp người học nhận thức được quy luật ra đời và phát triển của Đảng Cộng sản Việt Nam?",
                options: [
                    "Chức năng giáo dục",
                    "Chức năng nhận thức",
                    "Chức năng dự báo",
                    "Chức năng phê phán"
                ],
                correctAnswer: 1,
                explanation: "Chức năng nhận thức giúp người học trang bị hệ thống tri thức khoa học, hiểu rõ quy luật lịch sử và tính tất yếu của sự lãnh đạo của Đảng."
            },
            {
                question: "Phương pháp nào đi sâu tìm hiểu cái bản chất, cái phổ biến, cái lặp lại của sự vật hiện tượng bằng tư duy khái quát?",
                options: [
                    "Phương pháp lịch sử",
                    "Phương pháp so sánh đối chiếu",
                    "Phương pháp logic",
                    "Phương pháp thống kê phân tích"
                ],
                correctAnswer: 2,
                explanation: "Phương pháp logic gạt bỏ các chi tiết ngẫu nhiên để đi sâu vào bản chất, quy luật chung của sự vật hiện tượng."
            },
            {
                question: "Yêu cầu phương pháp luận tối cao khi nghiên cứu môn Lịch sử Đảng Cộng sản Việt Nam là gì?",
                options: [
                    "Chỉ cần khách quan tuyệt đối không đứng trên lập trường nào",
                    "Đứng trên lập trường của giai cấp vô sản và dân tộc, trung thực và khách quan khoa học",
                    "Chỉ sử dụng tài liệu lưu trữ nước ngoài để đánh giá",
                    "Chỉ nghiên cứu các thắng lợi, bỏ qua các sai lầm thất bại"
                ],
                correctAnswer: 1,
                explanation: "Khoa học Lịch sử Đảng yêu cầu sự kết hợp nhuần nhuyễn giữa tính đảng (lập trường giai cấp) và tính khoa học (trung thực, khách quan)."
            }
        ]
    },
    {
        id: 2,
        title: "Đảng Cộng sản Việt Nam ra đời và Cương lĩnh chính trị đầu tiên của Đảng (2/1930)",
        shortTitle: "Đảng ra đời & Cương lĩnh đầu tiên",
        description: "Bối cảnh lịch sử, vai trò chuẩn bị của Nguyễn Ái Quốc, quá trình hội nghị thành lập Đảng và nội dung Cương lĩnh chính trị đầu tiên.",
        objectives: {
            knowledge: "Nắm vững bối cảnh thế giới và Việt Nam cuối thế kỷ XIX đầu thế kỷ XX; hiểu rõ 3 sự chuẩn bị (chính trị, tư tưởng, tổ chức) của Nguyễn Ái Quốc; nắm được nội dung Cương lĩnh tháng 2/1930.",
            skills: "Phân tích được nguyên nhân thất bại của các phong trào yêu nước trước 1930; phân biệt được đặc điểm giai cấp xã hội Việt Nam thời kỳ thuộc địa.",
            attitude: "Biết ơn công lao vĩ đại của Chủ tịch Hồ Chí Minh; kính trọng các chiến sĩ cách mạng tiền bối đã đặt nền móng cho Đảng."
        },
        sections: [
            {
                title: "Bối cảnh lịch sử và sự phân hóa xã hội Việt Nam dưới ách Pháp",
                summary: "Sự xâm lược của Pháp năm 1858 biến Việt Nam thành xã hội thuộc địa nửa phong kiến, xuất hiện các giai cấp mới và mâu thuẫn giai cấp sâu sắc.",
                keyPoints: [
                    "Pháp áp đặt chế độ chính trị chuyên chế, khai thác kinh tế bóc lột và chính sách văn hóa ngu dân.",
                    "Xã hội phân hóa thành địa chủ, nông dân (90% dân số bị bóc lột nặng nề), công nhân (ra đời sớm, xuất thân từ nông dân), tư sản và tiểu tư sản.",
                    "Mâu thuẫn chủ yếu nhất: Toàn thể dân tộc Việt Nam với thực dân Pháp xâm lược và tay sai phản động."
                ],
                takeaway: "Sự thất bại của phong trào Cần Vương, Yên Thế, Đông Du, Duy Tân đặt ra yêu cầu cấp thiết phải có con đường cứu nước mới theo khuynh hướng vô sản."
            },
            {
                title: "Nguyễn Ái Quốc chuẩn bị các điều kiện thành lập Đảng",
                summary: "Từ năm 1911 đến 1929, Nguyễn Ái Quốc bôn ba tìm đường cứu nước, tiếp thu chủ nghĩa Mác-Lênin và chuẩn bị mọi mặt cho sự ra đời của Đảng.",
                keyPoints: [
                    "Chuẩn bị tư tưởng: Tuyên truyền chủ nghĩa Mác-Lênin vào Việt Nam, khẳng định cách mạng giải phóng dân tộc thuộc địa là một bộ phận của cách mạng vô sản thế giới.",
                    "Chuẩn bị chính trị: Phác thảo đường lối cách mạng qua tác phẩm 'Đường Kách mệnh' (1927), xác định công-nông là gốc của cách mệnh.",
                    "Chuẩn bị tổ chức: Thành lập Hội Việt Nam Cách mạng Thanh niên (6/1925) tại Quảng Châu để đào tạo, huấn luyện cán bộ đưa về nước."
                ],
                takeaway: "Nguyễn Ái Quốc đã kết hợp xuất sắc lý luận Mác - Lênin với phong trào yêu nước và phong trào công nhân để tạo tiền đề trực tiếp cho Đảng."
            },
            {
                title: "Hội nghị thành lập Đảng và Cương lĩnh chính trị đầu tiên",
                summary: "Sự ra đời của 3 tổ chức cộng sản năm 1929 đòi hỏi phải thống nhất. Hội nghị hợp nhất diễn ra từ 6/1 đến 7/2/1930 tại Hương Cảng dưới sự chủ trì của Nguyễn Ái Quốc.",
                keyPoints: [
                    "Thống nhất 3 tổ chức thành một chính đảng duy nhất lấy tên là Đảng Cộng sản Việt Nam.",
                    "Thông qua Cương lĩnh chính trị đầu tiên (Chánh cương vắn tắt, Sách lược vắn tắt) do Nguyễn Ái Quốc soạn thảo.",
                    "Xác định mục tiêu chiến lược: Làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản."
                ],
                takeaway: "Việc thành lập Đảng chấm dứt thời kỳ khủng hoảng đường lối cứu nước kéo dài hàng thập kỷ của cách mạng Việt Nam."
            }
        ],
        keyTerms: [
            {
                term: "Hội Việt Nam Cách mạng Thanh niên",
                definition: "Tổ chức cách mạng do Nguyễn Ái Quốc thành lập vào tháng 6 năm 1925 tại Quảng Châu, Trung Quốc, nhằm chuẩn bị về mặt tổ chức cho Đảng.",
                memoryHint: "Tổ chức tiền thân của Đảng Cộng sản Việt Nam."
            },
            {
                term: "Đường Kách mệnh (1927)",
                definition: "Tác phẩm tập hợp các bài giảng của Nguyễn Ái Quốc tại các lớp huấn luyện cán bộ cách mạng Đông Dương ở Quảng Châu, vạch ra đường lối lý luận cốt lõi.",
                memoryHint: "Cuốn sách đặt nền tảng lý luận chính trị cho cách mạng Việt Nam."
            },
            {
                term: "Ba tổ chức cộng sản",
                definition: "Đông Dương Cộng sản Đảng (6/1929), An Nam Cộng sản Đảng (11/1929) và Đông Dương Cộng sản Liên đoàn (9/1929) hoạt động chia rẽ trước khi hợp nhất.",
                memoryHint: "Tiền đề tổ chức cho sự ra đời của Đảng Cộng sản duy nhất."
            },
            {
                term: "Cương lĩnh chính trị đầu tiên",
                definition: "Văn kiện lịch sử do Nguyễn Ái Quốc soạn thảo được Hội nghị thành lập Đảng thông qua tháng 2/1930, xác định con đường đi lên CNCS bỏ qua CNTB.",
                memoryHint: "Chánh cương vắn tắt, Sách lược vắn tắt tháng 2/1930."
            },
            {
                term: "Mâu thuẫn chủ yếu",
                definition: "Mâu thuẫn giữa toàn thể dân tộc Việt Nam với thực dân Pháp xâm lược và bọn tay sai phản động, quyết định tính chất giải phóng dân tộc của cách mạng.",
                memoryHint: "Mâu thuẫn Dân tộc Việt Nam >< Thực dân Pháp."
            }
        ],
        flashcards: [
            {
                question: "Nguyễn Ái Quốc đã chuẩn bị những điều kiện gì để thành lập Đảng Cộng sản Việt Nam?",
                answer: "3 sự chuẩn bị: (1) Tư tưởng – truyền bá chủ nghĩa Mác-Lênin vào Việt Nam; (2) Chính trị – tác phẩm 'Đường Kách mệnh' (1927) vạch đường lối; (3) Tổ chức – thành lập Hội Việt Nam Cách mạng Thanh niên (6/1925) tại Quảng Châu.",
                hint: "Tư tưởng – Chính trị – Tổ chức"
            },
            {
                question: "Hội nghị thành lập Đảng diễn ra ở đâu, khi nào và ai chủ trì?",
                answer: "Họp tại Cửu Long (Hương Cảng, Hồng Kông) từ ngày 6/1 đến 7/2/1930, dưới sự chủ trì của Nguyễn Ái Quốc với tư cách phái viên Quốc tế Cộng sản.",
                hint: "Hương Cảng – 6/1 đến 7/2/1930 – Nguyễn Ái Quốc"
            },
            {
                question: "Ba tổ chức cộng sản hợp nhất thành Đảng Cộng sản Việt Nam là những tổ chức nào?",
                answer: "Đông Dương Cộng sản Đảng (6/1929), An Nam Cộng sản Đảng (11/1929) và Đông Dương Cộng sản Liên đoàn (9/1929).",
                hint: "ĐDCSD (6/1929) + ANCSD (11/1929) + ĐDCSLĐ (9/1929)"
            },
            {
                question: "Cương lĩnh chính trị đầu tiên (2/1930) xác định lực lượng nòng cốt (gốc) của cách mạng là gì?",
                answer: "Công nhân và nông dân là hai lực lượng nòng cốt (cái gốc) của cách mạng, đồng thời liên lạc với tiểu tư sản, trí thức và trung nông.",
                hint: "Gốc = Công nhân + Nông dân; liên lạc tiểu tư sản, trí thức"
            },
            {
                question: "Chi bộ cộng sản đầu tiên ở Việt Nam được thành lập khi nào, ở đâu và gồm mấy đảng viên?",
                answer: "Tháng 3/1929 tại nhà số 5D Hàm Long, Hà Nội, gồm 7 đảng viên thuộc Kỳ bộ Hội Việt Nam Cách mạng Thanh niên Bắc Kỳ.",
                hint: "3/1929 – 5D Hàm Long, Hà Nội – 7 đảng viên"
            }
        ],
        vietnamConnection: "Hội nghị thành lập Đảng được xem là bước ngoặt vĩ đại nhất của lịch sử cách mạng Việt Nam hiện đại, đưa giai cấp vô sản Việt Nam chính thức bước lên vũ đài chính trị làm chủ sứ mệnh giải phóng dân tộc.",
        essayQuestions: [
            "Phân tích vai trò của Nguyễn Ái Quốc đối với sự thành lập Đảng Cộng sản Việt Nam.",
            "Làm rõ tính đúng đắn, độc lập, tự chủ và sáng tạo của Cương lĩnh chính trị đầu tiên của Đảng tháng 2/1930.",
            "Tại sao nói sự ra đời của Đảng Cộng sản Việt Nam đã chấm dứt cuộc khủng hoảng về đường lối cứu nước đầu thế kỷ XX?"
        ],
        examTips: [
            "Ghi nhớ địa điểm thành lập Đảng: Cửu Long (Hương Cảng, nay là Hồng Kông, Trung Quốc).",
            "Mốc thời gian Hội nghị hợp nhất diễn ra từ ngày 6/1 đến ngày 7/2/1930.",
            "Phân biệt rõ 3 tổ chức cộng sản trước khi hợp nhất, đặc biệt Đông Dương Cộng sản Đảng thành lập chi bộ đầu tiên tháng 3/1929.",
            "Nhiệm vụ cốt lõi của Cương lĩnh đầu tiên: Chống đế quốc giành độc lập đặt lên hàng đầu, kết hợp chống phong kiến giành ruộng đất.",
            "Lực lượng cách mạng theo Cương lĩnh gồm Công - Nông làm gốc, đồng thời liên lạc tiểu tư sản, trí thức và trung nông."
        ],
        quizzes: [
            {
                question: "Chi bộ cộng sản đầu tiên ở Việt Nam được thành lập vào thời gian nào và ở đâu?",
                options: [
                    "Tháng 3/1929 tại Hà Nội",
                    "Tháng 6/1925 tại Quảng Châu",
                    "Tháng 2/1930 tại Hương Cảng",
                    "Tháng 10/1930 tại Nghệ An"
                ],
                correctAnswer: 0,
                explanation: "Tháng 3/1929, tại nhà số 5D Hàm Long, Hà Nội, chi bộ cộng sản đầu tiên được thành lập gồm 7 đảng viên thuộc Kỳ bộ Hội VN Cách mạng Thanh niên Bắc Kỳ."
            },
            {
                question: "Nguyễn Ái Quốc thành lập Hội Việt Nam Cách mạng Thanh niên vào thời gian nào?",
                options: [
                    "Tháng 5/1911",
                    "Tháng 6/1925",
                    "Tháng 2/1927",
                    "Tháng 2/1930"
                ],
                correctAnswer: 1,
                explanation: "Hội Việt Nam Cách mạng Thanh niên được Nguyễn Ái Quốc thành lập vào tháng 6/1925 tại Quảng Châu, Trung Quốc."
            },
            {
                question: "Hội nghị thành lập Đảng Cộng sản Việt Nam do ai chủ trì?",
                options: [
                    "Trần Phú",
                    "Trịnh Đình Cửu",
                    "Nguyễn Ái Quốc",
                    "Nguyễn Đức Cảnh"
                ],
                correctAnswer: 2,
                explanation: "Hội nghị hợp nhất các tổ chức cộng sản họp tại Cửu Long (Hương Cảng) từ ngày 6/1 đến 7/2/1930 dưới sự chủ trì của đồng chí Nguyễn Ái Quốc với tư cách phái viên của Quốc tế Cộng sản."
            },
            {
                question: "Cương lĩnh chính trị đầu tiên của Đảng (2/1930) xác định lực lượng nòng cốt (gốc) của cách mạng gồm những giai cấp nào?",
                options: [
                    "Công nhân, nông dân, tiểu tư sản và trí thức",
                    "Công nhân và nông dân",
                    "Công nhân, nông dân và tư sản dân tộc",
                    "Toàn thể nhân dân không phân biệt giai cấp"
                ],
                correctAnswer: 1,
                explanation: "Cương lĩnh xác định công nhân và nông dân là hai lực lượng nòng cốt, là cái gốc của cách mạng vô sản."
            },
            {
                question: "Đại hội lần thứ mấy của Đảng quyết định lấy ngày 3 tháng 2 hàng năm làm ngày kỷ niệm thành lập Đảng?",
                options: [
                    "Đại hội I (1935)",
                    "Đại hội II (1951)",
                    "Đại hội III (1960)",
                    "Đại hội IV (1976)"
                ],
                correctAnswer: 2,
                explanation: "Đại hội đại biểu toàn quốc lần thứ III của Đảng (tháng 9/1960) đã ra nghị quyết quyết định lấy ngày 3 tháng 2 dương lịch làm ngày kỷ niệm thành lập Đảng."
            }
        ]
    },
    {
        id: 3,
        title: "Đảng lãnh đạo quá trình đấu tranh giành chính quyền (1930 - 1945)",
        shortTitle: "Đấu tranh giành chính quyền 1930-1945",
        description: "Các cao trào cách mạng 1930-1931, phong trào dân chủ 1936-1939, phong trào giải phóng dân tộc 1939-1945 và cuộc Tổng khởi nghĩa Tháng Tám 1945.",
        objectives: {
            knowledge: "Hiểu diễn biến các phong trào cách mạng lớn chuẩn bị cho giành chính quyền; nắm được bước chuyển hướng chỉ đạo chiến lược giai đoạn 1939-1945; hiểu ý nghĩa của Cách mạng Tháng Tám.",
            skills: "Phân tích được sự khác biệt giữa Luận cương chính trị (10/1930) với Cương lĩnh đầu tiên; đúc rút bài học kinh nghiệm từ Cách mạng Tháng Tám.",
            attitude: "Khâm phục tinh thần kiên cường, bất khuất của nhân dân ta trước ách thống trị của Pháp - Nhật và sự lãnh đạo tài tình của Đảng."
        },
        sections: [
            {
                title: "Phong trào cách mạng 1930 - 1931 và Luận cương chính trị (10/1930)",
                summary: "Cuộc khủng hoảng kinh tế toàn cầu thổi bùng ngọn lửa đấu tranh của công-nông, dẫn đến cao trào 1930-1931 với đỉnh cao Xô viết Nghệ - Tĩnh.",
                keyPoints: [
                    "Đỉnh cao Xô viết Nghệ - Tĩnh: Thiết lập chính quyền kiểu mới của dân, thực hiện các quyền tự do dân chủ tại Nghệ An, Hà Tĩnh.",
                    "Luận cương chính trị tháng 10/1930 do Trần Phú soạn thảo xác định mục tiêu làm cách mạng Đông Dương tiến thẳng lên XHCN.",
                    "Luận cương có hạn chế: Chưa đặt nhiệm vụ giải phóng dân tộc lên hàng đầu; nặng về đấu tranh giai cấp và chưa đánh giá đúng vai trò tiểu tư sản, tư sản dân tộc."
                ],
                takeaway: "Cao trào 1930-1931 là cuộc tổng diễn tập đầu tiên chuẩn bị trực tiếp cho Cách mạng Tháng Tám."
            },
            {
                title: "Phong trào dân chủ 1936 - 1939 và cuộc chuyển hướng chiến lược 1939 - 1945",
                summary: "Đảng tận dụng điều kiện thuận lợi khi chính phủ Mặt trận Nhân dân Pháp lên nắm quyền để đấu tranh đòi dân sinh, dân chủ; sau đó chuyển hướng đặt nhiệm vụ giải phóng dân tộc lên trên hết khi Thế chiến II bùng nổ.",
                keyPoints: [
                    "Phong trào 1936-1939: Đấu tranh công khai, hợp pháp đòi tự do, cơm áo, hòa bình; thành lập Mặt trận Dân chủ Đông Dương.",
                    "Sự chuyển hướng chiến lược (1939-1945): Đóng các cơ sở công khai, chuyển sang hoạt động bí mật. Hội nghị TW 6, 7 và đặc biệt Hội nghị TW 8 (5/1941) do Nguyễn Ái Quốc chủ trì hoàn thành chuyển hướng chỉ đạo chiến lược.",
                    "Thành lập Mặt trận Việt Minh (5/1941) đoàn kết mọi tầng lớp yêu nước chống Pháp - Nhật."
                ],
                takeaway: "Hội nghị TW 8 khẳng định: Nếu không giải quyết được vấn đề dân tộc giải phóng thì quốc gia dân tộc chịu mãi kiếp ngựa trâu."
            },
            {
                title: "Tổng khởi nghĩa Tháng Tám năm 1945 và sự ra đời của nước Việt Nam Dân chủ Cộng hòa",
                summary: "Nhật đảo chính Pháp (3/1945), thời cơ ngàn năm có một xuất hiện khi Nhật đầu hàng Đồng minh. Đảng phát lệnh Tổng khởi nghĩa giành chính quyền trên cả nước.",
                keyPoints: [
                    "Chỉ thị 'Nhật - Pháp bắn nhau và hành động của chúng ta' (12/3/1945) phát động cao trào kháng Nhật cứu nước.",
                    "Tổng khởi nghĩa diễn ra thần tốc từ 14 đến 28/8/1945, giành chính quyền tại Hà Nội (19/8), Huế (23/8), Sài Gòn (25/8).",
                    "Ngày 2/9/1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình, khai sinh nước Việt Nam Dân chủ Cộng hòa."
                ],
                takeaway: "Cách mạng Tháng Tám thắng lợi đập tan xiềng xích thực dân hơn 80 năm và ách thống trị phong kiến hàng ngàn năm."
            }
        ],
        keyTerms: [
            {
                term: "Xô viết Nghệ - Tĩnh",
                definition: "Chính quyền tự quản của nhân dân lao động được thành lập tại một số xã thuộc Nghệ An và Hà Tĩnh trong cao trào cách mạng 1930-1931.",
                memoryHint: "Đỉnh cao của phong trào cách mạng 1930-1931."
            },
            {
                term: "Luận cương chính trị (10/1930)",
                definition: "Văn kiện do Trần Phú soạn thảo tại Hội nghị Trung ương tháng 10/1930, đổi tên Đảng thành Đảng Cộng sản Đông Dương.",
                memoryHint: "Luận cương của Trần Phú, nhấn mạnh thổ địa cách mạng."
            },
            {
                term: "Mặt trận Việt Minh",
                definition: "Tên viết tắt của Việt Nam Độc lập Đồng minh Hội, được thành lập theo quyết định của Hội nghị Trung ương 8 (5/1941) nhằm quy tụ mọi lực lượng yêu nước chống đế quốc.",
                memoryHint: "Mặt trận đoàn kết dân tộc thành lập tháng 5/1941."
            },
            {
                term: "Thời cơ cách mạng (Thời cơ chín muồi)",
                definition: "Khoảng thời gian cực ngắn từ khi phát xít Nhật đầu hàng Đồng minh (15/8) đến trước khi quân Đồng minh vào Đông Dương giải giáp quân Nhật (đầu tháng 9/1945).",
                memoryHint: "Thời cơ ngàn năm có một của Cách mạng Tháng Tám."
            },
            {
                term: "Tuyên ngôn Độc lập",
                definition: "Văn kiện lịch sử do Chủ tịch Hồ Chí Minh soạn thảo và đọc ngày 2/9/1945, công bố quyền độc lập, tự do của dân tộc trước toàn thế giới.",
                memoryHint: "Khai sinh nước Việt Nam Dân chủ Cộng hòa."
            }
        ],
        flashcards: [
            {
                question: "Đỉnh cao của cao trào cách mạng 1930-1931 là gì và diễn ra ở đâu?",
                answer: "Xô viết Nghệ-Tĩnh – chính quyền tự quản của nhân dân lao động tại các xã thuộc Nghệ An và Hà Tĩnh, thực hiện các quyền tự do dân chủ. Đây là cuộc tổng diễn tập đầu tiên chuẩn bị cho Cách mạng Tháng Tám.",
                hint: "Xô viết Nghệ-Tĩnh = tổng diễn tập thứ nhất"
            },
            {
                question: "Hội nghị TW 8 (5/1941) quyết định điều gì quan trọng nhất?",
                answer: "Hoàn thành chuyển hướng chỉ đạo chiến lược, đặt nhiệm vụ giải phóng dân tộc lên hàng đầu (trên đấu tranh giai cấp), thành lập Mặt trận Việt Minh, chuẩn bị trực tiếp cho Tổng khởi nghĩa.",
                hint: "Dân tộc > Giai cấp – Thành lập Việt Minh tháng 5/1941"
            },
            {
                question: "Luận cương chính trị (10/1930) do ai soạn thảo và có hạn chế gì so với Cương lĩnh đầu tiên?",
                answer: "Do Trần Phú soạn thảo. Hạn chế: Chưa đặt nhiệm vụ giải phóng dân tộc lên hàng đầu; nặng về đấu tranh giai cấp; chưa đánh giá đúng vai trò của tiểu tư sản và tư sản dân tộc.",
                hint: "Trần Phú – Nặng giai cấp, nhẹ dân tộc"
            },
            {
                question: "Thời cơ ngàn năm có một của Cách mạng Tháng Tám tồn tại trong khoảng thời gian nào?",
                answer: "Từ sau ngày 15/8/1945 (Nhật đầu hàng Đồng minh) đến trước khi quân Đồng minh (Tưởng, Anh) vào Đông Dương giải giáp quân Nhật (đầu tháng 9/1945).",
                hint: "15/8/1945 (Nhật đầu hàng) → trước đầu tháng 9/1945"
            },
            {
                question: "Tổng khởi nghĩa Tháng Tám giành chính quyền tại các thành phố lớn theo thứ tự nào?",
                answer: "Hà Nội (19/8/1945) → Huế (23/8/1945) → Sài Gòn (25/8/1945). Ngày 2/9/1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình.",
                hint: "HN 19/8 → Huế 23/8 → SG 25/8 → 2/9 Tuyên ngôn Độc lập"
            }
        ],
        vietnamConnection: "Cách mạng Tháng Tám là thắng lợi của nghệ thuật khởi nghĩa toàn dân dưới sự lãnh đạo của Đảng Cộng sản, là bài học vô giá về chớp thời cơ và phát huy sức mạnh khối đại đoàn kết toàn dân tộc.",
        essayQuestions: [
            "So sánh nội dung Cương lĩnh chính trị đầu tiên (2/1930) của Nguyễn Ái Quốc và Luận cương chính trị (10/1930) của Trần Phú. Làm rõ những điểm khác biệt lớn.",
            "Phân tích nội dung và ý nghĩa lịch sử của cuộc chuyển hướng chỉ đạo chiến lược cách mạng của Đảng giai đoạn 1939 - 1945.",
            "Hãy làm rõ nguyên nhân thắng lợi, ý nghĩa lịch sử và các bài học kinh nghiệm lớn của Cách mạng Tháng Tám năm 1945."
        ],
        examTips: [
            "Ghi nhớ Trần Phú là Tổng Bí thư đầu tiên của Đảng (bầu tháng 10/1930).",
            "Mốc chuyển hướng chiến lược hoàn thành tại Hội nghị TW 8 (5/1941) họp tại Pác Bó, Cao Bằng.",
            "Phát lệnh Tổng khởi nghĩa dựa trên quyết định của Hội nghị toàn quốc của Đảng (Tân Trào, 13-15/8/1945) và Đại hội Quốc dân (16/8/1945).",
            "Nhớ kỹ mốc giành chính quyền tại 4 tỉnh sớm nhất cả nước: Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam (18/8/1945).",
            "Tính chất Cách mạng Tháng Tám là cách mạng giải phóng dân tộc mang tính chất dân chủ mới."
        ],
        quizzes: [
            {
                question: "Ai là Tổng Bí thư đầu tiên của Đảng Cộng sản Việt Nam?",
                options: [
                    "Nguyễn Ái Quốc",
                    "Trần Phú",
                    "Lê Hồng Phong",
                    "Nguyễn Văn Cừ"
                ],
                correctAnswer: 1,
                explanation: "Tháng 10/1930, Trần Phú được bầu làm Tổng Bí thư đầu tiên của Ban Chấp hành Trung ương Đảng lâm thời."
            },
            {
                question: "Hội nghị Ban Chấp hành Trung ương lần thứ mấy của Đảng (thời kỳ 1939-1945) đã hoàn thành việc chuyển hướng chỉ đạo chiến lược cách mạng?",
                options: [
                    "Hội nghị lần thứ 6 (11/1939)",
                    "Hội nghị lần thứ 7 (11/1940)",
                    "Hội nghị lần thứ 8 (5/1941)",
                    "Hội nghị lần thứ 9 (1945)"
                ],
                correctAnswer: 2,
                explanation: "Hội nghị Trung ương 8 (tháng 5/1941) tại Pác Bó (Cao Bằng) do Nguyễn Ái Quốc chủ trì đã hoàn thành chủ trương chuyển hướng chỉ đạo chiến lược đặt nhiệm vụ giải phóng dân tộc lên trên hết."
            },
            {
                question: "Chỉ thị 'Nhật - Pháp bắn nhau và hành động của chúng ta' được Ban Thường vụ Trung ương Đảng ban hành vào thời gian nào?",
                options: [
                    "Ngày 9/3/1945",
                    "Ngày 12/3/1945",
                    "Ngày 15/8/1945",
                    "Ngày 2/9/1945"
                ],
                correctAnswer: 1,
                explanation: "Ngay sau khi Nhật đảo chính Pháp ngày 9/3/1945, Ban Thường vụ Trung ương Đảng họp và ra chỉ thị lịch sử 'Nhật - Pháp bắn nhau và hành động của chúng ta' vào ngày 12/3/1945."
            },
            {
                question: "Bốn tỉnh giành được chính quyền sớm nhất trong cuộc Tổng khởi nghĩa Tháng Tám 1945 vào ngày 18/8 là những tỉnh nào?",
                options: [
                    "Hà Nội, Huế, Sài Gòn, Hải Phòng",
                    "Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam",
                    "Tuyên Quang, Thái Nguyên, Cao Bằng, Lạng Sơn",
                    "Quảng Ninh, Nghệ An, Thanh Hóa, Cần Thơ"
                ],
                correctAnswer: 1,
                explanation: "Ngày 18/8/1945, nhân dân 4 tỉnh Bắc Giang, Hải Dương, Hà Tĩnh và Quảng Nam đã nổi dậy giành chính quyền cấp tỉnh sớm nhất cả nước."
            },
            {
                question: "Thời cơ ngàn năm có một của Cách mạng Tháng Tám năm 1945 xuất hiện và tồn tại trong khoảng thời gian nào?",
                options: [
                    "Từ khi Nhật đảo chính Pháp đến khi Nhật đầu hàng Đồng minh",
                    "Từ khi Nhật đầu hàng Đồng minh đến trước khi quân Đồng minh vào giải giáp quân Nhật ở Đông Dương",
                    "Từ khi quân Pháp nổ súng trở lại miền Nam đến khi Hiệp định sơ bộ được ký",
                    "Từ khi phát xít Đức đầu hàng đến khi phát xít Nhật đầu hàng"
                ],
                correctAnswer: 1,
                explanation: "Thời cơ cách mạng tồn tại từ sau ngày 15/8 (Nhật đầu hàng) đến trước khi quân Đồng minh (Tưởng, Anh) kéo vào Việt Nam (đầu tháng 9/1945)."
            }
        ]
    },
    {
        id: 4,
        title: "Đảng lãnh đạo xây dựng, bảo vệ chính quyền cách mạng và kháng chiến chống thực dân Pháp (1945 - 1954)",
        shortTitle: "Kháng chiến chống Pháp 1945-1954",
        description: "Bảo vệ chính quyền cách mạng non trẻ trước thế 'ngàn cân treo sợi tóc', đề ra đường lối kháng chiến toàn quốc và lãnh đạo kháng chiến giành thắng lợi.",
        objectives: {
            knowledge: "Nắm vững tình hình nước ta sau Cách mạng Tháng Tám; hiểu rõ các biện pháp ứng phó ngoại giao khôn khéo của Đảng (1945-1946); hiểu nội dung đường lối kháng chiến toàn quốc và ý nghĩa chiến thắng Điện Biên Phủ.",
            skills: "Phân tích được tính chất biện chứng của các quyết sách ngoại giao (Hòa để tiến, Nhân nhượng có nguyên tắc); rút ra bài học về chiến tranh nhân dân.",
            attitude: "Kính phục ý chí tự lực tự cường của quân dân ta dưới sự lãnh đạo của Đảng; tự hào về chiến thắng Điện Biên Phủ chấn động địa cầu."
        },
        sections: [
            {
                title: "Bảo vệ chính quyền cách mạng non trẻ (1945 - 1946) trước thế 'ngàn cân treo sợi tóc'",
                summary: "Nước VNDCCH vừa ra đời đã đối mặt với giặc đói, giặc dốt và đặc biệt là giặc ngoại xâm (20 vạn quân Tưởng ở miền Bắc, quân Anh-Pháp ở miền Nam).",
                keyPoints: [
                    "Thực hiện các biện pháp cấp bách: 'Hũ gạo tiết kiệm', tăng gia sản xuất diệt giặc đói; phong trào 'Bình dân học vụ' diệt giặc dốt.",
                    "Sách lược ngoại giao khôn khéo: Hòa hoãn với quân Tưởng ở miền Bắc để tập trung đánh Pháp ở miền Nam (trước 6/3/1946).",
                    "Chủ động ký Hiệp định Sơ bộ (6/3/1946) và Tạm ước (14/9/1946) để 'Hòa với Pháp' nhằm gạt 20 vạn quân Tưởng về nước, giành thời gian chuẩn bị kháng chiến."
                ],
                takeaway: "Đây là bài học kinh điển về sự kiên định nguyên tắc độc lập dân tộc nhưng linh hoạt nhân nhượng về sách lược."
            },
            {
                title: "Đường lối kháng chiến toàn quốc và các chiến dịch lớn (1946 - 1950)",
                summary: "Pháp bội ước nổ súng lấn tới. Đêm 19/12/1946, Chủ tịch Hồ Chí Minh ra Lời kêu gọi toàn quốc kháng chiến. Đảng định hình đường lối kháng chiến trường kỳ.",
                keyPoints: [
                    "Đường lối kháng chiến toàn quốc: Toàn dân, toàn diện, trường kỳ và tự lực cánh sinh, kết hợp tranh thủ sự ủng hộ quốc tế.",
                    "Đánh bại chiến lược 'đánh nhanh thắng nhanh' của Pháp qua chiến thắng Việt Bắc thu đông 1947.",
                    "Chiến dịch Biên Giới Thu Đông 1950 giải phóng tuyến biên giới Việt - Trung, khai thông đường liên lạc quốc tế, giúp ta giành thế chủ động chiến lược."
                ],
                takeaway: "Chiến tranh nhân dân toàn dân toàn diện là vũ khí sắc bén nhất đánh bại sức mạnh quân sự hiện đại của thực dân Pháp."
            },
            {
                title: "Đại hội II của Đảng và chiến thắng Điện Biên Phủ (1951 - 1954)",
                summary: "Đại hội đại biểu toàn quốc lần thứ II (2/1951) đưa Đảng ra hoạt động công khai lấy tên là Đảng Lao động Việt Nam; Đảng tập trung lãnh đạo tổng tiến công đưa kháng chiến đến thắng lợi hoàn toàn.",
                keyPoints: [
                    "Đại hội II (1951) quyết định xây dựng Đảng Lao động Việt Nam, hoàn thiện đường lối cách mạng dân tộc dân chủ nhân dân.",
                    "Cuộc tiến công chiến lược Đông Xuân 1953-1954 và chiến thắng Điện Biên Phủ lừng lẫy (7/5/1954) đập tan kế hoạch Navarre.",
                    "Ký kết Hiệp định Giơ-ne-vơ (21/7/1954) lập lại hòa bình ở Đông Dương, giải phóng hoàn toàn miền Bắc."
                ],
                takeaway: "Điện Biên Phủ là cái mốc bằng vàng của lịch sử dân tộc, chấm dứt hoàn toàn sự thống trị của Pháp tại Đông Dương."
            }
        ],
        keyTerms: [
            {
                term: "Ngàn cân treo sợi tóc",
                definition: "Thuật ngữ mô tả tình thế hiểm nghèo, cực kỳ nguy kịch của nước Việt Nam Dân chủ Cộng hòa giai đoạn 1945-1946 khi đối mặt cùng lúc với ba loại giặc: đói, dốt và ngoại xâm.",
                memoryHint: "Tình thế hiểm nghèo của chính quyền non trẻ năm 1945."
            },
            {
                term: "Hiệp định Sơ bộ (6/3/1946)",
                definition: "Hiệp định ký giữa đại diện Việt Nam (Hồ Chí Minh) và Pháp (Sainteny), chấp nhận hòa hoãn để đuổi quân Tưởng về nước.",
                memoryHint: "Hiệp định ngoại giao chọn sách lược 'Hòa để tiến'."
            },
            {
                term: "Kháng chiến toàn diện",
                definition: "Kháng chiến trên tất cả các mặt trận: quân sự, chính trị, kinh tế, văn hóa và ngoại giao, trong đó quân sự đóng vai trò then chốt.",
                memoryHint: "Đấu tranh trên mọi mặt trận nhằm phát huy sức mạnh tổng hợp."
            },
            {
                term: "Đại hội II của Đảng (1951)",
                definition: "Đại hội tổ chức tại Tuyên Quang, quyết định đổi tên Đảng thành Đảng Lao động Việt Nam và đưa Đảng ra hoạt động công khai.",
                memoryHint: "Đại hội kháng chiến thắng lợi, thành lập Đảng Lao động Việt Nam."
            },
            {
                term: "Chiến dịch Điện Biên Phủ (1954)",
                definition: "Chiến dịch quân sự quy mô lớn nhất của quân dân ta, tiêu diệt hoàn toàn tập đoàn cứ điểm mạnh nhất của Pháp, giành thắng lợi quyết định quyết định cho cuộc kháng chiến.",
                memoryHint: "Thắng lợi ngày 7/5/1954 đập tan kế hoạch Navarre."
            }
        ],
        flashcards: [
            {
                question: "Sách lược ngoại giao của Đảng trước và sau ngày 6/3/1946 là gì?",
                answer: "Trước 6/3/1946: Hòa hoãn với quân Tưởng ở miền Bắc để tập trung đánh Pháp ở miền Nam. Sau 6/3/1946: Ký Hiệp định Sơ bộ với Pháp để gạt 20 vạn quân Tưởng về nước, giành thời gian chuẩn bị kháng chiến.",
                hint: "Trước: Hòa Tưởng đánh Pháp – Sau: Hòa Pháp đuổi Tưởng"
            },
            {
                question: "Đường lối kháng chiến toàn quốc chống Pháp gồm những yếu tố cốt lõi nào?",
                answer: "Toàn dân – Toàn diện – Trường kỳ – Tự lực cánh sinh, đồng thời tranh thủ sự ủng hộ quốc tế. Quân sự đóng vai trò then chốt trong kháng chiến toàn diện.",
                hint: "Toàn dân – Toàn diện – Trường kỳ – Tự lực"
            },
            {
                question: "Chiến dịch Biên Giới Thu Đông 1950 có ý nghĩa chiến lược gì?",
                answer: "Giải phóng tuyến biên giới Việt-Trung, khai thông đường liên lạc quốc tế, giúp ta giành thế chủ động chiến lược trong toàn bộ cuộc kháng chiến chống Pháp.",
                hint: "Khai thông biên giới – giành thế chủ động chiến lược"
            },
            {
                question: "Phương châm tác chiến tại Điện Biên Phủ đã thay đổi như thế nào và tại sao quan trọng?",
                answer: "Thay từ 'Đánh nhanh giải quyết nhanh' sang 'Đánh chắc tiến chắc', nhằm bảo đảm chắc thắng, tránh tổn thất không cần thiết – đây là quyết định mang tính quyết định thắng lợi.",
                hint: "Đánh nhanh → Đánh chắc: bảo đảm thắng hoàn toàn"
            },
            {
                question: "Chiến thắng Điện Biên Phủ diễn ra ngày nào và dẫn đến hiệp định nào?",
                answer: "Chiến thắng ngày 7/5/1954, dẫn đến ký kết Hiệp định Giơ-ne-vơ (21/7/1954), lập lại hòa bình ở Đông Dương, lấy vĩ tuyến 17 làm giới tuyến quân sự tạm thời.",
                hint: "7/5/1954 (ĐBP) → Giơ-ne-vơ 21/7/1954"
            }
        ],
        vietnamConnection: "Chiến thắng Điện Biên Phủ là biểu tượng của tinh thần yêu nước nồng nàn và nghệ thuật quân sự đỉnh cao, mở đầu cho sự sụp đổ của chủ nghĩa thực dân cũ trên toàn thế giới.",
        essayQuestions: [
            "Làm rõ tính đúng đắn và sáng tạo của sách lược ngoại giao của Đảng và Chủ tịch Hồ Chí Minh trong giai đoạn 1945 - 1946.",
            "Phân tích nội dung cốt lõi của đường lối kháng chiến toàn quốc chống thực dân Pháp được thể hiện qua các văn kiện của Đảng.",
            "Nêu ý nghĩa lịch sử, nguyên nhân thắng lợi và bài học kinh nghiệm của cuộc kháng chiến chống thực dân Pháp xâm lược (1945 - 1954)."
        ],
        examTips: [
            "Chủ trương đối ngoại trước 6/3/1946 là: Hòa Tưởng để đánh Pháp ở miền Nam.",
            "Chủ trương đối ngoại sau 6/3/1946 là: Hòa Pháp để đuổi quân Tưởng (gạt bớt một kẻ thù nguy hiểm).",
            "Lời kêu gọi toàn quốc kháng chiến được Chủ tịch Hồ Chí Minh viết tại làng Vạn Phúc, Hà Đông và phát đi đêm 19/12/1946.",
            "Đại hội II của Đảng (2/1951) là đại hội đầu tiên được tổ chức trong nước (tại Chiêm Hóa, Tuyên Quang).",
            "Phương châm tác chiến tại Điện Biên Phủ được thay đổi từ 'Đánh nhanh giải quyết nhanh' sang 'Đánh chắc tiến chắc' mang ý nghĩa quyết định thắng lợi."
        ],
        quizzes: [
            {
                question: "Để gạt bớt một kẻ thù nguy hiểm và có thời gian chuẩn bị lực lượng, Đảng đã chủ trương ký kết hiệp định nào với Pháp ngày 6/3/1946?",
                options: [
                    "Hiệp định sơ bộ",
                    "Tạm ước 14/9",
                    "Hiệp định Giơ-ne-vơ",
                    "Hiệp định Paris"
                ],
                correctAnswer: 0,
                explanation: "Hiệp định Sơ bộ ký ngày 6/3/1946 giữa Hồ Chí Minh và Sainteny cho phép 15.000 quân Pháp ra Bắc thay thế quân Tưởng giải giáp quân Nhật, đổi lấy việc Pháp công nhận nước ta là một quốc gia tự do."
            },
            {
                question: "Chủ tịch Hồ Chí Minh viết Lời kêu gọi toàn quốc kháng chiến vào thời gian nào?",
                options: [
                    "Ngày 2/9/1945",
                    "Ngày 6/3/1946",
                    "Đêm 19/12/1946",
                    "Tháng 2/1951"
                ],
                correctAnswer: 2,
                explanation: "Trước sự lấn tới trắng trợn của Pháp, đêm ngày 19/12/1946, Chủ tịch Hồ Chí Minh đã ra Lời kêu gọi toàn quốc kháng chiến phát lệnh chiến đấu trên toàn quốc."
            },
            {
                question: "Chiến dịch nào trong cuộc kháng chiến chống Pháp đã làm thất bại âm mưu 'đánh nhanh thắng nhanh' của địch, bảo vệ an toàn cơ quan đầu não cách mạng?",
                options: [
                    "Chiến dịch Việt Bắc Thu Đông 1947",
                    "Chiến dịch Biên Giới Thu Đông 1950",
                    "Chiến dịch Hòa Bình 1951",
                    "Chiến dịch Điện Biên Phủ 1954"
                ],
                correctAnswer: 0,
                explanation: "Chiến thắng Việt Bắc Thu Đông 1947 đã bẻ gãy gọng kìm tấn công của Pháp lên căn cứ địa Việt Bắc, buộc địch chuyển từ đánh nhanh thắng nhanh sang đánh lâu dài."
            },
            {
                question: "Đại hội đại biểu toàn quốc lần thứ II của Đảng (2/1951) quyết định đổi tên Đảng thành gì?",
                options: [
                    "Đảng Cộng sản Đông Dương",
                    "Đảng Lao động Việt Nam",
                    "Đảng Cộng sản Việt Nam",
                    "Mặt trận Việt Minh"
                ],
                correctAnswer: 1,
                explanation: "Đại hội II của Đảng quyết định tách Đảng Cộng sản Đông Dương để thành lập các đảng riêng ở mỗi nước, tại Việt Nam Đảng lấy tên là Đảng Lao động Việt Nam."
            },
            {
                question: "Hiệp định Giơ-ne-vơ về đình chỉ chiến sự ở Việt Nam được ký kết vào ngày tháng năm nào?",
                options: [
                    "Ngày 7/5/1954",
                    "Ngày 21/7/1954",
                    "Ngày 19/12/1946",
                    "Ngày 27/1/1973"
                ],
                correctAnswer: 1,
                explanation: "Hiệp định Giơ-ne-vơ được ký kết chính thức vào ngày 21/7/1954, lập lại hòa bình tại Đông Dương và lấy vĩ tuyến 17 làm giới tuyến quân sự tạm thời."
            }
        ]
    },
    {
        id: 5,
        title: "Đảng lãnh đạo cách mạng xã hội chủ nghĩa ở miền Bắc và kháng chiến chống Mỹ cứu nước (1954 - 1975)",
        shortTitle: "Kháng chiến chống Mỹ 1954-1975",
        description: "Thực hiện đồng thời hai nhiệm vụ chiến lược: Xây dựng CNXH ở miền Bắc làm hậu phương vững chắc và đấu tranh giải phóng miền Nam thống nhất đất nước.",
        objectives: {
            knowledge: "Hiểu rõ bối cảnh nước ta chia cắt hai miền sau 1954; nắm được nội dung đường lối cách mạng hai miền tại Đại hội III (1960); hiểu diễn biến các chiến lược chiến tranh của Mỹ và thắng lợi mùa Xuân 1975.",
            skills: "Phân tích được mối quan hệ khăng khít, hỗ trợ biện chứng giữa cách mạng miền Bắc và cách mạng miền Nam; tổng kết bài học thắng lợi chống Mỹ.",
            attitude: "Bồi dưỡng lòng yêu nước, khâm phục ý chí quyết tâm 'Không có gì quý hơn độc lập tự do' và tinh thần hy sinh vì sự nghiệp thống nhất đất nước."
        },
        sections: [
            {
                title: "Đường lối cách mạng hai miền và Đại hội III của Đảng (1954 - 1960)",
                summary: "Sau Hiệp định Giơ-ne-vơ, Mỹ hất cẳng Pháp dựng lên chính quyền Ngô Đình Diệm nhằm chia cắt lâu dài nước ta. Đảng đề ra chiến lược cách mạng hai miền phù hợp.",
                keyPoints: [
                    "Phong trào Đồng khởi (1959-1960) bùng nổ mạnh mẽ, khai sinh Mặt trận Dân tộc Giải phóng Miền Nam Việt Nam, chuyển cách mạng miền Nam từ giữ gìn lực lượng sang tiến công.",
                    "Đại hội III của Đảng (9/1960) hoàn thiện đường lối tiến hành đồng thời hai nhiệm vụ chiến lược.",
                    "Vị trí cách mạng từng miền: Cách mạng XHCN ở miền Bắc giữ vai trò quyết định nhất đối với sự nghiệp phát triển cách mạng cả nước; Cách mạng dân tộc dân chủ nhân dân ở miền Nam giữ vai trò quyết định trực tiếp đối với sự nghiệp giải phóng miền Nam."
                ],
                takeaway: "Đây là đường lối độc lập, tự chủ, sáng tạo chưa có tiền lệ trong lịch sử cách mạng vô sản thế giới."
            },
            {
                title: "Đánh bại các chiến lược chiến tranh của đế quốc Mỹ ở miền Nam (1961 - 1973)",
                summary: "Quân và dân ta ở miền Nam dưới sự lãnh đạo của Đảng lần lượt đánh bại các chiến lược quân sự leo thang tinh vi của Mỹ.",
                keyPoints: [
                    "Đánh bại chiến lược 'Chiến tranh đặc biệt' (1961-1965) của Mỹ dựa vào quân đội Sài Gòn và cố vấn Mỹ, bằng các chiến thắng Ấp Bắc, Bình Giã.",
                    "Đánh bại chiến lược 'Chiến tranh cục bộ' (1965-1968) bằng quân viễn chinh Mỹ tham chiến trực tiếp; đỉnh cao là cuộc Tổng tiến công và nổi dậy Tết Mậu Thân 1968 buộc Mỹ phải ngừng ném bom miền Bắc và chấp nhận đàm phán.",
                    "Đánh bại chiến lược 'Việt Nam hóa chiến tranh' (1969-1973), buộc Mỹ ký Hiệp định Paris (27/1/1973) rút toàn bộ quân Mỹ về nước."
                ],
                takeaway: "Thắng lợi ngoại giao tại Paris năm 1973 tạo ra thế trận 'Mỹ cút', mở đường cho thời cơ quyết định 'Ngụy nhào'."
            },
            {
                title: "Cuộc Tổng tiến công và nổi dậy Xuân 1975 giải phóng hoàn toàn miền Nam",
                summary: "Tận dụng thời cơ chiến lược khi quân Mỹ đã rút, Đảng quyết định mở cuộc tổng tiến công chiến lược giải phóng hoàn toàn miền Nam trước mùa mưa năm 1975.",
                keyPoints: [
                    "Chiến dịch Tây Nguyên (tháng 3/1975) mở đầu thắng lợi, tạo bước đột phá thay đổi cục diện chiến tranh.",
                    "Chiến dịch Huế - Đà Nẵng giải phóng dải đất miền Trung và các căn cứ quân sự lớn của địch.",
                    "Chiến dịch Hồ Chí Minh lịch sử giải phóng hoàn toàn Sài Gòn lúc 11h30 ngày 30/4/1975, hoàn thành giải phóng miền Nam, thống nhất đất nước."
                ],
                takeaway: "Thắng lợi 30/4/1975 là mốc son chói lọi, ghi vào lịch sử dân tộc như một trong những trang vẻ vang nhất."
            }
        ],
        keyTerms: [
            {
                term: "Phong trào Đồng khởi (1959-1960)",
                definition: "Cuộc nổi dậy đồng loạt của đồng bào miền Nam chống chính quyền Mỹ-Diệm, bắt đầu từ Mỏ Cày, Bến Tre, chuyển cách mạng miền Nam từ thế giữ gìn lực lượng sang thế tiến công.",
                memoryHint: "Nổi dậy đồng loạt ở Bến Tre năm 1959-1960."
            },
            {
                term: "Đại hội III của Đảng (1960)",
                definition: "Đại hội hoạch định con đường tiến hành đồng thời hai chiến lược cách mạng ở hai miền Nam - Bắc nhằm mục tiêu chung là thống nhất đất nước.",
                memoryHint: "Đại hội hoạch định cách mạng hai miền Nam - Bắc."
            },
            {
                term: "Chiến tranh cục bộ (1965-1968)",
                definition: "Chiến lược chiến tranh của Mỹ đưa quân viễn chinh Mỹ và quân đồng minh trực tiếp tham chiến tại miền Nam, đồng thời tiến hành chiến tranh phá hoại bằng không quân ra miền Bắc.",
                memoryHint: "Mỹ trực tiếp đem quân viễn chinh vào tham chiến."
            },
            {
                term: "Hiệp định Paris (1973)",
                definition: "Hiệp định về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam được ký ngày 27/1/1973, buộc Mỹ rút hết quân và tôn trọng độc lập chủ quyền của Việt Nam.",
                memoryHint: "Hiệp định buộc quân Mỹ phải rút hoàn toàn khỏi nước ta."
            },
            {
                term: "Chiến dịch Hồ Chí Minh",
                definition: "Chiến dịch giải phóng Sài Gòn - Gia Định, chiến dịch quyết định cuối cùng trong Tổng tiến công và nổi dậy Xuân 1975, kết thúc vào trưa ngày 30/4/1975.",
                memoryHint: "Chiến dịch giải phóng Sài Gòn, kết thúc chiến tranh chống Mỹ."
            }
        ],
        flashcards: [
            {
                question: "Đại hội III của Đảng (1960) xác định vai trò cách mạng của từng miền như thế nào?",
                answer: "Cách mạng XHCN ở miền Bắc giữ vai trò quyết định nhất đối với toàn bộ cách mạng cả nước. Cách mạng dân tộc dân chủ nhân dân ở miền Nam giữ vai trò quyết định trực tiếp đối với sự nghiệp giải phóng miền Nam.",
                hint: "Bắc: quyết định nhất cả nước – Nam: quyết định trực tiếp miền Nam"
            },
            {
                question: "Mỹ đã sử dụng những chiến lược chiến tranh nào ở miền Nam Việt Nam theo thứ tự?",
                answer: "(1) Chiến tranh đặc biệt (1961-1965): dùng quân đội Sài Gòn + cố vấn Mỹ; (2) Chiến tranh cục bộ (1965-1968): đưa quân viễn chinh Mỹ vào tham chiến; (3) Việt Nam hóa chiến tranh (1969-1973): rút quân Mỹ, dùng người Việt đánh người Việt.",
                hint: "Đặc biệt → Cục bộ → Việt Nam hóa"
            },
            {
                question: "Tổng tiến công Tết Mậu Thân 1968 có tác động gì đến chính sách của Mỹ?",
                answer: "Buộc Mỹ phải ngừng ném bom miền Bắc và chấp nhận ngồi vào bàn đàm phán Paris, đánh dấu sự phá sản của chiến lược Chiến tranh cục bộ.",
                hint: "Mậu Thân 1968 → Mỹ ngừng ném bom, chấp nhận đàm phán Paris"
            },
            {
                question: "Ba chiến dịch lớn trong Tổng tiến công mùa Xuân 1975 theo thứ tự là gì?",
                answer: "(1) Chiến dịch Tây Nguyên (tháng 3/1975, đột phá Buôn Ma Thuột) → (2) Chiến dịch Huế - Đà Nẵng → (3) Chiến dịch Hồ Chí Minh (giải phóng Sài Gòn 30/4/1975).",
                hint: "Tây Nguyên → Huế-Đà Nẵng → Hồ Chí Minh"
            },
            {
                question: "Vào lúc mấy giờ ngày nào lá cờ cách mạng được cắm trên nóc Dinh Độc Lập?",
                answer: "11 giờ 30 phút ngày 30/4/1975, đánh dấu Chiến dịch Hồ Chí Minh toàn thắng, kết thúc cuộc kháng chiến chống Mỹ cứu nước và thống nhất đất nước.",
                hint: "11h30 ngày 30/4/1975 – Dinh Độc Lập"
            }
        ],
        vietnamConnection: "Chiến thắng 30/4/1975 là ngày hội thống nhất non sông, khẳng định bản lĩnh độc lập, tự chủ và sức mạnh vô địch của khối đại đoàn kết toàn dân tộc dưới sự lãnh đạo của Đảng.",
        essayQuestions: [
            "Phân tích vị trí và mối quan hệ biện chứng của cách mạng hai miền Nam - Bắc được xác định tại Đại hội lần thứ III của Đảng (9/1960).",
            "Nêu đặc điểm nổi bật và quá trình quân dân ta đánh bại các chiến lược chiến tranh tiêu biểu của đế quốc Mỹ ở miền Nam giai đoạn 1961 - 1973.",
            "Trình bày hoàn cảnh lịch sử, nội dung chủ trương chỉ đạo chiến lược giải phóng miền Nam của Đảng trong những năm 1975 - 1976."
        ],
        examTips: [
            "Cách mạng miền Bắc giữ vai trò quyết định nhất; Cách mạng miền Nam giữ vai trò quyết định trực tiếp.",
            "Tết Mậu Thân 1968 đánh dấu sự sụp đổ của chiến lược Chiến tranh cục bộ, buộc Mỹ phải ngồi vào bàn đàm phán Paris.",
            "Điện Biên Phủ trên không (12/1972) đập tan cuộc tập kích B-52 của Mỹ vào Hà Nội, Hải Phòng, buộc Mỹ phải ký Hiệp định Paris.",
            "Trật tự giải phóng các chiến dịch lớn Xuân 1975 là: Tây Nguyên -> Huế - Đà Nẵng -> Chiến dịch Hồ Chí Minh.",
            "Trưa ngày 30/4/1975, lá cờ cách mạng tung bay trên Dinh Độc Lập đánh dấu thắng lợi hoàn toàn."
        ],
        quizzes: [
            {
                question: "Phong trào Đồng khởi (1959-1960) nổ ra tiêu biểu nhất tại huyện Mỏ Cày, tỉnh nào?",
                options: [
                    "Quảng Nam",
                    "Bến Tre",
                    "Tây Ninh",
                    "Cà Mau"
                ],
                correctAnswer: 1,
                explanation: "Ngày 17/1/1960, dưới sự lãnh đạo của Tỉnh ủy Bến Tre, phong trào 'Đồng khởi' đã nổ ra đồng loạt tiêu biểu nhất tại huyện Mỏ Cày."
            },
            {
                question: "Đại hội đại biểu toàn quốc lần thứ III của Đảng (9/1960) xác định vai trò của cách mạng miền Bắc như thế nào đối với cả nước?",
                options: [
                    "Quyết định trực tiếp đối với sự nghiệp giải phóng miền Nam",
                    "Quyết định nhất đối với sự nghiệp phát triển của toàn bộ cách mạng Việt Nam",
                    "Giữ vai trò cầu nối ngoại giao với các nước xã hội chủ nghĩa",
                    "Chỉ giữ vai trò hỗ trợ hậu cần đơn thuần"
                ],
                correctAnswer: 1,
                explanation: "Đại hội III xác định cách mạng xã hội chủ nghĩa ở miền Bắc giữ vai trò quyết định nhất đối với sự nghiệp phát triển của toàn bộ cách mạng cả nước."
            },
            {
                question: "Chiến dịch 'Điện Biên Phủ trên không' đập tan cuộc tập kích bằng máy bay B-52 của Mỹ diễn ra vào thời gian nào?",
                options: [
                    "Mùa xuân năm 1968",
                    "Tháng 12 năm 1972",
                    "Tháng 1 năm 1973",
                    "Tháng 4 năm 1975"
                ],
                correctAnswer: 1,
                explanation: "Cuộc chiến đấu 12 ngày đêm đập tan cuộc tập kích chiến lược bằng B-52 của Mỹ bảo vệ Hà Nội, Hải Phòng diễn ra từ ngày 18 đến 30/12/1972."
            },
            {
                question: "Chiến dịch nào mở đầu cho cuộc Tổng tiến công và nổi dậy Xuân 1975?",
                options: [
                    "Chiến dịch Trị Thiên",
                    "Chiến dịch Tây Nguyên",
                    "Chiến dịch Huế - Đà Nẵng",
                    "Chiến dịch Hồ Chí Minh"
                ],
                correctAnswer: 1,
                explanation: "Chiến dịch Tây Nguyên mở màn ngày 4/3/1975 (với trận then chốt Buôn Ma Thuột ngày 10/3) đã giành thắng lợi giòn dã, mở đầu cho cuộc Tổng tiến công Xuân 1975."
            },
            {
                question: "Lá cờ cách mạng được cắm trên nóc Dinh Độc Lập vào lúc mấy giờ ngày 30 tháng 4 năm 1975?",
                options: [
                    "9 giờ 30 phút",
                    "11 giờ 30 phút",
                    "15 giờ 30 phút",
                    "24 giờ 00 phút"
                ],
                correctAnswer: 1,
                explanation: "Vào lúc 11 giờ 30 phút ngày 30/4/1975, lá cờ cách mạng được cắm trên nóc Dinh Độc Lập, đánh dấu Chiến dịch Hồ Chí Minh toàn thắng."
            }
        ]
    },
    {
        id: 6,
        title: "Đánh giá thời kỳ cả nước xây dựng chủ nghĩa xã hội và đấu tranh bảo vệ Tổ quốc (1975 - 1986)",
        shortTitle: "Thời kỳ trước Đổi mới 1975-1986",
        description: "Khắc phục hậu quả chiến tranh, hoàn thành thống nhất đất nước về mặt nhà nước, đấu tranh bảo vệ chủ quyền biên giới và thời kỳ tìm tòi con đường đổi mới kinh tế.",
        objectives: {
            knowledge: "Hiểu quá trình thống nhất đất nước về mặt nhà nước (1975-1976); nắm được bối cảnh hai cuộc chiến tranh biên giới; hiểu rõ nguyên nhân dẫn đến khủng hoảng kinh tế trước 1986 và các bước đột phá mở đường cho Đổi mới.",
            skills: "Phân tích được tính tất yếu khách quan của công cuộc Đổi mới; chỉ ra những hạn chế của mô hình kinh tế kế hoạch hóa tập trung quan liêu bao cấp.",
            attitude: "Chia sẻ với những khó khăn của đất nước thời kỳ bao cấp; có thái độ khách quan khoa học khi đánh giá các thành tựu và khuyết điểm của Đảng giai đoạn này."
        },
        sections: [
            {
                title: "Hoàn thành thống nhất đất nước về mặt Nhà nước và bảo vệ biên giới Tổ quốc",
                summary: "Sau đại thắng 1975, nước nhà thống nhất về mặt lãnh thổ nhưng tổ chức nhà nước vẫn chia làm hai miền; Đảng lãnh đạo hợp nhất bộ máy chính quyền và đấu tranh bảo vệ chủ quyền biên giới.",
                keyPoints: [
                    "Cuộc Tổng tuyển cử bầu Quốc hội chung cả nước (6/7/1976) bầu ra Quốc hội khóa VI, đổi tên nước thành Cộng hòa xã hội chủ nghĩa Việt Nam, đặt tên thành phố Sài Gòn - Gia Định là Thành phố Hồ Chí Minh.",
                    "Lãnh đạo chiến tranh bảo vệ biên giới Tây Nam (chống tập đoàn phản động Pol Pot) và chiến tranh bảo vệ biên giới phía Bắc (2/1979) giữ vững toàn vẹn lãnh thổ.",
                    "Đối mặt với tình trạng bị các thế lực thù địch bao vây, cấm vận kinh tế kéo dài."
                ],
                takeaway: "Thống nhất đất nước về mặt nhà nước tạo cơ sở pháp lý vững chắc để tập trung nguồn lực xây dựng đất nước."
            },
            {
                title: "Mô hình kinh tế tập trung quan liêu bao cấp và cuộc khủng hoảng kinh tế - xã hội",
                summary: "Đảng áp dụng mô hình kinh tế kế hoạch hóa tập trung của miền Bắc cho cả nước, bộc lộ nhiều hạn chế dẫn đến khủng hoảng kinh tế nghiêm trọng những năm 1980.",
                keyPoints: [
                    "Đặc trưng bao cấp: Nhà nước quyết định toàn bộ chỉ tiêu kế hoạch sản xuất, phân phối hàng hóa qua tem phiếu, xóa bỏ thị trường tự do.",
                    "Hậu quả: Triệt tiêu động lực lao động sáng tạo, sản xuất đình đốn, lạm phát phi mã (lên tới hơn 700% năm 1986), đời sống nhân dân vô cùng cực khổ.",
                    "Nguyên nhân: Do bệnh chủ quan, duy ý chí, muốn tiến nhanh lên CNXH mà không tính tới trình độ thực tế của lực lượng sản xuất lạc hậu."
                ],
                takeaway: "Mô hình bao cấp chỉ phù hợp trong thời chiến, khi chuyển sang thời bình đã kìm hãm nghiêm trọng sự phát triển của sản xuất."
            },
            {
                title: "Những tìm tòi đường lối đổi mới kinh tế (1979 - 1986)",
                summary: "Trước tình thế khủng hoảng, Đảng lắng nghe thực tiễn địa phương và thí điểm các chính sách kinh tế mới, tạo tiền đề trực tiếp cho Đại hội VI.",
                keyPoints: [
                    "Hội nghị Trung ương 6 khóa IV (8/1979) chủ trương 'cởi trói' cho sản xuất, cho phép làm kinh tế phụ gia đình.",
                    "Chỉ thị 100-CT/TW (1/1981) về khoán sản phẩm đến nhóm và người lao động trong nông nghiệp (Khoán 100) thổi làn gió mới vào nông thôn.",
                    "Nghị quyết Trung ương 8 khóa V (6/1985) quyết định xóa bỏ bao cấp về giá và lương, thừa nhận sản xuất hàng hóa (chủ trương Giá - Lương - Tiền)."
                ],
                takeaway: "Thực tiễn sinh động của phong trào 'xé rào' ở cơ sở đã gợi mở tư duy đổi mới vĩ đại cho Đảng."
            }
        ],
        keyTerms: [
            {
                term: "Thống nhất mặt Nhà nước (1976)",
                definition: "Quá trình hợp nhất bộ máy nhà nước, hiến pháp, quốc kỳ, quốc ca và tên nước chung cho cả hai miền Nam - Bắc thông qua Quốc hội khóa VI.",
                memoryHint: "Hợp nhất bộ máy nhà nước chung cả nước năm 1976."
            },
            {
                term: "Bao cấp (Quan liêu bao cấp)",
                definition: "Mô hình kinh tế quản lý bằng mệnh lệnh hành chính, nhà nước cấp phát vốn và thu mua toàn bộ sản phẩm, phân phối nhu yếu phẩm qua tem phiếu.",
                memoryHint: "Kinh tế phân phối qua tem phiếu, triệt tiêu thị trường."
            },
            {
                term: "Lạm phát phi mã",
                definition: "Tình trạng giá cả tăng chóng mặt với tốc độ 2 hoặc 3 chữ số mỗi năm, tiêu biểu ở Việt Nam năm 1986 lạm phát đạt kỷ lục 774,7%.",
                memoryHint: "Giá cả tăng phi mã, đỉnh điểm năm 1986."
            },
            {
                term: "Chỉ thị 100 (Khoán 100)",
                definition: "Chủ trương khoán sản phẩm nông nghiệp đến nhóm và người lao động do Ban Bí thư ban hành năm 1981, thừa nhận quyền tự chủ sản xuất bước đầu của nông dân.",
                memoryHint: "Khoán sản phẩm nông nghiệp nông thôn năm 1981."
            },
            {
                term: "Hội nghị Trung ương 8 khóa V (1985)",
                definition: "Hội nghị đưa ra quyết sách táo bạo dứt bỏ cơ chế bao cấp giá - lương, chuyển sang hạch toán kinh tế hàng hóa, mở đường cho đổi mới tư duy kinh tế.",
                memoryHint: "Chủ trương cải cách Giá - Lương - Tiền năm 1985."
            }
        ],
        flashcards: [
            {
                question: "Quốc hội khóa VI (1976) quyết định đổi tên nước và tên thành phố Sài Gòn như thế nào?",
                answer: "Đổi tên nước thành 'Cộng hòa xã hội chủ nghĩa Việt Nam' (2/7/1976); đổi tên Sài Gòn - Gia Định thành 'Thành phố Hồ Chí Minh'.",
                hint: "CHXHCNVN + TP. Hồ Chí Minh – năm 1976"
            },
            {
                question: "Đại hội IV của Đảng (12/1976) quyết định đổi tên Đảng thành gì?",
                answer: "Đổi từ Đảng Lao động Việt Nam thành Đảng Cộng sản Việt Nam, đồng thời quy định chức danh Tổng Bí thư thay cho Bí thư thứ nhất.",
                hint: "ĐLĐ Việt Nam → ĐCSVN tại Đại hội IV (12/1976)"
            },
            {
                question: "Mô hình kinh tế quan liêu bao cấp có đặc trưng gì và gây ra hậu quả gì?",
                answer: "Đặc trưng: Nhà nước quyết định toàn bộ kế hoạch, phân phối hàng hóa qua tem phiếu, xóa bỏ thị trường tự do. Hậu quả: Triệt tiêu động lực sáng tạo, lạm phát phi mã (774,7% năm 1986), đời sống nhân dân cực khổ.",
                hint: "Tem phiếu → Lạm phát 774,7% năm 1986"
            },
            {
                question: "Chỉ thị 100 (Khoán 100, 1/1981) là gì? Phân biệt với Khoán 10.",
                answer: "Khoán 100: Khoán sản phẩm nông nghiệp đến nhóm và người lao động (1981). Khoán 10 (1988): Khoán gọn đến hộ xã viên – mức độ tự chủ cao hơn nhiều.",
                hint: "Khoán 100 = đến nhóm (1981); Khoán 10 = đến hộ (1988)"
            },
            {
                question: "Hội nghị TW 8 khóa V (6/1985) quyết định gì trong lĩnh vực kinh tế và được coi là bước đột phá nào?",
                answer: "Xóa bỏ bao cấp về giá và lương, thực hiện cơ chế một giá, thừa nhận sản xuất hàng hóa (chủ trương Giá – Lương – Tiền). Được coi là bước đột phá thứ hai trong tư duy đổi mới kinh tế.",
                hint: "Giá – Lương – Tiền 1985: bước đột phá thứ hai"
            }
        ],
        vietnamConnection: "Thời kỳ 1975-1986 là giai đoạn đầy gian khó nhưng hào hùng, chứng minh bản lĩnh của Đảng và nhân dân ta: kiên quyết tự soi, tự sửa để tìm ra con đường phát triển kinh tế phù hợp quy luật.",
        essayQuestions: [
            "Trình bày quá trình và ý nghĩa lịch sử của việc hoàn thành thống nhất đất nước về mặt nhà nước (1975 - 1976).",
            "Phân tích những sai lầm chủ quan, duy ý chí của Đảng trong việc áp dụng mô hình kinh tế kế hoạch hóa tập trung trước năm 1986.",
            "Làm rõ các bước đột phá mở đường cho đổi mới tư duy kinh tế của Đảng qua các Hội nghị Trung ương khóa IV và V."
        ],
        examTips: [
            "Quốc hội khóa VI họp kỳ đầu tiên (24/6 - 3/7/1976) quyết định đổi tên nước thành Cộng hòa xã hội chủ nghĩa Việt Nam.",
            "Lạm phát năm 1986 tăng lên tới 774,7% là con số kỷ lục trong lịch sử tiền tệ Việt Nam.",
            "Đại hội IV (12/1976) đổi tên Đảng Lao động Việt Nam thành Đảng Cộng sản Việt Nam.",
            "Khoán 100 (1981) là khoán đến nhóm và người lao động; phân biệt với Khoán 10 (1988) là khoán gọn đến hộ xã viên.",
            "Hội nghị TW 8 khóa V (6/1985) được coi là bước đột phá thứ hai trong tư duy thừa nhận sản xuất hàng hóa."
        ],
        quizzes: [
            {
                question: "Quốc hội khóa VI kỳ họp thứ nhất (1976) quyết định đổi tên nước ta thành gì?",
                options: [
                    "Việt Nam Dân chủ Cộng hòa",
                    "Cộng hòa xã hội chủ nghĩa Việt Nam",
                    "Cộng hòa miền Nam Việt Nam",
                    "Đế quốc Việt Nam"
                ],
                correctAnswer: 1,
                explanation: "Ngày 2/7/1976, Quốc hội khóa VI đã nhất trí thông qua nghị quyết đổi tên nước thành Cộng hòa xã hội chủ nghĩa Việt Nam."
            },
            {
                question: "Đại hội lần thứ mấy của Đảng quyết định đổi tên Đảng Lao động Việt Nam thành Đảng Cộng sản Việt Nam?",
                options: [
                    "Đại hội II (1951)",
                    "Đại hội III (1960)",
                    "Đại hội IV (12/1976)",
                    "Đại hội V (1982)"
                ],
                correctAnswer: 2,
                explanation: "Đại hội đại biểu toàn quốc lần thứ IV của Đảng (tháng 12/1976) quyết định đổi tên Đảng thành Đảng Cộng sản Việt Nam và quy định chức danh Tổng Bí thư thay cho Bí thư thứ nhất."
            },
            {
                question: "Lạm phát của Việt Nam vào năm 1986 (năm khủng hoảng cao điểm trước Đổi mới) đạt mức bao nhiêu %?",
                options: [
                    "20%",
                    "100%",
                    "300%",
                    "774,7%"
                ],
                correctAnswer: 3,
                explanation: "Năm 1986, nền kinh tế rơi vào lạm phát phi mã đỉnh điểm đạt mức 774,7%, tiền tệ mất giá trầm trọng, khan hiếm hàng hóa."
            },
            {
                question: "Chủ trương Khoán 100 trong nông nghiệp được Ban Bí thư ban hành thông qua chỉ thị nào?",
                options: [
                    "Chỉ thị 100-CT/TW năm 1981",
                    "Nghị quyết 10-NQ/TW năm 1988",
                    "Nghị quyết Trung ương 6 năm 1979",
                    "Chỉ thị 50-CT/TW năm 1985"
                ],
                correctAnswer: 0,
                explanation: "Ban Bí thư Trung ương Đảng ban hành Chỉ thị số 100-CT/TW ngày 13/1/1981 về cải tiến công tác khoán, mở đầu cho phong trào khoán nông nghiệp (Khoán 100)."
            },
            {
                question: "Hội nghị nào của Trung ương khóa V quyết định xóa bỏ cơ chế bao cấp giá và lương, thừa nhận sản xuất hàng hóa?",
                options: [
                    "Hội nghị Trung ương 6 (1979)",
                    "Hội nghị Trung ương 8 (6/1985)",
                    "Hội nghị Trung ương 9 (1986)",
                    "Hội nghị Trung ương 10 (1986)"
                ],
                correctAnswer: 1,
                explanation: "Hội nghị Trung ương 8 khóa V (tháng 6/1985) đã đưa ra chủ trương dứt khoát xóa bỏ quan liêu bao cấp, thực hiện cơ chế một giá và bù giá vào lương."
            }
        ]
    },
    {
        id: 7,
        title: "Đảng lãnh đạo công cuộc Đổi mới, đẩy mạnh công nghiệp hóa, hiện đại hóa và hội nhập quốc tế (1986 - Nay)",
        shortTitle: "Công cuộc Đổi mới & Hội nhập",
        description: "Đại hội VI khởi xướng Đổi mới toàn diện, xây dựng nền kinh tế thị trường định hướng XHCN, củng cố nhà nước pháp quyền và đường lối ngoại giao đa phương hóa.",
        objectives: {
            knowledge: "Nắm vững hoàn cảnh lịch sử và ý nghĩa của Đại hội VI (12/1986); hiểu rõ khái niệm kinh tế thị trường định hướng XHCN; nắm vững đường lối ngoại giao độc lập tự chủ và thành tựu đổi mới.",
            skills: "Đánh giá được tính sáng tạo của Cương lĩnh 1991 và Cương lĩnh bổ sung 2011; liên hệ thực tế vai trò sinh viên trong xây dựng và bảo vệ đất nước.",
            attitude: "Kiên định con đường xã hội chủ nghĩa; tin tưởng vững chắc vào đường lối đổi mới của Đảng; chủ động học tập phục vụ hội nhập quốc tế."
        },
        sections: [
            {
                title: "Đại hội VI (1986) - Khởi xướng công cuộc Đổi mới toàn diện",
                summary: "Đại hội đại biểu toàn quốc lần thứ VI (12/1986) diễn ra tại Hà Nội đánh dấu bước ngoặt lịch sử đổi mới tư duy toàn diện của Đảng.",
                keyPoints: [
                    "Nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật để phê phán sâu sắc sai lầm chủ quan duy ý chí trước đây.",
                    "Đề ra đường lối đổi mới toàn diện: Trọng tâm là đổi mới kinh tế, đi đôi với đổi mới chính trị từng bước vững chắc.",
                    "Chủ trương phát triển nền kinh tế nhiều thành phần, bãi bỏ ngăn sông cấm chợ, khôi phục lưu thông hàng hóa tự do."
                ],
                takeaway: "Đại hội VI là đại hội giải phóng lực lượng sản xuất, mở ra kỷ nguyên phát triển mới cho đất nước."
            },
            {
                title: "Phát triển kinh tế thị trường định hướng XHCN và xây dựng hệ thống chính trị",
                summary: "Đảng phát triển sáng tạo lý luận về mô hình kinh tế tổng quát trong thời kỳ quá độ và củng cố Nhà nước pháp quyền xã hội chủ nghĩa.",
                keyPoints: [
                    "Kế thừa và phát triển Cương lĩnh 1991 thành Cương lĩnh bổ sung năm 2011, xác định mô hình XHCN Việt Nam gồm 8 đặc trưng.",
                    "Kinh tế thị trường định hướng XHCN: Vận hành theo các quy luật thị trường, có sự quản lý của nhà nước dưới sự lãnh đạo của Đảng nhằm mục tiêu dân giàu nước mạnh.",
                    "Xây dựng Nhà nước pháp quyền XHCN của nhân dân, do nhân dân, vì nhân dân; thực hiện phương châm 'Dân biết, dân bàn, dân làm, dân kiểm tra, dân giám sát, dân thụ hưởng'."
                ],
                takeaway: "Sự kết hợp giữa cơ chế thị trường và định hướng XHCN bảo đảm tăng trưởng đi đôi với công bằng xã hội."
            },
            {
                title: "Đường lối đối ngoại đa phương hóa, đa dạng hóa và công tác phòng chống tham nhũng",
                summary: "Thực hiện đường lối ngoại giao rộng mở 'Việt Nam muốn là bạn với các nước' và cuộc đấu tranh phòng chống tham nhũng quyết liệt nhằm làm trong sạch bộ máy.",
                keyPoints: [
                    "Ngoại giao đa phương hóa: Bình thường hóa quan hệ với Trung Quốc (1991), Hoa Kỳ (1995), gia nhập ASEAN (1995), WTO (2007) và tham gia các hiệp định thương mại tự do thế hệ mới.",
                    "Đấu tranh chống tham nhũng, lãng phí, tiêu cực được chỉ đạo không có vùng cấm, không có ngoại lệ, củng cố niềm tin vững chắc của nhân dân vào Đảng.",
                    "Khẳng định đất nước ta chưa bao giờ có được cơ đồ, tiềm lực, vị thế và uy tín quốc tế như ngày nay."
                ],
                takeaway: "Ngoại giao rộng mở giúp bảo vệ chủ quyền quốc gia từ sớm, từ xa và tạo môi trường hòa bình để phát triển kinh tế."
            }
        ],
        keyTerms: [
            {
                term: "Đại hội VI của Đảng (12/1986)",
                definition: "Đại hội lịch sử khởi xướng công cuộc Đổi mới toàn diện đất nước, bầu đồng chí Nguyễn Văn Linh làm Tổng Bí thư.",
                memoryHint: "Đại hội khởi xướng công cuộc Đổi mới năm 1986."
            },
            {
                term: "Kinh tế nhiều thành phần",
                definition: "Nền kinh tế thừa nhận sự tồn tại bình đẳng của nhiều thành phần kinh tế (kinh tế nhà nước, kinh tế tập thể, kinh tế tư nhân, kinh tế có vốn đầu tư nước ngoài).",
                memoryHint: "Xóa bỏ độc quyền nhà nước, cho phép tư nhân phát triển."
            },
            {
                term: "Cương lĩnh xây dựng đất nước (1991)",
                definition: "Văn kiện thông qua tại Đại hội VII vạch ra định hướng dài hạn cho thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam, được bổ sung phát triển năm 2011.",
                memoryHint: "Cương lĩnh chính trị làm kim chỉ nam thời kỳ quá độ."
            },
            {
                term: "Đa phương hóa, đa dạng hóa",
                definition: "Đường lối đối ngoại mở rộng quan hệ hữu nghị hợp tác với tất cả các nước, các tổ chức quốc tế trên cơ sở tôn trọng độc lập chủ quyền lẫn nhau.",
                memoryHint: "Việt Nam muốn làm bạn với tất cả các nước."
            },
            {
                term: "Nhà nước pháp quyền XHCN",
                definition: "Nhà nước quản lý xã hội bằng Hiến pháp và pháp luật dưới sự lãnh đạo của Đảng Cộng sản, quyền lực nhà nước là thống nhất, có sự phân công, phối hợp kiểm soát.",
                memoryHint: "Thượng tôn pháp luật, quyền lực thuộc về nhân dân."
            }
        ],
        flashcards: [
            {
                question: "Đại hội VI (12/1986) khởi xướng Đổi mới với phương châm nhận thức gì?",
                answer: "Nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật. Trọng tâm là đổi mới kinh tế, đi đôi với đổi mới chính trị từng bước vững chắc. Phát triển kinh tế nhiều thành phần, khôi phục lưu thông hàng hóa tự do.",
                hint: "Nhìn thẳng – Đánh giá đúng – Nói rõ sự thật"
            },
            {
                question: "Ai được bầu làm Tổng Bí thư tại Đại hội VI (1986) và ông gắn với hoạt động nổi tiếng nào?",
                answer: "Đồng chí Nguyễn Văn Linh được bầu làm Tổng Bí thư, gắn liền với chuyên mục 'Những việc cần làm ngay' trên báo Nhân Dân, đấu tranh chống tiêu cực.",
                hint: "Nguyễn Văn Linh – 'Những việc cần làm ngay'"
            },
            {
                question: "Kinh tế thị trường định hướng XHCN là gì?",
                answer: "Nền kinh tế vận hành theo quy luật thị trường, có sự quản lý của nhà nước dưới sự lãnh đạo của Đảng, nhằm mục tiêu dân giàu nước mạnh dân chủ công bằng văn minh. Kinh tế nhà nước giữ vai trò chủ đạo.",
                hint: "Thị trường + Nhà nước quản lý + Đảng lãnh đạo = ĐHXHCN"
            },
            {
                question: "Các mốc bình thường hóa quan hệ đối ngoại quan trọng của Việt Nam là gì?",
                answer: "Bình thường hóa với Trung Quốc (1991), với Mỹ (1995), gia nhập ASEAN (1995), gia nhập WTO (11/1/2007). Đường lối đa phương hóa, đa dạng hóa – 'Việt Nam muốn là bạn với các nước'.",
                hint: "TQ 1991 – Mỹ 1995 – ASEAN 1995 – WTO 11/1/2007"
            },
            {
                question: "Cương lĩnh bổ sung năm 2011 được thông qua tại Đại hội nào và xác định mấy đặc trưng mô hình XHCN?",
                answer: "Thông qua tại Đại hội XI (2011), xác định 8 đặc trưng của mô hình XHCN Việt Nam (tăng thêm 2 đặc trưng so với Cương lĩnh 1991 thông qua tại Đại hội VII).",
                hint: "Đại hội XI – 8 đặc trưng XHCN (tăng 2 so với 1991)"
            }
        ],
        vietnamConnection: "Ngày nay Việt Nam là một trong những nền kinh tế phát triển năng động nhất khu vực Đông Nam Á, là thành viên có trách nhiệm của Liên Hợp Quốc, khẳng định tính đúng đắn của con đường Đổi mới định hướng XHCN.",
        essayQuestions: [
            "Phân tích hoàn cảnh lịch sử, nội dung đường lối đổi mới kinh tế được thông qua tại Đại hội VI của Đảng (12/1986).",
            "Thế nào là nền kinh tế thị trường định hướng xã hội chủ nghĩa? Phân tích các đặc trưng cơ bản của mô hình này ở nước ta.",
            "Trình bày các thành tựu và kinh nghiệm lớn của công cuộc Đổi mới đất nước từ năm 1986 đến nay."
        ],
        examTips: [
            "Nguyễn Văn Linh là Tổng Bí thư được bầu tại Đại hội VI (1986), người gắn liền với chuyên mục 'Những việc cần làm ngay'.",
            "Mốc bình thường hóa quan hệ: Trung Quốc (1991), Mỹ (1995), gia nhập ASEAN (1995), WTO (11/1/2007).",
            "Cương lĩnh xây dựng đất nước năm 1991 được thông qua tại Đại hội VII; Cương lĩnh bổ sung năm 2011 thông qua tại Đại hội XI.",
            "Kinh tế nhà nước giữ vai trò chủ đạo trong nền kinh tế thị trường định hướng xã hội chủ nghĩa.",
            "Cương lĩnh 2011 xác định xã hội xã hội chủ nghĩa ở Việt Nam có 8 đặc trưng cơ bản (tăng 2 đặc trưng so với Cương lĩnh 1991)."
        ],
        quizzes: [
            {
                question: "Đại hội đại biểu toàn quốc lần thứ VI của Đảng họp tại Hà Nội vào thời gian nào?",
                options: [
                    "Tháng 12 năm 1976",
                    "Tháng 3 năm 1982",
                    "Tháng 12 năm 1986",
                    "Tháng 6 năm 1991"
                ],
                correctAnswer: 2,
                explanation: "Đại hội VI của Đảng diễn ra từ ngày 15 đến 18/12/1986 tại Hà Nội, khởi xướng sự nghiệp đổi mới đất nước."
            },
            {
                question: "Ai được bầu làm Tổng Bí thư tại Đại hội đại biểu toàn quốc lần thứ VI của Đảng?",
                options: [
                    "Trường Chinh",
                    "Nguyễn Văn Linh",
                    "Đỗ Mười",
                    "Lê Khả Phiêu"
                ],
                correctAnswer: 1,
                explanation: "Đồng chí Nguyễn Văn Linh được Đại hội VI bầu làm Tổng Bí thư Ban Chấp hành Trung ương Đảng."
            },
            {
                question: "Việt Nam chính thức trở thành thành viên thứ 150 của Tổ chức Thương mại Thế giới (WTO) vào năm nào?",
                options: [
                    "Năm 1995",
                    "Năm 2001",
                    "Năm 2006",
                    "Năm 2007"
                ],
                correctAnswer: 3,
                explanation: "Ngày 11/1/2007, Việt Nam chính thức được kết nạp làm thành viên thứ 150 của Tổ chức Thương mại Thế giới (WTO)."
            },
            {
                question: "Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên CNXH (bổ sung, phát triển năm 2011) được thông qua tại Đại hội lần thứ mấy của Đảng?",
                options: [
                    "Đại hội IX (2001)",
                    "Đại hội X (2006)",
                    "Đại hội XI (2011)",
                    "Đại hội XII (2016)"
                ],
                correctAnswer: 2,
                explanation: "Cương lĩnh bổ sung và phát triển năm 2011 được thảo luận và nhất trí thông qua tại Đại hội đại biểu toàn quốc lần thứ XI của Đảng."
            },
            {
                question: "Thành phần kinh tế nào nắm giữ vai trò chủ đạo trong nền kinh tế thị trường định hướng XHCN Việt Nam?",
                options: [
                    "Kinh tế tập thể",
                    "Kinh tế nhà nước",
                    "Kinh tế tư nhân",
                    "Kinh tế có vốn đầu tư nước ngoài"
                ],
                correctAnswer: 1,
                explanation: "Đảng khẳng định kinh tế nhà nước giữ vai trò chủ đạo, liên kết chặt chẽ với kinh tế tập thể tạo thành nền tảng vững chắc của nền kinh tế."
            }
        ]
    }
];

const TIMELINE_DATA = [
    {
        title: "Thành lập Đảng Cộng sản Việt Nam (3/2/1930)",
        icon: "fa-solid fa-flag",
        desc: "Hội nghị hợp nhất các tổ chức cộng sản tại Hương Cảng do Nguyễn Ái Quốc chủ trì thống nhất thành Đảng Cộng sản Việt Nam, thông qua Cương lĩnh chính trị đầu tiên, chấm dứt khủng hoảng đường lối cứu nước."
    },
    {
        title: "Cách mạng Tháng Tám thành công (19/8 - 2/9/1945)",
        icon: "fa-solid fa-scroll",
        desc: "Lãnh đạo toàn dân Tổng khởi nghĩa giành chính quyền từ tay phát xít Nhật, lập nên nước Việt Nam Dân chủ Cộng hòa - nhà nước công nông đầu tiên ở Đông Nam Á."
    },
    {
        title: "Chiến dịch Điện Biên Phủ toàn thắng (7/5/1954)",
        icon: "fa-solid fa-mountain",
        desc: "Đập tan tập đoàn cứ điểm quân sự mạnh nhất của Pháp, buộc Pháp ký Hiệp định Giơ-ne-vơ lập lại hòa bình, giải phóng hoàn toàn miền Bắc bước vào thời kỳ quá độ."
    },
    {
        title: "Đại hội đại biểu toàn quốc lần thứ III (9/1960)",
        icon: "fa-solid fa-landmark",
        desc: "Đại hội hoạch định con đường tiến hành đồng thời hai nhiệm vụ chiến lược: Xây dựng CNXH ở miền Bắc và đấu tranh giải phóng miền Nam thống nhất đất nước."
    },
    {
        title: "Đại thắng mùa Xuân năm 1975 (30/4/1975)",
        icon: "fa-solid fa-star",
        desc: "Tổng tiến công chiến lược giải phóng hoàn toàn miền Nam với đỉnh cao là Chiến dịch Hồ Chí Minh lịch sử, kết thúc 21 năm chống Mỹ cứu nước, thống nhất Tổ quốc."
    },
    {
        title: "Hoàn thành thống nhất đất nước về mặt Nhà nước (2/7/1976)",
        icon: "fa-solid fa-arrows-to-circle",
        desc: "Quốc hội khóa VI bầu chính phủ thống nhất đổi tên nước thành Cộng hòa xã hội chủ nghĩa Việt Nam, quy tụ giang sơn về một mối cả lãnh thổ lẫn bộ máy quản lý."
    },
    {
        title: "Đại hội đại biểu toàn quốc lần thứ VI (12/1986)",
        icon: "fa-solid fa-arrows-spin",
        desc: "Khởi xướng sự nghiệp Đổi mới toàn diện đất nước, dứt khoát xóa bỏ cơ chế bao cấp tập trung quan liêu, phát triển kinh tế nhiều thành phần vận hành theo thị trường."
    },
    {
        title: "Thông qua Cương lĩnh bổ sung, phát triển (2011)",
        icon: "fa-solid fa-file-contract",
        desc: "Đại hội XI thông qua Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên chủ nghĩa xã hội (bổ sung, phát triển năm 2011), định hình 8 đặc trưng mô hình XHCN Việt Nam."
    }
];

const CONCEPT_MAP_DATA = [
    {
        id: "m1",
        label: "Nhập môn Lịch sử Đảng",
        targetTab: "chapters",
        chapterId: 1,
        desc: "Nghiên cứu đối tượng, phương pháp và chức năng giáo dục thế giới quan cách mạng.",
        keywords: ["Nhận thức", "Giáo dục", "Lịch sử & Logic", "Tính Đảng"]
    },
    {
        id: "m2",
        label: "Đảng ra đời & Cương lĩnh",
        targetTab: "chapters",
        chapterId: 2,
        desc: "Nguyễn Ái Quốc chuẩn bị chính trị, tổ chức và soạn thảo Cương lĩnh đầu tiên tháng 2/1930.",
        keywords: ["Nguyễn Ái Quốc", "Hương Cảng", "Đường Kách mệnh", "Hội VN CMTN"]
    },
    {
        id: "m3",
        label: "Giành chính quyền 1930-1945",
        targetTab: "chapters",
        chapterId: 3,
        desc: "Lãnh đạo ba cao trào cách mạng lớn tiến tới cuộc Cách mạng Tháng Tám năm 1945 vĩ đại.",
        keywords: ["Xô viết Nghệ Tĩnh", "Mặt trận Việt Minh", "Chớp thời cơ", "Tuyên ngôn Độc lập"]
    },
    {
        id: "m4",
        label: "Kháng chiến chống Pháp 1945-1954",
        targetTab: "chapters",
        chapterId: 4,
        desc: "Bảo vệ chính quyền cách mạng non trẻ, đề ra đường lối kháng chiến toàn dân toàn diện trường kỳ.",
        keywords: ["Hiệp định Sơ bộ", "Chiến tranh nhân dân", "Đại hội II", "Điện Biên Phủ"]
    },
    {
        id: "m5",
        label: "Kháng chiến chống Mỹ 1954-1975",
        targetTab: "chapters",
        chapterId: 5,
        desc: "Tiến hành cách mạng hai miền Nam - Bắc kết hợp tổng tiến công chiến lược Xuân 1975.",
        keywords: ["Cách mạng hai miền", "Đồng khởi", "Hiệp định Paris", "30/4/1975"]
    },
    {
        id: "m6",
        label: "Xây dựng & Bảo vệ Tổ quốc 1975-1986",
        targetTab: "chapters",
        chapterId: 6,
        desc: "Thống nhất nhà nước, chiến tranh biên giới, thời kỳ quan liêu bao cấp và các tìm tòi đổi mới.",
        keywords: ["Quốc hội khóa VI", "Kế hoạch tập trung", "Bao cấp", "Khoán 100"]
    },
    {
        id: "m7",
        label: "Công cuộc Đổi mới & Hội nhập",
        targetTab: "chapters",
        chapterId: 7,
        desc: "Xây dựng kinh tế thị trường định hướng XHCN, củng cố pháp quyền và ngoại giao đa phương.",
        keywords: ["Đại hội VI", "Kinh tế thị trường", "Cương lĩnh 2011", "Chống tham nhũng"]
    }
];

const MICRO_LEARNING_DATA = [
    {
        id: 1,
        stationName: "Khoa học lý luận",
        centralQuestion: "Vì sao Lịch sử Đảng Cộng sản Việt Nam là một khoa học độc lập?",
        oneLineSummary: "Chương mở đầu xác định đối tượng, chức năng và phương pháp luận của môn học.",
        whyItMatters: "Giúp người học tiếp cận lịch sử Đảng bằng phương pháp khoa học biện chứng, tránh tiếp thu thụ động hay cảm tính.",
        keywords: ["Nhận thức", "Giáo dục", "Lịch sử", "Logic", "Phương pháp"],
        quickUnderstand: "Lịch sử Đảng không chỉ kể chuyện lịch sử đơn thuần. Nó nghiên cứu quy luật vận động chính trị của cách mạng Việt Nam, giáo dục lòng yêu nước và đúc kết kinh nghiệm lãnh đạo thực tiễn.",
        keyIdeas: [
            {
                title: "Đối tượng khoa học",
                shortExplain: "Nghiên cứu cương lĩnh chính trị và các sự kiện lịch sử lãnh đạo thực tế của Đảng.",
                visualHint: "Sự kiện - Đường lối - Bài học"
            },
            {
                title: "Ba chức năng lớn",
                shortExplain: "Nhận thức tiến trình cách mạng, Giáo dục lý tưởng và Dự báo tương lai.",
                visualHint: "Nhận thức - Giáo dục - Dự báo"
            },
            {
                title: "Phương pháp nghiên cứu",
                shortExplain: "Phối hợp biện chứng giữa phương pháp lịch sử (cụ thể) và phương pháp logic (bản chất).",
                visualHint: "Lịch sử cụ thể + Bản chất logic"
            }
        ],
        colorTheme: {
            accent: "#60A5FA",
            softBg: "rgba(96, 165, 250, 0.12)",
            border: "rgba(96, 165, 250, 0.25)",
            iconBg: "rgba(96, 165, 250, 0.15)"
        },
        icon: "fa-solid fa-graduation-cap",
        planet: {
            number: "01",
            name: "Hành tinh Lý luận",
            englishName: "Theory Planet",
            visualMotif: "flow",
            orbitLabel: "Planet 01"
        },
        conceptModel: {
            type: "flow",
            title: "Quy trình phương pháp luận nghiên cứu",
            description: "Dòng chảy tư duy khoa học kết hợp các nguồn lực để tìm ra quy luật lịch sử.",
            nodes: [
                { id: "n1", title: "Thế giới quan Mác-Lênin", description: "Lấy chủ nghĩa duy vật biện chứng và duy vật lịch sử làm nền tảng lý luận.", icon: "fa-solid fa-key" },
                { id: "n2", title: "Sự kiện khách quan", description: "Thu thập, đối chiếu hệ thống tư liệu lịch sử Đảng trung thực, chân xác.", icon: "fa-solid fa-database" },
                { id: "n3", title: "Phương pháp lịch sử", description: "Tái hiện quá trình phát triển quanh co, cụ thể của sự kiện cách mạng.", icon: "fa-solid fa-timeline" },
                { id: "n4", title: "Phương pháp logic", description: "Phân tích bản chất, quy luật và rút ra bài học kinh nghiệm chỉ đạo thực tiễn.", icon: "fa-solid fa-brain" }
            ],
            connections: [
                { from: "n1", to: "n2" },
                { from: "n2", to: "n3" },
                { from: "n3", to: "n4" }
            ]
        },
        media: {
            title: "Chương nhập môn – Lịch sử Đảng Cộng sản Việt Nam",
            type: "video",
            thumbnail: "https://img.youtube.com/vi/Sjvgkep1NIA/hqdefault.jpg",
            description: "Bài giảng chương nhập môn: đối tượng, chức năng, nhiệm vụ và phương pháp nghiên cứu môn Lịch sử Đảng Cộng sản Việt Nam.",
            sourceLabel: "Bài giảng Lịch sử Đảng",
            url: "https://www.youtube-nocookie.com/embed/Sjvgkep1NIA"
        },
        caseStudy: {
            title: "Tránh biểu hiện 'Hư vô chủ nghĩa' đối với lịch sử cách mạng",
            situation: "Trong thời đại mạng xã hội bùng nổ thông tin đa chiều, một số bộ phận giới trẻ có biểu hiện thờ ơ với lịch sử Đảng hoặc bị lôi kéo bởi các tài liệu xuyên tạc, bóp méo lịch sử.",
            question: "Làm thế nào để sinh viên áp dụng chức năng giáo dục và dự báo của Lịch sử Đảng để có bộ lọc thông tin đúng đắn trước những luận điệu sai trái?",
            analysisHints: [
                "Luôn đối chiếu thông tin mạng với các tư liệu lịch sử có luận cứ khoa học chính thống.",
                "Nhận thức rõ bối cảnh lịch sử cụ thể để đánh giá khách quan các quyết sách của Đảng thời kỳ khó khăn.",
                "Tích cực tham gia các phong trào tìm hiểu truyền thống, bồi đắp lòng yêu nước và tự tôn dân tộc."
            ]
        }
    },
    {
        id: 2,
        title: "Đảng Cộng sản Việt Nam ra đời và Cương lĩnh đầu tiên",
        stationName: "Sáng lập Đảng",
        centralQuestion: "Tại sao sự ra đời của Đảng là một tất yếu lịch sử của cách mạng Việt Nam?",
        oneLineSummary: "Chương 2 mô tả quá trình Nguyễn Ái Quốc tìm đường cứu nước và hợp nhất các tổ chức cộng sản năm 1930.",
        whyItMatters: "Giúp người học nhận diện rõ bước ngoặt vĩ đại kết thúc khủng hoảng đường lối cứu nước kéo dài đầu thế kỷ XX.",
        keywords: ["Nguyễn Ái Quốc", "Hương Cảng", "Thanh niên", "Cương lĩnh", "1930"],
        quickUnderstand: "Trước năm 1930, mọi phong trào yêu nước chống Pháp đều thất bại vì thiếu đường lối đúng. Nguyễn Ái Quốc tìm ra con đường vô sản, đào tạo cán bộ và chủ trì Hội nghị thống nhất thành Đảng Cộng sản Việt Nam tháng 2/1930.",
        keyIdeas: [
            {
                title: "Khủng hoảng đường lối",
                shortExplain: "Các phong trào Cần Vương, Yên Thế, Duy Tân thất bại bộc lộ sự bế tắc của hệ tư tưởng phong kiến và tư sản.",
                visualHint: "Khủng hoảng - Bế tắc - Tìm kiếm"
            },
            {
                title: "Ba sự chuẩn bị của Bác",
                shortExplain: "Nguyễn Ái Quốc chuẩn bị chu đáo về Chính trị (lý luận vô sản), Tư tưởng (truyền bá chủ nghĩa Mác) và Tổ chức (Hội VN Cách mạng Thanh niên).",
                visualHint: "Chính trị + Tư tưởng + Tổ chức"
            },
            {
                title: "Cương lĩnh lịch sử",
                shortExplain: "Cương lĩnh chính trị đầu tiên vạch rõ con đường làm tư sản dân quyền cách mạng để đi tới xã hội cộng sản.",
                visualHint: "Mục tiêu chiến lược - Độc lập & CNXH"
            }
        ],
        colorTheme: {
            accent: "#EF4444",
            softBg: "rgba(239, 68, 68, 0.12)",
            border: "rgba(239, 68, 68, 0.25)",
            iconBg: "rgba(239, 68, 68, 0.15)"
        },
        icon: "fa-solid fa-flag",
        planet: {
            number: "02",
            name: "Hành tinh Khởi nguồn",
            englishName: "Origin Planet",
            visualMotif: "network",
            orbitLabel: "Planet 02"
        },
        conceptModel: {
            type: "network",
            title: "Quy luật ra đời của Đảng Cộng sản Việt Nam",
            description: "Chòm sao liên kết các nhân tố khách quan và chủ quan đưa tới sự thành lập Đảng.",
            nodes: [
                { id: "n1", title: "Chủ nghĩa Mác - Lênin", description: "Hệ tư tưởng khoa học của giai cấp vô sản thế giới được truyền bá vào Việt Nam.", icon: "fa-solid fa-book-open" },
                { id: "n2", title: "Phong trào công nhân", description: "Cuộc đấu tranh tự phát chuyển sang tự giác của giai cấp công nhân trong các đợt khai thác thuộc địa.", icon: "fa-solid fa-helmet-safety" },
                { id: "n3", title: "Phong trào yêu nước", description: "Truyền thống yêu nước chống ngoại xâm ngàn đời của nhân dân Việt Nam (nhân tố độc đáo của nước ta).", icon: "fa-solid fa-heart" },
                { id: "n4", title: "Nguyễn Ái Quốc", description: "Hạt nhân kết hợp biện chứng ba nhân tố trên thông qua đào tạo cán bộ và sáng lập Đảng.", icon: "fa-solid fa-user-tie" }
            ],
            connections: [
                { from: "n1", to: "n4" },
                { from: "n2", to: "n4" },
                { from: "n3", to: "n4" }
            ]
        },
        media: {
            title: "Sự ra đời của Đảng Cộng sản Việt Nam và Cương lĩnh chính trị đầu tiên",
            type: "video",
            thumbnail: "https://img.youtube.com/vi/o0OBNdFU56A/hqdefault.jpg",
            description: "Bài giảng Lịch sử Đảng – Chương 1: Bối cảnh lịch sử, vai trò Nguyễn Ái Quốc, Hội nghị thành lập Đảng và Cương lĩnh chính trị đầu tiên tháng 2/1930.",
            sourceLabel: "Bài giảng Lịch sử Đảng CSVN",
            url: "https://www.youtube-nocookie.com/embed/o0OBNdFU56A"
        },
        caseStudy: {
            title: "Tính sáng tạo của Bác trong quy luật thành lập Đảng ở Việt Nam",
            situation: "Lý luận Mác-Lênin kinh điển khẳng định: Đảng Cộng sản là sản phẩm của sự kết hợp giữa Chủ nghĩa Mác và Phong trào công nhân. Tuy nhiên, Hồ Chí Minh khẳng định ở Việt Nam còn cần thêm yếu tố Phong trào yêu nước.",
            question: "Tại sao yếu tố Phong trào yêu nước lại là nhân tố bắt buộc và sáng tạo của Hồ Chí Minh khi xây dựng Đảng Cộng sản tại một nước thuộc địa như Việt Nam?",
            analysisHints: [
                "Giai cấp công nhân Việt Nam số lượng còn nhỏ, nhưng phong trào yêu nước chống Pháp của toàn dân tộc lại cực kỳ mạnh mẽ.",
                "Đảng cần quy tụ sức mạnh toàn dân tộc chứ không riêng giai cấp vô sản để giành độc lập dân tộc trước.",
                "Phong trào yêu nước là bệ đỡ vững chắc giúp chủ nghĩa Mác dễ dàng ăn sâu vào đời sống quảng đại quần chúng lao khổ."
            ]
        }
    },
    {
        id: 3,
        title: "Đảng lãnh đạo quá trình đấu tranh giành chính quyền (1930 - 1945)",
        stationName: "Giành chính quyền",
        centralQuestion: "Nghệ thuật chớp thời cơ trong Cách mạng Tháng Tám 1945 diễn ra như thế nào?",
        oneLineSummary: "Chương 3 tái hiện các cao trào chuẩn bị và cuộc Cách mạng Tháng Tám giành chính quyền năm 1945.",
        whyItMatters: "Hiểu được cách thức chuẩn bị lực lượng ráo riết suốt 15 năm để đổi lấy thắng lợi thần tốc trong 15 ngày.",
        keywords: ["Xô viết", "Việt Minh", "Tân Trào", "Khởi nghĩa", "Độc lập"],
        quickUnderstand: "Để giành được chính quyền năm 1945, Đảng và nhân dân ta đã tập dượt qua 3 cao trào (1930-1931, 1936-1939, 1939-1945). Khi thời cơ Nhật hàng Đồng minh xuất hiện, cuộc Tổng khởi nghĩa nổ ra thần tốc, lập nên nước Việt Nam độc lập.",
        keyIdeas: [
            {
                title: "Ba bước tập dượt",
                shortExplain: "Các cao trào cách mạng cung cấp bài học máu xương về xây dựng lực lượng chính trị và vũ trang.",
                visualHint: "Tập dượt 1930 -> 1936 -> 1939"
            },
            {
                title: "Chuyển hướng chiến lược",
                shortExplain: "Đặt nhiệm vụ giải phóng dân tộc lên hàng đầu từ năm 1941, thành lập mặt trận Việt Minh quy tụ sức mạnh toàn dân.",
                visualHint: "Dân tộc trên hết - Mặt trận Việt Minh"
            },
            {
                title: "Quyết định Tân Trào 1945",
                shortExplain: "Chớp thời cơ ngàn năm có một phát động Tổng khởi nghĩa giành chính quyền trước khi quân Đồng minh kéo vào.",
                visualHint: "Tổng khởi nghĩa - Tuyên ngôn Độc lập"
            }
        ],
        colorTheme: {
            accent: "#FBBF24",
            softBg: "rgba(251, 191, 36, 0.12)",
            border: "rgba(251, 191, 36, 0.25)",
            iconBg: "rgba(251, 191, 36, 0.15)"
        },
        icon: "fa-solid fa-gavel",
        planet: {
            number: "03",
            name: "Hành tinh Khởi nghĩa",
            englishName: "Uprising Planet",
            visualMotif: "roadmap",
            orbitLabel: "Planet 03"
        },
        conceptModel: {
            type: "roadmap",
            title: "Lộ trình tiến tới Cách mạng Tháng Tám 1945",
            description: "Các chặng đường chuẩn bị chiến lược của Đảng dẫn tới thắng lợi giành chính quyền.",
            nodes: [
                { id: "n1", title: "Xô viết Nghệ Tĩnh 1930", description: "Cuộc tập dượt đầu tiên, khẳng định liên minh công nông và bạo lực cách mạng.", icon: "fa-solid fa-fire" },
                { id: "n2", title: "Cao trào Dân chủ 1936", description: "Cuộc tập dượt thứ hai, tích lũy kinh nghiệm đấu tranh công khai, bán công khai đòi dân chủ.", icon: "fa-solid fa-users" },
                { id: "n3", title: "Chuyển hướng chiến lược 1941", description: "Hội nghị TW 8 quyết định đặt giải phóng dân tộc lên trên hết, thành lập Việt Minh.", icon: "fa-solid fa-route" },
                { id: "n4", title: "Khởi nghĩa từng phần 3/1945", description: "Pháp bị Nhật đảo chính, Đảng phát động cao trào kháng Nhật cứu nước mạnh mẽ.", icon: "fa-solid fa-burst" },
                { id: "n5", title: "Tổng khởi nghĩa 8/1945", description: "Thời cơ chín muồi, Tổng khởi nghĩa thần tốc giành chính quyền trong 15 ngày trên cả nước.", icon: "fa-solid fa-trophy" }
            ],
            connections: [
                { from: "n1", to: "n2" },
                { from: "n2", to: "n3" },
                { from: "n3", to: "n4" },
                { from: "n4", to: "n5" }
            ]
        },
        media: {
            title: "Cách mạng Tháng Tám 1945 – Tóm tắt nhanh",
            type: "video",
            thumbnail: "https://img.youtube.com/vi/tqUK82e3Z2M/hqdefault.jpg",
            description: "Tóm tắt diễn biến Cách mạng Tháng Tám năm 1945: từ thời cơ chín muồi khi Nhật đầu hàng đến Tổng khởi nghĩa thần tốc và Tuyên ngôn Độc lập 2/9/1945.",
            sourceLabel: "EZ Sử",
            url: "https://www.youtube-nocookie.com/embed/tqUK82e3Z2M"
        },
        caseStudy: {
            title: "Nghệ thuật chớp thời cơ ngàn năm có một",
            situation: "Thời cơ Cách mạng Tháng Tám cực kỳ ngắn ngủi: bắt đầu từ khi Nhật đầu hàng Đồng minh (15/8/1945) và kết thúc khi quân Đồng minh (quân Tưởng ở miền Bắc, quân Anh ở miền Nam) kéo vào giải giáp quân Nhật (đầu tháng 9). Nếu khởi nghĩa trước 15/8 quân Nhật còn mạnh sẽ đàn áp; nếu sau khi Đồng minh vào ta sẽ mất thế chủ động và rơi vào tay giặc khác.",
            question: "Làm thế nào Đảng ta có thể phán đoán chính xác và phát động Tổng khởi nghĩa giành chính quyền thắng lợi trọn vẹn trong khoảng thời gian vàng cực kỳ ngắn này?",
            analysisHints: [
                "Nhờ sự theo dõi sát sao tình hình thế chiến II của Trung ương Đảng và Hồ Chí Minh từ căn cứ Tân Trào.",
                "Ban hành chỉ thị 'Nhật - Pháp bắn nhau và hành động của chúng ta' làm kim chỉ nam chuẩn bị sẵn sàng lực lượng.",
                "Quyết tâm sắt đá: 'Dù có phải đốt cháy cả dãy Trường Sơn cũng phải giành cho được độc lập'."
            ]
        }
    },
    {
        id: 4,
        title: "Đảng lãnh đạo xây dựng, bảo vệ chính quyền cách mạng và kháng chiến chống Pháp (1945 - 1954)",
        stationName: "Kháng chiến chống Pháp",
        centralQuestion: "Làm thế nào nước ta vượt qua tình thế hiểm nghèo 'ngàn cân treo sợi tóc' năm 1945?",
        oneLineSummary: "Chương 4 vạch rõ sách lược giữ vững chính quyền non trẻ và đường lối chiến tranh nhân dân đánh bại thực dân Pháp.",
        whyItMatters: "Học tập nghệ thuật ngoại giao khôn khéo 'Dĩ bất biến ứng vạn biến' và sức mạnh của khối đoàn kết kháng chiến trường kỳ.",
        keywords: ["Hiệp định sơ bộ", "Nhân nhượng", "Trường kỳ", "Điện Biên Phủ", "Giơ-ne-vơ"],
        quickUnderstand: "Sau năm 1945, chính quyền VNDCCH đứng trước nguy cơ sụp đổ do giặc đói, giặc dốt và 22 vạn quân thù bao vây. Bác Hồ chọn giải pháp ngoại giao nhân nhượng khôn khéo để gạt bớt kẻ thù, sau đó phát động kháng chiến trường kỳ và chiến thắng vẻ vang tại Điện Biên Phủ năm 1954.",
        keyIdeas: [
            {
                title: "Vượt qua hiểm nghèo",
                shortExplain: "Diệt giặc đói, giặc dốt đi đôi với sách lược ngoại giao mềm dẻo để đuổi quân Tưởng về nước.",
                visualHint: "Ngoại giao khôn khéo - Giữ vững chính quyền"
            },
            {
                title: "Kháng chiến trường kỳ",
                shortExplain: "Đường lối kháng chiến toàn dân, toàn diện, trường kỳ và tự lực cánh sinh để tiêu hao sinh lực địch.",
                visualHint: "Toàn dân kháng chiến - Tự lực cánh sinh"
            },
            {
                title: "Mốc vàng Điện Biên Phủ",
                shortExplain: "Tổng tiến công chiến lược Đông Xuân 1953-1954 kết thúc bằng Điện Biên Phủ đập tan ý chí xâm lược của Pháp.",
                visualHint: "Điện Biên Phủ 7/5/1954"
            }
        ],
        colorTheme: {
            accent: "#10B981",
            softBg: "rgba(16, 185, 129, 0.12)",
            border: "rgba(16, 185, 129, 0.25)",
            iconBg: "rgba(16, 185, 129, 0.15)"
        },
        icon: "fa-solid fa-shield",
        planet: {
            number: "04",
            name: "Hành tinh Phòng thủ",
            englishName: "Defense Planet",
            visualMotif: "comparison",
            orbitLabel: "Planet 04"
        },
        conceptModel: {
            type: "comparison",
            title: "Sách lược ngoại giao thời kỳ 1945 - 1946",
            description: "So sánh đối chiếu hai giai đoạn ngoại giao khôn khéo của Hồ Chí Minh để gạt bỏ bớt kẻ thù.",
            nodes: [
                { id: "n1", title: "Trước ngày 6/3/1946 (Hòa Tưởng đánh Pháp)", description: "Chủ trương hòa hoãn với quân Tưởng ở miền Bắc, chấp nhận cung cấp lương thực và ghế quốc hội, để tập trung lực lượng đánh Pháp xâm lược ở miền Nam.", icon: "fa-solid fa-handshake" },
                { id: "n2", title: "Sau ngày 6/3/1946 (Hòa Pháp đuổi Tưởng)", description: "Ký Hiệp định Sơ bộ cho quân Pháp ra Bắc thay thế quân Tưởng giải giáp Nhật, đổi lấy việc Pháp công nhận độc lập chủ quyền, đuổi sạch 20 vạn quân Tưởng về nước.", icon: "fa-solid fa-file-signature" }
            ]
        },
        media: {
            title: "Chiến dịch Điện Biên Phủ 1954 – Lừng lẫy 5 châu, chấn động địa cầu",
            type: "video",
            thumbnail: "https://img.youtube.com/vi/Dykwdja71IU/hqdefault.jpg",
            description: "Tóm tắt toàn cảnh chiến dịch Điện Biên Phủ: từ quyết định 'Đánh chắc tiến chắc' đến chiến thắng ngày 7/5/1954 buộc Pháp ký Hiệp định Giơ-ne-vơ.",
            sourceLabel: "Tóm tắt lịch sử Việt Nam",
            url: "https://www.youtube-nocookie.com/embed/Dykwdja71IU"
        },
        caseStudy: {
            title: "Thay đổi phương châm tác chiến tại Điện Biên Phủ",
            situation: "Ban đầu, Bộ chỉ huy chiến dịch Điện Biên Phủ đề ra phương châm 'Đánh nhanh thắng nhanh' (dự kiến trong 2 ngày 3 đêm). Tuy nhiên, sau khi khảo sát thực địa cứ điểm Pháp quá mạnh, Đại tướng Võ Nguyên Giáp đã đưa ra 'quyết định khó khăn nhất trong cuộc đời cầm quân': chuyển sang phương châm 'Đánh chắc tiến chắc'.",
            question: "Vì sao việc thay đổi phương châm tác chiến này lại là yếu tố quyết định cứu mạng sống của hàng vạn chiến sĩ và bảo đảm thắng lợi hoàn toàn cho chiến dịch Điện Biên Phủ?",
            analysisHints: [
                "Địch đã gia cố tập đoàn cứ điểm cực kỳ kiên cố với pháo binh và máy bay yểm trợ mạnh.",
                "Bộ đội ta chưa có nhiều kinh nghiệm công kiên quy mô lớn vào cứ điểm vững chắc như Điện Biên Phủ.",
                "Thay đổi sang 'Đánh chắc tiến chắc' giúp ta xây dựng trận địa chiến hào siết chặt, tiêu diệt từng cứ điểm nhỏ an toàn."
            ]
        }
    },
    {
        id: 5,
        title: "Đảng lãnh đạo cách mạng XHCN ở miền Bắc và kháng chiến chống Mỹ (1954 - 1975)",
        stationName: "Kháng chiến chống Mỹ",
        centralQuestion: "Mối quan hệ biện chứng giữa cách mạng hai miền Nam - Bắc là gì?",
        oneLineSummary: "Chương 5 vạch rõ chiến lược đồng thời hai nhiệm vụ cách mạng để giải phóng miền Nam thống nhất đất nước.",
        whyItMatters: "Hiểu được sức mạnh phối hợp giữa tiền tuyến lớn miền Nam và hậu phương lớn miền Bắc dưới sự lãnh đạo tài tình của Đảng.",
        keywords: ["Đồng khởi", "Cách mạng hai miền", "B-52", "Paris 1973", "30/4/1975"],
        quickUnderstand: "Sau năm 1954, đất nước bị chia cắt. Miền Bắc tiến lên xây dựng CNXH làm hậu phương lớn; Miền Nam đấu tranh vũ trang giải phóng dân tộc. Quân dân ta lần lượt đánh bại các chiến lược chiến tranh của Mỹ, giành thắng lợi hoàn toàn ngày 30/4/1975.",
        keyIdeas: [
            {
                title: "Nhiệm vụ hai miền",
                shortExplain: "Miền Bắc xây dựng CNXH giữ vai trò quyết định nhất; Miền Nam giải phóng dân tộc giữ vai trò quyết định trực tiếp.",
                visualHint: "Bắc quyết định nhất + Nam quyết định trực tiếp"
            },
            {
                title: "Đánh bại các chiến lược Mỹ",
                shortExplain: "Lần lượt bẻ gãy 'Chiến tranh đặc biệt', 'Chiến tranh cục bộ', 'Việt Nam hóa chiến tranh' và cuộc tập kích không quân phá hoại miền Bắc.",
                visualHint: "Mậu Thân 1968 -> Hiệp định Paris 1973"
            },
            {
                title: "Đại thắng 1975",
                shortExplain: "Tổng tiến công thần tốc giải phóng Sài Gòn, thống nhất đất nước trọn vẹn non sông.",
                visualHint: "Chiến dịch Hồ Chí Minh 30/4/1975"
            }
        ],
        colorTheme: {
            accent: "#F43F5E",
            softBg: "rgba(244, 63, 94, 0.12)",
            border: "rgba(244, 63, 94, 0.25)",
            iconBg: "rgba(244, 63, 94, 0.15)"
        },
        icon: "fa-solid fa-star",
        planet: {
            number: "05",
            name: "Hành tinh Giải phóng",
            englishName: "Liberation Planet",
            visualMotif: "balance",
            orbitLabel: "Planet 05"
        },
        conceptModel: {
            type: "balance",
            title: "Cân bằng chiến lược cách mạng hai miền Nam - Bắc",
            description: "Sự kết hợp biện chứng giữa hai nhiệm vụ chiến lược phục vụ mục tiêu chung thống nhất đất nước.",
            nodes: [
                { id: "n1", title: "Cách mạng XHCN Miền Bắc", description: "Xây dựng tiềm lực kinh tế, quốc phòng, làm nghĩa vụ hậu phương lớn chi viện sức người sức của cho tiền tuyến.", icon: "fa-solid fa-industry" },
                { id: "n2", title: "Đại hội III (1960)", description: "Nút thắt gắn kết hai nhiệm vụ chiến lược thành một hệ thống thống nhất dưới sự lãnh đạo của Đảng.", icon: "fa-solid fa-landmark" },
                { id: "n3", title: "Cách mạng Dân chủ Miền Nam", description: "Đấu tranh vũ trang và chính trị trực tiếp đánh đổ ách thống trị Mỹ-Ngụy, giải phóng đất nước.", icon: "fa-solid fa-gun" },
                { id: "n4", title: "Mục tiêu chung", description: "Hoàn thành cách mạng dân tộc dân chủ nhân dân trong cả nước, thực hiện thống nhất Tổ quốc.", icon: "fa-solid fa-arrows-spin" }
            ],
            connections: [
                { from: "n1", to: "n2" },
                { from: "n3", to: "n2" },
                { from: "n2", to: "n4" }
            ]
        },
        media: {
            title: "Tóm tắt: Cuộc kháng chiến chống Mỹ (1954–1975)",
            type: "video",
            thumbnail: "https://img.youtube.com/vi/mZ99SMWT61w/hqdefault.jpg",
            description: "Tóm tắt toàn bộ cuộc kháng chiến chống Mỹ cứu nước: cách mạng hai miền, 3 chiến lược chiến tranh của Mỹ và đại thắng mùa Xuân 30/4/1975.",
            sourceLabel: "Tóm tắt lịch sử Việt Nam",
            url: "https://www.youtube-nocookie.com/embed/mZ99SMWT61w"
        },
        caseStudy: {
            title: "Đoàn tàu Không số và Đường mòn Hồ Chí Minh trên biển",
            situation: "Để chi viện vũ khí cho chiến trường miền Nam bị Mỹ phong tỏa nghiêm trọng bằng đường bộ, Đảng ta đã quyết định thành lập Đoàn 759 và mở đường mòn Hồ Chí Minh trên biển, sử dụng những con tàu gỗ thô sơ ngụy trang làm tàu đánh cá để vận chuyển vũ khí.",
            question: "Nêu tầm quan trọng và nghệ thuật quân sự độc đáo của việc mở đường mòn Hồ Chí Minh trên biển đối với thắng lợi của cách mạng miền Nam?",
            analysisHints: [
                "Vượt qua sự kiểm soát gắt gao của hải quân và ra-đa hiện đại của Mỹ.",
                "Thể hiện tinh thần dũng cảm, sẵn sàng hy sinh, hủy tàu để giữ bí mật con đường của các chiến sĩ tàu Không số.",
                "Đáp ứng kịp thời lượng vũ khí hạng nặng cho các chiến dịch lớn ở miền Nam."
            ]
        }
    },
    {
        id: 6,
        title: "Đánh giá thời kỳ cả nước xây dựng CNXH và bảo vệ Tổ quốc (1975 - 1986)",
        stationName: "Thời kỳ bao cấp",
        centralQuestion: "Vì sao mô hình kinh tế bao cấp dẫn đến khủng hoảng nghiêm trọng những năm 1980?",
        oneLineSummary: "Chương 6 phân tích giai đoạn cả nước thống nhất nhà nước, chiến tranh biên giới và những bài học xương máu thời bao cấp.",
        whyItMatters: "Hiểu rõ bối cảnh khó khăn lịch sử và những tìm tòi sáng tạo mở đường cho công cuộc Đổi mới vĩ đại năm 1986.",
        keywords: ["Bao cấp", "Tem phiếu", "Khủng hoảng", "Chiến tranh biên giới", "Khoán 100"],
        quickUnderstand: "Sau khi thống nhất đất nước, Việt Nam áp dụng mô hình kinh tế kế hoạch tập trung bao cấp cho cả nước. Do chiến tranh biên giới phá hoại và cấm vận, nền kinh tế lâm vào khủng hoảng trầm trọng với lạm phát hơn 700%. Đảng phải tìm tòi đổi mới qua các chính sách thí điểm khoán sản phẩm.",
        keyIdeas: [
            {
                title: "Thống nhất & Bảo vệ",
                shortExplain: "Hợp nhất bộ máy nhà nước hai miền và lãnh đạo hai cuộc chiến tranh bảo vệ biên giới phía Bắc, phía Nam.",
                visualHint: "Quốc hội khóa VI + Bảo vệ biên cương"
            },
            {
                title: "Bế tắc của Bao cấp",
                shortExplain: "Cơ chế bao cấp triệt tiêu thị trường tự do, dẫn đến sản xuất đình đốn, lạm phát phi mã.",
                visualHint: "Kế hoạch tập trung - Đời sống khó khăn"
            },
            {
                title: "Đột phá 'Xé rào'",
                shortExplain: "Các tìm tòi từ thực tiễn địa phương như Khoán 100 (1981) và chủ trương Giá-Lương-Tiền mở đường cho đổi mới.",
                visualHint: "Thực tiễn 'xé rào' -> Chỉ thị 100"
            }
        ],
        colorTheme: {
            accent: "#EC4899",
            softBg: "rgba(236, 72, 153, 0.12)",
            border: "rgba(236, 72, 153, 0.25)",
            iconBg: "rgba(236, 72, 153, 0.15)"
        },
        icon: "fa-solid fa-arrows-to-circle",
        planet: {
            number: "06",
            name: "Hành tinh Thử thách",
            englishName: "Challenge Planet",
            visualMotif: "house",
            orbitLabel: "Planet 06"
        },
        conceptModel: {
            type: "house",
            title: "Trạm sinh thái chức năng của mô hình bao cấp",
            description: "Cơ cấu khép kín kiểm soát toàn bộ đời sống kinh tế xã hội thời kỳ kế hoạch hóa tập trung.",
            nodes: [
                { id: "n1", title: "Phân phối tem phiếu", description: "Mọi hàng hóa nhu yếu phẩm đều được phân phối hạn định dựa trên tem phiếu do nhà nước cấp.", icon: "fa-solid fa-ticket" },
                { id: "n2", title: "Độc quyền ngoại thương", description: "Nhà nước nắm độc quyền tuyệt đối việc xuất nhập khẩu, cấm thương nhân tự do mua bán hàng hóa.", icon: "fa-solid fa-lock" },
                { id: "n3", title: "Xóa bỏ thị trường", description: "Thị trường tự do bị coi là bất hợp pháp, hàng hóa bị kiểm soát chặt chẽ qua các trạm kiểm soát.", icon: "fa-solid fa-ban" },
                { id: "n4", title: "Chỉ tiêu pháp lệnh", description: "Hợp tác xã và nhà máy chỉ sản xuất theo đúng chỉ tiêu số lượng được giao từ cấp trên, không quan tâm chất lượng.", icon: "fa-solid fa-file-invoice" },
                { id: "n5", title: "Bù lỗ xã hội", description: "Nhà nước bù lỗ toàn bộ chi phí sản xuất cho các doanh nghiệp quốc doanh hoạt động kém hiệu quả.", icon: "fa-solid fa-hand-holding-dollar" }
            ],
            connections: [
                { from: "n4", to: "n5" },
                { from: "n3", to: "n1" }
            ]
        },
        media: {
            title: "Tóm tắt nhanh: Thời kỳ bao cấp 1975–1986",
            type: "video",
            thumbnail: "https://img.youtube.com/vi/24_wM5mo9PE/hqdefault.jpg",
            description: "Tóm tắt giai đoạn bao cấp 1975-1986: mô hình kinh tế kế hoạch hóa tập trung, hệ quả lạm phát phi mã và các bước tìm tòi đổi mới mở đường cho Đại hội VI.",
            sourceLabel: "EZ Sử",
            url: "https://www.youtube-nocookie.com/embed/24_wM5mo9PE"
        },
        caseStudy: {
            title: "Hiện tượng 'Xé rào' cứu đói ở Long An và Khoán hộ ở Vĩnh Phú",
            situation: "Cuối những năm 1970, tình trạng thiếu lương thực trầm trọng diễn ra trên cả nước. Tại Long An, Bí thư Tỉnh ủy Nguyễn Văn Chính đã chủ động 'xé rào', cho phép mua lúa của nông dân theo giá thỏa thuận sát thị trường thay vì giá thu mua rẻ mạt của nhà nước. Trước đó, Kim Ngọc ở Vĩnh Phú cũng từng chủ trương 'khoán hộ' táo bạo.",
            question: "Vì sao các hiện tượng 'xé rào' vi phạm nguyên tắc tập trung bao cấp lúc bấy giờ lại được xem là cơ sở thực tiễn cực kỳ quý báu để Đảng đúc kết đường lối Đổi mới?",
            analysisHints: [
                "Chứng minh cơ chế cũ đã lỗi thời, không còn phù hợp với quy luật khách quan của sản xuất.",
                "Thể hiện tinh thần dám nghĩ, dám làm, dám chịu trách nhiệm vì cuộc sống của nhân dân của các cán bộ địa phương.",
                "Cung cấp mô hình thực nghiệm thực tế chứng minh hiệu quả kinh tế vượt trội của cơ chế thị trường."
            ]
        }
    },
    {
        id: 7,
        title: "Đảng lãnh đạo công cuộc Đổi mới và hội nhập quốc tế (1986 - Nay)",
        stationName: "Thời kỳ Đổi mới",
        centralQuestion: "Tính đúng đắn của con đường đi lên chủ nghĩa xã hội đổi mới là gì?",
        oneLineSummary: "Chương cuối cùng làm rõ hành trình phát triển kinh tế thị trường định hướng XHCN và công tác phòng chống tham nhũng hiện nay.",
        whyItMatters: "Trang bị cho người học nhận thức toàn diện về cơ đồ, uy tín quốc tế của nước nhà và trách nhiệm bảo vệ thành quả cách mạng.",
        keywords: ["Đại hội VI", "Kinh tế thị trường", "Cương lĩnh 2011", "Đa phương hóa", "Đốt lò"],
        quickUnderstand: "Đại hội VI (1986) quyết định đổi mới toàn diện đất nước. Nước ta chuyển sang kinh tế thị trường định hướng XHCN, bình thường hóa ngoại giao với Trung Quốc, Mỹ và gia nhập WTO. Đảng cũng đẩy mạnh công tác phòng chống tham nhũng 'không có vùng cấm' để củng cố bộ máy.",
        keyIdeas: [
            {
                title: "Đại hội VI lịch sử",
                shortExplain: "Quyết định từ bỏ mô hình bao cấp cũ, nhìn thẳng vào sự thật để đổi mới tư duy kinh tế.",
                visualHint: "Nhìn thẳng sự thật - Đổi mới tư duy"
            },
            {
                title: "Mô hình định hướng XHCN",
                shortExplain: "Phát triển kinh tế thị trường đi đôi với thực hiện công bằng xã hội, xây dựng Nhà nước pháp quyền XHCN.",
                visualHint: "Kinh tế thị trường + Công bằng xã hội"
            },
            {
                title: "Ngoại giao & Chỉnh đốn",
                shortExplain: "Đường lối đối ngoại mở rộng làm bạn với các nước và công tác phòng chống tham nhũng củng cố lòng tin.",
                visualHint: "Hội nhập quốc tế + Phòng chống tham nhũng"
            }
        ],
        colorTheme: {
            accent: "#06B6D4",
            softBg: "rgba(6, 182, 212, 0.12)",
            border: "rgba(6, 182, 212, 0.25)",
            iconBg: "rgba(6, 182, 212, 0.15)"
        },
        icon: "fa-solid fa-arrows-spin",
        planet: {
            number: "07",
            name: "Hành tinh Đổi mới",
            englishName: "Renovation Planet",
            visualMotif: "flow",
            orbitLabel: "Planet 07"
        },
        conceptModel: {
            type: "flow",
            title: "Cấu trúc hệ thống Đổi mới toàn diện",
            description: "Quy trình phối hợp đồng bộ giữa phát triển kinh tế, ổn định chính trị và hội nhập quốc tế.",
            nodes: [
                { id: "n1", title: "Đổi mới tư duy kinh tế", description: "Chuyển từ kế hoạch tập trung sang kinh tế thị trường định hướng XHCN nhiều thành phần.", icon: "fa-solid fa-chart-line" },
                { id: "n2", title: "Đổi mới hệ thống chính trị", description: "Xây dựng Nhà nước pháp quyền XHCN, tinh gọn bộ máy và tăng cường dân chủ ở cơ sở.", icon: "fa-solid fa-building-columns" },
                { id: "n3", title: "Đối ngoại mở rộng", description: "Thực hiện đa phương hóa, đa dạng hóa quan hệ quốc tế, tích cực chủ động hội nhập sâu rộng.", icon: "fa-solid fa-globe" },
                { id: "n4", title: "Chỉnh đốn Đảng", description: "Tăng cường phòng chống tham nhũng, lãng phí và tiêu cực để giữ vững vai trò lãnh đạo.", icon: "fa-solid fa-shield-halved" }
            ],
            connections: [
                { from: "n1", to: "n2" },
                { from: "n2", to: "n3" },
                { from: "n2", to: "n4" }
            ]
        },
        media: {
            title: "Lịch sử Đảng: Đại hội VI – Đổi mới toàn diện đất nước (1986–1991)",
            type: "video",
            thumbnail: "https://img.youtube.com/vi/z3avEuJw9Nc/hqdefault.jpg",
            description: "Bài giảng Lịch sử Đảng về Đại hội VI (1986): đường lối đổi mới toàn diện, kinh tế thị trường định hướng XHCN và hội nhập quốc tế.",
            sourceLabel: "Bài giảng Lịch sử Đảng",
            url: "https://www.youtube-nocookie.com/embed/z3avEuJw9Nc"
        },
        caseStudy: {
            title: "Công tác phòng chống tham nhũng - Không có vùng cấm",
            situation: "Trong những năm qua, công tác phòng chống tham nhũng dưới sự chỉ đạo của Ban Chỉ đạo Trung ương đã được đẩy mạnh quyết liệt. Hàng loạt cán bộ cấp cao (kể cả Ủy viên Bộ Chính trị, Bộ trưởng) vi phạm pháp luật đều bị xử lý nghiêm minh trước pháp luật.",
            question: "Tại sao Đảng ta khẳng định cuộc đấu tranh phòng chống tham nhũng phải được tiến hành kiên quyết, kiên trì, 'không có vùng cấm, không có ngoại lệ'?",
            analysisHints: [
                "Tham nhũng là giặc nội xâm, đe dọa trực tiếp đến sự tồn vong của chế độ xã hội chủ nghĩa.",
                "Xử lý nghiêm minh để làm trong sạch bộ máy Đảng và Nhà nước, lấy lại lòng tin tuyệt đối của nhân dân.",
                "Tạo môi trường kinh doanh minh bạch, lành mạnh, thúc đẩy phát triển kinh tế bền vững."
            ]
        }
    }
];

const COSMIC_INTERACTIONS = {
    buildConcept: {
        question: "Lắp ráp mô hình: Chọn đúng 3 tiền đề trực tiếp dẫn đến sự ra đời của Đảng Cộng sản Việt Nam năm 1930.",
        options: [
            { id: "opt1", text: "Chủ nghĩa Mác - Lênin", isCorrect: true, feedback: "Chính xác! Nền tảng lý luận chính trị chính thống của giai cấp vô sản." },
            { id: "opt2", text: "Phong trào công nhân", isCorrect: true, feedback: "Chính xác! Lực lượng nòng cốt đi đầu cách mạng thuộc đại công nghiệp." },
            { id: "opt3", text: "Phong trào yêu nước", isCorrect: true, feedback: "Chính xác! Yếu tố đặc thù và sáng tạo của cách mạng Việt Nam." },
            { id: "opt4", text: "Hệ tư tưởng dân chủ tư sản Pháp", isCorrect: false, feedback: "Sai rồi! Hệ tư tưởng dân chủ tư sản đã bị chứng minh là lỗi thời và thất bại ở Việt Nam trước năm 1930." },
            { id: "opt5", text: "Chủ nghĩa cải lương Phan Châu Trinh", isCorrect: false, feedback: "Sai rồi! Xu hướng cải cách không thể giành độc lập hoàn toàn khỏi thực dân Pháp." }
        ],
        correctExplanation: "Đảng Cộng sản Việt Nam ra đời là sản phẩm của sự kết hợp biện chứng giữa 3 yếu tố: Chủ nghĩa Mác - Lênin, Phong trào công nhân và Phong trào yêu nước Việt Nam (được Hồ Chí Minh đúc kết sáng tạo)."
    },
    
    decisionScenario: {
        title: "Nhiệm vụ Quyết định: Xử lý tình hình đối ngoại năm 1946",
        situation: "Đầu năm 1946, nước Việt Nam Dân chủ Cộng hòa non trẻ đứng trước thế thù trong giặc ngoài nguy nan: 20 vạn quân Tưởng ở miền Bắc kích động lật đổ chính quyền, trong khi quân Pháp đã nổ súng đánh chiếm Nam Bộ và đang ráo riết chuẩn bị tiến quân ra Bắc.",
        question: "Với vai trò lãnh đạo chính phủ cách mạng, bạn sẽ đưa ra quyết sách đối ngoại nào để bảo vệ thành quả độc lập dân tộc tối đa?",
        options: [
            {
                id: "dec1",
                text: "Chủ động ký Hiệp định Sơ bộ (6/3/1946) chấp nhận hòa hoãn với Pháp để mượn tay Pháp đuổi 20 vạn quân Tưởng về nước, tranh thủ thời gian xây dựng lực lượng.",
                isCorrect: true,
                feedback: "Quyết định xuất sắc! Phương án này phản ánh đúng sách lược 'Hòa để tiến' tài tình của Hồ Chí Minh, giúp gạt đi kẻ thù nguy hiểm nhất lúc bấy giờ mà không tốn xương máu."
            },
            {
                id: "dec2",
                text: "Kiên quyết phát động toàn dân nổ súng kháng chiến tổng lực chống lại cả quân Pháp lẫn quân Tưởng ngay lập tức.",
                isCorrect: false,
                feedback: "Lựa chọn chưa phù hợp! Trong tình thế lực lượng cách mạng còn non trẻ, việc đối đầu trực tiếp cùng lúc với nhiều kẻ thù mạnh sẽ đẩy chính quyền cách mạng vào nguy cơ sụp đổ hoàn toàn."
            },
            {
                id: "dec3",
                text: "Liên minh quân sự với quân Tưởng để đánh Pháp ở miền Nam, chấp nhận nhường các ghế bộ trưởng chủ chốt cho lực lượng tay sai của Tưởng.",
                isCorrect: false,
                feedback: "Lựa chọn sai lầm! Bọn tay sai của Tưởng (Việt Quốc, Việt Cách) âm mưu tiêu diệt chính quyền cách mạng tận gốc. Việc thỏa hiệp nhượng quyền lực cho chúng sẽ làm mất đi chủ quyền độc lập của nhân dân."
            }
        ]
    }
};

MICRO_LEARNING_DATA.forEach((micro) => {
    const chapter = CHAPTERS_DATA.find((item) => item.id === micro.id);
    if (chapter) {
        Object.assign(chapter, micro);
    }
});
