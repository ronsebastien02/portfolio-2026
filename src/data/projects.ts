import type { LocalizedText } from './site';

export type DeliverableCategory = 'brand-reels' | 'motion-graphics' | 'product-ads';

export const R2_PUBLIC_BASE = 'https://pub-71c779c5d6e3491281194d39fc5ba506.r2.dev';

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  client: string;
  title: LocalizedText;
  category: DeliverableCategory;
  industry: LocalizedText;
  industryShort: LocalizedText;
  duration: string;
  aspectRatio: '9:16';
  year: string;
  featuredInHero: boolean;
  placeholder: boolean;
  role: LocalizedText;
  tools: string[];
  toolsShort: string;
  credit: LocalizedText;
  summary: LocalizedText;
  alt: LocalizedText;
  caseBody: {
    context: LocalizedText;
    approach: LocalizedText;
    craft: LocalizedText;
    outcome: LocalizedText;
  };
  /** Local crisp WebP poster extracted from the real video */
  posterUrl: string;
  /** Lightweight 6-second silent hook loop MP4 on Cloudflare R2 (for Conveyor Belt & Mosaic Wall) */
  previewUrl: string;
  /** Full 1080x1920 audio MP4 on Cloudflare R2 (for Cinema Lightbox & Case Study page) */
  videoUrl: string;
}

export const projects: ProjectItem[] = [
  {
    id: 'imeal-packaging-motion',
    slug: 'imeal-packaging-motion',
    index: '01',
    client: 'i-meal',
    title: {
      en: 'From packaging to appetite motion',
      id: 'Dari packaging jadi bikin laper',
    },
    category: 'motion-graphics',
    industry: { en: 'Food and beverage', id: 'Makanan dan minuman' },
    industryShort: { en: 'F&B', id: 'F&B' },
    duration: '00:43',
    aspectRatio: '9:16',
    year: '2026',
    featuredInHero: true,
    placeholder: false,
    role: {
      en: 'Motion designer and vertical editor',
      id: 'Motion designer dan editor vertikal',
    },
    tools: ['After Effects', 'Photoshop', 'CapCut Pro'],
    toolsShort: 'AE, PS, CapCut',
    credit: { en: 'Agency production', id: 'Produksi agency' },
    summary: {
      en: 'High-energy F&B motion graphics turning static product packaging into an appetizing, scroll-stopping 9:16 visual hook.',
      id: 'Motion graphics F&B bertempo tinggi yang mengubah kemasan produk statis menjadi visual 9:16 yang menggugah selera dan langsung menahan scroll.',
    },
    alt: {
      en: 'i-meal packaging motion graphics reel vertical frame',
      id: 'Frame vertikal reels motion graphics kemasan i-meal',
    },
    caseBody: {
      context: {
        en: 'Food feeds move quickly and standard packaging shots rarely hold viewers past two seconds. The brief called for a motion-led 9:16 reel that immediately communicates taste and product appeal.',
        id: 'Feed kuliner bergerak sangat cepat dan foto kemasan biasa jarang menahan penonton lebih dari dua detik. Brief ini menuntut reels motion 9:16 yang langsung menyampaikan selera dan daya tarik produk.',
      },
      approach: {
        en: 'Cleaned and separated packaging layers in Photoshop, animated kinetic reveal transitions in After Effects, and paced the full 43-second edit around rhythmic sound cues.',
        id: 'Memisahkan elemen kemasan di Photoshop, merakit transisi gerak kinetik di After Effects, lalu menyusun ritme penuh 43 detik mengikuti ketukan audio.',
      },
      craft: {
        en: 'Dialed tight speed-graph curves on the opening hook (00:02 to 00:08) so pack transformations lock cleanly on beat within Instagram Reels safe zones.',
        id: 'Mengatur kurva speed-graph ketat pada hook pembuka (00:02 sampai 00:08) agar transformasi kemasan mengunci tepat di ketukan dalam zona aman Instagram Reels.',
      },
      outcome: {
        en: 'Shipped as a hero 9:16 motion reel for i-meal digital social campaigns.',
        id: 'Dirilis sebagai hero motion reel 9:16 untuk kampanye media sosial i-meal.',
      },
    },
    posterUrl: 'thumbnails/imeal-packaging-motion.webp',
    previewUrl: `${R2_PUBLIC_BASE}/imeal-packaging-motion-preview.mp4`,
    videoUrl: `${R2_PUBLIC_BASE}/imeal-packaging-motion-full.mp4`,
  },
  {
    id: 'imeal-shopping-motion',
    slug: 'imeal-shopping-motion',
    index: '02',
    client: 'i-meal',
    title: {
      en: 'Shopping experience motion reel',
      id: 'Motion shopping experience i-meal',
    },
    category: 'motion-graphics',
    industry: { en: 'Food and beverage', id: 'Makanan dan minuman' },
    industryShort: { en: 'F&B', id: 'F&B' },
    duration: '00:29',
    aspectRatio: '9:16',
    year: '2026',
    featuredInHero: true,
    placeholder: false,
    role: {
      en: 'Motion designer and vertical editor',
      id: 'Motion designer dan editor vertikal',
    },
    tools: ['After Effects', 'Photoshop', 'CapCut Pro'],
    toolsShort: 'AE, PS, CapCut',
    credit: { en: 'Agency production', id: 'Produksi agency' },
    summary: {
      en: 'Playful kinetic storytelling walking viewers through the i-meal shopping experience with crisp animated UI and product callouts.',
      id: 'Penceritaan kinetik yang membawa penonton menyusuri pengalaman belanja i-meal lewat animasi UI dan callout produk yang tajam.',
    },
    alt: {
      en: 'i-meal shopping experience motion graphics vertical frame',
      id: 'Frame vertikal motion graphics shopping experience i-meal',
    },
    caseBody: {
      context: {
        en: 'Explaining a retail shopping journey on vertical social feeds can easily feel flat. The goal was to make every touchpoint feel tactile, upbeat, and effortless to follow in under 30 seconds.',
        id: 'Menjelaskan alur pengalaman belanja di feed vertikal sering terasa datar. Tujuannya membuat setiap tahap terasa hidup, ceria, dan mudah diikuti di bawah 30 detik.',
      },
      approach: {
        en: 'Combined clean graphic cut-outs with brisk After Effects motion beats and rhythmic transitions built to keep eyes moving from hook to CTA.',
        id: 'Memadukan aset grafis bersih dengan ketukan motion After Effects yang lincah dan transisi ritmis untuk menjaga perhatian dari hook hingga CTA.',
      },
      craft: {
        en: 'Balanced bold kinetic typography with uncluttered negative space so product benefits stay legible even on smaller mobile viewports.',
        id: 'Menyeimbangkan tipografi kinetik tegas dengan ruang kosong yang rapi agar manfaat produk tetap terbaca jelas di layar ponsel kecil.',
      },
      outcome: {
        en: 'Delivered as a 29-second 9:16 motion showcase for brand awareness and retail engagement.',
        id: 'Dikirimkan sebagai showcase motion 9:16 berdurasi 29 detik untuk awareness dan engagement ritel.',
      },
    },
    posterUrl: 'thumbnails/imeal-shopping-motion.webp',
    previewUrl: `${R2_PUBLIC_BASE}/imeal-shopping-motion-preview.mp4`,
    videoUrl: `${R2_PUBLIC_BASE}/imeal-shopping-motion-full.mp4`,
  },
  {
    id: 'raditya-dika-podcast-shorts',
    slug: 'raditya-dika-podcast-shorts',
    index: '03',
    client: 'Raditya Dika',
    title: {
      en: 'Podcast shorts retention edit',
      id: 'Edit podcast shorts retensi tinggi',
    },
    category: 'brand-reels',
    industry: { en: 'Creator and media', id: 'Kreator dan media' },
    industryShort: { en: 'Creator', id: 'Kreator' },
    duration: '00:29',
    aspectRatio: '9:16',
    year: '2026',
    featuredInHero: true,
    placeholder: false,
    role: {
      en: 'Short-form video editor',
      id: 'Video editor short-form',
    },
    tools: ['CapCut Pro', 'Premiere Pro', 'After Effects'],
    toolsShort: 'CapCut, Pr, AE',
    credit: { en: 'Selected shorts edit', id: 'Karya shorts pilihan' },
    summary: {
      en: 'Tight comedic timing, dynamic punch-in framing, and rhythmic captions built to maximize watch-through on vertical podcast clips.',
      id: 'Timing komedi yang presisi, punch-in dinamis, dan teks ritmis untuk memaksimalkan durasi tonton pada klip podcast vertikal.',
    },
    alt: {
      en: 'Raditya Dika podcast shorts edit vertical frame',
      id: 'Frame vertikal edit shorts podcast Raditya Dika',
    },
    caseBody: {
      context: {
        en: 'Long-form podcasts rely on sharp short-form hooks to pull new viewers into full episodes. Dead air or slow visual phrasing causes instant drop-off.',
        id: 'Podcast berdurasi panjang mengandalkan klip pendek yang tajam untuk menarik penonton baru ke episode penuh. Jeda kosong atau ritme lambat langsung memicu skip.',
      },
      approach: {
        en: 'Tightened conversational cadence frame-by-frame, layered subtle visual emphasis on punchlines, and kept subtitle hierarchy effortless to scan without sound.',
        id: 'Memadatkan ritme percakapan frame demi frame, menambahkan penekanan visual halus pada punchline, serta menjaga keterbacaan subtitle meski tanpa suara.',
      },
      craft: {
        en: 'Anchored visual accents cleanly around the 00:09 to 00:15 highlight window so facial expressions stay unobstructed and comedic delivery hits naturally.',
        id: 'Menempatkan aksen visual secara bersih di sekitar momen puncak 00:09 hingga 00:15 agar ekspresi tetap lega dan penyampaian komedi terasa natural.',
      },
      outcome: {
        en: 'Formatted as a 29-second 9:16 short ready for Reels, TikTok, and YouTube Shorts.',
        id: 'Dikemas sebagai video pendek 9:16 berdurasi 29 detik siap tayang di Reels, TikTok, dan YouTube Shorts.',
      },
    },
    posterUrl: 'thumbnails/raditya-dika-podcast-shorts.webp',
    previewUrl: `${R2_PUBLIC_BASE}/raditya-dika-podcast-shorts-preview.mp4`,
    videoUrl: `${R2_PUBLIC_BASE}/raditya-dika-podcast-shorts-full.mp4`,
  },
  {
    id: 'olah-tren-affiliate',
    slug: 'olah-tren-affiliate',
    index: '04',
    client: 'OLAH Media',
    title: {
      en: 'Affiliate trends editorial reel',
      id: 'Reels editorial tren affiliate',
    },
    category: 'brand-reels',
    industry: { en: 'Lifestyle and media', id: 'Gaya hidup dan media' },
    industryShort: { en: 'Media', id: 'Media' },
    duration: '00:38',
    aspectRatio: '9:16',
    year: '2026',
    featuredInHero: true,
    placeholder: false,
    role: {
      en: 'Vertical video editor',
      id: 'Video editor vertikal',
    },
    tools: ['CapCut Pro', 'Photoshop', 'After Effects'],
    toolsShort: 'CapCut, PS, AE',
    credit: { en: 'Agency production', id: 'Produksi agency' },
    summary: {
      en: 'Fast-paced digital media commentary pairing crisp B-roll cutaways, visual callouts, and sharp editorial pacing.',
      id: 'Konten media digital bertempo cepat yang memadukan B-roll tajam, callout visual informatif, dan ritme editorial yang padat.',
    },
    alt: {
      en: 'OLAH Media affiliate trends vertical editorial reel frame',
      id: 'Frame vertikal reels editorial tren affiliate OLAH Media',
    },
    caseBody: {
      context: {
        en: 'Media commentary reels have to deliver insight rapidly while feeling visually current. Talking-head clips alone quickly lose momentum across a 38-second runtime.',
        id: 'Reels ulasan media harus menyampaikan wawasan dengan cepat sambil tetap terasa segar secara visual. Klip talking-head saja cepat kehilangan momentum sepanjang 38 detik.',
      },
      approach: {
        en: 'Built an energetic opening hook in the first six seconds, backed by structured B-roll inserts, kinetic text emphasis, and clean visual transitions.',
        id: 'Membangun hook pembuka energik pada enam detik pertama, didukung sisipan B-roll terstruktur, penekanan teks kinetik, dan transisi yang bersih.',
      },
      craft: {
        en: 'Kept consistent visual rhythm and sound-effect punctuation on every topic pivot so viewers follow the argument effortlessly to the closing line.',
        id: 'Menjaga ritme visual dan aksen efek suara yang konsisten di setiap perpindahan poin agar penonton mengikuti alur pembahasan sampai akhir.',
      },
      outcome: {
        en: 'Published as a 38-second 9:16 editorial reel for OLAH Media social channels.',
        id: 'Ditayangkan sebagai reels editorial 9:16 berdurasi 38 detik pada kanal media sosial OLAH Media.',
      },
    },
    posterUrl: 'thumbnails/olah-tren-affiliate.webp',
    previewUrl: `${R2_PUBLIC_BASE}/olah-tren-affiliate-preview.mp4`,
    videoUrl: `${R2_PUBLIC_BASE}/olah-tren-affiliate-full.mp4`,
  },
  {
    id: 'dayagro-product-reel',
    slug: 'dayagro-product-reel',
    index: '05',
    client: 'Dayagro',
    title: {
      en: 'Brand story and product reel',
      id: 'Reels cerita brand dan produk',
    },
    category: 'product-ads',
    industry: { en: 'Agribusiness and product', id: 'Agribisnis dan produk' },
    industryShort: { en: 'Product', id: 'Produk' },
    duration: '01:13',
    aspectRatio: '9:16',
    year: '2026',
    featuredInHero: true,
    placeholder: false,
    role: {
      en: 'Vertical video editor and finishing',
      id: 'Editor video vertikal dan finishing',
    },
    tools: ['Premiere Pro', 'CapCut Pro', 'Photoshop'],
    toolsShort: 'Pr, CapCut, PS',
    credit: { en: 'Commercial production', id: 'Produksi komersial' },
    summary: {
      en: 'Crisp 50fps-sourced product storytelling blending clean pacing, clear benefit highlights, and polished commercial color finishing.',
      id: 'Penceritaan produk dari footage 50fps yang memadukan ritme rapi, sorotan manfaat jelas, dan color finishing komersial.',
    },
    alt: {
      en: 'Dayagro commercial product reel vertical frame',
      id: 'Frame vertikal reels produk komersial Dayagro',
    },
    caseBody: {
      context: {
        en: 'Longer vertical product explainers (over one minute) require deliberate pacing shifts so viewers stay engaged through every functional benefit.',
        id: 'Video produk vertikal berdurasi di atas satu menit membutuhkan variasi tempo yang terukur agar penonton tetap menyimak tiap keunggulan produk.',
      },
      approach: {
        en: 'Leveraged crisp 50fps footage for smooth visual flow, broke key product proof points into clean chapters, and anchored the mid-reel highlight (00:32 to 00:38) for peak visual impact.',
        id: 'Memanfaatkan kelancaran footage 50fps, memecah poin keunggulan produk menjadi segmen ringkas, dan menonjolkan momen puncak (00:32 hingga 00:38) sebagai jangkar visual.',
      },
      craft: {
        en: 'Balanced outdoor exposure shifts and sharpened product readability so technical advantages feel approachable on mobile screens.',
        id: 'Menyeimbangkan perubahan pencahayaan luar ruang dan memperjelas informasi produk agar terasa mudah dipahami di layar ponsel.',
      },
      outcome: {
        en: 'Delivered as a full 73-second 9:16 commercial master optimized for social distribution.',
        id: 'Dikirimkan sebagai master komersial 9:16 berdurasi 73 detik siap distribusi media sosial.',
      },
    },
    posterUrl: 'thumbnails/dayagro-product-reel.webp',
    previewUrl: `${R2_PUBLIC_BASE}/dayagro-product-reel-preview.mp4`,
    videoUrl: `${R2_PUBLIC_BASE}/dayagro-product-reel-full.mp4`,
  },
  {
    id: 'project-orca-reel',
    slug: 'project-orca-reel',
    index: '06',
    client: 'Project Orca',
    title: {
      en: 'Visual showcase vertical edit',
      id: 'Edit visual showcase vertikal',
    },
    category: 'product-ads',
    industry: { en: 'Digital campaign', id: 'Kampanye digital' },
    industryShort: { en: 'Campaign', id: 'Kampanye' },
    duration: '00:40',
    aspectRatio: '9:16',
    year: '2026',
    featuredInHero: true,
    placeholder: false,
    role: {
      en: 'Vertical video editor and motion',
      id: 'Editor video vertikal dan motion',
    },
    tools: ['CapCut Pro', 'After Effects', 'Premiere Pro'],
    toolsShort: 'CapCut, AE, Pr',
    credit: { en: 'Selected commercial edit', id: 'Karya komersial pilihan' },
    summary: {
      en: 'Punchy 40-second vertical showcase pairing rhythmic beat cuts, clean visual pacing, and a standout mid-reel showcase sequence.',
      id: 'Showcase vertikal 40 detik yang memadukan potongan mengikuti ketukan, ritme visual bersih, dan sekuens pamer produk yang kuat.',
    },
    alt: {
      en: 'Project Orca vertical commercial edit frame',
      id: 'Frame vertikal edit komersial Project Orca',
    },
    caseBody: {
      context: {
        en: 'Campaign showcase reels need immediate visual authority and tight pacing so every transition pushes momentum forward.',
        id: 'Reels showcase kampanye membutuhkan daya tarik visual instan dan tempo yang terus mendorong momentum dari awal hingga akhir.',
      },
      approach: {
        en: 'Edited around dynamic rhythmic cuts and crisp motion accents, building toward the core visual showcase beat from 00:16 to 00:22.',
        id: 'Diedit mengikuti potongan ritmis dinamis dan aksen motion tajam, membangun momentum menuju sekuens visual inti pada detik 00:16 sampai 00:22.',
      },
      craft: {
        en: 'Maintained clean framing and balanced audio dynamics for consistent playback across Instagram Reels and mobile ad placements.',
        id: 'Menjaga komposisi frame yang bersih serta keseimbangan dinamika audio untuk penayangan optimal di Instagram Reels dan penempatan iklan mobile.',
      },
      outcome: {
        en: 'Shipped as a 40-second 9:16 campaign reel master.',
        id: 'Dirilis sebagai master campaign reel 9:16 berdurasi 40 detik.',
      },
    },
    posterUrl: 'thumbnails/project-orca-reel.webp',
    previewUrl: `${R2_PUBLIC_BASE}/project-orca-reel-preview.mp4`,
    videoUrl: `${R2_PUBLIC_BASE}/project-orca-reel-full.mp4`,
  },
];
