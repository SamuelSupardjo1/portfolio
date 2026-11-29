// Format tanggal "YYYY-MM". Untuk pekerjaan yang masih berjalan, isi end: "present".
// Durasi dihitung otomatis. Urutan di situs: yang terbaru di atas.
// "slug" = alamat halaman detail (/experience/<slug>). Cerita lengkap dan foto ada di content/experience/<slug>.md.
// "image" opsional (taruh di public/experience/), "alt" = deskripsi foto.
export const experience = [
  {
    start: "2026-08",
    end: "present",
    role: "Teacher Trainer",
    slug: "teacher-trainer",
    image: "/experience/teacher-trainer.jpg",
    alt: "Opening slide of a Timedoor teacher training session, Understanding the Learning Journey day 2",
    org: "Timedoor Academy",
    summary:
      "I review new teachers' demo lessons, assignments, and exams, then give feedback on both the code and the teaching before they start teaching students.",
  },
  {
    start: "2026-01",
    end: "2026-07",
    role: "Curriculum Assistant & Product Development Intern",
    slug: "curriculum-intern",
    image: "/experience/curriculum-intern.jpg",
    alt: "A platformer game built in Construct for a Timedoor game development lesson",
    org: "Timedoor Academy",
    summary:
      "Revised programming modules based on classroom feedback. Designed the workflow and PostgreSQL schema for the internal attendance system and built features across React, Express, and PostgreSQL.",
  },
  {
    start: "2025-03",
    end: "present",
    role: "Programming Teacher",
    slug: "programming-teacher",
    image: "/experience/programming-teacher/school-workshop-teaching.jpg",
    alt: "Samuel teaching a school coding workshop in front of a projector screen",
    org: "Timedoor Academy",
    summary:
      "I teach coding to students from primary school to adults at three branches, run trial classes, write progress reports, and meet with parents.",
  },
  {
    start: "2025-03",
    end: "present",
    role: "Chief Marketing Officer",
    slug: "alleyway-muse",
    image: "/experience/alleyway-muse.jpg",
    alt: "Iced coffee being poured in an Alleyway Muse promotional video",
    org: "Alleyway Muse",
    summary:
      "I own the marketing plan, content calendar, and KPI reporting, and I lead the marketing team.",
  },
  {
    start: "2025-05",
    end: "2025-08",
    role: "Marketing Team",
    slug: "marketing-untar",
    image: "/experience/marketing-untar.jpg",
    alt: "UNTAR marketing team and high school students smiling at a promotion booth",
    org: "Universitas Tarumanagara",
    summary: "Presented study programmes to prospective students at outreach and promotional events.",
  },
  {
    start: "2024-07",
    end: "2025-07",
    role: "Head of Public Relations",
    slug: "bem-fti",
    image: "/experience/bem-fti/humas.jpeg",
    alt: "The BEM FTI UNTAR public relations team in front of the Tarumanagara sign",
    org: "BEM FTI UNTAR",
    summary: "Led the PR team of the faculty's student executive board.",
    highlights: [
      "Head of Sponsorship, Desa Binaan 2025: raised 110% of the target",
      "Chief Executive, comparative studies with Gunadarma University and UEU",
      "Chief Executive, Game Night (30+ participants)",
      "Head of Event, FTI Welcoming Party 2024 and company visit to CTI Group",
      "Vice Coordinator of Partnership, I/O Festival 2024",
    ],
  },
  {
    start: "2023-11",
    end: "2026-01",
    role: "Student Tutor",
    slug: "study-lounge",
    image: "/experience/study-lounge.jpg",
    alt: "Study Lounge tutors in front of a lit green wall at a teachers' gathering",
    org: "Study Lounge",
    summary: "Private and small-group tutoring, adapted to how each student learns.",
  },
  {
    start: "2023-05",
    end: "2023-07",
    role: "Salesperson",
    slug: "advance-indonesia",
    image: "/experience/advance-indonesia.jpg",
    alt: "Samuel with the Advance Indonesia sales team at their massage chair booth at PRJ",
    org: "Advance Indonesia",
    summary: "Sold on the floor at PRJ and finished at 135% of my sales target.",
  },
];
