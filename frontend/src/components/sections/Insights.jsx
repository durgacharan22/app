import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const ARTICLES = [
  {
    id: "intent-economy",
    no: "Vol. 01",
    category: "Thesis",
    title: "The future of the intent economy.",
    excerpt:
      "Why attention is no longer the moat — and how directed intent will redefine media value over the next decade.",
    image:
      "https://images.unsplash.com/photo-1690430979952-b2fe90150f44?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
    readTime: "9 min read",
  },
  {
    id: "ai-media-infra",
    no: "Vol. 02",
    category: "Architecture",
    title: "AI as media infrastructure.",
    excerpt:
      "Beyond chat. The AI substrate that will quietly power how knowledge media is produced, ranked and distributed.",
    image:
      "https://images.pexels.com/photos/8124212/pexels-photo-8124212.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=1200",
    readTime: "11 min read",
  },
  {
    id: "creator-economics",
    no: "Vol. 03",
    category: "Economy",
    title: "Reinventing creator economics.",
    excerpt:
      "From algorithmic dependency to durable, ownership-grade revenue — the path to a creator economy that compounds.",
    image:
      "https://images.pexels.com/photos/5778221/pexels-photo-5778221.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=1200",
    readTime: "8 min read",
  },
];

export default function Insights() {
  return (
    <section
      id="insights"
      data-testid="section-insights"
      className="relative py-24 md:py-32 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
          <div>
            <div className="text-[11px] font-mono tracking-[0.3em] text-orange-500 uppercase mb-6">
              Chapter 06 · Insights
            </div>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white tracking-tighter leading-[1.0]">
              The F3{" "}
              <span className="italic font-light text-zinc-400">Journal.</span>
            </h2>
          </div>
          <p className="text-zinc-400 text-sm md:text-base max-w-md">
            Long-form thinking from inside the building. Theses, architecture
            notes, and ecosystem economics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ARTICLES.map((a, i) => (
            <motion.a
              key={a.id}
              href="#contact"
              data-testid={`insight-card-${a.id}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group block bg-zinc-950 border border-white/5 hover:border-white/25 transition-all"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-black">
                <img
                  src={a.image}
                  alt={a.title}
                  className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.3em] text-zinc-200 uppercase bg-black/60 backdrop-blur px-2 py-1">
                    {a.no}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.3em] text-orange-400 uppercase">
                    {a.category}
                  </span>
                </div>
              </div>

              <div className="p-6 md:p-7">
                <h3 className="font-heading text-2xl text-white tracking-tight leading-tight mb-3 group-hover:text-orange-500 transition-colors">
                  {a.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">{a.excerpt}</p>
                <div className="flex items-center justify-between pt-5 border-t border-white/10">
                  <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-zinc-500">
                    {a.readTime}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-[0.25em] text-white">
                    Read
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
