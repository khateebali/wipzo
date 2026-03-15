import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Building, ShieldAlert, BadgeCheck } from "lucide-react";

export default function GovernmentProjects() {
  return (
    <div className="w-full bg-background pt-10">
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6">Government & Defence Execution</h1>
            <p className="text-xl text-white/70 font-light leading-relaxed">
              Proven capability in deploying and managing critical manpower for national ministries, defence institutions, and large-scale public initiatives.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="flex flex-col md:flex-row gap-12 items-start p-10 bg-muted border border-border">
            <div className="md:w-1/3">
              <ShieldAlert className="w-12 h-12 text-primary mb-6" />
              <h2 className="text-2xl font-display font-bold text-foreground mb-2">Indian Air Force</h2>
              <p className="text-sm uppercase tracking-widest text-muted-foreground font-semibold">Service Agreement</p>
            </div>
            <div className="md:w-2/3 border-l-0 md:border-l border-border md:pl-12">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Execution of a highly structured service agreement requiring the provision of specialised dental and medical professionals to defence installations. This mandate required rigorous background verification, strict adherence to military protocols, and flawless operational coordination.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-medium text-foreground">
                <li className="flex items-center"><BadgeCheck className="w-4 h-4 text-accent mr-2" /> Specialist Deployment</li>
                <li className="flex items-center"><BadgeCheck className="w-4 h-4 text-accent mr-2" /> Background & Security Clearance</li>
                <li className="flex items-center"><BadgeCheck className="w-4 h-4 text-accent mr-2" /> Protocol Compliance</li>
                <li className="flex items-center"><BadgeCheck className="w-4 h-4 text-accent mr-2" /> Daily Reporting Matrices</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-12 items-start p-10 bg-card border border-border">
            <div className="md:w-1/3">
              <Building className="w-12 h-12 text-primary mb-6" />
              <h2 className="text-2xl font-display font-bold text-foreground mb-2">Amarnath Yatra</h2>
              <p className="text-sm uppercase tracking-widest text-muted-foreground font-semibold">Staffing & Coordination</p>
            </div>
            <div className="md:w-2/3 border-l-0 md:border-l border-border md:pl-12">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Management of massive operational scale during one of India's largest and most sensitive pilgrimages. Wipzo was responsible for vast manpower deployment in high-altitude, high-pressure environments, requiring precise logistical synchronization and crisis-ready supervision.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-medium text-foreground">
                <li className="flex items-center"><BadgeCheck className="w-4 h-4 text-accent mr-2" /> Large-Scale Mobilisation</li>
                <li className="flex items-center"><BadgeCheck className="w-4 h-4 text-accent mr-2" /> High-Altitude Logistics</li>
                <li className="flex items-center"><BadgeCheck className="w-4 h-4 text-accent mr-2" /> Crisis Management Protocols</li>
                <li className="flex items-center"><BadgeCheck className="w-4 h-4 text-accent mr-2" /> Multivendor Coordination</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-12 items-start p-10 bg-muted border border-border">
            <div className="md:w-1/3">
              <ShieldAlert className="w-12 h-12 text-primary mb-6" />
              <h2 className="text-2xl font-display font-bold text-foreground mb-2">Ministry of Defence</h2>
              <p className="text-sm uppercase tracking-widest text-muted-foreground font-semibold">Linked Assignments</p>
            </div>
            <div className="md:w-2/3 border-l-0 md:border-l border-border md:pl-12">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Ongoing operational support and workforce deployment across various ministry-aligned facilities. Wipzo provides the backbone of facility management and operational staffing under strict institutional oversight and non-disclosure parameters.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-medium text-foreground">
                <li className="flex items-center"><BadgeCheck className="w-4 h-4 text-accent mr-2" /> NDA-Protected Teams</li>
                <li className="flex items-center"><BadgeCheck className="w-4 h-4 text-accent mr-2" /> Facility Staffing</li>
                <li className="flex items-center"><BadgeCheck className="w-4 h-4 text-accent mr-2" /> Regulatory Adherence</li>
                <li className="flex items-center"><BadgeCheck className="w-4 h-4 text-accent mr-2" /> Continuous Audit Readiness</li>
              </ul>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
