// ===== getElementById =====
const judul = document.getElementById("judul");

judul.style.backgroundColor = "pink";
judul.innerHTML = "ini diubah dengan DOM";
judul.style.color = "black";

// ===== getElementsByTagName =====
const p = document.getElementsByTagName("p");

p[0].style.backgroundColor = "black";
p[1].style.backgroundColor = "blue";
p[2].style.backgroundColor = "brown";
p[3].style.backgroundColor = "purple";
p[0].innerHTML = "paragraf pertama dari tagName p";   // typo "perama" diperbaiki

// Catatan: perulangan ini menimpa teks p[0] di atas menjadi "paragraf 0"
for (let i = 0; i < p.length; i++) {
    p[i].style.color = "white";
    p[i].innerHTML = "paragraf " + i;
}

const li = document.getElementsByTagName("li");

li[0].style.backgroundColor = "orange";
li[1].style.backgroundColor = "purple";
li[2].style.backgroundColor = "grey";

// ===== getElementsByClassName =====
const p2 = document.getElementsByClassName("p2");

p2[0].innerHTML = "Ini diubah dengan DOM className";

// ===== querySelector =====
// Id harus diawali "#" (class diawali ".")
const sectionA = document.querySelector("#A");
sectionA.style.backgroundColor = "LightGrey";

const sectionB = document.querySelector("#B");
sectionB.style.backgroundColor = "LightBlue";