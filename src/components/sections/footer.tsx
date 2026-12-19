"use client";

import React from "react";

export function FooterSection() {
  return (
    <footer className="py-20 md:py-28 border-t border-zinc-800/40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
            <a
              href="#views"
              className="text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              Views
            </a>
            <a
              href="#features"
              className="text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              Pricing
            </a>
            <a
              href="/privacy-policy"
              className="text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-of-service"
              className="text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="/support"
              className="text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              Support
            </a>
          </div>
          <p className="text-xs text-zinc-400 mt-2">
            Support:{" "}
            <a
              href="mailto:mrjoevu@hotmail.com"
              className="text-teal-400 hover:text-teal-300 underline underline-offset-4"
            >
              mrjoevu@hotmail.com
            </a>
          </p>
          <p className="text-[11px] text-zinc-600">
            Liquid Calendar for iPhone and iPad · $4.99 one-time purchase · Coming soon to the App Store.
          </p>
        </div>
      </div>
    </footer>
  );
}
