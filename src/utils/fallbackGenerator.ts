import { GameFormData, PJOKGame } from '../types';

export function generateFallbackGame(data: GameFormData, adaptationType?: 'more_challenging' | 'easier' | 'new_variation'): PJOKGame {
  const {
    jenjang,
    faseKelas,
    materi,
    customMateri,
    jumlahSiswa,
    kondisiEnergi,
    tingkatKemampuan,
    lokasi,
    kondisiArea,
    durasi,
    alatTerpilih,
    alatLainnya,
    tujuanPembelajaran,
    permainanAsal,
    mode,
  } = data;

  const activeMateri = materi === 'Aktivitas Lainnya' && customMateri ? customMateri : materi;
  const numStudents = Number(jumlahSiswa) || 32;

  // Hitung pembagian kelompok yang ideal
  let numGroups = 4;
  if (numStudents <= 15) numGroups = 2;
  else if (numStudents <= 24) numGroups = 3;
  else if (numStudents <= 36) numGroups = 4;
  else if (numStudents <= 48) numGroups = 6;
  else numGroups = 8;

  const membersPerGroup = Math.floor(numStudents / numGroups);
  const remainder = numStudents % numGroups;
  const solusiGanjil =
    remainder > 0
      ? `${remainder} kelompok akan memiliki ${membersPerGroup + 1} anggota (dapat berotasi sebagai kapten/pencatat skor/wasit mini).`
      : `Setiap kelompok memiliki jumlah anggota yang sama persis (${membersPerGroup} siswa).`;

  // Daftar alat yang tersedia
  const equipmentList = [...alatTerpilih];
  if (alatLainnya && alatLainnya.trim()) {
    equipmentList.push(alatLainnya.trim());
  }
  if (equipmentList.length === 0) {
    equipmentList.push('Garis pembatas alami / kapur', 'Peluit guru');
  }

  // Menentukan nama & konsep permainan berbasis materi
  let namaGame = '';
  let deskripsiGame = '';
  let caraBermainSteps: string[] = [];
  let poinSystem = [
    { aktivitas: 'Menyelesaikan misi estafet/teknik dengan tepat', poin: 10 },
    { aktivitas: 'Menunjukkan kerja sama dan komunikasi tim yang positif', poin: 5 },
    { aktivitas: 'Sportivitas dan kepatuhan pada aturan main', poin: 5 },
  ];

  if (mode === 'variasi' && permainanAsal) {
    namaGame = `Revolusi ${permainanAsal}: Taktik Zona Berputar`;
    deskripsiGame = `Modifikasi kreatif dari permainan "${permainanAsal}" yang mengintegrasikan tantangan taktik baru, rotasi peran siswa, dan pemanfaatan ruang ${kondisiArea}.`;
  } else if (activeMateri.includes('Basket')) {
    namaGame = 'Oper Cepat Benteng Lingkaran (Basket Ring Shield)';
    deskripsiGame = 'Permainan invasi berbasis passing & dribbling cepat di mana tim penyerang harus menembus formasi penjaga untuk mengalirkan bola ke zona sasaran.';
  } else if (activeMateri.includes('Sepak Bola') || activeMateri.includes('Invasi')) {
    namaGame = 'Misi Gerilya Taktik Zona (Invasi Cerdas)';
    deskripsiGame = 'Permainan aktif berbasis kontrol bola dan pergerakan tanpa bola untuk menaklukkan zona sasaran lawan dengan koordinasi passing cepat.';
  } else if (activeMateri.includes('Voli')) {
    namaGame = 'Benteng Voli Pantul Berantai (Rally Shield)';
    deskripsiGame = 'Permainan kooperatif dan kompetitif menjaga bola voli tetap melambung melewati target area dengan passing bawah dan komunikasi aktif.';
  } else if (activeMateri.includes('Bulu Tangkis')) {
    namaGame = 'Raja Lapangan Footwork & Shuttle Run';
    deskripsiGame = 'Permainan kelincahan gerak kaki dan akurasi penempatan shuttlecock pada sasaran cone bernilai poin.';
  } else if (activeMateri.includes('Kebugaran')) {
    namaGame = 'Sirkuit Petualangan Bintang (Fitness Star Quest)';
    deskripsiGame = 'Permainan pos kebugaran bertingkat yang melatih kelincahan, daya tahan kardio, dan kekuatan otot melalui misi estafet beregu.';
  } else if (activeMateri.includes('Atletik')) {
    namaGame = 'Estafet Misi Kilat & Zona Tantangan';
    deskripsiGame = 'Permainan koordinasi lari cepat, lompat rintangan aman, dan akurasi lempar target dalam formasi tim dinamis.';
  } else {
    namaGame = `Arena Kolaboratif PJOK: ${activeMateri}`;
    deskripsiGame = `Permainan edukatif aktif yang dirancang untuk mengasah keterampilan gerak dasar dan nilai sportivitas materi ${activeMateri}.`;
  }

  if (adaptationType === 'more_challenging') {
    namaGame = `🔥 [Level Pro] ${namaGame}`;
    deskripsiGame += ' (Versi Tantangan Lanjutan: batas waktu diperketat, pertahanan lebih aktif, dan kombinasi gerak kompleks).';
  } else if (adaptationType === 'easier') {
    namaGame = `🙂 [Level Ramah] ${namaGame}`;
    deskripsiGame += ' (Versi Sederhana: area diperluas, kontak diminimalkan, dan fokus pada penguasaan pola gerak dasar).';
  }

  // Hitung durasi
  const durasiNum = parseInt(durasi) || 30;
  const durasiPersiapan = Math.max(3, Math.round(durasiNum * 0.15));
  const durasiRefleksi = Math.max(3, Math.round(durasiNum * 0.15));
  const durasiPermainan = durasiNum - durasiPersiapan - durasiRefleksi;

  // Buat langkah bermain
  caraBermainSteps = [
    `Guru mengumpulkan seluruh ${numStudents} siswa, melakukan pemanasan terarah (${durasiPersiapan} menit), dan membagi siswa menjadi ${numGroups} kelompok setara.`,
    `Setiap kelompok menempati pos/zona awal yang telah dibatasi dengan ${equipmentList[0] || 'cone'}.`,
    `Pada aba-aba peluit pertama, pemain pertama dari setiap tim memulai gerakan dengan mempraktikkan keterampilan gerak ${activeMateri}.`,
    `Pemain harus menyelesaikan rintangan menuju zona tengah, melakukan interaksi operan/misi dengan rekan satu kelompok, lalu kembali melakukan tos tangan kepada pemain berikutnya.`,
    `Kelompok yang paling konsisten menerapkan teknik yang benar dan saling menyemangati memperoleh akumulasi poin tertinggi.`,
    `Di akhir sesi, seluruh kelompok berkumpul untuk pendinginan dan refleksi pembelajaran (${durasiRefleksi} menit).`,
  ];

  // Evaluasi Keamanan
  const isHighDensity = numStudents > 36 && kondisiArea === 'sempit';
  const safetyStatus = isHighDensity ? 'Perlu Penyesuaian' : 'Aman';
  const safetyNotes = [
    'Pastikan jarak antar kelompok minimal 2-3 meter untuk menghindari tabrakan saat berlari cepat.',
    'Periksa permukaan lantai/lapangan agar bebas dari kerikil tajam, genangan air, atau benda berbahaya.',
    `Untuk kondisi ${kondisiArea} dengan ${numStudents} siswa, gunakan sistem giliran/gelombang teratur agar tidak terjadi penumpukan pemain di satu titik.`,
    'Guru selalu memegang peluit sebagai sinyal kontrol keselamatan darurat.',
  ];
  if (isHighDensity) {
    safetyNotes.unshift('⚠️ Kepadatan siswa relatif tinggi di area sempit. Disarankan membagi permainan menjadi 2 gelombang (bergantian bermain & mengamati/menjadi wasit).');
  }

  const finalTP = tujuanPembelajaran && tujuanPembelajaran.trim()
    ? tujuanPembelajaran.trim()
    : `Peserta didik mampu menerapkan keterampilan gerak fundamental dan kerja sama tim dalam materi ${activeMateri} pada jenjang ${jenjang} (${faseKelas}).`;

  return {
    id: 'game_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
    createdAt: new Date().toISOString(),
    isFavorite: false,
    inputSnapshot: { ...data },
    namaPermainan: namaGame,
    deskripsi: deskripsiGame,
    tujuan: finalTP,
    kompetensi: [
      'Keterampilan Motorik & Koordinasi Gerak',
      'Kerja Sama Tim & Kolaborasi Sosial',
      'Pengambilan Keputusan & Taktik Ruang',
      'Komunikasi Positif & Sportivitas',
      'Kebugaran Jasmani & Ketahanan Fisik',
    ],
    peserta: {
      jumlah: `${numStudents} Siswa`,
      kelompok: `${numGroups} Kelompok`,
      anggota: `${membersPerGroup} - ${membersPerGroup + (remainder > 0 ? 1 : 0)} Siswa per kelompok`,
      solusiGanjil: solusiGanjil,
    },
    alat: equipmentList,
    area: `${lokasi.toUpperCase()} (${kondisiArea.toUpperCase()}) — Dibagi menjadi ${numGroups} zona pos aman dengan jalur rotasi searah jarum jam.`,
    durasi: {
      persiapan: `${durasiPersiapan} Menit (Apersepsi & Pemanasan Dinamis)`,
      permainan: `${durasiPermainan} Menit (Permainan Inti & Variasi)`,
      refleksi: `${durasiRefleksi} Menit (Pendinginan & Refleksi Guru-Siswa)`,
      total: `${durasiNum} Menit`,
    },
    persiapan: [
      `Siapkan area ${lokasi} dengan memasang batas menggunakan ${equipmentList[0] || 'cone'}.`,
      'Periksa kesiapan fisik siswa dan tanyakan jika ada yang sedang kurang sehat.',
      'Jelaskan tujuan permainan, aturan keselamatan, dan sistem poin secara singkat dan antusias.',
      'Lakukan pemanasan peregangan otot dinamis yang relevan dengan gerak utama permainan.',
    ],
    caraBermain: caraBermainSteps,
    aturan: [
      'Semua peserta wajib menghormati rekan satu tim dan tim lawan (no blaming).',
      'Dilarang melakukan dorongan atau kontak fisik kasar yang membahayakan.',
      'Peralatan permainan hanya boleh digunakan sesuai fungsi instruksi guru.',
      'Siswa yang belum gilirannya wajib berada di balik garis tunggu sambil memberikan semangat.',
    ],
    sistemPoin: poinSystem,
    variasi: {
      mudah: '🟢 Level Mudah: Jarak antar pos diperpendek, batas waktu ditiadakan, dan diperbolehkan berhenti sejenak sebelum mengoper bola/objek.',
      sedang: '🟡 Level Sedang: Jarak standar dengan rintangan cone zigzag dan kewajiban minimal 3 operan sebelum mencapai target.',
      tantangan: '🔴 Level Tantangan: Ditambahkan pemain defender bayangan pasif/aktif, batas waktu 10 detik per misi, dan rotasi posisi lebih cepat.',
    },
    penyesuaian: [
      `Jika jumlah siswa bertambah (> ${numStudents}): Tambahkan pos pengamat yang bertugas mencatat sportivitas dan memutar giliran lebih cepat.`,
      `Jika lapangan lebih sempit: Ubah formasi dari lari memanjang menjadi formasi melingkar atau pos stasioner.`,
      `Jika alat terbatas: Gunakan satu set alat secara bergantian dengan sistem estafet time-trial.`,
      `Untuk siswa dengan kemampuan berbeda: Berikan opsi jarak lempar/lari yang fleksibel agar setiap anak merasakan keberhasilan.`,
    ],
    keamanan: {
      status: safetyStatus,
      skorKeamanan: isHighDensity ? 78 : 95,
      evaluasi: {
        kepadatanSiswa: isHighDensity ? 'Cukup Padat (Perlu Gelombang)' : 'Ideal & Proporsional',
        luasArea: `Kondisi Area: ${kondisiArea}`,
        risikoTabrakan: 'Rendah - Sedang (Terkontrol dengan Zonasi Pos)',
        intensitasAktivitas: kondisiEnergi === 'kurang_bersemangat' ? 'Sedang Terarah' : 'Tinggi Dinamis',
        kesesuaianAlat: 'Aman & Teruji untuk Lingkungan Sekolah',
        kesesuaianUsia: `Sesuai Perkembangan ${jenjang} (${faseKelas})`,
      },
      catatan: safetyNotes,
    },
    refleksi: [
      `1. Strategi apa yang paling berhasil kelompok kalian terapkan dalam permainan tadi?`,
      `2. Keterampilan gerak ${activeMateri} mana yang paling menantang, dan bagaimana kalian mengatasinya?`,
      `3. Bagaimana cara kalian saling menyemangati dan bekerja sama saat ada teman yang melakukan kesalahan?`,
      `4. Manfaat kebugaran apa yang kalian rasakan setelah aktif bergerak dalam permainan ini?`,
    ],
  };
}
