console.log("\n" );

// Function adalah sebuah blok kode yang dibuat untuk menjalankan
// tugas tertentu dan dapat digunakan kembali.
// Function dapat menerima parameter sebagai input
// dan dapat mengembalikan nilai menggunakan return.

/*
Struktur dasar function:

function namaFunction(parameter) {
  // kode yang dijalankan
}
*/

function salam(nama) {
  return console.log("Halo " + nama + ", selamat pagi!");
}

salam("Imam");


// Function hitung menerima tiga parameter:
// p1, p2, dan p3
// Function ini mengembalikan hasil penambahan
// dari p1 dan p2 kemudian dikalikan dengan p3

function hitung(p1, p2, p3) {
  return (p1 + p2) * p3;
}
console.log("\n" );
const hasil = hitung(2, 5, 8);
console.log(hasil);

console.log("\n" );