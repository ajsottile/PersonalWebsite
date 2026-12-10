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
              src="/oro-logo.png"
              alt="Oro logo"
              className="h-12 w-12 object-contain"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-coral">
                Product Demo
              </p>
              <h3 className="text-xl font-bold text-navy md:text-2xl">
                Oro in Action
              </h3>
            </div>
          </div>
          <p className="mb-4 text-sm leading-relaxed text-near-black/70 md:text-base">
            Oro is master data management native to Databricks. It lands every source,
            from ERP and CRM to the spreadsheets in your inbox, then matches records with
            exact rules, weighted scoring, vector search, and an AI judge, so stewards can
            publish one trusted golden record per customer.
          </p>
          <a
            href="https://oro-site-lovat.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-coral-dark"
          >
            <Play size={16} />
            Visit Oro
          </a>
        </div>

        <div className="w-full flex-1 overflow-hidden rounded-xl border border-light-gray bg-navy shadow-lg">
          <video
            controls
            playsInline
            preload="metadata"
            poster="/oro-demo-poster.jpg"
            className="aspect-video w-full bg-navy"
            aria-label="Oro product demo video"
          >
            <source src="/oro-demo.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </motion.div>
  );
}
