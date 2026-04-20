'use client';

import React, { useState } from 'react';
import { 
  GraduationCap, 
  School, 
  ArrowRight, 
  BookOpen, 
  Users, 
  Compass, 
  LayoutDashboard, 
  MessageSquare, 
  Bell,
  Settings,
  ChevronRight,
  Target,
  ClipboardList
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Page() {
  const [view, setView] = useState<'select' | 'undergrad'>('select');
  const [formData, setFormData] = useState({
    course: '',
    duration: '',
    gradYear: ''
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // You could add a toast here for feedback
  };

  // --- Undergraduate Workspace Interface ---
  if (view === 'undergrad') {
    return (
      <main className="min-h-screen bg-slate-50 flex">
        {/* Sidebar */}
        <aside className="w-64 bg-slate-900 text-white hidden md:flex flex-col p-6 space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-accent rounded flex items-center justify-center">
              <School className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">ARMY AI</span>
          </div>
          
          <nav className="flex-grow space-y-1">
            <Button variant="ghost" className="w-full justify-start gap-3 bg-white/10 text-white">
              <LayoutDashboard className="w-4 h-4" /> Dashboard
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 text-slate-400 hover:text-white hover:bg-white/5">
              <BookOpen className="w-4 h-4" /> Study Tracks
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 text-slate-400 hover:text-white hover:bg-white/5">
              <Target className="w-4 h-4" /> Goals
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 text-slate-400 hover:text-white hover:bg-white/5">
              <Users className="w-4 h-4" /> Community
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 text-slate-400 hover:text-white hover:bg-white/5">
              <MessageSquare className="w-4 h-4" /> Support
            </Button>
          </nav>

          <div className="pt-6 border-t border-slate-800">
            <Button variant="ghost" className="w-full justify-start gap-3 text-slate-400 hover:text-white" onClick={() => setView('select')}>
              <Settings className="w-4 h-4" /> Back to Selection
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          <header className="h-16 border-b bg-white flex items-center justify-between px-8 sticky top-0 z-10">
            <h1 className="font-semibold text-slate-800">Undergraduate Portal</h1>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-white" />
              </Button>
              <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300" />
            </div>
          </header>

          <div className="p-8 max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold text-slate-900">Welcome back, Cadet</h2>
                <p className="text-slate-500">Please keep your academic profile updated for precision career mapping.</p>
              </div>
              <div className="flex gap-2">
                <Badge variant="outline" className="px-3 py-1 bg-white">GPA: 3.8</Badge>
                <Badge variant="outline" className="px-3 py-1 bg-white">PT Score: 285</Badge>
              </div>
            </div>

            {/* Course Information Form */}
            <Card className="border-none shadow-sm ring-1 ring-slate-200">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <ClipboardList className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle className="text-lg">Academic Profile Setup</CardTitle>
                  <CardDescription>Tell us about your current studies to tailor your military pathway.</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleFormSubmit} className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="course">Currently which course are you doing now?</Label>
                    <Input 
                      id="course" 
                      placeholder="e.g. B.Sc. Computer Science" 
                      value={formData.course}
                      onChange={(e) => setFormData({...formData, course: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration of course</Label>
                    <Select onValueChange={(value) => setFormData({...formData, duration: value})}>
                      <SelectTrigger id="duration">
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2">2 Years</SelectItem>
                        <SelectItem value="3">3 Years</SelectItem>
                        <SelectItem value="4">4 Years</SelectItem>
                        <SelectItem value="5">5+ Years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gradYear">Graduation Year</Label>
                    <Input 
                      id="gradYear" 
                      type="number" 
                      placeholder="e.g. 2026" 
                      value={formData.gradYear}
                      onChange={(e) => setFormData({...formData, gradYear: e.target.value})}
                    />
                  </div>
                  <div className="md:col-span-3 flex justify-end">
                    <Button type="submit" className="gap-2">
                      Update Academic Profile <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="hover:shadow-lg transition-all cursor-pointer group border-none shadow-sm ring-1 ring-slate-200">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-2 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl">Academic Tracks</CardTitle>
                  <CardDescription>Military-aligned coursework.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-slate-600">Complete modules designed to bridge the gap between your major and leadership.</p>
                  <div className="flex items-center text-xs font-semibold text-primary group-hover:gap-2 transition-all">
                    RESUME TRAINING <ChevronRight className="w-3 h-3" />
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-all cursor-pointer group border-none shadow-sm ring-1 ring-slate-200">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-2 group-hover:bg-accent group-hover:text-white transition-colors text-accent">
                    <Compass className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl">MOS Compass</CardTitle>
                  <CardDescription>Career mapping tool.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-slate-600">Find military occupational specialties that perfectly match your degree choice.</p>
                  <div className="flex items-center text-xs font-semibold text-accent group-hover:gap-2 transition-all">
                    EXPLORE ROLES <ChevronRight className="w-3 h-3" />
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-all cursor-pointer group border-none shadow-sm ring-1 ring-slate-200">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-slate-900/10 flex items-center justify-center mb-2 group-hover:bg-slate-900 group-hover:text-white transition-colors text-slate-900">
                    <Users className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl">Cadet Network</CardTitle>
                  <CardDescription>Peer-to-peer collaboration.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-slate-600">Connect with thousands of student soldiers across the country.</p>
                  <div className="flex items-center text-xs font-semibold text-slate-900 group-hover:gap-2 transition-all">
                    JOIN THE CHAT <ChevronRight className="w-3 h-3" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // --- Selection Interface ---
  return (
    <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 space-y-12">
      <div className="text-center space-y-4 max-w-2xl animate-in fade-in zoom-in duration-700">
        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight uppercase">
          Select Your Pathway
        </h1>
        <div className="flex justify-center gap-2">
          <div className="h-1 w-12 bg-primary rounded-full" />
          <div className="h-1 w-6 bg-accent rounded-full" />
          <div className="h-1 w-12 bg-primary rounded-full" />
        </div>
        <p className="text-slate-400 text-lg">
          Choose the program that fits your current academic status to receive tailored military training and career options.
        </p>
      </div>

      <div className="w-full max-w-4xl grid md:grid-cols-2 gap-6 animate-in slide-in-from-bottom-8 duration-1000">
        {/* Graduated Bar */}
        <button 
          onClick={() => alert('Graduated space coming soon!')}
          className="group relative flex items-center gap-6 p-8 bg-slate-900 border border-slate-800 rounded-2xl text-left hover:bg-slate-800/80 transition-all hover:scale-[1.02] hover:border-primary/50 shadow-2xl"
        >
          <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <GraduationCap className="w-8 h-8 text-primary" />
          </div>
          <div className="flex-grow">
            <h2 className="text-2xl font-bold text-white mb-1">Graduated</h2>
            <p className="text-slate-400 text-sm">Post-degree commissioning and career pathways.</p>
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
            <p className="text-slate-400 text-sm">Student-to-Soldier programs and active scholarships.</p>
          </div>
          <ArrowRight className="w-6 h-6 text-slate-600 group-hover:text-accent transition-colors" />
        </button>
      </div>
    </main>
  );
}
