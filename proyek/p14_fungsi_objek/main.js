// Studi Kasus e-commerce

function hitungDiskon (total) {
    return total = 0.10;
}

let product = {
    nama : "Laptop Gaming",
    harga : 15000000,

    tampilkanProduct : function () {
        console.log("Product: " + this.nama);
        console.log("Harga Product: Rp." + this.harga);
    }
};

product.tampilkanProduct();
let diskon = hitungDiskon(product.harga);
console.log ("Diskon : Rp. " + diskon);