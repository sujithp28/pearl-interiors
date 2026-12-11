"use client";

import { useState } from "react";
import { PHONE_NUMBER } from "@/utils/constants";
import SectionHeader from "@/components/SectionHeader";

// Ranges mirror the packages in Pricing.tsx — keep them in sync.
const homes = [
  { label: "1 BHK", range: "₹2.5L – ₹3.5L", pkg: "Essential" },
  { label: "2 BHK", range: "₹4L – ₹6.5L", pkg: "Premium" },
  { label: "3 BHK", range: "₹4L – ₹6.5L", pkg: "Premium" },
  { label: "Villa", range: "₹7L+", pkg: "Luxury" },
];

const rooms = ["Modular Kitchen", "Wardrobes", "TV Unit", "False Ceiling", "Lighting", "Full Home"];

const cities = ["Tirupati", "Anantapur", "Hyderabad", "Bangalore", "Vijayawada", "Guntur", "Kurnool", "Other"];

export default function CostEstimator() {
  const [home, setHome] = useState(homes[1]);
  const [picked, setPicked] = useState<string[]>(["Modular Kitchen", "Wardrobes"]);
  const [city, setCity] = useState(cities[0]);

  const toggle = (r: string) =>
    setPicked((p) => (p.includes(r) ? p.filter((x) => x !== r) : [...p, r]));

  const message = `Hi Pearl Interiors! I used your cost estimator.
Home: ${home.label} (${home.pkg} package, ${home.range})
Need: ${picked.length ? picked.join(", ") : "Not sure yet"}
City: ${city}
Please share an exact quote.`;

  return (
    <section id="estimate" className="bg-black py-24 text-white">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeader
          eyebrow="Instant Estimate"
          title="What will your interiors cost?"
          subtitle="Pick your home and rooms — see your price range in seconds."
        />

        <div className="space-y-8 rounded-2xl border border-pearl-gold/30 bg-white/[0.03] p-6 md:p-10">
          <fieldset>
            <legend className="mb-3 text-sm uppercase tracking-wider text-zinc-400">1. Your home</legend>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {homes.map((h) => (
                <button
                  key={h.label}
                  type="button"
                  aria-pressed={home.label === h.label}
                  onClick={() => setHome(h)}
                  className={`rounded-xl border py-4 font-semibold transition-all ${
                    home.label === h.label
                      ? "scale-105 border-pearl-gold bg-pearl-gold text-black"
                      : "border-white/15 hover:border-pearl-gold"
                  }`}
                >
                  {h.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-3 text-sm uppercase tracking-wider text-zinc-400">2. What you need</legend>
            <div className="flex flex-wrap gap-3">
              {rooms.map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={picked.includes(r)}
                  onClick={() => toggle(r)}
                  className={`rounded-full border px-5 py-2 text-sm transition-all ${
                    picked.includes(r)
                      ? "border-pearl-gold bg-pearl-gold/15 text-pearl-gold"
                      : "border-white/15 text-zinc-300 hover:border-pearl-gold"
                  }`}
                >
                  {picked.includes(r) ? "✓ " : "+ "}
                  {r}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="block">
            <span className="mb-3 block text-sm uppercase tracking-wider text-zinc-400">3. Your city</span>
            <select value={city} onChange={(e) => setCity(e.target.value)} className="input-field">
              {cities.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>

          <div className="rounded-xl bg-gradient-to-r from-pearl-gold/20 to-transparent p-6 text-center" aria-live="polite">
            <p className="text-sm text-zinc-300">Estimated range · {home.pkg} package</p>
            <p key={home.label} className="my-2 font-serif text-4xl text-pearl-gold md:text-5xl">
              {home.range}
            </p>
            <p className="text-xs text-zinc-400">Final price after free site visit & material selection.</p>
          </div>

          <a
            href={`https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary luxury-glow w-full py-4 text-lg"
          >
            Get My Exact Quote on WhatsApp →
          </a>
        </div>
      </div>
    </section>
  );
}
