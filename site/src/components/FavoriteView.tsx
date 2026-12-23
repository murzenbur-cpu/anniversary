"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { siteConfig, videos } from "@/lib/config";
import VideoCard from "./VideoCard";

export default function FavoriteView() {
  const greatDance = videos.find((v) => v.id === "great-dance");
  if (!greatDance) return null;

  return (
    <section className="relative py-20 sm:py-28 px-5 sm:px-8 bg-gradient-to-b from-lavender/30 via-[#f9f0f5] to-peach/30 overflow-hidden">
      {/* soft glows */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-rose/10 rounded-full blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-lavender/30 rounded-full blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <p className="section-kicker text-2xl sm:text-3xl mb-3">
              a little confession...
            </p>
            <h2 className="section-heading text-4xl sm:text-5xl md:text-[3.4rem] mb-8 leading-tight">
              {siteConfig.featuredSection.heading}
            </h2>
            <div className="space-y-5">
              {siteConfig.featuredSection.body.map((para, i) => (
                <p
                  key={i}
                  className={`text-lg sm:text-[1.15rem] leading-relaxed ${
                    i === 0
                      ? "font-serif text-2xl sm:text-3xl text-rose-deep"
                      : "text-ink-soft"
                  }`}
                >
                  {para}
                </p>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-2 text-rose-deep">
              <Heart className="fill-rose/30" size={20} />
              <span className="font-script text-2xl">Murtaza</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="order-1 lg:order-2"
          >
            <div className="max-w-md mx-auto lg:max-w-none">
              <VideoCard
                video={greatDance}
                featured
                aspect="aspect-[4/5]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
