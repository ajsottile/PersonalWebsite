"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";

export default function ProductDemo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="overflow-hidden rounded-2xl border border-light-gray bg-light-gray/40 shadow-sm"
    >
      <div className="flex flex-col gap-6 p-6 md:flex-row md:items-center md:gap-10 md:p-8">
        <div className="flex-1">
          <div className="mb-4 flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/clearshelf-logo-animated.svg"
              alt="ClearShelf logo"
              className="h-12 w-12 rounded-xl bg-navy/95 p-1.5 object-contain"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-coral">
                Product Demo
              </p>
              <h3 className="text-xl font-bold text-navy md:text-2xl">
                ClearShelf in Action
              </h3>
            </div>
          </div>
          <p className="mb-4 text-sm leading-relaxed text-near-black/70 md:text-base">
            Watch how ClearShelf brings AI-native restaurant operations to life—mobile
            compliance capture, agentic shift reporting, and orchestration across POS and
            legacy back-office systems.
          </p>
          <a
            href="https://clearshelf.net"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-coral-dark"
          >
            <Play size={16} />
            Visit clearshelf.net
          </a>
        </div>

        <div className="w-full flex-1 overflow-hidden rounded-xl border border-light-gray bg-navy shadow-lg">
          <video
            controls
            playsInline
            preload="metadata"
            className="aspect-video w-full bg-navy"
            aria-label="ClearShelf product demo video"
          >
            <source src="/clearshelf-demo.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </motion.div>
  );
}
