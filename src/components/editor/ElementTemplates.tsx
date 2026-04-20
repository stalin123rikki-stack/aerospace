import { WebsiteElement } from '@/types/editor';

export const ELEMENT_TEMPLATES: Record<string, Partial<WebsiteElement>> = {
  hero: {
    type: 'hero',
    content: {
      title: 'Experience Innovation',
      subtitle: 'Build your dream website with WebCanvas Studio.',
      buttonText: 'Get Started',
      imageUrl: 'https://picsum.photos/seed/webcanvas1/1200/600'
    }
  },
  text: {
    type: 'text',
    content: {
      title: 'Our Story',
      description: 'WebCanvas Studio provides a modular workspace for digital creators to bring their visions to life effortlessly.'
    }
  },
  features: {
    type: 'features',
    content: {
      title: 'Why Choose Us',
      items: ['Real-time Preview', 'AI Content Tool', 'Page Management']
    }
  },
  cta: {
    type: 'cta',
    content: {
      title: 'Ready to Launch?',
      subtitle: 'Join thousands of creators worldwide.',
      buttonText: 'Publish Now'
    }
  },
  gallery: {
    type: 'gallery',
    content: {
      title: 'Our Work',
      imageUrl: 'https://picsum.photos/seed/webcanvas3/800/600'
    }
  }
};