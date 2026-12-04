import { lazy, Suspense, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Dumbbell, Sparkles } from "lucide-react";
import { gym } from "@/config/gym";

const BackgroundCubesGrid = lazy(async () => {
  const module = await import("@/components/ui/background-cubes-grid");
  return { default: module.BackgroundCubesGrid };
});

const highlights = [
  "Expert personal trainers",
  "Premium fitness equipment",
  "Flexible membership plans",
];

export default function BackgroundCubesGridPerspectiveDemo() {
  const reduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mobileViewport = window.matchMedia("(max-width: 700px)");
    const updateViewport = () => setIsMobile(mobileViewport.matches);
    updateViewport();
    mobileViewport.addEventListener("change", updateViewport);
    return () => mobileViewport.removeEventListener("change", updateViewport);
  }, []);

  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <Suspense fallback={<div className="hero__canvas hero__canvas--fallback" aria-hidden="true" />}>
        <BackgroundCubesGrid
          variant="perspective"
          className="hero__canvas"
          gridSize={isMobile ? 24 : 38}
          baseColor="#343a31"
          waveColor="#B6FF3B"
          backgroundColor="#0b0d0a"
          glow={0.3}
          amplitude={0.28}
          idleRipples={isMobile}
        />
      </Suspense>
      <div className="hero__shade" aria-hidden="true" />
      <div className="hero__grid-mark" aria-hidden="true">
        <span>BUILT FOR MORE</span>
        <span>40° 43&apos; 12.0&quot; N</span>
      </div>

      <div className="hero__content">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="eyebrow hero__eyebrow"
        >
          <span className="eyebrow__dot" />
          {gym.name} · {gym.descriptor}
        </motion.div>
        <motion.h1
          id="hero-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2 }}
        >
          BUILD YOUR
          <br />
          <span className="hero__accent">STRONGEST</span> SELF.
        </motion.h1>
        <motion.p
          className="hero__copy"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.38 }}
        >
          Your fitness journey starts here. Train harder, push your limits, and transform your body
          with expert trainers and world-class fitness facilities.
        </motion.p>
        <motion.div
          className="hero__actions"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <a className="button button--lime" href="#contact">
            START YOUR FITNESS JOURNEY <ArrowUpRight size={17} />
          </a>
          <a className="button button--ghost" href="#membership">
            EXPLORE MEMBERSHIPS <ArrowDownRight size={16} />
          </a>
        </motion.div>

        <motion.div
          className="hero__highlights"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.72 }}
        >
          {highlights.map((highlight, index) => (
            <span className="hero__highlight" key={highlight}>
              {index === 0 ? <Dumbbell size={15} /> : <Sparkles size={15} />}
              {highlight}
            </span>
          ))}
        </motion.div>
      </div>

      <a className="hero__scroll" href="#about" aria-label="Scroll to discover the club">
        <span>SCROLL TO DISCOVER</span>
        <span className="hero__scroll-line" />
      </a>
      <span className="hero__index" aria-hidden="true">
        01 / 08
      </span>
    </section>
  );
}
