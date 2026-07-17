import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import LogoLottie from "./LogoLottie";

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Detect scroll to style Navbar on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Overview" },
    { id: "design", label: "Graphic Design & Marketing" },
    { id: "web", label: "Web Design & Development" },
    { id: "hobby", label: "Hobby Art" },
  ];




  const handleNavClick = (id: string) => {
    setCurrentPage(id);
    window.location.hash = id;
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav
      id="main-navigation-bar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md border-b border-zinc-200/50 py-3 shadow-xs"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          
          {/* Left: Logo & Brand Name */}
          <div
            id="brand-logo-container"
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-3 cursor-pointer select-none group"
          >
            {/* Logo Lottie integration */}
            <LogoLottie />

            <div className="flex flex-col">
              <span className="font-display font-bold text-sm tracking-widest text-zinc-900 group-hover:text-zinc-600 transition-colors uppercase">
                MIGUEL SABATER
              </span>
              <span className="text-[10px] font-mono text-zinc-500 tracking-wider">
                DESIGNER & DEVELOPER
              </span>
            </div>
          </div>

          {/* Center/Right: Desktop Navigation links with grey-dark grey color accents */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-4 py-2 text-xs font-mono tracking-wider font-medium uppercase transition-colors cursor-pointer ${
                    isActive
                      ? "text-zinc-950 font-semibold"
                      : "text-zinc-500 hover:text-zinc-900"
                  }`}
                >
                  {item.label}
                  {/* Underline for active state */}
                  {isActive && (
                    <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-zinc-900" />
                  )}
                </button>
              );
            })}

            {/* Quick Contact Badge */}
            <a
              href="mailto:sabatermiguelalfonso@gmail.com"
              className="ml-4 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white rounded text-xs font-mono uppercase tracking-wider flex items-center gap-1 transition-all"
            >
              Contact <ArrowUpRight size={12} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-zinc-200 shadow-lg px-4 pt-3 pb-6 space-y-2">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 text-xs font-mono tracking-widest uppercase rounded-md transition-colors ${
                  isActive
                    ? "bg-zinc-100 text-zinc-950 font-semibold"
                    : "text-zinc-500 hover:text-zinc-950 hover:bg-zinc-50"
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-4 px-4">
            <a
              href="mailto:sabatermiguelalfonso@gmail.com"
              className="w-full justify-center px-4 py-3 bg-zinc-900 hover:bg-zinc-800 text-white rounded text-xs font-mono uppercase tracking-wider flex items-center gap-2 transition-colors"
            >
              Send an Email <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
