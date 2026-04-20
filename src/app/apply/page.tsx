'use client';

import React, { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Shield, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function ApplyPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const track = searchParams.get('track') || 'undergrad';
  
  const [formData, setFormData] = useState({
    courseName: '',
    duration: '',
    year: new Date().getFullYear().toString()
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, we would save this to Firestore here using addDocumentNonBlocking
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4 text-center">
        <Card className="max-w-md border-2">
          <CardHeader>
            <div className="flex justify-center mb-4">
              <CheckCircle2 className="w-16 h-16 text-accent animate-bounce" />
            </div>
            <CardTitle className="text-2xl font-bold">Application Transmitted</CardTitle>
            <CardDescription>
              Your academic profile has been logged into the Army AI database.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-6">
              A recruitment officer will review your credentials for the <span className="text-primary font-bold">{formData.courseName}</span> program.
            </p>
            <Button onClick={() => router.push('/')} className="w-full">
              Return Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="border-b bg-background/95 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Shield className="text-primary w-6 h-6" />
            <span className="font-bold tracking-tight">ARMY AI</span>
          </Link>
          <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
            {track} track active
          </span>
        </div>
      </nav>

      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <Button 
            variant="ghost" 
            className="mb-8 hover:bg-transparent p-0 flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            onClick={() => router.back()}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Selection
          </Button>

          <Card className="border-2 shadow-xl overflow-hidden">
            <div className="h-2 bg-primary" />
            <CardHeader className="pt-8 px-8">
              <CardTitle className="text-3xl font-bold">Academic Assessment</CardTitle>
              <CardDescription className="text-base">
                Please provide details regarding your current or intended field of study.
              </CardDescription>
            </CardHeader>
            <CardContent className="px-8 space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="courseName" className="text-sm font-semibold uppercase tracking-wider">
                    Course Name
                  </Label>
                  <Input 
                    id="courseName" 
                    placeholder="e.g. Computer Science, Artificial Intelligence" 
                    required 
                    value={formData.courseName}
                    onChange={(e) => setFormData({ ...formData, courseName: e.target.value })}
                    className="h-12 bg-muted/30 border-2 focus:border-primary"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="duration" className="text-sm font-semibold uppercase tracking-wider">
                      Course Duration
                    </Label>
                    <Input 
                      id="duration" 
                      placeholder="e.g. 4 years" 
                      required 
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      className="h-12 bg-muted/30 border-2 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="year" className="text-sm font-semibold uppercase tracking-wider">
                      Current/Start Year
                    </Label>
                    <Input 
                      id="year" 
                      type="number"
                      required 
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                      className="h-12 bg-muted/30 border-2 focus:border-primary"
                    />
                  </div>
                </div>

                <Button className="w-full h-14 text-lg font-bold group" type="submit">
                  Submit Application
                  <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
              </form>
            </CardContent>
            <CardFooter className="bg-muted/30 p-6 text-center border-t">
              <p className="text-xs text-muted-foreground w-full">
                By submitting, you agree to the preliminary screening of your academic records for AI specialized tracks.
              </p>
            </CardFooter>
          </Card>
        </div>
      </main>
    </div>
  );
}
