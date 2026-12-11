const btn = document.getElementById("btn");

function pindahkanTombol() {
  // batas maksimal supaya tombol tidak keluar layar
  const maxX = window.innerWidth - btn.offsetWidth;
  const maxY = window.innerHeight - btn.offsetHeight;

  // posisi acak baru
  btn.style.left = Math.random() * maxX + "px";
  btn.style.top = Math.random() * maxY + "px";
}

// tombol kabur saat kursor mendekat
btn.addEventListener("mouseover", pindahkanTombol);

// tombol kabur saat ditekan (jaga-jaga kalau sempat terklik)
btn.addEventListener("mousedown", function (e) {
  e.preventDefault();
  pindahkanTombol();
});

// untuk layar sentuh (HP)
btn.addEventListener("touchstart", function (e) {
  e.preventDefault();
  pindahkanTombol();
});