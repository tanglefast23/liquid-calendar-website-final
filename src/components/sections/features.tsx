"use client";

import React from "react";
import { motion } from "motion/react";

const FEATURES = [
  {
    category: "Month",
    name: "Elastic Month View",
    detail:
      "Busy days expand cleanly so packed dates stay readable at a glance instead of hiding behind overflow counts.",
  },
  {
    category: "Gesture",
    name: "Hold-to-Zoom Fluid Card",
    detail:
      "Press and hold any day in Month view to magnify its full schedule right under your thumb without losing context.",
  },
  {
    category: "Speed",
    name: "Quick Multi Add",
    detail:
      "Drop the same event across multiple dates in one smooth flow — ideal for shifts, classes, and workouts.",
  },
  {
    category: "Views",
    name: "Compact Day, 3-Day, Week & Agenda",
    detail:
      "Switch cleanly between Elastic Month, Week, 3-Day, Compact Day, and Agenda views on iPhone and iPad.",
  },
  {
    category: "Input",
    name: "Smart Add & Voice Entry",
    detail:
      "Type naturally or speak your plans using on-device voice recognition to fill titles, dates, and times fast.",
  },
  {
    category: "Comfort",
    name: "Dark Mode & Adjustable Text Sizes",
    detail:
      "Tuned for day and night with crisp contrast and adjustable text sizes so your calendar is easy on the eyes.",
  },
  {
    category: "Calendars",
    name: "Apple & Google Calendar",
    detail:
      "Direct local Apple Calendar integration plus optional direct Google Calendar sync — no Liquid Calendar account.",
  },
  {
    category: "Ownership",
    name: "Pay Once, Own Every Feature",
    detail:
      "A simple $4.99 one-time purchase on the App Store for iPhone and iPad. No subscriptions and no in-app purchases.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 md:py-32 border-t border-zinc-800/40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="mb-16"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[3px] text-teal-400 mb-3">
            Everything included
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-zinc-50">
            Designed for how you actually plan
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-zinc-800/40 bg-black">
          {FEATURES.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.35 }}
              className="border-b border-r border-zinc-800/40 p-6 group hover:bg-zinc-900/50 transition-colors"
            >
              <span className="text-[10px] font-semibold uppercase tracking-[2px] text-teal-400/80 block mb-2">
                {item.category}
              </span>
              <h3 className="text-sm font-bold text-zinc-100 tracking-tight group-hover:text-teal-400 transition-colors">
                {item.name}
              </h3>
              <p className="text-[13px] text-zinc-400 mt-2 leading-relaxed">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
