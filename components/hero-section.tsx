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
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <span>17 y/o</span>
          <span className="w-1 h-1 bg-muted-foreground rounded-full" aria-hidden="true" />
          <span>Balti, Moldova</span>
        </div>
      </div>
    </section>
  )
}
