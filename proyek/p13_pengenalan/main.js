let nama = "Agam"; //String
let usia = "20"; //Integer
let TinggiBadan = "160,6"; //Float
let BeratBadan;
let pacar = null;

BeratBadan = 60;

if (pacar = null) {
     pacar = "Belum Punya";
 } else {
     pacar = "Masih belum punya";
 } 

 switch (pacar) {
     case 1:
         pacar = "Belum punya";
         break;
     case 2:
         pacar = "Masih Belum punya";
         break;
     default:
           pacar = "Udah belum"; 
         break;
 }

let saldoAwal = 50000;
let saldoTambahan = 100000;
const Hutang = 10000;
const saldoAkhir = saldoAwal + saldoTambahan - Hutang;

alert (`nama saya ${nama}, Usia saya ${usia}, Tahun lalu tinggi badan saya ${TinggiBadan}cm, dengan berat badan ${BeratBadan}kg, dan pacar saya ${pacar}.`);

alert (`Saldo awal saya sebesar Rp.${saldoAwal}, dan saldo tambahan saya Rp.${saldoTambahan}, Jadi saldo akhir saya ${saldoAkhir}`);

for (let i = 1; i<=10; i++) {
    console.log ("Hey Bro!");
}

let namaMhs = ["Agam", "Ghafur", "Musyafa"];
namaMhs.push("Abdul", "Ahmad");
namaMhs.shift();
namaMhs.pop();
console.loh(namaMhs.length);
for (let i = 0; i<=namaMhs.length; i++) {
    console.log (namaMhs[i]);
}

alert (namaMhs);
alert (namaMhs[0]);
alert (namaMhs[2]);