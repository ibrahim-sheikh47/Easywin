"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Ahmed Hassan",
    prize: "Iphone 17 Pro",
    message:
      "I won big with this! The app is so easy to use and withdrawal was instant. Highly recommended!",
  },
  {
    name: "Fatima Khan",
    prize: "Bike",
    message:
      "Never expected to win but here I am! Easywin is transparent and trustworthy. Great experience!",
  },
  {
    name: "Ali Raza",
    prize: "Iphone 16",
    message:
      "Love the daily draws and amazing odds. Won multiple times already. This is the real deal!",
  },

  {
    name: "Hira Ahmed",
    prize: "Laptop",
    message:
      "Super fast withdrawals and amazing customer support. Best lucky draw app in Pakistan!",
  },
];

export default function Testimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const testimonialVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
    hover: { scale: 1.03, transition: { duration: 0.3 } },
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
            TESTIMONIALS
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Stories From Our <span className="text-[#55b353]">Winners</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Real stories from real people who won amazing prizes
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={testimonialVariants}
              whileHover="hover"
              className="bg-gradient-to-br from-green-50 to-white rounded-xl p-6 border border-green-200 shadow-md hover:shadow-lg transition-shadow"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="text-xl"
                  >
                    ⭐
                  </motion.span>
                ))}
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed text-sm">
                "{testimonial.message}"
              </p>

              {/* User Info */}
              <div className="border-t border-green-200 pt-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="text-3xl">{testimonial.avatar}</div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-[#55b353] font-bold text-sm">
                      Won {testimonial.prize}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
