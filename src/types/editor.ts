export type ElementType = 'hero' | 'text' | 'features' | 'cta' | 'gallery' | 'header';

export interface WebsiteElement {
  id: string;
  type: ElementType;
  content: {
    title?: string;
    subtitle?: string;
    description?: string;
    buttonText?: string;
    imageUrl?: string;
    items?: string[];
  };
}

export interface WebsitePage {
  id: string;
  name: string;
  elements: WebsiteElement[];
}

export interface WebsiteProject {
  id: string;
  name: string;
  pages: WebsitePage[];
  assets: Asset[];
}

export interface Asset {
  id: string;
  name: string;
  url: string;
  type: 'image' | 'video';
}