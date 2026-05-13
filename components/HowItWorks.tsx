"use client";

import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    icon: "🎁",
    title: "Join & Earn Free Points",
    description:
      "Sign up and instantly receive 200 free points — no purchase needed. Start your journey to winning right away.",
    highlight: "200 Free Points",
  },
  {
    step: "02",
    icon: "👥",
    title: "Refer Friends",
    description:
      "Invite your friends and family to Easywin. Earn 100 bonus points for every successful referral. More friends = more chances to win.",
    highlight: "100 Points / Referral",
  },
  {
    step: "03",
    icon: "🎟️",
    title: "Enter Lucky Draws",
    description:
      <>"Purchase 1,000 points for only <span className="font-bold text-black">20Rs</span> and enter exciting daily lucky draws. Low entry, high rewards — it's that simple."</>,
    highlight: <>1,000 Points = <span className="font-extrabold">20Rs</span></>,
  },
  {
    step: "04",
    icon: "🏆",
    title: "Win Big Prizes",
    description:
      "Use your points for a chance to win iPhones, Samsung phones, electric scooters, home appliances, and cash prizes — every single day.",
    highlight: "Daily Winners",
  },
];

export default function HowItWorks() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const stepVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
    hover: { y: -6, transition: { duration: 0.3 } },
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="relative py-24 px-6 md:px-14 bg-gray-50 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#55b353] to-transparent opacity-30" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 bg-green-100 text-green-600 rounded-full text-sm font-bold mb-4"
          >
            HOW IT WORKS
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Start Winning in{" "}
            <span className="text-[#55b353]">4 Easy Steps</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Join for free, earn points, and enter daily draws for a chance to
            win amazing prizes
          </p>
        </motion.div>

        {/* Steps Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={stepVariants}
              whileHover="hover"
              className="relative bg-white rounded-2xl p-6 border border-gray-100 shadow-md hover:shadow-xl transition-shadow"
            >
              {/* Connector line (hidden on last) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 -right-3 w-6 h-0.5 bg-green-200 z-10" />
              )}

              {/* Step number badge */}
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-[#55b353] text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg">
                {step.step}
              </div>

              {/* Icon */}
              <div className="text-4xl mb-4 mt-2">{step.icon}</div>

              {/* Highlight pill */}
              <div className="inline-block px-3 py-1 bg-green-50 text-[#55b353] text-xs font-bold rounded-full mb-3 border border-green-200">
                {step.highlight}
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}