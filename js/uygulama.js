const form = document.getElementById("malzemeFormu");
const malzemeAdi = document.getElementById("malzemeAdi");
const miktar = document.getElementById("miktar");
const mesaj = document.getElementById("mesaj");

form.addEventListener("submit", function (olay) {
  olay.preventDefault();

  if (malzemeAdi.value.trim() === "") {
    mesaj.textContent = "Lütfen malzeme adını yazın.";
    mesaj.className = "hata";
    return;
  }

  if (miktar.value.trim() === "") {
    mesaj.textContent = "Lütfen miktarı yazın.";
    mesaj.className = "hata";
    return;
  }

  mesaj.textContent = malzemeAdi.value + " (" + miktar.value + ") listeye eklendi.";
  mesaj.className = "basarili";
  form.reset();
});
