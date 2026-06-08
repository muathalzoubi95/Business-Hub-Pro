import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, ChevronDown, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-transparent ${
        isScrolled
          ? "bg-background/80 backdrop-blur-xl border-border/50 shadow-sm py-3 md:py-4"
          : "bg-transparent py-4 md:py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 md:gap-3 group">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary text-secondary flex items-center justify-center font-bold text-xl md:text-2xl shadow-xl shadow-primary/20 group-hover:scale-105 transition-transform duration-500">
                <span className="font-serif">أ</span>
              </div>
              <span className={`font-bold text-2xl md:text-3xl tracking-tight transition-colors duration-500 ${isScrolled ? 'text-primary' : 'text-white'}`}>
                أسّس<span className="text-secondary font-serif text-3xl md:text-4xl leading-none -ml-1">.</span>
              </span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-10">
            {["الشركات الدولية", "بوابات الدفع", "خدماتنا", "آلية العمل", "الباقات"].map((item, i) => {
              const hrefs = ["#international", "#payment-gateways", "#services", "#process", "#pricing"];
              return (
                <a 
                  key={i} 
                  href={hrefs[i]} 
                  className={`text-sm font-bold tracking-wide transition-all duration-300 hover:-translate-y-0.5 ${
                    isScrolled 
                      ? 'text-foreground/80 hover:text-primary' 
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="default"
              className="bg-secondary text-primary hover:bg-secondary/90 font-black px-4 lg:px-6 h-10 lg:h-12 rounded-xl shadow-lg shadow-secondary/20 transition-all duration-300 hover:shadow-xl hover:shadow-secondary/30 hover:-translate-y-0.5"
              onClick={() => window.open("https://wa.me/966500000000", "_blank")}
              data-testid="button-nav-cta"
            >
              <PhoneCall className="w-4 h-4 ml-2" />
              <span className="hidden lg:inline">استشارة مجانية</span>
              <span className="lg:hidden">استشارة</span>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`md:hidden p-2 rounded-md transition-colors duration-300 ${isScrolled ? 'text-primary' : 'text-white'}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute top-full left-0 right-0 bg-background border-b border-border shadow-2xl transition-all duration-300 overflow-hidden ${mobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="flex flex-col gap-2 p-4 md:p-6">
          {["الشركات الدولية", "بوابات الدفع", "خدماتنا", "آلية العمل", "الباقات"].map((item, i) => {
            const hrefs = ["#international", "#payment-gateways", "#services", "#process", "#pricing"];
            return (
              <a
                key={i}
                href={hrefs[i]}
                className="text-foreground font-bold py-3 px-4 rounded-lg hover:bg-muted transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            );
          })}
          <Button
            className="w-full bg-secondary text-primary hover:bg-secondary/90 font-bold h-12 mt-4 rounded-xl"
            onClick={() => {
              window.open("https://wa.me/966500000000", "_blank");
              setMobileMenuOpen(false);
            }}
          >
            <PhoneCall className="w-4 h-4 ml-2" />
            استشارة مجانية
          </Button>
        </div>
      </div>
    </header>
  );
}
