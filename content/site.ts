// Semua teks umum situs ada di sini. Kosongkan string ("") untuk menyembunyikan sesuatu.
export const site = {
  name: "Samuel Supardjo",
  role: "Developer & programming educator",
  // Kalimat besar di hero. Bagian di antara *bintang* diberi garis bawah pena merah.
  headline: "I build software for learning, and I *teach people how to build it*.",
  intro:
    "Informatics student at Universitas Tarumanagara. I write full-stack code at Timedoor Academy, train the teachers who teach it, and run marketing at Alleyway Muse.",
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
    "Coding workshops and teacher training for schools",
    "MC or speaking at tech and education events",
  ],
  education: [
    { school: "Universitas Tarumanagara", program: "B.Sc. Informatics Engineering", years: "2023 – 2027" },
    { school: "SMA San Marino", program: "High school", years: "2020 – 2023" },
  ],
  // Judul tiap section. "note" adalah catatan kecil bergaya coretan guru di margin; kosongkan kalau tidak perlu.
  sections: {
    work: { title: "Selected work", subtitle: "Things I designed, built, and shipped.", note: "Start here." },
    experience: { title: "Experience", subtitle: "Where I have worked and what I was responsible for.", note: "" },
    approach: { title: "How I work", subtitle: "Three skills I use together.", note: "Same person, three hats." },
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
