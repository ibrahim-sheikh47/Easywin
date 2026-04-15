'use client';

import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-14 h-20 bg-white/95 backdrop-blur-md border-b border-gray-200"
    >
      <motion.a
        href="#"
        className="flex items-center gap-2"
        whileHover={{ scale: 1.05 }}
      >
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white font-bold text-xl">
          E
        </div>
        <span className="text-2xl font-bold text-gray-900">
          Easy<span className="text-green-500">win</span>
        </span>
      </motion.a>

      <div className="flex items-center gap-8">
        <div className="hidden md:flex gap-8">
          {['Features', 'How It Works', 'Draws', 'Testimonials'].map((item) => (
            <motion.a
              key={item}
              href="#"
              className="text-sm font-medium text-gray-600 hover:text-green-500 transition-colors"
              whileHover={{ y: -2 }}
            >
              {item}
            </motion.a>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-2.5 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors shadow-lg hover:shadow-xl"
        >
          Download App
        </motion.button>
      </div>
    </motion.nav>
  );
}
