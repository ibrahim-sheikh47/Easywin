"use client";

import { motion } from "framer-motion";
import { Facebook, FacebookIcon, InstagramIcon, XIcon } from "lucide-react";

export default function Footer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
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
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="relative bg-gray-900 text-white"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-14 py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-8 mb-12"
        >
          {/* Brand */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-2 mb-4 bg-white rounded-lg w-[max-content] px-5">
 <motion.a
        href="#"
        className="flex items-center gap-2"
        whileHover={{ scale: 1.05 }}
      >
        <img src="/logo.png" alt="Easywin Logo" className="h-8 w-auto" />
      </motion.a>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Pakistan's most trusted lucky draw platform with secure
              transactions and instant payouts.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <motion.a
                  href="#"
                  whileHover={{ x: 5 }}
                  className="hover:text-[#55b353] transition-colors"
                >
                  Home
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#"
                  whileHover={{ x: 5 }}
                  className="hover:text-[#55b353] transition-colors"
                >
                  How It Works
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#"
                  whileHover={{ x: 5 }}
                  className="hover:text-[#55b353] transition-colors"
                >
                  Draws
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#"
                  whileHover={{ x: 5 }}
                  className="hover:text-[#55b353] transition-colors"
                >
                  Support
                </motion.a>
              </li>
            </ul>
          </motion.div>

          {/* Policies */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <motion.a
                  href="#"
                  whileHover={{ x: 5 }}
                  className="hover:text-[#55b353] transition-colors"
                >
                  Privacy Policy
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#"
                  whileHover={{ x: 5 }}
                  className="hover:text-[#55b353] transition-colors"
                >
                  Terms of Service
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#"
                  whileHover={{ x: 5 }}
                  className="hover:text-[#55b353] transition-colors"
                >
                  FAQ
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#"
                  whileHover={{ x: 5 }}
                  className="hover:text-[#55b353] transition-colors"
                >
                  Contact
                </motion.a>
              </li>
            </ul>
          </motion.div>

          {/* Download */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4">Download</h4>
            <div className="space-y-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="w-full px-4 py-2 bg-[#55b353] text-white font-semibold rounded-lg hover:bg-[#55b353] transition-colors text-sm"
              >
                iOS App
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="w-full px-4 py-2 bg-gray-700 text-white font-semibold rounded-lg hover:bg-gray-600 transition-colors text-sm"
              >
                Android App
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="h-px bg-gray-700 mb-8"
        />

        {/* Bottom */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm"
        >
          <p>&copy; 2026 Easywin. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <motion.a
              href="#"
              whileHover={{ scale: 1.2 }}
              className="hover:text-[#55b353] transition-colors"
            >
              <FacebookIcon/>
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.2 }}
              className="hover:text-[#55b353] transition-colors"
            >
              <XIcon/>
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.2 }}
              className="hover:text-[#55b353] transition-colors"
            >
              <InstagramIcon/>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
}
