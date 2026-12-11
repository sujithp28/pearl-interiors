"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { blurMap } from "@/utils/blurData";

export default function Hero({ openForm }: { openForm: () => void }) {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const handleScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const node = imageRef.current;
        if (node) {
          node.style.transform = `translateY(${window.scrollY * 0.2}px) scale(1.05)`;
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const trustBadges = [
    "Free consultation",
    "Turnkey execution",
    "Premium materials",
    "45–60 day planning",
  ];

  const stats = [
    { value: "Free", label: "Design Consultation" },
    { value: "15 Years", label: "Warranty on Kitchens & Wardrobes" },
    { value: "South India", label: "AP · Telangana · Karnataka" },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-20 text-center text-white"
    >
      <Image
        ref={imageRef}
        src="/hero-bg.jpg"
        alt="Luxury interior design living room"
        fill
        priority
        quality={75}
        placeholder="blur"
        blurDataURL={blurMap["/hero-bg.jpg"]}
        sizes="100vw"
        className="object-cover"
        style={{ transform: "scale(1.05)" }}
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/80" />

      <div className="relative z-10 max-w-4xl">
        <h1 className="mb-4 font-serif text-4xl tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-[#f5e6a8] via-pearl-gold to-[#f5e6a8] drop-shadow-[0_0_25px_rgba(212,175,55,0.35)] md:text-6xl">
          Pearl Interiors
        </h1>

        <p className="mx-auto mb-3 max-w-2xl text-sm tracking-wide text-gray-200 md:text-base">
          Luxury Interior Designers across Andhra Pradesh, Telangana & Karnataka
        </p>

        <p className="mx-auto mb-6 max-w-xl text-gray-300 md:mb-8">
          Bespoke interiors for apartments, villas & commercial spaces.
          Experience elegance, comfort and timeless luxury.
        </p>

        <div className="mb-6 flex flex-col justify-center gap-3 sm:flex-row md:mb-8 md:gap-4">
          <button type="button" onClick={openForm} className="luxury-glow btn-primary px-8 py-4">
            Schedule Free Design Consultation
          </button>

          <a href="#estimate" className="btn-outline px-8 py-4">
            💰 Get Instant Price Estimate
          </a>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-center gap-2 text-xs text-gray-200 md:mb-12 md:gap-3">
          {trustBadges.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/15 bg-black/30 px-4 py-2"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 text-center text-xs text-gray-300 sm:text-sm md:flex md:flex-row md:justify-center md:gap-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-lg font-semibold text-white">{stat.value}</div>
              {stat.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
