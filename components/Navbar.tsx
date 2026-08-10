"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const pathname = usePathname();

  // Check if we're on the privacy page
  const isPrivacyPage = pathname === "/privacy";

  const navItems = [
    { name: "About us", id: "about" },
    { name: "Features", id: "features" },
    { name: "How It Works", id: "how-it-works" },
    { name: "Testimonials", id: "testimonials" },
  ];

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      const navbarHeight = 80;
      const sectionPosition = section.offsetTop - navbarHeight;
      window.scrollTo({
        top: sectionPosition,
        behavior: "smooth",
      });
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (isOpen) setIsOpen(false);
    };

    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      window.addEventListener("scroll", handleScroll);
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-14 h-20 bg-white/95 backdrop-blur-md border-b border-gray-200"
    >
      <motion.a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="flex items-center gap-2 cursor-pointer"
        whileHover={{ scale: 1.05 }}
      >
        <img src="/logo.png" alt="Easywin Logo" className="h-8 w-auto" />
      </motion.a>

      <div className="flex items-center gap-8">
        <div className="hidden md:flex gap-8">
          {/* Only show nav items if NOT on privacy page */}
          {!isPrivacyPage && (
            <>
              {navItems.map((item) => (
                <motion.button
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm font-medium text-gray-600 hover:text-[#55b353] transition-colors cursor-pointer"
                  whileHover={{ y: -2 }}
                >
                  {item.name}
                </motion.button>
              ))}
            </>
          )}
        </div>

        {/* Only show Download button if NOT on privacy page */}
        {!isPrivacyPage && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:block px-6 py-2.5 bg-[#55b353] text-white font-semibold rounded-lg shadow-lg hover:bg-[#4a9e48] transition-colors"
            onClick={() => scrollToSection("download")}
          >
            Download App
          </motion.button>
        )}
        {isPrivacyPage && (
          <motion.div
            className="md:flex hidden flex-col sm:flex-row gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 bg-[#55b353] text-white font-bold rounded-lg hover:bg-[#55b353] transition-colors shadow-lg hover:shadow-xl cursor-pointer"
            >
              Download iOS
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 border-2 border-gray-300 text-gray-900 font-bold rounded-lg hover:border-[#55b353] hover:text-[#55b353] transition-colors cursor-pointer"
            >
              Download Android
            </motion.button>
          </motion.div>
        )}
        <div className="md:hidden">
          <button
            className="p-2 text-gray-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-20 left-0 right-0 bg-white border-b border-gray-200 overflow-hidden md:hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              <>
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.id)}
                    className="text-lg font-medium text-gray-600 hover:text-[#55b353] text-left"
                  >
                    {item.name}
                  </button>
                ))}
                <button
                  onClick={() => scrollToSection("download")}
                  className="w-full py-3 bg-[#55b353] text-white font-bold rounded-lg mt-2 hover:bg-[#4a9e48] transition-colors"
                >
                  Download App
                </button>
              </>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
