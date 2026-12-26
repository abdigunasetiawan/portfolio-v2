import front from "@/assets/certificates/dicoding-front-end.webp";
import deputy from "@/assets/certificates/fpk-deputy-chairperson.webp";
import pathway from "@/assets/certificates/gdgoc-web-pathway.webp";
import granite from "@/assets/certificates/ibm-granite.webp";
import internship from "@/assets/certificates/infotek-internship.webp";
import awsStudentCommunityDay from "@/assets/certificates/aws-student-community-day.webp";
import buildWithAiMedan from "@/assets/certificates/build-with-ai-medan.webp";
import canvaWorkshop from "@/assets/certificates/canva-workshop.webp";
import codecampChair from "@/assets/certificates/codecamp-chair.webp";
import dbsFinancialLiteracy from "@/assets/certificates/dbs-financial-literacy.webp";
import devcoachReactContext from "@/assets/certificates/devcoach-react-context.webp";
import devcoachSoftSkill from "@/assets/certificates/devcoach-soft-skill.webp";
import devfestMedan from "@/assets/certificates/devfest-medan.webp";
import dicodingAi from "@/assets/certificates/dicoding-ai.webp";
import dicodingBackEnd from "@/assets/certificates/dicoding-back-end.webp";
import dicodingDataScience from "@/assets/certificates/dicoding-data-science.webp";
import dicodingFinancialLiteracy from "@/assets/certificates/dicoding-financial-literacy.webp";
import dicodingFrontEndBeginner from "@/assets/certificates/dicoding-front-end-beginner.webp";
import dicodingJavascript from "@/assets/certificates/dicoding-javascript.webp";
import dicodingWeb from "@/assets/certificates/dicoding-web.webp";
import fpkCadreDevelopment from "@/assets/certificates/fpk-cadre-development.webp";
import fpkDataScience from "@/assets/certificates/fpk-data-science.webp";
import gdgocWebPathway from "@/assets/certificates/gdgoc-web-pathway-completion.webp";
import githubWorkshop from "@/assets/certificates/github-workshop.webp";
import googleIoExtended from "@/assets/certificates/google-io-extended.webp";
import hacktiv8CodeGeneration from "@/assets/certificates/hacktiv8-code-generation.webp";
import ibmGenerativeAi from "@/assets/certificates/ibm-generative-ai.webp";
import ibmGraniteModels from "@/assets/certificates/ibm-granite-models.webp";
import idcampGrowthMindset from "@/assets/certificates/idcamp-growth-mindset.webp";
import idcampPersonalBranding from "@/assets/certificates/idcamp-personal-branding.webp";
import metcBeyondTheory from "@/assets/certificates/metc-beyond-theory.webp";
import metcProblemSolving from "@/assets/certificates/metc-problem-solving.webp";
import nationalSeminarCommittee from "@/assets/certificates/national-seminar-committee.webp";
import revouSoftwareEngineering from "@/assets/certificates/revou-software-engineering.webp";
import udemyHtmlCssJavascript from "@/assets/certificates/udemy-html-css-javascript.webp";

/**
 * Shown on /certificates in this order: the `featured` ones first, which are also on the home page, then the newest.
 * `kind` is "role", "course" or "event". Leave out `year` when the paper has none.
 * `slug` is the address of its own page. `name` and `note` are one text, or one for each language.
 * The rest is optional and copied from the paper itself: `date` and `until` (yyyy-mm-dd), `number`, `score`.
 * `check` is the issuer's page that proves it is real, `project` the slug of a project that belongs with it.
 */
export const certificates = [
  {
    slug: "web-pathway",
    kind: "role",
    featured: true,
    name: { en: "2nd Best Project, Web Pathway", id: "Proyek Terbaik ke‑2, Web Pathway" },
    issuer: "GDG on Campus USU",
    year: 2026,
    date: "2026-03-02",
    score: "263/300",
    image: pathway,
    note: {
      en: "Awarded for my final project in the Web Pathway, run by Google Developer Groups on Campus at Universitas Sumatera Utara.",
      id: "Diberikan untuk proyek akhir saya di Web Pathway, yang diadakan Google Developer Groups on Campus Universitas Sumatera Utara.",
    },
  },
  {
    slug: "infotek-internship",
    kind: "role",
    featured: true,
    name: { en: "Internship", id: "Praktik Kerja Lapangan" },
    issuer: "CV. Infotek Andalas Metrodata",
    year: 2026,
    number: "015/20/IX/2026",
    project: "epbb-binjai",
    image: internship,
    note: {
      en: "For completing my internship from 13 July to 28 August 2026, as an Information Systems student at STMIK Kaputama.",
      id: "Untuk praktik kerja lapangan yang saya selesaikan dari 13 Juli sampai 28 Agustus 2026, sebagai mahasiswa Sistem Informasi STMIK Kaputama.",
    },
  },
  {
    slug: "dicoding-front-end",
    kind: "course",
    featured: true,
    name: { en: "Front‑End Web Development Fundamentals", id: "Belajar Fundamental Front‑End Web Development" },
    issuer: "Dicoding",
    year: 2026,
    date: "2026-06-28",
    until: "2029-06-28",
    number: "JLX1V66JJZ72",
    image: front,
    check: "https://www.dicoding.com/certificates/JLX1V66JJZ72",
    note: {
      en: "A competency certificate for passing Dicoding’s class on the fundamentals of front‑end web development.",
      id: "Sertifikat kompetensi kelulusan dari kelas fundamental front‑end web development di Dicoding.",
    },
  },
  {
    slug: "ibm-granite",
    kind: "course",
    featured: true,
    name: "Code Generation and Optimization Using IBM Granite",
    issuer: "IBM SkillsBuild",
    year: 2025,
    date: "2025-08-08",
    image: granite,
    check: "https://www.credly.com/badges/a8de0b6a-e9fc-4509-811c-7b8558189b97",
    note: {
      en: "For meeting the requirements of IBM SkillsBuild’s course on writing and improving code with IBM Granite, IBM’s family of AI models.",
      id: "Untuk memenuhi syarat kelas IBM SkillsBuild tentang menulis dan memperbaiki kode dengan IBM Granite, keluarga model AI dari IBM.",
    },
  },
  {
    slug: "fpk-deputy-chairperson",
    kind: "role",
    featured: true,
    name: { en: "Deputy Chairperson, 2025–2026", id: "Wakil Ketua, 2025–2026" },
    issuer: "Forum Programmer Kaputama",
    year: 2026,
    project: "forum-programmer-kaputama",
    image: deputy,
    note: {
      en: "A thank-you from the programming community on my campus, for my 2025–2026 term as its deputy chairperson.",
      id: "Ucapan terima kasih dari komunitas programmer di kampus saya, untuk masa jabatan 2025–2026 sebagai wakil ketua.",
    },
  },
  {
    slug: "aws-student-community-day",
    kind: "event",
    name: "AWS Student Community Day Medan 2026",
    issuer: "AWS Student Builder Group at UPH",
    year: 2026,
    date: "2026-07-11",
    image: awsStudentCommunityDay,
    note: {
      en: "For taking part in the community day at the Medan campus of Universitas Pelita Harapan.",
      id: "Untuk partisipasi di acara komunitas yang diadakan di kampus Universitas Pelita Harapan Medan.",
    },
  },
  {
    slug: "dbs-financial-literacy",
    kind: "course",
    name: { en: "Financial Literacy, You RISE", id: "Literasi Finansial, You RISE" },
    issuer: "DBS Foundation, Plan Indonesia",
    year: 2026,
    date: "2026-07-08",
    image: dbsFinancialLiteracy,
    note: {
      en: "For completing the Financial Literacy module of You RISE, a youth programme by DBS Foundation and Plan Indonesia.",
      id: "Untuk menyelesaikan modul Financial Literacy di You RISE, program untuk anak muda dari DBS Foundation dan Plan Indonesia.",
    },
  },
  {
    slug: "idcamp-personal-branding",
    kind: "event",
    name: { en: "Personal Branding in the Digital Era, IDCamp Alumni Dialogue #3", id: "Personal Branding di Era Digital, IDCamp Alumni Dialogue #3" },
    issuer: "Indosat Ooredoo Hutchison Digital Camp",
    year: 2026,
    date: "2026-05-20",
    image: idcampPersonalBranding,
    note: {
      en: "For attending the session on personal branding and professional presence in the digital era.",
      id: "Untuk kehadiran di sesi tentang personal branding dan citra profesional di era digital.",
    },
  },
  {
    slug: "metc-problem-solving",
    kind: "event",
    name: "Problem Solving: Boost Your Career Impact, METC Soft Skill Series #1",
    issuer: "Microsoft Elevate Training Center",
    year: 2026,
    date: "2026-05-19",
    image: metcProblemSolving,
    note: {
      en: "For attending the first session of the soft skill series.",
      id: "Untuk kehadiran di sesi pertama dari seri soft skill.",
    },
  },
  {
    slug: "build-with-ai-medan",
    kind: "event",
    name: "Build with AI Medan 2026",
    issuer: "Google Developer Group Medan",
    year: 2026,
    date: "2026-05-16",
    number: "119735-QKrKmn041jg1kO8XQTm4Wye6RTE3",
    image: buildWithAiMedan,
    note: {
      en: "For taking part in a day of learning, building and exploring the future of AI.",
      id: "Untuk partisipasi di acara sehari untuk belajar, membuat, dan menjelajahi masa depan AI.",
    },
  },
  {
    slug: "metc-beyond-theory",
    kind: "event",
    name: { en: "Beyond Theory: Building AI Projects for the Real World, METC x Dicoding Live #1", id: "Beyond Theory: Rahasia Membangun Proyek AI Siap Pakai untuk Dunia Nyata, METC x Dicoding Live #1" },
    issuer: "Microsoft Elevate Training Center",
    year: 2026,
    date: "2026-04-20",
    image: metcBeyondTheory,
    note: {
      en: "For attending the live session on AI projects that are ready to use.",
      id: "Untuk kehadiran di sesi langsung tentang membangun proyek AI yang siap pakai.",
    },
  },
  {
    slug: "idcamp-growth-mindset",
    kind: "event",
    name: "Adaptability & Growth Mindset in the Age of AI, IDCamp Alumni Dialogue #1",
    issuer: "Indosat Ooredoo Hutchison Digital Camp",
    year: 2026,
    date: "2026-04-01",
    image: idcampGrowthMindset,
    note: {
      en: "For attending the session on adapting and continuing to grow in the age of AI.",
      id: "Untuk kehadiran di sesi tentang beradaptasi dan terus berkembang di era AI.",
    },
  },
  {
    slug: "dicoding-front-end-beginner",
    kind: "course",
    name: { en: "Front‑End Web for Beginners", id: "Belajar Membuat Front‑End Web untuk Pemula" },
    issuer: "Dicoding",
    year: 2026,
    date: "2026-03-29",
    until: "2029-03-29",
    number: "ERZRLKVM2ZYV",
    image: dicodingFrontEndBeginner,
    check: "https://www.dicoding.com/certificates/ERZRLKVM2ZYV",
    note: {
      en: "A competency certificate for passing Dicoding’s class. It covers the DOM, events and web storage, and ends with a project.",
      id: "Sertifikat kompetensi kelulusan dari kelas Dicoding. Isinya DOM, event, dan web storage, lalu ditutup dengan proyek akhir.",
    },
  },
  {
    slug: "dicoding-javascript",
    kind: "course",
    name: { en: "JavaScript Programming Basics", id: "Belajar Dasar Pemrograman JavaScript" },
    issuer: "Dicoding",
    year: 2026,
    date: "2026-03-28",
    until: "2029-03-28",
    number: "6RPN74028X2M",
    image: dicodingJavascript,
    check: "https://www.dicoding.com/certificates/6RPN74028X2M",
    note: {
      en: "A competency certificate for passing Dicoding’s class. It goes from syntax and functions to modules, asynchronous code and code quality.",
      id: "Sertifikat kompetensi kelulusan dari kelas Dicoding. Isinya mulai dari sintaks dan fungsi sampai modul, proses asinkron, dan kualitas kode.",
    },
  },
  {
    slug: "gdgoc-web-pathway",
    kind: "course",
    name: "Web Pathway",
    issuer: "GDG on Campus USU",
    year: 2026,
    date: "2026-03-02",
    score: "263/300",
    image: gdgocWebPathway,
    note: {
      en: "For completing every requirement of the Web Pathway, with 390 out of 400 on the quizzes.",
      id: "Untuk menyelesaikan seluruh syarat Web Pathway, dengan nilai kuis 390 dari 400.",
    },
  },
  {
    slug: "dicoding-ai",
    kind: "course",
    name: { en: "AI Basics", id: "Belajar Dasar AI" },
    issuer: "Dicoding",
    year: 2026,
    date: "2026-02-28",
    until: "2029-02-28",
    number: "1RXYWMVDKZVM",
    image: dicodingAi,
    check: "https://www.dicoding.com/certificates/1RXYWMVDKZVM",
    note: {
      en: "A competency certificate for passing Dicoding’s class. It introduces AI, data, machine learning and deep learning.",
      id: "Sertifikat kompetensi kelulusan dari kelas Dicoding. Isinya pengenalan AI, data, machine learning, dan deep learning.",
    },
  },
  {
    slug: "dicoding-web",
    kind: "course",
    name: { en: "Web Programming Basics", id: "Belajar Dasar Pemrograman Web" },
    issuer: "Dicoding",
    year: 2026,
    date: "2026-02-28",
    until: "2029-02-28",
    number: "KEXLQGRJWPG2",
    image: dicodingWeb,
    check: "https://www.dicoding.com/certificates/KEXLQGRJWPG2",
    note: {
      en: "A competency certificate for passing Dicoding’s class. It covers HTML, CSS and responsive layouts with Flexbox.",
      id: "Sertifikat kompetensi kelulusan dari kelas Dicoding. Isinya HTML, CSS, dan tata letak responsif dengan Flexbox.",
    },
  },
  {
    slug: "dicoding-financial-literacy",
    kind: "course",
    name: "Introduction to Financial Literacy",
    issuer: "Dicoding",
    year: 2026,
    date: "2026-01-28",
    until: "2029-01-28",
    number: "QLZ96WQL7Z5D",
    image: dicodingFinancialLiteracy,
    check: "https://www.dicoding.com/certificates/QLZ96WQL7Z5D",
    note: {
      en: "A competency certificate for the class made for Coding Camp 2026, powered by DBS Foundation.",
      id: "Sertifikat kompetensi kelulusan dari kelas untuk peserta Coding Camp 2026 powered by DBS Foundation.",
    },
  },
  {
    slug: "devfest-medan",
    kind: "event",
    name: "DevFest Medan 2025",
    issuer: "Google Developer Group Medan",
    year: 2025,
    date: "2025-11-22",
    number: "102603-QKrKmn041jg1kO8XQTm4Wye6RTE3",
    image: devfestMedan,
    note: {
      en: "For attending and taking part in DevFest Medan 2025.",
      id: "Untuk kehadiran dan partisipasi di DevFest Medan 2025.",
    },
  },
  {
    slug: "dicoding-data-science",
    kind: "course",
    name: { en: "Data Science Basics", id: "Belajar Dasar Data Science" },
    issuer: "Dicoding",
    year: 2025,
    date: "2025-08-09",
    until: "2028-08-09",
    number: "53XEKW07VXRN",
    image: dicodingDataScience,
    check: "https://www.dicoding.com/certificates/53XEKW07VXRN",
    note: {
      en: "A competency certificate for passing Dicoding’s class. It covers the basics of data, analysis and the tools data scientists use.",
      id: "Sertifikat kompetensi kelulusan dari kelas Dicoding. Isinya dasar-dasar data, analisis, dan alat yang dipakai data scientist.",
    },
  },
  {
    slug: "hacktiv8-code-generation",
    kind: "course",
    name: "Code Generations and Optimization, Student Developer Initiative",
    issuer: "Hacktiv8",
    year: 2025,
    project: "falling-words",
    image: hacktiv8CodeGeneration,
    note: {
      en: "For the sessions and final project of the class on 5 and 7 August 2025, held by Hacktiv8 with IBM SkillsBuild. The project was Falling Words.",
      id: "Untuk sesi dan proyek akhir di kelas pada 5 dan 7 Agustus 2025, yang diadakan Hacktiv8 bersama IBM SkillsBuild. Proyeknya adalah Falling Words.",
    },
  },
  {
    slug: "devcoach-soft-skill",
    kind: "event",
    name: { en: "Becoming the Best Version of Yourself, DevCoach 202", id: "Cara Menjadi Versi Terbaik Dirimu, DevCoach 202" },
    issuer: "Dicoding Event",
    year: 2025,
    date: "2025-08-07",
    image: devcoachSoftSkill,
    note: {
      en: "For attending the soft skill session of DevCoach.",
      id: "Untuk kehadiran di sesi soft skill DevCoach.",
    },
  },
  {
    slug: "ibm-granite-models",
    kind: "course",
    name: "IBM Granite Models for Software Development",
    issuer: "IBM SkillsBuild",
    year: 2025,
    date: "2025-08-05",
    number: "MDL-567",
    image: ibmGraniteModels,
    note: {
      en: "For completing the course on using IBM’s Granite models in software development.",
      id: "Untuk menyelesaikan kelas tentang memakai model Granite dari IBM dalam pengembangan perangkat lunak.",
    },
  },
  {
    slug: "ibm-generative-ai",
    kind: "course",
    name: "Use Generative AI for Software Development",
    issuer: "IBM SkillsBuild",
    year: 2025,
    date: "2025-08-05",
    number: "MDL-504",
    image: ibmGenerativeAi,
    note: {
      en: "For completing the course on generative AI in software development.",
      id: "Untuk menyelesaikan kelas tentang AI generatif dalam pengembangan perangkat lunak.",
    },
  },
  {
    slug: "devcoach-react-context",
    kind: "event",
    name: { en: "React Context, DevCoach 201", id: "React Context: Solusi Elegan Pengganti Props yang Bersarang, DevCoach 201" },
    issuer: "Dicoding Event",
    year: 2025,
    date: "2025-07-25",
    image: devcoachReactContext,
    note: {
      en: "For attending the session on React Context as a way out of deeply nested props.",
      id: "Untuk kehadiran di sesi tentang React Context sebagai pengganti props yang bersarang.",
    },
  },
  {
    slug: "revou-software-engineering",
    kind: "course",
    name: "Intro to Software Engineering",
    issuer: "RevoU",
    year: 2025,
    date: "2025-07-25",
    number: "CCSE210725-01-1-00034",
    image: revouSoftwareEngineering,
    note: {
      en: "For attending RevoU’s one-week online course, part of its Coding Camp.",
      id: "Untuk kehadiran di kelas online satu minggu dari RevoU, bagian dari Coding Camp.",
    },
  },
  {
    slug: "fpk-data-science",
    kind: "event",
    name: { en: "Data Science Workshop, FPK x Dicoding", id: "Workshop Data Science, FPK x Dicoding" },
    issuer: "Forum Programmer Kaputama",
    year: 2025,
    date: "2025-07-19",
    number: "001 - EC",
    image: fpkDataScience,
    note: {
      en: "For taking part in the workshop. I also chaired the committee that organised it.",
      id: "Untuk partisipasi di workshop ini. Saya juga menjadi ketua panitianya.",
    },
  },
  {
    slug: "codecamp-chair",
    kind: "role",
    name: { en: "Head of Committee, Codecamp", id: "Ketua Panitia Codecamp" },
    issuer: "Forum Programmer Kaputama",
    image: codecampChair,
    note: {
      en: "In thanks for leading the committee of Codecamp, held at STMIK Kaputama in Binjai.",
      id: "Penghargaan karena memimpin panitia Codecamp, yang diselenggarakan di STMIK Kaputama, Binjai.",
    },
  },
  {
    slug: "fpk-cadre-development",
    kind: "role",
    name: { en: "Head of Cadre Development, 2024–2025", id: "Ketua Bidang Kaderisasi, 2024–2025" },
    issuer: "Forum Programmer Kaputama",
    year: 2025,
    image: fpkCadreDevelopment,
    note: {
      en: "A thank-you for my 2024–2025 term as the forum’s Head of Cadre Development.",
      id: "Ucapan terima kasih untuk masa jabatan 2024–2025 sebagai Head of Cadre Development di forum.",
    },
  },
  {
    slug: "dicoding-back-end",
    kind: "course",
    name: { en: "Back‑End Applications for Beginners with Google Cloud", id: "Belajar Membuat Aplikasi Back‑End untuk Pemula dengan Google Cloud" },
    issuer: "Dicoding",
    year: 2025,
    date: "2025-04-26",
    until: "2028-04-26",
    number: "98XWE7LQJXM3",
    image: dicodingBackEnd,
    check: "https://www.dicoding.com/certificates/98XWE7LQJXM3",
    note: {
      en: "A competency certificate for passing Dicoding’s class. It covers Node.js, REST APIs and putting them online, and ends with a bookshelf API.",
      id: "Sertifikat kompetensi kelulusan dari kelas Dicoding. Isinya Node.js, REST API, dan cara menayangkannya, lalu ditutup dengan proyek Bookshelf API.",
    },
  },
  {
    slug: "national-seminar-committee",
    kind: "role",
    name: { en: "Committee, National Seminar on Digitalisation", id: "Panitia, Seminar Nasional Kolaborasi Menuju Digitalisasi" },
    issuer: "STMIK Kaputama",
    year: 2025,
    date: "2025-02-15",
    number: "019/BEM-KPT/II/2025",
    image: nationalSeminarCommittee,
    note: {
      en: "For being on the committee of the national seminar held at STMIK Kaputama.",
      id: "Untuk peran sebagai panitia di seminar nasional yang dilaksanakan di STMIK Kaputama.",
    },
  },
  {
    slug: "google-io-extended",
    kind: "event",
    name: "Google I/O Extended Medan 2024",
    issuer: "Google Developer Groups Medan",
    year: 2024,
    date: "2024-07-20",
    number: "GOOGA241100668",
    image: googleIoExtended,
    note: {
      en: "For taking part in the event at Raja Inal Siregar Hall, the North Sumatra Governor’s Office.",
      id: "Untuk partisipasi di acara yang diadakan di Aula Raja Inal Siregar, Kantor Gubernur Sumatera Utara.",
    },
  },
  {
    slug: "udemy-html-css-javascript",
    kind: "course",
    name: { en: "HTML, CSS and JavaScript: Beginner to Advanced", id: "HTML, CSS dan JavaScript: Pemula sampai Mahir" },
    issuer: "Udemy",
    year: 2024,
    date: "2024-07-05",
    number: "UC-f81ada4c-7a82-4b40-b87a-c8060cef333c",
    image: udemyHtmlCssJavascript,
    check: "https://ude.my/UC-f81ada4c-7a82-4b40-b87a-c8060cef333c",
    note: {
      en: "For completing the 33.5-hour course by Programmer Zaman Now.",
      id: "Untuk menyelesaikan kelas 33,5 jam dari Programmer Zaman Now.",
    },
  },
  {
    slug: "canva-workshop",
    kind: "event",
    name: { en: "Poster Design Workshop with Canva", id: "Workshop Desain Poster dengan Aplikasi Canva" },
    issuer: "STMIK Kaputama",
    year: 2023,
    date: "2023-12-15",
    number: "0003/STMIK-KPT/WK-III/SERTIFIKAT/XII/2023",
    image: canvaWorkshop,
    note: {
      en: "For taking part in the workshop at STMIK Kaputama.",
      id: "Untuk partisipasi sebagai peserta workshop di STMIK Kaputama.",
    },
  },
  {
    slug: "github-workshop",
    kind: "event",
    name: { en: "GitHub Developer Accounts Workshop, Session 1", id: "Workshop Learn GitHub Developer Accounts, Sesi 1" },
    issuer: "STMIK Kaputama",
    year: 2023,
    date: "2023-11-10",
    number: "0002/STMIK-KPT/WK-III/SERTIFIKAT/XI/2023",
    image: githubWorkshop,
    note: {
      en: "For taking part in the workshop at STMIK Kaputama.",
      id: "Untuk partisipasi sebagai peserta workshop di STMIK Kaputama.",
    },
  },
];

export const featuredCertificates = certificates.filter(({ featured }) => featured);

/** The certificates with their words in one language. */
export const certificatesIn = (lang) => certificates.map((certificate) => ({ ...certificate, name: certificate.name[lang] ?? certificate.name, note: certificate.note[lang] ?? certificate.note }));
