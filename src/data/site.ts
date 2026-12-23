// Assumptions & placeholders for owner replacement:
// - contact email, LinkedIn URL, and WhatsApp number use clearly marked placeholders
// - Project stills (.webp) are generated editorial stand-ins until real Cloudflare R2 MP4s & frames are uploaded
// - Identity (Jauhar Zahron, Short-Form Video Editor Specialist), all 21 brand logos,
//   toolstack (Premiere Pro, After Effects, Photoshop, CapCut Pro), 99% vertical focus,
//   and ~8 daily agency throughput are real facts supplied by the owner.

export type Locale = 'en' | 'id';

export interface LocalizedText {
  en: string;
  id: string;
}

export const siteConfig = {
  // =========================================================================
  // EDITABLE IDENTITY — Replace placeholders below with your real info
  // =========================================================================
  name: 'JAUHAR ZAHRON',
  displayName: 'Jauhar Zahron',
  placeholderIdentity: false,
  roleTitle: {
    en: 'Short-Form Video Editor Specialist',
    id: 'Short-Form Video Editor Specialist',
  },
  location: {
    en: 'Jakarta, Indonesia (UTC+7)',
    id: 'Jakarta, Indonesia (WIB)',
  },
  proofTag: {
    en: '500+ brand reels',
    id: '500+ brand reels',
  },

  // =========================================================================
  // CONTACT LINKS — Replace with your real Email, LinkedIn, and WhatsApp
  // =========================================================================
  contact: {
    email: 'hello@jauharzahron.example',
    linkedinUrl: 'https://www.linkedin.com/in/your-profile',
    linkedinLabel: 'linkedin.com/in/your-profile',
    whatsappNumber: '6281200000000',
    whatsappDisplay: '+62 812 0000 0000',
    whatsappMessage: {
      en: 'Hi, I reviewed your 9:16 vertical video portfolio and would like to discuss a project or remote role.',
      id: 'Halo, saya melihat portofolio video vertikal 9:16 kamu dan ingin berdiskusi mengenai proyek atau kerja sama remote.',
    },
  },

  // =========================================================================
  // OPTIONAL SHOWREEL 2026 SLOT — Set enabled: true & paste Cloudflare R2 URL
  // =========================================================================
  showreel: {
    enabled: false,
    duration: '00:45',
    videoUrl: '',
    posterUrl: 'thumbnails/imeal-packaging-motion.webp',
    title: {
      en: '2026 Vertical Showreel',
      id: 'Showreel Vertikal 2026',
    },
  },

  // =========================================================================
  // OPTIONAL CV / RESUME BUTTON — Drop public/cv.pdf and set enabled: true
  // =========================================================================
  cv: {
    enabled: false,
    fileUrl: 'cv.pdf',
    label: {
      en: 'Download resume (PDF)',
      id: 'Unduh CV (PDF)',
    },
  },

  // =========================================================================
  // VERIFIED AGENCY PRODUCTION FACTS
  // =========================================================================
  facts: [
    {
      value: '500+',
      label: {
        en: 'Agency reels delivered',
        id: 'Video agency diproduksi',
      },
    },
    {
      value: '99%',
      label: {
        en: '9:16 vertical format',
        id: 'Format vertikal 9:16',
      },
    },
    {
      value: '21',
      label: {
        en: 'Consumer brands cut',
        id: 'Brand terkemuka ditangani',
      },
    },
    {
      value: { en: '~8/day', id: '~8/hari' },
      label: {
        en: 'Agency daily capacity',
        id: 'Kapasitas edit harian',
      },
    },
  ],

  // =========================================================================
  // TOOLSTACK (Hybrid High-Volume + Commercial Finishing)
  // =========================================================================
  tools: [
    {
      name: 'Adobe Premiere Pro',
      role: {
        en: 'Color grading, audio balance, and commercial finishing.',
        id: 'Color grading, penataan audio, dan finishing komersial.',
      },
    },
    {
      name: 'Adobe After Effects',
      role: {
        en: 'Custom motion graphics, product callouts, and kinetic type.',
        id: 'Motion graphics kustom, callout produk, dan tipografi kinetik.',
      },
    },
    {
      name: 'Adobe Photoshop',
      role: {
        en: 'Key visuals, photo manipulation, cut-outs, and campaign posters.',
        id: 'Key visual, manipulasi foto, aset grafis, dan poster kampanye.',
      },
    },
    {
      name: 'CapCut Pro',
      role: {
        en: 'Fast daily social assembly for up to 8 brand edits per day.',
        id: 'Perakitan cepat konten harian hingga 8 video brand per hari.',
      },
    },
  ],

  // =========================================================================
  // BILINGUAL INTERFACE COPY (Plain voice, sentence case, zero em-dashes)
  // =========================================================================
  copy: {
    meta: {
      title: {
        en: 'Short-Form Video Editor Specialist',
        id: 'Short-Form Video Editor Specialist',
      },
      description: {
        en: 'Jauhar Zahron, ex-agency short-form video editor specialist cutting 9:16 Reels, motion graphics, and paid social ads across 21 leading brands.',
        id: 'Jauhar Zahron, spesialis video editor short-form eks-agency untuk Reels 9:16, motion graphics, dan iklan sosial di 21 brand terkemuka.',
      },
    },
    nav: {
      skip: { en: 'Skip to content', id: 'Lompat ke konten utama' },
      works: { en: 'Reels', id: 'Karya' },
      performance: { en: 'Results', id: 'Performa' },
      clients: { en: 'Clients', id: 'Klien' },
      practice: { en: 'Services', id: 'Layanan' },
      contact: { en: 'Contact', id: 'Kontak' },
    },
    hero: {
      headline: {
        en: 'Vertical video editing built for brand scale.',
        id: 'Editing video vertikal berstandar brand besar.',
      },
      sentence: {
        en: 'Ex-agency editor cutting 9:16 Reels, motion graphics, and ads across 21 brands.',
        id: 'Editor eks-agency untuk Reels 9:16, motion graphics, dan iklan bagi 21 brand.',
      },
      ctaPrimary: {
        en: 'Watch selected reels',
        id: 'Lihat karya pilihan',
      },
      ctaShowreel: {
        en: 'Play 2026 showreel',
        id: 'Putar showreel 2026',
      },
      ctaSecondary: {
        en: 'Start a project',
        id: 'Mulai diskusi',
      },
      stripLabel: {
        en: 'Contact sheet (9:16)',
        id: 'Lembar pilihan (9:16)',
      },
      watch: {
        en: 'Watch',
        id: 'Putar',
      },
      prevStrip: {
        en: 'Scroll contact sheet left',
        id: 'Geser galeri ke kiri',
      },
      nextStrip: {
        en: 'Scroll contact sheet right',
        id: 'Geser galeri ke kanan',
      },
    },
    works: {
      heading: {
        en: 'Selected 9:16 reels',
        id: 'Karya vertikal pilihan',
      },
      subheading: {
        en: 'Curated cuts from hundreds of agency deliveries. Every frame loops its opening hook; click any reel for full sound and production notes.',
        id: 'Kurasi pilihan dari ratusan video agency. Setiap frame langsung memutar hook-nya; klik karya mana saja untuk versi penuh bersuara dan catatan produksi.',
      },
      filters: {
        all: { en: 'All reels', id: 'Semua' },
        'brand-reels': { en: 'Brand reels', id: 'Brand reels' },
        'motion-graphics': { en: 'Motion graphics', id: 'Motion graphics' },
        'product-ads': { en: 'Product ads', id: 'Iklan produk' },
      },
      readCase: {
        en: 'Case study',
        id: 'Detail proyek',
      },
      preview: {
        en: 'Preview',
        id: 'Putar',
      },
    },
    performance: {
      heading: {
        en: 'Campaign reach and views',
        id: 'Jangkauan kampanye dan views',
      },
      subheading: {
        en: 'Selected commercial edits scaled through paid social and TikTok Spark Ads. Click any card to view the live post.',
        id: 'Karya komersial pilihan yang didorong melalui kampanye iklan berbayar dan TikTok Spark Ads. Klik kartu mana saja untuk melihat postingan aslinya.',
      },
      topPerformer: {
        en: 'Top reach',
        id: 'Jangkauan tertinggi',
      },
      paidTag: {
        en: 'TikTok Spark Ads',
        id: 'TikTok Spark Ads',
      },
      openOnTikTok: {
        en: 'Watch on TikTok',
        id: 'Lihat di TikTok',
      },
      openShort: {
        en: 'TikTok',
        id: 'TikTok',
      },
      viewsWord: {
        en: 'views',
        id: 'views',
      },
      likes: {
        en: 'likes',
        id: 'suka',
      },
      saves: {
        en: 'saves',
        id: 'simpan',
      },
    },
    clients: {
      heading: {
        en: 'Brands I have edited for',
        id: 'Brand yang pernah saya tangani',
      },
      subheading: {
        en: 'Twenty-one consumer, beauty, food, automotive, and tech brands across agency retainers.',
        id: 'Dua puluh satu brand FMCG, kecantikan, F&B, otomotif, dan teknologi lintas kampanye agency.',
      },
    },
    practice: {
      heading: {
        en: 'How we work together',
        id: 'Model kerja sama',
      },
      subheading: {
        en: 'Agency turnaround speed without agency overhead. Pragmatic tool selection matched to each brief.',
        id: 'Kecepatan produksi skala agency tanpa birokrasi berbelit, dengan pemilihan perangkat yang tepat untuk tiap brief.',
      },
      toolHeading: {
        en: 'Production pipeline',
        id: 'Alur perangkat produksi',
      },
      models: [
        {
          index: '01',
          title: { en: 'Monthly retainer', id: 'Monthly retainer' },
          audience: { en: 'Brands and agencies', id: 'Brand dan agency' },
          description: {
            en: 'Reliable weekly batches of 9:16 Reels, TikToks, and paid social hook variations built inside your existing brand guidelines.',
            id: 'Pasokan batch mingguan Reels 9:16, TikTok, dan variasi hook iklan berbayar yang patuh pada panduan visual brand Anda.',
          },
          scope: {
            en: 'Scheduled weekly delivery, hook A/B cuts, organized project handoff.',
            id: 'Pengiriman mingguan terjadwal, variasi hook A/B, penyerahan file rapi.',
          },
        },
        {
          index: '02',
          title: { en: 'Campaign sprint', id: 'Sprint kampanye' },
          audience: { en: 'Launches and motion', id: 'Peluncuran dan motion' },
          description: {
            en: 'Focused vertical hero edits, After Effects motion reels, and product launch commercials with Premiere color finishing and Photoshop key visuals.',
            id: 'Editing hero vertikal, motion graphics reels di After Effects, serta iklan peluncuran produk lengkap dengan color grading Premiere dan aset Photoshop.',
          },
          scope: {
            en: 'Custom After Effects motion, color grading, clean sound design, key visuals.',
            id: 'Motion kustom After Effects, color grading, sound design bersih, key visual.',
          },
        },
        {
          index: '03',
          title: { en: 'Full-time remote (WFH)', id: 'Full-time remote (WFH)' },
          audience: { en: 'Global and local teams', id: 'Tim global dan lokal' },
          description: {
            en: 'Ready to embed directly into remote creative teams. Proven on daily high-volume schedules with clear async reporting across time zones.',
            id: 'Siap langsung masuk ke alur kerja tim kreatif remote. Terbiasa dengan jadwal produksi harian padat dan komunikasi asinkron lintas zona waktu.',
          },
          scope: {
            en: 'Async workflow (Slack, Notion, Frame.io, Drive), ~8 edits/day capacity.',
            id: 'Alur asinkron (Slack, Notion, Frame.io, Drive), kapasitas ~8 edit/hari.',
          },
        },
      ],
    },
    about: {
      heading: {
        en: 'Leaving the agency floor, keeping the discipline.',
        id: 'Keluar dari agency, membawa standar produksinya.',
      },
      paragraphs: {
        en: [
          'Over the past years inside a fast-paced creative agency, I edited hundreds of vertical commercials and social reels for major FMCG, beauty, food, and automotive brands, often shipping up to eight edits in a single day without letting pacing or brand taste slip.',
          'Now transitioning into independent freelance retainers and full-time remote roles, I pair rapid daily assembly in CapCut Pro with custom motion graphics in After Effects, color finishing in Premiere Pro, and photo manipulation in Photoshop.',
        ],
        id: [
          'Selama bekerja di creative agency bertempo tinggi, saya mengedit ratusan hingga ribuan video vertikal untuk brand besar di sektor FMCG, beauty, F&B, dan otomotif, dengan kapasitas harian hingga delapan video tanpa mengorbankan ritme dan standar brand.',
          'Kini melangkah ke jalur freelance retainer dan pekerjaan full-time remote, saya memadukan kecepatan perakitan harian di CapCut Pro dengan motion graphics kustom di After Effects, color grading di Premiere Pro, serta olah visual di Photoshop.',
        ],
      },
      contactHeading: {
        en: 'Book a project or role',
        id: 'Mulai diskusi proyek atau posisi remote',
      },
      contactSub: {
        en: 'Share your brief, volume target, or remote role details. Replies within 24 hours.',
        id: 'Kirimkan brief, target volume bulanan, atau detail posisi remote. Balasan maksimal 24 jam.',
      },
      copyEmail: { en: 'Copy address', id: 'Salin email' },
      copied: { en: 'Copied', id: 'Tersalin' },
      emailCta: { en: 'Send email', id: 'Kirim email' },
    },
    lightbox: {
      client: { en: 'Client', id: 'Klien' },
      industry: { en: 'Industry', id: 'Industri' },
      role: { en: 'Role', id: 'Peran' },
      tools: { en: 'Tools', id: 'Perangkat' },
      cta: { en: 'Inquire about a similar edit', id: 'Diskusikan video serupa' },
      readCase: { en: 'Open full case study', id: 'Buka detail proyek lengkap' },
      prev: { en: 'Previous', id: 'Sebelumnya' },
      next: { en: 'Next', id: 'Berikutnya' },
      close: { en: 'Close', id: 'Tutup' },
      standinHeading: {
        en: 'Vertical 9:16 stream slot',
        id: 'Slot video vertikal 9:16',
      },
      standinNote: {
        en: 'Ready for direct zero-watermark Cloudflare R2 MP4 playback.',
        id: 'Siap memutar langsung file MP4 dari Cloudflare R2 tanpa watermark.',
      },
    },
    caseStudy: {
      back: { en: 'Back to all reels', id: 'Kembali ke semua karya' },
      year: { en: 'Year', id: 'Tahun' },
      context: { en: 'Context', id: 'Konteks' },
      approach: { en: 'Editing approach', id: 'Pendekatan editing' },
      craft: { en: 'Craft details', id: 'Detail teknis' },
      outcome: { en: 'Deliverable', id: 'Hasil pengiriman' },
      nextProject: { en: 'Next reel', id: 'Karya berikutnya' },
      watchHint: {
        en: '9:16 Vertical Master (24fps)',
        id: 'Master Vertikal 9:16 (24fps)',
      },
    },
    footer: {
      colophon: {
        en: 'Set in Archivo and Switzer. Built for fast 9:16 playback via Cloudflare R2.',
        id: 'Tipografi Archivo dan Switzer. Dioptimalkan untuk pemutaran 9:16 cepat via Cloudflare R2.',
      },
      backToTop: {
        en: 'Top',
        id: 'Ke atas',
      },
    },
  },
} as const;
