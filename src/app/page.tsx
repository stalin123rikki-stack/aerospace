import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlusCircle, Rocket, Code2 } from 'lucide-react';

export default function NewWorkspacePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="max-w-3xl w-full space-y-8 text-center">
        <div className="space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-4">
            <Rocket className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            New Workspace
          </h1>
          <p className="text-xl text-muted-foreground">
            The previous project has been cleared. You now have a clean slate to build your next big idea.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 pt-8">
          <Card className="text-left border-2 hover:border-primary/50 transition-colors cursor-pointer group">
            <CardHeader>
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center mb-2 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                <PlusCircle className="w-5 h-5" />
              </div>
              <CardTitle>Start Building</CardTitle>
              <CardDescription>
                Tell me what you want to create next, and I'll help you build the components and logic.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-left border-2 hover:border-primary/50 transition-colors cursor-pointer group">
            <CardHeader>
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center mb-2 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                <Code2 className="w-5 h-5" />
              </div>
              <CardTitle>View Components</CardTitle>
              <CardDescription>
                Your ShadCN UI library and Firebase configuration are ready for use.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <div className="pt-8">
          <Button size="lg" className="rounded-full px-8">
            Get Started
          </Button>
        </div>
      </div>
    </div>
  );
}
