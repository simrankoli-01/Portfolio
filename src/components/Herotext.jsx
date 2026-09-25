import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useState } from "react";

const Herotext = ({ startAnimation = false }) => {
  const [time, setTime] = useState("");

  const scrollTonext = () => {
    document.getElementById("intro-page")?.scrollIntoView({ behavior: "smooth" })
  }
  useGSAP(() => {
    if (!startAnimation) return;

    const tl = gsap.timeline();
    gsap.to(".scroll-arrow", {
      y: 5,
      duration: 0.8,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });
    tl.from(".hire", { y: 50, opacity: 0 });
    tl.from(".para-line", { opacity: 0, y: 50, stagger: 0.15 });
  }, [startAnimation]);

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <main className="relative h-full w-full">
      <div className="mx-auto flex min-h-screen w-full max-w-[1600px] flex-col px-5 pb-5 pt-24 sm:px-8 sm:pt-28 md:px-12 lg:px-16">

        <div className="flex w-full items-start justify-between">

          <div className="hire flex items-center gap-2.5 sm:gap-3">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>

            <span className="font-[space] text-[8px] uppercase tracking-[0.2em] text-white/60 sm:text-[9px] md:text-[10px]">
              Available for opportunities
            </span>
          </div>

          <h1
            className="
          hidden
          text-right
          font-[comet]
          text-[clamp(4rem,9vw,8rem)]
          font-bold
          uppercase
          leading-[0.72]
          tracking-[-0.06em]
          text-white
          sm:block
        "
          >
            <span className="name-line block">Simran</span>
            <span className="name-line block">
              Koli<span className="text-white">.</span>
            </span>
          </h1>
        </div>
        <div className="mt-8 overflow-hidden sm:hidden">
          <h1
            className="
          font-[comet]
          text-[clamp(4rem,18vw,7rem)]
          font-bold
          uppercase
          leading-[0.72]
          tracking-[-0.06em]
          text-white
        "
          >
            <span className="name-line block">Simran</span>
            <span className="name-line block">
              Koli<span className="text-white">.</span>
            </span>
          </h1>
        </div>

        <div
          className="
        mt-auto
        max-w-107.5
        pb-10
        sm:pb-12
        md:pb-16
        lg:pb-20
      "
        >
          <div className="font-[galaxy] uppercase leading-[0.88]">
            <span className="role-line block text-[clamp(2rem,4vw,3.5rem)] text-[#b7c3d8]">
              Frontend
            </span>

            <span className="role-line block text-[clamp(2rem,4vw,3.5rem)] text-[#a6c0e9]">
              Developer
            </span>
          </div>

          <p className="mt-5 max-w-97.5 font-[stars] text-[11px] leading-[1.7] tracking-wide text-white/50 sm:text-xs md:text-[13px]">
            <span className="para-line block">
              I build modern, interactive and responsive
            </span>

            <span className="para-line block">
              digital experiences with React, GSAP
            </span>

            <span className="para-line block">
              and thoughtful frontend design.
            </span>
          </p>

          <div className="hero-actions mt-6">
            <a
              href="/simran.docx"
              target="_blank"
              rel="noopener noreferrer"
              className="
            inline-flex
            items-center
            gap-3
            rounded-full
            bg-white
            px-4
            font-bold
            py-3
            font-[space]
            text-[10px]
            uppercase
            tracking-[0.22em]
            text-black
            transition-all
            duration-300
            hover:bg-[#344866]
          "
            >
              View CV
              <span>↗</span>
            </a>
          </div>
        </div>
        <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between sm:bottom-6 sm:left-8 sm:right-8 md:left-12 md:right-12 lg:left-16 lg:right-16">

          <span className="font-[space] text-[9px] tracking-[0.15em] text-white sm:text-[10px]">
            {time}
          </span>
          <button
            onClick={scrollTonext}
            className="group flex items-center gap-2 text-white"
          >
            <span className="hidden font-[space] text-[9px] uppercase tracking-[0.2em] sm:block">
              Scroll to explore
            </span>

            <span
              className="
            scroll-arrow
            flex h-8 w-8
            items-center justify-center
            rounded-full
            border border-white/20
            text-sm
            transition-all
            duration-300
            group-hover:bg-white
            group-hover:text-black
          "
            >
              ↓
            </span>
          </button>
        </div>
      </div>
    </main>
  );
};
export default Herotext;