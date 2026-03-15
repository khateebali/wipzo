import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Briefcase, Globe2, Scaling, Shield } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Shield className="w-10 h-10 text-primary mb-6" />,
      title: "Legal Support Services",
      desc: "Delivering disciplined legal process outsourcing for domestic and international firms. Our teams handle high-volume documentation with absolute confidentiality and precision.",
      bullets: ["Legal drafting & documentation", "Contract review & lifecycle management", "Compliance tracking", "Litigation backend support"]
    },
    {
      icon: <Briefcase className="w-10 h-10 text-primary mb-6" />,
      title: "Backend & Administrative Support",
      desc: "Establishing structured administrative hubs that function as seamless extensions of your core team, operating under strict Service Level Agreements (SLAs).",
      bullets: ["Data & records management", "Process orchestration", "Operational administration", "Vendor & supply chain coordination"]
    },
    {
      icon: <Scaling className="w-10 h-10 text-primary mb-6" />,
      title: "Software & Technology Support",
      desc: "Providing dedicated technical teams to maintain, monitor, and develop digital infrastructure, ensuring operational continuity for technology-dependent businesses.",
      bullets: ["Platform maintenance & monitoring", "Workflow automation", "Technical helpdesk (L1/L2)", "Custom system deployment"]
    },
    {
      icon: <Globe2 className="w-10 h-10 text-primary mb-6" />,
      title: "Digital & Performance Support",
      desc: "Managing the operational execution of digital campaigns, performance tracking, and infrastructure management for modern marketing entities.",
      bullets: ["Campaign execution & monitoring", "Performance data analytics", "Digital asset management", "Reporting & visualisation frameworks"]
    }
  ];

  return (
    <div className="w-full bg-background pt-10">
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6">Business & Outsourcing Services</h1>
            <p className="text-xl text-white/70 font-light leading-relaxed">
              Applying institutional discipline to global business support. We build dedicated offshore and outsourced teams that operate with compliance-grade reliability.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {services.map((svc, i) => (
              <div key={i} className="p-10 border border-border bg-card hover:shadow-lg transition-all duration-300 group">
                {svc.icon}
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">{svc.title}</h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  {svc.desc}
                </p>
                <div className="pt-6 border-t border-border">
                  <ul className="space-y-3">
                    {svc.bullets.map((bullet, j) => (
                      <li key={j} className="flex items-center text-sm font-medium text-foreground">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mr-3" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center bg-muted p-12 border border-border">
            <h3 className="text-2xl font-display font-bold text-foreground mb-4">Require a Custom Engagement?</h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Our teams build bespoke operational frameworks tailored to your specific regulatory, technical, and staffing requirements.
            </p>
            <Link href="/contact">
              <Button className="rounded-none bg-primary hover:bg-primary/90 text-white uppercase tracking-wider px-8 h-12">
                Initiate Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
