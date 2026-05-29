export interface Digimon {
  id: number;
  name: string;
  href: string;
  image: string;
  level?: string;
}

export interface DigimonResponse {
  content: Digimon[];
}

export interface DigimonDescription {
  origin: string;
  language: string;
  description: string;
}

export interface DigimonDetail {
  id: number;
  name: string;
  images: { href: string }[];
  levels: { level: string }[];
  descriptions: DigimonDescription[];
}