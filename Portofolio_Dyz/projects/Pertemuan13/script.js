// let nama = "Joko"; //string
// let umur = 24; //number
// let tinggiBadan = 167.4 //float
// let beratBadan; //undifine
// let pacar = 2 //null

// beratBadan = 55;

// //IF ELSE

// //if (pacar == null){
// //    pacar = "Jomlo";
// //} else {
//  //   pacar = "sudah punya pacar";
// //}

// // SWICTH CASE
// switch (pacar) {
//     case 1:
//         pacar = "saya sudah punya pacar";
//         break;
//     case 2:
//         pacar = "sudah punya pacar pacar";
//         break;
//     case 3:
//         pacar = "saya sudah punya banyak pacar";
//         break;
//     default:
//         pacar = "Jomblo";
//         break;
// }

// alert(`Hallo nama saya ${nama}, umur saya saat ini ${umur},
// tahun, dengan tinggi badan saya ${tinggiBadan} cm, berat badan saya ${beratBadan}
// dan untuk saat ini status saya ${pacar}`);

// console.log(`Hallo nama saya ${nama}, umur saya saat ini ${umur},
// tahun, dengan tinggi badan saya ${tinggiBadan} cm, berat badan saya ${beratBadan}
// dan untuk saat ini status saya ${pacar}`);

// let saldoAwal = 1200000;
// let saldoTambahan = 2000000;
// let cicilan = 700000;
// let saldoAkhir = saldoAwal + saldoTambahan - cicilan;

// console.log (`saldo awal saya sebesar ${saldoAwal}, dengan tambahan saldo sebesar ${saldoTambahan}
//     akan tetapi saya mempunyai cicilan paylatter sebesar ${cicilan}
//     , jadi keuangan saya saat ini adalah ${saldoAkhir}`);

// //ARRAY
// let namaMhs = ["joko", "budi", "ghina", "susi"];
// namaMhs.push("jaja", "jule");
// namaMhs.shift(); //hapus data awal
// namaMhs.pop(); //hapus data akhir
// console.log(namaMhs);

// console.log(namaMhs.length); // membaca banyak data dari length

//  for (i= 0; 1<=20; i++) {
//     console.log ("Hey Bro!");
// }

function hitungNilai(){
    let nama = document.getElementById("nama").value;
    let nilai = Number(document.getElementById ('nilai').value);

    let hasil ="";
    //validasi input
    if(nama ==="" || document.getElementById ("nilai").value === ""){
        hasil = "Nama dan Nilai tidak boleh kosong";
    } 
    //validasi rentang nilai 
    else if (nilai < 0 || nilai > 100) {
        hasil = "Nilai harus di isi antara 0-100"
    }
    //validasi rentang nilai
    else if (nilai >=75){
        hasil = nama + " dinyatakan lulus";
    } else {
        hasil = nama + " dinyatakan tidak lulus";
    }
    //menampilkan hasil ke halaman web
    document.getElementById("hasil").innerHTML = hasil;
}