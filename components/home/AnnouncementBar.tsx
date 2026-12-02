"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const messages = [
  "TRAIN HARD. GET STRONGER.",
  "YOUR HOME. YOUR GYM. YOUR RULES.",
  "FAST SHIPPING",
  "CASH ON DELIVERY",
  "30-DAY MONEY-BACK GUARANTEE",
];

export default function AnnouncementBar() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>(".msg");
        const tl = gsap.timeline({ repeat: -1 });

        gsap.set(items, {
          y: 14,
          filter: "blur(8px)",
          autoAlpha: 0,
        });

        items.forEach((item) => {
          tl.to(item, {
            y: 0,
            filter: "blur(0px)",
            autoAlpha: 1,
            duration: 0.4,
            ease: "power3.out",
          }).to(item, {
            y: -14,
            filter: "blur(8px)",
            autoAlpha: 0,
            duration: 0.45,
            ease: "power3.in",
            delay: 1.5,
          });
        });

        const el = root.current;
        if (!el) return;

        const pause = () => tl.pause();
        const play = () => tl.play();

        el.addEventListener("mouseenter", pause);
        el.addEventListener("mouseleave", play);

        return () => {
          el.removeEventListener("mouseenter", pause);
          el.removeEventListener("mouseleave", play);
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      className="announcement-bg relative flex h-[30px] select-none items-center justify-center overflow-hidden sm:h-[40px] lg:h-[32px]"
    >
      {messages.map((text) => (
        <p
          key={text}
          className="msg absolute inset-0 flex items-center justify-center whitespace-nowrap px-3 text-center text-xs font-extrabold tracking-[1.5px] text-white sm:text-base sm:tracking-[2.5px]"
        >
          {text}
        </p>
      ))}
    </div>
  );
}