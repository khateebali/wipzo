import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Building2, ChevronRight, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Government Projects", path: "/government-projects" },
    { name: "Leadership", path: "/leadership" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-accent selection:text-primary">
      {/* Sticky Navbar */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-200 border-b ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md border-border shadow-sm"
            : "bg-background border-border/50"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 grid grid-cols-[auto_1fr_auto] items-center gap-6">

          {/* Left: Logo */}
          <Link href="/" className="flex flex-col items-start leading-none cursor-pointer group w-fit">
            <span className="font-display font-extrabold text-xl tracking-tight text-primary group-hover:text-accent transition-colors duration-150">
              WIPZO
            </span>
            <span className="text-[9px] tracking-[0.3em] text-muted-foreground font-semibold uppercase mt-[2px]">
              Enterprises
            </span>
          </Link>

          {/* Center: Nav links — truly centered in flex column */}
          <nav className="hidden md:flex items-center justify-center gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`text-[13px] font-medium whitespace-nowrap transition-colors duration-150 hover:text-primary ${
                  location === link.path
                    ? "text-primary font-semibold"
                    : "text-muted-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right: CTA */}
          <div className="hidden md:flex items-center justify-end">
            <Link href="/contact">
              <Button
                size="sm"
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none font-semibold tracking-widest text-[11px] uppercase px-5 h-9 shadow-none transition-colors duration-150"
              >
                Request Proposal
              </Button>
            </Link>
          </div>

          {/* Mobile: hamburger aligned right */}
          <div className="md:hidden col-start-3 flex justify-end">
            <button
              className="text-primary p-1.5 -mr-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-border shadow-lg py-4 px-6 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-medium py-2.5 px-3 transition-colors ${
                  location === link.path
                    ? "text-primary font-semibold bg-muted"
                    : "text-muted-foreground hover:text-primary hover:bg-muted/50"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-3 mt-2 border-t border-border">
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full rounded-none tracking-widest text-[11px] uppercase font-semibold h-10">
                  Request Proposal
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground pt-16 pb-8 border-t border-primary-foreground/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex flex-col items-start leading-none mb-6">
                <span className="font-display font-extrabold text-3xl tracking-tight text-white">
                  WIPZO
                </span>
                <span className="text-xs tracking-[0.25em] text-white/60 font-semibold mt-1">
                  ENTERPRISES
                </span>
              </div>
              <p className="text-white/70 text-sm max-w-sm leading-relaxed">
                Structured workforce deployment, government project execution, and disciplined global business support services operating under compliance-driven systems.
              </p>
            </div>
            <div>
              <h4 className="font-display font-semibold text-white mb-6 uppercase text-xs tracking-wider">Navigation</h4>
              <ul className="space-y-3 text-sm text-white/70">
                <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-accent transition-colors">About</Link></li>
                <li><Link href="/services" className="hover:text-accent transition-colors">Services</Link></li>
                <li><Link href="/government-projects" className="hover:text-accent transition-colors">Government Projects</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-semibold text-white mb-6 uppercase text-xs tracking-wider">Connect</h4>
              <ul className="space-y-3 text-sm text-white/70">
                <li><Link href="/leadership" className="hover:text-accent transition-colors">Leadership Team</Link></li>
                <li><Link href="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
                <li className="pt-4">
                  <Link href="/contact">
                    <span className="inline-flex items-center text-accent hover:text-white transition-colors font-medium">
                      Submit Requirement <ChevronRight className="ml-1 w-4 h-4" />
                    </span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-white/50">
            <p>© {new Date().getFullYear()} Wipzo Enterprises. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
