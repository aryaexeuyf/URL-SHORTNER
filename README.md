# Al-in One Web URL Shortener

Versi **single-file HTML**. Ora mbutuhake Node.js, server, `.env`, utawa proses build.

## Cara nganggo

1. Bukak `index.html` nganggo editor teks.
2. Goleki `SID_API_KEY` ing bagian JavaScript.
3. Ganti `TEMPEL_API_KEY_KAMU_DI_SINI` nganggo API key s.id-mu.
4. Simpen file lan bukak `index.html` ing browser.

API endpoint: `POST https://api.s.id/v2/links`
Header: `Authorization: Bearer API_KEY`
Body: `{ "long_url": "https://example.com", "custom_slug": "alias" }` (custom_slug opsional).
API key mbutuhake scope `links:write`.

**PÈNGET KEAMANAN:** amarga iki HTML statis, API key sing ditempel ing file bisa diwaca sapa wae sing bisa ngakses file utawa situs publik. Aja upload file sing wis ngemot key menyang GitHub Pages utawa situs publik. Gunakake key khusus kanthi izin minimal, lan revoke yen bocor. Kanggo situs publik, backend proxy luwih aman, nanging ora dibutuhake kanggo versi iki.

Yen browser nuduhake kesalahan CORS / `Failed to fetch`, browser ora bisa nelpon endpoint langsung saka origin kasebut. Iki kudu diijini dening s.id; owah-owahan ing HTML wae ora bisa ngatasi aturan CORS API.

Dokumentasi resmi: https://home.s.id/gl/en/developers/api-reference
