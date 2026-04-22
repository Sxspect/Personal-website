"use client"

import { useEffect, useState } from "react"

export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-sm border-b border-border" : ""
      }`}
    >
      <div className="flex items-center justify-between px-6 md:px-12 lg:px-24 py-4">
        <a
          href="#"
          className="text-xl font-bold text-foreground hover:text-muted-foreground transition-colors"
          aria-label="Home"
        >
          SD
        </a>
        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-6 md:gap-8 text-sm">
            <li>
              <a
                href="#now"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Now
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#faq"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                FAQ
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
