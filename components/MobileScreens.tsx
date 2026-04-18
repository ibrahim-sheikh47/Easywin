"use client";

import { motion } from "framer-motion";

const MobileScreens = () => {
  const screens = [
    {
      title: "Home Screen",
      description: "Quick access to all draws and prizes",
      content: (
        <>
          <img src="/Home.png" alt="Home Screen" />
        </>
      ),
    },
    {
      title: "Select Draws",
      description: "Choose from multiple draws",
      content: (
        <>
          <img className="object-contain" src="/Wallet.png" alt="Wallet Screen" />
        </>
      ),
    },
    {
      title: "Winner Status",
      description: "Track your wins and prizes",
      content: (
        <>
          <img className="object-cover" src="/Winner.png" alt="Winner Screen" />
        </>
      ),
    },
  ];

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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const phoneVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
    hover: {
      y: -10,
      transition: { duration: 0.3 },
    },
  };

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Explore the <span className="text-[#57b255]">Easywin App</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Intuitive design, seamless experience. Manage all your draws and
            wins from your mobile device.
          </p>
        </motion.div>

        {/* Phone Screens Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
        >
          {screens.map((screen, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover="hover"
              className="flex flex-col items-center"
            >
              {/* Phone Frame */}
              <motion.div
                variants={phoneVariants}
                className="relative w-full  max-w-xs mb-6"
              >
                {/* Phone Border */}
                <div className="bg-black rounded-3xl h-180 p-3 shadow-2xl">
                  {/* Screen */}
                  <div className="bg-gray-100 rounded-2xl overflow-hidden h-174 relative">
                    {/* Notch */}
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-3xl z-10"></div>

                    {/* Content */}
                    <div className="h-full w-full overflow-hidden">
                      {screen.content}
                    </div>
                  </div>
                </div>

                {/* Glow effect */}
                <div className="absolute -inset-4 bg-gradient-to-r from-[#57b255] to-[#45a045] rounded-3xl opacity-20 blur-xl -z-10"></div>
              </motion.div>

              {/* Text below phone */}
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {screen.title}
              </h3>
              <p className="text-center text-gray-600 text-sm">
                {screen.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <button className="inline-flex items-center justify-center bg-[#57b255] text-white font-bold py-3 px-8 rounded-lg hover:bg-[#45a045] transition-colors duration-300 shadow-lg">
            Download App Now
          </button>
          <p className="text-gray-600 text-sm mt-4">
            Available on iOS & Android
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default MobileScreens;
