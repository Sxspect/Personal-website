export function ProjectsSection() {
  const projects = [
    {
      title: "Discord Revenue Bot",
      description: "Automated member access control tied to payment processing. Syncs server roles with subscription status, preventing 15% revenue leakage from manual verification delays.",
      tags: ["Discord.js", "Payment API", "Automation"]
    },
    {
      title: "Subscription Reconciliation System",
      description: "Built a backend service that cross-references payment logs with member databases, automatically flagging discrepancies and recovering lost revenue.",
      tags: ["Node.js", "PostgreSQL", "Cron Jobs"]
    },
    {
      title: "Onboarding Automation Pipeline",
      description: "Replaced manual 48-hour onboarding process with instant automated verification, reducing churn by 30% through faster access delivery.",
      tags: ["Webhooks", "REST API", "Discord"]
    },
    {
      title: "Revenue Analytics Dashboard",
      description: "Real-time monitoring of subscription metrics, churn rates, and revenue anomalies for community-based businesses.",
      tags: ["Data Visualization", "Backend", "Monitoring"]
    }
  ]

  return (
    <section id="projects" className="px-6 md:px-12 lg:px-24 py-24 border-t border-border">
      <div className="max-w-4xl">
        <h2 className="text-sm text-muted-foreground uppercase tracking-wider mb-12">
          Projects
        </h2>
        <div className="grid gap-8 md:gap-12">
          {projects.map((project, index) => (
            <article 
              key={index} 
              className="group border border-border p-6 hover:border-foreground/50 transition-colors"
            >
              <h3 className="text-foreground font-medium text-lg mb-3">{project.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, tagIndex) => (
                  <span 
                    key={tagIndex} 
                    className="text-xs text-muted-foreground border border-border px-2 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
