const projects = [
    {
        id: 1,
        title: "Extra",
        description: {
            short: { id: "Aplikasi pencatatan keuangan pribadi untuk memantau pengeluaran dan investasi.", en: "A personal finance app for tracking expenses and monitoring investments." },
            long: { id: "Extra membantu mencatat pengeluaran harian, memantau perkembangan portofolio investasi, dan menyusun rencana keuangan pribadi menuju kebebasan finansial jangka panjang.", en: "Extra helps you log daily expenses, track the growth of your investment portfolio, and build a personal financial plan toward long-term financial freedom." }
        },
        links: [{ url: "https://extra.fandipres.my.id", label: "Website" }, { url: "", label: "Android" }],
        image: "/assets/img/projects/extra.webp",
        tags: ["Android"]
    },
    {
        title: "GroupTab",
        description: {
            short: { id: "Ekstensi Chrome untuk menyimpan tab yang terbuka sebagai group dan membukanya lagi kapan saja.", en: "A Chrome extension that saves your open tabs as a group and reopens them anytime." },
            long: { id: "GroupTab menyimpan semua tab yang terbuka, atau hanya tab yang dipilih, sebagai satu group di bookmark Chrome, lalu membukanya kembali dengan sekali klik sebagai tab biasa, tanpa tab group bawaan Chrome. Group bisa ditambah, ditimpa, diganti nama, dicari, dan dihapus langsung dari popup.", en: "GroupTab saves all your open tabs, or just the ones you select, as one group in your Chrome bookmarks and reopens it in one click as regular tabs, without Chrome's built-in tab groups. You can add to, replace, rename, search, and delete groups right from the popup." }
        },
        links: [{ url: "https://github.com/fandipres/grouptab", label: "GitHub" }],
        image: "/assets/img/projects/grouptab.webp",
        tags: ["Web"]
    },
    {
        title: "Gudank Review",
        description: {
            short: { id: "Kanal media sosial berisi review produk-produk gudang secara santai dan apa adanya.", en: "A social channel reviewing warehouse products in a casual, no-frills style." },
            long: { id: "Gudank Review menghadirkan ulasan jujur berbagai produk gudang lewat konten video dan thread singkat di Facebook, Instagram, Threads, TikTok, dan YouTube.", en: "Gudank Review shares honest reviews of various warehouse products through short-form videos and threads on Facebook, Instagram, Threads, TikTok, and YouTube." }
        },
        links: [{ url: "https://www.facebook.com/gudankreview", label: "Facebook" }, { url: "https://www.instagram.com/gudankreview", label: "Instagram" }, { url: "https://www.threads.net/@gudankreview", label: "Threads" }, { url: "https://www.tiktok.com/@gudankreview", label: "Tiktok" }, { url: "https://www.youtube.com/@gudankreviewin", label: "YouTube" }],
        image: "/assets/img/projects/gudank-review.webp",
        tags: ["Content"]
    },
    {
        title: "Hobi Ngoding",
        description: {
            short: { id: "Konten edukasi pemrograman untuk pemula lewat tulisan blog dan video ringan.", en: "Beginner-friendly coding content through blog posts and light videos." },
            long: { id: "Hobi Ngoding menyajikan materi belajar pemrograman untuk pemula lewat tulisan blog dan video tutorial ringan di Facebook, Instagram, TikTok, dan YouTube.", en: "Hobi Ngoding shares beginner-friendly programming lessons through blog posts and light tutorial videos across Facebook, Instagram, TikTok, and YouTube." }
        },
        links: [{ url: "https://www.hobingoding.com", label: "Website" }, { url: "https://www.facebook.com/hobingodingcom", label: "Facebook" }, { url: "https://www.instagram.com/hobingodingcom", label: "Instagram" }, { url: "https://www.tiktok.com/@hobingodingcom", label: "Tiktok" }, { url: "https://www.youtube.com/@hobingodingcom", label: "YouTube" }],
        image: "/assets/img/projects/hobi-ngoding.webp",
        tags: ["Blog", "Content"]
    },
    {
        title: "Jadi Pengabdi",
        description: {
            short: { id: "Aplikasi web untuk latihan simulasi SKD CPNS: TWK, TIU, dan TKP.", en: "A web app for practicing the Indonesian civil service test (SKD CPNS)." },
            long: { id: "Jadi Pengabdi menyediakan empat paket latihan berisi 110 soal dengan waktu 100 menit dan simulasi acak. Jawaban tersimpan otomatis, lalu hasilnya dilengkapi pembahasan, riwayat, peringkat, dan penanda passing grade. Akun dibuat oleh pengelola.", en: "Jadi Pengabdi offers four practice packages of 110 questions in 100 minutes, plus a random simulation. Answers are saved automatically, and results come with explanations, history, a leaderboard, and passing grade markers. Accounts are created by the administrator." }
        },
        links: [{ url: "https://jadi-pengabdi.fandipres.my.id/", label: "Website" }, { url: "https://github.com/fandipres/jadi-pengabdi", label: "GitHub" }],
        image: "/assets/img/projects/jadi-pengabdi.webp",
        tags: ["Web"]
    },
    {
        id: 2,
        title: "Jurnalpedia",
        description: {
            short: { id: "Platform edukasi seputar publikasi ilmiah untuk mahasiswa dan peneliti.", en: "An education platform on academic publishing for students and researchers." },
            long: { id: "Jurnalpedia menghadirkan panduan publikasi ilmiah, tips menembus jurnal, dan info seputar dunia akademik lewat aplikasi Android, website, dan media sosial.", en: "Jurnalpedia offers guidance on academic publishing, tips for getting published in journals, and academic insights through its Android app, website, and social media." }
        },
        links: [{ url: "https://www.jurnalpedia.my.id", label: "Website" }, { url: "https://play.google.com/store/apps/details?id=com.jurnalpedia.app", label: "Android" }, { url: "https://www.facebook.com/jurnalpediaofc", label: "Facebook" }, { url: "https://www.instagram.com/jurnalpediaofc", label: "Instagram" }, { url: "https://www.tiktok.com/@jurnalpediaofc", label: "Tiktok" }, { url: "https://www.youtube.com/@jurnalpediaofc", label: "YouTube" }],
        image: "/assets/img/projects/jurnalpedia.webp",
        tags: ["Android", "Blog", "Content"]
    },
    {
        title: "Kapitalin",
        description: {
            short: { id: "Alat web untuk cek dan koreksi otomatis huruf kapital sesuai EYD.", en: "A web tool that checks and auto-corrects Indonesian capitalization." },
            long: { id: "Kapitalin memeriksa dan mengoreksi otomatis penggunaan huruf kapital pada teks Bahasa Indonesia sesuai aturan Ejaan Bahasa Indonesia (EYD) Edisi Kelima.", en: "Kapitalin automatically checks and corrects capitalization in Indonesian text based on the latest Indonesian Spelling System (EYD), 5th Edition." }
        },
        links: [{ url: "http://kapitalin.fandipres.my.id", label: "Website" }, { url: "https://github.com/fandipres/kapitalin", label: "GitHub" }],
        image: "/assets/img/projects/kapitalin.webp",
        tags: ["Web"]
    },
    {
        title: "Lyric Formatter",
        description: {
            short: { id: "Alat web untuk memformat lirik lagu secara otomatis sesuai kaidah EYD.", en: "A web tool for automatically formatting song lyrics to Indonesian EYD spelling rules." },
            long: { id: "Lyric Formatter memformat lirik lagu secara otomatis lewat kapitalisasi sesuai EYD, penghapusan tanda baca, dan konversi ke HTML, dibangun dengan Vanilla JS dan Tailwind CSS tanpa perlu server.", en: "Lyric Formatter automatically formats song lyrics with EYD-based capitalization, punctuation removal, and HTML conversion, built with Vanilla JS and Tailwind CSS entirely client-side." }
        },
        links: [{ url: "https://fandipres.github.io/lyric-formatter", label: "Website" }, { url: "https://github.com/fandipres/lyric-formatter", label: "GitHub" }],
        image: "/assets/img/projects/lyric-formatter.webp",
        tags: ["Web"]
    },
    {
        title: "Monitoring",
        description: {
            short: { id: "Aplikasi web untuk memantau aktivitas di dalam ruangan lewat video real-time.", en: "A web app that monitors indoor activity through real-time camera video." },
            long: { id: "Monitoring memantau aktivitas di dalam ruangan secara real-time lewat video kamera, memanfaatkan model deteksi objek Detectron2 untuk mengenali pergerakan secara otomatis.", en: "Monitoring tracks indoor activity in real time through camera video, using the Detectron2 object detection model to automatically recognize movement." }
        },
        links: [{ url: "https://github.com/fandipres/monitoring", label: "GitHub" }],
        image: "/assets/img/projects/monitoring.webp",
        tags: ["Web"]
    },
    {
        title: "Nxt.",
        description: {
            short: { id: "Aplikasi web untuk kegiatan kelas: acak nama, battle tim, kuis, dan peringkat.", en: "A classroom web app for random name picking, team battles, quizzes, and leaderboards." },
            long: { id: "Nxt. membantu dosen menjalankan kegiatan di kelas lewat proyektor: mengacak nama secara adil, mengadakan battle tim dan kuis, serta mencatat poin partisipasi. Mahasiswa melihat poin, tim, dan peringkatnya dari HP.", en: "Nxt. helps lecturers run classroom activities on the projector: picking names fairly, holding team battles and quizzes, and recording participation points. Students can see their points, team, and rank on their phones." }
        },
        links: [{ url: "https://nxt.fandipres.my.id/", label: "Website" }, { url: "https://github.com/fandipres/nxt", label: "GitHub" }],
        image: "/assets/img/projects/nxt.webp",
        tags: ["Web"]
    },
    {
        title: "Piara",
        description: {
            short: { id: "Aplikasi catatan perawatan hewan peliharaan dengan hewan virtual.", en: "A pet care log app with a virtual pet." },
            long: { id: "Piara mencatat perawatan rutin seperti mandi dan vaksin, memperkirakan kapan pakan akan habis, dan menampilkan semuanya lewat suasana hati hewan virtual. Catatan tersimpan di HP dan bisa dipakai tanpa akun.", en: "Piara logs recurring care such as baths and vaccines, estimates when the food will run out, and reflects it all in your virtual pet's mood. Records stay on your phone, and no account is needed." }
        },
        links: [{ url: "https://piara.fandipres.my.id/", label: "Website" }],
        image: "/assets/img/projects/piara.webp",
        tags: ["Android"]
    },
    {
        id: 3,
        title: "Sekampung",
        description: {
            short: { id: "Aplikasi kekerabatan dan budaya suku untuk mempelajari marga, tarombo, dan partuturan, dimulai dari Batak Toba.", en: "A kinship and cultural heritage app for learning clan names, family trees, and kinship terms, starting with Batak Toba." },
            long: { id: "Sekampung membantu mengenali marga, menyusun tarombo, mencari panggilan yang tepat untuk setiap kerabat (partuturan), dan memeriksa hubungan dua marga menurut adat. Berjalan tanpa internet dan tanpa akun, data keluarga tetap di HP, dan dimulai dari modul Batak Toba.", en: "Sekampung helps you explore clan names, build a family tree (tarombo), find the right kinship term for every relative (partuturan), and check the relationship between two clans according to custom. It works offline with no account, keeps family data on your phone, and starts with the Batak Toba module." }
        },
        links: [{ url: "https://sekampung.fandipres.my.id/", label: "Website" }],
        image: "/assets/img/projects/sekampung.webp",
        tags: ["Android"]
    },
    {
        id: 4,
        title: "SIMPRODI",
        description: {
            short: { id: "Portal akademik berbasis Google Apps Script untuk capaian dan showcase mahasiswa.", en: "An academic portal built on Google Apps Script for student achievements and showcases." },
            long: { id: "SIMPRODI merangkum capaian dan showcase mahasiswa, tes peminatan, serta rekap BA program studi dalam satu portal akademik berbasis Google Apps Script.", en: "SIMPRODI brings together student achievements, project showcases, interest tests, and BA recap data into a single academic portal built on Google Apps Script." }
        },
        links: [{ url: "https://simprodi.fandipres.my.id/", label: "Website" }, { url: "https://github.com/fandipres/simprodi", label: "GitHub" }],
        image: "/assets/img/projects/simprodi.webp",
        tags: ["Web"]
    },
    {
        title: "Special Day",
        description: {
            short: { id: "Aplikasi web hitung mundur sederhana untuk menantikan momen-momen spesialmu.", en: "A simple web app that counts down to your special upcoming moments." },
            long: { id: "Special Day membantu menghitung mundur hari menuju momen-momen spesial seperti ulang tahun, pernikahan, atau perayaan penting lainnya secara sederhana dan praktis.", en: "Special Day helps you count down the days to special moments like birthdays, weddings, or other important celebrations in a simple, practical way." }
        },
        links: [{ url: "https://fandipres.github.io/special-day", label: "Website" }, { url: "https://github.com/fandipres/special-day", label: "GitHub" }],
        image: "/assets/img/projects/special-day.webp",
        tags: ["Web"]
    },
    {
        title: "Tatahari",
        description: {
            short: { id: "Aplikasi daftar tugas harian per tanggal dengan pengingat.", en: "A daily task app that organizes tasks by date, with reminders." },
            long: { id: "Tatahari menyusun tugas per tanggal, memindahkan tugas yang belum selesai ke hari lain, dan mengingatkan tanpa internet. Tugas bisa dibuat berulang, dan semuanya tersimpan di HP tanpa akun.", en: "Tatahari organizes tasks by date, moves unfinished ones to another day, and sends reminders without internet. Tasks can repeat, and everything is stored on your phone with no account." }
        },
        links: [{ url: "https://tatahari.fandipres.my.id/", label: "Website" }],
        image: "/assets/img/projects/tatahari.webp",
        tags: ["Android"]
    },
    {
        title: "To-Do List",
        description: {
            short: { id: "Aplikasi web sederhana untuk mengelola dan melacak daftar tugas personal.", en: "A simple web app for organizing and tracking personal to-do lists." },
            long: { id: "To-Do List membantu mengelola daftar tugas personal secara sederhana, dilengkapi otentikasi pengguna agar setiap daftar tugas tetap pribadi dan aman.", en: "To-Do List helps you manage personal task lists with a simple interface, featuring user authentication to keep every list private and secure." }
        },
        links: [{ url: "https://github.com/fandipres/to-do-list", label: "GitHub" }],
        image: "/assets/img/projects/to-do-list.webp",
        tags: ["Web"]
    },
];
