export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 text-center">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--primary), var(--accent) 55%, transparent 75%)",
        }}
      />

      <div className="relative flex items-center gap-3 text-foreground">
        <svg width="40" height="40" viewBox="0 0 32 32" fill="currentColor">
          <path d="M11.02,16.65h16.97s0,0,0,0v-1.73c0-1.7-1.38-3.08-3.08-3.08H7.5l20.14-3.55-.3-1.7c-.3-1.68-1.89-2.79-3.57-2.5L6.55,7.12c-1.47.26-2.55,1.54-2.55,3.03v8.52c0,1.7,1.38,3.08,3.08,3.08h13.9c.37,0,.7.28.73.66.02.41-.3.74-.7.74H4s0,0,0,0v1.73c0,1.7,1.38,3.08,3.08,3.08h17.84c1.7,0,3.08-1.38,3.08-3.08v-3.76c0-1.7-1.38-3.08-3.08-3.08h-13.92c-.4,0-.72-.34-.7-.74.02-.37.35-.66.73-.66ZM22.19,4.94l2.13,3.3-2.85.55-2.13-3.3,2.85-.55ZM16.28,6.03l2.13,3.3-2.85.55-2.13-3.3,2.85-.55ZM10.37,7.13l2.13,3.3-2.85.55-2.13-3.3,2.85-.55Z" />
        </svg>
        <span className="text-3xl font-semibold tracking-tight">Slater</span>
      </div>

      <p className="relative mt-4 max-w-md text-sm text-muted-foreground">
        Track, rate and organize the movies and shows you watch.
      </p>

      <p className="relative mt-10 font-mono text-xs uppercase tracking-widest text-muted-foreground">
        In development
      </p>
    </div>
  );
}
