let username = "admin";
let password = "12345";

if (username == "admin" && password == "12345") {
    console.log ("Login Berhasil");
} else {
    console.log ("Username atau Password salah!");
}

let totalBelanja = Number (prompt("Masukan total belanja anda: "));

let diskon = 0;

if (totalBelanja >= 50000) {
    diskon = 20;
} else if (totalBelanja >= 25000) {
    diskon = 10;
} else {
    diskon = 0;
}

let jumlahDiskon = totalBelanja * diskon / 100;
let totalBayar = totalBelanja - jumlahDiskon;

console.log ("Total belanja: Rp." + totalBelanja);
console.log ("Diskon: " + diskon + "%");
console.log ("Potongan: Rp." + jumlahDiskon);
console.log ("Total Bayar: Rp." + totalBayar);

let nilai = 80;
let grade;
let status;
let predikat;

if (nilai>=90) {
    grade = "A";
} else if (nilai>=80) {
    grade = "B";
} else if (nilai>=70) {
    grade = "C";
} else {
    grade = "D";   
}

status = (nilai>=75) ? "Lulus" : "Tidak Lulus";

switch (grade) {
    case "A":
        predikat = "Sangat Memuaskan";
        break;
    case "B":
        predikat = "Memuaskan";
        break;
    case "C":
        predikat = "Cukup";
        break;

    default:
        predikat = "Remedial";
        break;
}

console.log ("Nilai Anda: " + nilai);
console.log ("Grade Anda: " + grade);
console.log ("Status Anda: " + status);
console.log ("Predikat Anda: " + predikat);