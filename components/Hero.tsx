'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen pt-32 pb-20 px-6 md:px-14 bg-white overflow-hidden"
    >
      {/* Decorative elements */}
      <motion.div
        animate={{ float: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-20 left-10 w-72 h-72 bg-green-100 rounded-full blur-3xl opacity-30"
      />
      <motion.div
        animate={{ float: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, delay: 1 }}
        className="absolute bottom-20 right-10 w-96 h-96 bg-green-50 rounded-full blur-3xl opacity-20"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto relative z-10"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 bg-green-100 border border-green-300 text-green-600 px-4 py-2 rounded-full mb-6"
            >
              <span className="text-xl">✨</span>
              <span className="text-sm font-semibold">Pakistan&apos;s #1 Lucky Draw App</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight"
            >
              Win Big With <span className="text-green-500">Easywin</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-600 mb-8 leading-relaxed"
            >
              Join thousands of lucky winners and participate in daily draws with exciting prizes. Your chance to win is just one tap away.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-10">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition-colors shadow-lg hover:shadow-xl"
              >
                📱 Download iOS
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-gray-300 text-gray-900 font-bold rounded-lg hover:border-green-500 hover:text-green-500 transition-colors"
              >
                🤖 Download Android
              </motion.button>
            </motion.div>

            <motion.div variants={itemVariants} className="flex gap-12">
              <div>
                <div className="text-3xl font-bold text-green-500">50K+</div>
                <div className="text-sm text-gray-600">Active Players</div>
              </div>
              <div className="w-px bg-gray-300" />
              <div>
                <div className="text-3xl font-bold text-green-500">₨10M+</div>
                <div className="text-sm text-gray-600">Prizes Distributed</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Phone Mockup */}
          <motion.div
            variants={itemVariants}
            className="relative flex justify-center items-center"
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative"
            >
              <div className="w-64 h-96 rounded-3xl border-8 border-gray-900 bg-gray-900 overflow-hidden shadow-2xl">
                <div className="w-full h-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-6xl mb-4">🎁</div>
                    <div className="text-2xl font-bold">WIN NOW</div>
                  </div>
                </div>
              </div>

              {/* Floating prize chips */}
              <motion.div
                animate={{ y: [0, -10, 0], x: [0, -5, 0] }}
                transition={{ duration: 3 }}
                className="absolute -top-8 -left-12 bg-white rounded-2xl px-4 py-2 shadow-lg border border-gray-200"
              >
                <div className="text-xs text-gray-600 font-semibold">Prize Draw</div>
                <div className="text-lg font-bold text-green-500">₨50,000</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0], x: [0, 5, 0] }}
                transition={{ duration: 3, delay: 1 }}
                className="absolute -bottom-8 -right-12 bg-white rounded-2xl px-4 py-2 shadow-lg border border-gray-200"
              >
                <div className="text-xs text-gray-600 font-semibold">Today&apos;s Draw</div>
                <div className="text-lg font-bold text-green-500">₨100,000</div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
}
