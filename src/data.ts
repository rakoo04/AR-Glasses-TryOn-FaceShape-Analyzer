import { GlassesModel } from './types';

export const GLASSES_MODELS: GlassesModel[] = [
  {
    id: 'wayfarer-onyx',
    name: 'Wayfarer Classic',
    shape: 'wayfarer',
    color: '#0e0e0f',
    colorName: 'Onyx Silk',
    lensColor: 'rgba(50, 70, 60, 0.45)',
    lensOpacity: 0.8,
    price: '$149',
    vibe: 'Timeless & Intellectually Bold',
    description: 'A structural, mid-century design. Excellent for softening full cheeks and lending defined depth to curved proportions.',
    dimensions: {
      widthRatio: 2.15,
      heightRatio: 0.8,
      bridgeWidthRatio: 0.18,
      frameThickness: 5.5,
    },
    detailsColor: '#f1c40f'
  },
  {
    id: 'round-gold',
    name: 'Retro Round Wire',
    shape: 'round',
    color: '#bfa15f',
    colorName: 'Champagne Gold',
    lensColor: 'rgba(212, 175, 55, 0.15)',
    lensOpacity: 0.45,
    price: '$189',
    vibe: 'Creative & Bohemian Minimalism',
    description: 'Thin, premium metadata rounded wire rims. Fantastic for adding gentle, intellectual balance to square structures or sharp jawlines.',
    dimensions: {
      widthRatio: 2.1,
      heightRatio: 0.95,
      bridgeWidthRatio: 0.22,
      frameThickness: 2.0,
    },
    detailsColor: '#d4af37'
  },
  {
    id: 'aviator-titanium',
    name: 'Precision Aviator',
    shape: 'aviator',
    color: '#34495e',
    colorName: 'Gunmetal Titanium',
    lensColor: 'rgba(40, 55, 71, 0.65)',
    lensOpacity: 0.85,
    price: '$210',
    vibe: 'Adventurous, High-contrast Iconography',
    description: 'Classic teardrop silhouette featuring a slim double-bridge layout. Best suited for framing square, heart, and angular jawlines.',
    dimensions: {
      widthRatio: 2.3,
      heightRatio: 0.88,
      bridgeWidthRatio: 0.15,
      frameThickness: 2.5,
    },
    detailsColor: '#a6b8c7'
  },
  {
    id: 'cateye-tortoise',
    name: 'Audrey Cat-Eye',
    shape: 'cat-eye',
    color: '#764c29',
    colorName: 'Amber Tortoiseshell',
    lensColor: 'rgba(120, 80, 45, 0.35)',
    lensOpacity: 0.7,
    price: '$165',
    vibe: 'Sophisticated & High-fashion Flare',
    description: 'Striking upward-flair brows that uplift structural cheekbones. Performs beautifully on heart, oval, and round faces.',
    dimensions: {
      widthRatio: 2.2,
      heightRatio: 0.75,
      bridgeWidthRatio: 0.2,
      frameThickness: 6.0,
    },
    detailsColor: '#f39c12'
  },
  {
    id: 'rectangular-matt',
    name: 'Sleek Rectangular',
    shape: 'rectangular',
    color: '#1a1d20',
    colorName: 'Satin Noir',
    lensColor: 'rgba(30, 30, 35, 0.5)',
    lensOpacity: 0.6,
    price: '$135',
    vibe: 'Decisive & Modernist Professional',
    description: 'Strong linear proportions designed to inject immediate contrast. Best for oval, round, and soft facial structures.',
    dimensions: {
      widthRatio: 2.15,
      heightRatio: 0.68,
      bridgeWidthRatio: 0.18,
      frameThickness: 4.5,
    },
    detailsColor: '#f5f6fa'
  },
  {
    id: 'hexagonal-stellar',
    name: 'Future Hexagonal',
    shape: 'hexagonal',
    color: '#e2af5c',
    colorName: 'Stellar Gold',
    lensColor: 'rgba(230, 200, 100, 0.2)',
    lensOpacity: 0.5,
    price: '$195',
    vibe: 'Avant-Garde & Geometric Future',
    description: 'Multi-faceted wire rims with hexagonal lens boundaries. Delivers a highly structured, contemporary visual profile perfect for oval/round structures.',
    dimensions: {
      widthRatio: 2.15,
      heightRatio: 0.85,
      bridgeWidthRatio: 0.2,
      frameThickness: 2.2,
    },
    detailsColor: '#95a5a6'
  }
];
