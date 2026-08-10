# ⛩ Portofolio Bertema Jepang (Anime Style)

Website portofolio siap pakai dengan tema Jepang dan animasi anime:
- 🌸 **Sakura berguguran** (animasi canvas)
- ✍️ **Efek mengetik** (typing effect)
- 🎬 **Reveal on scroll** & progress bar skill
- ⛩ Desain torii gate, matahari merah, dan kanji
- 📱 Responsive (mobile friendly)

## Cara Menjalankan di VSCode

1. Buka folder ini di VSCode.
2. Klik kanan `index.html` → **Open with Live Server**.
   (Pasang ekstensi **Live Server** jika belum ada: tab Extensions → cari "Live Server" → Install.)
3. Selesai! Website terbuka otomatis di browser.

> Alternatif: cukup klik dua kali file `index.html`.

## Cara Kustomisasi (Ganti Nama & Data)

Buka `index.html`, lalu cari dan ganti:

| Yang dicari           | Ganti dengan                     |
| --------------------- | -------------------------------- |
| `Nama_Kamu` (logo)    | Nama kamu                        |
| `Nama Kamu` (semua)   | Nama lengkap kamu                |
| `emailkamu@gmail.com` | Email kamu                       |
| `namakamu`            | Username GitHub/LinkedIn/Instagram |
| `Kota, Indonesia`     | Kota tempat tinggalmu            |
| Teks "Minna no Nihongo Bab 1", "Bento Store", dll. | Judul proyek milikmu |
| Link `href="#"` pada proyek/daftar | Ganti dengan link asli proyekmu |

### Ubah teks yang mengetik (typing effect)
Buka `script.js`, cari `const phrases = [...]` lalu tambahkan/ubah kalimat sesuai keinginan.

### Ubah warna tema
Buka `style.css` bagian `:root`:
- `--vermilion` → warna utama (merah Jepang)
- `--sakura` / `--sakura-deep` → warna pink sakura
- `--ink` → warna gelap

## Struktur File
```
portofolio-jepang/
├── index.html            → halaman utama portofolio
├── minna-no-nihongo.html → halaman "Minna no Nihongo Bab 1–5"
├── anime-list.html       → halaman "Anime List" (ala MyAnimeList)
├── style.css             → tampilan & animasi (dipakai semua halaman)
├── script.js             → logika animasi & tab bab (dipakai semua halaman)
└── README.md             → panduan ini
```

Website ini adalah **satu website dengan beberapa halaman**. Semua halaman memakai
`style.css` dan `script.js`, dan navbar di setiap halaman saling terhubung:

| Menu navbar | Halaman tujuan              |
| ----------- | --------------------------- |
| Beranda / Tentang / Keahlian / Album / Kontak | section di `index.html` |
|       | `minna-no-nihongo.html`     |
| アニメ      | `anime-list.html`           |

## Minna no Nihongo Bab 1–5

Halaman ini memakai **tab bab** (第1課–第5課) yang menempel di atas saat di-scroll.
Tiap bab berisi materi lengkap:
- 📖 **Pola Kalimat** — 4 pola dengan penjelasan struktur
- 🗣 **Kosakata** — 9 kata lengkap dengan **kanji + hiragana + romaji + arti**
- 💬 **会話 Contoh Percakapan** — percakapan singkat dengan terjemahan

| Bab | Topik                    |
| --- | ------------------------ |
| 1   | わたしは 〜です (perkenalan & profesi) |
| 2   | これは ほんです (benda & kepemilikan) |
| 3   | トイレは どこですか (lokasi)          |
| 4   | いま 7じです (waktu & jam)           |
| 5   | がっこうへ いきます (pergi & datang)  |

### Ganti / tambah kosakata
Buka `minna-no-nihongo.html`, cari `<div class="vocab-grid">` pada bab yang ingin
diubah, lalu salin-tempel blok berikut:
```html
<div class="vocab-card">
  <p class="vocab-kanji">漢</p>
  <p class="vocab-jp">かんじ</p>
  <p class="vocab-roma">kanji</p>
  <p class="vocab-id">Arti</p>
</div>
```

## Anime List (ala MyAnimeList)

Halaman `anime-list.html` menampilkan katalog anime berupa tabel (peringkat, judul,
tipe, episode, skor, status) dengan:
- 🔍 **Pencarian** — ketik judul anime (bahasa Indonesia/Inggris/Jepang)
- 🗂 **Filter status** — Semua / Nonton / Selesai / Rencana
- ⭐ **Skor berwarna** sesuai nilai

### Ganti daftar anime
Buka `anime-list.html`, cari array `animeData`, lalu tambah/ubah baris dengan
format berikut:
```js
{ title: "Judul Anime", kanji: "カタカナ・漢字", emoji: "🎌", color: "#e63946", type: "TV", episodes: 24, score: 8.5, status: "Completed" },
```
Status yang dipakai: `Watching` (Nonton), `Completed` (Selesai), `Plan to Watch` (Rencana).

一期一会 — Selamat berkarya! 🎌
