export interface BrandLogo {
  name: string;
  src: string;
  /** Apply mix-blend-multiply to melt white JPG backgrounds cleanly into light paper */
  blendMultiply?: boolean;
}

export const brandLogos: BrandLogo[] = [
  { name: 'TotalEnergies', src: 'logos/totalenergies.svg' },
  { name: 'Astra Otoparts', src: 'logos/astra-otoparts.svg' },
  { name: 'Kosé', src: 'logos/kose.svg' },
  { name: 'Moist Diane', src: 'logos/moist-diane.svg' },
  { name: 'Batiste', src: 'logos/batiste.svg' },
  { name: 'Ellips Haircare', src: 'logos/ellips.svg' },
  { name: 'Mutouch', src: 'logos/mutouch.webp' },
  { name: 'Fonterra', src: 'logos/fonterra.webp' },
  { name: 'Anchor', src: 'logos/anchor.webp' },
  { name: 'Anmum', src: 'logos/anmum.svg' },
  { name: 'Boneeto', src: 'logos/boneeto.webp' },
  { name: 'Sosro Indonesia', src: 'logos/sosro.svg' },
  { name: 'i-meal', src: 'logos/i-meal.webp', blendMultiply: true },
  { name: 'Rumah Teh Indonesia', src: 'logos/rumah-teh-indonesia.webp', blendMultiply: true },
  { name: 'Seiruma', src: 'logos/seiruma.webp' },
  { name: 'Dahua', src: 'logos/dahua.svg' },
  { name: 'ELECOM', src: 'logos/elecom.svg' },
  { name: 'Sweety', src: 'logos/sweety.svg' },
  { name: 'Sleek Baby', src: 'logos/sleek-baby.svg' },
  { name: 'Plossa', src: 'logos/plossa.webp' },
  { name: 'OLAH Media', src: 'logos/olah-media.webp' },
];
