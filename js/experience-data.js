/**
 * Work Experience Dataset (Otomatis dirender ke bawah & bergantian kiri/kanan di #experience pada index.html)
 *
 * ============================================================================
 * TEMPLATE CARA MENAMBAH WORK EXPERIENCE BARU:
 * Salin blok di bawah ini, tempel di dalam array window.EXPERIENCE_DATA
 * (taruh di paling atas untuk pengalaman terbaru, atau di bawah untuk urutan berikutnya),
 * lalu hapus tanda komentar (//) pada tiap barisnya:
 *
 * ,{
 *   categories: ["Internship"], // Contoh: ["Internship"], ["Full-Time"], ["Organization"]
 *   role: "Nama Posisi / Jabatan",
 *   company: "Nama Perusahaan",
 *   period: "Jan 2027 - Jun 2027",
 *   image: "images_porto/nama-foto.jpg", // Kosongkan "" jika belum ada foto
 *   imageAlt: "Dokumentasi kerja di Nama Perusahaan",
 *   bullets: [
 *     "Poin pencapaian atau jobdesk pertama.",
 *     "Poin pencapaian atau jobdesk kedua."
 *   ]
 * }
 * ============================================================================
 */
window.EXPERIENCE_DATA = [
  {
    categories: ["Internship"],
    role: "Operations, Technology, Analytics, & AI Management Office Intern",
    company: "PT Bank CIMB Niaga Tbk",
    period: "May 2026 - Nov 2026",
    image: "images_exp/Cimbniaga.jpeg",
    imageAlt: "Documentation during internship at PT Bank CIMB Niaga Tbk",
    bullets: [
      "Conducted ethnographic and time-motion studies across 50+ operational activities in 5 IT Infrastructure & Operations units, uncovering an average productivity rate of 110.9% and identifying 3 overworked units (>110%).",
      "Served as the analytical liaison between Operations and IT teams to formulate business requirements, standardize operational governance, and design internal dashboard and web application solutions.",
    ],
  },
  // {
  //   categories: ["Organization"],
  //   role: "Event Organizer",
  //   company: "Google Developer Groups on Campus Binus Online",
  //   period: "Nov 2025 - Present",
  //   image: "images_exp/Cimbniaga.jpeg",
  //   imageAlt: "Documentation during internship at PT Bank CIMB Niaga Tbk",
  //   bullets: [
  //     "Conducted ethnographic and time-motion studies across 50+ operational activities in 5 IT Infrastructure & Operations units, uncovering an average productivity rate of 110.9% and identifying 3 overworked units (>110%).",
  //     "Served as the analytical liaison between Operations and IT teams to formulate business requirements, standardize operational governance, and design internal dashboard and web application solutions."
  //   ]
  // },
  {
    categories: ["Organization"],
    role: "Education Content",
    company: "Data Science Club",
    period: "Nov 2025 - Present",
    image: "images_exp/Education-Content.jpg",
    imageAlt: "Documentation during internship at PT Bank CIMB Niaga Tbk",
    bullets: [
      "Conducted ethnographic and time-motion studies across 50+ operational activities in 5 IT Infrastructure & Operations units, uncovering an average productivity rate of 110.9% and identifying 3 overworked units (>110%).",
      "Served as the analytical liaison between Operations and IT teams to formulate business requirements, standardize operational governance, and design internal dashboard and web application solutions.",
    ],
  },
];
