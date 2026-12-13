const aramaKutusu = document.getElementById("aramaKutusu");
const sonucYok = document.getElementById("sonucYok");
const kategoriler = document.querySelectorAll(".kategori");

// Kutuya her harf yazıldığında tarifleri süz
aramaKutusu.addEventListener("input", function () {
  // "tr" yazınca İ ve I harfleri de doğru küçülüyor
  const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr");
  let toplamBulunan = 0;

  for (let i = 0; i < kategoriler.length; i++) {
    const kartlar = kategoriler[i].querySelectorAll(".kart");
    let kategorideBulunan = 0;

    for (let j = 0; j < kartlar.length; j++) {
      const kartYazisi = kartlar[j].textContent.toLocaleLowerCase("tr");

      if (kartYazisi.includes(aranan)) {
        kartlar[j].style.display = "";
        kategorideBulunan++;
      } else {
        kartlar[j].style.display = "none";
      }
    }

    // Kategoride hiç tarif kalmadıysa başlığıyla birlikte gizle
    if (kategorideBulunan === 0) {
      kategoriler[i].style.display = "none";
    } else {
      kategoriler[i].style.display = "";
    }

    toplamBulunan = toplamBulunan + kategorideBulunan;
  }

  if (toplamBulunan === 0) {
    sonucYok.style.display = "block";
  } else {
    sonucYok.style.display = "none";
  }
});
