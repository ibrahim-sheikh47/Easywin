"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: "🛡️",
    title: "Secure & Scam-Free",
    description:
      "Your money and data are fully protected. Every draw is verified and publicly announced — zero hidden tricks.",
  },
  {
    icon: "💸",
    title: "Only 20Rs to Enter",
    description:
      <>"The lowest barrier to win big. Buy 1,000 points for just <span className="font-bold text-black">20Rs</span> and enter high-value daily draws instantly."</>,
  },
  {
    icon: "💰",
    title: "Real, Guaranteed Prizes",
    description:
      "Winners receive genuine prizes — iPhones, Samsung phones, scooties, appliances — delivered directly.",
  },
  {
    icon: "📱",
    title: "Super Easy to Use",
    description:
      "Designed for everyone, even non-tech users. Download, register, and start winning in under 2 minutes.",
  },
  {
    icon: "🎯",
    title: "New Draws Every Day",
    description:
      "Fresh lucky draws launch daily. Miss today? Tomorrow is a brand new chance with brand new prizes.",
  },
  {
    icon: "🌟",
    title: "24/7 Support",
    description:
      "Our dedicated support team is always available to help you with any questions or issues, any time of day.",
  },
];

export default function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const featureVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
    hover: { y: -8, transition: { duration: 0.3 } },
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="relative px-6 md:px-14 bg-gray-50"
    >
      <div className="max-w-6xl mx-auto">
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
            FEATURES
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-[#55b353]">Easywin</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            The safest, most affordable, and most exciting lucky draw platform
            in Pakistan
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={featureVariants}
              whileHover="hover"
              className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow border border-gray-100"
            >
              <motion.div
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ duration: 0.3 }}
                className="text-4xl mb-4"
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}