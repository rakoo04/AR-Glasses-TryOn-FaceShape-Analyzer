export type FrameShape = 'wayfarer' | 'aviator' | 'round' | 'cat-eye' | 'rectangular' | 'hexagonal';

export interface GlassesModel {
  id: string;
  name: string;
  shape: FrameShape;
  color: string;
  colorName: string;
  lensColor: string;
  lensMimeType?: string;
  lensOpacity: number;
  price: string;
  description: string;
  vibe: string;
  // Dynamic design elements
  dimensions: {
    widthRatio: number; // multiplier for size
    heightRatio: number; // height/width ratio
    bridgeWidthRatio: number; // center gap
    frameThickness: number; // line width
  };
  detailsColor?: string;
}

export interface FaceAnalysisResult {
  faceShape: 'Oval' | 'Round' | 'Square' | 'Heart' | 'Oblong';
  confidence: number;
  skinTone: string;
  toneHex: string;
  characteristics: string[];
  recommendedShapes: FrameShape[];
  expertTips: string[];
  analysisText: string;
}
