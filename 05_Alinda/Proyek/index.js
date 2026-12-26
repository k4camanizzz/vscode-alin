document.getElementById('guestForm').addEventListener('submit',function(event)
{
    // Mencegah halaman refresh saat submit
    event.preventDefault();

    // Ambil data dari input
    const nama= document.getElementById('nama').value;
    const kelas= document.getElementById('kelas').value;
    const pesan= document.getElementById('pesan').value;

    // Ambil elemen daftar tamu
    const guestList= document.getElementById('guestList');

    // Buat elemen div baru untuk menampung pesan
    const card= document.createElement('div');
    card.classList.add('guest-card');

    // Masukkan konten ke dalam card
    card.innerHTML = `
        <strong>${nama}</strong> <span>(${kelas})</span>
        <p>${pesan}</p>
    `;
    // Tambahkan card ke dafatr (posisi paling atas)
    guestList.prepend(card);

    // Reset formulir setelah kirim
    document.getElementById('guestForm').reset(); 
}
);
