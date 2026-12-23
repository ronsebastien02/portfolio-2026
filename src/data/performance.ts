import type { LocalizedText } from './site';

export interface PerformanceVideoItem {
  id: string;
  rank: string;
  title: LocalizedText;
  hookNote: LocalizedText;
  platform: 'TikTok' | 'Instagram Reels';
  views: LocalizedText;
  likes: string;
  saves: string;
  shares: string;
  url: string;
  /** Drop a 9:16 WebP in public/thumbnails/performance/ and set e.g. 'thumbnails/performance/ellips-hijab-outdoor.webp' */
  posterUrl: string;
  /** Optional 6-second silent Cloudflare R2 hook preview MP4 URL */
  previewUrl?: string;
  featured?: boolean;
}

export interface BrandPerformanceGroup {
  id: string;
  brandName: string;
  handle: string;
  logoSrc: string;
  brandColor?: string;
  blendMultiply?: boolean;
  platform: 'TikTok' | 'Instagram Reels';
  campaignType: LocalizedText;
  totalViews: LocalizedText;
  videoCountLabel: LocalizedText;
  summary: LocalizedText;
  videos: PerformanceVideoItem[];
}

export const performanceSummary = {
  totalViews: {
    en: '24.5M+',
    id: '24,5 jt+',
  },
  caption: {
    en: 'Campaign views across 5 scaled Ellips Haircare TikTok ads',
    id: 'Total views kampanye dari 5 iklan TikTok Ellips Haircare',
  },
};

export const performanceGroups: BrandPerformanceGroup[] = [
  {
    id: 'ellips-haircare',
    brandName: 'Ellips Haircare',
    handle: '@ellips_haircare',
    logoSrc: 'logos/ellips.svg',
    brandColor: '#f45197',
    platform: 'TikTok',
    campaignType: {
      en: 'Paid Campaign · Spark Ads',
      id: 'Kampanye Berbayar · Spark Ads',
    },
    totalViews: {
      en: '24.5M views',
      id: '24,5 jt views',
    },
    videoCountLabel: {
      en: '5 scaled ad creatives',
      id: '5 video iklan teratas',
    },
    summary: {
      en: 'Hook-led vertical ad creatives edited to hold early attention and pass brand QA for large-scale TikTok Spark Ads spend.',
      id: 'Video iklan vertikal berbasis hook yang diedit untuk menahan perhatian di detik pembuka dan lolos standar brand untuk kampanye TikTok Spark Ads.',
    },
    videos: [
      {
        id: 'ellips-hijab-outdoor',
        rank: '01',
        featured: true,
        title: {
          en: 'POV: Wearing hijab while staying active outdoors in hot weather',
          id: 'POV: Berhijab tapi aktif di outdoor cuaca panas',
        },
        hookNote: {
          en: 'Outdoor heat pain-point opener paired with fast problem-to-freshness reveal.',
          id: 'Hook masalah rambut apek di cuaca panas dengan transisi cepat ke hasil segar.',
        },
        platform: 'TikTok',
        views: {
          en: '11.5M',
          id: '11,5 jt',
        },
        likes: '3,577',
        saves: '526',
        shares: '279',
        url: 'https://www.tiktok.com/@ellips_haircare/video/7667936156524268820',
        posterUrl: 'thumbnails/performance/ellips-hijab-outdoor.webp',
        previewUrl: '',
      },
      {
        id: 'ellips-hair-prep',
        rank: '02',
        title: {
          en: 'Hair Prep Before Drying',
          id: 'Hair Prep Before Drying',
        },
        hookNote: {
          en: 'Pattern-interrupt warning hook before heat styling after washing.',
          id: 'Hook peringatan cepat sebelum memakai hair dryer setelah keramas.',
        },
        platform: 'TikTok',
        views: {
          en: '5.3M',
          id: '5,3 jt',
        },
        likes: '1,442',
        saves: '262',
        shares: '86',
        url: 'https://www.tiktok.com/@ellips_haircare/video/7671216547968339220',
        posterUrl: 'thumbnails/performance/ellips-hair-prep.webp',
        previewUrl: '',
      },
      {
        id: 'ellips-warning-kusam',
        rank: '03',
        title: {
          en: 'Warning: Dull Hair After Drying',
          id: 'Warning Rambut Kusam',
        },
        hookNote: {
          en: 'Direct dull-hair warning leading straight into Ellips Hair Serum finish.',
          id: 'Hook peringatan rambut kusam langsung masuk ke hasil akhir Ellips Hair Serum.',
        },
        platform: 'TikTok',
        views: {
          en: '3.2M',
          id: '3,2 jt',
        },
        likes: '1,281',
        saves: '192',
        shares: '174',
        url: 'https://www.tiktok.com/@ellips_haircare/video/7682372420136619285',
        posterUrl: 'thumbnails/performance/ellips-warning-kusam.webp',
        previewUrl: '',
      },
      {
        id: 'ellips-rambut-tipis',
        rank: '04',
        title: {
          en: 'Hair Vitamin for Thin Hair',
          id: 'Vitamin Untuk Rambut Tipis',
        },
        hookNote: {
          en: 'Targeted niche callout addressing thin-hair volume and care.',
          id: 'Callout spesifik audiens rambut tipis dengan solusi vitamin yang tepat.',
        },
        platform: 'TikTok',
        views: {
          en: '3.1M',
          id: '3,1 jt',
        },
        likes: '709',
        saves: '118',
        shares: '51',
        url: 'https://www.tiktok.com/@ellips_haircare/video/7668562680650730772',
        posterUrl: 'thumbnails/performance/ellips-rambut-tipis.webp',
        previewUrl: '',
      },
      {
        id: 'ellips-hair-mist',
        rank: '05',
        title: {
          en: 'Your Favorite Hair Mist',
          id: 'Your Favorite Hair Mist',
        },
        hookNote: {
          en: 'Three-variant fragrance showcase highlighting scent character and saves.',
          id: 'Showcase tiga varian aroma Hair Mist dengan ritme visual cepat dan bersih.',
        },
        platform: 'TikTok',
        views: {
          en: '1.4M',
          id: '1,4 jt',
        },
        likes: '1,457',
        saves: '389',
        shares: '125',
        url: 'https://www.tiktok.com/@ellips_haircare/video/7678164011032087829',
        posterUrl: 'thumbnails/performance/ellips-hair-mist.webp',
        previewUrl: '',
      },
    ],
  },
];
