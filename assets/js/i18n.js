// The language is decided by the URL: /en/... is English, everything else is Indonesian.
function detectLangFromPath() {
    if (typeof location === 'undefined') return 'id';
    return (location.pathname === '/en' || location.pathname.startsWith('/en/')) ? 'en' : 'id';
}

let currentLang = detectLangFromPath();

// Visitors who explicitly chose English earlier are sent to the English copy of the page.
// Crawlers have no stored preference, so they always see the URL they requested.
(function redirectToPreferredLanguage() {
    if (typeof location === 'undefined' || typeof localStorage === 'undefined') return;
    try {
        const isFile = /\.[a-z0-9]{2,5}$/i.test(location.pathname);
        if (currentLang === 'id' && !isFile && localStorage.getItem('site_lang') === 'en') {
            location.replace('/en' + location.pathname + location.search + location.hash);
        }
    } catch (e) { /* storage unavailable: stay on the requested page */ }
})();

const siteTranslations = {
    pageTitles: {
        books: { id: "Buku - Fandi Presly Simamora", en: "Books - Fandi Presly Simamora" },
        communityService: { id: "Pengabdian Masyarakat - Fandi Presly Simamora", en: "Community Service - Fandi Presly Simamora" },
        education: { id: "Pendidikan - Fandi Presly Simamora", en: "Education - Fandi Presly Simamora" },
        experience: { id: "Pengalaman - Fandi Presly Simamora", en: "Experience - Fandi Presly Simamora" },
        home: { id: "Fandi Presly Simamora", en: "Fandi Presly Simamora" },
        ipr: { id: "HaKI - Fandi Presly Simamora", en: "Intellectual Property Rights - Fandi Presly Simamora" },
        projects: { id: "Proyek - Fandi Presly Simamora", en: "Projects - Fandi Presly Simamora" },
        publications: { id: "Publikasi - Fandi Presly Simamora", en: "Publications - Fandi Presly Simamora" },
        research: { id: "Penelitian - Fandi Presly Simamora", en: "Research - Fandi Presly Simamora" },
        talks: { id: "Pembicara - Fandi Presly Simamora", en: "Talks - Fandi Presly Simamora" },
        teaching: { id: "Pengajaran - Fandi Presly Simamora", en: "Teaching - Fandi Presly Simamora" },
        thesis: { id: "Bimbingan Tugas Akhir - Fandi Presly Simamora", en: "Thesis Supervision - Fandi Presly Simamora" },
        competition: { id: "Bimbingan Lomba - Fandi Presly Simamora", en: "Competition Mentoring - Fandi Presly Simamora" },
        cv: { id: "Curriculum Vitae - Fandi Presly Simamora", en: "Curriculum Vitae - Fandi Presly Simamora" }
    },
    navbar: {
        academic: { id: "Aktivitas Akademik", en: "Academic Activities" },
        books: { id: "Buku", en: "Books" },
        communityService: { id: "Pengabdian Masyarakat", en: "Community Service" },
        contact: { id: "Kontak", en: "Contact" },
        cv: { id: "CV", en: "CV" },
        education: { id: "Pendidikan", en: "Education" },
        experience: { id: "Pengalaman", en: "Experience" },
        ipr: { id: "HaKI", en: "Intellectual Property Rights" },
        projects: { id: "Proyek", en: "Projects" },
        publications: { id: "Publikasi", en: "Publications" },
        research: { id: "Penelitian", en: "Research" },
        talks: { id: "Pembicara", en: "Talks" },
        teaching: { id: "Pengajaran", en: "Teaching" },
        thesis: { id: "Bimbingan Tugas Akhir", en: "Thesis Supervision" },
        competition: { id: "Bimbingan Lomba", en: "Competition Mentoring" }
    },
    sections: {
        academic: {
            title: { id: "Aktivitas Akademik", en: "Academic Activities" },
            description: {
                id: "Kegiatan saya sebagai dosen, dari mengajar dan meneliti sampai pengabdian.",
                en: "In this section, you can take a deeper look at my activities as an academic."
            }
        },
        contact: {
            title: { id: "Mari Terhubung", en: "Let's Connect" },
            description: {
                id: "Saya terbuka untuk kolaborasi riset, undangan menjadi pembicara, dan bimbingan mahasiswa. Silakan hubungi saya.",
                en: "I am open to research collaboration, speaking invitations, and student supervision. Feel free to get in touch."
            },
            email: {
                id: "Kirim pesan ke alamat ini.",
                en: "For further discussion or inquiries, please send a message to the address below."
            },
            socialMedia: {
                id: "Saya bisa dihubungi lewat platform berikut.",
                en: "You can connect with me through the following platforms."
            }
        },
        bio: {
            id: "Dreaming. Thinking. Doing. Saya mengajar Informatika di Universitas Mikroskil, sekaligus meneliti dan mengabdi kepada masyarakat. Saya suka mengubah ide menjadi sesuatu yang benar-benar bisa dipakai, baik lewat artikel, di ruang kelas, maupun dalam kegiatan bersama masyarakat. Selalu menjelajah, selalu berkembang.",
            en: "Dreaming. Thinking. Doing. I teach Informatics at Universitas Mikroskil, where I also do research and community service. I like turning ideas into things people can actually use, whether in a paper, a classroom, or a community project. Always exploring, always evolving, all the -ing things."
        },
        featuredProjects: { id: "Proyek Unggulan", en: "Featured Projects" },
        latestEdu: { id: "Pendidikan Terbaru", en: "Latest Education" },
        latestWork: { id: "Pekerjaan Terbaru", en: "Latest Experience" },
        position: { id: "Dosen di Universitas Mikroskil", en: "Lecturer at Mikroskil University" }
    },
    page: {
        cv: { id: "Curriculum Vitae", en: "Curriculum Vitae" },
        books: { id: "Buku", en: "Book" },
        communityService: { id: "Pengabdian Masyarakat", en: "Community Service" },
        education: { id: "Pendidikan", en: "Education" },
        experience: { id: "Pengalaman", en: "Experience" },
        ipr: { id: "HaKI", en: "Intellectual Property Rights" },
        projects: { id: "Proyek", en: "Projects" },
        publications: { id: "Publikasi", en: "Publications" },
        research: { id: "Penelitian", en: "Research" },
        talks: { id: "Pembicara", en: "Talks" },
        teaching: { id: "Pengajaran", en: "Teaching" },
        thesis: { id: "Bimbingan Tugas Akhir", en: "Thesis Supervision" },
        competition: { id: "Bimbingan Lomba", en: "Competition Mentoring" }
    },
    asset: {
        article: { id: "Artikel", en: "Article" },
        book: { id: "Buku", en: "Book" },
        code: { id: "Kode", en: "Code" },
        dataset: { id: "Dataset", en: "Dataset" },
        documentation: { id: "Dokumentasi", en: "Documentation" },
        doi: { id: "DOI", en: "DOI" },
        file: { id: "File", en: "File" },
        slides: { id: "Slide", en: "Slides" }
    },
    buttons: {
        back: { id: "Kembali", en: "Back" },
        filterAll: { id: "Semua", en: "All" },
        viewAll: { id: "Lihat Semua", en: "View All" }
    },
    notFound: {
        title: { id: "Halaman Tidak Ditemukan", en: "Page Not Found" },
        description: {
            id: "Halaman yang Anda cari mungkin sudah dipindahkan atau tidak pernah ada.",
            en: "The page you are looking for may have been moved or never existed."
        },
        backHome: { id: "Kembali ke Beranda", en: "Back to Home" }
    },
    cv: {
        downloadPdf: { id: "Unduh PDF", en: "Download PDF" },
        backToSite: { id: "Kembali ke Situs", en: "Back to Site" },
        coursesLabel: { id: "Mata Kuliah", en: "Courses" }
    },
    cite: {
        button: { id: "Kutip", en: "Cite" },
        title: { id: "Kutip publikasi", en: "Cite this publication" },
        apa: { id: "APA", en: "APA" },
        bibtex: { id: "BibTeX", en: "BibTeX" },
        copy: { id: "Salin", en: "Copy" },
        copied: { id: "Tersalin", en: "Copied" },
        close: { id: "Tutup", en: "Close" }
    },
    // Unit shown in the count badge on each academic activity card; enOne is the English singular.
    counts: {
        teaching: { id: "kelas", en: "classes", enOne: "class" },
        research: { id: "penelitian", en: "research projects", enOne: "research project" },
        communityService: { id: "kegiatan", en: "activities", enOne: "activity" },
        thesis: { id: "skripsi", en: "theses", enOne: "thesis" },
        competition: { id: "lomba", en: "competitions", enOne: "competition" },
        publications: { id: "publikasi", en: "publications", enOne: "publication" },
        books: { id: "buku", en: "books", enOne: "book" },
        ipr: { id: "HaKI", en: "IP rights", enOne: "IP right" },
        talks: { id: "acara", en: "talks", enOne: "talk" }
    },
    labels: {
        team: { id: "Tim", en: "Team" },
        classes: { id: "Kelas", en: "Classes" }
    },
    ipr: {
        filters: {
            all: { id: "Semua", en: "All" },
            copyright: { id: "Hak Cipta", en: "Copyright" },
            patent: { id: "Paten", en: "Patent" },
            book: { id: "Buku", en: "Book" },
            brand: { id: "Merek", en: "Brand" },
            design: { id: "Desain", en: "Design" }
        },
        loading: { id: "Memuat data...", en: "Loading..." },
        searchPlaceholder: {
            id: "Cari Judul, Nomor, atau Deskripsi...",
            en: "Search Title, Number, or Description..."
        },
        table: {
            year: { id: "Tahun", en: "Year" },
            title: { id: "Ciptaan", en: "Title" },
            category: { id: "Jenis", en: "Category" },
            regNumber: { id: "Nomor", en: "Number" },
            issuer: { id: "Penerbit", en: "Issuer" }
        }
    }
}

function getVal(data) {
    if (!data) return "";
    if (typeof data === 'string') return data;
    const text = data[currentLang];
    return (text && text.trim() !== "") ? text : data.id;
}

function t(keyPath) {
    const keys = keyPath.split('.');
    let obj = siteTranslations;
    for (const k of keys) {
        if (!obj) return "";
        obj = obj[k];
    }
    return getVal(obj);
}

function setLanguage(lang) {
    currentLang = lang;
    if (typeof document !== 'undefined' && document.documentElement) {
        document.documentElement.lang = lang;
    }
    updateToggleButtons();
    updateStaticPageElements();
    initDynamicContent();

    if (typeof window.updateIPRLanguage === 'function') {
        window.updateIPRLanguage();
    }
}

// Prefixes site-internal absolute links with /en when rendering English pages.
function localizeHref(href, lang) {
    lang = lang || currentLang;
    if (lang !== 'en' || typeof href !== 'string') return href;
    if (!href.startsWith('/') || href.startsWith('//')) return href;
    if (href === '/en' || href.startsWith('/en/') || href.startsWith('/assets/')) return href;
    const pathOnly = href.split('#')[0].split('?')[0];
    if (/\.[a-z0-9]{2,5}$/i.test(pathOnly)) return href;
    return '/en' + href;
}

function updateToggleButtons() {
    const textNext = currentLang === 'id' ? 'EN' : 'ID';
    const btnText = document.getElementById('lang-text');
    if (btnText) btnText.textContent = textNext;

    const btnMobile = document.getElementById('lang-toggle-mobile');
    if (btnMobile) {
        btnMobile.textContent = currentLang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia';
    }
}

function updateStaticPageElements() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = t(key);
    });
}