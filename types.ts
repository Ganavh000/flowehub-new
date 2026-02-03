
export interface Garland {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: 'Traditional' | 'Modern' | 'Wedding' | 'Festive';
}

export interface StylingAdvice {
  recommendation: string;
  reasoning: string;
  suggestedGarlandId: string;
}
