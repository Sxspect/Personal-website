"use client"

import { useState } from "react"

const faqs = [
  {
    question: "What do you mean by 'fixing revenue leaks'?",
    answer: "I identify where businesses lose money due to manual errors, inefficient onboarding, or disjointed payment tracking—and fix it with automation. Common leaks include delayed role assignments, missed subscription expirations, and untracked free trials."
  },
  {
    question: "Why automation over manual work?",
    answer: "Manual processes are slow, error-prone, and don't scale. A single automation can handle what would take a team hours, runs 24/7, and eliminates human error entirely. The ROI is immediate and compounds over time."
  },
  {
    question: "What is a revenue leak?",
    answer: "Any point where money escapes your system unintentionally. Examples: users accessing paid content without payment, expired subscriptions still active, failed payments not triggering access revocation, or delays in monetizing new members."
  },
  {
    question: "Why Discord infrastructure specifically?",
    answer: "Discord is the hub for most digital communities and creator businesses. It's where your members live, so it makes sense to build revenue infrastructure directly into the platform they already use—no extra apps or friction."
  },
  {
    question: "What makes your approach different?",
    answer: "I focus on the backend—the invisible systems that actually move money. Most people focus on marketing or frontend. I make sure every dollar that should reach you actually does, automatically."
  }
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="px-6 md:px-12 lg:px-24 py-24 border-t border-border">
      <div className="max-w-4xl">
        <h2 className="text-sm text-muted-foreground uppercase tracking-wider mb-12">
          Frequently Asked Questions
        </h2>
        <div className="space-y-0">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-border">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left py-6 flex items-start justify-between gap-4 group"
                aria-expanded={openIndex === index}
              >
                <span className="text-foreground font-medium group-hover:text-foreground/80 transition-colors">
                  {faq.question}
                </span>
                <span 
                  className="text-muted-foreground shrink-0 mt-1 transition-transform duration-200"
                  style={{ transform: openIndex === index ? 'rotate(45deg)' : 'rotate(0deg)' }}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
              <div 
                className="overflow-hidden transition-all duration-200"
                style={{ 
                  maxHeight: openIndex === index ? '200px' : '0',
                  opacity: openIndex === index ? 1 : 0
                }}
              >
                <p className="text-muted-foreground text-sm leading-relaxed pb-6">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
