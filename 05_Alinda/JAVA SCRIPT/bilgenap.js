function cekAngka() {
    let angka = document.getElementById("nilai").value; 
    let hasil = "";
    
    if (angka % 2 == 0) 
        { hasil = "Genap";
    } else {
        hasil = "Ganjil";
    }
    
    document.getElementById("hasil").innerHTML = hasil;
    }
    