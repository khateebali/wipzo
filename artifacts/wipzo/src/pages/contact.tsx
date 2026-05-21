import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSubmitContact, contactFormSchema, type ContactFormData } from "@/hooks/use-contact";
import { Building2, Mail, Phone } from "lucide-react";

export default function Contact() {
  const submitContact = useSubmitContact();
  
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      organisation: "",
      requirement: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  function onSubmit(data: ContactFormData) {
    submitContact.mutate(data, {
      onSuccess: () => form.reset()
    });
  }

  return (
    <div className="w-full bg-background pt-10">
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6">Initiate Engagement</h1>
            <p className="text-xl text-white/70 font-light leading-relaxed">
              Submit your operational or outsourcing requirement. Our assessment team will review the parameters and establish a formal consultation.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h3 className="text-lg font-display font-bold text-foreground mb-4 uppercase tracking-wider">Engagement Categories</h3>
                <div className="space-y-6">
                  <div className="p-6 bg-muted border-l-2 border-primary">
                    <h4 className="font-semibold text-foreground mb-2">Government & Institutional</h4>
                    <p className="text-sm text-muted-foreground">Manpower deployment, facility management, and defence-aligned support.</p>
                  </div>
                  <div className="p-6 bg-muted border-l-2 border-primary">
                    <h4 className="font-semibold text-foreground mb-2">Business Support & Outsourcing</h4>
                    <p className="text-sm text-muted-foreground">Legal, administrative, technological, and digital outsourcing frameworks.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-display font-bold text-foreground mb-4 uppercase tracking-wider">Corporate Office</h3>
                <div className="space-y-4 text-muted-foreground">
                  <p className="flex items-center"><Building2 className="w-5 h-5 mr-4 text-primary" /> Wipzo HQ, India</p>
                  <p className="flex items-center"><Mail className="w-5 h-5 mr-4 text-primary" /> info@wipzo.in</p>
                  <p className="flex items-center"><Phone className="w-5 h-5 mr-4 text-primary" /> Request via portal for formal callback</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-display font-bold text-foreground mb-4 uppercase tracking-wider">Branch Office</h3>
                <div className="space-y-4 text-muted-foreground">
                  <p className="flex items-start"><Building2 className="w-5 h-5 mr-4 mt-0.5 text-primary shrink-0" /> M-3, Kisan Bazar, Vibhuti Khand, Gomti Nagar, Lucknow - 226010</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3 bg-card border border-border p-8 md:p-12 shadow-sm">
              <h2 className="text-2xl font-display font-bold text-foreground mb-8">Requirement Submission</h2>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" className="rounded-none bg-background h-12" {...field} />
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
                          <FormLabel className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Organisation</FormLabel>
                          <FormControl>
                            <Input placeholder="Institution or Company Name" className="rounded-none bg-background h-12" {...field} />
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
                        <FormLabel className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Primary Requirement</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="rounded-none bg-background h-12">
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Corporate Email</FormLabel>
                          <FormControl>
                            <Input placeholder="john@company.com" className="rounded-none bg-background h-12" {...field} />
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
                          <FormLabel className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Contact Number</FormLabel>
                          <FormControl>
                            <Input placeholder="+91 XXX XXX XXXX" className="rounded-none bg-background h-12" {...field} />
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
                        <FormLabel className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Operational Details (Optional)</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Provide initial scope of work or compliance requirements..." 
                            className="rounded-none bg-background min-h-[120px]" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full rounded-none bg-primary hover:bg-primary/90 text-white uppercase tracking-wider h-14 font-semibold mt-4"
                    disabled={submitContact.isPending}
                  >
                    {submitContact.isPending ? "Submitting..." : "Submit Enquiry"}
                  </Button>
                </form>
              </Form>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
