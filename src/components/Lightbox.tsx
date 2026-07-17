import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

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

function PuzzleGame() {
  const [board, setBoard] = useState<number[]>([0, 1, 2, 3, 4, 5, 6, 7, 8]);
  const [moves, setMoves] = useState<number>(0);
  const [isWon, setIsWon] = useState<boolean>(false);
  const [showNumbers, setShowNumbers] = useState<boolean>(false);
  const moveLimit = 50;

  const isSolvable = (arr: number[]): boolean => {
    let inversions = 0;
    for (let i = 0; i < arr.length - 1; i++) {
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] !== 8 && arr[j] !== 8 && arr[i] > arr[j]) {
          inversions++;
        }
      }
    }
    return inversions % 2 === 0;
  };

  const isAlreadySolved = (arr: number[]): boolean => {
    return arr.every((val, idx) => val === idx);
  };

  const resetGame = () => {
    let shuffled: number[];
    do {
      shuffled = [...Array(9).keys()].sort(() => Math.random() - 0.5);
    } while (!isSolvable(shuffled) || isAlreadySolved(shuffled));

    setBoard(shuffled);
    setMoves(0);
    setIsWon(false);
  };

  useEffect(() => {
    resetGame();
  }, []);

  const handleTileClick = (index: number) => {
    if (isWon || moves >= moveLimit) return;
    const tileValue = board[index];
    if (tileValue === 8) return;

    const emptyIndex = board.indexOf(8);
    const tileRow = Math.floor(index / 3);
    const tileCol = index % 3;
    const emptyRow = Math.floor(emptyIndex / 3);
    const emptyCol = emptyIndex % 3;

    const isAdjacent =
      (Math.abs(tileRow - emptyRow) === 1 && tileCol === emptyCol) ||
      (Math.abs(tileCol - emptyCol) === 1 && tileRow === emptyRow);

    if (isAdjacent) {
      const newBoard = [...board];
      newBoard[emptyIndex] = tileValue;
      newBoard[index] = 8;
      setBoard(newBoard);
      setMoves(moves + 1);

      if (isAlreadySolved(newBoard)) {
        setIsWon(true);
      }
    }
  };

  const gameOver = moves >= moveLimit && !isWon;

  return (
    <div className="flex flex-col items-center justify-center p-2 w-full max-w-sm mx-auto select-none space-y-4">
      {/* Game status */}
      <div className="w-full flex items-center justify-between px-4 py-2 bg-zinc-900 border border-zinc-800 text-white text-xs font-mono rounded">
        <div>
          MOVES: <span className="text-yellow-400 font-bold">{moves}</span> / {moveLimit}
        </div>
        <button
          onClick={resetGame}
          className="px-2 py-1 bg-zinc-800 hover:bg-zinc-700 text-white rounded transition-colors uppercase text-[10px] cursor-pointer"
        >
          Reset
        </button>
      </div>

      {/* Grid container */}
      <div className="relative aspect-square w-full bg-zinc-950 p-2.5 rounded-lg border border-zinc-800 shadow-2xl gap-1 grid grid-cols-3">
        {board.map((tileValue, index) => {
          if (tileValue === 8 && !isWon) {
            return (
              <div
                key="empty"
                className="bg-zinc-950 rounded border border-zinc-900"
              />
            );
          }

          return (
            <button
              key={tileValue}
              onClick={() => handleTileClick(index)}
              disabled={isWon || gameOver}
              className="relative aspect-square w-full rounded border border-zinc-900 shadow-sm overflow-hidden cursor-pointer focus:outline-none transition-transform hover:scale-[0.98] active:scale-95 bg-zinc-900"
            >
              <img
                src={puzzleTiles[tileValue]}
                alt={`Tile ${tileValue}`}
                className="w-full h-full object-cover pointer-events-none"
              />
              {/* Optional number guides */}
              {showNumbers && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-white font-mono font-bold text-sm">
                  {tileValue + 1}
                </div>
              )}
            </button>
          );
        })}

        {/* Win/Loss Overlays */}
        {isWon && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center text-center p-4 rounded-lg border border-emerald-500/25">
            <span className="text-emerald-400 text-2xl mb-1">🏆</span>
            <h4 className="font-display font-bold text-white uppercase text-base tracking-wider">
              Solved!
            </h4>
            <p className="text-zinc-500 font-mono text-[10px] mb-4">
              Restored in {moves} moves.
            </p>
            <button
              onClick={resetGame}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer"
            >
              Play Again
            </button>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center text-center p-4 rounded-lg border border-red-500/25">
            <span className="text-red-400 text-2xl mb-1">⚡</span>
            <h4 className="font-display font-bold text-white uppercase text-base tracking-wider">
              Failed
            </h4>
            <p className="text-zinc-500 font-mono text-[10px] mb-4">
              Out of moves!
            </p>
            <button
              onClick={resetGame}
              className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer border border-zinc-700"
            >
              Try Again
            </button>
          </div>
        )}
      </div>

      {/* Guide toggler */}
      <div className="w-full flex items-center justify-between text-[11px] font-mono text-zinc-500 px-1">
        <label className="flex items-center gap-1.5 cursor-pointer">
          <input
            type="checkbox"
            checked={showNumbers}
            onChange={(e) => setShowNumbers(e.target.checked)}
            className="w-3 h-3 rounded accent-zinc-900 border-zinc-700"
          />
          Show Numbers Guide
        </label>
        <span className="opacity-80">Max 50 moves</span>
      </div>
    </div>
  );
}

interface LightboxProps {
  project: any;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
}


export default function Lightbox({ project, onClose, onNext, onPrev }: LightboxProps) {
  const [activeImage, setActiveImage] = useState<string>("");

  // Deduplicate and gather all images
  const allImages = project
    ? Array.from(new Set([project.imageUrl, ...(project.imageGallery || [])])).filter(Boolean)
    : [];


  useEffect(() => {
    if (project) {
      setActiveImage(project.imageUrl);
    }
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      
      if (e.key === "ArrowRight") {
        if (allImages.length > 1) {
          setActiveImage((prev) => {
            const currentIdx = allImages.indexOf(prev);
            const nextIdx = (currentIdx + 1) % allImages.length;
            return allImages[nextIdx];
          });
        } else if (onNext) {
          onNext();
        }
      }
      
      if (e.key === "ArrowLeft") {
        if (allImages.length > 1) {
          setActiveImage((prev) => {
            const currentIdx = allImages.indexOf(prev);
            const prevIdx = (currentIdx - 1 + allImages.length) % allImages.length;
            return allImages[prevIdx];
          });
        } else if (onPrev) {
          onPrev();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden"; // Disable scroll when open

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [project, onClose, onNext, onPrev, allImages]);

  if (!project) return null;

  const activeIndex = allImages.indexOf(activeImage);

  const handleImageNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (allImages.length > 1) {
      const nextIdx = (activeIndex + 1) % allImages.length;
      setActiveImage(allImages[nextIdx]);
    } else if (onNext) {
      onNext();
    }
  };

  const handleImagePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (allImages.length > 1) {
      const prevIdx = (activeIndex - 1 + allImages.length) % allImages.length;
      setActiveImage(allImages[prevIdx]);
    } else if (onPrev) {
      onPrev();
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-sm"
        />

        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-[92vw] w-full max-h-[94vh] flex flex-col md:flex-row bg-[#121212] rounded-lg overflow-hidden border border-zinc-800 shadow-2xl z-10"
        >
          {/* Main image view */}
          <div className="relative flex-1 bg-black flex flex-col items-center justify-center min-h-[350px] md:min-h-[600px] p-4">

            {project && project.id === "web-puzzle" ? (
              /* Playable Slider Puzzle Game */
              <PuzzleGame />
            ) : project && project.id === "web-piano" ? (
              /* Mobile Phone Mockup */
              <div className="relative h-[80vh] flex items-center justify-center select-none py-4">
                {/* iPhone Bezel */}
                <div className="relative w-[280px] sm:w-[300px] h-[550px] sm:h-[600px] bg-zinc-950 rounded-[44px] sm:rounded-[48px] border-[6px] sm:border-[8px] border-zinc-800 shadow-2xl overflow-hidden flex flex-col justify-between">
                  {/* Speaker and Camera notch */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 sm:w-28 h-5 sm:h-6 bg-black rounded-3xl z-30 flex items-center justify-center">
                    <div className="w-10 h-1 bg-zinc-800 rounded-full" />
                    <div className="w-2 h-2 rounded-full bg-zinc-900 ml-2" />
                  </div>
                  
                  {/* Screen Content */}
                  <div className="w-full h-full overflow-y-auto rounded-[36px] sm:rounded-[40px] relative max-h-full">
                    <img
                      src={activeImage || project.imageUrl}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            ) : project && !!project.role ? (
              /* Scrollable Laptop Mockup */
              <div className="relative w-full max-w-4xl flex flex-col items-center select-none py-2">
                {/* Screen Bezel */}
                <div className="w-[95%] bg-zinc-900 p-2 md:p-3.5 pb-3.5 md:pb-5 rounded-t-2xl border-4 border-zinc-700 shadow-2xl relative">
                  {/* Camera hole */}
                  <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-black/80 z-30" />
                  
                  {/* Screen Display Container */}
                  <div className="w-full aspect-16/10 bg-zinc-950 overflow-y-auto rounded-sm relative max-h-[58vh] md:max-h-[72vh] border border-zinc-950">
                    <img
                      src={activeImage || project.imageUrl}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-cover object-top"
                    />
                  </div>
                </div>
                {/* Laptop Base keyboard deck */}
                <div className="relative w-[98%] h-2.5 md:h-3.5 bg-zinc-400 rounded-b-xl border-t border-zinc-300 shadow-lg flex items-center justify-center">
                  {/* Notch indentation */}
                  <div className="w-12 md:w-16 h-1 bg-zinc-600 rounded-b-xs" />
                </div>
              </div>
            ) : (
              <img
                src={activeImage || (project ? project.imageUrl : "")}
                alt={project ? project.title : ""}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[78vh] object-contain select-none p-4"
              />
            )}





            {/* Left/Right image/gallery navigation buttons */}
            {(allImages.length > 1 || onPrev) && (
              <button
                onClick={handleImagePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-zinc-900/60 hover:bg-zinc-800 text-white/80 hover:text-white transition-all cursor-pointer z-20 border border-zinc-800"
                aria-label="Previous artwork"
              >
                <ChevronLeft size={24} />
              </button>
            )}
            {(allImages.length > 1 || onNext) && (
              <button
                onClick={handleImageNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-zinc-900/60 hover:bg-zinc-800 text-white/80 hover:text-white transition-all cursor-pointer z-20 border border-zinc-800"
                aria-label="Next artwork"
              >
                <ChevronRight size={24} />
              </button>
            )}

            {/* Gallery Thumbnails Overlay */}
            {allImages.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 p-1.5 bg-black/70 backdrop-blur-md rounded-lg max-w-[85%] overflow-x-auto border border-white/10 z-30 scrollbar-none">
                {allImages.map((imgUrl, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`w-10 h-10 md:w-12 md:h-12 rounded overflow-hidden border-2 transition-all cursor-pointer flex-shrink-0 ${
                      activeImage === imgUrl ? "border-white scale-105" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={imgUrl} className="w-full h-full object-cover pointer-events-none" alt={`Thumbnail ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details sidebar */}
          <div className="w-full md:w-80 bg-zinc-950 p-6 flex flex-col justify-between border-t md:border-t-0 md:border-l border-zinc-800">
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono font-medium">
                  {project.category || project.role}
                </span>

                
                {/* Sidebar Header Navigation arrows & close */}
                <div className="flex items-center gap-1.5">
                  {onPrev && (
                    <button
                      onClick={onPrev}
                      className="p-1 rounded text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all cursor-pointer"
                      title="Previous Project Card"
                    >
                      <ChevronLeft size={16} />
                    </button>
                  )}
                  {onNext && (
                    <button
                      onClick={onNext}
                      className="p-1 rounded text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all cursor-pointer"
                      title="Next Project Card"
                    >
                      <ChevronRight size={16} />
                    </button>
                  )}
                  <button
                    onClick={onClose}
                    className="p-1 rounded text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all cursor-pointer ml-1"
                    aria-label="Close Lightbox"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <h3 className="font-display text-xl font-semibold text-white tracking-tight mb-3">
                {project.title}
              </h3>

              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mb-6 inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded text-xs font-mono uppercase tracking-widest transition-all cursor-pointer shadow-xs hover:shadow-md border border-zinc-700"
                >
                  {project.tags.includes("Figma")
                    ? "Open Figma Prototype 🎨"
                    : project.id === "web-fadesociety"
                    ? "Visit Website & Book Now 💈"
                    : project.id === "web-puzzle"
                    ? "Play Game / Live Demo 🎮"
                    : "Visit Live Site 🔗"}
                </a>
              )}

            </div>


            {/* Tags and project indicators */}
            <div className="mt-4 pt-4 border-t border-zinc-900">
              <span className="text-xs text-zinc-500 block font-mono mb-2">TOOLS & SKILLS</span>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 bg-zinc-900 rounded text-zinc-300 text-[11px] font-mono border border-zinc-800/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

