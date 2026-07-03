// Seluruh data pada aplikasi ini bersumber dari array statis (hardcode),
// sesuai ketentuan tugas (tidak ada fetch ke API / database).

export const semesterInfo = {
  label: 'Semester Ganjil 2025/2026',
};

// Ikon + warna aksen per mata kuliah — dipakai supaya tiap kartu terasa
// "milik" mata kuliahnya sendiri, bukan sekadar list generik.
export const matkulStyle = (nama) => {
  const map = {
    'Pemrograman Mobile': { icon: 'phone-portrait-outline', color: '#4C5FD5' },
    'Basis Data Lanjut': { icon: 'server-outline', color: '#12A594' },
    'Kecerdasan Buatan': { icon: 'hardware-chip-outline', color: '#F5A623' },
    'Jaringan Komputer': { icon: 'wifi-outline', color: '#7C5CFC' },
    'Rekayasa Perangkat Lunak': { icon: 'construct-outline', color: '#2E9E68' },
  };
  return map[nama] || { icon: 'book-outline', color: '#232C6B' };
};

// ---------------------------------------------------------------------------
// A. Data Mata Kuliah — dipakai di RingkasanScreen (.map())
// ---------------------------------------------------------------------------
export const mataKuliah = [
  {
    id: 'MK-01',
    kode: 'IF-401',
    nama: 'Pemrograman Mobile',
    sks: 3,
    dosen: 'Dr. Ahmad Fauzi',
  },
  {
    id: 'MK-02',
    kode: 'IF-312',
    nama: 'Basis Data Lanjut',
    sks: 3,
    dosen: 'Dr. Sari Dewi',
  },
  {
    id: 'MK-03',
    kode: 'IF-405',
    nama: 'Kecerdasan Buatan',
    sks: 3,
    dosen: 'Dr. Rizal Hakim',
  },
  {
    id: 'MK-04',
    kode: 'IF-308',
    nama: 'Jaringan Komputer',
    sks: 2,
    dosen: 'Dr. Putri Indah',
  },
  {
    id: 'MK-05',
    kode: 'IF-402',
    nama: 'Rekayasa Perangkat Lunak',
    sks: 3,
    dosen: 'Dr. Hendra Putra',
  },
];

// ---------------------------------------------------------------------------
// B. Data Pertemuan — dipakai di PertemuanScreen (FlatList), minimal 10 item
// ---------------------------------------------------------------------------
export const pertemuan = [
  { id: 'PT-01', matkul: 'Pemrograman Mobile', pertemuanKe: 1, topik: 'Pengenalan React Native', tanggal: '4 Sep 2025' },
  { id: 'PT-02', matkul: 'Basis Data Lanjut', pertemuanKe: 1, topik: 'Review SQL Dasar', tanggal: '5 Sep 2025' },
  { id: 'PT-03', matkul: 'Kecerdasan Buatan', pertemuanKe: 1, topik: 'Intro AI & Machine Learning', tanggal: '6 Sep 2025' },
  { id: 'PT-04', matkul: 'Pemrograman Mobile', pertemuanKe: 2, topik: 'Komponen & Props', tanggal: '11 Sep 2025' },
  { id: 'PT-05', matkul: 'Jaringan Komputer', pertemuanKe: 1, topik: 'Konsep Dasar Jaringan & OSI Layer', tanggal: '12 Sep 2025' },
  { id: 'PT-06', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 1, topik: 'Pengantar SDLC & Agile', tanggal: '13 Sep 2025' },
  { id: 'PT-07', matkul: 'Basis Data Lanjut', pertemuanKe: 2, topik: 'Normalisasi Database', tanggal: '19 Sep 2025' },
  { id: 'PT-08', matkul: 'Pemrograman Mobile', pertemuanKe: 3, topik: 'State & Lifecycle', tanggal: '18 Sep 2025' },
  { id: 'PT-09', matkul: 'Kecerdasan Buatan', pertemuanKe: 2, topik: 'Algoritma Searching (BFS & DFS)', tanggal: '20 Sep 2025' },
  { id: 'PT-10', matkul: 'Jaringan Komputer', pertemuanKe: 2, topik: 'Subnetting & IP Addressing', tanggal: '19 Sep 2025' },
  { id: 'PT-11', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 2, topik: 'Requirement Elicitation', tanggal: '20 Sep 2025' },
  { id: 'PT-12', matkul: 'Pemrograman Mobile', pertemuanKe: 4, topik: 'Handling Lists & FlatList', tanggal: '25 Sep 2025' },
  { id: 'PT-13', matkul: 'Basis Data Lanjut', pertemuanKe: 3, topik: 'Query Kompleks & Join Bertingkat', tanggal: '26 Sep 2025' },
  { id: 'PT-14', matkul: 'Kecerdasan Buatan', pertemuanKe: 3, topik: 'Machine Learning Supervised', tanggal: '27 Sep 2025' },
  { id: 'PT-15', matkul: 'Jaringan Komputer', pertemuanKe: 3, topik: 'Routing Statis & Dinamis', tanggal: '26 Sep 2025' },
  { id: 'PT-16', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 3, topik: 'UML & Use Case Diagram', tanggal: '27 Sep 2025' },
  { id: 'PT-17', matkul: 'Pemrograman Mobile', pertemuanKe: 5, topik: 'Navigasi Antar Halaman', tanggal: '2 Okt 2025' },
  { id: 'PT-18', matkul: 'Basis Data Lanjut', pertemuanKe: 4, topik: 'Indexing & Optimasi Query', tanggal: '3 Okt 2025' },
  { id: 'PT-19', matkul: 'Kecerdasan Buatan', pertemuanKe: 4, topik: 'Neural Network Dasar', tanggal: '4 Okt 2025' },
  { id: 'PT-20', matkul: 'Jaringan Komputer', pertemuanKe: 4, topik: 'Keamanan Jaringan Dasar', tanggal: '3 Okt 2025' },
];

// ---------------------------------------------------------------------------
// C. Data Jadwal Mingguan — dipakai di JadwalScreen (SectionList),
//    dikelompokkan per hari.
// ---------------------------------------------------------------------------
export const jadwalMingguan = [
  {
    title: 'Senin',
    data: [
      { id: 'JD-01', matkul: 'Pemrograman Mobile', ruang: 'Ruang A201', jamMulai: '08.00', jamSelesai: '10.30' },
      { id: 'JD-02', matkul: 'Kecerdasan Buatan', ruang: 'Ruang B102', jamMulai: '13.00', jamSelesai: '15.30' },
    ],
  },
  {
    title: 'Selasa',
    data: [
      { id: 'JD-03', matkul: 'Basis Data Lanjut', ruang: 'Ruang C301', jamMulai: '09.00', jamSelesai: '11.30' },
      { id: 'JD-04', matkul: 'Jaringan Komputer', ruang: 'Lab Jaringan', jamMulai: '13.00', jamSelesai: '14.40' },
    ],
  },
  {
    title: 'Rabu',
    data: [
      { id: 'JD-05', matkul: 'Rekayasa Perangkat Lunak', ruang: 'Ruang A301', jamMulai: '10.00', jamSelesai: '12.30' },
    ],
  },
];
