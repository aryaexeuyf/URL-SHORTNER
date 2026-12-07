# Taut.in
### Semua kebutuhan tautan singkat, dalam satu tempat.

<p align="center">
  <img src="assets/og-tautin.svg" alt="Taut.in — Semua kebutuhan tautan singkat" width="100%">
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
| Bitly | Token; Group GUID disarankan; domain sesuai akun | Custom keyword mengikuti izin paket |
| TinyURL | Token akun TinyURL | Alias, mengikuti izin paket |
| Cutt.ly | Kunci akun Cutt.ly | Fitur alias mengikuti paket |
| Short.io | **Public key** dan domain | Path |
| Dub.co | Token Dub dan domain workspace | Key |
| Spoo.me | Bisa tanpa token; token opsional | Alias |

**Catatan:** rb.gy merupakan domain pendek yang berkaitan dengan Rebrandly; integrasi pengelolaan menggunakan layanan Rebrandly. Pemakaian domain tertentu bergantung pada domain yang tersedia dan terhubung ke akun Rebrandly.

## Konfigurasi layanan

Buka panel **Konfigurasi API** di area pembuat tautan, isi kredensial layanan yang dibutuhkan, lalu tekan **Simpan konfigurasi**. Pengaturan disimpan di penyimpanan lokal browser pada perangkat tersebut, tidak ditulis ke source repository.

- `s.id`: gunakan token Bearer dengan scope `links:write`.
- `v.gd` dan `is.gd`: dapat digunakan tanpa token.
- `rb.gy / Rebrandly`: isi API key dan Workspace ID; Domain ID bersifat opsional.
- `Bitly`: isi token; Group GUID disarankan. Custom keyword menggunakan endpoint Bitly khusus dan tetap mengikuti izin akun.
- `TinyURL`: token harus memiliki izin **Create TinyURL**; domain dapat disesuaikan bila akun memilikinya.
- `Cutt.ly`: isi API key; custom alias mengikuti paket dan kuota akun.
- `Short.io`: gunakan **Public API key** dan domain yang terhubung ke akun, bukan private key.
- `Dub.co`: isi API token dan domain workspace.
- `Spoo.me`: bisa digunakan secara anonim; API key opsional untuk batas pemakaian yang lebih tinggi.

Beberapa penyedia membatasi request langsung dari browser melalui kebijakan CORS. Jika browser menolak request, hal tersebut tidak bisa diperbaiki hanya dengan JavaScript sisi klien; diperlukan backend atau serverless proxy.

## Penting tentang keamanan

Konfigurasi browser menghindari penyimpanan token di source repository, tetapi nilai yang dimasukkan ke browser tetap dapat dibaca melalui browser/perangkat tersebut dan digunakan pada request API. Jangan memakai private key pada website publik. Short.io menyediakan public key khusus untuk client-side; tetap batasi izin dan domainnya. Untuk token privat, arsitektur yang paling aman adalah backend/serverless proxy dengan kredensial di environment variables.

**Tindakan keamanan:** beberapa kredensial pernah tertanam pada source publik versi sebelumnya. Cabut dan buat ulang semua token/API key yang pernah dimasukkan ke source lama, bukan hanya menghapusnya dari file terbaru. Riwayat commit Git lama masih bisa memuat nilai sebelumnya sampai riwayat tersebut dibersihkan, jadi rotasi token tetap wajib.

## Menjalankan dan menerbitkan

1. Unduh atau clone repositori.
2. Buka `index.html` untuk mencoba antarmuka.
3. Untuk fitur pemasangan dan mode offline, terbitkan melalui hosting HTTPS seperti GitHub Pages.
4. Setelah GitHub Pages aktif, buka alamat situs melalui Chrome/Edge dan gunakan tombol **Pasang**.
5. Service worker akan menyimpan shell aplikasi dan aset lokal. Pembuatan tautan tetap memerlukan internet.

Demo: https://aryaexeuyf.github.io/URL-SHORTNER/

## Ikon dan pratinjau berbagi

- Ikon aplikasi: `assets/tautin-mark.svg` (SVG skalabel).
- Ikon tab: `assets/tautin-mark.svg`.
- Gambar Open Graph: `assets/og-tautin.svg`.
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
