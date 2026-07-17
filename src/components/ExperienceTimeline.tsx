import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Briefcase, MapPin, Plus, Minus } from "lucide-react";
import { experiences } from "../data";
import FadeInWhenVisible from "./FadeInWhenVisible";

export default function ExperienceTimeline() {
  // Let the user expand/collapse older roles or keep details toggled
  const [expandedRoles, setExpandedRoles] = useState<Record<string, boolean>>({
    "exp-6": true, // keep Studio Twelve open by default
    "exp-7": true, // keep How Best 2 open by default
    "exp-1": true, // keep Ghost Zero open by default
    "exp-2": true, // keep Trucell open by default
  });

  const toggleRole = (id: string) => {
    setExpandedRoles((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="relative border-l border-zinc-200 dark:border-zinc-850 ml-3 md:ml-6 pl-6 md:pl-10 py-4 space-y-12">
      {experiences.map((exp, index) => {
        const isExpanded = !!expandedRoles[exp.id];

        return (
          <FadeInWhenVisible key={exp.id} delay={index * 0.05}>
            {/* Timeline node icon container */}
            <div className="absolute left-0 -translate-x-1/2 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 flex items-center justify-center shadow-sm text-zinc-600 dark:text-zinc-400">
                <Briefcase size={14} />
              </div>
            </div>

            {/* Content card */}
            <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-100 dark:border-zinc-800 shadow-xs hover:shadow-md transition-all duration-300 p-5 md:p-6">
              {/* Header section */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-lg md:text-xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
                      {exp.role}
                    </h3>
                    <span className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-zinc-600 dark:text-zinc-300 text-[11px] font-mono border border-zinc-200/50 dark:border-zinc-700/50">
                      {exp.company}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                    <span className="flex items-center gap-1">
                      <MapPin size={12} className="text-zinc-400 dark:text-zinc-500" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Collapse / Expand button */}
                <button
                  onClick={() => toggleRole(exp.id)}
                  className="self-start md:self-auto flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono text-zinc-500 hover:text-zinc-900 dark:text-zinc-450 dark:hover:text-zinc-100 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-800/40 dark:hover:bg-zinc-800 rounded border border-zinc-200/40 dark:border-zinc-700/40 transition-colors cursor-pointer"
                >
                  {isExpanded ? (
                    <>
                      <Minus size={12} /> Hide Details
                    </>
                  ) : (
                    <>
                      <Plus size={12} /> Show Details
                    </>
                  )}
                </button>
              </div>

              {/* Collapsible description list */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <ul className="space-y-3 pl-4 md:pl-5 list-disc text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed border-t border-zinc-100 dark:border-zinc-800 pt-4 mt-4">
                      {exp.description.map((bullet, i) => (
                        <li key={i} className="marker:text-zinc-400 dark:marker:text-zinc-600">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </FadeInWhenVisible>
        );
      })}
    </div>
  );
}
