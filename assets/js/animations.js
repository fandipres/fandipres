document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll('.fade-in-section');

    if (sections.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0 // a ratio would leave sections taller than the screen invisible until scrolled
    });

    sections.forEach(section => {
        observer.observe(section);
    });
});

// Nama di header: "Simamora" dihapus lalu diketik "Studio" (Presly Studio), kemudian kembali.
(function () {
    const el = document.querySelector('.nama-akhir');
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const judul = el.closest('h1');
    const kepala = el.closest('header'); // foto dan subjudul ikut berganti
    const asli = el.textContent.trim();
    const tunggu = (ms) => new Promise((r) => setTimeout(r, ms));
    async function ganti(dari, ke) {
        for (let i = dari.length; i >= 0; i--) { el.dataset.ketik = dari.slice(0, i); await tunggu(60); }
        kepala.classList.toggle('studio', ke === 'Studio');
        for (let i = 1; i <= ke.length; i++) { el.dataset.ketik = ke.slice(0, i); await tunggu(110); }
    }
    // diputar sekali setelah halaman dibuka; di desktop bisa diulang dengan mengarahkan kursor ke nama
    let jalan = false;
    async function putar() {
        if (jalan) return;
        jalan = true;
        await ganti(asli, 'Studio');
        await tunggu(2100); // seluruh putaran di bawah 5 detik (WCAG 2.2.2)
        await ganti('Studio', asli);
        delete el.dataset.ketik;
        jalan = false;
    }
    setTimeout(putar, 2000);
    judul.querySelector('a').addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') putar(); });
})();
