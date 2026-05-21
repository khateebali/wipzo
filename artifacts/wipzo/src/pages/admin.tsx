import { useQuery } from "@tanstack/react-query";

type Enquiry = {
  id: number;
  name: string;
  organisation: string;
  requirement: string;
  email: string;
  phone: string;
  message: string | null;
  createdAt: string;
};

const requirementLabels: Record<string, string> = {
  gov: "Government / Defence Execution",
  workforce: "Workforce Mobilisation",
  legal: "Legal Support Outsourcing",
  tech: "Technology / Digital Support",
  other: "Other Outsourcing Needs",
};

async function fetchEnquiries(): Promise<Enquiry[]> {
  const res = await fetch("/api/enquiries");
  if (!res.ok) throw new Error("Failed to fetch enquiries");
  return res.json();
}

export default function Admin() {
  const { data: enquiries, isLoading, isError, refetch } = useQuery({
    queryKey: ["enquiries"],
    queryFn: fetchEnquiries,
  });

  return (
    <div className="w-full bg-background pt-10">
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-2">
            Enquiry Submissions
          </h1>
          <p className="text-white/70 font-light">
            All requirement submissions received from the website.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <p className="text-muted-foreground text-sm">
              {enquiries ? `${enquiries.length} total submission${enquiries.length !== 1 ? "s" : ""}` : ""}
            </p>
            <button
              onClick={() => refetch()}
              className="text-xs uppercase tracking-wider font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              Refresh
            </button>
          </div>

          {isLoading && (
            <div className="text-center py-20 text-muted-foreground">Loading submissions...</div>
          )}

          {isError && (
            <div className="text-center py-20 text-destructive">
              Failed to load submissions. Please check your connection and try again.
            </div>
          )}

          {enquiries && enquiries.length === 0 && (
            <div className="text-center py-20 text-muted-foreground border border-border">
              No submissions yet.
            </div>
          )}

          {enquiries && enquiries.length > 0 && (
            <div className="space-y-4">
              {enquiries.map((enquiry) => (
                <div key={enquiry.id} className="border border-border bg-card p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                    <div>
                      <h2 className="text-xl font-display font-bold text-foreground">{enquiry.name}</h2>
                      <p className="text-muted-foreground text-sm mt-1">{enquiry.organisation}</p>
                    </div>
                    <div className="flex flex-col items-start md:items-end gap-2">
                      <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
                        {requirementLabels[enquiry.requirement] ?? enquiry.requirement}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(enquiry.createdAt).toLocaleString("en-IN", {
                          day: "2-digit", month: "short", year: "numeric",
                          hour: "2-digit", minute: "2-digit",
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 pt-4 border-t border-border">
                    <div>
                      <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-1">Email</p>
                      <a href={`mailto:${enquiry.email}`} className="text-primary hover:underline text-sm">
                        {enquiry.email}
                      </a>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-1">Phone</p>
                      <p className="text-sm text-foreground">{enquiry.phone}</p>
                    </div>
                  </div>

                  {enquiry.message && (
                    <div className="pt-4 border-t border-border">
                      <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-2">
                        Operational Details
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                        {enquiry.message}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
