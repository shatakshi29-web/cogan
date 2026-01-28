import { useState, useEffect } from "react";
import { Menu, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-6 md:px-12",
        isScrolled ? "glass-header shadow-sm py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="/" className="text-2xl font-serif font-bold tracking-tight text-foreground flex items-center gap-2">
          Cogan's Place
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Home</a>
          <a href="#properties" className="text-sm font-medium hover:text-primary transition-colors">Stays</a>
          <a href="#amenities" className="text-sm font-medium hover:text-primary transition-colors">Amenities</a>
          <a href="#location" className="text-sm font-medium hover:text-primary transition-colors">Location</a>
          <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-6">
            Book Now
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b shadow-lg p-6 flex flex-col gap-4 animate-in slide-in-from-top-2">
          <a href="#" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
          <a href="#properties" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Stays</a>
          <a href="#amenities" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Amenities</a>
          <a href="#location" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Location</a>
          <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-full">
            Book Now
          </Button>
        </div>
      )}
    </nav>
  );
}
