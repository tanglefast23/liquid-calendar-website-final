"use client";

import React from "react";
import { motion } from "motion/react";
import { AppleLogo, CheckCircle } from "@phosphor-icons/react";

const INCLUDED = [
  "One-time $4.99 purchase on the App Store for iPhone and iPad",
  "Every view included: Elastic Month, Week, 3-Day, Compact Day, and Agenda",
  "Hold-to-Zoom fluid card, Quick Multi Add, and Smart Add voice & text entry",
  "Dark Mode and adjustable text sizes",
  "Local Apple Calendar integration plus optional direct Google Calendar sync",
  "No account required, no subscriptions, and no in-app purchases",
];

export function TechSection() {
  return (
    <section id="pricing" className="py-24 md:py-32 border-t border-zinc-800/40">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="rounded-3xl border border-zinc-800/70 bg-black/80 p-8 md:p-12"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-zinc-800/60">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[3px] text-teal-400 mb-3">
                Simple Pricing
              </p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-zinc-50">
                $4.99 once. Yours forever.
              </h2>
              <p className="mt-3 text-zinc-400 text-base max-w-[48ch]">
                Buy Liquid Calendar once on the App Store for iPhone and iPad.
                No account, no recurring fees, and no in-app purchases.
              </p>
            </div>

            <div className="shrink-0">
              <div className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-zinc-900 border border-teal-500/30 text-sm font-semibold text-zinc-100">
                <AppleLogo weight="fill" className="w-5 h-5 text-teal-400" />
                <span>Coming soon to the App Store</span>
              </div>
            </div>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-8">
            {INCLUDED.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed"
              >
                <CheckCircle
                  weight="fill"
                  className="w-5 h-5 text-teal-400 shrink-0 mt-0.5"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 pt-6 border-t border-zinc-800/60 flex flex-wrap items-center justify-between gap-4 text-sm text-zinc-400">
            <p>
              Questions or support? Email{" "}
              <a
                href="mailto:mrjoevu@hotmail.com"
                className="text-teal-400 hover:text-teal-300 underline underline-offset-4"
              >
                mrjoevu@hotmail.com
              </a>
            </p>
            <div className="flex items-center gap-6">
              <a
                href="/support"
                className="hover:text-zinc-200 transition-colors"
              >
                Support
              </a>
              <a
                href="/privacy-policy"
                className="hover:text-zinc-200 transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="/terms-of-service"
                className="hover:text-zinc-200 transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
