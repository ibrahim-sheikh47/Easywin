"use client";

import { motion } from "framer-motion";
import {
  FacebookIcon,
  InstagramIcon,
  XIcon,
  MailIcon,
  MapPinIcon,
  UserIcon,
} from "lucide-react";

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

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      const navbarHeight = 80;
      const sectionPosition = section.offsetTop - navbarHeight;
      window.scrollTo({
        top: sectionPosition,
        behavior: "smooth",
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="relative bg-gray-900 text-white"
      id="footer"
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
                onClick={scrollToTop}
                className="flex items-center gap-2 cursor-pointer"
                whileHover={{ scale: 1.05 }}
              >
                <img
                  src="/logo.png"
                  alt="Easywin Logo"
                  className="h-8 w-auto"
                />
              </motion.a>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Pakistan's most trusted lucky draw platform with secure
              transactions and instant payouts.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <motion.button
                  onClick={scrollToTop}
                  whileHover={{ x: 5 }}
                  className="hover:text-[#55b353] transition-colors cursor-pointer"
                >
                  Home
                </motion.button>
              </li>
              <li>
                <motion.button
                  onClick={() => scrollToSection("how-it-works")}
                  whileHover={{ x: 5 }}
                  className="hover:text-[#55b353] transition-colors cursor-pointer"
                >
                  How It Works
                </motion.button>
              </li>
              <li>
                <motion.button
                  onClick={() => scrollToSection("draws")}
                  whileHover={{ x: 5 }}
                  className="hover:text-[#55b353] transition-colors cursor-pointer"
                >
                  Draws
                </motion.button>
              </li>
              <li>
                <motion.button
                  onClick={() => scrollToSection("contact")}
                  whileHover={{ x: 5 }}
                  className="hover:text-[#55b353] transition-colors cursor-pointer"
                >
                  Support
                </motion.button>
              </li>
            </ul>
          </motion.div>

          {/* Policies */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="/privacy">
                  <motion.a
                    whileHover={{ x: 5 }}
                    className="hover:text-[#55b353] transition-colors cursor-pointer block"
                  >
                    Privacy Policy
                  </motion.a>
                </a>
              </li>
              <li>
                <motion.button
                  onClick={() => scrollToSection("terms")}
                  whileHover={{ x: 5 }}
                  className="hover:text-[#55b353] transition-colors cursor-pointer"
                >
                  Terms of Service
                </motion.button>
              </li>
              <li>
                <motion.button
                  onClick={() => scrollToSection("faq")}
                  whileHover={{ x: 5 }}
                  className="hover:text-[#55b353] transition-colors cursor-pointer"
                >
                  FAQ
                </motion.button>
              </li>
              <li>
                <motion.button
                  onClick={() => scrollToSection("contact")}
                  whileHover={{ x: 5 }}
                  className="hover:text-[#55b353] transition-colors cursor-pointer"
                >
                  Contact
                </motion.button>
              </li>
            </ul>
          </motion.div>

          {/* Download */}
          <motion.div variants={itemVariants} id="download">
            <h4 className="font-bold mb-4">Download</h4>
            <div className="space-y-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="w-full px-4 py-2 bg-[#55b353] text-white font-semibold rounded-lg hover:bg-[#55b353] transition-colors text-sm"
                onClick={() => window.open("#", "_blank")}
              >
                iOS App
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="w-full px-4 py-2 bg-gray-700 text-white font-semibold rounded-lg hover:bg-gray-600 transition-colors text-sm"
                onClick={() => window.open("#", "_blank")}
              >
                Android App
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* CEO & Contact Info */}
        <div className="space-y-2 text-gray-400 text-sm">
          <div className="flex items-center gap-2">
            <UserIcon size={14} className="text-[#55b353]" />
            <span className="text-gray-300">CEO: Rizwan Riaz</span>
          </div>
          <div className="flex items-center gap-2 whitespace-nowrap">
            <MapPinIcon size={14} className="text-[#55b353]" />
            <span className="text-gray-300">
              Street No 5, Near MN Online, Sharif Park, Mehmood Booti, Lahore,
              Pakistan
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MailIcon size={14} className="text-[#55b353]" />
            <a
              href="mailto:razijaan4@gmail.com"
              className="text-gray-300 hover:text-[#55b353] transition-colors"
            >
              razijaan4@gmail.com
            </a>
          </div>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="h-px bg-gray-700 my-8"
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
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="hover:text-[#55b353] transition-colors"
            >
              <FacebookIcon size={20} />
            </motion.a>
            <motion.a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="hover:text-[#55b353] transition-colors"
            >
              <XIcon size={20} />
            </motion.a>
            <motion.a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="hover:text-[#55b353] transition-colors"
            >
              <InstagramIcon size={20} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
}
