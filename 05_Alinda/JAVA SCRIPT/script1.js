function cekNilai() {
    let nilai = document.getElementById("nilai").value; 
    let hasil = "";
    
    if (nilai >= 75) 
        { hasil = "Lulus";
    } else {
        hasil = "Tidak Lulus";
    }
    
    document.getElementById("hasil").innerHTML = hasil;
    }
    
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
    
function tampilkanAngka() 
    { let hasil = "";
    for (let i = 1; i <= 10; i++) 
        { hasil += i + "<br>";
    }
    
    document.getElementById("hasil").innerHTML = hasil;
    }
    
    function polaBintang() 
    { let hasil = "";
    
    for (let i = 1; i <= 5; i++) {
    for (let j = 1; j <= i; j++) { hasil += "*";
    }
    hasil += "<br>";
    }
    
    document.getElementById("hasil").innerHTML = hasil;
    }