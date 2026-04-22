export function ContactSection() {
  const links = [
    {
      label: "Email",
      href: "mailto:contact@struleadumitru.com",
      display: "contact@struleadumitru.com"
    },
    {
      label: "GitHub",
      href: "https://github.com/struleadumitru",
      display: "github.com/struleadumitru"
    },
    {
      label: "Discord",
      href: "https://discord.com/users/struleadumitru",
      display: "@struleadumitru"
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
          {links.map((link, index) => (
            <li key={index}>
              <a
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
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
