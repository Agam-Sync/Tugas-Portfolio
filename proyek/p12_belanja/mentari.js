function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

function hitungTotal() {
    const nama = document.getElementById("nama").value.trim();
    const inputTotal = document.getElementById("total").value;
    const total = parseFloat(inputTotal);

    if (nama === "" || inputTotal === "" || isNaN(total)) {
        alert("Nama pembeli dan total belanja harus diisi!");
        return;
    }
    if (total < 0) {
        alert("Total belanja tidak boleh negatif!");
        return;
    }

    let diskon;
    if (total >= 500000) {
        diskon = 20;
    } else if (total >= 300000) {
        diskon = 15;
    } else if (total >= 100000) {
        diskon = 10;
    } else {
        diskon = 0;
    }

    const potongan = total * diskon / 100;
    const totalBayar = total - potongan;

    document.getElementById("hasil").innerHTML =
        '<div class="hasil">' +
            "<h3>Hasil Perhitungan</h3>" +
            '<div class="baris"><span>Nama Pembeli: </span><span>' + nama + "</span></div>" +
            '<div class="baris"><span>Total Belanja: </span><span>' + formatRupiah(total) + "</span></div>" +
            '<div class="baris diskon"><span>Diskon: </span><span>' + diskon + "%</span></div>" +
            '<div class="baris"><span>Potongan: </span><span>' + formatRupiah(potongan) + "</span></div>" +
            '<div class="baris bayar"><span>Total Bayar: </span><span>' + formatRupiah(totalBayar) + "</span></div>" +
        "</div>";
}