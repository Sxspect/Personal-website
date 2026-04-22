export function ContactSection() {
  const links = [
    {
      label: "Instagram",
      href: "https://www.instagram.com/xo_dxma/",
      display: "@xo_dxma"
    },
    {
      label: "X",
      href: "https://x.com/Sxspect1",
      display: "@Sxspect1"
    }
  ]

  return (
    <section id="contact" className="px-6 md:px-12 lg:px-24 py-24 border-t border-border">
      <div className="max-w-4xl">
        <h2 className="text-sm text-muted-foreground uppercase tracking-wider mb-12">
          Contact
        </h2>
        <p className="text-foreground/90 text-lg mb-12 max-w-2xl text-pretty">
          Interested in working together? Let&apos;s talk about fixing your revenue leaks.
        </p>
        <ul className="space-y-4">
          <li className="inline-flex items-center gap-4 text-foreground">
            <span className="text-muted-foreground text-sm w-16">Email</span>
            <span>struleadimusor@gmail.com</span>
          </li>
          {links.map((link, index) => (
            <li key={index}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 text-foreground hover:text-foreground/80 transition-colors"
              >
                <span className="text-muted-foreground text-sm w-16">{link.label}</span>
                <span className="group-hover:underline underline-offset-4">{link.display}</span>
              </a>
            </li>
          ))}
        </ul>
        <footer className="mt-24 pt-8 border-t border-border">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Strulea Dumitru. Balti, Moldova.
          </p>
        </footer>
      </div>
    </section>
  )
}
