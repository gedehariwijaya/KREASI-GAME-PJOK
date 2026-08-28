export type EducationLevel = 'SD' | 'SMP' | 'SMA' | 'SMK';

export type StudentEnergy = 'energi_tinggi' | 'energi_normal' | 'kurang_bersemangat' | 'sangat_aktif';

export type StudentAbility = 'pemula' | 'campuran' | 'menengah' | 'lanjutan';

export type LocationType = 'lapangan' | 'aula' | 'halaman_sekolah' | 'ruang_kelas' | 'indoor';

export type AreaCondition = 'luas' | 'sedang' | 'sempit';

export type DurationOption = '10' | '15' | '20' | '30' | '45' | '60';

export type GeneratorMode = 'cepat' | 'tujuan' | 'alat' | 'lapangan' | 'variasi';

export interface GameFormData {
  mode: GeneratorMode;
  jenjang: EducationLevel;
  faseKelas: string;
  materi: string;
  customMateri?: string;
  jumlahSiswa: number;
  kondisiEnergi: StudentEnergy;
  tingkatKemampuan: StudentAbility;
  lokasi: LocationType;
  kondisiArea: AreaCondition;
  durasi: DurationOption;
  alatTerpilih: string[];
  alatLainnya: string;
  tujuanPembelajaran: string;
  permainanAsal?: string; // Khusus mode variasi
}

export interface PesertaInfo {
  jumlah: string | number;
  kelompok: string;
  anggota: string;
  solusiGanjil?: string;
}

export interface DurasiDetail {
  persiapan: string;
  permainan: string;
  refleksi: string;
  total?: string;
}

export interface SistemPoinItem {
  aktivitas: string;
  poin: string | number;
}

export interface VariasiLevel {
  mudah: string;
  sedang: string;
  tantangan: string;
}

export interface KeamananInfo {
  status: 'Aman' | 'Perlu Penyesuaian';
  skorKeamanan?: number; // 1-100
  evaluasi?: {
    kepadatanSiswa: string;
    luasArea: string;
    risikoTabrakan: string;
    intensitasAktivitas: string;
    kesesuaianAlat: string;
    kesesuaianUsia: string;
  };
  catatan: string[];
}

export interface PJOKGame {
  id: string;
  createdAt: string;
  isFavorite?: boolean;
  inputSnapshot?: Partial<GameFormData>;
  
  namaPermainan: string;
  deskripsi: string;
  tujuan: string;
  kompetensi: string[];
  peserta: PesertaInfo;
  alat: string[];
  area: string;
  durasi: DurasiDetail;
  persiapan: string[];
  caraBermain: string[];
  aturan: string[];
  sistemPoin: SistemPoinItem[];
  variasi: VariasiLevel;
  penyesuaian: string[];
  keamanan: KeamananInfo;
  refleksi: string[];
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}
