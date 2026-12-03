let currentLanguage = "id";

const translations = {
    id: {
        nav1: "Beranda",
        nav2: "Tentang Saya",
        nav3: "Keahlian",
        nav4: "Proyek",
        nav5: "Pengalaman",
        nav6: "Kontak",

        welcome: "HALO, SELAMAT DATANG DI PORTOFOLIO SAYA",
        headline: "Calon Network Engineer | Networking & Digital Technology",
        heroDesc: "Saya adalah siswi SMK yang tertarik pada jaringan komputer, teknologi informasi, dan kreativitas digital.",
        projectBtn: "Lihat Proyek",
        portfolioBtn: "Unduh Portofolio",
        cvBtn: "Unduh CV",

        aboutTitle: "Tentang Saya",
        aboutDesc: "Saya adalah siswa SMK Negeri 2 Kudus jurusan Teknik Komputer dan Jaringan. Saya memiliki ketertarikan pada networking, administrasi jaringan, dan teknologi komputer. Saya juga memiliki pengalaman PKL di Percetakan 4Sekawan Digital Printing yang memberikan kesempatan untuk mengenal dunia kerja, proses desain, produksi, dan finishing percetakan. Saya senang mempelajari hal baru, bekerja secara teliti, dan mengembangkan kemampuan teknis. Ke depannya, saya ingin mengembangkan kompetensi di bidang jaringan komputer dan teknologi informasi.",

        educationLabel: "Pendidikan",
        majorLabel: "Jurusan",
        majorValue: "Teknik Komputer dan Jaringan",
        careerLabel: "Target Karier",
        careerValue: "Network Engineer",

        skillsTitle: "Keahlian & Tools",
        skill1Title: "Jaringan Komputer",
        skill1Desc: "Konfigurasi MikroTik",
        skill2Title: "Jaringan Komputer",
        skill2Desc: "IP Address & Subnetting",
        skill3Title: "Keamanan Jaringan",
        skill3Desc: "Konfigurasi Firewall",
        skill4Title: "Jaringan Nirkabel",
        skill4Desc: "Konfigurasi Wireless",
        skill5Title: "Desain Digital",
        skill5Desc: "Desain Grafis & Percetakan",
        skill6Title: "Kemampuan Nonteknis",
        skill6Desc: "Disiplin, Kerja Sama, Ketelitian",
        skillNote: "*Level merupakan estimasi penilaian diri dan dapat disesuaikan dengan kemampuan serta bukti praktik.",

        projectsTitle: "Proyek Unggulan",

        project1Title: "Konfigurasi MikroTik",
        project1: "Praktik konfigurasi perangkat MikroTik untuk mempelajari pengaturan jaringan komputer.",

        project2Title: "Penyambungan Fiber Optik",
        project2: "Praktik mengenal kabel fiber optik dan proses penyambungan dalam jaringan telekomunikasi.",

        project3Title: "Desain Grafis saat PKL",
        project3: "Membuat dan mengolah desain grafis sebagai bagian dari kegiatan Praktik Kerja Lapangan di percetakan.",

        project4Title: "Cisco Packet Tracer",
        project4: "Simulasi jaringan komputer menggunakan Cisco Packet Tracer untuk memahami topologi dan konfigurasi jaringan.",

        detailBtn: "Lihat Detail ↗",

        experienceTitle: "Pengalaman & Pencapaian",
        dateLabel: "11 MEI - 11 SEPTEMBER 2026",
        internship: "Praktik Kerja Lapangan (PKL)",
        experienceDesc: "Memperoleh pengalaman kerja di bidang desain grafis dan percetakan. Kegiatan meliputi persiapan bahan, pengolahan desain, membantu proses produksi, finishing banner, pemasangan ring, pemotongan DTF, laminasi, dan pengemasan produk.",
        educationTitle: "Pendidikan",
        educationDesc: "Mempelajari dasar jaringan komputer, konfigurasi MikroTik, subnetting, wireless network, dan teknologi komputer.",

        contactTitle: "Hubungi Saya",
        contactHeading: "Mari Terhubung!",
        contactDesc: "Silakan hubungi saya untuk peluang profesional dan kolaborasi.",
        emailBtn: "Kirim Email ↗",

        footerText: "Hak Cipta Dilindungi.",
        footerDesign: "Dibuat dengan HTML, CSS & JavaScript."
    },

    en: {
        nav1: "Home",
        nav2: "About Me",
        nav3: "Skills",
        nav4: "Projects",
        nav5: "Experience",
        nav6: "Contact",

        welcome: "HELLO, WELCOME TO MY PORTFOLIO",
        headline: "Aspiring Network Engineer | Networking & Digital Technology",
        heroDesc: "I am a vocational high school student interested in computer networking, information technology, and digital creativity.",
        projectBtn: "View Projects",
        portfolioBtn: "Download Portfolio",
        cvBtn: "Download CV",

        aboutTitle: "About Me",
        aboutDesc: "I am a student at SMK Negeri 2 Kudus, majoring in Computer and Network Engineering. I am interested in networking, network administration, and computer technology. I also completed an internship at 4Sekawan Digital Printing, where I gained experience in workplace activities, design, production, and printing finishing. I enjoy learning new things, working carefully, and developing my technical skills. In the future, I aim to improve my skills in computer networking and information technology.",

        educationLabel: "Education",
        majorLabel: "Major",
        majorValue: "Computer and Network Engineering",
        careerLabel: "Career Goal",
        careerValue: "Network Engineer",

        skillsTitle: "Skills & Tools",
        skill1Title: "Computer Networking",
        skill1Desc: "MikroTik Configuration",
        skill2Title: "Computer Networking",
        skill2Desc: "IP Address & Subnetting",
        skill3Title: "Network Security",
        skill3Desc: "Firewall Configuration",
        skill4Title: "Wireless Networking",
        skill4Desc: "Wireless Configuration",
        skill5Title: "Digital Design",
        skill5Desc: "Graphic Design & Printing",
        skill6Title: "Soft Skills",
        skill6Desc: "Discipline, Teamwork, Attention to Detail",
        skillNote: "*Skill levels are self-assessments and should reflect actual abilities and practical evidence.",

        projectsTitle: "Featured Projects",

        project1Title: "MikroTik Configuration",
        project1: "A practical project configuring MikroTik devices to learn computer network settings.",

        project2Title: "Fiber Optic Splicing",
        project2: "A practical activity exploring fiber optic cables and splicing in telecommunications networks.",

        project3Title: "Graphic Design During Internship",
        project3: "Creating and editing graphic designs as part of an internship at a printing company.",

        project4Title: "Cisco Packet Tracer",
        project4: "Simulating computer networks using Cisco Packet Tracer to understand network topologies and configurations.",

        detailBtn: "View Details ↗",

        experienceTitle: "Experience & Achievements",
        dateLabel: "MAY 11 - SEPTEMBER 11, 2026",
        internship: "Internship Program",
        experienceDesc: "Gained work experience in graphic design and printing. Activities included material preparation, design processing, production assistance, banner finishing, eyelet installation, DTF cutting, lamination, and product packaging.",
        educationTitle: "Education",
        educationDesc: "Studying computer networking fundamentals, MikroTik configuration, subnetting, wireless networking, and computer technology.",

        contactTitle: "Contact Me",
        contactHeading: "Let's Connect!",
        contactDesc: "Feel free to contact me for professional opportunities and collaboration.",
        emailBtn: "Send Email ↗",

        footerText: "All Rights Reserved.",
        footerDesign: "Built with HTML, CSS & JavaScript."

experienceTitle: [
    "Pengalaman & Pencapaian",
    "Experience & Achievements"
],

experienceNumber: [
    "04 / EXPERIENCE",
    "04 / EXPERIENCE"
],

industryTag: [
    "PENGALAMAN INDUSTRI",
    "INDUSTRY EXPERIENCE"
],

internship: [
    "Praktik Kerja Lapangan (PKL)",
    "Internship Program"
],

companyName: [
    "Percetakan 4Sekawan Digital Printing",
    "4Sekawan Digital Printing"
],

dateLabel: [
    "11 Mei – 11 September 2026",
    "May 11 – September 11, 2026"
],

experienceDesc: [
    "Melaksanakan Praktik Kerja Lapangan selama empat bulan untuk memperoleh pengalaman langsung di dunia industri, khususnya dalam bidang desain grafis dan percetakan digital.",
    "Completed a four-month internship to gain hands-on experience in the industrial sector, particularly in graphic design and digital printing."
],

activityTitle: [
    "✦ Kegiatan dan Pengalaman",
    "✦ Activities and Experiences"
],

activity1Title: [
    "Eksplorasi Desain Grafis",
    "Graphic Design Exploration"
],

activity1Desc: [
    "Terlibat dalam proses pembuatan dan pengolahan desain visual sesuai kebutuhan pekerjaan percetakan.",
    "Participated in creating and editing visual designs according to printing project requirements."
],

activity2Title: [
    "Pengenalan Proses Produksi",
    "Introduction to the Production Process"
],

activity2Desc: [
    "Mempelajari alur kerja percetakan digital, mulai dari persiapan desain hingga proses produksi.",
    "Learned the digital printing workflow, from design preparation to the production process."
],

activity3Title: [
    "Pengembangan Kreativitas",
    "Creativity Development"
],

activity3Desc: [
    "Mengasah kemampuan dalam mengatur tata letak, memadukan elemen visual, dan memperhatikan detail desain.",
    "Improved skills in arranging layouts, combining visual elements, and paying attention to design details."
],

activity4Title: [
    "Kolaborasi dan Komunikasi",
    "Collaboration and Communication"
],

activity4Desc: [
    "Belajar berkoordinasi dengan rekan kerja untuk mendukung kelancaran penyelesaian tugas.",
    "Learned to coordinate with colleagues to ensure tasks were completed smoothly."
],

activity5Title: [
    "Adaptasi Dunia Kerja",
    "Workplace Adaptation"
],

activity5Desc: [
    "Mengembangkan kedisiplinan, ketelitian, manajemen waktu, dan rasa tanggung jawab.",
    "Developed discipline, attention to detail, time management, and a sense of responsibility."
],

achievementTitle: [
    "🏆 Pencapaian",
    "🏆 Achievements"
],

achievement1: [
    "Menyelesaikan program PKL selama empat bulan.",
    "Completed a four-month internship program."
],

achievement2: [
    "Memperoleh pengalaman langsung di lingkungan industri.",
    "Gained hands-on experience in an industrial environment."
],

achievement3: [
    "Mengembangkan keterampilan dasar desain grafis.",
    "Developed basic graphic design skills."
],

achievement4: [
    "Memperoleh sertifikat Praktik Kerja Lapangan.",
    "Received an internship certificate."
],

certificateTitle: [
    "📜 Sertifikat Praktik Kerja Lapangan",
    "📜 Internship Certificate"
],

certificateDesc: [
    "Dokumentasi sertifikat sebagai bukti penyelesaian kegiatan PKL.",
    "Certificate documentation as proof of internship completion."
],

certificateButton: [
    "Lihat Sertifikat",
    "View Certificate"
],


    }
};

// APPLY LANGUAGE
function applyLanguage() {
    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-id]").forEach(function(element) {
        const key = element.getAttribute("data-id");
        const translation = translations[currentLanguage][key];

        if (translation !== undefined) {
            element.textContent = translation;
        }
    });

    const languageBtn = document.getElementById("languageBtn");

    if (languageBtn) {
        languageBtn.textContent =
            currentLanguage === "id" ? "EN" : "ID";
    }
}


// LANGUAGE BUTTON
document.addEventListener("DOMContentLoaded", function() {

    const languageBtn = document.getElementById("languageBtn");

    if (languageBtn) {
        languageBtn.addEventListener("click", function() {
            currentLanguage =
                currentLanguage === "id" ? "en" : "id";

            applyLanguage();
        });
    }

    applyLanguage();

});


// PROJECT DETAILS
function showDetail(number) {

    const target = document.getElementById("detail-" + number);

    const details = {
        id: {
            1: "Praktik konfigurasi MikroTik untuk mempelajari pengaturan jaringan komputer.",
            2: "Praktik penyambungan fiber optik dalam pembelajaran jaringan telekomunikasi.",
            3: "Kegiatan membuat dan mengolah desain grafis selama PKL di percetakan.",
            4: "Simulasi topologi dan konfigurasi jaringan menggunakan Cisco Packet Tracer."
        },

        en: {
            1: "MikroTik configuration practice to learn computer network settings.",
            2: "Fiber optic splicing practice as part of telecommunications network learning.",
            3: "Creating and editing graphic designs during an internship at a printing company.",
            4: "Simulating network topologies and configurations using Cisco Packet Tracer."
        }
    };

    if (target) {
        target.textContent = details[currentLanguage][number];
        target.classList.toggle("show");
    }
}


// BACK TO TOP
document.addEventListener("DOMContentLoaded", function() {

    const topBtn = document.getElementById("topBtn");

    if (topBtn) {
        topBtn.addEventListener("click", function() {
            window.scrollTo({
                top: 0,
                 behavior: "smooth"
            });
        });
    }

});