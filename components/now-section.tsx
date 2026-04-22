export function NowSection() {
  const currentFocus = [
    {
      title: "Scaling my automation firm",
      description: "Building custom Discord-based revenue systems for digital businesses and online communities."
    },
    {
      title: "Learning Rust",
      description: "Exploring systems programming for building high-performance backend services."
    },
    {
      title: "Payment integration research",
      description: "Studying Stripe, cryptocurrency gateways, and automated reconciliation systems."
    }
  ]

  return (
    <section id="now" className="px-6 md:px-12 lg:px-24 py-24 border-t border-border">
      <div className="max-w-4xl">
        <h2 className="text-sm text-muted-foreground uppercase tracking-wider mb-12">
          Now
        </h2>
        <p className="text-foreground/90 text-lg mb-12 max-w-2xl text-pretty">
          {"What I'm currently focused on—"}updated regularly.
        </p>
        <ul className="space-y-8">
          {currentFocus.map((item, index) => (
            <li key={index} className="border-l-2 border-border pl-6 hover:border-foreground transition-colors">
              <h3 className="text-foreground font-medium mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
