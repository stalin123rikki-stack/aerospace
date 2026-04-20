import React from 'react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground p-8">
      <div className="max-w-md w-full p-12 bg-white rounded-3xl shadow-xl border border-border flex flex-col items-center text-center space-y-6">
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-primary rounded-md opacity-50" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Empty Sheet</h1>
          <p className="text-muted-foreground leading-relaxed">
            Your workspace is ready. Start building your next big idea by adding components or editing this page.
          </p>
        </div>

        <div className="w-full pt-4">
          <div className="h-px bg-border w-full mb-6" />
          <p className="text-xs font-mono text-muted-foreground opacity-60">
            src/app/page.tsx
          </p>
        </div>
      </div>
    </div>
  );
}
