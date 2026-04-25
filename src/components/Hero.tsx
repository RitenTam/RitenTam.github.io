import { useState } from "react";
import { ArrowRight, Mail } from "lucide-react";

const cutoutImage = "/hero-cutout.png";
const stardustRingParticles = [
  { x: "8%", y: "44%", size: "3px", delay: "0s", duration: "3.2s", hue: "255, 255, 255" },
  { x: "11%", y: "58%", size: "2px", delay: "0.3s", duration: "2.7s", hue: "196, 181, 253" },
  { x: "18%", y: "30%", size: "2px", delay: "0.6s", duration: "3.1s", hue: "186, 230, 253" },
  { x: "22%", y: "67%", size: "3px", delay: "0.2s", duration: "2.9s", hue: "255, 255, 255" },
  { x: "30%", y: "24%", size: "2px", delay: "0.5s", duration: "3.3s", hue: "221, 214, 254" },
  { x: "38%", y: "72%", size: "2px", delay: "0.9s", duration: "2.8s", hue: "191, 219, 254" },
  { x: "46%", y: "20%", size: "3px", delay: "0.1s", duration: "3.4s", hue: "255, 255, 255" },
  { x: "56%", y: "74%", size: "2px", delay: "0.8s", duration: "2.6s", hue: "196, 181, 253" },
  { x: "65%", y: "23%", size: "2px", delay: "0.4s", duration: "3s", hue: "186, 230, 253" },
  { x: "74%", y: "70%", size: "3px", delay: "0.7s", duration: "2.9s", hue: "255, 255, 255" },
  { x: "82%", y: "31%", size: "2px", delay: "0.35s", duration: "3.5s", hue: "221, 214, 254" },
  { x: "89%", y: "56%", size: "3px", delay: "0.95s", duration: "2.8s", hue: "255, 255, 255" },
] as const;

const Hero = () => {
  const [hasImageError, setHasImageError] = useState(false);

  return (
    <section className="hero relative min-h-screen overflow-hidden bg-[#020617] text-[#e2e8f0]">
      <style>{`
        .stars-small {
          pointer-events: none;
          background:
            radial-gradient(1px 1px at 10% 20%, rgba(255, 255, 255, 0.35), transparent),
            radial-gradient(1px 1px at 30% 60%, rgba(255, 255, 255, 0.3), transparent),
            radial-gradient(1px 1px at 50% 30%, rgba(255, 255, 255, 0.28), transparent),
            radial-gradient(1px 1px at 70% 80%, rgba(255, 255, 255, 0.5), transparent),
            radial-gradient(1px 1px at 90% 40%, rgba(255, 255, 255, 0.6), transparent),
            radial-gradient(1px 1px at 72% 30%, rgba(255, 255, 255, 0.55), transparent),
            radial-gradient(1px 1px at 76% 58%, rgba(255, 255, 255, 0.58), transparent),
            radial-gradient(1px 1px at 82% 48%, rgba(255, 255, 255, 0.62), transparent),
            radial-gradient(1px 1px at 86% 70%, rgba(196, 181, 253, 0.45), transparent);
          background-size: 300px 300px;
        }

        .stars-medium {
          pointer-events: none;
          background:
            radial-gradient(1.5px 1.5px at 20% 40%, rgba(255, 255, 255, 0.7), transparent),
            radial-gradient(1.5px 1.5px at 60% 20%, rgba(255, 255, 255, 0.82), transparent),
            radial-gradient(1.5px 1.5px at 80% 60%, rgba(255, 255, 255, 0.92), transparent),
            radial-gradient(1.5px 1.5px at 74% 44%, rgba(255, 255, 255, 0.88), transparent),
            radial-gradient(1.5px 1.5px at 84% 36%, rgba(196, 181, 253, 0.8), transparent);
          background-size: 400px 400px;
        }

        .stars-bright {
          pointer-events: none;
          background:
            radial-gradient(2.5px 2.5px at 70% 50%, #ffffff, transparent),
            radial-gradient(3px 3px at 75% 60%, #c4b5fd, transparent),
            radial-gradient(2.5px 2.5px at 80% 40%, #ffffff, transparent),
            radial-gradient(3px 3px at 65% 55%, #a78bfa, transparent);
          background-repeat: no-repeat;
          opacity: 0.9;
        }

        .cutout-shell {
          position: relative;
          isolation: isolate;
          display: inline-block;
          overflow: visible;
        }

        .cutout-stardust-outer {
          position: absolute;
          inset: clamp(-7.5rem, -5.8vw, -4.8rem);
          pointer-events: none;
          z-index: 7;
          mix-blend-mode: screen;
          background:
            radial-gradient(1px 1px at 10% 42%, rgba(255, 255, 255, 0.86), transparent),
            radial-gradient(1px 1px at 15% 57%, rgba(255, 255, 255, 0.82), transparent),
            radial-gradient(1px 1px at 20% 29%, rgba(191, 219, 254, 0.8), transparent),
            radial-gradient(1px 1px at 26% 66%, rgba(221, 214, 254, 0.82), transparent),
            radial-gradient(1px 1px at 32% 37%, rgba(255, 255, 255, 0.84), transparent),
            radial-gradient(1px 1px at 38% 73%, rgba(196, 181, 253, 0.8), transparent),
            radial-gradient(1px 1px at 45% 32%, rgba(255, 255, 255, 0.82), transparent),
            radial-gradient(1px 1px at 51% 62%, rgba(186, 230, 253, 0.8), transparent),
            radial-gradient(1px 1px at 57% 27%, rgba(255, 255, 255, 0.84), transparent),
            radial-gradient(1px 1px at 63% 71%, rgba(221, 214, 254, 0.8), transparent),
            radial-gradient(1px 1px at 69% 40%, rgba(255, 255, 255, 0.82), transparent),
            radial-gradient(1px 1px at 75% 61%, rgba(191, 219, 254, 0.78), transparent),
            radial-gradient(1px 1px at 82% 34%, rgba(255, 255, 255, 0.84), transparent),
            radial-gradient(1px 1px at 88% 54%, rgba(196, 181, 253, 0.8), transparent),
            radial-gradient(2px 2px at 18% 49%, rgba(255, 255, 255, 0.96), transparent),
            radial-gradient(2px 2px at 34% 44%, rgba(196, 181, 253, 0.94), transparent),
            radial-gradient(2px 2px at 49% 58%, rgba(255, 255, 255, 0.96), transparent),
            radial-gradient(2px 2px at 66% 47%, rgba(186, 230, 253, 0.94), transparent),
            radial-gradient(2px 2px at 80% 52%, rgba(221, 214, 254, 0.94), transparent),
            radial-gradient(3px 3px at 41% 51%, rgba(255, 255, 255, 0.98), transparent),
            radial-gradient(3px 3px at 72% 49%, rgba(196, 181, 253, 0.97), transparent);
          filter: blur(0.7px) drop-shadow(0 0 10px rgba(167, 139, 250, 0.66));
          opacity: 0.92;
          -webkit-mask-image: radial-gradient(ellipse at 50% 58%, transparent 46%, rgba(0, 0, 0, 0.96) 56%, rgba(0, 0, 0, 1) 74%, transparent 92%);
          mask-image: radial-gradient(ellipse at 50% 58%, transparent 46%, rgba(0, 0, 0, 0.96) 56%, rgba(0, 0, 0, 1) 74%, transparent 92%);
          animation: cutout-stardust-twinkle 3.8s ease-in-out infinite alternate;
        }

        .cutout-stardust-outer::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            radial-gradient(1px 1px at 12% 52%, rgba(255, 255, 255, 0.74), transparent),
            radial-gradient(1px 1px at 24% 36%, rgba(196, 181, 253, 0.74), transparent),
            radial-gradient(1px 1px at 36% 66%, rgba(255, 255, 255, 0.74), transparent),
            radial-gradient(1px 1px at 52% 30%, rgba(125, 211, 252, 0.72), transparent),
            radial-gradient(1px 1px at 64% 72%, rgba(221, 214, 254, 0.72), transparent),
            radial-gradient(1px 1px at 76% 34%, rgba(255, 255, 255, 0.74), transparent),
            radial-gradient(1px 1px at 88% 58%, rgba(196, 181, 253, 0.72), transparent),
            radial-gradient(2px 2px at 29% 48%, rgba(255, 255, 255, 0.86), transparent),
            radial-gradient(2px 2px at 58% 52%, rgba(125, 211, 252, 0.84), transparent),
            radial-gradient(2px 2px at 82% 44%, rgba(255, 255, 255, 0.86), transparent);
          filter: blur(1.2px);
          opacity: 0.74;
        }

        .cutout-stardust-outer::after {
          content: "";
          position: absolute;
          inset: 0;
          background:
            radial-gradient(1px 1px at 12% 46%, rgba(255, 255, 255, 0.56), transparent),
            radial-gradient(1px 1px at 24% 54%, rgba(191, 219, 254, 0.54), transparent),
            radial-gradient(1px 1px at 35% 43%, rgba(255, 255, 255, 0.56), transparent),
            radial-gradient(1px 1px at 48% 55%, rgba(196, 181, 253, 0.54), transparent),
            radial-gradient(1px 1px at 61% 45%, rgba(255, 255, 255, 0.56), transparent),
            radial-gradient(1px 1px at 73% 57%, rgba(191, 219, 254, 0.52), transparent),
            radial-gradient(1px 1px at 85% 44%, rgba(255, 255, 255, 0.56), transparent);
          filter: blur(2.1px);
          opacity: 0.5;
        }

        .cutout-stardust-ring {
          position: absolute;
          inset: clamp(-8rem, -6vw, -5.1rem);
          pointer-events: none;
          z-index: 8;
          -webkit-mask-image: radial-gradient(ellipse at 50% 58%, transparent 45%, rgba(0, 0, 0, 0.98) 54%, rgba(0, 0, 0, 1) 77%, transparent 92%);
          mask-image: radial-gradient(ellipse at 50% 58%, transparent 45%, rgba(0, 0, 0, 0.98) 54%, rgba(0, 0, 0, 1) 77%, transparent 92%);
        }

        .cutout-stardust-particle {
          position: absolute;
          left: var(--x);
          top: var(--y);
          width: var(--size);
          height: var(--size);
          border-radius: 999px;
          background: rgb(var(--hue));
          box-shadow:
            0 0 9px rgba(var(--hue), 0.78),
            0 0 16px rgba(var(--hue), 0.56);
          opacity: 0.82;
          animation:
            cutout-stardust-particle-float var(--duration) ease-in-out var(--delay) infinite alternate,
            cutout-stardust-particle-flicker calc(var(--duration) * 0.92) ease-in-out var(--delay) infinite;
          transform: translate3d(0, 0, 0) scale(1);
          will-change: transform, opacity;
        }

        .cutout-stardust-ring::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 999px;
          background: radial-gradient(ellipse at center, rgba(196, 181, 253, 0.12) 38%, rgba(125, 211, 252, 0.08) 55%, transparent 72%);
          filter: blur(16px);
          opacity: 0.55;
        }

        @keyframes cutout-stardust-twinkle {
          0% {
            opacity: 0.72;
          }

          50% {
            opacity: 0.98;
          }

          100% {
            opacity: 0.78;
          }
        }

        @keyframes cutout-stardust-particle-float {
          0% {
            transform: translate3d(0, 1px, 0) scale(0.88);
          }

          50% {
            transform: translate3d(0, -3px, 0) scale(1.06);
          }

          100% {
            transform: translate3d(0, -1px, 0) scale(0.94);
          }
        }

        @keyframes cutout-stardust-particle-flicker {
          0% {
            opacity: 0.32;
          }

          45% {
            opacity: 0.98;
          }

          100% {
            opacity: 0.44;
          }
        }

        .hero-img {
          filter:
            drop-shadow(0 0 60px rgba(139, 92, 246, 0.6))
            drop-shadow(0 0 120px rgba(139, 92, 246, 0.4));
        }
      `}</style>

      <div className="stars-small absolute inset-0 z-0" aria-hidden="true"></div>

      <div className="stars-medium absolute inset-0 z-0" aria-hidden="true"></div>

      <div className="stars-bright absolute inset-0 z-0" aria-hidden="true"></div>

      <div className="content relative z-10 mx-auto flex min-h-screen w-full max-w-7xl items-center px-7 pb-[100px] pt-[140px] sm:px-12 lg:px-16 xl:px-20">
        <div className="flex w-full flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-8">
          <div className="w-full flex-1 text-center lg:text-left">
            <h1 className="font-heading text-[2.65rem] font-semibold leading-[0.97] tracking-tighter text-[#e2e8f0] max-[430px]:text-[2.2rem] sm:text-[3.6rem] lg:text-[4.45rem] xl:text-[5rem]">
              Build systems,
              <br className="hidden sm:block" />
              not just websites.
            </h1>

            <p className="mx-auto mt-7 max-w-[38ch] text-base leading-relaxed text-[#a1a1aa] max-[430px]:mt-6 max-[430px]:text-[0.98rem] sm:text-lg lg:mx-0">
              I design and develop full-stack applications that solve real-world problems.
            </p>

            <div className="mt-12 flex flex-col items-center gap-6 max-[430px]:mt-10 max-[430px]:w-full max-[430px]:gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href="#projects"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#b794ff]/45 bg-gradient-to-r from-[#5b21b6] via-[#7c3aed] to-[#8b5cf6] px-7 text-base font-semibold text-white shadow-[0_0_20px_rgba(124,58,237,0.6)] transition-all duration-300 hover:shadow-[0_0_32px_rgba(124,58,237,0.72)] max-[430px]:w-full sm:w-auto"
              >
                View Projects
                <ArrowRight size={18} />
              </a>

              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/22 bg-white/[0.06] px-6 text-base font-medium text-[#e2e8f0] backdrop-blur-xl transition-all duration-300 hover:border-white/35 hover:bg-white/[0.1] max-[430px]:w-full sm:w-auto"
              >
                Contact Me
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div className="w-full flex-1 lg:flex lg:justify-end">
            <div className="cutout-shell relative isolate mt-12 sm:mt-14 lg:mt-20">
              {hasImageError ? (
                <div className="hero-img relative z-10 ml-auto h-[60vh] w-[20rem] rounded-[2.6rem] bg-[linear-gradient(155deg,rgba(226,232,240,0.08),rgba(15,23,42,0.03)_58%,rgba(124,58,237,0.14))] max-[430px]:h-[52vh] max-[430px]:w-[18rem] sm:w-[22rem] lg:h-[72vh] lg:w-[24vw]" />
              ) : (
                <>
                  <div className="cutout-stardust-outer" aria-hidden="true"></div>
                  <div className="cutout-stardust-ring" aria-hidden="true">
                    {stardustRingParticles.map((particle, index) => (
                      <span
                        key={`${particle.x}-${particle.y}-${index}`}
                        className="cutout-stardust-particle"
                        style={
                          {
                            "--x": particle.x,
                            "--y": particle.y,
                            "--size": particle.size,
                            "--delay": particle.delay,
                            "--duration": particle.duration,
                            "--hue": particle.hue,
                          } as React.CSSProperties
                        }
                      ></span>
                    ))}
                  </div>
                  <img
                    src={cutoutImage}
                    alt="Portrait cutout"
                    onError={() => setHasImageError(true)}
                    className="hero-img relative z-10 ml-auto h-[62vh] w-auto max-w-none scale-105 object-contain object-bottom max-[430px]:h-[52vh] sm:h-[68vh] lg:h-[78vh]"
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
