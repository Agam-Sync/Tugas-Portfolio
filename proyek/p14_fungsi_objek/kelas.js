// ex function 1
function sapa(nama) {
    console.log("Hallo " + nama);
}
// menampilkan
sapa("Agam");
sapa("Ghafur");

// ex function
function perkenalan (nama, jurusan, kelas){
    console.log("Nama " + nama);
    console.log("Jurusan " + jurusan);
    console.log("Kelas " + kelas);
}
// menampilkan
perkenalan("Agam", "Sistem Informasi", "05SISM003");

// ex function dengan return
function hitungLuas(panjang, lebar){
    return panjang * lebar;
}
let hasil = hitungLuas(5, 3);
console.log("Keliling Luas :" + hasil);

// ex function with expression
const tambah = function (a, b){
    return a + b;
};
console.log(tambah(5, 3));

//objek
let dataMhs = {
    nama : "Agam",
    nim : "241091700494",
    jurusan : "Sistem Informasi",
};
dataMhs.semester = "5"; // menambahkan data baru
console.log(dataMhs); // panggil semua data
console.log(dataMhs.nama); // panggil data nama
console.log(dataMhs.nim);
console.log(dataMhs.jurusan);

// method
// ex 1
let mhs = {
    nama : "Agam",

    perkenalan : function (){
        console.log("Hallo, nama saya " + this.nama);
    },
};
// output
mhs.perkenalan();

// ex 2
let mobil = {
    merk : "Mercedes-Benz",
    warna : "Silver",
    tahun : 2022,

    tampilkanInfo : function (){
        console.log("Merk : " +this.merk);
        console.log("Warna : " +this.warna);
    },
};
mobil.tampilkanInfo();

// ex 3
let kalkulator = {
    tambah : function (a, b){
        return a + b;
    },
    kurang : function (a, b){
        return a - b;
    },
};
console.log(kalkulator.tambah(5, 5));
console.log(kalkulator.kurang(5, 5));

// object math
console.log(Math.PI);
console.log(Math.round(7.7));
console.log(Math.floor(7.7));
console.log(Math.ceil(7.2));
console.log(Math.max(10, 20, 30, 40, 50));
console.log(Math.min(10, 20, 30, 40, 50));

// object date
let waktu = new Date();

console.log(waktu);
console.log(waktu.getFullYear());
console.log(waktu.getMonth()+1);
console.log(waktu.getDate());

// full set function, object, dan method
let mahasiswa = {
    nama : "Agam",
    nim : "241091700494",
    jurusan : "Sistem Informasi",
    nilaiTugas : [100], // 30%
    nilaiUTS : [100],   // 30%
    nilaiUAS : [100],   // 40%
    // membuat method untuk menghitung nilai akhir
    hitungNilaiAkhir : function (){
    return this.nilaiTugas * 0.3 + this.nilaiUTS * 0.3 + this.nilaiUAS * 0.4;
},
// method untuk menampilkan data mahasiswa
tampilkanData : function (){
    console.log ("Nama " + this.nama);
    console.log ("Nim " + this.nim);
    console.log ("Jurusan " + this.jurusan);
    console.log ("Nilai Akhir " + this.hitungNilaiAkhir());
},
};
// membuat function untuk menentukan grade
function tentukanGrade (nilai) {
    if ( nilai >=85){
        return "A";
    } else if (nilai >=75){
        return "B";
    } else if (nilai >=65){
        return "C";
    } else {
        return "D";
    }
}
// menampilkan method object
mahasiswa.tampilkanData();
// memanggil function
let nilaiAkhir = mahasiswa.hitungNilaiAkhir();
console.log("Grade " + tentukanGrade(nilaiAkhir));