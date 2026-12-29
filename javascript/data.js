/* ==========================================================================
   PORTFOLIO DATA MODULE (VI / EN)
   All authentic data from CV.pdf & portfolio.html — easy to maintain & extend
   ========================================================================== */

window.PORTFOLIO_DATA = {
    i18n: {
        vi: {
            nav: {
                home: 'Trang chủ',
                about: 'Hồ sơ',
                projects: 'Dự án',
                achievements: 'Thành tựu',
                education: 'Học vấn',
                services: 'Dịch vụ'
            },
            hero: {
                status: 'Sẵn sàng cho vị trí SWE / AI-ML Intern · HUIT',
                greeting: 'Xin chào, mình là',
                bio: 'Sinh viên ngành Kỹ thuật Phần mềm tại <strong>ĐH Công Thương TP.HCM (HUIT)</strong> với niềm đam mê lớn dành cho lập trình, xây dựng sản phẩm thực tế và khám phá các công nghệ <strong>AI/ML</strong>. Mình luôn giữ tinh thần cầu tiến, thích giải quyết những bài toán khó và không ngừng trau dồi tư duy kỹ thuật mỗi ngày để tạo ra giá trị thiết thực.',
                exploreProjects: 'Khám phá Dự án',
                viewCv: 'Xem CV',
                downloadCv: 'Tải CV',
                contact: 'Liên hệ tôi',
                badgeAi: 'Python · C#/.NET · Flutter',
                badgeGpa: 'Top 5% · Học bổng Xuất sắc',
                badgeCp: 'Đam mê Thuật toán'
            },
            hub: {
                eyebrow: 'KHÁM PHÁ TƯƠNG TÁC',
                title: 'Không gian <span class="gradient-text">Hồ sơ &amp; Năng lực</span>',
                subtitle: 'Chuyển nhanh giữa cá tính lập trình qua CLI và hệ sinh thái công nghệ, kèm toàn bộ hồ sơ học vấn & bảng điểm ngay bên dưới.',
                tabProfile: 'Cá tính & CLI',
                tabSkills: 'Công nghệ'
            },
            metrics: {
                gpa: 'GPA tích lũy (/4.0 · 8.93/10)',
                projects: 'Dự án Phần mềm & AI thực tế',
                toeic: 'Chứng chỉ Tiếng Anh TOEIC',
                awards: 'Giải thưởng NCKH & Thi đấu'
            },
            about: {
                eyebrow: 'HỒ SƠ & CÁ TÍNH LẬP TRÌNH',
                title: 'Lập trình viên mang tư duy <span class="gradient-text">Nghiên cứu &amp; Thực tế</span>',
                subtitle: 'Kết hợp tư duy thuật toán, khả năng tối ưu mô hình AI trên phần cứng giới hạn và sự kiên trì học hỏi từ Calisthenics.',
                profileTitle: 'Thông tin Cá nhân',
                metaName: 'Họ và tên',
                metaDob: 'Ngày sinh',
                metaOrigin: 'Quê quán',
                metaResidence: 'Cư trú',
                metaMajor: 'Chuyên ngành',
                metaMajorVal: 'Kỹ thuật Phần mềm (HUIT)',
                metaPhone: 'Điện thoại',
                languagesTitle: 'Ngoại ngữ',
                langVi: 'Tiếng Việt',
                langEn: 'Tiếng Anh',
                langKr: 'Tiếng Hàn',
                langJp: 'Tiếng Nhật',
                skillsTitle: 'Hệ sinh thái Công nghệ & Kỹ năng',
                beyondTitle: 'Chất riêng Ngoài Dòng Code',
                beyondDesc: 'Với mình, lập trình cũng giống như <strong>Calisthenics</strong> — mọi kỹ năng đều bắt đầu từ những nền tảng cơ bản, sự kiên trì lặp lại mỗi ngày và tinh thần bình tĩnh khi gặp bài toán khó.',
                beyondClub: 'Chủ nhiệm CLB HUIT Calisthenics',
                beyondTalent: "Giải Tiết mục Đặc sắc nhất HUIT's Got Talent 2026",
                beyondMentor: 'Mentor & Gia sư',
                beyondMentorSub: 'Truyền đạt C/C++, DSA & Tiếng Anh dễ hiểu',
                beyondCert: 'Chứng chỉ Data Processing & Code Generation'
            },
            projects: {
                eyebrow: 'DỰ ÁN TIÊU BIỂU & GITHUB',
                title: 'Phòng trưng bày <span class="gradient-text">Sản phẩm &amp; Nghiên cứu</span>',
                subtitle: '6 dự án trọng tâm về AI, Mobile và Web Full-Stack. Chọn từng dự án bên trái để xem chi tiết kiến trúc và mã nguồn GitHub.',
                filterAll: 'Tất cả (6)',
                filterAi: 'AI & Nghiên cứu',
                filterWeb: 'Web Full-Stack',
                filterApp: 'Mobile App',
                liveDemo: 'Trải nghiệm Live Demo',
                sourceCode: 'Mã nguồn GitHub',
                researchPrivate: 'Nghiên cứu Khoa học',
                devlabTitle: 'Góc Dev Lab & Sản phẩm Cá nhân',
                devlabSubtitle: 'Những ứng dụng cá nhân, công cụ tự chế và đồ án mình viết để phục vụ nhu cầu thực tế hàng ngày và thỏa đam mê mày mò của một lập trình viên.'
            },
            achievements: {
                eyebrow: 'THÀNH TỰU & DẤU ẤN',
                title: 'Hành trình <span class="gradient-text">Phát triển</span>',
                subtitle: 'Từ nghiên cứu AI, các cuộc thi lập trình đến hoạt động sinh viên. Nhấn vào từng ảnh để xem toàn màn hình.',
                filterAll: 'Tất cả (9)',
                filterResearch: 'Nghiên cứu AI',
                filterCp: 'Lập trình thi đấu',
                filterAcademic: 'Học thuật & Tài năng',
                honorsHeading: 'Chứng chỉ & Dấu ấn Khác',
                honor1Title: 'Hội thi Tin học Trẻ tỉnh Quảng Trị',
                honor1Desc: 'Cột mốc khởi đầu niềm đam mê lập trình thi đấu và tư duy giải thuật từ bậc phổ thông.',
                honor2Chip: 'Chứng chỉ Chuyên môn',
                honor2Title: 'AI Agent Programming Certificate',
                honor2Desc: 'Hoàn thành chương trình lập trình AI Agent tập trung vào Data Processing & Code Generation.',
                honor3Title: 'Chứng chỉ Tiếng Anh TOEIC 850+',
                honor3Desc: 'Nền tảng đọc hiểu tài liệu kỹ thuật, paper nghiên cứu AI quốc tế và giao tiếp chuyên môn tự tin.'
            },
            education: {
                eyebrow: 'HỌC VẤN & BẢNG ĐIỂM',
                title: 'Nền tảng <span class="gradient-text">Học thuật</span>',
                subtitle: 'Quá trình học tập tại Khoa Công nghệ Thông tin, Trường Đại học Công Thương TP.HCM (HUIT).',
                present: 'Hiện tại',
                uniName: 'Đại học Công Thương TP.HCM (HUIT)',
                degree: 'Kỹ sư Công Nghệ Thông Tin — Chuyên ngành Kỹ thuật Phần mềm',
                gpaRank: 'Xếp loại Xuất sắc · Top 5%',
                gpaScale10: 'Thang điểm 10: <strong>8.93 / 10</strong>',
                gpaFocus: 'Trọng tâm: Cấu trúc dữ liệu, OOP, CSDL &amp; Deep Learning',
                scholarshipsTitle: 'Học bổng & Danh hiệu',
                coursesTitle: 'Bảng điểm Môn Chuyên ngành',
                coursesSub: '18 học phần tiêu biểu sắp xếp theo học kỳ & điểm tổng kết',
                filterAll: 'Tất cả (18)',
                filterTop: '9.5+',
                filterHk1_2627: 'HK1 26–27',
                filterHk1_2526: 'HK1 25–26',
                filterY1: 'Năm nhất (24–25)',
                sortScore: 'Điểm cao nhất',
                sortDefault: 'Theo học kỳ'
            },
            services: {
                eyebrow: 'DỊCH VỤ & ĐỒNG HÀNH',
                title: 'Hợp tác & <span class="gradient-text">Hỗ trợ Chuyên môn</span>',
                subtitle: 'Đa dạng hình thức hỗ trợ từ gia sư từng môn CNTT, cố vấn miễn phí, phát triển phần mềm, huấn luyện Calisthenics đến truyền thông & kỹ thuật máy tính.',
                filterAll: 'Tất cả (19)',
                filterTutor: 'Gia sư & Ôn thi',
                filterMentor: 'Cố vấn & Free',
                filterDev: 'Lập trình & Web',
                filterFitness: 'Calisthenics',
                filterMediaPc: 'Media & Máy tính',
                showMore: 'Xem tất cả 19 dịch vụ',
                showLess: 'Thu gọn danh sách'
            },
            contact: {
                eyebrow: 'KẾT NỐI',
                title: 'Cùng kết nối &amp; <span class="gradient-text">hợp tác</span> nhé?',
                desc: 'Dù bạn là nhà tuyển dụng đang tìm kiếm <strong>Software Engineer / AI-ML Intern</strong>, đồng đội nghiên cứu, hay cần tư vấn gia sư &amp; hợp tác dự án — hộp thư của mình luôn rộng mở!',
                phone: 'Điện thoại / Zalo',
                openForm: 'Gửi lời nhắn ngay',
                viewCv: 'Xem hồ sơ CV'
            },
            footer: {
                tagline: 'Hoàng Xuân Phi Long · TP. Hồ Chí Minh'
            },
            cmd: {
                navigate: 'di chuyển',
                select: 'chọn',
                close: 'đóng',
                placeholder: 'Tìm nhanh mục, dự án, hành động...'
            },
            cvModal: {
                title: 'Hồ sơ Năng lực (CV)',
                openTab: 'Mở tab mới'
            },
            contactModal: {
                eyebrow: 'LIÊN HỆ & ĐĂNG KÝ',
                title: 'Gửi lời nhắn cho Phi Long',
                subtitle: 'Tin nhắn được gửi thẳng về Gmail hoanglong150906@gmail.com hoặc bạn có thể nhắn Zalo ngay bên dưới.',
                nameLabel: 'Họ và tên *',
                phoneLabel: 'Số điện thoại / Email *',
                topicLabel: 'Chủ đề / Dịch vụ quan tâm',
                messageLabel: 'Lời nhắn chi tiết *',
                submit: 'Gửi về Gmail của Long',
                zaloBtn: 'Nhắn Zalo trực tiếp (0357 534 303)',
                orDivider: 'hoặc trao đổi nhanh qua'
            },
            toasts: {
                copied: 'Đã sao chép:',
                themeDark: 'Đã chuyển sang giao diện Tối (Signature)',
                themeLight: 'Đã chuyển sang giao diện Sáng',
                langSwitched: 'Đã chuyển sang Tiếng Việt',
                formSent: 'Đã gửi thành công về Gmail của Phi Long! Mình sẽ sớm phản hồi.',
                formMailto: 'Đang mở ứng dụng Email với nội dung đã soạn sẵn!',
                zaloOpened: 'Đã copy nội dung và mở Zalo của Phi Long!'
            },
            typingRoles: [
                'Software Engineer & AI/ML Researcher',
                'Competitive Programmer (ICPC & OLP.TIN)',
                'Full-Stack .NET & Python Builder',
                'Calisthenics Performer & IT Mentor'
            ]
        },
        en: {
            nav: {
                home: 'Home',
                about: 'About',
                projects: 'Projects',
                achievements: 'Achievements',
                education: 'Education',
                services: 'Services'
            },
            hero: {
                status: 'Open for SWE / AI-ML Internships · HUIT',
                greeting: "Hi there, I'm",
                bio: 'Software Engineering student at <strong>HUIT</strong> with a genuine passion for coding, building practical software, and exploring <strong>AI/ML</strong> technologies. I love tackling challenging problems, learning continuously from every project, and honing my engineering craft every day.',
                exploreProjects: 'Explore Projects',
                viewCv: 'Preview CV',
                downloadCv: 'Download CV',
                contact: 'Contact Me',
                badgeAi: 'Python · C#/.NET · Flutter',
                badgeGpa: 'Top 5% · Excellence Scholar',
                badgeCp: 'Algorithms Enthusiast'
            },
            hub: {
                eyebrow: 'INTERACTIVE WORKSPACE',
                title: 'Profile &amp; <span class="gradient-text">Capabilities Hub</span>',
                subtitle: 'Switch between my interactive CLI profile and technical stack, with my complete university transcript right below.',
                tabProfile: 'Profile & CLI',
                tabSkills: 'Tech Stack'
            },
            metrics: {
                gpa: 'Cumulative GPA (/4.0 · 8.93/10)',
                projects: 'Software & AI Projects',
                toeic: 'TOEIC English Proficiency',
                awards: 'Research & Contest Awards'
            },
            about: {
                eyebrow: 'PROFILE & ENGINEERING DNA',
                title: 'A Software Engineer Driven by <span class="gradient-text">Research &amp; Execution</span>',
                subtitle: 'Blending strong algorithmic foundations, edge AI optimization under hardware constraints, and the daily discipline of Calisthenics.',
                profileTitle: 'Personal Snapshot',
                metaName: 'Full Name',
                metaDob: 'Date of Birth',
                metaOrigin: 'Hometown',
                metaResidence: 'Location',
                metaMajor: 'Major',
                metaMajorVal: 'Software Engineering (HUIT)',
                metaPhone: 'Phone',
                languagesTitle: 'Languages',
                langVi: 'Vietnamese',
                langEn: 'English',
                langKr: 'Korean',
                langJp: 'Japanese',
                skillsTitle: 'Technical Stack & Arsenal',
                beyondTitle: 'Beyond The Code',
                beyondDesc: 'To me, software engineering mirrors <strong>Calisthenics</strong> — every skill starts from basic fundamentals, daily consistency, and staying calm when solving tough problems.',
                beyondClub: 'President, HUIT Calisthenics Club',
                beyondTalent: "Most Outstanding Act — HUIT's Got Talent 2026",
                beyondMentor: 'Mentor & Tutor',
                beyondMentorSub: 'Teaching C/C++, DSA & English clearly',
                beyondCert: 'Data Processing & Code Generation Certificate'
            },
            projects: {
                eyebrow: 'FEATURED & GITHUB PROJECTS',
                title: 'Interactive <span class="gradient-text">Project Studio</span>',
                subtitle: '6 flagship projects across AI research, Flutter mobile, and full-stack web. Select any project on the left to inspect its architecture.',
                filterAll: 'All (6)',
                filterAi: 'AI & Research',
                filterWeb: 'Web Full-Stack',
                filterApp: 'Mobile App',
                liveDemo: 'Open Live Demo',
                sourceCode: 'GitHub Repo',
                researchPrivate: 'Scientific Research',
                devlabTitle: 'Dev Lab & Personal Builds',
                devlabSubtitle: 'Personal apps, developer utilities, and coursework experiments built to solve everyday problems and explore new ideas.'
            },
            achievements: {
                eyebrow: 'ACHIEVEMENTS & MILESTONES',
                title: 'Milestones &amp; <span class="gradient-text">Journey</span>',
                subtitle: 'From AI research and programming contests to student activities. Click any card to view full-size.',
                filterAll: 'All (9)',
                filterResearch: 'AI Research',
                filterCp: 'Competitive Programming',
                filterAcademic: 'Academic & Talent',
                honorsHeading: 'Certificates & Other Milestones',
                honor1Title: 'Provincial Youth Informatics Competition',
                honor1Desc: 'An early milestone in Quang Tri that sparked my passion for competitive programming and algorithms.',
                honor2Chip: 'Technical Certificate',
                honor2Title: 'AI Agent Programming Certificate',
                honor2Desc: 'Completed specialized training in AI Agent Programming focusing on Data Processing & Code Generation.',
                honor3Title: 'TOEIC 850+ English Proficiency',
                honor3Desc: 'Strong foundation for reading international AI research papers, technical docs, and professional collaboration.'
            },
            education: {
                eyebrow: 'EDUCATION & TRANSCRIPT',
                title: 'Academic <span class="gradient-text">Foundation</span>',
                subtitle: 'Coursework and academic progress at the Faculty of Information Technology, HCMC University of Industry and Trade (HUIT).',
                present: 'Present',
                uniName: 'HCMC University of Industry and Trade (HUIT)',
                degree: 'B.Eng. in Information Technology — Software Engineering',
                gpaRank: 'Excellent Standing · Top 5%',
                gpaScale10: '10-Point Scale: <strong>8.93 / 10</strong>',
                gpaFocus: 'Focus: Data Structures &amp; Algorithms, OOP, Databases &amp; Deep Learning',
                scholarshipsTitle: 'Scholarships & Honors',
                coursesTitle: 'Core CS Coursework',
                coursesSub: '18 selected IT subjects organized by semester & final grade',
                filterAll: 'All (18)',
                filterTop: '9.5+',
                filterHk1_2627: 'Sem 1 · 26–27',
                filterHk1_2526: 'Sem 1 · 25–26',
                filterY1: 'Year 1 (24–25)',
                sortScore: 'Highest First',
                sortDefault: 'By Semester'
            },
            services: {
                eyebrow: 'SERVICES & MENTORING',
                title: 'Collaboration &amp; <span class="gradient-text">Services</span>',
                subtitle: 'Subject-based CS tutoring, free academic/CV mentoring, web & tool development, Calisthenics coaching, media editing, and PC services.',
                filterAll: 'All (19)',
                filterTutor: 'Tutoring',
                filterMentor: 'Mentoring & Free',
                filterDev: 'Dev & Web',
                filterFitness: 'Calisthenics',
                filterMediaPc: 'Media & PC',
                showMore: 'Show all 19 services',
                showLess: 'Show fewer'
            },
            contact: {
                eyebrow: 'GET IN TOUCH',
                title: "Let's connect &amp; <span class=\"gradient-text\">build together</span>",
                desc: "Whether you're hiring a <strong>Software Engineering / AI-ML Intern</strong>, looking for a research teammate, or inquiring about tutoring &amp; collaborations — my inbox is always open!",
                phone: 'Phone / Zalo',
                openForm: 'Send a Message',
                viewCv: 'Preview Resume'
            },
            footer: {
                tagline: 'Hoang Xuan Phi Long · Ho Chi Minh City'
            },
            cmd: {
                navigate: 'navigate',
                select: 'select',
                close: 'close',
                placeholder: 'Jump to section, project, or action...'
            },
            cvModal: {
                title: 'Curriculum Vitae (CV)',
                openTab: 'Open in New Tab'
            },
            contactModal: {
                eyebrow: 'CONTACT & BOOKING',
                title: 'Send a message to Phi Long',
                subtitle: 'Messages are sent straight to hoanglong150906@gmail.com, or chat directly via Zalo below.',
                nameLabel: 'Full Name *',
                phoneLabel: 'Phone or Email *',
                topicLabel: 'Topic / Service',
                messageLabel: 'Message *',
                submit: 'Send to Gmail',
                zaloBtn: 'Chat on Zalo (0357 534 303)',
                orDivider: 'or reach out directly via'
            },
            toasts: {
                copied: 'Copied to clipboard:',
                themeDark: 'Switched to Dark Mode (Signature)',
                themeLight: 'Switched to Light Mode',
                langSwitched: 'Switched to English',
                formSent: 'Sent straight to Phi Long\'s Gmail! I will reply soon.',
                formMailto: 'Opening your email app with the pre-filled message!',
                zaloOpened: 'Details copied — opening Phi Long\'s Zalo!'
            },
            typingRoles: [
                'Software Engineer & AI/ML Researcher',
                'Competitive Programmer (ICPC & OLP.TIN)',
                'Full-Stack .NET & Python Builder',
                'Calisthenics Performer & IT Mentor'
            ]
        }
    },

    skills: [
        {
            icon: 'fas fa-code',
            title: { vi: 'Ngôn ngữ Lập trình', en: 'Languages' },
            items: ['Python', 'C#', 'C / C++ (OOP & DSA)', 'Java', 'Dart', 'JavaScript', 'SQL', 'HTML5 / CSS3']
        },
        {
            icon: 'fas fa-brain',
            title: { vi: 'AI / Machine Learning & Data', en: 'AI / ML & Data' },
            items: ['PyTorch', 'Whisper', 'Wav2Vec 2.0', 'Sherpa-ONNX', 'ONNX Runtime', 'Swin Transformer', 'ResNet-50', 'ViT', 'MediaPipe', 'RAG', 'Qdrant', 'Scikit-learn']
        },
        {
            icon: 'fas fa-cubes',
            title: { vi: 'Web, Mobile & Desktop', en: 'Web, Mobile & Desktop' },
            items: ['Flutter', 'Java Spring Boot', 'ASP.NET MVC 5', '.NET 8 / WPF / MVVM', 'Entity Framework 6', 'SQL Server', 'MySQL 8', 'SQLite / Firestore', 'Thymeleaf / Bootstrap 5']
        },
        {
            icon: 'fas fa-toolbox',
            title: { vi: 'Kiến trúc & Công cụ', en: 'Architecture & Tools' },
            items: ['Git / GitHub', 'TCP Socket', 'Offline-First Sync', 'INT8 Quantization', 'RBAC & Transactions', 'Competitive Programming', 'Team Leadership']
        }
    ],

    projects: [
        {
            id: 'local-vietnamese-ai',
            featured: true,
            category: 'ai',
            badgeType: 'award',
            stars: null,
            badge: {
                vi: 'Giải Nhì Khoa · KK Cấp Trường',
                en: '2nd Place Faculty · Hon. Mention Univ.'
            },
            period: 'Jan 2026 – May 2026',
            title: {
                vi: 'Hệ thống AI Đàm thoại Tiếng Việt Chạy Local',
                en: 'Local Vietnamese Conversational AI System'
            },
            role: {
                vi: 'Speech-to-Text (STT) Module Lead · Dự án Nghiên cứu Khoa học',
                en: 'Speech-to-Text (STT) Module Lead · Team Research Project'
            },
            summary: {
                vi: 'Xây dựng hệ thống trợ lý giọng nói tiếng Việt chạy hoàn toàn cục bộ (STT → LLM+RAG → TTS) tối ưu suy luận CPU thời gian thực.',
                en: 'Built a fully local end-to-end Vietnamese conversational AI pipeline (STT → LLM+RAG → TTS) optimized for real-time CPU inference.'
            },
            metrics: ['WER 22.7% (FLEURS)', 'RTF = 0.007', '~50% Latency Cut (INT8)'],
            tech: ['Python', 'PyTorch', 'Whisper', 'Wav2Vec 2.0', 'Sherpa-ONNX', 'ONNX Runtime', 'Qdrant', 'RAG'],
            bullets: {
                vi: [
                    'Khảo sát và benchmark 3 kiến trúc STT cho tiếng Việt: End-to-End Transformer (Whisper), CTC-based (Wav2Vec 2.0) và Zipformer (Sherpa-ONNX) trên 3 bộ dữ liệu Google FLEURS, Mozilla Common Voice 24.0 và VLSP 2020.',
                    'Wav2Vec 2.0 đạt WER 22.7% trên tập FLEURS với RTF = 0.007.',
                    'Tối ưu suy luận thuần CPU bằng chuyển đổi ONNX và INT8 Post-Training Quantization, đạt RTF < 1.0 và giảm ~50% độ trễ so với FP32.',
                    'Thiết kế giao diện tích hợp module STT dạng kiến trúc module hóa cho toàn bộ pipeline Speech-to-Speech (STT → LLM+RAG → TTS).'
                ],
                en: [
                    'Surveyed and benchmarked 3 Vietnamese STT architectures: End-to-End Transformer (Whisper), CTC-based (Wav2Vec 2.0), and Zipformer (Sherpa-ONNX) across Google FLEURS, Mozilla Common Voice 24.0, and VLSP 2020.',
                    'Wav2Vec 2.0 achieved 22.7% WER on FLEURS with RTF = 0.007.',
                    'Optimized CPU-only inference via ONNX export and INT8 Post-Training Quantization, achieving RTF < 1.0 and reducing latency by ~50% vs. FP32.',
                    'Designed the modular STT integration interface inside the full Speech-to-Speech pipeline (STT → LLM+RAG → TTS).'
                ]
            },
            github: null,
            demo: null
        },
        {
            id: 'healthflow-flutter',
            featured: true,
            category: 'app',
            badgeType: 'award',
            stars: 3,
            badge: {
                vi: 'Flutter Mobile · Offline-First',
                en: 'Flutter Mobile · Offline-First'
            },
            period: '2026',
            title: {
                vi: 'HealthFlow v2.0 — Sức khỏe, Dinh dưỡng & Calisthenics',
                en: 'HealthFlow v2.0 — Health, Nutrition & Calisthenics'
            },
            role: {
                vi: 'Nhóm trưởng Đồ án · Chủ nhiệm CLB HUIT Calisthenics',
                en: 'Team Lead · President of HUIT Calisthenics Club'
            },
            summary: {
                vi: 'Ứng dụng Flutter đa nền tảng thống nhất theo dõi sức khỏe, quản lý dinh dưỡng và tập luyện Calisthenics / Street-Lifting bài bản với kiến trúc Offline-first SQLite/Firestore.',
                en: 'Cross-platform Flutter app unifying health metrics, nutrition logging, and scientific Calisthenics / Street-Lifting progressions on an Offline-first SQLite/Firestore stack.'
            },
            metrics: ['7 Static + 4 Dynamic Trees', 'Offline-First SQLite', 'Camera PPG & ML Kit'],
            tech: ['Flutter', 'Dart', 'SQLite', 'Firebase Firestore', 'ML Kit', 'WGER API', 'PDF/CSV'],
            bullets: {
                vi: [
                    'Thiết kế kiến trúc Offline-first (SQLite cục bộ + đồng bộ nền Firebase Firestore) đảm bảo ứng dụng vận hành mượt ngay cả khi không có mạng hoặc chưa cấu hình cloud.',
                    'Xây dựng hệ sinh thái Calisthenics tách biệt 2 phân khu Nhóm cơ (Street-Lifting 0→+30kg) & Kỹ năng (7 cây Skill Tĩnh & 4 cây Skill Động 14 ngày), 5 chế độ bấm giờ Arena (EMOM, Tabata, AMRAP, Static Hold, Tháp Reps) và công thức Calo ACSM/MET.',
                    'Tích hợp phân hệ Sức khỏe (đo nhịp tim Camera PPG, đếm bước nền, BMI & Điểm Sinh Lực, xuất PDF/CSV) và Dinh dưỡng (kho món ăn Việt, Open Food Facts/USDA, quét mã vạch & ML Kit).'
                ],
                en: [
                    'Architected an Offline-first persistence layer combining local SQLite (healthflow.db) with background Firebase Firestore synchronization.',
                    'Built the Calisthenics ecosystem with 2 dedicated tracks (Street-Lifting 0→+30kg & 14-day progressions across 7 Static + 4 Dynamic skill trees), 5 Arena timer modes (EMOM, Tabata, AMRAP, Static Hold, Rep Pyramid), and ACSM/MET calorie equations.',
                    'Integrated Health tracking (Camera PPG heart rate, background pedometer, Vitality Score, PDF/CSV export) and Nutrition logging (Vietnamese food DB, Open Food Facts/USDA, barcode scan & ML Kit).'
                ]
            },
            github: 'https://github.com/YuluWusu/HealthFlow',
            demo: null
        },
        {
            id: 'longspend-flutter',
            featured: false,
            category: 'app',
            badgeType: 'default',
            stars: 1,
            badge: {
                vi: 'Flutter · Riverpod 3 · Offline-First',
                en: 'Flutter · Riverpod 3 · Offline-First'
            },
            period: 'Dec 2026',
            title: {
                vi: 'LongSpend — Ứng dụng Quản lý Chi tiêu Cá nhân Offline-First',
                en: 'LongSpend — Offline-First Personal Finance App'
            },
            role: {
                vi: 'Tác giả & Mobile Engineer',
                en: 'Creator & Solo Mobile Engineer'
            },
            summary: {
                vi: 'Ứng dụng di động quản lý tài chính cá nhân chạy hoàn toàn ngoại tuyến bằng Flutter, Riverpod 3, Material 3 và SQLite, sử dụng số nguyên VND để đảm bảo độ chính xác tuyệt đối.',
                en: 'Fully offline personal finance mobile app built with Flutter, Riverpod 3, Material 3, and SQLite using exact integer VND arithmetic for zero rounding errors.'
            },
            metrics: ['Integer VND Math', 'Multi-Wallet & Transfers', '30-Day Runway Forecast'],
            tech: ['Flutter', 'Dart', 'Riverpod 3', 'Material 3', 'SQLite (sqflite)'],
            bullets: {
                vi: [
                    'Xây dựng kiến trúc offline-first 100% với Flutter, Riverpod 3 và SQLite; toàn bộ phép tính tiền tệ dùng số nguyên VND tránh sai số dấu phẩy động.',
                    'Hỗ trợ quản lý đa ví linh hoạt, chuyển tiền nội bộ tách biệt khỏi thu/chi thực tế và theo dõi khoản Tạm ứng / Hoàn trả giữa các ví.',
                    'Dashboard trực quan với biểu đồ 7 ngày, Top 3 danh mục chi, dự báo số ngày đủ dùng dựa trên mức chi 30 ngày gần nhất, cảnh báo ngân sách 80%/100% và chi tiêu định kỳ có nhắc nhở cục bộ.'
                ],
                en: [
                    'Engineered a 100% offline-first mobile architecture with Flutter, Riverpod 3, and SQLite using exact integer VND math to prevent floating-point drift.',
                    'Implemented flexible multi-wallet management, internal transfers isolated from income/expense stats, and inter-wallet Advance / Repayment tracking.',
                    'Built an actionable Dashboard with 7-day charts, Top 3 categories, 30-day cash runway forecasting, 80%/100% budget alerts, quick denomination chips, and recurring expense reminders.'
                ]
            },
            github: 'https://github.com/YuluWusu/LongSpend',
            demo: null
        },
        {
            id: 'huit-gpa-calculator',
            featured: false,
            category: 'web',
            badgeType: 'default',
            stars: 2,
            badge: {
                vi: 'Web Tool Live · Dành cho SV HUIT',
                en: 'Live Web Tool · For HUIT Students'
            },
            period: 'Dec 2026',
            title: {
                vi: 'HUIT GPA Calculator — Công cụ Tính & Mô phỏng Điểm',
                en: 'HUIT GPA Calculator — Grade & Target Simulator'
            },
            role: {
                vi: 'Tác giả & Full-Stack Developer',
                en: 'Creator & Solo Developer'
            },
            summary: {
                vi: 'Ứng dụng web thực tế giúp sinh viên HUIT tính điểm GPA học kỳ/tích lũy chuẩn hệ 4, tự động tải điểm từ cổng trường, mô phỏng GPA mục tiêu và xuất/nhập CSV.',
                en: 'Production web app for HUIT students to calculate semester & cumulative GPA, auto-import grades, simulate target GPA scenarios, and export/import CSV.'
            },
            metrics: ['Live on Vercel', 'LocalStorage Privacy', 'CSV Import/Export'],
            tech: ['JavaScript', 'HTML5', 'CSS3', 'LocalStorage', 'Vercel'],
            bullets: {
                vi: [
                    'Hỗ trợ cả hai chế độ: nhập điểm thủ công linh hoạt và tự động đồng bộ bảng điểm từ hệ thống đào tạo HUIT.',
                    'Tích hợp tính năng mô phỏng GPA mục tiêu giúp sinh viên tính trước điểm cần đạt ở các học kỳ tiếp theo để giữ học bổng hoặc tốt nghiệp loại Giỏi/Xuất sắc.',
                    'Thiết kế ưu tiên quyền riêng tư: toàn bộ dữ liệu điểm lưu cục bộ trên trình duyệt (localStorage), hỗ trợ xuất/nhập CSV tiện lợi.'
                ],
                en: [
                    'Supports both flexible manual grade entry and automated grade import from the university portal.',
                    'Built a Target GPA Simulator allowing students to plan required grades for upcoming semesters to secure scholarships or honors.',
                    'Privacy-first design: all transcript data stays locally in browser localStorage with one-click CSV backup & restore.'
                ]
            },
            github: 'https://github.com/YuluWusu/huit-gpa-calculator',
            demo: 'https://huit-gpa-calculator.vercel.app'
        },
        {
            id: 'visign2voice',
            featured: true,
            category: 'ai',
            badgeType: 'default',
            stars: 2,
            badge: {
                vi: 'Multimodal AI · Ngôn ngữ Ký hiệu',
                en: 'Multimodal AI · Sign Language'
            },
            period: '2026',
            title: {
                vi: 'ViSign2Voice — Nhận diện & Dịch Ngôn ngữ Ký hiệu Việt Nam',
                en: 'ViSign2Voice — Vietnamese Sign Language to Text & Speech'
            },
            role: {
                vi: 'AI Developer & Researcher',
                en: 'AI Developer & Researcher'
            },
            summary: {
                vi: 'Hệ thống đa phương thức nhận diện cử chỉ ngôn ngữ ký hiệu tiếng Việt theo thời gian thực qua MediaPipe kết hợp các mô hình Deep Learning chuỗi thời gian và xuất giọng nói.',
                en: 'Real-time multimodal Vietnamese Sign Language recognition and translation pipeline using MediaPipe skeletal landmarks and sequence Deep Learning models.'
            },
            metrics: ['MediaPipe Pose/Hands', 'GCN · LSTM · Transformer', 'Real-Time Pipeline'],
            tech: ['Python', 'MediaPipe', 'Deep Learning', 'GCN', 'LSTM', 'Transformer', 'Jupyter'],
            bullets: {
                vi: [
                    'Sử dụng MediaPipe trích xuất đặc trưng khung xương (pose & hands) từ luồng video để biểu diễn cử chỉ ngôn ngữ ký hiệu nhẹ và chính xác.',
                    'Tổ chức mã nguồn chuẩn hóa theo pipeline dữ liệu (raw → processed → interim), thử nghiệm đa kiến trúc Deep Learning gồm GCN, LSTM và Transformer.',
                    'Kết nối đầu ra nhận diện sang chuyển đổi văn bản và tổng hợp giọng nói tiếng Việt hỗ trợ giao tiếp cho người khiếm thính.'
                ],
                en: [
                    'Extracted lightweight pose and hand skeletal landmarks from video streams using MediaPipe for real-time gesture representation.',
                    'Structured a clean ML data pipeline (raw → processed → interim) experimenting across GCN, LSTM, and Transformer architectures.',
                    'Connected recognized gloss predictions to Vietnamese text & speech output to assist accessible communication.'
                ]
            },
            github: 'https://github.com/YuluWusu/Multimodal-Recognition-and-Translation-of-Vietnamese-Sign-Language-to-Text-and-Speech',
            demo: null
        },
        {
            id: 'skygatehub',
            featured: true,
            category: 'web',
            badgeType: 'default',
            stars: 1,
            badge: {
                vi: 'Java 21 · Spring Boot · TCP Socket',
                en: 'Java 21 · Spring Boot · TCP Socket'
            },
            period: 'Nov 2026',
            title: {
                vi: 'SkyGateHub — Hệ thống Du lịch Sinh thái Cổng Trời Đông Giang',
                en: 'SkyGateHub — Eco-Tourism & Resort Management System'
            },
            role: {
                vi: 'Backend & Full-Stack Engineer',
                en: 'Backend & Full-Stack Engineer'
            },
            summary: {
                vi: 'Nền tảng Web Full-stack (Java Spring Boot) tích hợp đặt vé cáp treo, lưu trú, ẩm thực trên 1 luồng đặt chỗ hợp nhất (Unified Booking Pipeline) và soát vé đa trạm qua TCP Socket.',
                en: 'Full-stack Java 21 / Spring Boot platform unifying cable-car ticketing, resort stays, dining, and multi-station TCP Socket check-in with pessimistic concurrency locking.'
            },
            metrics: ['30 Tables + 1 View', 'TCP Socket :9090', 'Pessimistic Locking'],
            tech: ['Java 21', 'Spring Boot 4.1', 'Spring Data JPA', 'MySQL 8.0', 'Thymeleaf', 'TCP Socket', 'Java Swing', 'JUnit 5'],
            bullets: {
                vi: [
                    'Thiết kế CSDL MySQL 8.0 chuẩn hóa gồm 30 bảng + 1 View tổng hợp (V_DON_DAT_TONG_HOP), phục vụ trọn vẹn vé lẻ/combo theo giá mùa lễ, 4 khu lưu trú (15 hạng/30 phòng vật lý, phụ thu +20%) và đặt bàn/gộp bàn nhà hàng theo 3 ca ăn.',
                    'Xây dựng hạ tầng đa luồng (@Async sinh QR/thông báo, @Scheduled tự hủy đơn quá hạn 30 phút) và chống race condition/overbooking/deadlock bằng khóa bi quan PESSIMISTIC_WRITE, lock striping 64 khóa và AtomicInteger.',
                    'Phát triển CheckInSocketServer (cổng TCP 9090, ThreadPool 10 luồng) phục vụ đồng thời nhiều trạm GateCheckinClientApp (Java Swing độc lập), kèm trang demo bắn đồng thời đa luồng và kiểm thử JUnit 5 + Mockito.'
                ],
                en: [
                    'Designed a normalized MySQL 8.0 schema with 30 tables + 1 summary View (V_DON_DAT_TONG_HOP), powering dynamic seasonal ticketing, 4 resort zones (15 tiers/30 rooms, +20% holiday surcharge), and multi-table dining group bookings.',
                    'Engineered concurrency safeguards (@Async QR/email tasks, @Scheduled 30-min order auto-cancel) preventing overbooking, double check-in, and deadlocks via PESSIMISTIC_WRITE, 64-key lock striping, and AtomicInteger.',
                    'Built CheckInSocketServer (TCP port 9090, 10-thread pool) serving multiple standalone GateCheckinClientApp (Java Swing) terminals, plus an admin concurrency stress-test page verified with JUnit 5 & Mockito.'
                ]
            },
            github: 'https://github.com/YuluWusu/SkyGateHub',
            demo: null
        },
        {
            id: 'devhud-scratchpad',
            featured: false,
            category: 'app',
            badgeType: 'default',
            stars: 1,
            badge: {
                vi: '.NET 8 Desktop · Cyberpunk UI',
                en: '.NET 8 Desktop · Cyberpunk UI'
            },
            period: 'Oct 2026',
            title: {
                vi: 'DevHUD — Tactical Command Scratchpad & Task Runner',
                en: 'DevHUD — Tactical Command Scratchpad & Task Runner'
            },
            role: {
                vi: 'Tác giả & Desktop Engineer',
                en: 'Creator & Desktop Engineer'
            },
            summary: {
                vi: 'Tiện ích bàn phím phong cách Cyberpunk Acrylic HUD dành cho lập trình viên tốc độ cao: ghi chú nhanh, đồng hồ micro-Pomodoro và trình chạy tác vụ nhanh trên Windows.',
                en: 'Keyboard-driven Cyberpunk Acrylic HUD utility built with WPF & .NET 8 combining an instant scratchpad, micro-Pomodoro timer, and quick task runner.'
            },
            metrics: ['.NET 8.0 Native', 'WPF Acrylic HUD', 'Keyboard-First UX'],
            tech: ['C#', '.NET 8', 'WPF', 'XAML', 'Windows Acrylic UI'],
            bullets: {
                vi: [
                    'Thiết kế giao diện HUD trong suốt (WPF Acrylic) tối giản, bật/tắt tức thì bằng phím tắt giúp lập trình viên không bị ngắt mạch tập trung khi đang code.',
                    'Tích hợp 3 công cụ cốt lõi trong một khung gọn nhẹ: Command Scratchpad ghi chú nhanh, bộ đếm micro-Pomodoro và Task Runner chạy lệnh thường dùng.',
                    'Xây dựng thuần trên .NET 8 & Windows 10/11 với độ trễ cực thấp và mức tiêu thụ tài nguyên tối ưu.'
                ],
                en: [
                    'Crafted a translucent WPF Acrylic HUD overlay triggered via global hotkeys so developers stay in flow without context switching.',
                    'Combined three daily productivity tools into one lightweight surface: instant command scratchpad, micro-Pomodoro timer, and quick task runner.',
                    'Built natively on .NET 8 for Windows 10/11 with ultra-low latency and minimal memory footprint.'
                ]
            },
            github: 'https://github.com/YuluWusu/DevHUD-Command-Scratchpad',
            demo: null
        },
        {
            id: 'skin-cancer-hybrid',
            featured: true,
            category: 'ai',
            badgeType: 'default',
            stars: null,
            badge: {
                vi: 'Computer Vision · Y tế AI',
                en: 'Computer Vision · Medical AI'
            },
            period: 'Aug 2025 – Mar 2026',
            title: {
                vi: 'Chẩn đoán Ung thư Da — Hybrid CNN-Transformer',
                en: 'Skin Cancer Diagnosis — Hybrid CNN-Transformer'
            },
            role: {
                vi: 'Research Member (Huấn luyện & Đánh giá Mô hình) · NCKH',
                en: 'Research Member (Model Training & Evaluation) · Team Research'
            },
            summary: {
                vi: 'Kết hợp đặc trưng cục bộ của CNN và biểu diễn toàn cục của Vision Transformer bằng Feature Fusion trên bộ dữ liệu ISIC 2019.',
                en: 'Combined local CNN features with global Transformer representations via Feature Fusion on the ISIC 2019 multi-class skin lesion dataset.'
            },
            metrics: ['Accuracy 91.06%', 'F1-Score 0.9107', 'Lowest False Negative'],
            tech: ['Python', 'PyTorch', 'ResNet-50', 'Swin Transformer', 'EfficientNet', 'ViT', 'ISIC 2019'],
            bullets: {
                vi: [
                    'Xây dựng và huấn luyện 4 kiến trúc lai Hybrid CNN-Transformer sử dụng Feature Fusion (nối đặc trưng cục bộ CNN + biểu diễn toàn cục Transformer) trên tập dữ liệu ISIC 2019.',
                    'Mô hình đạt kết quả cao nhất — ResNet-50 + Swin Transformer — đạt Accuracy 91.06%, Precision 0.9108, Recall 0.9106, F1 0.9107 sau 30 epoch fine-tuning.',
                    'Phân tích Confusion Matrix cho cả 4 mô hình; ResNet + Swin có tỷ lệ False Negative thấp nhất — chỉ số quan trọng trong sàng lọc ung thư lâm sàng.'
                ],
                en: [
                    'Built and trained 4 Hybrid CNN-Transformer architectures using Feature Fusion on the ISIC 2019 dataset.',
                    'ResNet-50 + Swin Transformer achieved the highest results among the 4 tested models: 91.06% Accuracy, 0.9108 Precision, 0.9106 Recall, and 0.9107 F1 after 30-epoch fine-tuning.',
                    'Analyzed Confusion Matrices across all 4 models; ResNet + Swin recorded the lowest False Negative rate for clinical cancer screening.'
                ]
            },
            github: null,
            demo: null
        },
        {
            id: 'ckd-diagnosis-ml',
            featured: false,
            category: 'ai',
            badgeType: 'default',
            stars: 1,
            badge: {
                vi: 'Machine Learning · Y tế Lâm sàng',
                en: 'Machine Learning · Clinical AI'
            },
            period: 'Nov 2026',
            title: {
                vi: 'Mô hình AI Chẩn đoán Bệnh Thận Mạn Tính (CKD)',
                en: 'AI Model for Chronic Kidney Disease (CKD) Diagnosis'
            },
            role: {
                vi: 'Nhóm trưởng · Đồ án Học Máy (HUIT)',
                en: 'Team Lead · Machine Learning Course Project'
            },
            summary: {
                vi: 'Quy trình Học máy có giám sát chống rò rỉ dữ liệu (Data Leakage-Free) trên 400 hồ sơ lâm sàng UCI (24 chỉ số sinh hóa) nhằm tối ưu độ nhạy phát hiện sớm bệnh thận.',
                en: 'Leakage-free supervised Machine Learning pipeline on the UCI clinical dataset (400 patients, 24 biomarkers) focused on maximizing clinical Recall.'
            },
            metrics: ['Leakage-Free Pipeline', '24 Clinical Features', 'High Recall Focus'],
            tech: ['Python', 'Jupyter Notebook', 'Scikit-learn', 'Pandas', 'Feature Engineering'],
            bullets: {
                vi: [
                    'Xây dựng quy trình tiền xử lý và đánh giá chống rò rỉ dữ liệu (Data Leakage-Free) cho 400 bệnh nhân với 24 thuộc tính sinh hóa máu, nước tiểu và bệnh sử.',
                    'Tối ưu hóa chỉ số Độ nhạy (Recall / Sensitivity) nhằm hạn chế tối đa bỏ sót ca bệnh (False Negatives) trong bài toán sàng lọc y khoa.',
                    'Điều phối toàn bộ tiến độ nhóm, so sánh nhiều thuật toán phân loại và trình bày báo cáo phân tích lỗi chi tiết.'
                ],
                en: [
                    'Designed a strict Data Leakage-Free preprocessing and cross-validation pipeline across 400 patients and 24 clinical biomarkers.',
                    'Prioritized Recall (Sensitivity) optimization to minimize dangerous False Negatives in early disease screening.',
                    'Led team coordination, benchmarked multiple classifiers, and authored detailed error analysis.'
                ]
            },
            github: 'https://github.com/YuluWusu/Training-A.I-model-for-diagnosing-kidney-disease',
            demo: null
        },
        {
            id: 'cineverse-mvc',
            featured: true,
            category: 'web',
            badgeType: 'default',
            stars: 1,
            badge: {
                vi: 'ASP.NET MVC 5 · 3-Tier · VNPay',
                en: 'ASP.NET MVC 5 · 3-Tier · VNPay'
            },
            period: 'Sep 2025 – Nov 2026',
            title: {
                vi: 'CinéVerse — Hệ thống Quản trị & Đặt Vé Rạp Chiếu Phim',
                en: 'CinéVerse — Full-Stack Cinema Booking & POS System'
            },
            role: {
                vi: 'Nhóm trưởng · System Architect',
                en: 'Team Lead · System Architect'
            },
            summary: {
                vi: 'Hệ thống mô phỏng chuỗi rạp thương mại phục vụ 3 nhóm người dùng (Khách hàng, Nhân viên quầy POS & QR Check-in, Quản trị Admin) trên kiến trúc 3-Tier, Service Layer và giao dịch Serializable.',
                en: 'Commercial cinema chain platform serving Customers, Box Office POS / QR Check-in Staff, and Admins on a 3-Tier architecture with Service Layer and Serializable transactions.'
            },
            metrics: ['20-Table 3NF DB', '7-Min Seat Lock', 'VNPay HMAC-SHA512'],
            tech: ['ASP.NET MVC 5', 'EF6', 'SQL Server', 'PBKDF2', 'VNPay / VietQR', 'QRCoder', 'Chart.js', 'Bootstrap 5.3'],
            bullets: {
                vi: [
                    'Thiết kế CSDL QL_VEPHIM chuẩn 3NF gồm 20 bảng (4 cụm rạp, 15 phòng, 2.496 ghế, 30 phim, 24 thể loại, 179 suất chiếu) kèm bảo mật mật khẩu PBKDF2 (128-bit salt, 10.000 vòng), Anti-CSRF và phân quyền RBAC.',
                    'Xây dựng SeatHoldService (Singleton ConcurrentDictionary) khóa giữ ghế thời gian thực 7 phút, áp quy tắc chọn cặp Sweetbox / chống ghế mồ côi và chốt giao dịch bằng IsolationLevel.Serializable.',
                    'Tích hợp thanh toán kép VNPay Sandbox (HMAC-SHA512) & VietQR Napas247, Giỏ hàng F&B AJAX, vé điện tử E-Ticket QR kèm email nền, tích điểm Member/VIP/VVIP, quầy POS in vé nhiệt K80, quét QR camera (html5-qrcode) và Dashboard Chart.js.'
                ],
                en: [
                    'Architected the 20-table 3NF QL_VEPHIM database (4 theaters, 15 rooms, 2,496 seats, 30 movies, 24 genres, 179 showtimes) with PBKDF2 password hashing (128-bit salt, 10k iterations), Anti-CSRF, and RBAC.',
                    'Built thread-safe SeatHoldService (ConcurrentDictionary) with 7-min live seat locking, Sweetbox pairing / anti-orphan-seat rules, and IsolationLevel.Serializable checkout transactions.',
                    'Integrated dual VNPay Sandbox (HMAC-SHA512) & VietQR Napas247 payments, AJAX F&B cart, QR E-Tickets with async emails, VIP/VVIP loyalty tiers, K80 thermal POS, camera QR scanner (html5-qrcode), and Chart.js analytics.'
                ]
            },
            github: 'https://github.com/YuluWusu/CineVerse',
            demo: null
        },
        {
            id: 'clinic-management-wpf',
            featured: false,
            category: 'app',
            badgeType: 'default',
            stars: null,
            badge: {
                vi: 'Desktop Enterprise · MVVM',
                en: 'Desktop Enterprise · MVVM'
            },
            period: 'Sep 2025 – May 2026',
            title: {
                vi: 'Hệ thống Quản lý Phòng khám Tư nhân',
                en: 'Private Clinic Management System'
            },
            role: {
                vi: 'Team Lead & Core Developer · Đồ án Công nghệ .NET',
                en: 'Team Lead & Core Developer · .NET Technology Project'
            },
            summary: {
                vi: 'Ứng dụng quản trị phòng khám khép kín chuẩn MVVM với phân quyền động 5 vai trò, trừ kho tự động bằng EF Transaction và xuất báo cáo Excel.',
                en: 'End-to-end clinical desktop app architected with MVVM, dynamic 5-role RBAC, atomic EF Transaction inventory deduction, and live revenue analytics.'
            },
            metrics: ['12-Table Schema', '5-Role Dynamic RBAC', 'EF Transaction'],
            tech: ['C#', 'WPF', 'MVVM', 'Entity Framework', 'SQL Server', 'LINQ', 'LiveCharts.Wpf', 'EPPlus'],
            bullets: {
                vi: [
                    'Thiết kế lược đồ SQL Server gồm 12 bảng và triển khai phân quyền động (RBAC) cho 5 vai trò (Admin, Bác sĩ, Lễ tân, Dược sĩ, Thu ngân) qua WPF BooleanToVisibilityConverter.',
                    'Kiến trúc toàn bộ dự án theo mẫu MVVM với INotifyPropertyChanged và RelayCommand, tách biệt hoàn toàn UI khỏi Business Logic.',
                    'Xây dựng luồng nghiệp vụ khép kín: tiếp nhận bệnh nhân → chẩn đoán & kê đơn → trừ tồn kho tự động (EF Transaction) → xuất hóa đơn & biểu đồ doanh thu.'
                ],
                en: [
                    'Designed a 12-table SQL Server schema and implemented dynamic Role-Based Access Control (RBAC) for 5 roles.',
                    'Architected the entire codebase in strict MVVM using INotifyPropertyChanged and RelayCommand to cleanly decouple UI from business logic.',
                    'Built the end-to-end clinical workflow with atomic EF Transaction inventory deduction, LiveCharts analytics, and Office-free EPPlus Excel export.'
                ]
            },
            github: 'https://github.com/YuluWusu/DoAn_QuanLyBenhVien',
            demo: null
        }
    ],

    achievements: [
        {
            id: 9,
            category: 'cp',
            image: 'image/Achiv9.jpg',
            objectPosition: 'center 30%',
            date: { vi: 'Tháng 6, 2026', en: 'June 2026' },
            title: {
                vi: 'Giải Khuyến Khích & Top 1 Vòng Bảng — "Đấu trường Giải thuật"',
                en: 'Consolation Prize & Top Preliminary Scorer — "Algorithm Arena"'
            },
            desc: {
                vi: 'Xuất sắc vượt qua hàng trăm thí sinh tại vòng đấu lý thuyết để đạt điểm số dẫn đầu vòng bảng. Tiến vào vòng chung kết thực hành trên máy và đạt giải thưởng lập trình cấp Khoa CNTT, HUIT.',
                en: 'Outperformed hundreds of contestants to rank #1 in the preliminary round, advancing to the hands-on finals and earning a Faculty-level Competitive Programming award at HUIT.'
            },
            tags: ['Top Preliminary', 'DSA', 'Competitive Programming', 'C/C++']
        },
        {
            id: 8,
            category: 'research',
            image: 'image/Achiv8.jpg',
            objectPosition: 'center 30%',
            date: { vi: 'Tháng 5, 2026', en: 'May 2026' },
            title: {
                vi: 'Giải Khuyến Khích Nghiên Cứu Khoa Học Cấp Trường',
                en: 'Honorable Mention — University Scientific Research Competition'
            },
            desc: {
                vi: 'Phát triển và nâng cấp đề tài hệ thống AI đàm thoại tiếng Việt chạy Local để tranh tài tại Hội nghị Sinh viên NCKH cấp Trường, vượt qua các vòng phản biện nhờ tính thực tiễn và tối ưu phần cứng hiệu quả.',
                en: 'Elevated the Local Vietnamese Conversational AI research project to the University-level Student Research Conference, recognized for practical impact and edge optimization.'
            },
            tags: ['AI / Deep Learning', 'Speech-to-Text', 'ONNX INT8', 'PyTorch']
        },
        {
            id: 7,
            category: 'research',
            image: 'image/Achiv7.jpg',
            objectPosition: 'center 30%',
            date: { vi: 'Tháng 4, 2026', en: 'April 2026' },
            title: {
                vi: 'Giải Nhì Cuộc Thi Nghiên Cứu Khoa Học Cấp Khoa',
                en: '2nd Place — Faculty Scientific Research Competition'
            },
            desc: {
                vi: 'Phụ trách phát triển module Speech-to-Text (STT) cho hệ thống AI đàm thoại tiếng Việt thời gian thực. Ứng dụng Wav2Vec 2.0 & Zipformer, tối ưu ONNX & INT8 Quantization tăng tốc suy luận gấp 2 lần trên CPU.',
                en: 'Led the Speech-to-Text (STT) module for a real-time Vietnamese conversational AI system using Wav2Vec 2.0 & Zipformer, accelerating local CPU inference 2x via ONNX INT8 Quantization.'
            },
            tags: ['2nd Place', 'Wav2Vec 2.0', 'Sherpa-ONNX', 'RAG']
        },
        {
            id: 6,
            category: 'academic',
            image: 'image/Achiv6.jpg',
            objectPosition: 'center 30%',
            date: { vi: 'Tháng 4, 2026', en: 'April 2026' },
            title: {
                vi: "Giải Khuyến Khích & Tiết Mục Đặc Sắc Nhất — HUIT's Got Talent",
                en: "Consolation & Most Outstanding Act — HUIT's Got Talent"
            },
            desc: {
                vi: 'Trình diễn Calisthenics (Thể thao nghệ thuật) kết hợp âm nhạc, vượt qua 3 vòng thi (Vòng loại, Bán kết, Chung kết) và vinh dự nhận giải Tiết mục độc lạ & đặc sắc nhất cuộc thi.',
                en: 'Performed artistic Calisthenics choreographed to music across 3 competitive rounds (Audition, Semi-Final, Grand Final), winning the Most Unique & Outstanding Performance award.'
            },
            tags: ['Calisthenics', 'Finalist', 'Stage Mastery', 'Discipline']
        },
        {
            id: 5,
            category: 'cp',
            image: 'image/Achiv5.jpg',
            objectPosition: 'center 30%',
            date: { vi: 'Tháng 12, 2025', en: 'December 2025' },
            title: {
                vi: 'Đại Diện Trường Tham Dự Olympic Tin Học Việt Nam (OLP.TIN 34)',
                en: 'University Representative — 34th Vietnam Informatics Olympic'
            },
            desc: {
                vi: 'Một trong 3 sinh viên được tuyển chọn đại diện Trường ĐH Công Thương TP.HCM tham dự kỳ thi Olympic Tin học Sinh viên Việt Nam lần thứ 34, thử thách bản thân với các bài toán thuật toán cấp quốc gia.',
                en: 'Selected as one of 3 students representing HUIT at the 34th Vietnam National Informatics Olympiad (OLP.TIN), competing on national-level algorithmic challenges.'
            },
            tags: ['OLP.TIN 34', 'National Contest', 'Algorithms', 'C++']
        },
        {
            id: 4,
            category: 'cp',
            image: 'image/Achiv4.jpg',
            objectPosition: 'center center',
            date: { vi: 'Tháng 11, 2025', en: 'November 2025' },
            title: {
                vi: 'Đại Diện Trường Tham Gia ICPC National 2025',
                en: 'University Team Member — ICPC Vietnam National 2025'
            },
            desc: {
                vi: 'Thành viên đội tuyển đại diện Trường ĐH Công Thương TP.HCM thi đấu tại ICPC National 2025 — đấu trường lập trình sinh viên quy mô quốc gia với hơn 600 đội tuyển từ các trường đại học cả nước.',
                en: 'Competed on HUIT\'s official squad at ICPC Vietnam National 2025 alongside 600+ university teams nationwide in a 5-hour high-pressure algorithmic contest.'
            },
            tags: ['ICPC National', '600+ Teams', 'Teamwork', 'Algorithms']
        },
        {
            id: 2,
            category: 'research',
            image: 'image/Achiv2.jpg',
            objectPosition: 'center center',
            date: { vi: 'Tháng 6, 2025', en: 'June 2025' },
            title: {
                vi: 'Giải Khuyến Khích — Thử thách Chuyển đổi số Cấp Khoa',
                en: 'Honorable Mention — Faculty Digital Transformation Challenge'
            },
            desc: {
                vi: 'Tham dự cuộc thi học thuật & chuyển đổi số cấp Khoa với đề tài Ứng dụng Học máy (Machine Learning) hỗ trợ chẩn đoán sớm bệnh tiểu đường.',
                en: 'Earned Honorable Mention at the Faculty Digital Transformation Challenge for developing a Machine Learning classification model for early diabetes diagnosis.'
            },
            tags: ['Machine Learning', 'Healthcare AI', 'Classification']
        },
        {
            id: 1,
            category: 'research',
            image: 'image/Achiv1.jpg',
            objectPosition: 'center center',
            date: { vi: 'Tháng 4, 2025', en: 'April 2025' },
            title: {
                vi: 'Vào Chung Kết Nghiên Cứu Khoa Học AI Y Tế',
                en: 'Finalist — Student Scientific Research (Medical AI)'
            },
            desc: {
                vi: 'Đề tài: "Xây dựng hệ thống AI sử dụng mô hình YOLO và Faster R-CNN hỗ trợ nhận diện bệnh ung thư da", đặt nền móng cho chuỗi nghiên cứu Computer Vision y tế độ chính xác cao.',
                en: 'Reached the Finals with "AI System Using YOLO & Faster R-CNN for Skin Cancer Lesion Detection", laying the foundation for later Hybrid CNN-Transformer research.'
            },
            tags: ['Computer Vision', 'YOLO', 'Faster R-CNN', 'Medical AI']
        },
        {
            id: 3,
            category: 'academic',
            image: 'image/Achiv3.jpg',
            objectPosition: 'center center',
            date: { vi: 'Năm học 2024–2025', en: 'Academic Year 2024–2025' },
            title: {
                vi: 'Danh Hiệu Sinh Viên Giỏi & Xuất Sắc (Top 5% Khoa)',
                en: 'Distinguished Student Award (Top 5% of Faculty)'
            },
            desc: {
                vi: 'Duy trì thành tích học tập nổi bật nằm trong top 5% sinh viên có điểm số cao nhất Khoa CNTT, đồng thời tích cực tham gia nghiên cứu khoa học và câu lạc bộ học thuật.',
                en: 'Ranked among the Top 5% students in the Faculty of IT while actively contributing to scientific research groups and competitive programming clubs.'
            },
            tags: ['GPA 3.76/4.0', 'Top 5%', 'Distinguished Student']
        }
    ],

    scholarships: [
        {
            icon: 'fas fa-trophy',
            title: { vi: 'Danh hiệu Sinh viên Giỏi', en: 'Distinguished Student Award' },
            period: { vi: 'Toàn năm học 2025–2026', en: 'Academic Year 2025–2026' }
        },
        {
            icon: 'fas fa-crown',
            title: { vi: 'Học bổng Khuyến học Loại Xuất Sắc', en: 'Excellence Academic Scholarship' },
            period: { vi: 'Học kỳ I · Năm học 2025–2026', en: 'Semester I · Academic Year 2025–2026' }
        },
        {
            icon: 'fas fa-trophy',
            title: { vi: 'Danh hiệu Sinh viên Giỏi', en: 'Distinguished Student Award' },
            period: { vi: 'Toàn năm học 2024–2025', en: 'Academic Year 2024–2025' }
        },
        {
            icon: 'fas fa-award',
            title: { vi: 'Học bổng Khuyến học Loại Giỏi', en: 'Merit Academic Scholarship' },
            period: { vi: 'Học kỳ II · Năm học 2024–2025', en: 'Semester II · Academic Year 2024–2025' }
        },
        {
            icon: 'fas fa-award',
            title: { vi: 'Học bổng Khuyến học Loại Giỏi', en: 'Merit Academic Scholarship' },
            period: { vi: 'Học kỳ I · Năm học 2024–2025', en: 'Semester I · Academic Year 2024–2025' }
        }
    ],

    courses: [
        /* HK1 (2026 - 2027) */
        { name: { vi: 'Lập trình Web', en: 'Web Programming' }, score: 9.6, semId: 'hk1_2627', semLabel: { vi: 'HK1 (2026–2027)', en: 'Sem 1 (2026–2027)' }, semShort: 'HK1 26–27', credits: 3 },
        { name: { vi: 'Anh văn Chuyên ngành', en: 'English for IT' }, score: 9.6, semId: 'hk1_2627', semLabel: { vi: 'HK1 (2026–2027)', en: 'Sem 1 (2026–2027)' }, semShort: 'HK1 26–27', credits: 2 },
        { name: { vi: 'Phát triển Ứng dụng Di động', en: 'Mobile App Development' }, score: 9.4, semId: 'hk1_2627', semLabel: { vi: 'HK1 (2026–2027)', en: 'Sem 1 (2026–2027)' }, semShort: 'HK1 26–27', credits: 3 },
        { name: { vi: 'Học máy', en: 'Machine Learning' }, score: 9.3, semId: 'hk1_2627', semLabel: { vi: 'HK1 (2026–2027)', en: 'Sem 1 (2026–2027)' }, semShort: 'HK1 26–27', credits: 3 },
        { name: { vi: 'Công nghệ Java', en: 'Java Technology' }, score: 8.9, semId: 'hk1_2627', semLabel: { vi: 'HK1 (2026–2027)', en: 'Sem 1 (2026–2027)' }, semShort: 'HK1 26–27', credits: 3 },
        { name: { vi: 'Thực hành Phân tích Thiết kế HTTT', en: 'IS Analysis & Design Lab' }, score: 8.9, semId: 'hk1_2627', semLabel: { vi: 'HK1 (2026–2027)', en: 'Sem 1 (2026–2027)' }, semShort: 'HK1 26–27', credits: 1 },
        { name: { vi: 'Thực hành Học máy', en: 'Machine Learning Lab' }, score: 8.7, semId: 'hk1_2627', semLabel: { vi: 'HK1 (2026–2027)', en: 'Sem 1 (2026–2027)' }, semShort: 'HK1 26–27', credits: 1 },

        /* HK1 (2025 - 2026) */
        { name: { vi: 'Thiết kế Web', en: 'Web Design' }, score: 10.0, semId: 'hk1_2526', semLabel: { vi: 'HK1 (2025–2026)', en: 'Sem 1 (2025–2026)' }, semShort: 'HK1 25–26', credits: 3 },
        { name: { vi: 'Thực hành Cơ sở Dữ liệu', en: 'Database Systems Lab' }, score: 10.0, semId: 'hk1_2526', semLabel: { vi: 'HK1 (2025–2026)', en: 'Sem 1 (2025–2026)' }, semShort: 'HK1 25–26', credits: 1 },
        { name: { vi: 'Lập trình Hướng đối tượng (OOP)', en: 'Object-Oriented Programming' }, score: 9.8, semId: 'hk1_2526', semLabel: { vi: 'HK1 (2025–2026)', en: 'Sem 1 (2025–2026)' }, semShort: 'HK1 25–26', credits: 2 },
        { name: { vi: 'Thực hành Lập trình Hướng đối tượng', en: 'OOP Lab' }, score: 9.8, semId: 'hk1_2526', semLabel: { vi: 'HK1 (2025–2026)', en: 'Sem 1 (2025–2026)' }, semShort: 'HK1 25–26', credits: 1 },
        { name: { vi: 'Cơ sở Dữ liệu', en: 'Database Systems' }, score: 9.2, semId: 'hk1_2526', semLabel: { vi: 'HK1 (2025–2026)', en: 'Sem 1 (2025–2026)' }, semShort: 'HK1 25–26', credits: 3 },
        { name: { vi: 'Mạng Máy tính', en: 'Computer Networks' }, score: 8.1, semId: 'hk1_2526', semLabel: { vi: 'HK1 (2025–2026)', en: 'Sem 1 (2025–2026)' }, semShort: 'HK1 25–26', credits: 3 },

        /* HK2 (2024 - 2025) */
        { name: { vi: 'Thực hành Cấu trúc Dữ liệu & Giải thuật', en: 'DSA Lab' }, score: 10.0, semId: 'hk2_2425', semLabel: { vi: 'HK2 (2024–2025)', en: 'Sem 2 (2024–2025)' }, semShort: 'HK2 24–25', credits: 2 },
        { name: { vi: 'Cấu trúc Dữ liệu & Giải thuật', en: 'Data Structures & Algorithms' }, score: 9.5, semId: 'hk2_2425', semLabel: { vi: 'HK2 (2024–2025)', en: 'Sem 2 (2024–2025)' }, semShort: 'HK2 24–25', credits: 2 },
        { name: { vi: 'Kiến trúc Máy tính', en: 'Computer Architecture' }, score: 7.9, semId: 'hk2_2425', semLabel: { vi: 'HK2 (2024–2025)', en: 'Sem 2 (2024–2025)' }, semShort: 'HK2 24–25', credits: 3 },

        /* HK1 (2024 - 2025) */
        { name: { vi: 'Thực hành Nhập môn Lập trình', en: 'Intro to Programming Lab' }, score: 9.3, semId: 'hk1_2425', semLabel: { vi: 'HK1 (2024–2025)', en: 'Sem 1 (2024–2025)' }, semShort: 'HK1 24–25', credits: 2 },
        { name: { vi: 'Nhập môn Lập trình', en: 'Introduction to Programming' }, score: 9.1, semId: 'hk1_2425', semLabel: { vi: 'HK1 (2024–2025)', en: 'Sem 1 (2024–2025)' }, semShort: 'HK1 24–25', credits: 3 }
    ],

    services: [
        /* --- NHÓM 1: GIA SƯ & ÔN THI --- */
        {
            category: 'tutor',
            icon: 'fas fa-terminal',
            status: 'active',
            statusLabel: { vi: 'Đang nhận', en: 'Available' },
            title: { vi: 'Gia sư C/C++ & Nhập môn Lập trình', en: 'C/C++ & Intro to Programming Tutoring' },
            desc: {
                vi: 'Kèm 1-1 cho người mới bắt đầu: nắm chắc vòng lặp, hàm, mảng, con trỏ, struct và xây dựng tư duy giải bài cơ bản.',
                en: '1-on-1 fundamentals coaching covering loops, functions, arrays, pointers, structs, and problem-solving habits.'
            },
            tags: ['C / C++', 'Tư duy lập trình', 'Cơ bản → Khá'],
            price: { vi: '80k / buổi', en: '80k VND / session' },
            serviceValue: 'Gia sư C/C++ & Nhập môn Lập trình',
            primaryBtn: { vi: 'Đăng ký học', en: 'Book Session' },
            secondaryBtn: { vi: 'Tư vấn miễn phí', en: 'Free Consult' }
        },
        {
            category: 'tutor',
            icon: 'fas fa-project-diagram',
            status: 'active',
            statusLabel: { vi: 'Đang nhận', en: 'Available' },
            title: { vi: 'Gia sư Cấu trúc Dữ liệu & Giải thuật (DSA)', en: 'Data Structures & Algorithms Tutoring' },
            desc: {
                vi: 'Hướng dẫn chuyên sâu danh sách liên kết, ngăn xếp, hàng đợi, cây, đồ thị và kỹ thuật tối ưu thuật toán cho môn học & thi đấu.',
                en: 'In-depth coaching on linked lists, stacks/queues, trees, graphs, and algorithmic optimization for exams and contests.'
            },
            tags: ['DSA', 'C++', 'Thực hành 10/10'],
            price: { vi: '110k / buổi', en: '110k VND / session' },
            serviceValue: 'Gia sư Cấu trúc Dữ liệu & Giải thuật (DSA)',
            primaryBtn: { vi: 'Đăng ký học', en: 'Book Session' },
            secondaryBtn: { vi: 'Tư vấn miễn phí', en: 'Free Consult' }
        },
        {
            category: 'tutor',
            icon: 'fas fa-cubes',
            status: 'active',
            statusLabel: { vi: 'Đang nhận', en: 'Available' },
            title: { vi: 'Gia sư Lập trình Hướng đối tượng (OOP)', en: 'Object-Oriented Programming (OOP) Tutoring' },
            desc: {
                vi: 'Kèm OOP trên C++, C# hoặc Java: hiểu bản chất đóng gói, kế thừa, đa hình, trừu tượng và cách tổ chức lớp gọn sạch.',
                en: 'OOP coaching in C++, C#, or Java focusing on encapsulation, inheritance, polymorphism, and clean class design.'
            },
            tags: ['C++ / C# / Java', 'OOP 9.8/10', 'Thực chiến'],
            price: { vi: '100k / buổi', en: '100k VND / session' },
            serviceValue: 'Gia sư Lập trình Hướng đối tượng (OOP)',
            primaryBtn: { vi: 'Đăng ký học', en: 'Book Session' },
            secondaryBtn: { vi: 'Tư vấn miễn phí', en: 'Free Consult' }
        },
        {
            category: 'tutor',
            icon: 'fas fa-database',
            status: 'active',
            statusLabel: { vi: 'Đang nhận', en: 'Available' },
            title: { vi: 'Gia sư Cơ sở Dữ liệu & SQL', en: 'Database Systems & SQL Tutoring' },
            desc: {
                vi: 'Thiết kế ERD chuẩn hóa 3NF, viết truy vấn SQL thuần thục (JOIN, Subquery, Trigger, Procedure) trên SQL Server và MySQL.',
                en: '3NF ERD design and hands-on SQL querying (JOINs, Subqueries, Triggers, Procedures) on SQL Server & MySQL.'
            },
            tags: ['SQL Server', 'MySQL', 'ERD 3NF', 'Thực hành 10/10'],
            price: { vi: '90k / buổi', en: '90k VND / session' },
            serviceValue: 'Gia sư Cơ sở Dữ liệu & SQL',
            primaryBtn: { vi: 'Đăng ký học', en: 'Book Session' },
            secondaryBtn: { vi: 'Tư vấn miễn phí', en: 'Free Consult' }
        },
        {
            category: 'tutor',
            icon: 'fas fa-globe',
            status: 'active',
            statusLabel: { vi: 'Đang nhận', en: 'Available' },
            title: { vi: 'Gia sư Lập trình Web & Java / .NET', en: 'Web, Java & .NET Tutoring' },
            desc: {
                vi: 'Đồng hành các môn Thiết kế Web, Lập trình Web (ASP.NET MVC), Công nghệ Java (Spring Boot) và kiến trúc 3 tầng thực tế.',
                en: 'Guided mentoring for Web Design, ASP.NET MVC, Java Spring Boot, and layered backend-frontend projects.'
            },
            tags: ['HTML/CSS/JS', 'ASP.NET MVC', 'Java Spring'],
            price: { vi: '120k / buổi', en: '120k VND / session' },
            serviceValue: 'Gia sư Lập trình Web & Java / .NET',
            primaryBtn: { vi: 'Đăng ký học', en: 'Book Session' },
            secondaryBtn: { vi: 'Tư vấn miễn phí', en: 'Free Consult' }
        },
        {
            category: 'tutor',
            icon: 'fas fa-language',
            status: 'active',
            statusLabel: { vi: 'Còn slot', en: 'Open Slots' },
            title: { vi: 'Gia sư Tiếng Anh Giao tiếp & TOEIC', en: 'English & TOEIC Tutoring' },
            desc: {
                vi: 'Hỗ trợ tiếng Anh từ mất gốc đến giao tiếp tự tin, củng cố ngữ pháp, phát âm và chiến lược luyện thi TOEIC.',
                en: 'Foundational to confident English, grammar, pronunciation, and structured TOEIC exam strategies.'
            },
            tags: ['Giao tiếp', 'Ngữ pháp', 'TOEIC 850+'],
            price: { vi: '80k / giờ', en: '80k VND / hour' },
            serviceValue: 'Gia sư Tiếng Anh Giao tiếp & TOEIC',
            trialValue: 'Gia sư Tiếng Anh (Học thử miễn phí)',
            primaryBtn: { vi: 'Đăng ký học', en: 'Enroll Now' },
            secondaryBtn: { vi: 'Học thử miễn phí', en: 'Free Trial' }
        },
        {
            category: 'tutor',
            icon: 'fas fa-bolt',
            status: 'active',
            statusLabel: { vi: 'Đang nhận', en: 'Available' },
            title: { vi: 'Ôn thi Cấp tốc CNTT (Giữa kỳ / Cuối kỳ)', en: 'Exam Crash Course (CS Subjects)' },
            desc: {
                vi: 'Hệ thống hóa trọng tâm môn học trong thời gian ngắn, luyện đề thực hành & lý thuyết giúp gỡ hổng kiến thức kịp kỳ thi.',
                en: 'Focused exam prep covering core concepts, past paper drills, and targeted gap-fixing before midterms/finals.'
            },
            tags: ['Ôn trọng tâm', 'Luyện đề', '1-1 hoặc nhóm nhỏ'],
            price: { vi: '100k – 200k / buổi', en: '100k – 200k VND / session' },
            serviceValue: 'Ôn thi Cấp tốc CNTT',
            primaryBtn: { vi: 'Đặt lịch ôn thi', en: 'Book Crash Prep' }
        },

        /* --- NHÓM 2: CỐ VẤN & REVIEW (FREE + GIÁ MỀM) --- */
        {
            category: 'mentor',
            icon: 'fas fa-microscope',
            status: 'free',
            statusLabel: { vi: 'Miễn phí', en: 'Free' },
            title: { vi: 'Cố vấn Nghiên cứu Khoa học (NCKH) Sinh viên', en: 'Student Scientific Research Advisory' },
            desc: {
                vi: 'Chia sẻ kinh nghiệm chọn hướng đề tài AI/CNTT, cách đọc paper, thiết kế thực nghiệm, trình bày báo cáo và chuẩn bị phản biện.',
                en: 'Free guidance on selecting CS/AI research topics, reading papers, structuring experiments, and defense prep.'
            },
            tags: ['NCKH Sinh viên', 'AI / CNTT', 'Chia sẻ cộng đồng'],
            price: { vi: 'Miễn phí (0đ)', en: 'Free (0 VND)' },
            serviceValue: 'Cố vấn Nghiên cứu Khoa học (Miễn phí)',
            primaryBtn: { vi: 'Đặt lịch trao đổi', en: 'Book Free Chat' }
        },
        {
            category: 'mentor',
            icon: 'fas fa-file-alt',
            status: 'free',
            statusLabel: { vi: 'Miễn phí', en: 'Free' },
            title: { vi: 'Review CV Kỹ thuật & Tư vấn Portfolio IT', en: 'Tech CV & Portfolio Review' },
            desc: {
                vi: 'Góp ý bố cục CV sinh viên IT gọn gàng, cách diễn đạt dự án có số liệu rõ ràng và định hướng xây dựng GitHub/Portfolio cá nhân.',
                en: 'Free feedback on IT student resumes, project impact bullet points, and GitHub/Portfolio presentation.'
            },
            tags: ['CV Sinh viên IT', 'GitHub / Portfolio', 'Miễn phí'],
            price: { vi: 'Miễn phí (0đ)', en: 'Free (0 VND)' },
            serviceValue: 'Review CV & Tư vấn Portfolio (Miễn phí)',
            primaryBtn: { vi: 'Gửi CV để góp ý', en: 'Request Review' }
        },
        {
            category: 'mentor',
            icon: 'fas fa-code-branch',
            status: 'active',
            statusLabel: { vi: 'Đang nhận', en: 'Available' },
            title: { vi: 'Review & Góp ý Đồ án Môn học', en: 'Coursework Project Review & Debug' },
            desc: {
                vi: 'Kiểm tra kiến trúc, rà soát lỗi logic/CSDL, hướng dẫn refactor code và gợi ý cách trả lời câu hỏi vấn đáp bảo vệ đồ án.',
                en: 'Architecture & database review, debugging walkthroughs, code cleanup tips, and viva Q&A preparation.'
            },
            tags: ['Review Code', 'Debug', 'Chuẩn bị bảo vệ'],
            price: { vi: '60k – 120k / lượt', en: '60k – 120k VND / review' },
            serviceValue: 'Review & Góp ý Đồ án Môn học',
            primaryBtn: { vi: 'Đặt lịch review', en: 'Book Review' }
        },

        /* --- NHÓM 3: LẬP TRÌNH & WEB --- */
        {
            category: 'dev',
            icon: 'fas fa-paint-brush',
            status: 'active',
            statusLabel: { vi: 'Đang nhận', en: 'Available' },
            title: { vi: 'Thiết kế Website Portfolio / CV Online / Landing Page', en: 'Portfolio, Online CV & Landing Page Design' },
            desc: {
                vi: 'Thiết kế website cá nhân, CV online và landing page hiện đại, chuẩn responsive đa thiết bị và hỗ trợ deploy miễn phí lên Vercel.',
                en: 'Modern responsive personal portfolios, online CVs, and landing pages with free Vercel deployment setup.'
            },
            tags: ['Portfolio / CV', 'Landing Page', 'Responsive', 'Deploy Vercel'],
            price: { vi: '400k – 1,2 triệu', en: '400k – 1.2M VND' },
            serviceValue: 'Thiết kế Website Portfolio / Landing Page',
            primaryBtn: { vi: 'Đặt thiết kế', en: 'Start Project' },
            secondaryBtn: { vi: 'Tư vấn gói phù hợp', en: 'Consult' }
        },
        {
            category: 'dev',
            icon: 'fas fa-cogs',
            status: 'quote',
            statusLabel: { vi: 'Liên hệ báo giá', en: 'Custom Quote' },
            title: { vi: 'Xây dựng Tool Tự động hóa, Web App nhỏ & Desktop Tool', en: 'Automation Tools, Mini Web & Desktop Apps' },
            desc: {
                vi: 'Phát triển công cụ xử lý dữ liệu/Excel, web tiện ích theo yêu cầu hoặc phần mềm quản lý nhỏ bằng Python, JavaScript và .NET WPF.',
                en: 'Custom data/Excel automation scripts, utility web apps, or lightweight desktop tools built in Python, JS, or .NET.'
            },
            tags: ['Automation', 'Web App', '.NET / Python'],
            price: { vi: 'Liên hệ báo giá', en: 'Contact for Quote' },
            serviceValue: 'Xây dựng Tool Tự động hóa / Web App / Desktop Tool',
            primaryBtn: { vi: 'Trao đổi yêu cầu', en: 'Discuss Scope' }
        },
        {
            category: 'dev',
            icon: 'fas fa-brain',
            status: 'paused',
            statusLabel: { vi: 'Tạm khóa', en: 'Paused' },
            title: { vi: 'Hỗ trợ Tích hợp & Huấn luyện Mô hình AI / ML', en: 'AI / ML Model Training & Integration' },
            desc: {
                vi: 'Hỗ trợ tiền xử lý dữ liệu, huấn luyện và đánh giá các mô hình Computer Vision, Speech-to-Text, RAG hoặc tích hợp demo AI.',
                en: 'Data preprocessing, training & evaluation for Computer Vision, STT, RAG pipelines, and lightweight AI demos.'
            },
            tags: ['PyTorch', 'ONNX', 'Computer Vision', 'RAG / STT'],
            price: { vi: 'Liên hệ báo giá', en: 'Contact for Quote' },
            serviceValue: 'Hỗ trợ Tích hợp & Huấn luyện AI (Tạm khóa)',
            primaryBtn: { vi: 'Nhận thông báo khi mở', en: 'Notify When Open' }
        },

        /* --- NHÓM 4: CALISTHENICS --- */
        {
            category: 'fitness',
            icon: 'fas fa-dumbbell',
            status: 'active',
            statusLabel: { vi: 'Đang nhận', en: 'Active' },
            title: { vi: 'PT Calisthenics 1-1 Trực tiếp', en: '1-on-1 In-Person Calisthenics PT' },
            desc: {
                vi: 'Hướng dẫn tập Calisthenics bài bản từ nền tảng đến skill tĩnh/động, chỉnh form trực tiếp và xây kỷ luật tập luyện an toàn.',
                en: 'Hands-on Calisthenics coaching from fundamentals to static/dynamic skills with live form correction.'
            },
            tags: ['Calisthenics 1-1', 'Kỹ thuật chuẩn', 'Giáo án riêng'],
            price: { vi: '100k / buổi', en: '100k VND / session' },
            serviceValue: 'PT Calisthenics 1-1 Trực tiếp',
            primaryBtn: { vi: 'Đăng ký tập', en: 'Start Training' },
            secondaryBtn: { vi: 'Tư vấn lộ trình', en: 'Plan Consult' }
        },
        {
            category: 'fitness',
            icon: 'fas fa-mobile-alt',
            status: 'active',
            statusLabel: { vi: 'Đang nhận', en: 'Active' },
            title: { vi: 'Coaching Calisthenics Online', en: 'Online Calisthenics Coaching' },
            desc: {
                vi: 'Thiết kế lộ trình tập tại nhà/công viên cá nhân hóa, theo dõi tiến độ & chấm form qua video hằng tuần kèm tư vấn dinh dưỡng cơ bản.',
                en: 'Personalized home/park training program with weekly video form checks and foundational nutrition guidance.'
            },
            tags: ['Lộ trình tháng', 'Chỉnh form qua video', 'Dinh dưỡng'],
            price: { vi: '350k / tháng', en: '350k VND / month' },
            serviceValue: 'Coaching Calisthenics Online',
            primaryBtn: { vi: 'Đăng ký gói tháng', en: 'Join Monthly' }
        },

        /* --- NHÓM 5: MEDIA & MÁY TÍNH --- */
        {
            category: 'media_pc',
            icon: 'fas fa-laptop-code',
            status: 'quote',
            statusLabel: { vi: 'Hỗ trợ nhanh', en: 'On Demand' },
            title: { vi: 'Phần mềm Laptop/PC: Dò lỗi, Cài Win & Tối ưu', en: 'PC Software: Troubleshooting, OS & Tuning' },
            desc: {
                vi: 'Chẩn đoán và xử lý lỗi phần mềm, cài đặt Windows & driver chuẩn sạch, diệt virus, cài môi trường lập trình và tối ưu hiệu năng.',
                en: 'Software diagnostics, clean Windows & driver installation, malware cleanup, dev-env setup, and performance tuning.'
            },
            tags: ['Cài Win / Driver', 'Dò lỗi phần mềm', 'Tối ưu máy'],
            price: { vi: '50k – 120k / máy', en: '50k – 120k VND / device' },
            serviceValue: 'Phần mềm Laptop/PC (Dò lỗi, Cài Win, Tối ưu)',
            primaryBtn: { vi: 'Liên hệ hỗ trợ', en: 'Get Support' }
        },
        {
            category: 'media_pc',
            icon: 'fas fa-screwdriver-wrench',
            status: 'quote',
            statusLabel: { vi: 'Liên hệ báo giá', en: 'Custom Quote' },
            title: { vi: 'Phần cứng PC/Laptop: Tháo lắp, Vệ sinh & Build PC', en: 'PC Hardware: Assembly, Cleaning & Build Consult' },
            desc: {
                vi: 'Vệ sinh phần cứng, tra keo tản nhiệt, tháo lắp nâng cấp RAM/SSD và tư vấn chọn linh kiện, lắp ráp PC tối ưu đúng ngân sách.',
                en: 'Hardware cleaning, thermal repasting, RAM/SSD upgrades, and budget-optimized custom PC build consultation & assembly.'
            },
            tags: ['Vệ sinh / Tra keo', 'Nâng cấp RAM/SSD', 'Tư vấn Build PC'],
            price: { vi: 'Liên hệ báo giá', en: 'Contact for Quote' },
            serviceValue: 'Phần cứng PC/Laptop (Tháo lắp, Vệ sinh, Build PC)',
            primaryBtn: { vi: 'Tư vấn & báo giá', en: 'Request Quote' }
        },
        {
            category: 'media_pc',
            icon: 'fas fa-film',
            status: 'quote',
            statusLabel: { vi: 'Liên hệ báo giá', en: 'Custom Quote' },
            title: { vi: 'Edit Video Ngắn & Dài · Nội dung Truyền thông', en: 'Short & Long-Form Video Editing · Media' },
            desc: {
                vi: 'Dựng video TikTok/Reels/Shorts, video YouTube dài, recap sự kiện và hỗ trợ sản xuất nội dung truyền thông cho kênh cá nhân hoặc CLB.',
                en: 'Short-form (TikTok/Reels/Shorts) and long-form YouTube editing, event recaps, and social media content production.'
            },
            tags: ['Video ngắn & dài', 'TikTok / YouTube', 'Truyền thông'],
            price: { vi: 'Liên hệ báo giá', en: 'Contact for Quote' },
            serviceValue: 'Edit Video Ngắn & Dài / Truyền thông',
            primaryBtn: { vi: 'Nhận báo giá', en: 'Request Quote' }
        },
        {
            category: 'media_pc',
            icon: 'fas fa-palette',
            status: 'quote',
            statusLabel: { vi: 'Liên hệ báo giá', en: 'Custom Quote' },
            title: { vi: 'Thiết kế Banner, Poster & Ấn phẩm Theo yêu cầu', en: 'Custom Banner, Poster & Graphic Design' },
            desc: {
                vi: 'Thiết kế banner quảng cáo, poster sự kiện, thumbnail YouTube và ấn phẩm truyền thông mạng xã hội đúng nhận diện thương hiệu.',
                en: 'Custom promotional banners, event posters, YouTube thumbnails, and branded social media visuals.'
            },
            tags: ['Banner QC', 'Poster sự kiện', 'Thumbnail', 'Photoshop'],
            price: { vi: 'Liên hệ báo giá', en: 'Contact for Quote' },
            serviceValue: 'Thiết kế Banner, Poster theo yêu cầu',
            primaryBtn: { vi: 'Nhận báo giá', en: 'Request Quote' }
        }
    ]
};
