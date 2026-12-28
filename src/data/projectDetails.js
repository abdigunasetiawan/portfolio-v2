/**
 * What each project's own page says beyond its summary, by slug. Only imported by that page, so the other pages stay light.
 * `points` are [heading, sentence] pairs in each language. `year` is left out when it isn't known for sure.
 */
const details = {
  zandor: {
    year: 2026,
    points: {
      en: [
        ["Any AI you like", "Bring your own API key, run a local model, or sign in with a provider’s account. Nothing ties you to one company."],
        ["Five panels, one window", "Sidebar, chat, documents, tools and browser open and close as you need them, with several projects running at once."],
        ["Agents that share the work", "The main session can hand tasks to others that plan, write, review and test, each in its own copy of the code if you want."],
        ["A browser the AI can use", "It reads and operates web pages, and asks before it does anything risky."],
        ["Rewritten in Rust", "The first version used Tauri and React. The current one is a native app, built with Rust and GPUI."],
      ],
      id: [
        ["Bebas memilih AI", "Pakai kunci API sendiri, jalankan model lokal, atau masuk dengan akun penyedianya. Tidak terikat pada satu perusahaan."],
        ["Lima panel, satu jendela", "Sidebar, chat, dokumen, alat, dan browser bisa dibuka dan ditutup sesuai kebutuhan, untuk beberapa proyek sekaligus."],
        ["Agen yang berbagi tugas", "Sesi utama bisa menyerahkan tugas ke agen lain yang merencanakan, menulis, meninjau, dan menguji, masing-masing di salinan kodenya sendiri kalau mau."],
        ["Browser yang bisa dipakai AI", "AI bisa membaca dan mengoperasikan halaman web, dan bertanya dulu sebelum melakukan hal yang berisiko."],
        ["Ditulis ulang dengan Rust", "Versi pertamanya memakai Tauri dan React. Versi sekarang adalah aplikasi native yang dibuat dengan Rust dan GPUI."],
      ],
    },
  },
  "epbb-binjai": {
    year: 2026,
    points: {
      en: [
        ["Payments, checked online", "Residents of Binjai can look up their property tax (PBB) payments from home."],
        ["More than one tax page", "The portal also has a list of notaries, revenue figures, and a sign-in."],
        ["My part", "I developed and maintained the portal during my internship at CV. Infotek Andalas Metrodata, from 13 July to 28 August 2026."],
      ],
      id: [
        ["Cek pembayaran secara online", "Warga Binjai bisa memeriksa pembayaran Pajak Bumi dan Bangunan (PBB) dari rumah."],
        ["Bukan hanya cek PBB", "Portal ini juga memuat daftar notaris, data realisasi, dan halaman masuk."],
        ["Bagian saya", "Saya mengembangkan dan merawat portal ini selama magang di CV. Infotek Andalas Metrodata, dari 13 Juli sampai 28 Agustus 2026."],
      ],
    },
  },
  ampfix: {
    year: 2026,
    points: {
      en: [
        ["Check first", "It looks at Apache, MySQL, PHP and the XAMPP settings, and can do so without changing anything."],
        ["Fixes you agree to", "It lists what it would change, and only goes ahead once you confirm."],
        ["A way back", "Settings are backed up before they change, and the menu can restore them."],
        ["Rescuing a database", "When MariaDB won’t start, it works on a copy of the data and tries to export it to an SQL file."],
        ["Open source", "The code is on GitHub under the GPL-3.0 license."],
      ],
      id: [
        ["Periksa dulu", "AmpFix memeriksa Apache, MySQL, PHP, dan pengaturan XAMPP, dan bisa melakukannya tanpa mengubah apa pun."],
        ["Perbaikan atas persetujuan", "Daftar perubahannya ditampilkan dulu, dan baru dijalankan setelah Anda setuju."],
        ["Bisa dikembalikan", "Pengaturan dicadangkan sebelum diubah, dan bisa dipulihkan lewat menu."],
        ["Menyelamatkan database", "Saat MariaDB gagal menyala, AmpFix bekerja pada salinan datanya dan mencoba mengekspornya ke file SQL."],
        ["Open source", "Kodenya ada di GitHub dengan lisensi GPL-3.0."],
      ],
    },
  },
  "skin-expert": {
    points: {
      en: [
        ["Start from the symptoms", "Visitors pick what they notice on their skin. The site knows 29 symptoms and 6 skin conditions."],
        ["Worked out with Naive Bayes", "The system calculates how likely each condition is. Laplace smoothing keeps a combination it has never seen from breaking the result."],
        ["A result you can act on", "The answer comes with advice on what to do next, as a first step."],
        ["Accounts and history", "People sign in through Clerk, and their results are kept in PostgreSQL on Neon."],
      ],
      id: [
        ["Mulai dari gejala", "Pengunjung memilih gejala yang terlihat di kulitnya. Situs ini mengenal 29 gejala dan 6 kondisi kulit."],
        ["Dihitung dengan Naive Bayes", "Sistem menghitung seberapa besar kemungkinan tiap kondisi. Laplace smoothing menjaga hasilnya tetap masuk akal untuk kombinasi gejala yang belum pernah ada."],
        ["Hasil yang bisa ditindaklanjuti", "Jawabannya disertai saran penanganan sebagai langkah awal."],
        ["Akun dan riwayat", "Pengguna masuk lewat Clerk, dan hasilnya disimpan di PostgreSQL pada Neon."],
      ],
    },
  },
  "forum-programmer-kaputama": {
    points: {
      en: [
        ["Six learning programs", "Web, UI/UX, data science, Internet of Things, mobile and games each have their own introduction."],
        ["The community on show", "Events and projects made by members have pages of their own."],
        ["Joining in", "Visitors can sign up and sign in on the site itself."],
        ["My part", "I made the whole site on my own."],
      ],
      id: [
        ["Enam program belajar", "Web, UI/UX, data sains, Internet of Things, mobile, dan gim masing-masing punya penjelasannya sendiri."],
        ["Kegiatan komunitas", "Acara dan karya anggota punya halamannya sendiri."],
        ["Bergabung", "Pengunjung bisa mendaftar dan masuk langsung di situsnya."],
        ["Bagian saya", "Seluruh situs ini saya buat sendiri."],
      ],
    },
  },
  "falling-words": {
    year: 2025,
    points: {
      en: [
        ["It gets faster", "Words fall more quickly the longer you last, on easy, medium or hard."],
        ["Three lives", "Every word that lands costs one. Longer words are worth more points."],
        ["Your best score stays", "The high score is saved in the browser, so there is always something to beat."],
        ["Hands on the keyboard", "Starting, pausing and going full screen all have shortcuts."],
      ],
      id: [
        ["Makin lama makin cepat", "Kata jatuh semakin cepat selama Anda bertahan, di tingkat mudah, sedang, atau sulit."],
        ["Tiga nyawa", "Setiap kata yang sampai ke bawah mengurangi satu nyawa. Kata yang lebih panjang bernilai lebih besar."],
        ["Skor terbaik tersimpan", "Skor tertinggi disimpan di browser, jadi selalu ada yang bisa dikalahkan."],
        ["Tangan tetap di keyboard", "Mulai, jeda, dan layar penuh semuanya punya pintasan."],
      ],
    },
  },
  "magazza-gift": {
    year: 2025,
    points: {
      en: [
        ["Orders go to WhatsApp", "The button on a product opens a chat with the shop, with the product’s name already filled in."],
        ["Browse by kind", "Artificial flowers, fresh flowers, money bouquets and chocolate bouquets each have a page."],
        ["Find it quickly", "There is a search, and the best sellers come first on the home page."],
        ["Light and dark", "Visitors can switch the look of the whole site."],
      ],
      id: [
        ["Pesan lewat WhatsApp", "Tombol di halaman produk membuka chat dengan toko, dan nama produknya sudah terisi."],
        ["Pilih menurut jenis", "Bunga artifisial, bunga segar, buket uang, dan buket cokelat masing-masing punya halaman."],
        ["Cepat ditemukan", "Ada pencarian, dan produk terlaris tampil paling awal di halaman depan."],
        ["Terang dan gelap", "Pengunjung bisa mengganti tampilan seluruh situs."],
      ],
    },
  },
  jadwalku: {
    year: 2025,
    points: {
      en: [
        ["Plan a study session", "Each one has a title, a subject, a date and a time."],
        ["A reminder with sound", "The phone sends a notification for a planned session."],
        ["See how far you are", "Progress is set with a slider, and shown as a ring on the detail page."],
        ["Works offline", "Everything is stored on the phone in SQLite."],
      ],
      id: [
        ["Rencanakan sesi belajar", "Setiap jadwal punya judul, mata kuliah, tanggal, dan waktu."],
        ["Pengingat bersuara", "Ponsel mengirim notifikasi untuk jadwal yang sudah dibuat."],
        ["Lihat sejauh mana", "Kemajuan diatur dengan penggeser, lalu tampil sebagai lingkaran di halaman detail."],
        ["Bisa dipakai offline", "Semuanya disimpan di ponsel dengan SQLite."],
      ],
    },
  },
  "spk-laptop": {
    points: {
      en: [
        ["Laptops and criteria", "Both are managed from the dashboard, and every criterion has its own weight."],
        ["A score for each one", "Every laptop is scored against every criterion."],
        ["Ranked with COPRAS", "The method weighs the scores together and puts the laptops in order, best first."],
      ],
      id: [
        ["Laptop dan kriteria", "Keduanya dikelola dari dashboard, dan setiap kriteria punya bobotnya sendiri."],
        ["Nilai untuk tiap laptop", "Setiap laptop dinilai pada setiap kriteria."],
        ["Diperingkat dengan COPRAS", "Metode ini menggabungkan semua nilai sesuai bobotnya, lalu mengurutkan laptop dari yang terbaik."],
      ],
    },
  },
  "storx-react": {
    year: 2025,
    points: {
      en: [
        ["The same store, in React", "Home, categories, search, product and sign-in pages, with React Router moving between them."],
        ["Nothing jumps while loading", "Grey shapes hold the place of products until they arrive."],
        ["Practice data", "Products and sign-in come from Fake Store API, a public service made for practice."],
      ],
      id: [
        ["Toko yang sama, dengan React", "Halaman depan, kategori, pencarian, produk, dan masuk, dengan React Router yang mengatur perpindahannya."],
        ["Tidak melompat saat memuat", "Bentuk abu-abu mengisi tempat produk sampai datanya datang."],
        ["Data latihan", "Produk dan proses masuk memakai Fake Store API, layanan publik untuk latihan."],
      ],
    },
  },
  storx: {
    year: 2024,
    points: {
      en: [
        ["A router of my own", "Pages change without a reload, using the browser’s History API and no library."],
        ["Split into modules", "Pages, components and data fetching each live in their own files."],
        ["Practice data", "Products and sign-in come from Fake Store API, a public service made for practice."],
      ],
      id: [
        ["Router buatan sendiri", "Halaman berpindah tanpa memuat ulang, memakai History API dari browser tanpa library."],
        ["Dibagi dalam modul", "Halaman, komponen, dan pengambilan data punya berkasnya masing-masing."],
        ["Data latihan", "Produk dan proses masuk memakai Fake Store API, layanan publik untuk latihan."],
      ],
    },
  },
  dressly: {
    year: 2025,
    points: {
      en: [
        ["A whole storefront", "Top picks, best sellers, how to order and a newsletter, all on one page."],
        ["Sections that arrive", "They move into place as the visitor scrolls."],
        ["Fits a phone", "The menu folds away behind a button on small screens."],
      ],
      id: [
        ["Etalase yang lengkap", "Pilihan utama, produk terlaris, cara memesan, dan newsletter dalam satu halaman."],
        ["Bagian yang muncul perlahan", "Setiap bagian bergerak ke tempatnya saat halaman digulir."],
        ["Pas di ponsel", "Menunya terlipat di balik tombol pada layar kecil."],
      ],
    },
  },
  skilline: {
    year: 2024,
    points: {
      en: [
        ["From design to page", "Features, testimonials, news and a newsletter, matched to the design section by section."],
        ["Logos that keep moving", "On smaller screens the row of company logos scrolls by itself."],
        ["Fits a phone", "The menu folds away behind a button on small screens."],
      ],
      id: [
        ["Dari desain ke halaman", "Fitur, testimoni, berita, dan newsletter, disamakan dengan desainnya bagian demi bagian."],
        ["Logo yang terus bergerak", "Di layar yang lebih kecil, deretan logo perusahaan bergulir sendiri."],
        ["Pas di ponsel", "Menunya terlipat di balik tombol pada layar kecil."],
      ],
    },
  },
  "design-agency": {
    year: 2024,
    points: {
      en: [
        ["Plain CSS only", "The layout is written by hand, without a framework."],
        ["Six screen widths", "It adjusts step by step, from small phones to wide monitors."],
        ["A menu that opens both ways", "The dropdown answers to a click as well as to the pointer."],
      ],
      id: [
        ["Hanya CSS murni", "Tata letaknya ditulis tangan, tanpa framework."],
        ["Enam lebar layar", "Tampilannya menyesuaikan setahap demi setahap, dari ponsel kecil sampai monitor lebar."],
        ["Menu dengan dua cara buka", "Menu dropdown bisa dibuka dengan klik maupun dengan pointer."],
      ],
    },
  },
  jadoo: {
    year: 2024,
    points: {
      en: [
        ["Plain CSS only", "The layout is written by hand, without a framework."],
        ["Six screen widths", "It adjusts step by step, from small phones to wide monitors."],
        ["Small responses", "The header changes once you scroll, and the service cards light up when you point at them."],
      ],
      id: [
        ["Hanya CSS murni", "Tata letaknya ditulis tangan, tanpa framework."],
        ["Enam lebar layar", "Tampilannya menyesuaikan setahap demi setahap, dari ponsel kecil sampai monitor lebar."],
        ["Respons kecil", "Header berubah saat halaman digulir, dan kartu layanan menyala saat ditunjuk."],
      ],
    },
  },
};

/** A project's year and points in one language. A project that isn't listed simply has none. */
export const detailsIn = (slug, lang) => ({ year: details[slug]?.year, points: details[slug]?.points[lang] ?? [] });
