import { useEffect, useRef } from "react";
import lottie, { AnimationItem } from "lottie-web";
import { logoLottieData } from "../logo-lottie";

export default function LogoLottie() {
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<AnimationItem | null>(null);

  useEffect(() => {
    if (containerRef.current) {
      animRef.current = lottie.loadAnimation({
        container: containerRef.current,
        renderer: "svg",
        loop: false,
        autoplay: false,
        animationData: logoLottieData,
      });

      // Start at the end of the animation so the full logo shows initially
      animRef.current.goToAndStop(179, true);
    }

    return () => {
      if (animRef.current) {
        animRef.current.destroy();
      }
    };
  }, []);

  const handleMouseEnter = () => {
    if (animRef.current) {
      // Reverse on hover (play backward to frame 0)
      animRef.current.setDirection(-1);
      animRef.current.play();
    }
  };

  const handleMouseLeave = () => {
    if (animRef.current) {
      // Return to normal on mouse leave (play forward back to frame 179)
      animRef.current.setDirection(1);
      animRef.current.play();
    }
  };

  return (
    <div
      id="lottie-logo-nav"
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="w-14 h-14 cursor-pointer transition-transform duration-300 hover:scale-110 flex items-center justify-center dark:invert"
      style={{ overflow: "hidden" }}
      title="VandDesigns Logo - Hover to Animate"
    />
  );
}
