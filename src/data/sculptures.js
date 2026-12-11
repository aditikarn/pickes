/**
 * PICKES — Structured Collection Data & PBR Metal Finish Presets
 * --------------------------------------------------------------
 * Keeping all jewellery metadata and 3D material properties in one
 * clean data file makes React components easy to read and update!
 */

export const FINISHES = {
  yellowGold: {
    id: 'yellowGold',
    label: '18k Yellow Gold',
    shortLabel: '18k Yellow',
    purity: '750 / 18K',
    surfaceNote: 'Mirror Polish',
    // Three.js MeshPhysicalMaterial values tuned for warm Parisian daylight
    color: '#E7C26E',
    metalness: 1.0,
    roughness: 0.14,
    clearcoat: 0.35,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.45,
    // CSS radial sphere preview for the Finish Switcher button
    swatchGradient:
      'radial-gradient(circle at 32% 28%, #FFF7DC 0%, #E7C26E 36%, #B48633 74%, #6E4F17 100%)',
  },
  roseGold: {
    id: 'roseGold',
    label: 'Warm Rose Gold',
    shortLabel: 'Rose Gold',
    purity: '750 / 18K',
    surfaceNote: 'Blush Mirror',
    color: '#E09D85',
    metalness: 1.0,
    roughness: 0.15,
    clearcoat: 0.32,
    clearcoatRoughness: 0.14,
    envMapIntensity: 1.4,
    swatchGradient:
      'radial-gradient(circle at 32% 28%, #FFEBE3 0%, #E09D85 38%, #A8644D 75%, #653626 100%)',
  },
  brushedSatin: {
    id: 'brushedSatin',
    label: 'Brushed Satin',
    shortLabel: 'Brushed Satin',
    purity: '750 / 18K',
    surfaceNote: 'Hand-Brushed',
    color: '#D8BC7A',
    metalness: 0.94,
    roughness: 0.36,
    clearcoat: 0.08,
    clearcoatRoughness: 0.42,
    envMapIntensity: 1.18,
    swatchGradient:
      'radial-gradient(circle at 34% 30%, #F5E7C1 0%, #D8BC7A 44%, #9E8245 78%, #5E4C25 100%)',
  },
  platinum: {
    id: 'platinum',
    label: 'Sterling Platinum',
    shortLabel: 'Platinum',
    purity: '950 / PT',
    surfaceNote: 'Architectural Mirror',
    color: '#E5E7EB',
    metalness: 1.0,
    roughness: 0.11,
    clearcoat: 0.42,
    clearcoatRoughness: 0.09,
    envMapIntensity: 1.5,
    swatchGradient:
      'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #D9DCE1 38%, #8F959E 74%, #494E56 100%)',
  },
};

export const FINISH_LIST = Object.values(FINISHES);

export const SCULPTURES = [
  {
    id: 'cuff',
    index: 0,
    number: '01',
    railLabel: 'CUFF',
    chapterTag: 'CHAPTER 02 — SCULPTURE 01',
    title: 'The Architectural Cuff',
    shortTitle: 'Architectural Cuff',
    description:
      'Swept along an organic Möbius twist, the Architectural Cuff turns solid recycled 18-karat gold into a fluid ribbon of light. Weighted for effortless wrist balance, every curve reflects shifting daylight.',
    weight: '38.4g',
    purity: '750 / 18K',
    finish: 'Sculpted Mirror',
    dimensions: '62mm × 50mm interior · 14mm crest',
    nextHint: 'Scroll for Monolith Signet',
    lookbookImage: `${import.meta.env.BASE_URL}lookbook/cuff.jpg`,
    callouts: [
      { label: 'MÖBIUS TWIST', top: '18%', left: '62%', align: 'right' },
      { label: '18K SOLID GOLD', top: '34%', left: '19%', align: 'left' },
      { label: '38.4g', top: '76%', left: '25%', align: 'left' },
    ],
  },
  {
    id: 'signet',
    index: 1,
    number: '02',
    railLabel: 'SIGNET',
    chapterTag: 'CHAPTER 02 — SCULPTURE 02',
    title: 'The Monolith Signet',
    shortTitle: 'Monolith Signet',
    description:
      'Cast in solid 18-karat gold, the Monolith Signet balances substantial architectural weight with fluid, mirror-polished facets that capture shifting daylight across every octagonal bevel.',
    weight: '24.6g',
    purity: '750 / 18K',
    finish: 'Mirror Polish',
    dimensions: '15.5mm octagonal face · Tapered comfort shank',
    nextHint: 'Scroll for Twisted Hoops',
    lookbookImage: `${import.meta.env.BASE_URL}lookbook/signet.jpg`,
    callouts: [
      { label: 'ARCHITECTURAL BEVEL', top: '19%', left: '62%', align: 'right' },
      { label: '18K SOLID GOLD', top: '34%', left: '19%', align: 'left' },
      { label: '24.6g', top: '76%', left: '25%', align: 'left' },
    ],
  },
  {
    id: 'hoops',
    index: 2,
    number: '03',
    railLabel: 'HOOPS',
    chapterTag: 'CHAPTER 02 — SCULPTURE 03',
    title: 'The Twisted Hoops',
    shortTitle: 'Twisted Hoops',
    description:
      'Three intertwined helical ribbons of solid gold spiral into weightless sculptural volume. Engineered with a concealed precision hinge and micro-click clasp for seamless all-day wear.',
    weight: '16.2g',
    purity: '750 / 18K',
    finish: 'Helical Polish',
    dimensions: '32mm outer diameter · 7.2mm braided gauge',
    nextHint: 'Scroll for Fluted Medallion',
    lookbookImage: `${import.meta.env.BASE_URL}lookbook/hoops.jpg`,
    callouts: [
      { label: 'HELIX BRAID', top: '19%', left: '64%', align: 'right' },
      { label: 'CONCEALED CLASP', top: '32%', left: '19%', align: 'left' },
      { label: '16.2g PAIR', top: '76%', left: '24%', align: 'left' },
    ],
  },
  {
    id: 'medallion',
    index: 3,
    number: '04',
    railLabel: 'MEDALLION',
    chapterTag: 'CHAPTER 02 — SCULPTURE 04',
    title: 'The Fluted Medallion',
    shortTitle: 'Fluted Medallion',
    description:
      'Thirty-six precision radial sun-rays radiate from a hand-burnished central dome. Inspired by classical solar relief sculpture, the Fluted Medallion shimmers with micro-facets at the slightest movement.',
    weight: '21.8g',
    purity: '750 / 18K',
    finish: 'Sun-Ray Relief',
    dimensions: '28mm medallion disc · 48cm architectural chain',
    nextHint: 'Continue to Four Finishes of Light',
    lookbookImage: `${import.meta.env.BASE_URL}lookbook/medallion.jpg`,
    callouts: [
      { label: '36 SUN-RAY FLUTES', top: '18%', left: '61%', align: 'right' },
      { label: 'BURNISHED DOME', top: '34%', left: '19%', align: 'left' },
      { label: '21.8g', top: '77%', left: '25%', align: 'left' },
    ],
  },
];

export const CRAFTSMANSHIP_PILLS = [
  'LOST-WAX CAST',
  'HAND-BURNISHED',
  'RECYCLED 18K',
];
