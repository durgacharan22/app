import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import EcosystemFlywheel from "../EcosystemFlywheel";

export default function Hero() {
  return (
    <section
      id="home"
      data-testid="section-hero"
      className="relative min-h-[100svh] pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden"
    >
      {/* Layered background */}
      <div className="absolute inset-0 grid-bg grid-mask opacity-60 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.18]"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/17194838/pexels-photo-17194838.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 70%)",
        }}
      />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-orange-600/10 blur-[160px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        {/* Top meta strip */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-12 md:mb-16"
        >
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-zinc-500">
              F3 / Index · Q4 2025
            </span>
          </div>
          <div className="hidden md:block text-[10px] font-mono uppercase tracking-[0.3em] text-zinc-500">
            Premium Media · Operating System
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="text-[11px] font-mono tracking-[0.3em] text-orange-500 uppercase">
                Introducing F3 Media
              </span>
              <span className="hr-line w-16" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="font-heading font-medium text-white text-[44px] sm:text-6xl lg:text-[80px] leading-[0.95] tracking-tighter"
            >
              The premium{" "}
              <span className="text-zinc-400">AI-powered</span>
              <br />
              media ecosystem for{" "}
              <span className="italic font-light text-zinc-300">news,</span>
              <br />
              <span className="italic font-light text-zinc-300">knowledge</span> &
              current affairs.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-8 text-zinc-400 text-base md:text-lg max-w-2xl leading-relaxed"
            >
              A professional alternative to mass-market video platforms — built
              around <span className="text-white">value density</span>,{" "}
              <span className="text-white">directed intent</span> and{" "}
              <span className="text-white">high-integrity content</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <a
                href="#platform"
                data-testid="hero-cta-explore"
                className="group inline-flex items-center gap-2 bg-white text-black px-6 py-3.5 text-sm font-medium hover:bg-zinc-200 transition-colors"
              >
                Explore Platform
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
              </a>
              <a
                href="#why-f3"
                data-testid="hero-cta-why"
                className="group inline-flex items-center gap-2 border border-white/15 text-white px-6 py-3.5 text-sm hover:border-white/40 hover:bg-white/5 transition-all"
              >
                Why F3
                <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" strokeWidth={2} />
              </a>
              <a
                href="#contact"
                data-testid="hero-cta-partner"
                className="group inline-flex items-center gap-2 text-zinc-400 px-3 py-3.5 text-sm hover:text-white transition-colors"
              >
                Partner With Us
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
              </a>
            </motion.div>

            {/* Stat strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-14 grid grid-cols-3 gap-6 max-w-xl"
            >
              {[
                { v: "01", l: "Operating system" },
                { v: "03", l: "Platform layers" },
                { v: "∞", l: "Compounding signal" },
              ].map((s) => (
                <div key={s.l} className="border-l border-white/10 pl-4">
                  <div className="font-heading text-3xl text-white tabular">{s.v}</div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 mt-1">
                    {s.l}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Flywheel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, delay: 0.4 }}
            className="lg:col-span-5"
          >
            <EcosystemFlywheel />
          </motion.div>
        </div>

        {/* Ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="mt-20 md:mt-28 border-y border-white/10 py-4 overflow-hidden relative"
        >
          <div className="flex animate-marquee whitespace-nowrap gap-12 text-[11px] font-mono uppercase tracking-[0.25em] text-zinc-500">
            {Array(2).fill(null).map((_, i) => (
              <div key={i} className="flex items-center gap-12 shrink-0">
                <span>Signal Over Noise</span>
                <span className="text-orange-500">●</span>
                <span>Directed Intent Engine</span>
                <span className="text-orange-500">●</span>
                <span>AI-Native Curation</span>
                <span className="text-orange-500">●</span>
                <span>High-Integrity Content</span>
                <span className="text-orange-500">●</span>
                <span>Premium Media PaaS</span>
                <span className="text-orange-500">●</span>
                <span>Founded · MMXXV</span>
                <span className="text-orange-500">●</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
