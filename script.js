// ===== Dark mode =====
const tombolTema = document.getElementById("tombolTema");
const html = document.documentElement;

function setTema(tema) {
  html.setAttribute("data-bs-theme", tema);
  tombolTema.textContent = tema === "dark" ? "☀️ Light" : "🌙 Dark";
  try { localStorage.setItem("tema", tema); } catch (e) {}
}

let temaTersimpan = "light";
try { temaTersimpan = localStorage.getItem("tema") || "light"; } catch (e) {}
setTema(temaTersimpan);

tombolTema.addEventListener("click", function () {
  setTema(html.getAttribute("data-bs-theme") === "dark" ? "light" : "dark");
});

// ===== Tutup menu mobile setelah link diklik =====
const menu = document.getElementById("menu");
document.querySelectorAll(".nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// ===== Animasi progress bar saat section Skills terlihat =====
const bars = document.querySelectorAll(".progress-bar");
const pengamat = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.nilai + "%";
      pengamat.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

bars.forEach(function (bar) { pengamat.observe(bar); });

// ===== Validasi form kontak =====
const form = document.getElementById("formKontak");
const notif = document.getElementById("notif");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const pesan = document.getElementById("pesan").value.trim();

  if (nama === "" || email === "" || pesan === "") {
    notif.innerHTML = '<div class="alert alert-danger">Semua kolom harus diisi!</div>';
    return;
  }

  notif.innerHTML = '<div class="alert alert-success">Terima kasih, ' + nama + '! Pesan Anda sudah diterima.</div>';
  form.reset();
});

// ===== Tahun otomatis di footer =====
document.getElementById("tahun").textContent = new Date().getFullYear();

// ===== Filter proyek berdasarkan kategori =====
const tombolFilter = document.querySelectorAll("#filterProyek button");
const kartuProyek = document.querySelectorAll(".proyek");

tombolFilter.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    const filter = tombol.dataset.filter;

    // Ubah tombol yang aktif
    tombolFilter.forEach(function (t) {
      t.classList.toggle("btn-primary", t === tombol);
      t.classList.toggle("btn-outline-primary", t !== tombol);
    });

    // Tampilkan / sembunyikan kartu
    kartuProyek.forEach(function (kartu) {
      const cocok = filter === "semua" || kartu.dataset.kategori.split(" ").includes(filter);
      kartu.classList.toggle("d-none", !cocok);
    });
  });
});
