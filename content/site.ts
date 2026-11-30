// Semua teks umum situs ada di sini. Kosongkan string ("") untuk menyembunyikan sesuatu.
export const site = {
  name: "Samuel Supardjo",
  role: "Developer & programming educator",
  // Kalimat besar di hero. Bagian di antara *bintang* diberi garis bawah pena merah.
  headline: "I build software for learning, and I *teach people how to build it*.",
  intro:
    "Informatics student at Universitas Tarumanagara. At Timedoor Academy I teach programming, train new teachers, and built the attendance system. I also run marketing at Alleyway Muse.",
  location: "West Jakarta, Indonesia",
  // Contoh: "Open to internships from June 2027." Kosong = tidak ditampilkan.
  availability: "",
  email: "samuelsupardjo@gmail.com",
  // Taruh foto di folder public/, lalu isi misalnya "/photo.jpg". Kosong = tanpa foto.
  photo: "/photo.jpg",
  url: "https://samuelsupardjo.vercel.app",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/samuelsupardjo/" },
    { label: "GitHub", href: "https://github.com/SamuelSupardjo1" },
    { label: "Instagram", href: "" },
    { label: "Behance", href: "" },
  ],
  // Ditampilkan di section Contact sebagai "Good reasons to write". Kosongkan [] untuk menyembunyikan.
  contactTopics: [
    "Software engineering and EdTech product roles",
    "Private coding tutoring, one-on-one or in small groups, from primary school to adults",
    "MC or speaking at tech and education events",
  ],
  // Section Education. "progress" (opsional) = bulan mulai & perkiraan lulus ("YYYY-MM"); bar dan "Year X of Y"
  // dihitung dari jam pengunjung. "links" mengarah ke halaman di situs ini. Semua field selain school/program/years boleh dihapus.
  education: [
    {
      school: "Universitas Tarumanagara",
      program: "B.Sc. Informatics Engineering",
      years: "2023 – 2027",
      logo: "/logos/untar.png", // logo sekolah/kampus; kosongkan = inisial
      progress: { start: "2023-08", end: "2027-07" },
      image: "/photos/untar-cti-visit.jpg",
      alt: "FTI UNTAR students in red university jackets with the BEM FTI UNTAR x CTI Group company visit banner",
      imageHref: "/experience/bem-fti",
      links: [
        { label: "Undergraduate thesis: Concepta", href: "/projects/concepta" },
        { label: "Head of Public Relations, BEM FTI UNTAR", href: "/experience/bem-fti" },
        { label: "Marketing team, Universitas Tarumanagara", href: "/experience/marketing-untar" },
      ],
    },
    {
      school: "SMA San Marino",
      program: "High school",
      years: "2020 – 2023",
      logo: "/logos/san-marino.svg",
      image: "/photos/san-marino-trip.jpg",
      alt: "Samuel with SMA San Marino classmates under a garden arch on a school trip",
      highlights: [
        "Event Coordinator, live-in programme in Central Java (Oct 2022)",
        "Chief Executive, class meeting (Dec 2022)",
        "Master of Ceremonies, school Christmas celebration (Dec 2022)",
      ],
      links: [{ label: "Invited back as a speaker in 2025 and 2026", href: "/#stage" }],
    },
  ],
  // Judul tiap section. "note" adalah catatan kecil bergaya coretan guru di margin; kosongkan kalau tidak perlu.
  sections: {
    work: { title: "Selected work", subtitle: "Things I designed, built, and shipped.", note: "Start here." },
    experience: { title: "Experience", subtitle: "Where I have worked and what I was responsible for.", note: "" },
    approach: { title: "How I work", subtitle: "Three skills I use together.", note: "Same person, three hats." },
    education: { title: "Education", subtitle: "Where I study, and what I did beyond class.", note: "Class of 2027" },
    toolkit: { title: "Toolkit", subtitle: "Tools I use regularly, grouped by what they are for.", note: "" },
    stage: { title: "On stage", subtitle: "Events I have hosted or led.", note: "" },
    contact: { title: "Get in touch", subtitle: "Email is the fastest way to reach me.", note: "Say hello" },
  },
  seo: {
    title: "Samuel Supardjo · Developer & programming educator",
    description:
      "Portfolio of Samuel Supardjo: full-stack web development, programming education, and teacher training in Jakarta.",
  },
};
