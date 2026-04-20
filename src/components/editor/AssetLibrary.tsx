"use client"

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Upload, Image as ImageIcon, Trash2, X } from 'lucide-react';
import { Asset } from '@/types/editor';
import Image from 'next/image';

interface AssetLibraryProps {
  assets: Asset[];
  onAddAsset: (asset: Asset) => void;
  onRemoveAsset: (id: string) => void;
  onSelect?: (asset: Asset) => void;
}

export function AssetLibrary({ assets, onAddAsset, onRemoveAsset, onSelect }: AssetLibraryProps) {
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    // Simulating upload
    setTimeout(() => {
      const newAsset: Asset = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        url: URL.createObjectURL(file),
        type: 'image'
      };
      onAddAsset(newAsset);
      setIsUploading(false);
    }, 800);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Media Assets</h3>
        <label className="cursor-pointer">
          <input type="file" className="hidden" onChange={handleFileUpload} accept="image/*" />
          <Button variant="outline" size="sm" className="h-8 gap-2" asChild>
            <span>
              <Upload className="w-3 h-3" />
              Upload
            </span>
          </Button>
        </label>
      </div>

      <div className="grid grid-cols-2 gap-2 max-h-[400px] overflow-y-auto pr-2">
        {assets.map((asset) => (
          <div 
            key={asset.id} 
            className="group relative aspect-square rounded-lg border bg-muted overflow-hidden cursor-pointer hover:border-primary transition-colors"
            onClick={() => onSelect?.(asset)}
          >
            <Image 
              src={asset.url} 
              alt={asset.name} 
              fill 
              className="object-cover"
              data-ai-hint="stock photography"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <Button 
                variant="destructive" 
                size="icon" 
                className="h-6 w-6"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveAsset(asset.id);
                }}
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          </div>
        ))}
        {assets.length === 0 && (
          <div className="col-span-2 py-8 flex flex-col items-center justify-center text-muted-foreground border border-dashed rounded-lg">
            <ImageIcon className="w-8 h-8 mb-2 opacity-20" />
            <p className="text-xs">No assets yet</p>
          </div>
        )}
      </div>
    </div>
  );
}