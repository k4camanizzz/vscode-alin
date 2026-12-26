function cekNilai() {
    let nilai = document.getElementById("nilai").value; 
    let hasil = "";
    
    if (nilai >=90) 
        { hasil = "A";
    } else if (nilai >= 75 && nilai <= 89){
        hasil = "B";
    } else{
        hasil = "C";
    }   
    
    document.getElementById("hasil").innerHTML = hasil;
    }