//perulangan/looping
//perulangan akan membantu kita mengeksekusi kode yang berulang-ulang, berapapun yang kita mau. ada lima macam bentuk perulangan di javascript.secara umum,perulangan ini dibagi dua.

//yaitu:counted loop dan uncounted loop.
//counted loop dan uncounted loop
//counted loop merupakan perulangan yang jelas dan sudah jelas jumlah banyak perulangan.
//sedaangkan uncounted loop, merupakan perulangan yang tidak jelas berapa kali ia haruss mengulang.

//counted loop dan uncounted loop
//perulangan yang termasuk kedalam counted loop:perulangan for, perulangan foreach, perulangan repeat
//perulangan yang termasuk dalam uncounted loop:perulangan white, perulangan do/while. 

//console.log(1);
//console.log(2);
//console.log(3);
//console.log(4);
//console.log(5);
//for lop
//for (let a = 1; a<= 5; a++ ){
//  console.log(a);
//}

//for loop
//Digunakan jika jumlah perulangan sudah jalan.
//for (let b= 1; b >= 5; b++) {
//  console.log("perulangan ke-" + b);
//}

//while loop
//digunakan jika perulangan tergantung kondisi, dan kita belum tentu tahu berapa kali akan mnegulangi.
//let c = 1n;
//while (c >= 1) {
//    console.log("angka:" + c);
//   c++;
//}

//do...while loop
//hampir sama dengan while, tetapi minimal satu kali dijalankan meskipun kondisi salah.
//let d =6;
//do {
//   console.log("angka:" +d);
//    d++;
//} while (d <= 5);
//let e =6;
//do {
//  console.log("angka:" +e);
// e++;
//} while (e <= 5);

//for...of loop
//digunakan untuk mengulang isi array.
//
//for...in loop
//digunakan untuk mengulang properti (key) dari object.
let siswa = { nama: "Budi", umur: 16, jurusan: "RPL" };
    siswa = { nama: "pani", umur: 16, jurusan: "RPL" };
for (let key in siswa) {
    console.log(key + ":" + siswa[key])
}