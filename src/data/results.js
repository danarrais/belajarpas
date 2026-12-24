export const STYLE_ORDER = ['visual', 'auditori', 'kinestetik'];

export const STYLES = {
  visual: {
    label: 'Visual',
    tagline: 'Belajar paling pas saat bisa melihat dan memetakan informasi.',
    description:
      'Kamu menyerap materi lewat gambar, tata letak, dan rangkuman tertulis. Saat ide terlihat jelas di depan mata, mengingatnya jadi jauh lebih mudah.',
    accent: '#7E72C4',
    soft: '#F0EDFB',
    badgeText: '#5F54A3',
    tips: [
      'Buat mind map atau peta konsep untuk setiap bab baru.',
      'Pakai warna berbeda untuk poin utama, contoh, dan rumus.',
      'Ubah catatan panjang menjadi tabel, diagram, atau sketsa ringkas.',
      'Tinjau ulang slide atau video ringkasan menjelang ujian.',
    ],
  },
  auditori: {
    label: 'Auditori',
    tagline: 'Belajar paling pas saat bisa mendengar dan menjelaskan dengan kata-kata.',
    description:
      'Kamu paling fokus saat materi dibicarakan, didengarkan, atau diucapkan ulang. Diskusi dan penjelasan lisan membantu ide-ide menempel lebih kuat.',
    accent: '#5F8D7E',
    soft: '#E7F1EC',
    badgeText: '#426B5E',
    tips: [
      'Jelaskan materi dengan suara keras ke diri sendiri atau teman.',
      'Rekam penjelasan singkat lalu dengarkan ulang saat mengulang.',
      'Manfaatkan diskusi kelompok untuk membedah soal yang sulit.',
      'Ubah poin kunci jadi pertanyaan lisan untuk menguji ingatan.',
    ],
  },
  kinestetik: {
    label: 'Kinestetik',
    tagline: 'Belajar paling pas saat bisa langsung mencoba dan mempraktikkan.',
    description:
      'Kamu memahami konsep melalui gerak, percobaan, dan pengalaman langsung. Latihan nyata membuat materi terasa masuk dan mudah diingat.',
    accent: '#C97C5D',
    soft: '#FBEDE5',
    badgeText: '#A55E42',
    tips: [
      'Praktikkan langsung lewat latihan, simulasi, atau eksperimen kecil.',
      'Pecah materi jadi langkah-langkah kecil yang bisa segera dicoba.',
      'Gunakan kartu fisik atau whiteboard sambil bergerak saat mengulang.',
      'Terapkan konsep ke kasus nyata segera setelah membacanya.',
    ],
  },
};
