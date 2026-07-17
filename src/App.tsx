import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import OverviewPage from "./components/OverviewPage";
import DesignMarketingPage from "./components/DesignMarketingPage";
import WebDesignDevPage from "./components/WebDesignDevPage";
import HobbyArtPage from "./components/HobbyArtPage";

export default function App() {
  // Initialize from location hash if present, default to 'home'
  const [currentPage, setCurrentPage] = useState<string>(() => {
    const hash = window.location.hash.replace("#", "");
    return ["home", "design", "web", "hobby"].includes(hash) ? hash : "home";
  });

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
    return "dark"; // Default to dark mode as the main mode
  });

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Synchronize state with browser forward/back buttons (hash change listener)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (["home", "design", "web", "hobby"].includes(hash)) {
        setCurrentPage(hash);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="min-h-screen flex flex-col justify-between font-sans selection:bg-zinc-900 selection:text-white dark:selection:bg-white dark:selection:text-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      
      {/* 1. Header / Navbar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* 2. Main Page Content with transitions */}
      <main className="flex-grow pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentPage === "home" && (
                <OverviewPage onNavigate={setCurrentPage} />
              )}
              {currentPage === "design" && (
                <DesignMarketingPage />
              )}
              {currentPage === "web" && (
                <WebDesignDevPage />
              )}
              {currentPage === "hobby" && (
                <HobbyArtPage />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>



      {/* 3. Footer */}
      <Footer />

    </div>
  );
}


