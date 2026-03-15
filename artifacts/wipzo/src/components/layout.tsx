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
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm py-3"
            : "bg-background py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col items-start leading-none cursor-pointer group">
            <span className="font-display font-extrabold text-2xl tracking-tight text-primary group-hover:text-accent transition-colors">
              WIPZO
            </span>
            <span className="text-[10px] tracking-[0.25em] text-muted-foreground font-semibold mt-0.5">
              ENTERPRISES
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  location === link.path ? "text-primary font-semibold" : "text-muted-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA — separated from nav */}
          <div className="hidden md:flex items-center pl-7 border-l border-border">
            <Link href="/contact">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold rounded-none tracking-wide text-xs uppercase px-5 h-9 shadow-none">
                Request Proposal
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-primary p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-border shadow-lg p-4 flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-medium py-2 px-4 rounded-md transition-colors ${
                  location === link.path ? "bg-muted text-primary" : "text-muted-foreground hover:bg-muted/50"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
              <Button className="w-full rounded-none tracking-wide text-xs uppercase mt-4">
                Request Proposal
              </Button>
            </Link>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-[80px]">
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
