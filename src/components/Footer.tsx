import { ArrowUp, Mail, ExternalLink, Globe } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="portfolio-footer" className="bg-zinc-50 border-t border-zinc-200/60 py-16 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top footer section */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-10 md:gap-4 pb-12 border-b border-zinc-200">
          
          <div className="space-y-4 max-w-md">
            <h3 className="font-display font-bold text-sm tracking-widest text-zinc-900 uppercase">
              MIGUEL ALFONSO SABATER
            </h3>
            <p className="text-zinc-500 text-xs leading-relaxed font-sans">
              Bridging modern tech solutions with bespoke design craft. Built on 9+ years of design expertise, WordPress performance optimizations, and full-stack integration strategies.
            </p>
            <div className="text-xs text-zinc-400 font-mono">
              Baguio City, Philippines
            </div>
          </div>

          {/* Quick connections */}
          <div className="space-y-4">
            <span className="block text-[11px] font-mono tracking-wider text-zinc-400 uppercase">
              Quick Connections
            </span>
            <div className="flex flex-col gap-2.5">
              <a
                href="mailto:sabatermiguelalfonso@gmail.com"
                className="flex items-center gap-2 text-xs font-mono text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                <Mail size={13} />
                sabatermiguelalfonso@gmail.com
              </a>

            </div>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="p-3 bg-white border border-zinc-200 hover:border-zinc-400 text-zinc-600 hover:text-zinc-950 rounded-full transition-all shadow-xs cursor-pointer"
            title="Back to Top"
          >
            <ArrowUp size={16} />
          </button>

        </div>

        {/* Bottom copyright section */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 gap-4">
          <p className="text-[11px] font-mono text-zinc-400">
            © {new Date().getFullYear()} Miguel Alfonso Sabater. All Rights Reserved.
          </p>
          <div className="flex gap-4 text-[11px] font-mono text-zinc-400">
            <span>Crafted with React & Tailwind</span>
            <span>•</span>
            <span>Minimalist Aesthetic</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
