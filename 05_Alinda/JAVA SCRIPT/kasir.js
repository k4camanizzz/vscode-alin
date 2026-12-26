function bayarSekarang() {
    let hasil = "";
    let namabarang = document.getElementById("nama").value;
    let hargasatuan = document.getElementById("harga").value;
    let jumlahbeli = document.getElementById("jumlah").value;
    
    let nama = namabarang;
    let harga = hargasatuan;
    let jumlah = jumlahbeli;
    let potong = 0;
    let total = harga*jumlah - potong;
    
    let rincian = "Rincian Belanja:";
    let barang = "Barang: " ;
    let totalAwal = "Total Awal: Rp ";
    let potongan = "Potongan: Rp ";
    let totalBayar = "Total Bayar: Rp " + total.toLocaleString();  
    
    
    document.getElementById('rincian').innerHTML = rincian + "<br>" +barang + nama + "<br>" + totalAwal + (harga*jumlah).toLocaleString() + "<br>" + potongan + potong + "<hr>" + totalBayar;
    }