"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STYLES = `
  .cdh {
    position: relative;
    min-height: calc(100svh - 90px);
    display: flex;
    align-items: center;
    overflow: hidden;
  }
  /* Aurora glow — slow-drifting coloured light behind the scene */
  .cdh-aurora {
    position: absolute; inset: -20% -10%; z-index: 0; pointer-events: none;
    background:
      radial-gradient(42% 46% at 22% 28%, rgba(31,32,36,0.06), transparent 60%),
      radial-gradient(38% 42% at 82% 22%, rgba(31,32,36,0.05), transparent 62%),
      radial-gradient(50% 50% at 60% 85%, rgba(31,32,36,0.05), transparent 65%);
    filter: blur(14px);
    animation: cdhDrift 18s ease-in-out infinite alternate;
  }
  @keyframes cdhDrift {
    0%   { transform: translate3d(-2%, -1%, 0) scale(1); }
    100% { transform: translate3d(3%, 2%, 0) scale(1.08); }
  }
  /* Film grain — faint static texture for cinematic depth */
  .cdh-grain {
    position: absolute; inset: 0; z-index: 1; pointer-events: none;
    opacity: 0.06; mix-blend-mode: overlay;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  }
  .cdh-grid {
    position: absolute; inset: 0; z-index: 0; pointer-events: none;
    background-size: 60px 60px;
    background-image:
      linear-gradient(to right, rgba(31,32,36,0.05) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(31,32,36,0.05) 1px, transparent 1px);
    mask-image: radial-gradient(ellipse at 50% 55%, black 0%, transparent 70%);
    -webkit-mask-image: radial-gradient(ellipse at 50% 55%, black 0%, transparent 70%);
  }

  /* Primary CTA shine sweep */
  .cdh-cta { position: relative; overflow: hidden; }
  .cdh-cta::after {
    content: ""; position: absolute; top: 0; left: -120%;
    width: 60%; height: 100%;
    background: linear-gradient(100deg, transparent, rgba(255,255,255,0.55), transparent);
    transform: skewX(-18deg);
    transition: left 0.6s ease;
  }
  .cdh-cta:hover::after { left: 140%; }

  @media (prefers-reduced-motion: reduce) {
    .cdh-aurora { animation: none; }
    .cdh-cta::after { display: none; }
  }

  /* Laptop mockup */
  .cdh-laptop { width: min(860px, 100%); margin: 0 auto; }
  .cdh-screen {
    position: relative;
    border: 12px solid #a2a2a8;
    border-radius: 16px 16px 5px 5px;
    background: #f6f6f7;
    box-shadow:
      0 45px 90px -35px rgba(22,23,27,0.18),
      inset 0 0 0 1px rgba(255,255,255,0.6);
  }
  .cdh-screen::before { /* camera dot */
    content: ""; position: absolute; top: -8px; left: 50%; transform: translateX(-50%);
    width: 5px; height: 5px; border-radius: 50%;
    background: #6c6c72; box-shadow: inset 0 0 0 1px rgba(255,255,255,0.12);
  }
  .cdh-base {
    position: relative;
    width: 116%; margin-left: -8%; height: 15px;
    background: linear-gradient(180deg, #dcdcdf 0%, #adadb3 100%);
    border-radius: 0 0 16px 16px;
    box-shadow: 0 22px 34px -14px rgba(22,23,27,0.16);
  }
  .cdh-base::before { /* trackpad lip notch */
    content: ""; position: absolute; top: 0; left: 50%; transform: translateX(-50%);
    width: 130px; height: 7px; background: #a2a2a8; border-radius: 0 0 9px 9px;
  }

  .cdh-bar {
    background: linear-gradient(180deg, var(--accent), rgba(31,32,36,0.25));
    transform-origin: bottom;
    border-radius: 3px 3px 0 0;
  }
  .cdh-kpi { background: #ffffff; border: 1px solid var(--border); }

  /* Founder portrait floating at the laptop's corner */
  .cdh-avatar {
    position: absolute;
    z-index: 40;
    left: 24px; bottom: 6px;
    width: 150px; height: 150px;
  }
  /* inner wrapper: GSAP drives .cdh-avatar, CSS drives the idle float */
  .cdh-avatar-inner {
    position: absolute; inset: 0;
    animation: cdhFloat 6s ease-in-out infinite;
  }
  .cdh-avatar-ring {
    position: absolute; inset: 0; border-radius: 9999px;
    background: #ffffff;
    box-shadow:
      0 28px 55px -18px rgba(22,23,27,0.45),
      0 0 0 1px var(--border);
  }
  .cdh-avatar img {
    position: absolute; inset: 6px;
    width: calc(100% - 12px); height: calc(100% - 12px);
    object-fit: cover; border-radius: 9999px;
  }
  /* pulsing red "available" badge — echoes the anchor motif */
  .cdh-avatar-badge {
    position: absolute; right: 12px; bottom: 12px;
    width: 22px; height: 22px; border-radius: 9999px;
    background: var(--anchor);
    border: 3px solid #ffffff;
    animation: cdhBadge 2.4s ease-out infinite;
  }
  @keyframes cdhFloat {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(-9px); }
  }
  @keyframes cdhBadge {
    0%   { box-shadow: 0 0 0 0 rgba(229,72,77,0.55); }
    70%  { box-shadow: 0 0 0 11px rgba(229,72,77,0); }
    100% { box-shadow: 0 0 0 0 rgba(229,72,77,0); }
  }
  @media (prefers-reduced-motion: reduce) {
    .cdh-avatar-inner { animation: none; transform: none; }
    .cdh-avatar-badge { animation: none; }
  }
  @media (max-width: 768px) {
    .cdh-avatar { width: 108px; height: 108px; left: 14px; bottom: -26px; }
    .cdh-avatar-badge { width: 17px; height: 17px; right: 8px; bottom: 8px; }
  }

  /* 3D pointer-parallax laptop */
  .cdh-laptop { perspective: 1300px; }
  .cdh-tilt {
    position: relative;
    transform-style: preserve-3d;
    will-change: transform;
  }
  .cdh-screen { transform: translateZ(24px); }

  /* Cursor-follow spotlight across the hero */
  .cdh-spot {
    position: absolute; inset: 0; z-index: 2; pointer-events: none;
    opacity: 0; transition: opacity 0.45s ease;
    background: radial-gradient(280px circle at var(--mx, 50%) var(--my, 40%), rgba(31,32,36,0.13), transparent 72%);
  }
  .cdh:hover .cdh-spot { opacity: 1; }

  /* Animated shimmer on the headline accent */
  .cdh-shimmer {
    background: linear-gradient(100deg, var(--accent) 18%, #9a9ba0 46%, var(--accent) 72%);
    background-size: 200% auto;
    -webkit-background-clip: text; background-clip: text;
    -webkit-text-fill-color: transparent; color: transparent;
    animation: cdhShimmer 5.5s linear infinite;
  }
  @keyframes cdhShimmer { to { background-position: 200% center; } }

  @media (prefers-reduced-motion: reduce) {
    .cdh-shimmer {
      animation: none;
      -webkit-text-fill-color: var(--accent); color: var(--accent);
    }
    .cdh-spot { display: none; }
  }
`;

const BARS = [38, 55, 46, 70, 60, 88, 74];

export default function CinematicDataHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    if (reduce || isMobile) return; // static resting state

    const ctx = gsap.context(() => {
      gsap.from(".cdh-intro > *", {
        y: 40,
        autoAlpha: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "expo.out",
        delay: 0.15,
      });

      gsap.set(".cdh-laptop", { autoAlpha: 0, y: 70, scale: 0.93 });
      gsap.set(".cdh-kpi", { autoAlpha: 0, y: 24 });
      gsap.set(".cdh-bar", { scaleY: 0 });
      gsap.set(".cdh-count", { innerText: 0 });
      gsap.set(".cdh-avatar", { autoAlpha: 0, scale: 0.5, y: 20 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "+=1600",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      tl.to(".cdh-laptop", {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 1.2,
        ease: "power3.out",
      })
        .to(
          ".cdh-kpi",
          { autoAlpha: 1, y: 0, stagger: 0.15, duration: 1, ease: "power3.out" },
          "-=0.7"
        )
        .to(
          ".cdh-count",
          {
            innerText: (_i: number, t: Element) =>
              (t as HTMLElement).dataset.to ?? "0",
            snap: { innerText: 1 },
            duration: 1.6,
            ease: "expo.out",
          },
          "-=0.9"
        )
        .to(
          ".cdh-bar",
          { scaleY: 1, stagger: 0.07, duration: 1, ease: "power3.out" },
          "-=1.4"
        )
        .to(
          ".cdh-avatar",
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            duration: 1,
            ease: "back.out(1.6)",
          },
          "-=0.8"
        )
        .to({}, { duration: 0.8 });
    }, root);

    return () => ctx.revert();
  }, []);

  // 3D pointer-parallax tilt, cursor spotlight, and magnetic primary CTA.
  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || window.innerWidth < 768) return;

    const tilt = el.querySelector<HTMLElement>(".cdh-tilt");
    const cta = el.querySelector<HTMLElement>(".cdh-cta");

    let trx = 0, try_ = 0, crx = 0, cry = 0; // tilt target / current
    let mtx = 0, mty = 0, mcx = 0, mcy = 0; // magnetic target / current
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      trx = -ny * 7;
      try_ = nx * 10;
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
      if (cta) {
        const cr = cta.getBoundingClientRect();
        const dx = e.clientX - (cr.left + cr.width / 2);
        const dy = e.clientY - (cr.top + cr.height / 2);
        if (Math.hypot(dx, dy) < 150) {
          mtx = dx * 0.22;
          mty = dy * 0.22;
        } else {
          mtx = 0;
          mty = 0;
        }
      }
    };

    const onLeave = () => {
      trx = 0; try_ = 0; mtx = 0; mty = 0;
    };

    const loop = () => {
      crx += (trx - crx) * 0.08;
      cry += (try_ - cry) * 0.08;
      if (tilt) tilt.style.transform = `rotateX(${crx.toFixed(2)}deg) rotateY(${cry.toFixed(2)}deg)`;
      mcx += (mtx - mcx) * 0.14;
      mcy += (mty - mcy) * 0.14;
      if (cta) cta.style.transform = `translate(${mcx.toFixed(2)}px, ${mcy.toFixed(2)}px)`;
      raf = requestAnimationFrame(loop);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section ref={root} id="home" className="cdh" aria-label="Intro">
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      <div className="cdh-aurora" aria-hidden="true" />
      <div className="cdh-grid" aria-hidden="true" />
      <div className="cdh-spot" aria-hidden="true" />
      <div className="cdh-grain" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex w-[min(1100px,90%)] flex-col items-center gap-12 py-16 text-center">
        {/* Headline + CTAs */}
        <div className="cdh-intro">
          <div className="flex items-center justify-center gap-2 text-[0.72rem] font-bold tracking-[0.17em] text-[color:var(--accent)]">
            <span className="inline-block h-2 w-2 rounded-full bg-[color:var(--accent)] shadow-[0_0_10px_var(--accent)]" />
            GENAI · AI/ML · NLP
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl text-[clamp(2.6rem,6.5vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-[color:var(--text)]">
            Turn data into{" "}
            <span className="cdh-shimmer">intelligent decisions</span>
            <span className="text-[color:var(--anchor)]">.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-[1.05rem] leading-relaxed text-[color:var(--muted)]">
            I&apos;m <strong className="text-[color:var(--text)]">Mary Syamala</strong>{" "}
            — a GenAI Engineer building real-time AI products: news-driven market
            intelligence, FinBERT NLP, and evidence-grounded RAG on scalable data
            pipelines.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#projects"
              className="cdh-cta inline-flex items-center gap-3 rounded bg-[color:var(--accent)] px-6 py-3.5 text-sm font-bold text-[#ffffff] will-change-transform"
            >
              View My Work <span aria-hidden="true">→</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded border border-[color:var(--border)] px-6 py-3.5 text-sm font-semibold text-[color:var(--text)] transition-colors hover:border-[color:var(--accent)]"
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>

        {/* Centered laptop with the assembling dashboard + founder avatar */}
        <div className="cdh-laptop relative">
         <div className="cdh-tilt">
          <div className="cdh-screen">
            <div className="p-5 md:p-7 text-left">
              {/* Screen top bar */}
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
                  <span className="ml-3 font-mono text-[0.62rem] tracking-widest text-[color:var(--muted)]">
                    ANALYTICS OVERVIEW
                  </span>
                </div>
                <span className="flex items-center gap-1.5 rounded-full border border-[color:var(--border)] px-2.5 py-1 font-mono text-[0.58rem] font-bold tracking-widest text-[color:var(--accent)]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--anchor)]" />
                  LIVE
                </span>
              </div>

              {/* KPI tiles */}
              <div className="grid grid-cols-3 gap-3">
                <div className="cdh-kpi rounded-xl p-3">
                  <div className="font-mono text-[0.55rem] uppercase tracking-wider text-[color:var(--muted)]">
                    Manual work
                  </div>
                  <div className="mt-1 text-2xl font-extrabold tracking-tight text-[color:var(--text)]">
                    <span className="cdh-count" data-to="40">
                      40
                    </span>
                    <span className="text-[color:var(--accent)]">%↓</span>
                  </div>
                </div>
                <div className="cdh-kpi rounded-xl p-3">
                  <div className="font-mono text-[0.55rem] uppercase tracking-wider text-[color:var(--muted)]">
                    Records/day
                  </div>
                  <div className="mt-1 text-2xl font-extrabold tracking-tight text-[color:var(--text)]">
                    <span className="cdh-count" data-to="100">
                      100
                    </span>
                    <span className="text-[color:var(--accent)]">K</span>
                  </div>
                </div>
                <div className="cdh-kpi rounded-xl p-3">
                  <div className="font-mono text-[0.55rem] uppercase tracking-wider text-[color:var(--muted)]">
                    Query speed
                  </div>
                  <div className="mt-1 text-2xl font-extrabold tracking-tight text-[color:var(--text)]">
                    <span className="cdh-count" data-to="25">
                      25
                    </span>
                    <span className="text-[color:var(--accent)]">%↑</span>
                  </div>
                </div>
              </div>

              {/* Bar chart */}
              <div className="mt-4 flex h-36 items-end justify-between gap-2 rounded-xl border border-[color:var(--border)] bg-[#f6f6f7] p-4">
                {BARS.map((h, i) => (
                  <div
                    key={i}
                    className="cdh-bar w-full"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="cdh-base" aria-hidden="true" />
         </div>
         <div className="cdh-avatar" aria-hidden="true">
           <div className="cdh-avatar-inner">
             <div className="cdh-avatar-ring" />
             {/* eslint-disable-next-line @next/next/no-img-element */}
             <img src="/mary-portfolio/mary.jpg" alt="Mary Syamala" />
             <span className="cdh-avatar-badge" />
           </div>
         </div>
        </div>
      </div>
    </section>
  );
}
