# Taut.in
### Semua kebutuhan tautan singkat, dalam satu tempat.

<p align="center">
  <img src="assets/og-tautin.png" alt="Taut.in — Semua kebutuhan tautan singkat" width="100%">
</p>

<p align="center">
  <a href="https://aryaexeuyf.github.io/URL-SHORTNER/"><strong>Buka Taut.in ↗</strong></a>
  ·
  <a href="https://saweria.co/OfficialG1"><strong>Dukung proyek</strong></a>
</p>

Taut.in adalah ruang pemendek tautan berbasis web yang menggabungkan sepuluh penyedia dalam satu antarmuka. Pengguna dapat memilih layanan, memakai nama tautan khusus jika didukung, menyalin atau membagikan hasil, dan melihat riwayat lokal.

> **Taut.in dibuat sebagai proyek ringan berbasis HTML, CSS, dan JavaScript.** Tidak membutuhkan Node.js, proses build, atau database untuk menjalankan antarmuka.

## Fitur

- Antarmuka responsif untuk desktop, tablet, dan Android.
- Tema gelap/terang, animasi ringan, dan suara tombol yang dapat dimatikan.
- Pemeriksaan format tautan serta penambahan `https://` otomatis.
- Sepuluh penyedia yang dapat dipilih satu per satu atau melalui mode otomatis.
- Aturan nama tautan khusus mengikuti masing-masing penyedia.
- Penanganan nama yang sudah dipakai, gangguan koneksi, batas permintaan, dan masalah akses.
- Salin, bagikan, serta riwayat sepuluh hasil terakhir di penyimpanan lokal.
- PWA: dapat dipasang, memiliki ikon, metadata berbagi, dan shell offline.
- Tombol dukungan pengembang melalui Saweria dan WhatsApp.

## Sepuluh penyedia

| Penyedia | Kebutuhan pengaturan | Nama tautan khusus |
|---|---|---|
| s.id | Token akun dengan izin pembuatan tautan | Didukung |
| v.gd | Tidak perlu token | 5–30 karakter, huruf/angka/underscore |
| is.gd | Tidak perlu token | 5–30 karakter, huruf/angka/underscore |
| rb.gy / Rebrandly | Token Rebrandly; ID domain bila diperlukan | Slashtag |
| Bitly | Token dan opsional Group GUID | Domain bermerek diperlukan |
| TinyURL | Token akun TinyURL | Alias, mengikuti izin paket |
| Cutt.ly | Kunci akun Cutt.ly | Fitur alias mengikuti paket |
| Short.io | **Public key** dan domain | Path |
| Dub.co | Token Dub dan domain workspace | Key |
| Spoo.me | Bisa tanpa token; token opsional | Alias |

**Catatan:** rb.gy merupakan domain pendek yang berkaitan dengan Rebrandly; integrasi pengelolaan menggunakan layanan Rebrandly. Pemakaian domain tertentu bergantung pada domain yang tersedia dan terhubung ke akun Rebrandly.

## Cara memasang kredensial

Buka `index.html`, cari bagian `const CONFIG`, lalu isi masing-masing nilai pada penyedia yang sesuai. Jangan menukar token antarlayanan.

Contoh bentuk konfigurasi:

```js
const CONFIG = {
  sid:      { enabled: true,  token: "TEMPEL_TOKEN_SID", domain: "s.id" },
  vgd:      { enabled: true },
  isgd:     { enabled: true },
  rbgy:     { enabled: false, token: "TOKEN_REBRANDLY", domainId: "", workspaceId: "ID_WORKSPACE" },
  bitly:    { enabled: false, token: "TOKEN_BITLY", domain: "bit.ly", groupGuid: "" },
  tinyurl:  { enabled: false, token: "TOKEN_TINYURL", domain: "tinyurl.com" },
  cuttly:   { enabled: false, token: "TOKEN_CUTTLY" },
  shortio:  { enabled: false, publicKey: "PUBLIC_KEY_SHORTIO", domain: "domain-milikmu.short.gy" },
  dub:      { enabled: false, token: "TOKEN_DUB", domain: "dub.sh" },
  spoo:     { enabled: true,  token: "" }
};
```

- `v.gd` dan `is.gd` bisa dipakai tanpa token.
- `Spoo.me` dapat dicoba tanpa token; pengaturan token bersifat opsional.
- `Short.io` harus menggunakan **Public key**, bukan Private key. Public key memang disediakan untuk pembuatan tautan dari aplikasi klien, tetapi orang lain yang melihat source situs dapat menggunakannya untuk membuat tautan pada domain yang diizinkan.
- Bitly memerlukan domain bermerek untuk menerapkan back-half khusus. Tanpa domain tersebut, kosongkan nama khusus.
- Alias Cutt.ly dan TinyURL dapat bergantung pada izin atau paket akun.
- Rebrandly memerlukan `Workspace` ID pada header request. Isi `workspaceId` dari workspace akunmu. Domain yang aktif dan tersedia di workspace dapat dipilih memakai `domainId`; tanpa `domainId`, layanan memakai domain bawaan akun.
- Dub.co menggunakan domain workspace yang terdaftar.

## Penting tentang keamanan

File HTML statis tidak dapat menyembunyikan kredensial yang dimasukkan ke dalam JavaScript. Siapa pun yang dapat membuka situs atau source file dapat membaca token yang ditempel di dalamnya. Jangan menaruh token privat di repositori publik, GitHub Pages, atau situs yang dapat diakses umum.

Untuk penggunaan publik, simpan kredensial privat di backend/serverless proxy. Hanya kredensial yang secara resmi disediakan sebagai public/client-side key yang boleh dimasukkan ke sisi browser, dan tetap batasi izin serta domainnya. Konfigurasi pada repositori ini sengaja menggunakan nilai kosong sebagai placeholder.

**Tindakan keamanan:** kredensial s.id yang pernah tertanam pada versi terdahulu sudah dihapus dari versi ini. Cabut/rotasi token lama dari dashboard s.id sebelum menggunakan proyek lebih lanjut. Menghapusnya dari file terbaru tidak menghapusnya dari riwayat commit Git sebelumnya.

## Menjalankan dan menerbitkan

1. Unduh atau clone repositori.
2. Buka `index.html` untuk mencoba antarmuka.
3. Untuk fitur pemasangan dan mode offline, terbitkan melalui hosting HTTPS seperti GitHub Pages.
4. Setelah GitHub Pages aktif, buka alamat situs melalui Chrome/Edge dan gunakan tombol **Pasang**.
5. Service worker akan menyimpan shell aplikasi dan aset lokal. Pembuatan tautan tetap memerlukan internet.

Demo: https://aryaexeuyf.github.io/URL-SHORTNER/

## Ikon dan pratinjau berbagi

- Ikon aplikasi: `assets/icon-192.png` dan `assets/icon-512.png`.
- Ikon tab: `assets/tautin-mark.svg`.
- Gambar Open Graph: `assets/og-tautin.png`.
- Metadata Open Graph dan Twitter Card sudah disiapkan untuk alamat demo GitHub Pages. Platform sosial dapat menyimpan cache pratinjau; perubahan gambar tidak selalu langsung tampil.

## Data popularitas

Empat kartu “Sering dicari” memakai pangsa pencarian merek global yang dipublikasikan Brandwave untuk Oktober 2026: TinyURL, Bitly, Rebrandly, dan Cutt.ly. Angka ini adalah indikator minat pencarian merek dalam kelompok layanan yang dipantau, **bukan** statistik jumlah pengguna atau ukuran penggunaan oleh developer. Data pembanding tidak mencakup semua sepuluh layanan dengan metodologi yang sama.

Sumber: [Brandwave — URL shortener platforms](https://gobrandwave.com/demand/global-en/categories/url-shortener-platforms).

## Kontak dan dukungan

- **Pengembang:** APTech
- **GitHub:** https://github.com/aryaexeuyf
- **Repositori:** https://github.com/aryaexeuyf/URL-SHORTNER
- **Saweria:** https://saweria.co/OfficialG1
- **WhatsApp dukungan:** [Hubungi pengelola](https://wa.me/6281246679050)
- **Telegram:** tautan resmi Telegram pengelola belum dicantumkan.

## Lisensi

Kode proyek ini disediakan untuk pembelajaran dan pengembangan pribadi. Nama, merek, serta layanan pihak ketiga tetap menjadi milik masing-masing pemiliknya. Penggunaan setiap penyedia mengikuti ketentuan layanan dan kuota dari penyedia terkait.


### Catatan teknis Rebrandly

Dokumentasi Rebrandly terbaru mensyaratkan header `Workspace` untuk pembuatan tautan. Karena itu, konfigurasi `rbgy` memiliki tiga kolom: `token`, `workspaceId`, dan `domainId` (opsional bila menggunakan domain default). Respons `shortUrl` dari layanan kadang berupa teks domain/path tanpa awalan protokol; aplikasi menambahkan `https://` sebelum ditampilkan.
