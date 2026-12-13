# Yemek Tarifleri

Ağ Tabanlı Programlamaya Giriş dersi için yaptığım yemek tarifi sitesi.

Açmak için klasörü VS Code ile açıp index.html dosyasında Go Live'a basın (Live Server eklentisi lazım).

Hazırlayan: Yusuf Tarlak

Haftalık videolar: https://drive.google.com/drive/folders/1gwgDFgum8b6VePqzC1o69I7WenJVbgGT

## Haftalık Çalışmalar

### 1. Hafta: HTML'e giriş
- Proje konusu olarak yemek tarifi sitesini seçtim.
- HTML belgesinin temel yapısını öğrendim (`html`, `head`, `body`, `title`).
- Başlık, paragraf, bağlantı ve resim etiketleriyle ilk sayfaları hazırladım.

### 2. Hafta: Sitenin sayfaları
- Ana sayfayı (`index.html`) ve 7 tarif sayfasını hazırladım: Mercimek Çorbası, Karnıyarık, Kuru Fasulye, Pirinç Pilavı, Menemen, Sütlaç, İrmik Helvası.
- Sayfaları `header`, `nav`, `main` ve `section` etiketleriyle bölümlere ayırdım.
- Menüye bütün sayfaların bağlantılarını ekledim. Logoya tıklayınca ana sayfaya dönülüyor.
- Ana sayfada tarifleri Çorbalar, Ana Yemekler, Kahvaltılıklar ve Tatlılar başlıkları altında resimli bağlantılarla listeledim.
- Her tarife yemeğin resmini ve YouTube videosunun bağlantısını ekledim (`target="_blank"` ile yeni sekmede açılıyor).
- Projeyi GitHub'a yükledim ve README dosyasını yazdım.

### 3. Hafta: CSS, listeler ve tablo
- `css/stil.css` dosyasını oluşturup bütün sayfalara `link` ile bağladım. Arka plan, yazı tipi ve başlık renklerini verdim.
- `meta charset="UTF-8"` ekleyip Türkçe karakterleri düzelttim.
- Malzemeleri sırasız listeye (`ul`), yapılış adımlarını sıralı listeye (`ol`) çevirdim.
- Bütün sayfalara `footer` ekledim.
- Tablo (`table`, `tr`, `th`, `td`) kullanarak Mutfak Ölçüleri sayfasını yaptım.
- Menüyü Flexbox ile yatay hale getirdim ve tarifleri kategorilere ayırdım.

### 4. Hafta: Grid ve telefon görünümü
- `meta viewport` satırını ekledim.
- Ana sayfadaki tarifleri resimli kartlara çevirdim ve CSS Grid ile 4 sütun halinde dizdim (`repeat(4, 1fr)`).
- Resimlerin ekrandan taşmaması için `max-width: 100%` verdim.
- `@media (max-width: 600px)` medya sorgusuyla telefonda menüyü alt alta, kartları 2 sütun yaptım.

### 5. Hafta: Form ve JavaScript
- Alışveriş Listesi sayfasını ekledim ve bütün sayfaların menüsüne bağladım.
- Malzeme adı ve miktar için bir form hazırladım (`form`, `label`, `input`, `button`).
- `js/uygulama.js` dosyasını `defer` ile sayfaya bağladım.
- `addEventListener` ile formun gönderilmesini dinledim. `preventDefault` ile sayfanın yenilenmesini engelledim.
- Boş alanları `trim` ile kontrol ettim. Hata varsa kırmızı, başarılıysa yeşil mesaj gösterdim. Başarılı eklemeden sonra formu `reset` ile temizledim.

### 6. Hafta: localStorage, düzenleme, silme ve tasarım düzenlemeleri
- Alışveriş Listesi sayfasına `thead` ve `tbody` kullanarak Malzeme, Miktar ve İşlemler sütunlu bir tablo ekledim.
- Eklenen malzemeleri `localStorage`'a kaydettim (`JSON.stringify` ve `JSON.parse`). Sayfa yenilense ya da kapatılsa da liste kaybolmuyor.
- Tablo satırlarını JavaScript ile oluşturdum (`createElement`, `appendChild`).
- Her satıra Düzenle ve Sil butonları ekledim. Düzenle'ye basınca bilgiler forma geliyor ve Ekle butonu Kaydet'e dönüşüyor. Sil'e basınca malzeme `splice` ile listeden çıkarılıyor.
- Liste boşken tablo gizleniyor ve "Listeniz boş" yazısı gösteriliyor.
- CSS'i düzenledim:
  - Üst kısmı koyu kırmızı yaptım, logoyu `border-radius` ile yuvarlak yaptım.
  - İçeriği `max-width` ve `margin: auto` ile sayfanın ortasına aldım, bölümleri yuvarlak köşeli beyaz kutulara koydum.
  - Kart resimlerini `object-fit: cover` ile aynı boya getirdim, kartların üzerine gelince gölge çıkıyor (`:hover`, `box-shadow`).
  - Butonlara ve form kutularına yuvarlak köşe verdim.
- Ana sayfaya "Tariflere Göz At" butonu, kartlara kısa açıklama ve en alta Mutfak Yardımcıları bölümü ekledim.

### 7. Hafta: Tarif arama ve listeyi temizleme
- Ana sayfaya tarif arama kutusu ekledim. Arama kodunu ayrı bir dosyaya (`js/arama.js`) yazdım.
- Kutuya yazı yazıldıkça (`input` olayı) kartlar süzülüyor. Kartın yazısında aranan kelime varsa (`includes`) kart görünüyor, yoksa `style.display = "none"` ile gizleniyor.
- Türkçe harflerin (İ, I) doğru küçülmesi için `toLocaleLowerCase("tr")` kullandım. Böylece büyük ya da küçük harfle aramak fark etmiyor.
- Her kategoriyi bir `div` içine aldım. Kategoride hiç tarif kalmazsa başlığıyla birlikte gizleniyor. Hiç sonuç yoksa "Aradığınız tarif bulunamadı" yazısı çıkıyor.
- Alışveriş Listesi'ne "Listeyi Temizle" butonu ekledim. `confirm` ile onay alındıktan sonra bütün liste siliniyor. Liste boşken bu buton gizleniyor.
