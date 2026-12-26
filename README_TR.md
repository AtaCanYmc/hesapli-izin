<p align="center">
  <img src="public/logo-banner.jpg" alt="Hesaplı İzin" width="640">
</p>

<p align="center">
  Türkiye için yıllık izin planlayıcı. Resmî tatilleri ve hafta sonlarını en uzun tatile bağlayan izin günlerini bulur.
</p>

<p align="center">
  <a href="https://atacanymc.com.tr/hesapli-izin/"><strong>Uygulamayı aç</strong></a> ·
  <a href="README.md">English</a> ·
  <a href="docs/ARCHITECTURE.md">Mimari (İngilizce)</a> ·
  <a href="docs/DESIGN.md">Tasarım (İngilizce)</a> ·
  <a href="ROADMAP.md">Yol haritası (İngilizce)</a>
</p>

<p align="center">
  <a href="https://github.com/AtaCanYmc/hesapli-izin/actions/workflows/ci.yml"><img src="https://github.com/AtaCanYmc/hesapli-izin/actions/workflows/ci.yml/badge.svg" alt="CI durumu"></a>
  <a href="https://github.com/AtaCanYmc/hesapli-izin/releases"><img src="https://img.shields.io/github/v/release/AtaCanYmc/hesapli-izin" alt="Son sürüm"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/AtaCanYmc/hesapli-izin" alt="MIT lisansı"></a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/screenshots/home-dark.png">
  <img src=".github/screenshots/home-light.png" alt="2027 yıl planı ve seçili tatil: 6-14 Mart arasında 1,5 gün izinle 9 gün tatil">
</picture>

## İçindekiler

- [Ne Yapar?](#ne-yapar)
- [Hızlı Başlangıç](#hızlı-başlangıç)
- [Planlama Modları](#planlama-modları)
- [Kurallar](#kurallar)
- [Dışa Aktarma](#dışa-aktarma)
- [Proje Yapısı](#proje-yapısı)
- [Sık Sorulan Sorular](#sık-sorulan-sorular)
- [Katkıda Bulunma](#katkıda-bulunma)
- [Lisans](#lisans)

## Ne Yapar?

İzin bütçenizi ve 2026 ile 2050 arasında bir yıl seçin. Uygulama resmî tatilleri, dinî bayramları ve arefe yarım günlerini kullanarak en çok tatil kazandıran tarih aralıklarını listeler.

2027 yılı ve 5 günlük bütçe için örnek sonuçlar:

| Tarih | Harcanan izin | Tatil günü |
| :--- | :---: | :---: |
| 6-11 Mart | 0,5 | 6 |
| 6-14 Mart | 1,5 | 9 |
| 23 Nisan - 2 Mayıs | 5 | 10 |

Bir tatili planınıza eklediğinizde tarihleri kilitlenir. Öneriler kalan izninize göre yeniden hesaplanır.

<img src=".github/screenshots/plan-cart.png" alt="6-14 Mart tatilini içeren plan paneli, kalan izin 3,5 gün" width="380">

Hesaplamalar tarayıcıda yapılır, planlar `localStorage` içinde kalır. İlk ziyaretten sonra uygulama çevrimdışı çalışır ve PWA olarak yüklenebilir.

## Hızlı Başlangıç

Node.js 18, 20 veya 22 gerekir.

```bash
git clone https://github.com/AtaCanYmc/hesapli-izin.git
cd hesapli-izin
npm ci
npm run dev
```

`http://localhost:3000` adresini açın.

Statik üretim derlemesini `./out` dizininde oluşturmak için:

```bash
npm run build
```

## Planlama Modları

| Mod | Tanımlayıcı | Sıralama ölçütü | Eşitlikte |
| :--- | :--- | :--- | :--- |
| Maksimum verimlilik | `max-roi` | İzin günü başına tatil günü | Toplam tatil günü |
| Uzun bloklar | `long-block` | Toplam tatil günü | İzin günü başına tatil günü |
| Arefe odaklı | `arefe-focused` | Kullanılan yarım gün sayısı | İzin günü başına tatil günü |

Adayların nasıl üretilip elendiği [mimari belgesinde](docs/ARCHITECTURE.md#calculation-engine) açıklanır.

## Kurallar

Tüm kurallar isteğe bağlıdır ve varsayılan olarak kapalıdır.

| Kural | Ayar | Etkisi |
| :--- | :--- | :--- |
| Cuma 2 gün sayılır | `includeFridayPenalty` | Cumartesiyi de izinden düşen işyerleri için cuma izninin maliyetini ikiye katlar. |
| Minimum blok | `minBlockEnabled` | Planda uygun bir blok olana kadar yalnızca en az `minBlockDays` günlük tatilleri gösterir. |
| Özel tatiller | `customHolidays` | Şirket tatillerini veya idari izinleri tam ya da yarım gün olarak ekler. |

## Dışa Aktarma

| Çıktı | Kapsam | Not |
| :--- | :--- | :--- |
| iCalendar (`.ics`) | Tek paket | Tüm gün süren etkinlik olarak eklenir. |
| İzin dilekçesi | Tek paket | PDF olarak kaydedilebilen yazdırma sayfası açar. |
| CSV | Listelenen tüm paketler | Excel'de Türkçe karakterler için BOM'lu UTF-8 ve noktalı virgül kullanır. |
| Paylaşım | Tek paket veya planın tamamı | WhatsApp ikisinde de çalışır. Sistem paylaşım menüsü tek paket içindir. |

## Proje Yapısı

```text
hesapli-izin/
├── .github/        # CI, Pages dağıtımı, issue formları, ekran görüntüleri
├── docs/           # Mimari ve tasarım notları
├── public/         # PWA manifesti, ikonlar, sosyal medya görseli
├── src/
│   ├── app/        # Yerleşim, sayfa, genel stiller
│   ├── components/ # Sonuç, yıl planı, seçenekler, ayar paneli
│   ├── data/       # Tatil verisi kopyası, motor tarafından okunmaz
│   ├── lib/        # Hesaplama motoru, tatil tablosu, dışa aktarma
│   ├── store/      # Kalıcı Zustand deposu
│   └── types/      # Ortak TypeScript tipleri
├── next.config.js  # Statik çıktı, temel yol, PWA
└── tailwind.config.js
```

## Sık Sorulan Sorular

**10 günlük blok, 4857 sayılı Kanun'un 56. maddesini karşılar mı?**
Tek başına karşıladığını göstermez. Uygulama takvim günlerini sayar; kanun ise hafta tatilini ve resmî tatilleri izin süresinden saymaz. İK biriminize danışın.

**Dinî bayram tarihleri ne kadar güvenilir?**
Tarihler `src/lib/turkeyHolidays.ts` içindeki sabit tablodan gelir. Rezervasyon yapmadan önce Diyanet takviminden ve resmî duyurulardan kontrol edin.

**Altı günlük çalışma haftasını destekliyor mu?**
Henüz değil. Cumartesi ve pazar tatil kabul edilir. Bu destek [yol haritasında](ROADMAP.md) yer alır.

## Katkıda Bulunma

Kurulum, dal adları ve commit biçimi için [CONTRIBUTING.md](CONTRIBUTING.md) dosyasını okuyun. Tatil düzeltmelerini resmî kaynak bağlantısıyla gönderebilirsiniz. Güvenlik açıklarını [SECURITY.md](SECURITY.md) dosyasındaki gibi özel olarak bildirin.

## Lisans

[MIT](LICENSE)
