'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    icon: '📥',
    title: 'Download App',
    description: 'Get the Easywin app from App Store or Google Play in seconds',
  },
  {
    number: '02',
    icon: '🎫',
    title: 'Buy Tickets',
    description: 'Choose your lucky numbers and purchase draw tickets easily',
  },
  {
    number: '03',
    icon: '🎉',
    title: 'Wait for Draw',
    description: 'Watch live draws daily and see if you are the lucky winner',
  },
];

export default function HowItWorks() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
    hover: { y: -10, transition: { duration: 0.3 } },
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="relative py-24 px-6 md:px-14 bg-white"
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
            SIMPLE PROCESS
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How It <span className="text-green-500">Works</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Join the millions enjoying the easiest way to play lucky draws
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mb-12"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover="hover"
              className="relative group"
            >
              <div className="bg-gradient-to-br from-green-50 to-white border-2 border-green-200 rounded-2xl p-8 h-full shadow-lg hover:shadow-xl transition-shadow">
                {/* Step number background */}
                <div className="absolute top-4 right-6 text-6xl font-bold text-green-100 opacity-50">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="text-5xl mb-6 relative z-10">{step.icon}</div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3 relative z-10">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed relative z-10">
                  {step.description}
                </p>

                {/* Connector arrow */}
                {index < steps.length - 1 && (
                  <motion.div
                    animate={{ x: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="hidden md:flex absolute -right-12 top-1/2 transform -translate-y-1/2 text-3xl text-green-400"
                  >
                    →
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <p className="text-gray-600 mb-6">Ready to start winning?</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition-colors shadow-lg"
          >
            Download Easywin Now
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
}
