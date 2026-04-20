"use client"

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Loader2, Copy } from 'lucide-react';
import { generateWebsiteContent } from '@/ai/flows/generate-website-content-flow';
import { useToast } from '@/hooks/use-toast';

interface AIAssistantProps {
  websitePurpose: string;
  onApplyContent: (content: string) => void;
}

export function AIAssistant({ websitePurpose, onApplyContent }: AIAssistantProps) {
  const [prompt, setPrompt] = useState('');
  const [sectionType, setSectionType] = useState('headline');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState('');
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    try {
      const { generatedContent } = await generateWebsiteContent({
        websitePurpose,
        sectionType,
        prompt,
      });
      setResult(generatedContent);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate content. Please try again.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-4 p-4 border rounded-xl bg-card shadow-sm">
      <div className="flex items-center gap-2 text-primary font-semibold">
        <Sparkles className="w-4 h-4" />
        <h3 className="text-sm">AI Content Assistant</h3>
      </div>
      
      <div className="space-y-2">
        <Label className="text-xs">Section Type</Label>
        <select 
          className="w-full text-xs h-8 rounded-md border border-input bg-background px-2"
          value={sectionType}
          onChange={(e) => setSectionType(e.target.value)}
        >
          <option value="headline">Headline</option>
          <option value="paragraph">Paragraph</option>
          <option value="product description">Description</option>
          <option value="call to action">Call to Action</option>
        </select>
      </div>

      <div className="space-y-2">
        <Label className="text-xs">What should it say?</Label>
        <Textarea 
          placeholder="e.g. A catchy headline for a coffee shop..." 
          className="text-xs min-h-[60px]"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
      </div>

      <Button 
        className="w-full h-8 text-xs" 
        onClick={handleGenerate}
        disabled={isGenerating || !prompt.trim()}
      >
        {isGenerating ? <Loader2 className="w-3 h-3 animate-spin mr-2" /> : <Sparkles className="w-3 h-3 mr-2" />}
        Generate
      </Button>

      {result && (
        <div className="mt-4 p-3 rounded-lg bg-muted/50 border relative group">
          <p className="text-xs leading-relaxed italic pr-8">{result}</p>
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={() => onApplyContent(result)}
          >
            <Copy className="w-3 h-3" />
          </Button>
        </div>
      )}
    </div>
  );
}