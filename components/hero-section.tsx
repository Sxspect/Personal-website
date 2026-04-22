export function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 py-24">
      <div className="max-w-4xl">
        <p className="text-muted-foreground text-sm mb-4 tracking-wider uppercase">
          Backend Infrastructure & Revenue Optimization
        </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-8 text-balance">
          Strulea Dumitru
        </h1>
        <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed max-w-2xl mb-12 text-pretty">
          I fix revenue leaks and automate backend operations using custom Discord infrastructure.
        </p>
        <div className="flex items-center gap-6 text-sm text-muted-foreground mb-16">
          <span>17 y/o</span>
          <span className="w-1 h-1 bg-muted-foreground rounded-full" aria-hidden="true" />
          <span>Balti, Moldova</span>
        </div>
        <a
          href="#now"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
        >
          <span>See what I&apos;m working on</span>
          <svg
            className="w-4 h-4 transition-transform group-hover:translate-y-0.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </a>
      </div>
    </section>
  )
}
