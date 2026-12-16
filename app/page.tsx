import Image from "next/image";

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

      <Image
        src="/brand/cuemark-horizontal-on-dark.svg"
        alt="Cuemark"
        width={297}
        height={40}
        priority
        className="relative"
      />

      <p className="relative mt-4 max-w-md text-sm text-muted-foreground">
        Track, rate and organize the movies and shows you watch.
      </p>

      <p className="relative mt-10 font-mono text-xs uppercase tracking-widest text-muted-foreground">
        In development
      </p>
    </div>
  );
}
