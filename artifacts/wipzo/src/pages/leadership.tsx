export default function Leadership() {
  const leaders = [
    {
      name: "Mohammad Safeer Husain",
      role: "Managing Director",
      domain: "Operations & Institutional Projects",
      image: `${import.meta.env.BASE_URL}images/leader-1.png`,
      bio: "Spearheading Wipzo's strategic direction, Safeer oversees all large-scale government and defence engagements. His expertise lies in building operational frameworks that can scale rapidly while maintaining strict adherence to military and institutional compliance standards."
    },
    {
      name: "Mohammad Junaid",
      role: "Head",
      domain: "Legal Process & Compliance",
      image: `${import.meta.env.BASE_URL}images/leader-2.png`,
      bio: "Directing the Legal Support division, Junaid ensures that all internal operations and external outsourcing deployments are audit-ready. He architects the stringent documentation and governance protocols that define Wipzo's corporate reliability."
    },
    {
      name: "Md. Ali Niazi",
      role: "Head",
      domain: "Technology, Strategy & Innovation",
      image: `${import.meta.env.BASE_URL}images/leader-3.png`,
      bio: "Ali leads the digital transformation and technology outsourcing sectors. He builds the technical infrastructure that supports Wipzo's operations and designs the workflow automation architectures deployed for global business clients."
    },
    {
      name: "Avisha Saxena",
      role: "Head",
      domain: "Brand Strategy, Marketing & Growth",
      image: `${import.meta.env.BASE_URL}images/leader-4.png`,
      bio: "Avisha controls Wipzo's market positioning and drives the global outreach strategy. She aligns the company's institutional pedigree with the specific needs of international corporate clients seeking outsourced digital and performance support."
    }
  ];

  return (
    <div className="w-full bg-background pt-10">
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6">Leadership Framework</h1>
          <p className="text-xl text-white/70 font-light max-w-2xl mx-auto leading-relaxed">
            A multidisciplinary executive team combining operational execution, legal governance, technology architecture, and strategic growth.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {leaders.map((leader, i) => (
              <div key={i} className="flex flex-col group">
                <div className="aspect-[4/5] w-full relative bg-muted mb-6 overflow-hidden border border-border">
                  <img 
                    src={leader.image} 
                    alt={leader.name} 
                    className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-bold text-foreground">{leader.name}</h2>
                  <div className="mt-2 mb-4 pb-4 border-b border-border">
                    <span className="text-sm font-semibold uppercase tracking-wider text-primary">{leader.role}</span>
                    <span className="text-sm font-medium text-muted-foreground ml-2">— {leader.domain}</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {leader.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
