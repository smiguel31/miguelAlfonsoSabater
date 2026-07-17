import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye, Image as ImageIcon } from "lucide-react";
import { graphicDesignProjects } from "../data";
import { GraphicDesignProject } from "../types";
import Lightbox from "./Lightbox";
import FadeInWhenVisible from "./FadeInWhenVisible";

// Dynamically glob all files in the assets/OtherGraphics directory at build/dev time
const otherGraphicsGlob = (import.meta as any).glob('@/assets/OtherGraphics/*.{png,jpg,jpeg,PNG,JPG,JPEG}', {
  eager: true,
  import: 'default'
});

// Format the globbed files as GraphicDesignProject objects
const otherGraphics: GraphicDesignProject[] = Object.entries(otherGraphicsGlob).map(([filePath, url], idx) => {
  const filename = filePath.split('/').pop() || '';
  const nameWithoutExt = filename.replace(/\.[^/.]+$/, "");
  // Format title: replace dashes/underscores, convert to title case
  const title = nameWithoutExt
    .replace(/[_-]/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase());

  return {
    id: `og-${idx}`,
    title: title,
    category: "Graphic Design",
    imageUrl: url as string,
    description: "Graphic design showcase asset from portfolio archives.",
    tags: ["Graphic Assets", "Visual Design"]
  };
});

export default function DesignMarketingPage() {
  const [filter, setFilter] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<GraphicDesignProject | null>(null);
  const [lightboxSource, setLightboxSource] = useState<"main" | "other">("main");

  const categories = ["All", "Graphic Design", "Marketing", "Branding"];

  const filteredProjects = filter === "All"
    ? graphicDesignProjects
    : graphicDesignProjects.filter((p) => p.category === filter);

  const activeLightboxList = lightboxSource === "other" ? otherGraphics : filteredProjects;

  // Lightbox handlers
  const handleClose = () => setSelectedProject(null);

  const handleNext = () => {
    if (!selectedProject) return;
    const currentIndex = activeLightboxList.findIndex((p) => p.id === selectedProject.id);
    const nextIndex = (currentIndex + 1) % activeLightboxList.length;
    setSelectedProject(activeLightboxList[nextIndex]);
  };

  const handlePrev = () => {
    if (!selectedProject) return;
    const currentIndex = activeLightboxList.findIndex((p) => p.id === selectedProject.id);
    const prevIndex = (currentIndex - 1 + activeLightboxList.length) % activeLightboxList.length;
    setSelectedProject(activeLightboxList[prevIndex]);
  };

  return (
    <div className="space-y-16 py-8">
      {/* Page Header */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-4">
        <span className="text-xs font-mono tracking-widest text-zinc-500 dark:text-zinc-400 uppercase">
          Curated Portfolios
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 uppercase">
          Graphic Design & Marketing
        </h1>
        <p className="text-zinc-600 dark:text-zinc-300 font-sans text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Explore past branding, logo systems, printed materials, and high-performance ad visuals created for Australian and Philippine markets.
        </p>
      </section>

      {/* Filter Tabs */}
      <section className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto px-4">
        {categories.map((cat) => {
          const isActive = filter === cat;
          return (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 text-xs font-mono tracking-wider uppercase rounded border transition-all cursor-pointer ${
                isActive
                  ? "bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-950 border-zinc-900 dark:border-zinc-50 shadow-xs"
                  : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-700"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </section>

      {/* Grid Gallery Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4 }}
                onClick={() => {
                  setSelectedProject(project);
                  setLightboxSource("main");
                }}
                className="group bg-white dark:bg-zinc-900 rounded-lg overflow-hidden border border-zinc-100 dark:border-zinc-800 shadow-xs hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col h-full"
              >
                {/* Image Showcase container */}
                <div className="relative aspect-4/3 bg-zinc-50 dark:bg-zinc-950 overflow-hidden border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-center">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 bg-zinc-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="px-4 py-2 bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 rounded text-xs font-mono flex items-center gap-2 shadow-md uppercase tracking-wider transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <Eye size={13} /> View Artwork
                    </span>
                  </div>

                  {/* Top-right category bubble */}
                  <span className="absolute top-3 right-3 px-2 py-0.5 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xs rounded text-[10px] font-mono font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-widest border border-zinc-200/50 dark:border-zinc-800/50">
                    {project.category}
                  </span>
                </div>

                {/* Info Text Area */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-display text-base font-bold text-zinc-900 dark:text-zinc-105 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Mini Tags */}
                  <div className="flex flex-wrap gap-1 pt-4 border-t border-zinc-100/80 dark:border-zinc-800/80 mt-4">
                    {project.tags.slice(0, 3).map((tag, i) => (
                      <span
                        key={i}
                        className="px-1.5 py-0.5 bg-zinc-50 dark:bg-zinc-800 rounded text-zinc-500 dark:text-zinc-400 text-[10px] font-mono border border-zinc-200/40 dark:border-zinc-700/40"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state callback */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-zinc-400 space-y-2">
            <ImageIcon className="mx-auto text-zinc-300 dark:text-zinc-650" size={40} />
            <p className="font-mono text-xs text-zinc-500">No projects found in this category.</p>
          </div>
        )}
      </section>

      {/* New Masonry Gallery Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-zinc-200/60 dark:border-zinc-800/60 pt-16 mt-16">
        <div className="text-center space-y-4 mb-12">
          <span className="text-xs font-mono tracking-widest text-zinc-500 dark:text-zinc-400 uppercase">
            Creative Archives
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 uppercase">
            Other Graphics & Illustrations
          </h2>
          <p className="text-zinc-600 dark:text-zinc-300 font-sans text-sm max-w-xl mx-auto leading-relaxed">
            A comprehensive archive of marketing assets, social banners, templates, and digital illustrations.
          </p>
        </div>

        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {otherGraphics.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.02, 0.2) }}
              onClick={() => {
                setSelectedProject(project);
                setLightboxSource("other");
              }}
              className="break-inside-avoid mb-4 group relative overflow-hidden rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer"
            >
              <img
                src={project.imageUrl}
                alt={project.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-zinc-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="text-[10px] font-mono text-white/70 uppercase tracking-widest mb-1">
                  Click to Expand
                </span>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider line-clamp-1">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox Trigger */}
      <AnimatePresence>
        {selectedProject && (
          <Lightbox
            project={selectedProject}
            onClose={handleClose}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
