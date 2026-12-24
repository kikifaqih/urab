# SweetChoco — Website Katalog & Pemesanan WhatsApp

Website statis responsif untuk usaha kuliner SweetChoco. Dibuat dengan HTML, CSS, dan JavaScript murni sehingga tidak memerlukan instalasi framework atau database untuk demo awal.

## Isi fitur

- Tampilan mobile-first dengan nuansa krem, cokelat, dan karamel mengikuti logo serta referensi desain.
- Homepage, katalog produk, Tentang Kami, dan Kontak.
- Pencarian produk dan filter kategori Pisang Coklat / Minuman / Bundling (Paket Hemat).
- Katalog contoh: Pisang Coklat Original, Keju, Tiramisu, Matcha (Coming Soon), Oreo, Es Cokelat, Matcha Latte, Milk Tea, Thai Tea, Lemon Tea, Coconut Latte, Kopi Susu, serta Paket Hemat Solo, Paket Hemat Berdua, dan Paket Rame-Rame.
- Kategori Bundling / Paket Hemat dengan contoh paket Solo, Berdua, dan Rame-Rame; harga dan stok dapat diubah melalui Admin.
- Tombol promo “Lihat Paket Hemat” yang langsung memfilter katalog ke kategori bundling.
- Opsi topping berbayar untuk produk pisang coklat.
- Opsi level es dan kemanisan untuk minuman serta tingkat kepahitan kopi untuk Kopi Susu dan Coconut Latte.
- Keranjang dengan tambah, kurang, hapus, pengecekan stok, dan total otomatis.
- Checkout tanpa akun. Ringkasan pesanan disusun dan di-encode otomatis ke tautan resmi WhatsApp.
- Dashboard admin demo untuk tambah, edit, hapus, ubah harga, stok, status ketersediaan, kategori bundling, dan foto produk.
- Data katalog dan keranjang disimpan pada `localStorage` browser.

## Menjalankan website

1. Ekstrak ZIP ke sebuah folder.
2. Buka `index.html` di browser. Untuk hasil paling konsisten, jalankan folder dengan server statis lokal seperti VS Code Live Server.
3. Website akan tampil dengan harga dan stok contoh. Perbarui melalui menu **Admin** di bagian footer.

## Pengaturan WhatsApp

Nomor admin sudah diisi dari informasi yang diberikan:

```js
const WHATSAPP_ADMIN = '6282399364490';
```

Lokasinya ada di bagian awal `app.js`. Format nomor adalah kode negara Indonesia `62` tanpa tanda plus atau angka `0` di awal. Nomor yang ditampilkan pada bagian Kontak juga sudah disamakan.

## Login admin demo

Buka tautan **Admin** di footer, lalu gunakan:

- Username: `admin`
- Password: `sweet123`

Admin demo dapat mengubah nama/deskripsi/kategori/harga/stok/ketersediaan produk, menambahkan produk, menghapus produk, dan memilih foto dari perangkat.

## Penting sebelum dipakai untuk operasional sungguhan

Versi ZIP ini adalah **frontend statis/demo**, bukan sistem backend yang aman. Login admin dan data `localStorage` hanya berada di browser/perangkat yang sedang digunakan. Kredensial demo tertulis pada JavaScript, sehingga tidak boleh dianggap sebagai perlindungan keamanan. Data produk dan stok tidak tersinkron antarperangkat, dan foto admin disimpan pada browser lokal.

Untuk penggunaan bisnis sungguhan, sebaiknya lanjutkan pengembangan dengan:

- Backend/API dan database untuk produk, harga, stok, serta pesanan.
- Autentikasi admin sisi server dan pembatasan hak akses.
- Pencatatan pesanan setelah admin mengonfirmasi pesanan WhatsApp.
- Pengelolaan stok terpusat agar dua pelanggan tidak memesan stok yang sama secara bersamaan.
- Hosting dengan HTTPS dan kebijakan privasi untuk data pelanggan.

Website tidak otomatis mengurangi stok ketika tautan WhatsApp dibuka, karena pelanggan masih harus menekan tombol **Kirim** di WhatsApp dan admin perlu mengonfirmasi pesanan. Admin dapat memperbarui stok setelah pesanan dipastikan. Stok paket bundling pada versi demo dihitung sebagai stok paket tersendiri, tidak otomatis mengurangi stok setiap produk penyusunnya.

## Struktur folder

```text
sweetchoco-website/
├── index.html
├── styles.css
├── app.js
├── README.md
└── assets/
    ├── brand-logo.webp
    ├── pisang-coklat.webp
    ├── lemon-tea.webp
    ├── coconut-latte.webp
    └── reference-ui.webp
```

`reference-ui.webp` disertakan sebagai referensi desain asli dan tidak ditampilkan sebagai produk di website.


## Instalasi sebagai aplikasi (PWA) di Android

Website sudah dilengkapi `manifest.json`, ikon 192×192 dan 512×512, serta `sw.js` untuk cache app shell. Untuk menerbitkan ke GitHub Pages:

1. Ekstrak ZIP dan unggah seluruh isi folder `sweetchoco-website` ke root repository `sweetchocooo` (pastikan `index.html`, `manifest.json`, dan `sw.js` berada sejajar di root publik).
2. Commit dan tunggu GitHub Pages selesai menerbitkan perubahan.
3. Buka `https://kikifaqih.github.io/sweetchocooo/` di Chrome Android, muat ulang, lalu pilih menu Chrome → **Install app** atau **Tambahkan ke layar utama**.
4. Jika opsi belum muncul, tutup tab lama, buka ulang URL, dan periksa di Chrome DevTools → Application → Manifest serta Service Workers. Pastikan manifest dan kedua ikon tidak menghasilkan 404.

**Penting:** Gunakan URL HTTPS dan jangan mengubah path proyek `/sweetchocooo/` tanpa menyesuaikan `start_url`, `scope`, dan path pendaftaran service worker. Service worker melakukan cache aset inti untuk membuka shell halaman saat offline; pemesanan WhatsApp tetap membutuhkan internet. Setelah mengubah aset, naikkan versi `CACHE_NAME` di `sw.js` (contoh `sweetchoco-pwa-v2`) agar cache lama terganti.
