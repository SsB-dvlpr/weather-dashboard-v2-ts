# Weather Dashboard (TypeScript)

Open-Meteo API verilerini kullanan, strict TypeScript ve Tailwind CSS ile geliştirilmiş modern hava durumu uygulaması.

**Canlı Demo:** [https://ssb-dvlpr.github.io/weather-dashboard-v2-ts/](https://ssb-dvlpr.github.io/weather-dashboard-v2-ts/)

---

## Özellikler

- **Şehir Arama:** Şehir adına göre koordinat çözümleme (Geocoding) ve anlık veri getirme.
- **Konum Desteği (Geolocation):** Tarayıcı konum izniyle bulunulan bölgenin hava durumunu otomatik çekme.
- **Anlık Hava Durumu ve 4 Temel Metrik:** Sıcaklık, hissedilen sıcaklık, nem, rüzgâr hızı ve hava durumu açıklaması.
- **5 Günlük ve 3 Saatlik Tahmin:** Günlük minimum/maksimum sıcaklık özetleri ve 3 saatlik aralıklara bölünmüş detaylı tahmin akışı.
- **Dinamik Gece/Gündüz İkonları:** Open-Meteo'dan dönen `is_day` bilgisine göre açık ve parçalı bulutlu havalarda güneş/ay varyantlarının otomatik değişimi.
- **Birim Geçişi (°C / °F):** Tüm anlık ve tahmin verilerinin sayfa yenilenmeden anlık olarak dönüştürülmesi.
- **Arama Geçmişi:** `localStorage` tabanlı kalıcı arama geçmişi ile son aranan şehirlere hızlı erişim.

---

## Öne Çıkan Teknik Detaylar

- **Strict TypeScript Yapılandırması:** Derleme aşamasında olası tip hatalarını yakalamak için katı tip denetimi (`strict: true`) ile geliştirildi.
- **Runtime Tip Doğrulaması (`unknown` + Type Guards):** Harici API yanıtları ve `localStorage` verileri `as` (type assertion) kullanılmadan `unknown` olarak karşılanır; özel runtime type guard fonksiyonları ile doğrulanarak tip daraltma (type narrowing) yapılır.
- **Race Condition Koruması:** Hızlı ardışık isteklerde eski yanıtların güncel arayüzü ezmesini engellemek için `isLoading` durum kontrolü uygulanır.
- **Tip Güvenli DOM Yardımcıları:** `null` kontrolü yapan ve beklenen HTML element tipini doğrulayan yardımcı fonksiyonlar ile güvenli DOM manipülasyonu sağlanır.
- **Benzersiz Gradient ID'li Inline SVG'ler:** Aynı sayfada birden fazla hava durumu ikonu render edildiğinde SVG `<defs>` çakışmalarını önlemek için her ikonda benzersiz gradient ID'leri üretilir.

---

## Kullanılan Teknolojiler

- **Dil:** TypeScript
- **Build & Dev Aracı:** Vite
- **Stil:** Tailwind CSS
- **İşaretleme:** HTML5
- **Veri Kaynağı:** Open-Meteo Weather & Geocoding API

---

## Proje Yapısı

```text
weather-dashboard-v2-ts/
├── index.html          # Uygulama arayüzü ve temel HTML iskeleti
├── package.json        # Proje bağımlılıkları ve npm scriptleri
├── tsconfig.json       # Strict TypeScript derleyici yapılandırması
└── script/
    ├── script.ts       # API istekleri, durum yönetimi ve DOM güncellemeleri
    ├── types.ts        # Arayüzler, tip tanımları ve runtime type guard'lar
    └── icons.ts        # Dinamik gece/gündüz destekli inline SVG ikon üreticisi
```

---

## Kurulum ve Çalıştırma

Projeyi yerel ortamınızda çalıştırmak için:

```bash
# Repoyu klonlayın
git clone [https://github.com/SsB-dvlpr/weather-dashboard-v2-ts.git](https://github.com/SsB-dvlpr/weather-dashboard-v2-ts.git)
cd weather-dashboard-v2-ts

# Bağımlılıkları yükleyin
npm install
```

### Kullanılabilir Komutlar

```bash
# Geliştirme sunucusunu başlatır
npm run dev

# TypeScript tip kontrolünü çalıştırır (çıktı üretmeden)
npm run type-check

# Üretim (production) derlemesini oluşturur
npm run build
```

---

## Veri Kaynağı Notu

Hava durumu verileri **Open-Meteo API** üzerinden sağlanmaktadır. Veriler genellikle **15 dakikalık** periyotlarla güncellenir. Farklı hava durumu servisleri farklı meteorolojik tahmin modelleri (ör. ECMWF, GFS, ICON) kullandığından, diğer platformlarla aralarında küçük sıcaklık veya durum farkları görülebilir.
