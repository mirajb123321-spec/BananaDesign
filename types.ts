
export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: number;
}

export enum AppTab {
  TEXT_TO_IMAGE = 'text-to-image',
  POSTER_REMIX = 'poster-remix'
}

export interface RemixResult {
  original: string;
  variations: GeneratedImage[];
}
