// Function square menerima satu parameter
// Parameter harus bertipe data number dan bernilai positif
// Jika parameter tidak valid, tampilkan pesan error
// Jika valid, function akan menampilkan pola persegi
// dengan isi nilai hasil perkalian baris dan kolom

function square(n) {
  // validasi parameter
  if (typeof n !== "number" || n <= 0) {
    console.log("Parameter harus bertipe data nomor dan harus nomor positif");
    return;
  }

  // proses menampilkan pola (output dimodifikasi)
  for (let i = 1; i <= n; i++) {
    let baris = "";
    for (let j = 1; j <= n; j++) {
      baris += (i * j) + " ";
    }
    console.log(baris.trim());
  }
}



square(4);

square(3);

square(5);

