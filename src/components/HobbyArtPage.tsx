import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye, Brush, Heart } from "lucide-react";
import { GraphicDesignProject } from "../types";
import Lightbox from "./Lightbox";
import FadeInWhenVisible from "./FadeInWhenVisible";

// Dynamically glob files from assets/DigitalArt/paint
const paintGlob = (import.meta as any).glob('@/assets/DigitalArt/paint/*.{png,jpg,jpeg,PNG,JPG,JPEG}', {
  eager: true,
  import: 'default'
});

// Dynamically glob files from assets/DigitalArt/Chibi
const chibiGlob = (import.meta as any).glob('@/assets/DigitalArt/Chibi/*.{png,jpg,jpeg,PNG,JPG,JPEG}', {
  eager: true,
  import: 'default'
});

// Helper to format filenames to titles
function formatTitle(filePath: string): string {
  const filename = filePath.split('/').pop() || '';
  const nameWithoutExt = filename.replace(/\.[^/.]+$/, "");
  return nameWithoutExt
    .replace(/[_-]/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase());
}

// Map Paint Artworks
const allPaintArtworks: GraphicDesignProject[] = Object.entries(paintGlob).map(([filePath, url], idx) => ({
  id: `paint-${idx}`,
  title: formatTitle(filePath),
  category: "Digital Painting",
  imageUrl: url as string,
  description: "Digital painting landscape study / environment artwork.",
  tags: ["Digital Paint", "Landscape Art", "Hobby Work"],
  imageGallery: []
}));

// Exclude before/after comparison images from the general gallery grid
const paintArtworks = allPaintArtworks.filter(art => 
  !art.title.toLowerCase().includes("before") && 
  !art.title.toLowerCase().includes("after")
);

// Extract the raw image URLs for the Before/After comparison
const beforeImage = Object.entries(paintGlob).find(([filePath]) => filePath.toLowerCase().includes("1before"))?.[1] as string || "";
const afterImage = Object.entries(paintGlob).find(([filePath]) => filePath.toLowerCase().includes("1after"))?.[1] as string || "";

// Map Chibi Artworks
const chibiArtworks: GraphicDesignProject[] = Object.entries(chibiGlob).map(([filePath, url], idx) => ({
  id: `chibi-${idx}`,
  title: formatTitle(filePath),
  category: "Chibi Art",
  imageUrl: url as string,
  description: "Cute chibi character illustration and sketch artwork.",
  tags: ["Digital Illustration", "Chibi Style", "Character Art"],
  imageGallery: []
}));

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
}

function BeforeAfterSlider({ beforeImage, afterImage }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState<number>(50);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseLeave = () => {
    setSliderPosition(50); // snap back to center when mouse leaves
  };

  return (
    <div 
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full rounded-lg overflow-hidden border border-zinc-200/80 dark:border-zinc-800 shadow-inner cursor-ew-resize select-none bg-zinc-100 dark:bg-zinc-900"
      style={{ aspectRatio: "16/10" }}
    >
      {/* After Image (Background) */}
      <img 
        src={afterImage} 
        alt="After finished painting" 
        className="absolute inset-0 w-full h-full object-cover pointer-events-none" 
      />

      {/* Before Image (Clipped Overlay) */}
      <img 
        src={beforeImage} 
        alt="Before sketch" 
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      />

      {/* Divider Line */}
      <div 
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-xl pointer-events-none z-10"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Handle circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shadow-md flex items-center justify-center text-[10px] text-zinc-600 dark:text-zinc-300 font-mono tracking-tighter">
          ◀▶
        </div>
      </div>
      
      {/* Labels */}
      <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-black/60 text-white text-[9px] font-mono uppercase rounded pointer-events-none tracking-widest z-10 border border-white/10">
        Before
      </span>
      <span className="absolute bottom-3 right-3 px-2.5 py-1 bg-black/60 text-white text-[9px] font-mono uppercase rounded pointer-events-none tracking-widest z-10 border border-white/10">
        After
      </span>
    </div>
  );
}

export default function HobbyArtPage() {
  const [selectedArt, setSelectedArt] = useState<GraphicDesignProject | null>(null);
  const [activeArtList, setActiveArtList] = useState<GraphicDesignProject[]>([]);

  const handleClose = () => setSelectedArt(null);

  const handleNext = () => {
    if (!selectedArt || activeArtList.length === 0) return;
    const currentIndex = activeArtList.findIndex((p) => p.id === selectedArt.id);
    const nextIndex = (currentIndex + 1) % activeArtList.length;
    setSelectedArt(activeArtList[nextIndex]);
  };

  const handlePrev = () => {
    if (!selectedArt || activeArtList.length === 0) return;
    const currentIndex = activeArtList.findIndex((p) => p.id === selectedArt.id);
    const prevIndex = (currentIndex - 1 + activeArtList.length) % activeArtList.length;
    setSelectedArt(activeArtList[prevIndex]);
  };

  return (
    <div className="space-y-24 py-8">
      
      {/* Page Header */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-4">
        <span className="text-xs font-mono tracking-widest text-zinc-500 dark:text-zinc-400 uppercase">
          Personal Creations
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 uppercase">
          Hobby Art & Illustrations
        </h1>
        <p className="text-zinc-600 dark:text-zinc-300 font-sans text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Step into my personal digital sketchbook. A curation of environments, concept landscapes, character drawings, and chibi artwork.
        </p>
      </section>

      {/* 1. Digital Paint Section (First Section) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-zinc-200/60 dark:border-zinc-800/60 pt-16">
        <div className="flex items-center gap-3 mb-10">
          <Brush size={20} className="text-zinc-700 dark:text-zinc-400 animate-pulse" />
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 uppercase">
            Digital Paintings
          </h2>
        </div>

        {/* Featured Before/After Comparison Spotlight */}
        {beforeImage && afterImage && (
          <div className="mb-12 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-100 dark:border-zinc-800 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 p-6 grid md:grid-cols-5 gap-8 items-center">
            <div className="md:col-span-2 space-y-4">
              <span className="inline-block px-2.5 py-1 bg-zinc-100 dark:bg-zinc-800 rounded text-zinc-600 dark:text-zinc-300 text-[10px] font-mono uppercase tracking-wider border border-zinc-200/40 dark:border-zinc-700/50">
                Interactive Study
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50 leading-tight">
                Before & After Painting Process
              </h3>
              <p className="text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed">
                Hover your mouse back and forth over the artwork comparison screen to reveal the original sketch underneath and the final painted digital environment details.
              </p>
              <div className="flex gap-4 text-xs font-mono text-zinc-500 pt-2">
                <div>
                  <span className="block text-[10px] uppercase text-zinc-400 dark:text-zinc-500">Left Side</span>
                  <span className="dark:text-zinc-400">Original Photo / Sketch (Before)</span>
                </div>
                <div className="border-l border-zinc-200 dark:border-zinc-800 pl-4">
                  <span className="block text-[10px] uppercase text-zinc-400 dark:text-zinc-500">Right Side</span>
                  <span className="dark:text-zinc-400">Finished Painting (After)</span>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-3">
              <BeforeAfterSlider beforeImage={beforeImage} afterImage={afterImage} />
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {paintArtworks.map((art, idx) => (
            <motion.div
              key={art.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.2) }}
              onClick={() => {
                setSelectedArt(art);
                setActiveArtList(paintArtworks);
              }}
              className="group relative overflow-hidden rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-805 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer aspect-square"
            >
              <img
                src={art.imageUrl}
                alt={art.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-zinc-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="text-[10px] font-mono text-white/70 uppercase tracking-widest mb-1 flex items-center gap-1">
                  <Eye size={10} /> View Painting
                </span>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider line-clamp-1">
                  {art.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 2. Chibi Art Section (Second Section) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-zinc-200/60 dark:border-zinc-800/60 pt-16">
        <div className="flex items-center gap-3 mb-10">
          <Heart size={20} className="text-zinc-700 dark:text-zinc-400 animate-pulse" />
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 uppercase">
            Chibi Artworks
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {chibiArtworks.map((art, idx) => (
            <motion.div
              key={art.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.2) }}
              onClick={() => {
                setSelectedArt(art);
                setActiveArtList(chibiArtworks);
              }}
              className="group relative overflow-hidden rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-805 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer aspect-square"
            >
              <img
                src={art.imageUrl}
                alt={art.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-zinc-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="text-[10px] font-mono text-white/70 uppercase tracking-widest mb-1 flex items-center gap-1">
                  <Eye size={10} /> View Illustration
                </span>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider line-clamp-1">
                  {art.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedArt && (
          <Lightbox
            project={selectedArt}
            onClose={handleClose}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
