// Perulangan FOR
for (let z = 1 ; z <= 5 ; z++) {
    if (z % 2 !== 0)
    console.log ("data ke-", z);
}

let a = 1;
while (a <= 5) {
    if (a % 2 !== 0) {
    console.log("Data a ke-", y);
    } a++;
}

let y = 1;
do {
    if (y % 2 !== 0)
    console.log ('Data y ke-', y)
    y++;
} while (y <= 5);

// Tanpa Perulangan
console.log("belajar Pemrograman")
console.log("belajar Pemrograman")
console.log("belajar Pemrograman")
console.log("belajar Pemrograman")
console.log("belajar Pemrograman")

// Perulangan dengan for
for ( i = 1 ; i <=5 ; i++){
    console.log("Bejar perulangan dengan for")
}

//perulangan dengan while
let angka = 1;
while (angka <= 5){
    console.log("Angka ini dengan while : " + angka);
    angka++;
}

// Perhitungan dengan do while
let x = 1;
do{
    console.log("Angka ini dengan do while : " + x);
    x++;
} while (x <=5)

let mahasiswa = ["Andi", "Wahyu", "Budi", "Sinta"];
for  (let i = 0 ; i < mahasiswa.length ; i++){
    console.log(mahasiswa[i]);
}


// Perulangan for of digunakan untuk membaca setiap nilai array secara langsung
let buah = ["mangga", "apel", "duren"];
    for (let item of buah){
        console.log(item);
    }

// Perulangan for in digunakan untuk membaca  isi dari properti/ key pada objek
let motor = {
    merek : "Honda",
    merek : "Yamaha",
    merek : "Suzuki",
    merek : "Yamahmud",
}
for (let data in motor){
    console.log(data);
}

// menghitung nilai mahasiswa
let nilai = [80,100,90,70,85];
let totalNilai = 0;
for ( let i = 0 ; i = nilai.length ; i++){
    totalNilai += nilai[i];
}
let rataRata = totalNilai / nilai.length;

console.log("total nilai : " + totalNilai);
console.log("niali rata rata : " + nilai.length);

// kasus perulangan dalam belanja
let barang = ["sepatu", "baju", "jam tangan"];
let hargaBarang=[75000,50000,2500000];

let totalPembelian = 0
// menampilkan daftar  barabg
console.log("====== Daftar Barang =======");

for (let i = 0 ; i < barang.length ; i++){
    console.log(barang[i] +" : Rp. "+ 
    hargaBarang[i]);

    totalPembelian += hargaBarang[i];
}
// menampilkan total
console.log("=================");
console.log("Total Belanja : Rp." + totalPembelian);

//Tabungan mahasiswa
let saldoAwal = 10000000;
let tabunganBulanan = 5000000;
let jumlahBulan = 12;
// perulangan dengan for
console.log("=== Simulasi tabungan dengan for ===");

let saldo = saldoAwal;

for ( let bulan = 1; bulan <= jumlahBulan ; bulan++){
    saldo = saldo + tabunganBulanan;

    console.log("Bulan ke-" + bulan + " Saldo: Rp." + saldo);
}
console.log("Total tabungan: Rp." + saldo);


// PR = tabungan > perulangan dengan while, perulangan dengan do while