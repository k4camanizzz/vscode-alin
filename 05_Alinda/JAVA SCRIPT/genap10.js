function tampilkanAngka() { 
    let hasil = ""; 
 
    for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) { hasil += i + "<br>";

  }
}
    document.getElementById("hasil").innerHTML = hasil; 
}