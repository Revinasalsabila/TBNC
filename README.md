# Tefa Bakery & Coffee — Landing Page

> Website landing page untuk **Tefa Bakery & Coffee**, unit Teaching Factory Politeknik Negeri Jember.

## 🗂️ Struktur Folder

```
TBNC/
├── index.html          ← Halaman utama (Beranda)
├── about.html          ← Halaman Tentang
├── product.html        ← Halaman Katalog Produk
├── header.html         ← Komponen navigasi (iframe)
├── footer.html         ← Komponen footer (iframe)
├── splash.html         ← Pratinjau splash screen
│
├── css/
│   ├── variables.css   ← Design tokens (warna, font, layout)
│   ├── main.css        ← Style halaman Beranda
│   ├── about.css       ← Style halaman Tentang
│   ├── product.css     ← Style halaman Produk
│   ├── header.css      ← Style navigasi
│   ├── footer.css      ← Style footer
│   └── splash.css      ← Style splash screen
│
├── js/
│   ├── splash.js       ← Controller splash screen
│   └── product-carousel.js ← Carousel produk (mobile)
│
├── assets/
│   ├── logo1.png       ← Logo Tefa Bakery
│   ├── image.png       ← Background hero
│   ├── img1.png        ← Gambar roti (juga digunakan sebagai img5)
│   ├── img2–4.png      ← Gambar produk
│   ├── img5.png        ← Gambar roti di section kunjungan
│   └── tentang1.png    ← Gambar halaman tentang
│
└── README.md
```

## 🚀 Cara Menjalankan

Buka `index.html` langsung di browser — tidak perlu server atau build tool.

```bash
# Atau gunakan live server:
npx serve .
```

## 📋 Halaman

| Halaman      | File            | Deskripsi                           |
| ------------ | --------------- | ----------------------------------- |
| **Beranda**  | `index.html`    | Hero, produk unggulan, info lokasi  |
| **Tentang**  | `about.html`    | Cerita, visi-misi, peta & kontak   |
| **Produk**   | `product.html`  | Katalog lengkap dengan filter       |

## 🎨 Design Tokens

Semua variabel warna, font, dan layout didefinisikan di [`css/variables.css`](css/variables.css) untuk kemudahan maintenance.

## 📝 Lisensi

Proyek tugas kuliah — Politeknik Negeri Jember.
