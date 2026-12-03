
        const tombol = document.getElementById("btnYa");

        // Event ketika kursor mendekati tombol
        tombol.addEventListener("mouseover", function() {

            // Menghasilkan posisi secara acak
            let x = Math.random() * 
                (window.innerWidth - tombol.offsetWidth);

            let y = Math.random() * 
                (window.innerHeight - tombol.offsetHeight);

            // Memindahkan tombol
            tombol.style.left = x + "px";
            tombol.style.top = y + "px";

        });