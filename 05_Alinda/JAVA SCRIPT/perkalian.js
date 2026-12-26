function cekHasil() {
    let n = document.getElementById("angka").value;

    let teksHasil = "";
    let angka = parseInt(n);

    for (let i = 1; i <= 10; i++) {
        let total = angka * i;
        teksHasil += angka + " x " + i + " = " + total + "<br>";
    }
    document.getElementById("hasil").innerHTML = teksHasil;
}