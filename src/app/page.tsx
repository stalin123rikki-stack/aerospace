export default function WelcomePage() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-primary animate-in fade-in zoom-in duration-700">
          Welcome
        </h1>
        <p className="text-muted-foreground mt-2">
          Your new project starts here.
        </p>
      </div>
    </main>
  );
}
