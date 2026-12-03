const tombol = document.getElementById("tombolTema");

tombol.addEventListener("click", function () {
    // Tambah class "dark" jika belum ada, hapus jika sudah ada
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        tombol.textContent = "Light Mode";
    } else {
        tombol.textContent = "Dark Mode";
    }
});