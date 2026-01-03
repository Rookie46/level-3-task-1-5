// Function countArray menerima satu parameter berupa array of integer
// Function ini bertugas untuk menjumlahkan seluruh elemen
// yang ada di dalam array dan mengembalikan hasil penjumlahannya

function countArray(arr) {
  let total = 0;

  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }

  return total;
}

console.log(countArray([3, 5, 7, 9]));
// Output: 24

console.log(countArray([10, 1, 4]));
// Output: 15


