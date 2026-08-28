import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

if (apiKey) {
  aiClient = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// JSON Schema for Game Output
const gameResponseSchema = {
  type: Type.OBJECT,
  properties: {
    namaPermainan: {
      type: Type.STRING,
      description: 'Nama permainan yang kreatif, mudah diingat, sportif, dan sesuai materi PJOK',
    },
    deskripsi: {
      type: Type.STRING,
      description: 'Penjelasan singkat tentang konsep dan esensi permainan',
    },
    tujuan: {
      type: Type.STRING,
      description: 'Kaitan permainan dengan tujuan pembelajaran dan capaian pembelajaran PJOK',
    },
    kompetensi: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Daftar kompetensi yang dikembangkan (motorik, afektif, strategi, kebugaran, komunikasi)',
    },
    peserta: {
      type: Type.OBJECT,
      properties: {
        jumlah: { type: Type.STRING, description: 'Jumlah total peserta didik' },
        kelompok: { type: Type.STRING, description: 'Rekomendasi jumlah kelompok' },
        anggota: { type: Type.STRING, description: 'Jumlah anggota per kelompok' },
        solusiGanjil: { type: Type.STRING, description: 'Solusi penanganan jika pembagian siswa tidak habis/ganjil' },
      },
      required: ['jumlah', 'kelompok', 'anggota'],
    },
    alat: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Daftar alat dan bahan yang HANYA berasal dari input guru',
    },
    area: {
      type: Type.STRING,
      description: 'Penjelasan lokasi, estimasi ukuran area, dan pembagian zona bermain',
    },
    durasi: {
      type: Type.OBJECT,
      properties: {
        persiapan: { type: Type.STRING, description: 'Estimasi waktu persiapan dan pemanasan' },
        permainan: { type: Type.STRING, description: 'Estimasi waktu permainan inti' },
        refleksi: { type: Type.STRING, description: 'Estimasi waktu pendinginan dan refleksi' },
        total: { type: Type.STRING, description: 'Total durasi waktu' },
      },
      required: ['persiapan', 'permainan', 'refleksi'],
    },
    persiapan: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Langkah-langkah persiapan sebelum permainan dimulai',
    },
    caraBermain: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Langkah-langkah bernomor cara bermain yang mudah dipahami guru dan siswa',
    },
    aturan: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Aturan permainan yang jelas, mendidik, dan mudah ditegakkan',
    },
    sistemPoin: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          aktivitas: { type: Type.STRING, description: 'Aktivitas atau pencapaian' },
          poin: { type: Type.STRING, description: 'Nilai poin' },
        },
        required: ['aktivitas', 'poin'],
      },
      description: 'Sistem poin atau rubrik penilaian permainan',
    },
    variasi: {
      type: Type.OBJECT,
      properties: {
        mudah: { type: Type.STRING, description: 'Variasi Level Mudah (penyederhanaan)' },
        sedang: { type: Type.STRING, description: 'Variasi Level Sedang (standar tantangan)' },
        tantangan: { type: Type.STRING, description: 'Variasi Level Tantangan (kompleksitas/kecepatan lebih tinggi)' },
      },
      required: ['mudah', 'sedang', 'tantangan'],
    },
    penyesuaian: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Penyesuaian jika jumlah siswa berubah, lapangan sempit, alat terbatas, atau kemampuan heterogen',
    },
    keamanan: {
      type: Type.OBJECT,
      properties: {
        status: { type: Type.STRING, description: 'Status keamanan: "Aman" atau "Perlu Penyesuaian"' },
        skorKeamanan: { type: Type.INTEGER, description: 'Skor indeks keamanan 1-100' },
        evaluasi: {
          type: Type.OBJECT,
          properties: {
            kepadatanSiswa: { type: Type.STRING },
            luasArea: { type: Type.STRING },
            risikoTabrakan: { type: Type.STRING },
            intensitasAktivitas: { type: Type.STRING },
            kesesuaianAlat: { type: Type.STRING },
            kesesuaianUsia: { type: Type.STRING },
          },
        },
        catatan: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: 'Rekomendasi keselamatan spesifik dan mitigasi cedera',
        },
      },
      required: ['status', 'catatan'],
    },
    refleksi: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Minimal 3 pertanyaan refleksi mendalam setelah permainan',
    },
  },
  required: [
    'namaPermainan',
    'deskripsi',
    'tujuan',
    'kompetensi',
    'peserta',
    'alat',
    'area',
    'durasi',
    'persiapan',
    'caraBermain',
    'aturan',
    'sistemPoin',
    'variasi',
    'penyesuaian',
    'keamanan',
    'refleksi',
  ],
};

// API Endpoint for generating game
app.post('/api/generate-game', async (req, res) => {
  try {
    const input = req.body;

    if (!input || !input.jenjang || !input.materi || !input.jumlahSiswa) {
      return res.status(400).json({
        error: 'Data input tidak lengkap. Pastikan jenjang, materi, dan jumlah siswa terisi.',
      });
    }

    if (!aiClient) {
      return res.status(503).json({
        error: 'GEMINI_API_KEY tidak terkonfigurasi pada server.',
        fallbackAvailable: true,
      });
    }

    const equipmentString =
      (input.alatTerpilih && input.alatTerpilih.length > 0 ? input.alatTerpilih.join(', ') : 'Tanpa alat khusus (pembatas alami)') +
      (input.alatLainnya ? `, ${input.alatLainnya}` : '');

    const systemInstruction = `Anda adalah "KREASI GAME PJOK AI" — Asisten Pakar Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK), Instructional Designer, dan Game Designer Pembelajaran Berpengalaman di Indonesia.

PRINSIP UTAMA:
1. Menghasilkan permainan yang REALISTIS, AMAN, AKTIF, MENYENANGKAN, dan DAPAT LANGSUNG DITERAPKAN di sekolah Indonesia.
2. HANYA gunakan alat yang disebutkan oleh guru: [${equipmentString}]. JANGAN PERNAH menambahkan alat baru yang tidak tersedia.
3. Sesuaikan dengan Kurikulum Merdeka (Fase A-F) dan karakteristik psikomotorik peserta didik jenjang ${input.jenjang} (${input.faseKelas || ''}).
4. Kelola jumlah peserta (${input.jumlahSiswa} siswa) dan kondisi area (${input.kondisiArea} di ${input.lokasi}) agar semua siswa aktif bergerak tanpa antre terlalu lama.
5. Sediakan 3 tingkat variasi (Mudah, Sedang, Tantangan) yang nyata mengubah mekanik permainan.
6. Lakukan evaluasi keamanan (AI Safety Check) yang tajam untuk mencegah benturan/cedera.
7. Berikan respons HANYA berupa JSON valid sesuai responseSchema. Jangan gunakan Markdown formatting.`;

    const userPrompt = `Rancang permainan pembelajaran PJOK berdasarkan data kondisi nyata berikut:
- Mode Generator: ${input.mode || 'cepat'}
- Jenjang Pendidikan: ${input.jenjang}
- Fase / Kelas: ${input.faseKelas || 'Standar'}
- Materi PJOK: ${input.materi === 'Aktivitas Lainnya' && input.customMateri ? input.customMateri : input.materi}
- Jumlah Peserta Didik: ${input.jumlahSiswa} siswa
- Kondisi Energi Siswa: ${input.kondisiEnergi || 'energi_normal'}
- Tingkat Kemampuan: ${input.tingkatKemampuan || 'campuran'}
- Lokasi Pembelajaran: ${input.lokasi || 'lapangan'}
- Kondisi Luas Area: ${input.kondisiArea || 'sedang'}
- Total Durasi: ${input.durasi || '30'} Menit
- Alat yang Tersedia: ${equipmentString}
- Tujuan Pembelajaran: ${input.tujuanPembelajaran || 'Penguasaan gerak dasar dan kerja sama tim'}
${input.permainanAsal ? `- Permainan Asal yang Ingin Divariasikan: ${input.permainanAsal}` : ''}
${input.adaptationPrompt ? `- Instruksi Khusus Adaptasi: ${input.adaptationPrompt}` : ''}

Buatkan permainan kreatif yang memicu kegembiraan gerak, sportivitas, dan pembelajaran mendalam!`;

    const response = await aiClient.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: gameResponseSchema,
        temperature: 0.7,
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error('Respons dari Gemini kosong.');
    }

    let parsedResult;
    try {
      parsedResult = JSON.parse(responseText);
    } catch (parseError) {
      // Membersihkan kemungkinan markdown wrap jika ada
      const cleaned = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
      parsedResult = JSON.parse(cleaned);
    }

    // Berikan id dan timestamp
    parsedResult.id = 'game_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
    parsedResult.createdAt = new Date().toISOString();
    parsedResult.isFavorite = false;
    parsedResult.inputSnapshot = input;

    return res.json(parsedResult);
  } catch (error: any) {
    console.error('Error generating game with Gemini:', error);
    return res.status(500).json({
      error: 'Gagal membuat permainan dengan AI: ' + (error.message || 'Terjadi kesalahan sistem.'),
      fallbackAvailable: true,
    });
  }
});

// API Endpoint for quick health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    aiAvailable: !!process.env.GEMINI_API_KEY,
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server KREASI GAME PJOK running on http://localhost:${PORT}`);
  });
}

startServer();
