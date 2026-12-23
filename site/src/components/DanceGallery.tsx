"use client";

import { motion } from "framer-motion";
import { Music2, Sparkles } from "lucide-react";
import { siteConfig, videos } from "@/lib/config";
import VideoCard from "./VideoCard";

const staggerGroup = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16 } },
};

const memoryCard = {
  hidden: { opacity: 0, y: 36, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function DanceGallery() {
  const featured = videos.find((v) => v.featured);
  const others = videos.filter((v) => !v.featured);

  return (
    <section
      id="gallery"
      className="relative py-20 sm:py-28 px-5 sm:px-8 bg-gradient-to-b from-cream via-[#fff6f9] to-lavender/30 overflow-hidden"
    >
      {/* decorative bg */}
      <div className="absolute top-16 left-6 text-5xl text-rose/10 font-script select-none rotate-[-12deg]" aria-hidden="true">♪</div>
      <div className="absolute top-40 right-10 text-6xl text-lavender-deep/15 select-none rotate-[15deg]" aria-hidden="true">♫</div>
      <div className="absolute bottom-24 left-10 text-4xl text-rose/10 select-none" aria-hidden="true">✦</div>

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 sm:mb-18"
        >
          <p className="section-kicker text-2xl sm:text-3xl mb-3 flex items-center justify-center gap-2">
            <Music2 size={22} className="text-rose" />
            her happy place
            <Music2 size={22} className="text-rose" />
          </p>
          <h2 className="section-heading text-4xl sm:text-5xl md:text-6xl mb-5">
            {siteConfig.gallery.title}
          </h2>
          <p className="text-ink-soft text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            {siteConfig.gallery.subtitle}
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="h-px w-16 bg-rose/30" />
            <Sparkles size={18} className="text-rose" />
            <span className="h-px w-16 bg-rose/30" />
          </div>
        </motion.div>

        {/* Grid of first three memories */}
        <motion.div
          variants={staggerGroup}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10"
        >
          {others.slice(0, 3).map((v) => (
            <motion.div key={v.id} variants={memoryCard}>
              <VideoCard video={v} aspect="aspect-[4/5]" animateOnView={false} />
            </motion.div>
          ))}
        </motion.div>

        {/* Featured "great dance" spotlight */}
        {featured && (
          <div className="mt-14 sm:mt-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="text-center mb-8"
            >
              <p className="font-script text-2xl sm:text-3xl text-rose-deep">
                and then... there&apos;s this one 🥹
              </p>
            </motion.div>
            <motion.div
              variants={staggerGroup}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="max-w-3xl mx-auto"
            >
              <motion.div variants={memoryCard}>
                <VideoCard
                  video={featured}
                  featured
                  aspect="aspect-[4/5] sm:aspect-[3/4]"
                  animateOnView={false}
                />
              </motion.div>
            </motion.div>
          </div>
        )}

        {/* last two memories */}
        <motion.div
          variants={staggerGroup}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-14 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 max-w-4xl mx-auto"
        >
          {others.slice(3).map((v) => (
            <motion.div key={v.id} variants={memoryCard}>
              <VideoCard video={v} aspect="aspect-[4/5]" animateOnView={false} />
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-14 text-center font-script text-2xl sm:text-3xl text-rose-deep/80"
        >
          Every move, every smile — I love it all. 💗
        </motion.p>
      </div>
    </section>
  );
}
