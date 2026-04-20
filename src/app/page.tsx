import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, GraduationCap, Binary, Target } from 'lucide-react';
import Link from 'next/link';

export default function ArmyAIPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <Shield className="text-primary-foreground w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tighter">ARMY AI</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Button variant="ghost" size="sm">Programs</Button>
            <Button variant="ghost" size="sm">Technology</Button>
            <Link href="/login">
              <Button variant="outline" size="sm">Sign In</Button>
            </Link>
            <Button size="sm">Contact Recruitment</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_40%_at_50%_50%,rgba(var(--primary-rgb),0.08)_0%,transparent_100%)]" />
        <div className="container mx-auto px-4 text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold mb-4">
            <Binary className="w-3 h-3" />
            AI-POWERED RECRUITMENT SYSTEM v2.0
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-4xl mx-auto leading-[1.1]">
            Precision Training for <span className="text-primary">Digital Frontiers</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Welcome to Army AI. Select your academic status below to discover specialized technology and leadership pathways tailored to your expertise.
          </p>
        </div>
      </section>

      {/* Selection Path */}
      <section className="container mx-auto px-4 py-12 flex-grow">
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Undergraduate Option */}
          <Card className="group relative overflow-hidden border-2 hover:border-primary transition-all duration-300 bg-card">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Target className="w-24 h-24" />
            </div>
            <CardHeader className="pt-8 px-8">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-2xl font-bold">Undergraduated</CardTitle>
              <CardDescription className="text-base">
                Current students or high school graduates looking to start their technical journey.
              </CardDescription>
            </CardHeader>
            <CardContent className="px-8 pb-8">
              <ul className="space-y-3 mb-8 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">• Specialized Cadet Programs</li>
                <li className="flex items-center gap-2">• Skill-based AI Bootcamps</li>
                <li className="flex items-center gap-2">• Academic Scholarship Support</li>
              </ul>
              <Link href="/apply?track=undergrad">
                <Button className="w-full h-12 group-hover:bg-primary transition-colors" variant="outline">
                  Begin Application
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Graduated Option */}
          <Card className="group relative overflow-hidden border-2 hover:border-primary transition-all duration-300 bg-card">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <GraduationCap className="w-24 h-24" />
            </div>
            <CardHeader className="pt-8 px-8">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-2xl font-bold">Graduated</CardTitle>
              <CardDescription className="text-base">
                Professionals and degree holders ready for officer training and advanced AI research.
              </CardDescription>
            </CardHeader>
            <CardContent className="px-8 pb-8">
              <ul className="space-y-3 mb-8 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">• Officer Candidate School (OCS)</li>
                <li className="flex items-center gap-2">• Advanced Research Roles</li>
                <li className="flex items-center gap-2">• Leadership Command Tracks</li>
              </ul>
              <Link href="/apply?track=graduated">
                <Button className="w-full h-12 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Apply for Commission
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground mb-4">© 2024 Army AI Strategic Command. All Rights Reserved.</p>
          <div className="flex justify-center gap-6 text-xs text-muted-foreground/60">
            <a href="#" className="hover:text-primary underline-offset-4 hover:underline">Privacy Policy</a>
            <a href="#" className="hover:text-primary underline-offset-4 hover:underline">Terms of Service</a>
            <a href="#" className="hover:text-primary underline-offset-4 hover:underline">System Status</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
