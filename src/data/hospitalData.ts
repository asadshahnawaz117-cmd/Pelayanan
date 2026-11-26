import { Doctor, Service, Facility, NewsArticle } from '../types/hospital';

export const DOCTORS_DATA: Doctor[] = [
  {
    id: 'dr-andika',
    name: 'dr. Andika Pratama',
    specialty: 'Spesialis Jantung',
    department: 'Kardiologi & Vaskular',
    rating: 4.9,
    reviewsCount: 342,
    experience: '12 Tahun Pengalaman',
    education: 'Spesialis Jantung & Pembuluh Darah - Universitas Indonesia, Fellowship Intervensi Kardiologi (Singapura)',
    schedule: ['Senin (09:00 - 14:00)', 'Rabu (13:00 - 18:00)', 'Jumat (09:00 - 15:00)'],
    photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
    availableToday: true,
    strNumber: 'STR-3171-8849-0192',
  },
  {
    id: 'dr-salsabila',
    name: 'dr. Salsabila Putri',
    specialty: 'Spesialis Anak',
    department: 'Pediatri & Tumbuh Kembang',
    rating: 4.9,
    reviewsCount: 428,
    experience: '10 Tahun Pengalaman',
    education: 'Spesialis Ilmu Kesehatan Anak - Universitas Gadjah Mada, Konsultan Neonatologi',
    schedule: ['Senin - Kamis (08:00 - 13:00)', 'Sabtu (09:00 - 13:00)'],
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
    availableToday: true,
    strNumber: 'STR-3171-4921-7781',
  },
  {
    id: 'dr-budi',
    name: 'dr. Budi Santoso',
    specialty: 'Spesialis Bedah',
    department: 'Bedah Umum & Laparoskopi',
    rating: 4.8,
    reviewsCount: 295,
    experience: '15 Tahun Pengalaman',
    education: 'Spesialis Bedah Umum - Universitas Airlangga, Advanced Laparoscopic Surgery Training (Jepang)',
    schedule: ['Selasa (10:00 - 16:00)', 'Kamis (10:00 - 16:00)', 'Sabtu (08:00 - 12:00)'],
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80',
    availableToday: false,
    strNumber: 'STR-3171-1209-6632',
  },
  {
    id: 'dr-meilani',
    name: 'dr. Meilani Putri',
    specialty: 'Spesialis Penyakit Dalam',
    department: 'Penyakit Dalam & Endokrin',
    rating: 4.9,
    reviewsCount: 380,
    experience: '11 Tahun Pengalaman',
    education: 'Spesialis Penyakit Dalam - Universitas Padjadjaran, Konsultan Diabetes & Metabolik',
    schedule: ['Senin (13:00 - 18:00)', 'Rabu (09:00 - 14:00)', 'Jumat (13:00 - 18:00)'],
    photo: 'https://images.unsplash.com/photo-1594824813511-1b9195b06222?auto=format&fit=crop&w=600&q=80',
    availableToday: true,
    strNumber: 'STR-3171-5582-9910',
  },
  {
    id: 'dr-reza',
    name: 'dr. Reza Fahlevi, Sp.Rad',
    specialty: 'Spesialis Radiologi',
    department: 'Radiologi Diagnostik',
    rating: 4.9,
    reviewsCount: 210,
    experience: '9 Tahun Pengalaman',
    education: 'Spesialis Radiologi - Universitas Diponegoro, MRI Sub-specialist',
    schedule: ['Setiap Hari Kerja (08:00 - 16:00)'],
    photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
    availableToday: true,
    strNumber: 'STR-3171-7734-1123',
  },
  {
    id: 'dr-anisa',
    name: 'dr. Anisa Rahmawati, Sp.OG',
    specialty: 'Spesialis Kebidanan & Kandungan',
    department: 'Obstetri & Ginekologi',
    rating: 5.0,
    reviewsCount: 512,
    experience: '14 Tahun Pengalaman',
    education: 'Spesialis Obstetri & Ginekologi - Universitas Indonesia, USG 4D Fetomaternal Specialist',
    schedule: ['Senin - Jumat (09:00 - 15:00)'],
    photo: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=600&q=80',
    availableToday: true,
    strNumber: 'STR-3171-8822-4412',
  }
];

export const SERVICES_DATA: Service[] = [
  {
    id: 'poli-spesialis',
    name: 'Poli Spesialis',
    shortDesc: 'Konsultasi dokter spesialis lengkap dengan jadwal fleksibel.',
    fullDesc: 'Layanan rawat jalan dengan lebih dari 25 klinik spesialis dan subspesialis didukung dokter ahli terkemuka untuk diagnosis dan penanganan komprehensif.',
    photo: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80',
    iconName: 'Stethoscope',
    operationalHours: 'Senin - Sabtu: 08:00 - 20:00 WIB',
    features: [
      'Poli Jantung & Pembuluh Darah',
      'Poli Anak & Tumbuh Kembang',
      'Poli Penyakit Dalam & Endokrin',
      'Poli Kebidanan & Kandungan (Obgyn)',
      'Poli Bedah & Ortopedi',
      'Poli Saraf, Mata, & THT'
    ]
  },
  {
    id: 'rawat-inap',
    name: 'Rawat Inap',
    shortDesc: 'Kamar perawatan nyaman dengan standar kebersihan tertinggi.',
    fullDesc: 'Fasilitas rawat inap berkelas bintang lima mulai dari Kelas 1, 2, 3 hingga VIP, VVIP, dan Presidential Suite dengan perawat berdedikasi 24 jam.',
    photo: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80',
    iconName: 'Bed',
    operationalHours: '24 Jam Setiap Hari (Waktu Besuk: 11:00-13:00 & 17:00-19:00)',
    features: [
      'Tempat tidur elektrik medis canggih',
      'Sistem pemanggil perawat pintar (Nurse Call System)',
      'Menu nutrisi personal oleh Ahli Gizi Klinis',
      'Smart TV & High-speed WiFi',
      'Area tunggu keluarga privat pada tipe VIP'
    ]
  },
  {
    id: 'igd-24-jam',
    name: 'IGD 24 Jam',
    shortDesc: 'Penanganan darurat medis cepat dengan dokter siaga 24 jam.',
    fullDesc: 'Instalasi Gawat Darurat siap siaga 24/7 dengan triage system berstandar internasional, armada ambulans gawat darurat ICU bergerak, dan trauma center.',
    photo: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80',
    iconName: 'ShieldAlert',
    operationalHours: 'Siaga 24 Jam Non-Stop',
    features: [
      'Triase respons cepat < 5 menit',
      'Dokter umum & spesialis on-call 24 jam',
      'Resusitasi & Ruang Tindakan Bedah Minor Cito',
      'Ambulans Gawat Darurat (AGD) dengan ventilator portabel',
      'Hotline Darurat Khusus Bebas Pulsa'
    ]
  },
  {
    id: 'radiologi',
    name: 'Radiologi',
    shortDesc: 'Diagnostik mutakhir: CT Scan 128 Slices, MRI 1.5T & USG 4D.',
    fullDesc: 'Pusat pencitraan medis dengan teknologi radiasi rendah dan resolusi ultra tinggi untuk akurasi diagnosis organ internal, tulang, dan jaringan lunak.',
    photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
    iconName: 'ScanLine',
    operationalHours: '24 Jam (Pelayanan Darurat & Jadwal Terencana)',
    features: [
      'CT Scan Multi-Slice (128 Slices) resolusi tinggi',
      'MRI 1.5 Tesla Silent Scan',
      'Digital X-Ray / Rontgen Rendah Radiasi',
      'USG 4D Realtime Doppler Warna',
      'Mammografi Digital untuk Skrining Payudara'
    ]
  },
  {
    id: 'laboratorium',
    name: 'Laboratorium',
    shortDesc: 'Hasil tes darah, urine, & patologi akurat dan cepat.',
    fullDesc: 'Laboratorium patologi klinik dan mikrobiologi otomatis penuh dengan quality control terakreditasi ISO 15189 untuk hasil tepat dalam waktu singkat.',
    photo: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=600&q=80',
    iconName: 'Microscope',
    operationalHours: '24 Jam Non-Stop (Pengambilan sampel & Darurat)',
    features: [
      'Hematologi & Kimia Darah Otomatis',
      'Pemeriksaan Hormon, Tumor Marker, & Imunologi',
      'Mikrobiologi, Biakan Kuman, & Uji Resistensi Antibiotik',
      'Tes PCR & Rapid Diagnostik Cito',
      'Hasil online terhubung ke aplikasi & WhatsApp'
    ]
  },
  {
    id: 'farmasi',
    name: 'Farmasi',
    shortDesc: 'Apotek 24 jam dengan obat lengkap, terjamin asli & konsultasi.',
    fullDesc: 'Instalasi farmasi klinis 24 jam melayani resep rawat jalan, rawat inap, obat bebas, serta layanan konsultasi penggunaan obat bersama apoteker berlisensi.',
    photo: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=600&q=80',
    iconName: 'Pill',
    operationalHours: 'Buka 24 Jam Setiap Hari',
    features: [
      'Jaminan keaslian 100% obat resmi BPOM',
      'Konseling obat khusus lansia & pasien kronis',
      'Layanan antar obat ke rumah (Home Delivery)',
      'Sistem antrean resep terintegrasi digital',
      'Pengemasan dosis obat harian (Unit Dose Dispensing)'
    ]
  }
];

export const FACILITIES_DATA: Facility[] = [
  {
    id: 'ruang-icu',
    name: 'Ruang ICU',
    desc: 'Intensive Care Unit dengan monitor tanda vital terpusat dan ventilator canggih untuk perawatan intensif kritis.',
    photo: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=600&q=80',
    features: ['Ventilator Mekanik Canggih', 'Bedside Monitor Multiparameter', 'Perbandingan 1 Perawat: 1 Pasien', 'Sistem Filter Udara HEPA'],
    capacity: '16 Tempat Tidur Kritis'
  },
  {
    id: 'kamar-vip',
    name: 'Kamar VIP',
    desc: 'Kenyamanan eksklusif dengan ruang tamu keluarga, sofa bed, kulkas, smart TV, dan balkon pribadi.',
    photo: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&w=600&q=80',
    features: ['Sofa Bed untuk Pendamping', 'Kamar Mandi Mewah Air Hangat', 'Smart TV 55 Inch & WiFi', 'Pilihan Menu Ala Carte'],
    capacity: '24 Kamar Privat'
  },
  {
    id: 'ruang-operasi',
    name: 'Ruang Operasi',
    desc: 'Modular Operating Theater (MOT) dengan laminar air flow bersertifikasi internasional dan alat laparoskopi 4K.',
    photo: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=600&q=80',
    features: ['Teknologi MOT Bebas Bakteri', 'Kamera & Display Endoskopi 4K', 'Penerangan Bedah LED Cool-Light', 'Recovery Room Terintegrasi'],
    capacity: '6 Ruang Operasi Mayor & Minor'
  },
  {
    id: 'laboratorium-fasilitas',
    name: 'Laboratorium',
    desc: 'Pusat diagnostik terpadu dengan robotic sample handler dan pengujian molekuler akurasi tinggi.',
    photo: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=80',
    features: ['Automated Analyzer Systems', 'Pengujian Cepat Cito 30 Menit', 'Bank Darah Darurat Rumah Sakit', 'Penyimpanan Suhu Dingin Presisi'],
    capacity: 'Kapasitas 1.500 Sampel/Hari'
  },
  {
    id: 'ambulans-24-jam',
    name: 'Ambulans 24 Jam',
    desc: 'Armada ambulans medis lengkap dengan defibrilator, oksigen sentral, dan tim paramedis terlatih gawat darurat.',
    photo: 'https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=600&q=80',
    features: ['Defibrillator & AED Portabel', 'Ventilator Transport Medis', 'GPS Tracking & Komunikasi Cepat', 'Respon Panggilan < 15 Menit'],
    capacity: '8 Unit Armada Siaga'
  }
];

export const NEWS_DATA: NewsArticle[] = [
  {
    id: 'tips-jantung',
    title: 'Tips Menjaga Kesehatan Jantung Setiap Hari',
    category: 'Kesehatan Jantung',
    categoryColor: 'bg-rose-50 text-rose-600 border-rose-200',
    date: '10 Mar 2025',
    readTime: '4 Menit Baca',
    photo: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=600&q=80',
    author: 'dr. Andika Pratama, Sp.JP',
    snippet: 'Penyakit kardiovaskular masih menjadi penyebab kematian nomor satu di dunia. Simak 5 langkah sederhana mencegah gangguan jantung sejak usia muda.',
    content: [
      'Penyakit jantung koroner seringkali berkembang secara diam-diam tanpa gejala awal yang nyata. Tekanan darah tinggi, kolesterol tinggi, dan kebiasaan merokok adalah faktor risiko utama.',
      '1. Rutin Berjalan Cepat Minimal 30 Menit Setiap Hari: Olahraga kardio aerobik ringan secara teratur melatih elastisitas pembuluh darah dan membantu membakar kalori.',
      '2. Kurangi Asupan Garam & Lemak Jenuh: Batasi konsumsi garam maksimal 1 sendok teh per hari, dan ganti minyak goreng dengan minyak zaitun atau minyak jagung.',
      '3. Kelola Stres dengan Baik: Tingginya hormon kortisol akibat stres kronis dapat memicu penyempitan pembuluh darah.',
      '4. Pemeriksaan Rutin (Medical Check-up): Lakukan pemeriksaan rekam jantung (EKG) dan profil lipid darah secara berkala setiap tahun.'
    ]
  },
  {
    id: 'imunisasi-anak',
    title: 'Pentingnya Imunisasi untuk Anak Sejak Dini',
    category: 'Anak',
    categoryColor: 'bg-blue-50 text-blue-600 border-blue-200',
    date: '12 Mar 2025',
    readTime: '3 Menit Baca',
    photo: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=600&q=80',
    author: 'dr. Salsabila Putri, Sp.A',
    snippet: 'Imunisasi lengkap adalah benteng pertahanan terbaik anak dari bahaya penyakit menular mematikan seperti campak, polio, dan hepatitis.',
    content: [
      'Imunisasi dasar dan lanjutan merupakan hak setiap anak untuk tumbuh kembang yang sehat dan optimal.',
      'Vaksin bekerja dengan cara memperkenalkan fragmen kuman yang telah dilemahkan atau dimatikan, sehingga sistem kekebalan tubuh anak belajar mengenali dan memproduksi antibodi pelindung.',
      'Jadwal imunisasi Ikatan Dokter Anak Indonesia (IDAI) mencakup Hepatitis B, Polio, BCG, DTP, Hib, PCV, Rotavirus, serta MR/MMR.',
      'Konsultasikan jadwal imunisasi anak Anda di Poli Anak Rumah Sakit Anaverse untuk perlindungan yang maksimal.'
    ]
  },
  {
    id: 'makanan-sehat',
    title: 'Makanan Sehat untuk Gaya Hidup Seimbang',
    category: 'Gaya Hidup',
    categoryColor: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    date: '15 Mar 2025',
    readTime: '5 Menit Baca',
    photo: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    author: 'Tim Nutrisi & Gizi Klinis RS Anaverse',
    snippet: 'Pola makan seimbang "Isi Piringku" kaya serat, mikronutrien, dan antioksidan untuk menjaga stamina dan imunitas tubuh tetap prima.',
    content: [
      'Kunci dari tubuh bugar dan bebas penyakit kronis berakar dari apa yang kita konsumsi setiap hari.',
      'Terapkan panduan piring gizi seimbang: 1/2 piring berisi sayur dan buah-buahan beraneka warna, 1/4 piring karbohidrat kompleks (nasi merah, kentang, oat), dan 1/4 piring protein bebas lemak (ikan, tahu, tempe, telur, dada ayam).',
      'Pastikan mencukupi kebutuhan hidrasi harian dengan minum minimal 8 gelas atau 2 liter air putih, serta hindari minuman tinggi pemanis buatan.'
    ]
  },
  {
    id: 'perawatan-lansia',
    title: 'Perawatan Terbaik untuk Orang Tersayang',
    category: 'Lansia',
    categoryColor: 'bg-amber-50 text-amber-700 border-amber-200',
    date: '18 Mar 2025',
    readTime: '4 Menit Baca',
    photo: 'https://images.unsplash.com/photo-1576765608866-5b51046452be?auto=format&fit=crop&w=600&q=80',
    author: 'dr. Meilani Putri, Sp.PD',
    snippet: 'Panduan mendampingi orang tua lanjut usia dengan penuh kasih sayang, mulai dari nutrisi geriatri hingga pencegahan risiko jatuh di rumah.',
    content: [
      'Memasuki usia lanjut, fungsi organ dan mobilitas fisik mengalami penurunan alami. Pendampingan yang tepat sangat menentukan kualitas hidup lansia.',
      'Pastikan lingkungan rumah aman: pasang pegangan tangan (handrail) di kamar mandi, gunakan karpet anti-slip, dan hindari penerangan yang remang.',
      'Dukung aktivitas kognitif ringan seperti membaca, bercerita, atau berkebun untuk mencegah demensia dini.',
      'Layanan Geriatri Terpadu di RS Anaverse menyediakan konsultasi multidisiplin untuk memantau kesehatan orang tua secara menyeluruh.'
    ]
  }
];
