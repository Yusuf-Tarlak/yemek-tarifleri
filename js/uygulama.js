const form = document.getElementById("malzemeFormu");
const malzemeAdi = document.getElementById("malzemeAdi");
const miktar = document.getElementById("miktar");
const mesaj = document.getElementById("mesaj");
const ekleButonu = document.getElementById("ekleButonu");
const listeGovdesi = document.getElementById("listeGovdesi");
const listeTablosu = document.getElementById("listeTablosu");
const bosListe = document.getElementById("bosListe");
const temizleButonu = document.getElementById("temizleButonu");

// Kayıtlı liste varsa localStorage'dan al, yoksa boş liste ile başla
let malzemeler = JSON.parse(localStorage.getItem("malzemeler")) || [];

// -1: yeni malzeme ekleniyor, 0 ve üstü: o sıradaki malzeme düzenleniyor
let duzenlenenSira = -1;

function listeyiKaydet() {
  localStorage.setItem("malzemeler", JSON.stringify(malzemeler));
}

function listeyiGoster() {
  listeGovdesi.innerHTML = "";

  for (let i = 0; i < malzemeler.length; i++) {
    const satir = document.createElement("tr");

    const adHucresi = document.createElement("td");
    adHucresi.textContent = malzemeler[i].ad;

    const miktarHucresi = document.createElement("td");
    miktarHucresi.textContent = malzemeler[i].miktar;

    const islemHucresi = document.createElement("td");

    const duzenleButonu = document.createElement("button");
    duzenleButonu.textContent = "Düzenle";
    duzenleButonu.className = "kucuk-buton";
    duzenleButonu.addEventListener("click", function () {
      malzemeyiDuzenle(i);
    });

    const silButonu = document.createElement("button");
    silButonu.textContent = "Sil";
    silButonu.className = "kucuk-buton sil";
    silButonu.addEventListener("click", function () {
      malzemeyiSil(i);
    });

    islemHucresi.appendChild(duzenleButonu);
    islemHucresi.appendChild(silButonu);

    satir.appendChild(adHucresi);
    satir.appendChild(miktarHucresi);
    satir.appendChild(islemHucresi);
    listeGovdesi.appendChild(satir);
  }

  // Liste boşsa tabloyu ve temizle butonunu gizle, uyarı yazısını göster
  if (malzemeler.length === 0) {
    listeTablosu.style.display = "none";
    temizleButonu.style.display = "none";
    bosListe.style.display = "block";
  } else {
    listeTablosu.style.display = "table";
    temizleButonu.style.display = "inline-block";
    bosListe.style.display = "none";
  }
}

function formuSifirla() {
  form.reset();
  duzenlenenSira = -1;
  ekleButonu.textContent = "Ekle";
}

function malzemeyiDuzenle(sira) {
  malzemeAdi.value = malzemeler[sira].ad;
  miktar.value = malzemeler[sira].miktar;
  duzenlenenSira = sira;
  ekleButonu.textContent = "Kaydet";
  mesaj.textContent = malzemeler[sira].ad + " düzenleniyor. Değiştirip Kaydet'e basın.";
  mesaj.className = "bilgi";
  malzemeAdi.focus();
}

function malzemeyiSil(sira) {
  const silinen = malzemeler[sira].ad;
  malzemeler.splice(sira, 1);
  listeyiKaydet();
  listeyiGoster();
  formuSifirla();
  mesaj.textContent = silinen + " listeden silindi.";
  mesaj.className = "basarili";
}

temizleButonu.addEventListener("click", function () {
  // confirm: Tamam'a basılırsa true, İptal'e basılırsa false döner
  if (confirm("Bütün liste silinsin mi?")) {
    malzemeler = [];
    listeyiKaydet();
    listeyiGoster();
    formuSifirla();
    mesaj.textContent = "Liste temizlendi.";
    mesaj.className = "basarili";
  }
});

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

  const malzeme = {
    ad: malzemeAdi.value.trim(),
    miktar: miktar.value.trim()
  };

  if (duzenlenenSira === -1) {
    malzemeler.push(malzeme);
    mesaj.textContent = malzeme.ad + " (" + malzeme.miktar + ") listeye eklendi.";
  } else {
    malzemeler[duzenlenenSira] = malzeme;
    mesaj.textContent = malzeme.ad + " (" + malzeme.miktar + ") güncellendi.";
  }
  mesaj.className = "basarili";

  listeyiKaydet();
  listeyiGoster();
  formuSifirla();
});

// Sayfa açılınca kayıtlı listeyi göster
listeyiGoster();
