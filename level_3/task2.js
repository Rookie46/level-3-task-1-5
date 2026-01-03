// Looping (perulangan) adalah proses menjalankan kode secara berulang
// selama kondisi yang ditentukan masih bernilai true


for (let i = 0; i < 5; i++) {
  console.log(i);
}

let i = 0;
while (i < 5) {
  console.log(i);
  i++;
}


let j = 0;
do {
  console.log(j);
  j++;
} while (j < 5);

console.log("\n")

const tahunLahir = 1997; 
const tahunSekarang = new Date().getFullYear();


for (let tahun = tahunLahir; tahun <= tahunSekarang; tahun++) {
  console.log(tahun);
}

// soal nomer 3
console.log("\n" )

for (let i = 1; i <= 15; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("fizzbuzz");
  } else if (i % 3 === 0) {
    console.log("fizz");
  } else if (i % 5 === 0) {
    console.log("buzz");
  } else {
    const angkaAcak = Math.floor(Math.random() * 100) + 1;
    console.log(angkaAcak);
  }
}

