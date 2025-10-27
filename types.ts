
export type Page = 'analyzer' | 'dictionary';

export interface Language {
  code: string;
  name: string;
}

export interface AnalysisResult {
  plantName: string;
  healthStatus: number;
  wateringNeeds: number;
  sunlightNeeds: number;
  careInstructions: string;
  fertilizerRecommendation: string;
}

export interface Plant {
  id: number;
  name: string;
  scientificName: string;
  description: string;
  care: {
    watering: string;
    sunlight: string;
    soil: string;
  };
  imageUrl: string;
}

export interface UiText {
  [key: string]: {
    [key: string]: string;
  };
}
