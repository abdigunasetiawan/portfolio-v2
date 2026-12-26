/**
 * Study, work and organisations, newest first. `text` has the words in each language.
 * `span` is where it sits in time, in years: 2026.5 is the middle of 2026. Leave out the start or the end (null) when it
 * is not known or not over yet. `site` is optional: something made there, with its name.
 */
const history = [
  {
    id: "study",
    icon: "cap",
    span: [2023, null],
    text: {
      en: {
        role: "Information Systems student",
        place: "STMIK Kaputama",
        period: "2023 – now",
        note: "Several projects on this site began as coursework, including Skin Expert, Magazza Gift and JadwalKu.",
      },
      id: {
        role: "Mahasiswa Sistem Informasi",
        place: "STMIK Kaputama",
        period: "2023 – sekarang",
        note: "Beberapa proyek di situs ini berawal dari tugas kuliah, termasuk Skin Expert, Magazza Gift, dan JadwalKu.",
      },
    },
  },
  {
    id: "internship",
    icon: "briefcase",
    span: [2026.53, 2026.66],
    site: { name: "SiBijak", href: "https://epbb.binjaikota.go.id/" },
    text: {
      en: {
        role: "Internship",
        place: "CV. Infotek Andalas Metrodata",
        period: "July – August 2026",
        note: "I developed and maintained SiBijak, the city of Binjai’s tax portal, where residents can check their property tax payments.",
      },
      id: {
        role: "Praktik Kerja Lapangan",
        place: "CV. Infotek Andalas Metrodata",
        period: "Juli – Agustus 2026",
        note: "Mengembangkan dan merawat SiBijak, portal pajak Kota Binjai tempat warga bisa memeriksa pembayaran Pajak Bumi dan Bangunan.",
      },
    },
  },
  {
    id: "forum",
    icon: "people",
    span: [2025.5, 2026.5],
    text: {
      en: {
        role: "Deputy Chairperson",
        place: "Forum Programmer Kaputama",
        period: "2025–2026",
        note: "The programming community on my campus. I made its website too.",
      },
      id: {
        role: "Wakil Ketua",
        place: "Forum Programmer Kaputama",
        period: "2025–2026",
        note: "Komunitas programmer di kampus saya. Situsnya juga saya yang membuat.",
      },
    },
  },
];

/** The entries with their words in one language. */
export const historyIn = (lang) => history.map(({ text, ...entry }) => ({ ...entry, ...text[lang] }));
