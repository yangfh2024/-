export interface PlantInfo {
  name: string;
  scientificName: string;
  description: string;
  habits: string;
  cultivation: string;
  precautions: string;
}

export interface AnalysisState {
  isLoading: boolean;
  error: string | null;
  result: PlantInfo | null;
}

export interface ImageFile {
  file: File;
  previewUrl: string;
  base64: string;
}
