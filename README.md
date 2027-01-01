# Silent School

Game horror first-person found-footage untuk telefon, tablet dan komputer. Dibina dengan HTML, JavaScript dan Three.js dalam satu fail (`index.html`).

## Mainkan
- **Terus dalam pelayar:** buka `index.html` dalam pelayar moden (Chrome, Edge, Firefox, Safari).
- **Dalam talian (GitHub Pages):** lihat langkah di bawah.

Game memerlukan sambungan internet pada kali pertama kerana Three.js dimuat dari CDN (cdnjs.cloudflare.com).

## Kawalan
- **Komputer:** WASD / anak panah untuk bergerak, tetikus untuk melihat, `E` atau klik ACTION untuk berinteraksi.
- **Telefon / tablet:** joystick kiri untuk bergerak, sentuh dan seret skrin untuk melihat, butang ACTION, LIGHT dan RUN di kanan.
- Tekan ikon home di sudut kanan atas dalam permainan untuk jeda.

## Struktur
```
index.html          # struktur HTML, memuat semua skrip dan gaya
style.css           # semua gaya (termasuk fon disematkan)
audio-menu.js       # audio antara muka menu (lagu menu pengguna) dan fungsi $
audio-game.js       # audio permainan: SFX, spatial audio (HRTF), bunyi ambien
models/             # SUMBER model watak (JSON)
  player.json       #   model pemain
  folk.json         #   Joe & Maryana (adegan keluar)
models-data.js      # dijana automatik daripada models/*.json
models.js           # pembina model dari spesifikasi JSON + data skin
game.js             # logik permainan, bilik, barang, UI, dan loop utama
tools/build_models.py   # jana semula models-data.js selepas edit JSON
README.md
```

Cara edit model: ubah fail dalam `models/`, kemudian jalankan `python3 tools/build_models.py`. Susunan skrip dalam `index.html` penting: `audio-menu.js` dimuat dahulu kerana ia mentakrifkan `$`, dan `models-data.js` mesti dimuat sebelum `models.js`.

## Menerbitkan ke GitHub Pages
1. Buat repo baharu di GitHub (contoh: `silent-school`).
2. Muat naik semua fail (`index.html`, `style.css`, `audio-menu.js`, `audio-game.js`, `models.js`, `game.js`, `README.md`) ke repo, atau jalankan arahan git di bawah.
3. Pergi ke **Settings → Pages**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Laman akan wujud di `https://<username>.github.io/silent-school/`.

## Arahan git
```bash
git init -b main
git add -A
git commit -m "Silent School v4"
git remote add origin https://github.com/<username>/silent-school.git
git push -u origin main
```

## Data simpanan
Cit, skin, profil dan kemajuan misi disimpan dalam `localStorage` pelayar pemain. Data tidak dihantar ke mana-mana pelayan.
