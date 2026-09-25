import { useEffect, useRef } from "react";
import gsap from "gsap";
import Herotext from "../components/Herotext";
import image from "../assets/images/portrait.png";

const Home = ({ startAnimation = false }) => {
  const domeRef = useRef(null);
  const orbitRef = useRef(null);
  const particlesRef = useRef(null);

  useEffect(() => {
    if (!startAnimation) return;

    const ctx = gsap.context(() => {
      // Initial states
      gsap.set(domeRef.current, {
        y: "35%",
        scale: 0.75,
        opacity: 0,
      });

      gsap.set(orbitRef.current, {
        scale: 0.85,
        opacity: 0,
        rotation: 0,
      });

      // Dome entrance
      gsap.to(domeRef.current, {
        y: "0%",
        scale: 1,
        opacity: 1,
        duration: 2,
        ease: "power4.out",
      });

      // Orbit entrance
      gsap.to(orbitRef.current, {
        scale: 1,
        opacity: 1,
        duration: 2,
        delay: 0.25,
        ease: "power3.out",
      });

      // Continuous rotation
      gsap.to(orbitRef.current, {
        rotation: 360,
        duration: 45,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%",
      });

      // Floating particles
      gsap.to(particlesRef.current?.children, {
        y: -12,
        opacity: 0.35,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        stagger: 0.4,
        ease: "sine.inOut",
      });
    });

    return () => ctx.revert();
  }, [startAnimation]);

  return (
    <header
      className="
        relative
        min-h-screen
        w-full
        overflow-hidden
        cursor-none
        bg-black
      "
    >

     <div
  className="
    absolute
    left-1/2
    bottom-[-8%]
    z-1
    aspect-square
    w-screen
    max-w-180
    -translate-x-1/2

    sm:bottom-[-10%]
    sm:w-[88vw]

    md:top-1/2
    md:bottom-auto
    md:w-[68vw]
    md:max-w-180
    md:-translate-y-1/2

    lg:w-[58vw]
    xl:w-[52vw]
  "
>
        <div
          ref={domeRef}
          className="
      absolute
      left-1/2
      top-1/2
      z-1
      aspect-square
      w-[78%]
      -translate-x-1/2
      -translate-y-1/2
      rounded-full
    "
          style={{
            background: `
        radial-gradient(
          circle at 50% 30%,
          #40577d 0%,
          #263b5d 22%,
          #14243d 48%,
          #091321 68%,
          transparent 78%
        )
      `,
            filter: "blur(70px)",
          }}
        />
        <img
          src={image}
          alt="Simran"
          className="
      pointer-events-none
      absolute
      left-1/2
      bottom-0
      z-3
      h-[82%]
      w-auto
      max-w-none
      -translate-x-1/2
      object-contain
      sm:h-[84%]
      md:h-[86%]
      lg:h-[88%]
    "
        />
        <svg
          ref={orbitRef}
          className="
      pointer-events-none
      absolute
      left-1/2
      top-1/2
      z-2
      aspect-square
      w-[96%]
      -translate-x-1/2
      -translate-y-1/2
    "
          viewBox="0 0 720 720"
        >
          <circle
            cx="360"
            cy="360"
            r="330"
            fill="none"
            stroke="#172a45"
            strokeWidth="1"
            strokeOpacity="0.7"
          />

          <circle
            cx="360"
            cy="360"
            r="270"
            fill="none"
            stroke="#243a57"
            strokeWidth="1"
            strokeOpacity="0.65"
          />

          <circle
            cx="690"
            cy="360"
            r="3"
            fill="#172a45"
          />

          <circle
            cx="30"
            cy="360"
            r="2"
            fill="#243a57"
          />

          <circle
            cx="360"
            cy="30"
            r="2"
            fill="#243a57"
          />

          <circle
            cx="360"
            cy="690"
            r="2"
            fill="#243a57"
          />
        </svg>
        <div
          ref={particlesRef}
          className="
      pointer-events-none
      absolute
      inset-0
      z-2
    "
        >
          <span className="absolute left-[15%] top-[25%] h-1 w-1 rounded-full bg-[#172a45]/40" />

          <span className="absolute right-[18%] top-[30%] h-1.5 w-1.5 rounded-full bg-[#172a45]/40" />

          <span className="absolute bottom-[25%] left-[25%] h-1 w-1 rounded-full bg-[#172a45]/30" />

          <span className="absolute bottom-[20%] right-[25%] h-1 w-1 rounded-full bg-[#172a45]/40" />

          <span className="absolute left-[50%] top-[12%] h-1 w-1 rounded-full bg-[#172a45]/30" />
        </div>
      </div>

      <div className="absolute inset-0 z-10">
        <Herotext startAnimation={startAnimation} />
      </div>
    </header>
  );
};

export default Home;