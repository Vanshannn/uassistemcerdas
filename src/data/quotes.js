// Database quotes dengan berbagai kategori
export const quotesDatabase = {
  success: [
    "Kesuksesan bukanlah akhir, kegagalan bukanlah fatal. Yang penting adalah keberanian untuk melanjutkan.",
    "Jangan menunggu kesempatan, ciptakan kesempatan. Kesuksesan datang kepada mereka yang berani mengambil tindakan.",
    "Kesuksesan adalah perjalanan, bukan tujuan. Nikmati setiap langkah yang kamu ambil.",
    "Orang sukses adalah mereka yang bangun dari kegagalan tanpa kehilangan antusiasme.",
    "Kesuksesan sejati adalah ketika kamu membantu orang lain menjadi sukses juga.",
    "Jangan takut gagal, takutlah tidak mencoba. Setiap kegagalan adalah pelajaran menuju kesuksesan.",
    "Kesuksesan dimulai dari keputusan untuk mencoba. Mulai dari langkah kecil hari ini.",
    "Percayalah pada dirimu sendiri. Kamu lebih kuat dari yang kamu pikirkan.",
  ],
  motivation: [
    "Hari ini adalah kesempatan baru untuk menjadi versi terbaik dari dirimu.",
    "Jangan biarkan ketakutan menghentikanmu. Hadapi tantangan dengan keberanian.",
    "Setiap pagi adalah awal baru. Manfaatkan kesempatan ini dengan sebaik-baiknya.",
    "Kamu memiliki kekuatan untuk mengubah hidupmu. Mulai dari sekarang.",
    "Jangan menyerah pada impianmu. Perjuangan hari ini adalah investasi untuk masa depan.",
    "Kemampuanmu akan berkembang seiring dengan tantangan yang kamu hadapi.",
    "Fokus pada kemajuan, bukan kesempurnaan. Setiap langkah kecil berarti.",
    "Ingatlah, kamu adalah penulis cerita hidupmu sendiri. Tulis cerita yang luar biasa.",
  ],
  work: [
    "Kerja keras hari ini akan membuahkan hasil di masa depan. Tetap semangat!",
    "Kualitas kerja mencerminkan kualitas karakter. Berikan yang terbaik.",
    "Setiap tugas yang kamu selesaikan membawa kamu lebih dekat ke tujuan.",
    "Jangan hanya bekerja keras, bekerja dengan cerdas. Efisiensi adalah kunci.",
    "Kesuksesan di tempat kerja dimulai dari dedikasi dan komitmen.",
    "Kolaborasi dan kerja tim menghasilkan hasil yang luar biasa.",
    "Hargai setiap proses belajar. Setiap hari adalah kesempatan untuk berkembang.",
    "Konsistensi dalam pekerjaan kecil akan menghasilkan perubahan besar.",
  ],
  life: [
    "Hidup adalah tentang perjalanan, bukan tujuan. Nikmati setiap momen.",
    "Kebahagiaan ditemukan dalam hal-hal sederhana. Bersyukurlah hari ini.",
    "Setiap hari adalah hadiah. Gunakan dengan bijak dan penuh makna.",
    "Jangan membandingkan hidupmu dengan orang lain. Fokus pada perjalananmu sendiri.",
    "Kesulitan adalah guru terbaik. Pelajari dari setiap tantangan.",
    "Hidup terlalu singkat untuk menyesal. Lakukan yang membuatmu bahagia.",
    "Keluarga dan teman adalah harta terbesar. Hargai mereka setiap hari.",
    "Masa lalu adalah pelajaran, masa depan adalah harapan, hari ini adalah hadiah.",
  ],
  health: [
    "Kesehatan adalah kekayaan sejati. Rawat tubuh dan pikiranmu dengan baik.",
    "Olahraga dan nutrisi yang baik adalah investasi untuk masa depanmu.",
    "Istirahat yang cukup sama pentingnya dengan kerja keras.",
    "Pikiran yang sehat menghasilkan tubuh yang sehat. Jaga keduanya.",
    "Mulai hari dengan aktivitas fisik. Tubuhmu akan berterima kasih.",
    "Makan makanan bergizi adalah bentuk cinta kepada dirimu sendiri.",
    "Meditasi dan relaksasi membantu menjaga keseimbangan hidup.",
    "Kesehatan mental sama pentingnya dengan kesehatan fisik.",
  ],
  study: [
    "Belajar adalah investasi terbaik yang bisa kamu lakukan untuk dirimu sendiri.",
    "Setiap buku yang kamu baca membuka jendela dunia baru.",
    "Pengetahuan adalah kekuatan. Teruslah belajar dan berkembang.",
    "Jangan takut membuat kesalahan saat belajar. Itu bagian dari proses.",
    "Konsistensi dalam belajar lebih penting daripada intensitas sesaat.",
    "Belajar dari kegagalan adalah cara terbaik untuk berkembang.",
    "Ilmu pengetahuan tidak ada habisnya. Nikmati proses belajarmu.",
    "Pendidikan membuka pintu kesempatan. Manfaatkan sebaik-baiknya.",
  ]
};

export const getRandomQuote = (category = null) => {
  if (category && quotesDatabase[category]) {
    const quotes = quotesDatabase[category];
    return quotes[Math.floor(Math.random() * quotes.length)];
  }
  
  // Random dari semua kategori
  const allQuotes = Object.values(quotesDatabase).flat();
  return allQuotes[Math.floor(Math.random() * allQuotes.length)];
};

export const getAllCategories = () => {
  return Object.keys(quotesDatabase);
};

