import { EducationLevel, GeneratorMode, LocationType, AreaCondition, StudentEnergy, StudentAbility } from '../types';

export interface FaseOption {
  value: string;
  label: string;
  kelas: string;
}

export const FASE_BY_JENJANG: Record<EducationLevel, FaseOption[]> = {
  SD: [
    { value: 'Fase A (Kelas 1)', label: 'Fase A — Kelas 1 SD', kelas: 'Kelas 1' },
    { value: 'Fase A (Kelas 2)', label: 'Fase A — Kelas 2 SD', kelas: 'Kelas 2' },
    { value: 'Fase B (Kelas 3)', label: 'Fase B — Kelas 3 SD', kelas: 'Kelas 3' },
    { value: 'Fase B (Kelas 4)', label: 'Fase B — Kelas 4 SD', kelas: 'Kelas 4' },
    { value: 'Fase C (Kelas 5)', label: 'Fase C — Kelas 5 SD', kelas: 'Kelas 5' },
    { value: 'Fase C (Kelas 6)', label: 'Fase C — Kelas 6 SD', kelas: 'Kelas 6' },
  ],
  SMP: [
    { value: 'Fase D (Kelas 7)', label: 'Fase D — Kelas VII SMP', kelas: 'Kelas 7' },
    { value: 'Fase D (Kelas 8)', label: 'Fase D — Kelas VIII SMP', kelas: 'Kelas 8' },
    { value: 'Fase D (Kelas 9)', label: 'Fase D — Kelas IX SMP', kelas: 'Kelas 9' },
  ],
  SMA: [
    { value: 'Fase E (Kelas 10)', label: 'Fase E — Kelas X SMA', kelas: 'Kelas 10' },
    { value: 'Fase F (Kelas 11)', label: 'Fase F — Kelas XI SMA', kelas: 'Kelas 11' },
    { value: 'Fase F (Kelas 12)', label: 'Fase F — Kelas XII SMA', kelas: 'Kelas 12' },
  ],
  SMK: [
    { value: 'Fase E (Kelas 10)', label: 'Fase E — Kelas X SMK', kelas: 'Kelas 10' },
    { value: 'Fase F (Kelas 11)', label: 'Fase F — Kelas XI SMK', kelas: 'Kelas 11' },
    { value: 'Fase F (Kelas 12)', label: 'Fase F — Kelas XII SMK', kelas: 'Kelas 12' },
  ],
};

export const MATERI_PJOK_LIST = [
  'Permainan Invasi',
  'Sepak Bola',
  'Bola Basket',
  'Bola Voli',
  'Bulu Tangkis',
  'Softball / Kasti',
  'Atletik (Lari, Lompat, Lempar)',
  'Kebugaran Jasmani',
  'Senam Lantai & Irama',
  'Pencak Silat & Beladiri',
  'Permainan Tradisional & Rekreasi',
  'Kesehatan & Pola Hidup Sehat',
  'Aktivitas Lainnya',
];

export interface EquipmentOption {
  id: string;
  name: string;
  icon: string;
}

export const ALAT_OPTIONS: EquipmentOption[] = [
  { id: 'bola', name: 'Bola (Sepak/Voli/Basket/Kecil)', icon: '⚽' },
  { id: 'cone', name: 'Cone / Kerucut', icon: '🔺' },
  { id: 'hulahoop', name: 'Hulahoop / Simpai', icon: '⭕' },
  { id: 'tali', name: 'Tali / Skipping', icon: '🪢' },
  { id: 'marker', name: 'Marker / Garis Pembatas', icon: '🏃' },
  { id: 'matras', name: 'Matras Olahraga', icon: '🟩' },
  { id: 'target', name: 'Target / Gawang / Sasaran', icon: '🎯' },
  { id: 'peluit', name: 'Peluit / Stopwatch', icon: '📢' },
  { id: 'rompi', name: 'Rompi / Pita Penanda Tim', icon: '🎽' },
  { id: 'raket_pemukul', name: 'Raket / Tongkat Pemukul', icon: '🏓' },
];

export interface ModeConfig {
  id: GeneratorMode;
  name: string;
  icon: string;
  badge: string;
  description: string;
  promptFocus: string;
}

export const GENERATOR_MODES: ModeConfig[] = [
  {
    id: 'cepat',
    name: 'Game Cepat',
    icon: '⚡',
    badge: 'Paling Populer',
    description: 'Guru mengisi kebutuhan dasar dan AI langsung membuat permainan instan siap pakai.',
    promptFocus: 'Fokus pada kecepatan penerapan, instruksi ringkas, dan aktivitas aktif langsung.',
  },
  {
    id: 'tujuan',
    name: 'Berdasarkan Tujuan Pembelajaran',
    icon: '🎯',
    badge: 'Kurikulum Merdeka',
    description: 'AI merancang permainan spesifik yang selaras presisi dengan TP & Capaian Pembelajaran.',
    promptFocus: 'Fokus pada pencapaian Tujuan Pembelajaran, teknik gerak spesifik, dan rubrik asesmen.',
  },
  {
    id: 'alat',
    name: 'Berdasarkan Alat',
    icon: '🧰',
    badge: 'Fasilitas Terbatas',
    description: 'AI memaksimalkan peralatan yang tersedia di sekolah tanpa membebani fasilitas baru.',
    promptFocus: 'Fokus pada kreativitas pemanfaatan alat yang dipilih tanpa menambah alat baru.',
  },
  {
    id: 'lapangan',
    name: 'Berdasarkan Kondisi Lapangan',
    icon: '🏟',
    badge: 'Ruang Fleksibel',
    description: 'Menyesuaikan permainan untuk lapangan sempit, aula, kelas hujan, atau area terbatas.',
    promptFocus: 'Fokus pada adaptasi spasial, zonasi aman, dan pencegahan tabrakan di ruang tersebut.',
  },
  {
    id: 'variasi',
    name: 'Variasikan Permainan',
    icon: '🔄',
    badge: 'Inovasi Modifikasi',
    description: 'Modifikasi permainan konvensional (cth: Estafet Bola) menjadi lebih seru dan variatif.',
    promptFocus: 'Fokus pada modifikasi aturan, peran siswa, dan dinamika baru dari permainan asal.',
  },
];

export const ENERGY_OPTIONS: { id: StudentEnergy; label: string; icon: string; desc: string }[] = [
  { id: 'energi_tinggi', label: 'Energi Tinggi', icon: '⚡', desc: 'Siap untuk aktivitas dinamis dan eksplosif' },
  { id: 'energi_normal', label: 'Energi Normal', icon: '🙂', desc: 'Kondisi stabil untuk pembelajaran standar' },
  { id: 'kurang_bersemangat', label: 'Kurang Bersemangat', icon: '😴', desc: 'Butuh ice-breaking & game pemantik semangat' },
  { id: 'sangat_aktif', label: 'Sangat Aktif', icon: '🔥', desc: 'Perlu game berstruktur agar energi tersalurkan positif' },
];

export const ABILITY_OPTIONS: { id: StudentAbility; label: string; desc: string }[] = [
  { id: 'pemula', label: 'Pemula', desc: 'Fokus pengenalan pola gerak dasar dan kesenangan' },
  { id: 'campuran', label: 'Campuran (Heterogen)', desc: 'Diferensiasi peran & aturan inklusif' },
  { id: 'menengah', label: 'Menengah', desc: 'Penerapan kombinasi gerak & taktik dasar' },
  { id: 'lanjutan', label: 'Lanjutan', desc: 'Tantangan strategi, kecepatan, & akurasi tinggi' },
];

export const LOCATION_OPTIONS: { id: LocationType; label: string; icon: string }[] = [
  { id: 'lapangan', label: 'Lapangan Terbuka', icon: '🏟' },
  { id: 'aula', label: 'Aula / Hall Sekolah', icon: '🏛' },
  { id: 'halaman_sekolah', label: 'Halaman Sekolah', icon: '🌳' },
  { id: 'ruang_kelas', label: 'Ruang Kelas (Hujan / Indoor)', icon: '🏫' },
  { id: 'indoor', label: 'GOR / Indoor Sport Center', icon: '🏀' },
];

export const AREA_CONDITIONS: { id: AreaCondition; label: string; desc: string }[] = [
  { id: 'luas', label: 'Luas', desc: 'Bisa manuver lari penuh & banyak pos' },
  { id: 'sedang', label: 'Sedang', desc: 'Standar 1 lapangan voli/basket' },
  { id: 'sempit', label: 'Sempit / Terbatas', desc: 'Perlu rotasi pos & pembagian gelombang' },
];

export const DURATION_OPTIONS: { value: string; label: string; sub: string }[] = [
  { value: '10', label: '10 Menit', sub: 'Pemanasan / Ice Breaking' },
  { value: '15', label: '15 Menit', sub: 'Game Pengantar' },
  { value: '20', label: '20 Menit', sub: 'Aktivitas Inti Singkat' },
  { value: '30', label: '30 Menit', sub: 'Aktivitas Inti Standar' },
  { value: '45', label: '45 Menit', sub: 'Game Inti + Turnamen Kecil' },
  { value: '60', label: '60 Menit', sub: 'Sesi Pembelajaran Penuh' },
];

export const GOAL_SUGGESTIONS: Record<string, string[]> = {
  'Sepak Bola': [
    'Peserta didik mampu menerapkan variasi gerak spesifik passing dan stopping kaki bagian dalam secara berpasangan dan dinamis.',
    'Peserta didik dapat menunjukkan keterampilan menggiring bola (dribbling) melewati rintangan cone dengan kontrol bola yang baik.',
    'Peserta didik mampu mempraktikkan taktik kerja sama tim dalam permainan invasi sepak bola mini.',
  ],
  'Bola Basket': [
    'Peserta didik mampu menerapkan variasi gerak chest pass, bounce pass, dan overhead pass dalam situasi permainan aktif.',
    'Peserta didik dapat mempraktikkan keterampilan dribbling rendah dan tinggi dengan proteksi bola.',
    'Peserta didik mampu melakukan pivot dan shooting ke arah target sasaran secara percaya diri.',
  ],
  'Bola Voli': [
    'Peserta didik mampu menerapkan gerak dasar passing bawah secara akurat dan konsisten dalam kelompok.',
    'Peserta didik dapat mempraktikkan servis bawah/atas terarah menuju zona kosong lawan.',
    'Peserta didik mampu berkomunikasi dan bekerja sama menjaga bola agar tidak jatuh di area sendiri.',
  ],
  'Bulu Tangkis': [
    'Peserta didik mampu melakukan variasi pukulan servis pendek dan panjang dengan posisi kaki (footwork) yang tepat.',
    'Peserta didik mampu mempraktikkan pukulan lob dan drop shot dengan timing yang baik.',
  ],
  'Kebugaran Jasmani': [
    'Peserta didik mampu meningkatkan komponen kelincahan (agility) dan daya tahan kardiorespirasi melalui permainan sirkuit.',
    'Peserta didik dapat mengidentifikasi perubahan denyut nadi dan melatih kekuatan otot inti tubuh secara menyenangkan.',
  ],
  'Permainan Invasi': [
    'Peserta didik mampu merancang strategi penyerangan dan pertahanan ruang kosong secara kolaboratif.',
    'Peserta didik dapat menunjukkan sportivitas dan komunikasi aktif saat merebut dan mempertahankan objek sasaran.',
  ],
  'Permainan Tradisional & Rekreasi': [
    'Peserta didik mampu mempraktikkan nilai gotong royong, kejujuran, dan kelincahan gerak melalui modifikasi permainan tradisional.',
  ],
  'Atletik (Lari, Lompat, Lempar)': [
    'Peserta didik mampu melakukan koordinasi lari sprint dan estafet perpindahan tongkat/objek dengan tepat.',
    'Peserta didik mampu mempraktikkan tolakan lompat jauh dan pendaratan yang aman tanpa cedera.',
  ],
};
