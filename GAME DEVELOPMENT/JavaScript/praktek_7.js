let nama
nama = 'nurul fany salsabila'
console.log(nama.length)

console.log('berikut adalah total text :' + nama.length)


//index mulai dari 0(0R1i2d3h4o5 6s7a8n9g10 11p12r13o14g15r16a17m18e19r20 handal haker bank di inggris london)
//cara cut text dari var
console.log(nama.slice(11, 20))

let kalimat
kalimat = 'panggil saya perogrammer'
    //syntax untuk replace
console.log(kalimat.replaceAll('saya', 'ayam'))


let a = 'ayam'
    //bikin huruf kapital
console.log(a.toLocaleUpperCase())

let b = 'KUCING'
    //buat huruf kecil
console.log(b.toLowerCase())

//men
let c = 'Kambing dan bebek '
console.log(c.trim())

//merubah text menjadi array
let d = 'Kambing-bebek-kucing-bebek-ayam-unta '
console.log(d.split("-"))

let e = 'fany'
let usia = "16"
let text = 'Nama Saya  ' + e + '  umur saya' + usia
console.log(text)


//latihan

let kata = 'ngoding sederhana'
let kata2 = 'ngoding sederhana dan juga menyenangkan'
let textt = kata + ' ' + kata2
    //1 ambil kata ngoding
    // 2 ambil hana di kalimat kata
    // 3 gabungkang kata dan kata2 jadi 1 baris
    // 4 buat huruf besar semua kata
console.log(kata.slice(0, 7))
console.log(kata.slice(13, 1144))

console.log(textt)

console.log(kata.toLocaleUpperCase())
    // console.log(kata2.toLocaleUpperCase())