# Al-in One Web URL Shortener

Aplikasi short URL s.id kanthi UI futuristik, responsif, tema dinamis, auto-correction URL, custom alias, copy/share, suara tombol, lan riwayat lokal.

## Keamanan API key

API key **ora dilebokake ing `index.html`**. Browser mung nelpon `/api/shorten`; `server.mjs` sing nerusake request menyang API s.id nganggo `SID_API_KEY` saka environment. Iki supaya key ora katon ing View Source, DevTools, utawa file frontend.

Key sing tau dikirim ing chat wis dianggep terekspos. Revoke/rotate key kuwi ing dashboard s.id, banjur gunakake key anyar ing `.env` lokal. Aja upload `.env` menyang GitHub.

## Cara jalanake (butuh Node.js 20+)

1. Salin `.env.example` dadi `.env`.
2. Bukak `.env`, isi `SID_API_KEY` nganggo key anyar saka s.id.
3. Jalanake:

   ```bash
   node --env-file=.env server.mjs
   ```

4. Bukak `http://localhost:8787`.

Ora ana dependency npm tambahan. Kanggo hosting publik, deploy backend `server.mjs` ing server/platform sing ndhukung Node.js lan set `SID_API_KEY` minangka environment secret ing dashboard hosting. Aja host `index.html` statis wae ing GitHub Pages amarga endpoint `/api/shorten` mbutuhake backend.

## API sing digunakake

- Base URL: `https://api.s.id/v2`
- Create link: `POST /links`
- Header: `Authorization: Bearer <API_KEY>`
- JSON: `{ "long_url": "https://example.com", "custom_slug": "opsional" }`

Dokumentasi resmi:
- https://home.s.id/gl/en/developers/api-reference
- https://home.s.id/gl/en/developers/authentication

## Fitur

- Layout desktop loro kolom; layout Android/mobile luwih ringkes lan tombol/input luwih gedhe.
- Deteksi Android / touch / desktop lan label antarmuka otomatis.
- Tema dark/light disimpen ing `localStorage`.
- Normalisasi URL: trim, ndandani variasi umum protokol salah ketik, lan nambah `https://` yen skema ora ana. URL sing ora valid ora dikirim menyang API.
- Custom alias opsional kanthi validasi karakter.
- Copy, Web Share API, lan fallback clipboard.
- Riwayat maksimal 10 item disimpen lokal ing piranti pangguna.
- Suara tombol opsional (bisa dipateni) nggunakake Web Audio API.
- Ngrungokake `prefers-reduced-motion`.

Cathetan: aplikasi ora bisa dites nggawe short link nyata tanpa API key anyar sing aktif lan disetel ing server.
