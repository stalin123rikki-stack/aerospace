'use client';

import React, { useState } from 'react';
import { 
  GraduationCap, 
  School, 
  ArrowRight, 
  ClipboardList,
  ChevronLeft,
  Building2,
  Image as ImageIcon,
  Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Page() {
  const [view, setView] = useState<'select' | 'undergrad' | 'graduated'>('select');
  const [formData, setFormData] = useState({
    course: '',
    duration: '',
    gradYear: '',
    company: '',
    isSearching: false
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  // --- Graduated Interface ---
  if (view === 'graduated') {
    const professionalImages = PlaceHolderImages.filter(img => 
      ['hero-landscape', 'gallery-1', 'gallery-2'].includes(img.id)
    );

    return (
      <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-start p-4 md:p-8">
        <div className="w-full max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Button 
            variant="ghost" 
            className="gap-2 text-slate-500 hover:text-slate-900" 
            onClick={() => setView('select')}
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </Button>
          
          <Card className="border-none shadow-xl ring-1 ring-slate-200 overflow-hidden">
            <CardHeader className="space-y-4 pb-8 border-b bg-white">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Building2 className="w-7 h-7" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold text-slate-900">Professional Profile Setup</CardTitle>
                <CardDescription className="text-base text-slate-500">Tell us about your current professional status.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="pt-8 space-y-8">
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="company" className="text-sm font-semibold text-slate-700">Which company are you with now?</Label>
                  <Input 
                    id="company" 
                    placeholder="e.g. Google, Microsoft, or your startup" 
                    className="h-12 border-slate-200 focus:ring-primary"
                    value={formData.company}
                    disabled={formData.isSearching}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                  />
                </div>

                <div className="flex items-center space-x-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <Checkbox 
                    id="searching" 
                    checked={formData.isSearching}
                    onCheckedChange={(checked) => setFormData({...formData, isSearching: checked as boolean, company: checked ? '' : formData.company})}
                  />
                  <div className="grid gap-1.5 leading-none">
                    <label
                      htmlFor="searching"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-2"
                    >
                      <Search className="w-3.5 h-3.5 text-slate-400" />
                      Still searching for a job?
                    </label>
                    <p className="text-xs text-slate-500">
                      Check this if you are currently in between roles or seeking new opportunities.
                    </p>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button type="submit" size="lg" className="px-8 h-12 gap-2 shadow-lg shadow-primary/20">
                    Save Profile <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </form>

              <div className="pt-8 border-t border-slate-100">
                <div className="flex items-center gap-2 mb-6 text-slate-900 font-semibold">
                  <ImageIcon className="w-5 h-5 text-primary" />
                  <h3>Professional Gallery</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {professionalImages.map((img) => (
                    <div key={img.id} className="group relative aspect-[4/3] rounded-xl overflow-hidden shadow-md">
                      <Image 
                        src={img.imageUrl} 
                        alt={img.description} 
                        fill 
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        data-ai-hint={img.imageHint}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                        <p className="text-white text-xs font-medium">{img.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    );
  }

  // --- Undergraduate Interface ---
  if (view === 'undergrad') {
    return (
      <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Button 
            variant="ghost" 
            className="gap-2 text-slate-500 hover:text-slate-900" 
            onClick={() => setView('select')}
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </Button>

          <Card className="border-none shadow-xl ring-1 ring-slate-200">
            <CardHeader className="space-y-4 pb-8 border-b bg-white rounded-t-lg">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <ClipboardList className="w-7 h-7" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold text-slate-900">Academic Profile Setup</CardTitle>
                <CardDescription className="text-base text-slate-500">Enter your degree details to get started with your program.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="pt-8">
              <form onSubmit={handleFormSubmit} className="space-y-8">
                <div className="grid gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="course" className="text-sm font-semibold text-slate-700">Currently which course are you doing now?</Label>
                    <Input 
                      id="course" 
                      placeholder="e.g. B.Tech Computer Science" 
                      className="h-12 border-slate-200 focus:ring-primary"
                      value={formData.course}
                      onChange={(e) => setFormData({...formData, course: e.target.value})}
                    />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="duration" className="text-sm font-semibold text-slate-700">Duration of course</Label>
                      <Select onValueChange={(value) => setFormData({...formData, duration: value})}>
                        <SelectTrigger id="duration" className="h-12 border-slate-200">
                          <SelectValue placeholder="Select years" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2">2 Years</SelectItem>
                          <SelectItem value="3">3 Years</SelectItem>
                          <SelectItem value="4">4 Years</SelectItem>
                          <SelectItem value="5">5+ Years</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="gradYear" className="text-sm font-semibold text-slate-700">Graduation Year</Label>
                      <Input 
                        id="gradYear" 
                        type="number" 
                        placeholder="e.g. 2026" 
                        className="h-12 border-slate-200 focus:ring-primary"
                        value={formData.gradYear}
                        onChange={(e) => setFormData({...formData, gradYear: e.target.value})}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <Button type="submit" size="lg" className="px-8 h-12 gap-2 shadow-lg shadow-primary/20">
                    Complete Profile <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
          
          <p className="text-center text-slate-400 text-sm">
            Your data is used to customize your recommendations.
          </p>
        </div>
      </main>
    );
  }

  // --- Selection Interface ---
  return (
    <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 space-y-12">
      <div className="text-center space-y-4 max-w-2xl animate-in fade-in zoom-in duration-700">
        <p className="text-slate-400 text-lg">
          Choose the program that fits your current academic status to receive tailored options.
        </p>
      </div>

      <div className="w-full max-w-4xl grid md:grid-cols-2 gap-6 animate-in slide-in-from-bottom-8 duration-1000">
        {/* Graduated Bar */}
        <button 
          onClick={() => setView('graduated')}
          className="group relative flex items-center gap-6 p-8 bg-slate-900 border border-slate-800 rounded-2xl text-left hover:bg-slate-800/80 transition-all hover:scale-[1.02] hover:border-primary/50 shadow-2xl"
        >
          <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <GraduationCap className="w-8 h-8 text-primary" />
          </div>
          <div className="flex-grow">
            <h2 className="text-2xl font-bold text-white mb-1">Graduated</h2>
            <p className="text-slate-400 text-sm">Post-degree pathways and career options.</p>
          </div>
          <ArrowRight className="w-6 h-6 text-slate-600 group-hover:text-primary transition-colors" />
        </button>

        {/* Undergraduated Bar */}
        <button 
          onClick={() => setView('undergrad')}
          className="group relative flex items-center gap-6 p-8 bg-slate-900 border border-slate-800 rounded-2xl text-left hover:bg-slate-800/80 transition-all hover:scale-[1.02] hover:border-accent/50 shadow-2xl"
        >
          <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
            <School className="w-8 h-8 text-accent" />
          </div>
          <div className="flex-grow">
            <h2 className="text-2xl font-bold text-white mb-1">Undergraduated</h2>
            <p className="text-slate-400 text-sm">Student programs and active scholarship opportunities.</p>
          </div>
          <ArrowRight className="w-6 h-6 text-slate-600 group-hover:text-accent transition-colors" />
        </button>
      </div>
    </main>
  );
}
