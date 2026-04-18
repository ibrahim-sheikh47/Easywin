"use client";

import { motion } from "framer-motion";

const trustPoints = [
  {
    icon: "🔒",
    title: "100% Trusted & Scam-Free",
    description: "We are fully transparent. Every draw is verified and winners are announced publicly.",
  },
  {
    icon: "⚡",
    title: "Instant Payouts",
    description: "Winners receive their prizes without delay. Fast, secure, and hassle-free every time.",
  },
  {
    icon: "🌟",
    title: "Thousands of Happy Users",
    description: "Tens of thousands of Pakistanis already trust Easywin for their daily chance to win big.",
  },
];

export default function AboutUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="relative py-24 px-6 bg-white overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute -right-32 top-10 w-96 h-96 bg-green-50 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute -left-32 bottom-10 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-30 pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Header Content - Centered */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-2 bg-green-100 text-green-600 rounded-full text-sm font-bold mb-4"
          >
            ABOUT US
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight"
          >
            Pakistan&apos;s Most <span className="text-[#55b353]">Trusted</span> Lucky Draw Platform
          </motion.h2>
          <motion.p
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-gray-600 text-lg leading-relaxed"
          >
            Easywin is a fast-growing, secure, and transparent platform designed to give every
            Pakistani a daily chance to earn rewards. We believe everyone deserves a shot at winning
            — fairly, affordably, and without any tricks.
          </motion.p>
        </div>

        {/* FULL WIDTH IMAGE SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-full mb-20"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
            <img
              src="/prizes2.png"
              alt="Easywin Prizes"
              className="w-full h-auto object-cover md:min-h-[300px]"
            />
            {/* Gradient Overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>

          {/* Floating stats - Positioned to overlap the image edges slightly */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="md:block hidden absolute md:-top-6 left-4 md:left-12 bg-white/90 backdrop-blur-md rounded-2xl px-6 py-4 shadow-2xl border border-green-100 z-10"
          >
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Active Users</p>
            <p className="text-3xl font-black text-[#55b353]">50,000+</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
            className="md:block hidden absolute -bottom-6 right-4 md:right-12 bg-white/90 backdrop-blur-md rounded-2xl px-6 py-4 shadow-2xl border border-green-100 z-10"
          >
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Prizes Distributed</p>
            <p className="text-3xl font-black text-[#55b353]">₨10M+</p>
          </motion.div>
        </motion.div>

        {/* Trust points - Horizontal Grid below the image */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {trustPoints.map((point, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="p-8 bg-green-50/50 rounded-3xl border border-green-100 hover:bg-green-50 transition-colors duration-300"
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm mb-6">
                {point.icon}
              </div>
              <h4 className="font-bold text-xl text-gray-900 mb-3">
                {point.title}
              </h4>
              <p className="text-gray-600 leading-relaxed text-sm">
                {point.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}