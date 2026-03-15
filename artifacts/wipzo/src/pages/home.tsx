import { useState } from "react";
import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Shield, Users, Globe2, Briefcase, Landmark, Scaling } from "lucide-react";
import { useSubmitContact, contactFormSchema, type ContactFormData } from "@/hooks/use-contact";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const submitContact = useSubmitContact();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", organisation: "", requirement: "", email: "", phone: "", message: "" },
  });

  function onSubmit(data: ContactFormData) {
    submitContact.mutate(data, {
      onSuccess: () => {
        form.reset();
        setModalOpen(false);
      },
    });
  }

  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center bg-primary overflow-hidden">
        {/* Top-right Request Proposal button */}
        <div className="absolute top-6 right-6 sm:right-10 z-20">
          <Button
            onClick={() => setModalOpen(true)}
            className="rounded-none bg-accent hover:bg-accent/90 text-primary font-bold h-10 px-6 text-xs uppercase tracking-widest shadow-none"
          >
            Request Proposal
          </Button>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20">
          
          <div className="text-white space-y-8 max-w-2xl">
            <div className="inline-block px-4 py-1.5 border border-white/20 bg-white/5 backdrop-blur-sm rounded-none text-xs font-semibold tracking-widest uppercase text-white/80">
              Institutional Grade Execution
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold leading-[1.15] tracking-tight text-white">
              Structured Government Execution & Global Business Support
            </h1>
            <p className="text-lg md:text-xl text-white/70 leading-relaxed font-light">
              Wipzo Enterprises delivers disciplined operational execution for government institutions and structured outsourcing support for global organisations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/government-projects">
                <Button className="w-full sm:w-auto rounded-none bg-accent hover:bg-accent/90 text-primary font-bold h-12 px-8 text-sm uppercase tracking-wide">
                  Government Engagement
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" className="w-full sm:w-auto rounded-none border-white/30 text-white hover:bg-white hover:text-primary font-semibold h-12 px-8 text-sm uppercase tracking-wide bg-transparent">
                  Business & Outsourcing
                </Button>
              </Link>
            </div>
          </div>

          {/* Institutional Grid Art (CSS/SVG) */}
          <div className="hidden lg:block relative w-full h-[500px]">
            <svg className="absolute inset-0 w-full h-full text-white/10" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#gridPattern)" />
            </svg>
            <div className="absolute top-[20%] left-[10%] w-48 h-48 border border-accent/40" />
            <div className="absolute top-[35%] left-[25%] w-64 h-64 border-2 border-white/20 backdrop-blur-[2px] bg-white/5" />
            <div className="absolute bottom-[15%] right-[10%] w-32 h-32 bg-accent/20 border border-accent/50" />
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-primary via-transparent to-primary/50" />
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl font-display font-bold text-foreground mb-6">Built on Operational Discipline</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Wipzo Enterprises is an operations-focused organisation delivering structured workforce deployment, government project execution, and global business support services. Built through large-scale defence and institutional assignments across India, the company operates under compliance-driven systems, defined reporting structures, and disciplined workforce management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="rounded-none border-border hover:border-primary/50 transition-colors shadow-none hover:shadow-md">
              <CardHeader>
                <Landmark className="w-10 h-10 text-primary mb-4" />
                <CardTitle className="text-xl">Government & Defence Execution</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                  Operational support, manpower deployment, and facility coordination for institutional and defence-aligned projects.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="rounded-none border-border hover:border-primary/50 transition-colors shadow-none hover:shadow-md">
              <CardHeader>
                <Users className="w-10 h-10 text-primary mb-4" />
                <CardTitle className="text-xl">Workforce & Facility Management</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                  Structured workforce mobilisation, vendor coordination, and operational supervision across regulated environments.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="rounded-none border-border hover:border-primary/50 transition-colors shadow-none hover:shadow-md">
              <CardHeader>
                <Globe2 className="w-10 h-10 text-primary mb-4" />
                <CardTitle className="text-xl">Global Business Support</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                  Legal, administrative, technical, and digital support services delivered through disciplined outsourcing frameworks.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* EXPERIENCE METRICS */}
      <section className="py-16 bg-muted border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-border">
            <div className="flex flex-col items-center text-center px-4">
              <span className="text-2xl md:text-3xl font-display font-extrabold text-primary mb-2">500+</span>
              <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Professionals Deployed</span>
            </div>
            <div className="flex flex-col items-center text-center px-4">
              <span className="text-2xl md:text-3xl font-display font-extrabold text-primary mb-2">Pan-India</span>
              <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Multi-State Operations</span>
            </div>
            <div className="flex flex-col items-center text-center px-4">
              <span className="text-2xl md:text-3xl font-display font-extrabold text-primary mb-2">Ministry</span>
              <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Level Project Execution</span>
            </div>
            <div className="flex flex-col items-center text-center px-4">
              <span className="text-2xl md:text-3xl font-display font-extrabold text-primary mb-2">20%</span>
              <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Efficiency Improvement</span>
            </div>
          </div>
        </div>
      </section>

      {/* GOVERNMENT & INSTITUTIONAL WORK */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-display font-bold text-foreground mb-4">Government & Institutional Work</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Wipzo has delivered structured manpower and operational coordination for defence-aligned and institutional projects across India, operating within defined reporting frameworks and regulatory oversight.
              </p>
            </div>
            <Link href="/government-projects">
              <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-white uppercase tracking-wider text-xs px-6">
                View Government Projects
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Indian Air Force – Service Agreement",
                desc: "Provision of specialised dental professionals under a structured service agreement. Deployment, compliance documentation, and reporting coordination."
              },
              {
                title: "Amarnath Yatra – Staffing & Coordination",
                desc: "Large-scale manpower deployment during the pilgrimage. Operational staffing, supervision, and coordination in high-volume conditions."
              },
              {
                title: "Ministry of Defence Linked Assignments",
                desc: "Operational support and workforce deployment for ministry-aligned requirements. Structured vendor coordination and regulatory compliance."
              }
            ].map((proj, i) => (
              <div key={i} className="bg-muted p-8 border-l-4 border-primary">
                <h3 className="font-display font-bold text-lg text-foreground mb-3">{proj.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{proj.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BUSINESS & OUTSOURCING SERVICES */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-display font-bold text-white mb-4">Business & Outsourcing Services</h2>
              <p className="text-white/70 text-lg leading-relaxed">
                Alongside institutional operations, Wipzo provides structured outsourcing support to businesses and international organisations seeking disciplined execution and operational reliability.
              </p>
            </div>
            <Link href="/services">
              <Button variant="outline" className="rounded-none border-white/30 text-white hover:bg-white hover:text-primary uppercase tracking-wider text-xs px-6 bg-transparent">
                View All Services
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Legal Support Services", icon: <Shield className="w-6 h-6 mb-4 text-accent" />, desc: "Legal process outsourcing, drafting support, and structured documentation workflows." },
              { title: "Backend & Admin Support", icon: <Briefcase className="w-6 h-6 mb-4 text-accent" />, desc: "Process support, documentation management, and administrative coordination." },
              { title: "Software & Tech Support", icon: <Scaling className="w-6 h-6 mb-4 text-accent" />, desc: "Platform support, system development, and workflow automation." },
              { title: "Digital & Performance", icon: <Globe2 className="w-6 h-6 mb-4 text-accent" />, desc: "Digital infrastructure management, campaign support, and performance monitoring." },
            ].map((svc, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors cursor-pointer">
                {svc.icon}
                <h3 className="font-display font-semibold text-lg text-white mb-2">{svc.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK & GOVERNANCE */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* How we work */}
          <div>
            <h2 className="text-3xl font-display font-bold text-foreground mb-8">Structured Methodology</h2>
            <div className="space-y-8">
              {[
                { step: "01", title: "Requirement Assessment", desc: "Understanding operational scope, compliance needs, and workforce requirements." },
                { step: "02", title: "Structured Deployment", desc: "Mobilising teams through defined SOP-based workflows." },
                { step: "03", title: "Reporting & Monitoring", desc: "Regular reporting, operational supervision, and performance tracking." },
                { step: "04", title: "Compliance & Review", desc: "Periodic review ensuring adherence to regulatory and institutional standards." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 font-display font-bold text-3xl text-border leading-none">{item.step}</div>
                  <div>
                    <h4 className="font-semibold text-foreground text-lg mb-1">{item.title}</h4>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Governance */}
          <div className="bg-muted p-10 lg:p-12 border border-border">
            <h2 className="text-2xl font-display font-bold text-foreground mb-6">Governance & Compliance</h2>
            <p className="text-muted-foreground mb-8">
              Every deployment and service framework operates under strict institutional standards, ensuring reliability and risk mitigation.
            </p>
            <ul className="space-y-4">
              {[
                "NDA-protected operational teams",
                "Defined reporting and escalation structures",
                "Audit-ready documentation systems",
                "Regulatory awareness across India, UK, and UAE frameworks",
                "Risk-controlled deployment models"
              ].map((point, i) => (
                <li key={i} className="flex items-start gap-3 text-sm font-medium text-foreground">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span className="pt-0.5">{point}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>

      {/* LEADERSHIP TEASER */}
      <section className="py-24 bg-muted border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-display font-bold text-foreground mb-4">Leadership Framework</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
            Wipzo Enterprises is led by a multidisciplinary leadership team combining operational execution, legal governance, technology architecture, and strategic brand development.
          </p>
          <Link href="/leadership">
            <Button className="rounded-none bg-primary hover:bg-primary/90 text-white uppercase tracking-wider text-xs px-8 py-6">
              Meet The Leadership Team
            </Button>
          </Link>
        </div>
      </section>

      {/* Submit Requirement Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-2xl rounded-none p-0 gap-0 overflow-hidden">
          <div className="bg-primary px-8 py-6">
            <DialogHeader>
              <DialogTitle className="text-white text-xl font-display font-bold tracking-tight">Submit Requirement</DialogTitle>
              <DialogDescription className="text-white/60 text-sm mt-1">
                Fill in your details and our team will reach out within 24 hours.
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="px-8 py-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" className="rounded-none h-11" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="organisation"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">Organisation</FormLabel>
                        <FormControl>
                          <Input placeholder="Institution or Company Name" className="rounded-none h-11" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="requirement"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">Primary Requirement</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="rounded-none h-11">
                            <SelectValue placeholder="Select requirement type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="gov">Government / Defence Execution</SelectItem>
                          <SelectItem value="workforce">Workforce Mobilisation</SelectItem>
                          <SelectItem value="legal">Legal Support Outsourcing</SelectItem>
                          <SelectItem value="tech">Technology / Digital Support</SelectItem>
                          <SelectItem value="other">Other Outsourcing Needs</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">Corporate Email</FormLabel>
                        <FormControl>
                          <Input placeholder="john@company.com" className="rounded-none h-11" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">Contact Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+91 XXX XXX XXXX" className="rounded-none h-11" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">Operational Details (Optional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Describe the scope of work or compliance requirements..."
                          className="rounded-none min-h-[90px] resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={submitContact.isPending}
                  className="w-full rounded-none bg-primary hover:bg-primary/90 text-white uppercase tracking-widest text-xs h-12 font-semibold mt-2"
                >
                  {submitContact.isPending ? "Submitting..." : "Submit Enquiry"}
                </Button>
              </form>
            </Form>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
