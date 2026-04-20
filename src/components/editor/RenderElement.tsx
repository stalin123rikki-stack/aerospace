"use client"

import React from 'react';
import { WebsiteElement } from '@/types/editor';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface RenderElementProps {
  element: WebsiteElement;
  isSelected?: boolean;
  onClick?: () => void;
}

export function RenderElement({ element, isSelected, onClick }: RenderElementProps) {
  const { type, content } = element;

  const baseStyles = "relative transition-all duration-300 group cursor-pointer border-2 border-transparent";
  const selectedStyles = isSelected ? "border-primary ring-2 ring-primary/20 z-10" : "hover:border-primary/50";

  const renderContent = () => {
    switch (type) {
      case 'hero':
        return (
          <section className="relative h-[400px] w-full bg-slate-900 overflow-hidden flex items-center justify-center text-center p-8">
            {content.imageUrl && (
              <Image 
                src={content.imageUrl} 
                alt="hero" 
                fill 
                className="object-cover opacity-60" 
                priority
                data-ai-hint="hero image"
              />
            )}
            <div className="relative z-10 max-w-2xl space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold text-white font-headline">{content.title}</h1>
              <p className="text-lg text-white/80">{content.subtitle}</p>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8">
                {content.buttonText}
              </Button>
            </div>
          </section>
        );
      case 'text':
        return (
          <section className="py-16 px-8 max-w-4xl mx-auto bg-white text-center">
            <h2 className="text-3xl font-bold mb-4 font-headline text-slate-800">{content.title}</h2>
            <p className="text-slate-600 leading-relaxed text-lg">{content.description}</p>
          </section>
        );
      case 'features':
        return (
          <section className="py-16 px-8 bg-slate-50">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12 font-headline">{content.title}</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {content.items?.map((item, i) => (
                  <div key={i} className="p-6 bg-white rounded-2xl shadow-sm border hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                      <div className="w-3 h-3 rounded-full bg-accent" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{item}</h3>
                    <p className="text-sm text-slate-500">Built with WebCanvas Studio precision and ease of use in mind.</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      case 'cta':
        return (
          <section className="py-12 bg-accent text-white text-center">
            <h2 className="text-3xl font-bold mb-2 font-headline">{content.title}</h2>
            <p className="mb-6 opacity-90">{content.subtitle}</p>
            <Button size="lg" variant="secondary" className="rounded-full px-8">
              {content.buttonText}
            </Button>
          </section>
        );
      case 'gallery':
        return (
          <section className="py-16 px-8 bg-white">
            <div className="max-w-6xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-8 font-headline">{content.title}</h2>
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-lg">
                {content.imageUrl && (
                  <Image 
                    src={content.imageUrl} 
                    alt="gallery" 
                    fill 
                    className="object-cover"
                    data-ai-hint="gallery photo"
                  />
                )}
              </div>
            </div>
          </section>
        );
      default:
        return null;
    }
  };

  return (
    <div className={cn(baseStyles, selectedStyles)} onClick={onClick}>
      {renderContent()}
    </div>
  );
}