import type { Locale } from "./copy";

/**
 * Long-form policy text. Like recipe data, this is content rather than
 * interface copy: it stays out of `copy.ts` so the dictionaries stay readable.
 * Every claim here has to match what the app actually does. It does.
 */

export type LegalKind = "privacy" | "terms" | "cookies";

export interface LegalSection {
  heading: string;
  body: string[];
}

export interface LegalDoc {
  title: string;
  intro: string;
  sections: LegalSection[];
}

export const LEGAL_UPDATED = "20 November 2026";

export const LEGAL_PATHS: Record<LegalKind, string> = {
  privacy: "/privasi/",
  terms: "/syarat/",
  cookies: "/cookie/",
};

export const REPO_URL = "https://github.com/ffrizzyy/pantrified";

const id: Record<LegalKind, LegalDoc> = {
  privacy: {
    title: "Kebijakan privasi",
    intro:
      "Pantrified adalah demo statis yang berjalan sepenuhnya di perangkatmu. Tidak ada akun, tidak ada server aplikasi, dan tidak ada foto yang diunggah. Halaman ini menjelaskan apa yang disimpan dan apa yang tidak.",
    sections: [
      {
        heading: "Data yang disimpan di perangkatmu",
        body: [
          "Bahan dan jumlahnya, budget serta preferensi makan, rencana menu, daftar belanja, dan riwayat aktivitas (jika kamu mengizinkan) disimpan di localStorage browser dengan kunci pantrified.v1.",
          "Pilihan tema dan bahasa disimpan terpisah dengan kunci pantrified.theme dan pantrified.locale. Tidak ada data ini yang dikirim ke server mana pun.",
        ],
      },
      {
        heading: "Foto kulkas",
        body: [
          "Foto hanya dibaca di browser. Demo deteksi memakai hash file untuk memilih salah satu skenario contoh; isi foto tidak dianalisis, tidak disimpan, dan tidak diunggah.",
          "Kamu juga bisa memakai contoh kulkas tanpa mengunggah foto sama sekali.",
        ],
      },
      {
        heading: "Analitik dan pelacakan",
        body: [
          "Analitik nonaktif secara default. Tidak ada Google Analytics, pixel iklan, atau layanan pihak ketiga di aplikasi ini.",
          "Bila kamu mengizinkan, aplikasi mencatat event sederhana seperti menu dipilih atau daftar belanja diekspor. Event itu hanya tersimpan di perangkatmu, tidak berisi isi foto atau teks bebas, dan bisa kamu unduh atau hapus dari Pengaturan.",
        ],
      },
      {
        heading: "Cookie",
        body: [
          "Pantrified tidak memakai cookie, baik cookie sesi maupun cookie pelacak. Yang dipakai hanya localStorage dan cache service worker untuk mode offline.",
          "Rinciannya ada di kebijakan cookie.",
        ],
      },
      {
        heading: "Hosting",
        body: [
          "Situs statis ini disajikan oleh GitHub Pages. Seperti layanan web lain, GitHub dapat mencatat alamat IP dan user agent di log servernya sesuai kebijakan privasi GitHub. Pengelola demo tidak memiliki akses ke log tersebut.",
        ],
      },
      {
        heading: "Kontrol dan hakmu",
        body: [
          "Di Pengaturan kamu bisa mengunduh seluruh data sebagai JSON, menghapus semua data di perangkat ini, atau mematikan riwayat aktivitas kapan saja.",
          "Menghapus data situs lewat pengaturan browser juga menghapus sesi, bahan tersimpan, dan preferensi. Penghapusan berlaku langsung karena tidak ada salinan di server.",
        ],
      },
      {
        heading: "Anak-anak",
        body: [
          "Demo ini tidak ditujukan untuk anak di bawah 13 tahun dan tidak meminta nama, email, atau data pribadi apa pun.",
        ],
      },
      {
        heading: "Perubahan dan kontak",
        body: [
          "Kebijakan ini dapat diperbarui ketika perilaku aplikasi berubah. Tanggal di atas menunjukkan versi yang berlaku.",
          "Pertanyaan atau laporan bisa dikirim lewat Issues di repositori GitHub proyek ini.",
        ],
      },
    ],
  },

  terms: {
    title: "Syarat layanan",
    intro:
      "Dengan memakai Pantrified, kamu setuju dengan aturan sederhana di halaman ini. Pantrified adalah demo portofolio gratis, bukan layanan komersial.",
    sections: [
      {
        heading: "Apa yang kamu dapat",
        body: [
          "Pantrified membantu memilih menu dari bahan yang sudah ada, menghitung perkiraan biaya, dan menyusun daftar belanja. Semua fitur berjalan di browser tanpa akun.",
          "Demo ini bisa berubah, dibatasi, atau dihentikan kapan saja tanpa pemberitahuan.",
        ],
      },
      {
        heading: "Bukan nasihat medis",
        body: [
          "Kalori, protein, dan informasi alergen adalah perkiraan dari data contoh. Data itu bisa tidak lengkap dan tidak menggantikan label kemasan atau saran tenaga kesehatan.",
          "Jika kamu punya alergi, kondisi medis, atau kebutuhan gizi khusus, periksa sendiri bahan dan komposisinya sebelum memasak.",
        ],
      },
      {
        heading: "Harga dan ketersediaan",
        body: [
          "Harga adalah estimasi pasar dengan tanggal tertentu, bukan harga resmi toko. Total di layar bisa berbeda di kasir karena ukuran kemasan, promo, atau lokasi.",
          "Daftar belanja hanya menyertakan bahan yang belum ada menurut isi kulkas yang kamu konfirmasi.",
        ],
      },
      {
        heading: "Keamanan pangan",
        body: [
          "Pastikan bahan masih segar, bersih, dan dimasak sampai matang. Aplikasi tidak menjamin keamanan atau kelayakan makanan yang kamu masak.",
        ],
      },
      {
        heading: "Pemakaian yang wajar",
        body: [
          "Jangan mencoba mengganggu situs, membanjiri permintaan, atau memakai demo untuk kegiatan yang melanggar hukum.",
        ],
      },
      {
        heading: "Kekayaan intelektual",
        body: [
          "Kode Pantrified tersedia dengan lisensi MIT. Nama resep, data contoh, dan tampilan demo disediakan untuk keperluan portofolio dan pembelajaran.",
        ],
      },
      {
        heading: "Tanpa jaminan dan batasan tanggung jawab",
        body: [
          "Demo ini disediakan apa adanya. Tidak ada jaminan bahwa hasil selalu akurat, bebas gangguan, atau tersedia terus-menerus.",
          "Sejauh diizinkan hukum yang berlaku, pengelola demo tidak bertanggung jawab atas kerugian yang timbul dari pemakaian atau ketidakmampuan memakai aplikasi.",
        ],
      },
      {
        heading: "Perubahan dan hukum yang berlaku",
        body: [
          "Syarat ini dapat diperbarui bersama aplikasinya. Versi yang berlaku adalah versi yang tampil di halaman ini.",
          "Syarat ini tunduk pada hukum Indonesia.",
        ],
      },
    ],
  },

  cookies: {
    title: "Kebijakan cookie",
    intro:
      "Pantrified tidak memakai cookie. Halaman ini menjelaskan penyimpanan lokal yang dipakai sebagai gantinya dan cara menghapusnya.",
    sections: [
      {
        heading: "Tidak ada cookie pelacak",
        body: [
          "Kami tidak memasang cookie iklan, cookie analitik pihak ketiga, atau cookie lintas situs. Tidak ada script pelacakan yang dimuat.",
        ],
      },
      {
        heading: "Yang disimpan di perangkat",
        body: [
          "pantrified.v1 menyimpan bahan, budget, preferensi, rencana menu, daftar belanja, dan riwayat aktivitas bila diizinkan.",
          "pantrified.theme menyimpan pilihan terang atau gelap, dan pantrified.locale menyimpan pilihan bahasa. Keduanya hanya berisi teks pendek.",
          "Service worker menyimpan cache berkas aplikasi agar layar utama tetap terbuka saat offline.",
        ],
      },
      {
        heading: "Pihak ketiga",
        body: [
          "Situs ini disajikan oleh GitHub Pages. GitHub dapat memakai penyimpanan atau log teknisnya sendiri sesuai kebijakan GitHub; pengelola demo tidak menambahkan pelacakan apa pun di atasnya.",
        ],
      },
      {
        heading: "Mengelola penyimpanan",
        body: [
          "Buka Pengaturan lalu pilih Hapus semua data untuk membersihkan sesi, bahan, dan riwayat di perangkat ini.",
          "Menghapus data situs lewat pengaturan browser juga menghapus preferensi tema, bahasa, dan cache offline. Aplikasi tetap bisa dipakai dan akan memulai sesi baru.",
        ],
      },
      {
        heading: "Perubahan",
        body: [
          "Jika suatu saat penyimpanan berubah, halaman ini akan diperbarui lebih dulu dan tanggal di atas akan mengikuti.",
        ],
      },
    ],
  },
};

const en: Record<LegalKind, LegalDoc> = {
  privacy: {
    title: "Privacy policy",
    intro:
      "Pantrified is a static demo that runs entirely on your device. There is no account, no application server, and no photo upload. This page explains what is stored and what is not.",
    sections: [
      {
        heading: "What stays on your device",
        body: [
          "Ingredients and quantities, budget and meal preferences, meal plans, grocery lists, and activity history (if you allow it) live in browser localStorage under pantrified.v1.",
          "Theme and language choices are stored separately under pantrified.theme and pantrified.locale. None of it is sent to a server.",
        ],
      },
      {
        heading: "Fridge photos",
        body: [
          "Photos are read in the browser only. The demo detector hashes the file to pick one of the sample scenes; the image contents are not analysed, stored, or uploaded.",
          "You can also use a sample fridge without uploading any photo.",
        ],
      },
      {
        heading: "Analytics and tracking",
        body: [
          "Analytics is off by default. There is no Google Analytics, ad pixel, or third-party service in this app.",
          "If you allow it, the app records simple events such as a chosen plan or an exported grocery list. Those events stay on your device, contain no photo content or free text, and can be exported or deleted from Settings.",
        ],
      },
      {
        heading: "Cookies",
        body: [
          "Pantrified uses no cookies, neither session nor tracking cookies. It relies only on localStorage and a service-worker cache for offline use.",
          "The cookie policy has the details.",
        ],
      },
      {
        heading: "Hosting",
        body: [
          "This static site is served by GitHub Pages. Like any web service, GitHub may log IP addresses and user agents in its server logs under GitHub's privacy policy. The demo maintainer has no access to those logs.",
        ],
      },
      {
        heading: "Your controls and rights",
        body: [
          "In Settings you can download all data as JSON, delete everything on this device, or turn the activity history off at any time.",
          "Clearing site data in your browser settings also removes the session, saved ingredients, and preferences. Deletion is immediate because there is no server copy.",
        ],
      },
      {
        heading: "Children",
        body: [
          "This demo is not aimed at children under 13 and never asks for a name, email address, or other personal data.",
        ],
      },
      {
        heading: "Changes and contact",
        body: [
          "This policy may be updated when app behaviour changes. The date above shows the version in force.",
          "Questions or reports can go to the project's GitHub Issues.",
        ],
      },
    ],
  },

  terms: {
    title: "Terms of use",
    intro:
      "By using Pantrified you agree to the simple rules on this page. Pantrified is a free portfolio demo, not a commercial service.",
    sections: [
      {
        heading: "What you get",
        body: [
          "Pantrified helps you choose meals from ingredients you already have, estimate the cost, and build a grocery list. Everything runs in the browser without an account.",
          "The demo may change, be limited, or be discontinued at any time without notice.",
        ],
      },
      {
        heading: "Not medical advice",
        body: [
          "Calories, protein, and allergen information are estimates from sample data. They may be incomplete and do not replace a product label or advice from a health professional.",
          "If you have an allergy, medical condition, or specific dietary need, check ingredients and composition yourself before cooking.",
        ],
      },
      {
        heading: "Prices and availability",
        body: [
          "Prices are market estimates with a fixed date, not official shop prices. The total on screen may differ at the till because of pack sizes, promotions, or location.",
          "The grocery list includes only ingredients that are missing from the fridge contents you confirmed.",
        ],
      },
      {
        heading: "Food safety",
        body: [
          "Make sure ingredients are fresh, clean, and cooked through. The app does not guarantee that any meal you cook is safe or fit to eat.",
        ],
      },
      {
        heading: "Reasonable use",
        body: [
          "Do not try to disrupt the site, flood it with requests, or use the demo for unlawful activity.",
        ],
      },
      {
        heading: "Intellectual property",
        body: [
          "The Pantrified code is available under the MIT licence. Recipe names, sample data, and the demo design are provided for portfolio and learning use.",
        ],
      },
      {
        heading: "No warranty and limitation of liability",
        body: [
          "The demo is provided as is. There is no guarantee that results are always accurate, uninterrupted, or permanently available.",
          "To the extent the law allows, the demo maintainer is not liable for losses arising from using or being unable to use the app.",
        ],
      },
      {
        heading: "Changes and governing law",
        body: [
          "These terms may be updated alongside the app. The version shown on this page is the one in force.",
          "These terms are governed by the laws of Indonesia.",
        ],
      },
    ],
  },

  cookies: {
    title: "Cookie policy",
    intro:
      "Pantrified uses no cookies. This page explains the local storage it uses instead and how to clear it.",
    sections: [
      {
        heading: "No tracking cookies",
        body: [
          "We set no advertising cookies, no third-party analytics cookies, and no cross-site cookies. No tracking script is loaded.",
        ],
      },
      {
        heading: "What is stored on the device",
        body: [
          "pantrified.v1 holds ingredients, budget, preferences, meal plans, grocery lists, and activity history when allowed.",
          "pantrified.theme holds the light or dark choice, and pantrified.locale holds the language choice. Both contain only a short string.",
          "A service worker caches app files so the main screen still opens offline.",
        ],
      },
      {
        heading: "Third parties",
        body: [
          "The site is served by GitHub Pages. GitHub may use its own technical storage or logs under its policies; the demo maintainer adds no tracking on top.",
        ],
      },
      {
        heading: "Managing storage",
        body: [
          "Open Settings and choose Delete all data to clear the session, ingredients, and history on this device.",
          "Clearing site data in your browser settings also removes the theme and language choices and the offline cache. The app keeps working and starts a fresh session.",
        ],
      },
      {
        heading: "Changes",
        body: [
          "If storage ever changes, this page will be updated first and the date above will follow.",
        ],
      },
    ],
  },
};

export const LEGAL: Record<Locale, Record<LegalKind, LegalDoc>> = { id, en };
