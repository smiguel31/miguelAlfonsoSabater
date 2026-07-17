import { useEffect, useRef } from "react";
import lottie, { AnimationItem } from "lottie-web";
import { logoLottieData } from "../logo-lottie";

export default function LogoLottieHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<AnimationItem | null>(null);

  useEffect(() => {
    if (containerRef.current) {
      animRef.current = lottie.loadAnimation({
        container: containerRef.current,
        renderer: "svg",
        loop: true,
        autoplay: true,
        animationData: logoLottieData,
      });
    }

    return () => {
      if (animRef.current) {
        animRef.current.destroy();
      }
    };
  }, []);

  return (
    <div
      id="lottie-logo-hero"
      ref={containerRef}
      className="w-32 h-32 md:w-40 md:h-40 mx-auto select-none opacity-90 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center dark:invert"
      style={{ overflow: "hidden" }}
      title="VandDesigns Animated Logo"
    />
  );
}
