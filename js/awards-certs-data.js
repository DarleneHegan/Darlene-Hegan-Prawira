/**
 * Honor & Awards + Certifications Datasets
 *
 * ============================================================================
 * 1. TEMPLATE CARA MENAMBAH HONOR & AWARDS BARU:
 * Salin blok di bawah ke dalam array window.AWARDS_DATA.
 * Urutan gambar kiri/kanan akan bergantian otomatis (ganjil: gambar kiri,
 * genap: gambar kanan).
 *
 * ,{
 *   year: "2026",
 *   title: "Nama Penghargaan",
 *   issuer: "Nama Penyelenggara",
 *   description: "Penjelasan singkat mengenai penghargaan atau kompetisi.",
 *   image: "images_porto/nama-foto-award.jpg", // Kosongkan "" jika belum ada foto
 *   imageAlt: "Dokumentasi atau sertifikat penghargaan"
 * }
 *
 * ============================================================================
 * 2. TEMPLATE CARA MENAMBAH CERTIFICATIONS BARU (Kapasitas maks. 20 kotak:
 *    baris atas 10 kotak, baris bawah 10 kotak di layar desktop):
 * Salin blok di bawah ke dalam array window.CERTIFICATIONS_DATA.
 *
 * ,{
 *   image: "images_porto/nama-sertifikat.jpg", // Kosongkan "" jika belum ada gambar
 *   imageAlt: "Sertifikat Nama Sertifikasi",
 *   issuer: "Nama Penyelenggara",
 *   title: "Nama Sertifikasi",
 *   year: "2026"
 * }
 * ============================================================================
 */

window.AWARDS_DATA = [
  {
    year: "2026",
    title: "Group Winner of Digital Leadership Academy",
    issuer: "Academy of SheCodes Society Batch 3",
    description:
      "Awarded top winning group for formulating a user-centered digital product strategy, structured user flows, and an actionable Figma interface prototype.",
    image: "images_honor/shecodes.jpg",
    imageAlt: "Group Winner award at Digital Leadership Academy SheCodes Society Batch 3"
  },
  {
    year: "2026",
    title: "Best Execution Confidence",
    issuer: "Youth Microfound National Business Plan Competition Series",
    description:
      "Recognized at the national competition series for delivering a realistic operational execution roadmap, phased milestones, and a defensible financial model.",
    image: "images_honor/BEC BPLAN.jpg",
    imageAlt: "Best Execution Confidence certificate from Youth Microfound National Business Plan Competition"
  },
  {
    year: "2025",
    title: "Top 30 Finalist Hackathon",
    issuer: "Ericsson Hackathon",
    description:
      "Selected among the Top 30 teams nationwide for designing a connectivity-enabled operational workflow concept and rapid UI prototype under tight sprint constraints.",
    image: "",
    imageAlt: "Top 30 Finalist recognition at Ericsson Hackathon 2025"
  },
];

window.CERTIFICATIONS_DATA = [
  {
    image: "",
    imageAlt: "HackerRank SQL Basic certificate",
    issuer: "HackerRank",
    title: "SQL (Basic)",
    year: "2026"
  },
  {
    image: "",
    imageAlt: "Dicoding Belajar Data Analysis Pemula certificate",
    issuer: "Dicoding Indonesia",
    title: "Belajar Data Analysis Pemula",
    year: "2025"
  },
  {
    image: "",
    imageAlt: "Dicoding Belajar Machine Learning Pemula certificate",
    issuer: "Dicoding Indonesia",
    title: "Belajar Machine Learning Pemula",
    year: "2025"
  },
  {
    image: "",
    imageAlt: "Dicoding Belajar Fundamental Pemrosesan Data certificate",
    issuer: "Dicoding Indonesia",
    title: "Belajar Fundamental Pemrosesan Data",
    year: "2025"
  }
];
