import type { LocalizedText } from './site';

export type DeliverableCategory = 'brand-reels' | 'motion-graphics' | 'product-ads';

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
  posterUrl: string;
  videoUrl: string;
}

export const projects: ProjectItem[] = [
  {
    id: 'imeal-motion-reels',
    slug: 'imeal-motion-reels',
    index: '01',
    client: 'i-meal',
    title: {
      en: 'Kinetic motion graphics reels',
      id: 'Motion graphics reels kinetik',
    },
    category: 'motion-graphics',
    industry: { en: 'Food and beverage', id: 'Makanan dan minuman' },
    industryShort: { en: 'F&B', id: 'F&B' },
    duration: '00:24',
    aspectRatio: '9:16',
    year: '2026',
    featuredInHero: true,
    placeholder: true,
    role: {
      en: 'Motion designer and vertical editor',
      id: 'Motion designer dan editor vertikal',
    },
    tools: ['After Effects', 'Photoshop', 'CapCut Pro'],
    toolsShort: 'AE, PS, CapCut',
    credit: { en: 'Agency production', id: 'Produksi agency' },
    summary: {
      en: 'Snappy ingredient cut-outs and kinetic type loops built to stop scroll within two seconds on Instagram Reels.',
      id: 'Potongan visual bahan makanan dan tipografi kinetik cepat untuk menahan perhatian dalam dua detik pertama di Instagram Reels.',
    },
    alt: {
      en: 'Editorial overhead studio still of fresh culinary ingredients in crisp directional light on warm terracotta backdrop',
      id: 'Visual studio editorial bahan kuliner segar dengan pencahayaan tegas di atas latar terakota hangat',
    },
    caseBody: {
      context: {
        en: 'Food social feeds move fast and static product photos rarely hold attention past the opening second. The brand needed recurring motion-led 9:16 reels capable of turning everyday product assets into punchy stories.',
        id: 'Feed media sosial kuliner bergerak sangat cepat dan foto produk statis jarang menahan perhatian lewat detik pertama. Brand membutuhkan seri reels 9:16 berbasis motion untuk menghidupkan aset produk harian.',
      },
      approach: {
        en: 'Isolated key food silhouettes in Photoshop, built modular rhythmic comps in After Effects, and finished beat-matched cuts and captions rapidly in CapCut Pro to sustain agency weekly calendars.',
        id: 'Memisahkan siluet produk di Photoshop, merakit komposisi gerak modular di After Effects, lalu menyelaraskan potongan ritmis dan teks secara cepat di CapCut Pro demi menjaga ritme tayang mingguan agency.',
      },
      craft: {
        en: 'Tightened easing curves on every typography entrance so text locks cleanly on the beat, keeping safe margins clear of Instagram Reels interface overlays.',
        id: 'Mengatur kurva easing ketat pada tiap kemunculan tipografi agar mengunci tepat di ketukan audio, sambil menjaga area aman dari tombol antarmuka Instagram Reels.',
      },
      outcome: {
        en: 'Delivered as a repeatable 9:16 motion series across ongoing F&B social campaigns.',
        id: 'Dikirimkan sebagai seri reels motion 9:16 berkelanjutan untuk kampanye media sosial F&B.',
      },
    },
    posterUrl: 'thumbnails/proj-01-imeal.webp',
    videoUrl: '',
  },
  {
    id: 'ellips-haircare-campaign',
    slug: 'ellips-haircare-campaign',
    index: '02',
    client: 'Ellips Haircare',
    title: {
      en: 'Silky shine campaign reels',
      id: 'Reels kampanye kilau rambut',
    },
    category: 'brand-reels',
    industry: { en: 'Beauty and haircare', id: 'Kecantikan dan perawatan rambut' },
    industryShort: { en: 'Beauty', id: 'Kecantikan' },
    duration: '00:30',
    aspectRatio: '9:16',
    year: '2026',
    featuredInHero: true,
    placeholder: true,
    role: {
      en: 'Lead vertical editor and color finishing',
      id: 'Lead editor vertikal dan color finishing',
    },
    tools: ['Premiere Pro', 'CapCut Pro', 'Photoshop'],
    toolsShort: 'Pr, PS, CapCut',
    credit: { en: 'Agency production', id: 'Produksi agency' },
    summary: {
      en: 'Luminous haircare pacing pairing macro texture cuts with warm skin-safe color grading for beauty audiences.',
      id: 'Ritme editorial kecantikan yang memadukan potongan tekstur makro dan color grading hangat untuk audiens perawatan rambut.',
    },
    alt: {
      en: 'Macro beauty studio still of flowing dark glossy hair catching warm sunlight and golden serum droplets',
      id: 'Visual studio makro rambut gelap berkilau terkena cahaya matahari hangat dan tetesan serum keemasan',
    },
    caseBody: {
      context: {
        en: 'Haircare reels live or die on visible texture and light roll-off. Over-compressed edits flatten shine and weaken perceived product quality.',
        id: 'Reels perawatan rambut sangat bergantung pada tekstur visual dan pantulan cahaya. Editing yang kurang rapi membuat kilau rambut hilang dan menurunkan kesan kualitas produk.',
      },
      approach: {
        en: 'Structured a calm three-beat hook opening on macro motion, followed by clean product benefit cards and balanced color finishing in Premiere Pro.',
        id: 'Menyusun hook tiga ketukan yang tenang dimulai dari gerak makro, dilanjutkan kartu keunggulan produk yang bersih dan penyelarasan warna di Premiere Pro.',
      },
      craft: {
        en: 'Preserved highlight warmth across hair strands while matching exposure jumps between studio product inserts and talent footage.',
        id: 'Menjaga kehangatan highlight pada helai rambut sekaligus menyamakan eksposur antara shot produk studio dan rekaman talent.',
      },
      outcome: {
        en: 'Shipped in 9:16 master and paid-social cutdowns for campaign rollout.',
        id: 'Dirilis dalam format master 9:16 beserta potongan singkat untuk distribusi iklan sosial.',
      },
    },
    posterUrl: 'thumbnails/proj-02-ellips.webp',
    videoUrl: '',
  },
  {
    id: 'totalenergies-performance',
    slug: 'totalenergies-performance',
    index: '03',
    client: 'TotalEnergies',
    title: {
      en: 'Engine protection paid social',
      id: 'Iklan sosial proteksi mesin',
    },
    category: 'product-ads',
    industry: { en: 'Automotive and energy', id: 'Otomotif dan energi' },
    industryShort: { en: 'Automotive', id: 'Otomotif' },
    duration: '00:20',
    aspectRatio: '9:16',
    year: '2026',
    featuredInHero: true,
    placeholder: true,
    role: {
      en: 'Vertical editor and motion callouts',
      id: 'Editor vertikal dan callout motion',
    },
    tools: ['CapCut Pro', 'After Effects', 'Premiere Pro'],
    toolsShort: 'AE, Pr, CapCut',
    credit: { en: 'Agency production', id: 'Produksi agency' },
    summary: {
      en: 'Speed-ramped automotive footage paired with technical specification overlays built for immediate mobile clarity.',
      id: 'Footage otomotif dengan speed-ramp tegas dipadukan overlay spesifikasi teknis yang langsung terbaca di layar ponsel.',
    },
    alt: {
      en: 'Low-angle nocturnal automotive motion still showing a performance car wheel and red light trails over wet asphalt',
      id: 'Visual otomotif malam hari bersudut rendah menampilkan roda mobil dan jejak lampu merah di atas aspal basah',
    },
    caseBody: {
      context: {
        en: 'Automotive lubricant buyers look for concrete performance assurance in seconds. Paid social creatives needed punch without cluttering small vertical screens.',
        id: 'Pembeli pelumas otomotif mencari kepastian performa dalam hitungan detik. Materi iklan sosial harus bertenaga tanpa membuat layar vertikal terasa penuh sesak.',
      },
      approach: {
        en: 'Opened with high-contrast road motion, locked clean technical callout labels onto key product frames, and closed on an unmistakable packshot.',
        id: 'Membuka video dengan gerak jalanan berkontras tinggi, mengunci label spesifikasi teknis pada frame kunci, lalu menutup dengan packshot produk yang tegas.',
      },
      craft: {
        en: 'Paired engine acoustics with subtle riser cues and high-contrast white typography designed to stay legible even on muted autoplay feeds.',
        id: 'Memadukan suara mesin dengan aksen audio halus serta tipografi putih berkontras tinggi agar tetap terbaca meski diputar tanpa suara di feed.',
      },
      outcome: {
        en: 'Delivered as 20-second vertical ad masters and 10-second retargeting hooks.',
        id: 'Dikirimkan sebagai master iklan vertikal 20 detik serta variasi hook retargeting 10 detik.',
      },
    },
    posterUrl: 'thumbnails/proj-03-totalenergies.webp',
    videoUrl: '',
  },
  {
    id: 'kose-beauty-editorial',
    slug: 'kose-beauty-editorial',
    index: '04',
    client: 'Kosé (EVI)',
    title: {
      en: 'Japanese skincare routine reel',
      id: 'Reels rutinitas skincare Jepang',
    },
    category: 'brand-reels',
    industry: { en: 'Beauty and skincare', id: 'Kecantikan dan skincare' },
    industryShort: { en: 'Skincare', id: 'Skincare' },
    duration: '00:28',
    aspectRatio: '9:16',
    year: '2026',
    featuredInHero: true,
    placeholder: true,
    role: {
      en: 'Vertical video editor and color grading',
      id: 'Editor video vertikal dan color grading',
    },
    tools: ['Premiere Pro', 'CapCut Pro'],
    toolsShort: 'Pr, CapCut',
    credit: { en: 'Agency production', id: 'Produksi agency' },
    summary: {
      en: 'Restrained Japanese beauty storytelling built on water reflections, tactile pacing, and clean typographic hierarchy.',
      id: 'Penceritaan skincare Jepang yang tenang bertumpu pada pantulan air, ritme halus, dan hierarki tipografi yang rapi.',
    },
    alt: {
      en: 'Minimalist frosted cobalt and clear glass skincare bottle resting on rippled water with sunlight caustics on cool stone',
      id: 'Botol skincare kaca buram biru kobalt di atas air beriak dengan pantulan cahaya matahari di batu dingin',
    },
    caseBody: {
      context: {
        en: 'Prestige Japanese skincare demands stillness and restraint rather than frantic trend transitions.',
        id: 'Skincare Jepang kelas premium menuntut ketenangan dan kontrol ritme, bukan transisi tren yang tergesa-gesa.',
      },
      approach: {
        en: 'Let water ripples and slow serum pours breathe across longer 1.5 to 2 second cuts, supported by clean white labels and crisp Premiere grading.',
        id: 'Membiarkan riak air dan tekstur serum bernapas dalam potongan 1,5 hingga 2 detik, didukung label bersih dan color grading presisi di Premiere Pro.',
      },
      craft: {
        en: 'Balanced cool cobalt highlights against natural skin tones so the product palette stayed consistent across mobile OLED displays.',
        id: 'Menyeimbangkan highlight biru kobalt dingin dengan warna kulit natural agar palet produk tetap konsisten di layar OLED ponsel.',
      },
      outcome: {
        en: 'Published as hero vertical social reels across brand beauty channels.',
        id: 'Ditayangkan sebagai hero reels vertikal pada kanal media sosial brand kecantikan.',
      },
    },
    posterUrl: 'thumbnails/proj-04-kose.webp',
    videoUrl: '',
  },
  {
    id: 'anchor-fonterra-recipe',
    slug: 'anchor-fonterra-recipe',
    index: '05',
    client: 'Anchor (Fonterra)',
    title: {
      en: 'Appetite-appeal culinary reels',
      id: 'Reels kuliner appetite-appeal',
    },
    category: 'product-ads',
    industry: { en: 'Food and beverage', id: 'Makanan dan minuman' },
    industryShort: { en: 'F&B', id: 'F&B' },
    duration: '00:25',
    aspectRatio: '9:16',
    year: '2026',
    featuredInHero: true,
    placeholder: true,
    role: {
      en: 'Vertical editor and sound design',
      id: 'Editor vertikal dan sound design',
    },
    tools: ['CapCut Pro', 'Premiere Pro', 'Photoshop'],
    toolsShort: 'Pr, PS, CapCut',
    credit: { en: 'Agency production', id: 'Produksi agency' },
    summary: {
      en: 'Tactile recipe editing anchored by crisp kitchen sound cues, golden dairy color tones, and clear step pacing.',
      id: 'Editing resep menggugah selera yang bertumpu pada audio dapur jernih, warna keemasan, dan tempo langkah yang ringkas.',
    },
    alt: {
      en: 'Warm macro culinary studio still of golden melted butter pouring slowly over flaky pastry in sunlight',
      id: 'Visual studio kuliner makro mentega cair keemasan dituang perlahan di atas pastry renyah terkena cahaya hangat',
    },
    caseBody: {
      context: {
        en: 'Recipe reels compete with thousands of cooking clips every hour. Opening on the finished pour and crisp audio turns casual viewers into saves.',
        id: 'Reels resep bersaing dengan ribuan klip memasak setiap jam. Membuka video dari momen tuangan paling menggoda dan audio renyah meningkatkan angka simpan penonton.',
      },
      approach: {
        en: 'Reversed standard chronological cooking order to open with the hero golden pour, then moved cleanly through three concise preparation beats.',
        id: 'Membalik urutan kronologis biasa dengan membuka dari momen tuangan utama, lalu mengalir rapi melalui tiga langkah persiapan yang padat.',
      },
      craft: {
        en: 'Layered clean foley sizzles and pastry crunches underneath gentle rhythm cues while warming butter midtones in Premiere Pro.',
        id: 'Melapisi foley dapur dan kerenyahan pastry secara jernih dengan sentuhan warna midtone mentega hangat di Premiere Pro.',
      },
      outcome: {
        en: 'Delivered across Fonterra Indonesia culinary social campaigns.',
        id: 'Dikirimkan untuk rangkaian kampanye media sosial kuliner Fonterra Indonesia.',
      },
    },
    posterUrl: 'thumbnails/proj-05-anchor.webp',
    videoUrl: '',
  },
  {
    id: 'astra-otoparts-motion',
    slug: 'astra-otoparts-motion',
    index: '06',
    client: 'Astra Otoparts',
    title: {
      en: 'Parts spec and promo motion',
      id: 'Motion promo suku cadang',
    },
    category: 'motion-graphics',
    industry: { en: 'Automotive', id: 'Otomotif' },
    industryShort: { en: 'Automotive', id: 'Otomotif' },
    duration: '00:18',
    aspectRatio: '9:16',
    year: '2026',
    featuredInHero: true,
    placeholder: true,
    role: {
      en: 'Motion graphics and vertical editor',
      id: 'Motion graphics dan editor vertikal',
    },
    tools: ['After Effects', 'Photoshop', 'CapCut Pro'],
    toolsShort: 'AE, PS, CapCut',
    credit: { en: 'Agency production', id: 'Produksi agency' },
    summary: {
      en: 'Technical spare-part features distilled into fast 18-second motion graphics designed for high-intent social promos.',
      id: 'Spesifikasi teknis suku cadang diringkas menjadi motion graphics 18 detik yang tegas untuk promo sosial.',
    },
    alt: {
      en: 'Precision studio macro still of a brushed steel automotive brake disc and cobalt anodized hardware on dark slate',
      id: 'Visual studio makro piringan rem baja presisi dan komponen biru kobalt di atas latar batu gelap',
    },
    caseBody: {
      context: {
        en: 'Hardware and spare-part promotions often suffer from dense spec sheets that lose viewers on mobile screens.',
        id: 'Promo suku cadang kerap dipenuhi teks spesifikasi panjang yang membuat penonton ponsel langsung melewati video.',
      },
      approach: {
        en: 'Translated complex engineering specs into three crisp visual callouts animated in After Effects over clean studio packshots retouched in Photoshop.',
        id: 'Menerjemahkan spesifikasi teknik menjadi tiga callout visual tajam yang dianimasikan di After Effects di atas foto produk olahan Photoshop.',
      },
      craft: {
        en: 'Built reusable After Effects promo templates so multiple SKU variants could ship within tight daily agency turnaround windows.',
        id: 'Membangun sistem template promo modular di After Effects agar berbagai varian SKU bisa selesai cepat sesuai tenggat harian agency.',
      },
      outcome: {
        en: 'Deployed across multi-SKU social promo sprints.',
        id: 'Digunakan dalam rangkaian sprint promo media sosial multi-SKU.',
      },
    },
    posterUrl: 'thumbnails/proj-06-astra.webp',
    videoUrl: '',
  },
  {
    id: 'sosro-indonesia-refresh',
    slug: 'sosro-indonesia-refresh',
    index: '07',
    client: 'Sosro Indonesia',
    title: {
      en: 'Heritage tea social campaign',
      id: 'Kampanye sosial teh Nusantara',
    },
    category: 'brand-reels',
    industry: { en: 'Food and beverage', id: 'Makanan dan minuman' },
    industryShort: { en: 'Beverage', id: 'Minuman' },
    duration: '00:32',
    aspectRatio: '9:16',
    year: '2026',
    featuredInHero: true,
    placeholder: true,
    role: {
      en: 'Vertical video editor',
      id: 'Editor video vertikal',
    },
    tools: ['CapCut Pro', 'Premiere Pro'],
    toolsShort: 'Pr, CapCut',
    credit: { en: 'Agency production', id: 'Produksi agency' },
    summary: {
      en: 'Crisp beverage pour energy matched with everyday Indonesian dining culture and upbeat audio timing.',
      id: 'Energi tuangan minuman segar dipadukan kehangatan budaya makan sehari-hari dan sinkronisasi audio yang ceria.',
    },
    alt: {
      en: 'Backlit high-speed studio still of a tall crystal glass of amber iced tea with ice cubes, green leaves, and frozen splash droplets',
      id: 'Visual studio high-speed gelas tinggi teh es warna amber dengan es batu, daun teh hijau, dan percikan air segar',
    },
    caseBody: {
      context: {
        en: 'A household heritage beverage brand must stay immediately recognizable while feeling fresh for younger vertical-first audiences.',
        id: 'Brand minuman legendaris harus tetap langsung dikenali sambil terasa segar bagi audiens muda yang terbiasa dengan format vertikal.',
      },
      approach: {
        en: 'Paired rhythmic dining cuts with frozen splash transitions and vibrant amber color consistency across scenes.',
        id: 'Memadukan potongan momen bersantap yang ritmis dengan transisi percikan segar dan konsistensi warna amber di tiap adegan.',
      },
      craft: {
        en: 'Timed ice clinks and pour acoustics directly onto cut points to sharpen perceived refreshment without heavy visual effects.',
        id: 'Menempatkan suara es dan tuangan teh tepat pada titik potong gambar untuk memperkuat kesan segar tanpa efek berlebihan.',
      },
      outcome: {
        en: 'Shipped as 9:16 social campaign reels for national brand channels.',
        id: 'Dirilis sebagai reels kampanye sosial 9:16 pada kanal resmi nasional.',
      },
    },
    posterUrl: 'thumbnails/proj-07-sosro.webp',
    videoUrl: '',
  },
  {
    id: 'elecom-tech-showcase',
    slug: 'elecom-tech-showcase',
    index: '08',
    client: 'ELECOM',
    title: {
      en: 'Ergonomic gear product spotlight',
      id: 'Spotlight produk gear ergonomis',
    },
    category: 'product-ads',
    industry: { en: 'Electronics and tech', id: 'Elektronik dan teknologi' },
    industryShort: { en: 'Tech', id: 'Teknologi' },
    duration: '00:22',
    aspectRatio: '9:16',
    year: '2026',
    featuredInHero: true,
    placeholder: true,
    role: {
      en: 'Vertical editor and visual assets',
      id: 'Editor vertikal dan aset visual',
    },
    tools: ['CapCut Pro', 'After Effects', 'Photoshop'],
    toolsShort: 'AE, PS, CapCut',
    credit: { en: 'Agency production', id: 'Produksi agency' },
    summary: {
      en: 'Clean Japanese desk-gear presentation pairing architectural lighting with precise ergonomic feature overlays.',
      id: 'Presentasi aksesori meja kerja khas Jepang yang bersih, memadukan pencahayaan arsitektural dan callout fitur ergonomis.',
    },
    alt: {
      en: 'Minimalist architectural desk still of a matte charcoal ergonomic mouse and aluminum keyboard corner in diagonal sunlight',
      id: 'Visual meja minimalis menampilkan mouse ergonomis abu gelap dan sudut keyboard aluminium dengan bayangan matahari diagonal',
    },
    caseBody: {
      context: {
        en: 'Tech buyers scrutinize build quality and ergonomics closely before clicking through to purchase.',
        id: 'Pembeli produk teknologi sangat memperhatikan detail build quality dan ergonomi sebelum memutuskan klik beli.',
      },
      approach: {
        en: 'Built a crisp desktop sequence moving from wide workspace context to tight wrist-angle product demos and clean spec cards.',
        id: 'Menyusun urutan visual bersih dari suasana meja kerja utuh menuju detail sudut penggunaan produk dan kartu spesifikasi ringkas.',
      },
      craft: {
        en: 'Used minimal monochrome pointer lines in After Effects so functional benefits read effortlessly without breaking the product aesthetic.',
        id: 'Menggunakan garis penunjuk monokrom minimalis di After Effects agar keunggulan fungsi terbaca cepat tanpa merusak estetika produk.',
      },
      outcome: {
        en: 'Delivered as performance product spotlight ads for social feeds.',
        id: 'Dikirimkan sebagai materi iklan spotlight produk untuk kanal media sosial.',
      },
    },
    posterUrl: 'thumbnails/proj-08-elecom.webp',
    videoUrl: '',
  },
  {
    id: 'moist-diane-batiste-launch',
    slug: 'moist-diane-batiste-launch',
    index: '09',
    client: 'Moist Diane',
    title: {
      en: 'Hair care paid social ads',
      id: 'Iklan sosial haircare',
    },
    category: 'product-ads',
    industry: { en: 'Beauty and haircare', id: 'Kecantikan dan perawatan rambut' },
    industryShort: { en: 'Haircare', id: 'Haircare' },
    duration: '00:26',
    aspectRatio: '9:16',
    year: '2026',
    featuredInHero: false,
    placeholder: true,
    role: {
      en: 'Vertical video editor',
      id: 'Editor video vertikal',
    },
    tools: ['CapCut Pro', 'Premiere Pro'],
    toolsShort: 'Pr, CapCut',
    credit: { en: 'Agency production', id: 'Produksi agency' },
    summary: {
      en: 'Direct-response haircare transformation creative engineered with fast before-after hooks and polished end-cards.',
      id: 'Materi iklan transformasi rambut dengan hook before-after cepat dan end-card produk yang rapi untuk konversi.',
    },
    alt: {
      en: 'Editorial botanical beauty still of an amber glass apothecary silhouette surrounded by fine water mist and warm light flares',
      id: 'Visual editorial kecantikan botani menampilkan siluet botol kaca amber dikelilingi kabut air halus dan cahaya hangat',
    },
    caseBody: {
      context: {
        en: 'Paid beauty campaigns require rapid hook testing across multiple angles while preserving premium shelf appeal.',
        id: 'Kampanye iklan kecantikan membutuhkan pengujian cepat berbagai sudut hook sambil tetap menjaga citra premium produk.',
      },
      approach: {
        en: 'Delivered core 26-second vertical edits alongside rapid alternate opening 3-second hooks built for media buying tests.',
        id: 'Menyediakan master vertikal 26 detik sekaligus variasi pembuka 3 detik alternatif untuk kebutuhan pengujian media buying.',
      },
      craft: {
        en: 'Kept subtitles crisp, centered above platform safe zones, and color-matched before-after clips for honest transformation clarity.',
        id: 'Menjaga keterbacaan subtitle tepat di atas zona aman aplikasi serta menyelaraskan warna klip before-after agar hasil terlihat natural.',
      },
      outcome: {
        en: 'Shipped in multi-hook ad packs across EVI haircare campaigns.',
        id: 'Dikirimkan dalam paket variasi iklan multi-hook untuk kampanye haircare EVI.',
      },
    },
    posterUrl: 'thumbnails/proj-09-diane.webp',
    videoUrl: '',
  },
  {
    id: 'sweety-anlene-family-motion',
    slug: 'sweety-anlene-family-motion',
    index: '10',
    client: 'Sweety & Anlene',
    title: {
      en: 'Family and nutrition motion',
      id: 'Motion keluarga dan nutrisi FMCG',
    },
    category: 'motion-graphics',
    industry: { en: 'Consumer care and FMCG', id: 'Perawatan keluarga dan FMCG' },
    industryShort: { en: 'FMCG', id: 'FMCG' },
    duration: '00:27',
    aspectRatio: '9:16',
    year: '2026',
    featuredInHero: false,
    placeholder: true,
    role: {
      en: 'Motion graphics and vertical editor',
      id: 'Motion graphics dan editor vertikal',
    },
    tools: ['After Effects', 'Photoshop', 'CapCut Pro'],
    toolsShort: 'AE, PS, CapCut',
    credit: { en: 'Agency production', id: 'Produksi agency' },
    summary: {
      en: 'Warm, trustworthy FMCG motion explainers turning clinical product benefits into approachable everyday family stories.',
      id: 'Motion explainer FMCG yang hangat dan tepercaya, menerjemahkan manfaat produk menjadi cerita keluarga sehari-hari.',
    },
    alt: {
      en: 'Warm sunlit morning still of organic folded white cotton linen and a clear glass of fresh milk on pale sage stone',
      id: 'Visual pagi hari hangat menampilkan lipatan kain katun putih organik dan segelas susu segar di atas batu pucat',
    },
    caseBody: {
      context: {
        en: 'Family care and nutrition brands need clarity and warmth so parents and adults grasp product trust points immediately.',
        id: 'Brand perawatan keluarga dan nutrisi membutuhkan kejelasan sekaligus kehangatan agar keunggulan produk langsung dipahami konsumen.',
      },
      approach: {
        en: 'Combined soft sunlit lifestyle clips with clean After Effects benefit badges and Photoshop-prepared packshots.',
        id: 'Memadukan klip gaya hidup bercahaya hangat dengan ikon keunggulan bersih di After Effects serta packshot olahan Photoshop.',
      },
      craft: {
        en: 'Prioritized generous typography sizing and calm transition speeds tuned for broad family demographics watching on mobile.',
        id: 'Mengutamakan ukuran tipografi lega dan tempo transisi tenang yang nyaman ditonton oleh audiens keluarga di layar ponsel.',
      },
      outcome: {
        en: 'Delivered as recurring educational vertical reels for FMCG channels.',
        id: 'Dikirimkan sebagai reels edukasi vertikal rutin untuk kanal media sosial FMCG.',
      },
    },
    posterUrl: 'thumbnails/proj-10-fmcg.webp',
    videoUrl: '',
  },
];
