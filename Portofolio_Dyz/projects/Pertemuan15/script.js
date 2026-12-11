function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function hitungTotal() {
  var nama = document.getElementById("nama").value.trim();
  var totalInput = document.getElementById("total").value;
  var hasil = document.getElementById("hasil");

  // Validasi input
  if (nama === "" || totalInput === "") {
    hasil.innerHTML = "Nama pembeli dan total belanja harus diisi!";
    return;
  }

  var total = parseFloat(totalInput);

  if (isNaN(total) || total < 0) {
    hasil.innerHTML = "Total belanja harus berupa angka yang valid!";
    return;
  }

  // Percabangan diskon
  var diskon;
  if (total >= 500000) {
    diskon = 20;
  } else if (total >= 300000) {
    diskon = 15;
  } else if (total >= 100000) {
    diskon = 10;
  } else {
    diskon = 0;
  }

  // Perhitungan
  var potongan = total * diskon / 100;
  var totalBayar = total - potongan;

  // Tampilkan hasil
  hasil.innerHTML =
    "Nama Pembeli: " + nama + "<br>" +
    "Total Belanja: " + formatRupiah(total) + "<br>" +
    "Diskon: " + diskon + "%<br>" +
    "Potongan: " + formatRupiah(potongan) + "<br>" +
    "Total Bayar: " + formatRupiah(totalBayar);
}