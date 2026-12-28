"use client";

import { useAnimate, useInView, useReducedMotion, motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

function showWithoutMotion(element: HTMLElement) {
  element.style.removeProperty("opacity");
  element.style.removeProperty("transform");
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const [scope, animate] = useAnimate();
  const isInView = useInView(scope, { once: true, amount: 0.12 });
  const prefersReducedMotion = useReducedMotion();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  useEffect(() => {
    const element = scope.current;
    if (!isMounted || !element) return;

    if (prefersReducedMotion !== false || typeof IntersectionObserver === "undefined") {
      showWithoutMotion(element);
      return;
    }

    try {
      const animation = animate(
        element,
        { opacity: isInView ? 1 : 0, y: isInView ? 0 : 18 },
        {
          duration: isInView ? 0.58 : 0,
          delay: isInView ? delay : 0,
          ease: [0.22, 0.68, 0.32, 1],
        },
      );
      const fallback = window.setTimeout(() => showWithoutMotion(element), 2000);

      return () => {
        window.clearTimeout(fallback);
        animation.stop();
      };
    } catch (error) {
      showWithoutMotion(element);
      console.error("Framer Motion reveal failed; leaving its content visible.", error);
    }
  }, [animate, delay, isInView, isMounted, prefersReducedMotion, scope]);

  return (
    <motion.div className={className} initial={false} ref={scope}>
      {children}
    </motion.div>
  );
}

export function HeroEntrance({ children, className, delay = 0 }: RevealProps) {
  const [scope, animate] = useAnimate();
  const prefersReducedMotion = useReducedMotion();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  useEffect(() => {
    const element = scope.current;
    if (!isMounted || !element) return;

    if (prefersReducedMotion !== false) {
      showWithoutMotion(element);
      return;
    }

    try {
      element.style.opacity = "0";
      element.style.transform = "translateY(18px)";
      const animation = animate(
        element,
        { opacity: 1, y: 0 },
        { duration: 0.72, delay, ease: [0.22, 0.68, 0.32, 1] },
      );
      const fallback = window.setTimeout(() => showWithoutMotion(element), 2000);

      return () => {
        window.clearTimeout(fallback);
        animation.stop();
      };
    } catch (error) {
      showWithoutMotion(element);
      console.error("Framer Motion hero entrance failed; leaving its content visible.", error);
    }
  }, [animate, delay, isMounted, prefersReducedMotion, scope]);

  return (
    <motion.div className={className} initial={false} ref={scope}>
      {children}
    </motion.div>
  );
}

export function NotebookRun({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cells = Array.from(root.querySelectorAll<HTMLElement>("[data-notebook-cell]"));
    if (cells.length === 0) return;

    let context: gsap.Context | undefined;

    try {
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        gsap.set(cells, { autoAlpha: 0, y: 12 });
        gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 72%",
            once: true,
          },
        }).to(cells, {
          autoAlpha: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.42,
          ease: "power2.out",
        });
      }, root);
    } catch (error) {
      context?.revert();
      cells.forEach(showWithoutMotion);
      console.error("GSAP notebook animation failed; leaving its cells visible.", error);
    }

    return () => context?.revert();
  }, []);

  return <div className="notebook-animation" ref={rootRef}>{children}</div>;
}

interface ProjectsPinProps {
  children: ReactNode;
  className?: string;
}

export function ProjectsPin({ children, className }: ProjectsPinProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = section?.querySelector<HTMLElement>(".projects-viewport");
    const track = section?.querySelector<HTMLElement>(".projects-track");
    if (!section || !viewport || !track) return;

    let media: gsap.MatchMedia | undefined;

    try {
      gsap.registerPlugin(ScrollTrigger);
      media = gsap.matchMedia();
      media.add(
        "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
        () => {
          const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
          if (distance() <= 0) return;

          section.dataset.horizontalScroll = "active";
          const tween = gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              pin: section,
              scrub: 0.7,
              start: "top top",
              end: () => `+=${distance()}`,
              invalidateOnRefresh: true,
            },
          });

          return () => {
            delete section.dataset.horizontalScroll;
            tween.scrollTrigger?.kill();
            tween.kill();
          };
        },
      );
    } catch (error) {
      media?.revert();
      delete section.dataset.horizontalScroll;
      console.error("GSAP project scroll failed; keeping the project track scrollable.", error);
    }

    return () => {
      media?.revert();
      delete section.dataset.horizontalScroll;
    };
  }, []);

  return <section className={className} id="projects" ref={sectionRef}>{children}</section>;
}
