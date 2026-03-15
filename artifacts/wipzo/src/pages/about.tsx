import { Building2, ShieldCheck, Target } from "lucide-react";

export default function About() {
  return (
    <div className="w-full bg-background pt-10">
      
      {/* Page Header */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6">Institutional Pedigree. Operational Precision.</h1>
            <p className="text-xl text-white/70 font-light leading-relaxed">
              Wipzo Enterprises operates at the intersection of government execution and structured corporate outsourcing, providing reliable frameworks for complex deployments.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-display font-bold text-foreground mb-6">Our Foundation</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Wipzo Enterprises was established with a singular focus: to bring structured discipline to operational deployment and support services. Originating from large-scale workforce provisions for Indian government and defence-aligned entities, we have built systems that prioritise compliance, reporting, and operational continuity.
                </p>
                <p>
                  Today, those same institutional frameworks are applied to our global business outsourcing division. Whether deploying 500+ personnel for a government mandate or establishing a dedicated legal processing team for an international firm, our approach remains identical: defined SOPs, stringent governance, and measured execution.
                </p>
              </div>
            </div>
            <div className="bg-muted p-10 border-l-4 border-primary">
              <h3 className="font-display font-bold text-xl mb-6">Core Values</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <ShieldCheck className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground">Compliance First</h4>
                    <p className="text-sm text-muted-foreground mt-1">Audit-ready documentation and strict adherence to regulatory standards across all deployments.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Target className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground">Operational Discipline</h4>
                    <p className="text-sm text-muted-foreground mt-1">Systems built on Standard Operating Procedures (SOPs) rather than ad-hoc management.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Building2 className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground">Institutional Reporting</h4>
                    <p className="text-sm text-muted-foreground mt-1">Clear escalation matrices and transparent performance tracking for all client engagements.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
