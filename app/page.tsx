export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-12">
      <div className="max-w-2xl text-center">
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-foreground/60">
          Welcome
        </p>
        <h1 className="text-balance text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
          Hello World
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-foreground/70">
          This is your starting point. A simple, clean foundation ready for you to build something amazing.
        </p>
      </div>
    </main>
  );
}
