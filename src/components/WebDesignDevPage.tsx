import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Terminal } from "lucide-react";
import { webProjects } from "../data";
import Lightbox from "./Lightbox";

import p0 from "@/assets/puzzlegame/0.webp";
import p1 from "@/assets/puzzlegame/1.webp";
import p2 from "@/assets/puzzlegame/2.webp";
import p3 from "@/assets/puzzlegame/3.webp";
import p4 from "@/assets/puzzlegame/4.webp";
import p5 from "@/assets/puzzlegame/5.webp";
import p6 from "@/assets/puzzlegame/6.webp";
import p7 from "@/assets/puzzlegame/7.webp";
import p8 from "@/assets/puzzlegame/8.webp";

const puzzleTiles = [p0, p1, p2, p3, p4, p5, p6, p7, p8];

export default function WebDesignDevPage() {
  const [techFilter, setTechFilter] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  const filters = ["All", "Elementor", "HubSpot", "GoHighLevel", "Wix", "JavaScript", "Figma"];

  const filteredProjects = techFilter === "All"
    ? webProjects
    : webProjects.filter((p) =>
        p.tags.some((tag) => tag.toLowerCase().includes(techFilter.toLowerCase()))
      );

  const handleNext = () => {
    if (!selectedProject) return;
    const currentIndex = filteredProjects.findIndex((p) => p.id === selectedProject.id);
    const nextIndex = (currentIndex + 1) % filteredProjects.length;
    setSelectedProject(filteredProjects[nextIndex]);
  };

  const handlePrev = () => {
    if (!selectedProject) return;
    const currentIndex = filteredProjects.findIndex((p) => p.id === selectedProject.id);
    const prevIndex = (currentIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedProject(filteredProjects[prevIndex]);
  };

  return (
    <div className="space-y-16 py-8">
      {/* Page Header */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-4">
        <span className="text-xs font-mono tracking-widest text-zinc-500 dark:text-zinc-400 uppercase">
          Production Ready
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 uppercase">
          Web Design & Development
        </h1>
        <p className="text-zinc-600 dark:text-zinc-300 font-sans text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Showcasing interactive modern platforms, speed-optimized WordPress architectures, custom CRM pipelines, and clean frontend engineering.
        </p>
      </section>

      {/* Tech filter selectors */}
      <section className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto px-4">
        {filters.map((f) => {
          const isActive = techFilter === f;
          return (
            <button
              key={f}
              onClick={() => setTechFilter(f)}
              className={`px-4 py-2 text-xs font-mono tracking-wider uppercase rounded border transition-all cursor-pointer ${
                isActive
                  ? "bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-950 border-zinc-900 dark:border-zinc-50 shadow-xs"
                  : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-700"
              }`}
            >
              {f}
            </button>
          );
        })}
      </section>

      {/* Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 md:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedProject(project)}
                className="group bg-white dark:bg-zinc-900 rounded-lg overflow-hidden border border-zinc-200/60 dark:border-zinc-805/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col h-full cursor-pointer"
              >
                {/* Image container with role badge */}
                <div className="relative aspect-16/9 bg-zinc-950 overflow-hidden border-b border-zinc-200/50 dark:border-zinc-800 flex items-center justify-center">
                  {project.id === "web-puzzle" ? (
                    /* Mini puzzle pieces grid preview! */
                    <div className="grid grid-cols-3 gap-0.5 p-1.5 bg-zinc-900 aspect-square h-[90%] max-h-[140px] rounded border border-zinc-800">
                      {[...Array(9).keys()].map((i) => (
                        <div
                          key={i}
                          className="aspect-square bg-zinc-950 rounded-xs overflow-hidden"
                        >
                          {i < 8 ? (
                            <img
                              src={puzzleTiles[i]}
                              alt={`Slice ${i}`}
                              className="w-full h-full object-cover pointer-events-none"
                            />
                          ) : (
                            <div className="w-full h-full bg-zinc-950" />
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                  
                  {/* Floating role badge */}
                  <span className="absolute top-4 left-4 px-3 py-1 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xs rounded shadow-xs text-[10px] font-mono font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider border border-zinc-100 dark:border-zinc-800">
                    {project.role}
                  </span>
                </div>

                {/* Content body */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <h3 className="font-display text-xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-zinc-600 dark:text-zinc-350 text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Tags */}
                  <div className="pt-6 border-t border-zinc-100/80 dark:border-zinc-800/80">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded text-[10px] font-mono uppercase tracking-wider border border-zinc-200/30 dark:border-zinc-700/50"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state Callback */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-zinc-400 space-y-2">
            <Terminal className="mx-auto text-zinc-300 dark:text-zinc-650" size={40} />
            <p className="font-mono text-xs text-zinc-500">No web projects found matching this category filter.</p>
          </div>
        )}
      </section>

      {/* Lightbox Trigger */}
      <AnimatePresence>
        {selectedProject && (
          <Lightbox
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
