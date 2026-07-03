# Jadwal Kuliah — Tugas Praktikum Pemrograman Mobile

Aplikasi **Sistem Jadwal Kuliah** dibangun dengan React Native (Expo SDK 54), menampilkan data
statis (hardcode) menggunakan tiga teknik rendering list: `.map()`, `FlatList`, dan `SectionList`,
sesuai ketentuan tugas "Handling Lists & Data Rendering".

## Struktur Halaman

| Tab | Teknik | Fungsi |
|---|---|---|
| **Ringkasan** | `.map()` | Ringkasan seluruh mata kuliah semester ini (nama, kode, SKS, dosen) |
| **Pertemuan** | `FlatList` | Daftar 20 pertemuan dari semua mata kuliah, lengkap dengan `keyExtractor`, `ItemSeparatorComponent`, `ListHeaderComponent`, dan `ListEmptyComponent` |
| **Jadwal** | `SectionList` | Jadwal mingguan dikelompokkan per hari (Senin–Rabu), header seksi berwarna berbeda untuk tiap hari |

Seluruh data ada di satu file: `src/data/scheduleData.js` (array statis, tidak ada fetch API).

## Menjalankan Project

### 1. Install dependencies
```bash
npm install
```

### 2. Jalankan lewat Expo Go (HP)
```bash
npx expo start
```
Lalu scan QR code yang muncul di terminal menggunakan aplikasi **Expo Go** di HP kamu
(pastikan HP dan laptop terhubung ke WiFi yang sama). Jika QR sulit terbaca, tekan `s` di
terminal untuk switch ke Expo Go / development build, atau gunakan opsi tunnel jika beda jaringan:
```bash
npx expo start --tunnel
```

### 3. Jalankan lewat Web / localhost
```bash
npx expo start --web
```
Otomatis terbuka di `http://localhost:8081` (atau port yang ditampilkan di terminal).

> Project ini sudah dites build untuk web, iOS, dan Android bundle — semuanya berhasil tanpa error.

## Tech Stack

- Expo SDK 54 (`react-native` 0.81, `react` 19.1)
- `@react-navigation/native` + `@react-navigation/bottom-tabs` — navigasi 3 tab
- `@expo-google-fonts/plus-jakarta-sans` & `@expo-google-fonts/inter` — tipografi
- `@expo/vector-icons` (Ionicons)

## Struktur Folder

```
App.js                        # entry: load font + bottom tab navigator
src/
  data/scheduleData.js        # semua data statis (matkul, pertemuan, jadwal)
  theme/theme.js               # design tokens (warna, font, spacing, shadow)
  components/                  # ScreenHeader, Pill, EmptyState (reusable)
  screens/
    RingkasanScreen.js         # .map()
    PertemuanScreen.js         # FlatList
    JadwalScreen.js            # SectionList
```

## Push ke GitHub (untuk pengumpulan)

```bash
git init
git add .
git commit -m "Tugas Praktikum: Handling Lists & Data Rendering"
git branch -M main
git remote add origin https://github.com/<username>/<nama-repo>.git
git push -u origin main
```
