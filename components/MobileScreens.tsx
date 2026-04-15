'use client';

import { motion } from 'framer-motion';

const MobileScreens = () => {
  const screens = [
    {
      title: 'Home Screen',
      description: 'Quick access to all draws and prizes',
      content: (
        <div className="h-full flex flex-col bg-gradient-to-b from-[#57b255] to-[#45a045] text-white p-4">
          {/* Status Bar */}
          <div className="flex justify-between items-center text-xs mb-4">
            <span>9:41</span>
            <div className="flex gap-1">
              <div className="w-1 h-1 bg-white rounded-full"></div>
              <div className="w-1 h-1 bg-white rounded-full"></div>
            </div>
          </div>

          {/* Header */}
          <div className="mb-4">
            <p className="text-xs opacity-80">Welcome Back</p>
            <h2 className="text-lg font-bold">Ali Khan</h2>
          </div>

          {/* Next Draw Card */}
          <div className="bg-white/20 backdrop-blur rounded-lg p-3 mb-4">
            <p className="text-xs opacity-80 mb-1">Next Draw In</p>
            <p className="text-2xl font-bold">2h 34m</p>
            <p className="text-xs opacity-80 mt-1">Prize Pool: Rs. 500,000</p>
          </div>

          {/* Recent Draws */}
          <div className="flex-1">
            <p className="text-xs font-semibold mb-2">Recent Draws</p>
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white/10 rounded p-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-medium">Daily Draw #{i}</span>
                    <span className="text-xs text-green-200">+Rs.{i * 50}k</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="flex justify-around mt-4 pt-2 border-t border-white/20">
            <div className="text-center">
              <div className="w-6 h-6 bg-white/30 rounded mx-auto mb-1"></div>
              <p className="text-xs">Home</p>
            </div>
            <div className="text-center">
              <div className="w-6 h-6 bg-white/10 rounded mx-auto mb-1"></div>
              <p className="text-xs opacity-60">Draws</p>
            </div>
            <div className="text-center">
              <div className="w-6 h-6 bg-white/10 rounded mx-auto mb-1"></div>
              <p className="text-xs opacity-60">Wallet</p>
            </div>
            <div className="text-center">
              <div className="w-6 h-6 bg-white/10 rounded mx-auto mb-1"></div>
              <p className="text-xs opacity-60">Profile</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Select Draws',
      description: 'Choose from multiple draws',
      content: (
        <div className="h-full flex flex-col bg-white p-4">
          {/* Status Bar */}
          <div className="flex justify-between items-center text-xs mb-4">
            <span>9:41</span>
            <div className="flex gap-1">
              <div className="w-1 h-1 bg-black rounded-full"></div>
              <div className="w-1 h-1 bg-black rounded-full"></div>
            </div>
          </div>

          {/* Header */}
          <div className="mb-4">
            <h2 className="text-lg font-bold text-[#57b255]">Available Draws</h2>
          </div>

          {/* Draw Cards */}
          <div className="flex-1 space-y-3 overflow-y-auto">
            {[
              { name: 'Lucky Daily', prize: '500K', time: '2h' },
              { name: 'Weekly Super', prize: '2M', time: '5d' },
              { name: 'Monthly Grand', prize: '10M', time: '25d' },
            ].map((draw, i) => (
              <div key={i} className="border-2 border-[#57b255] rounded-lg p-3">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-bold text-sm">{draw.name}</p>
                    <p className="text-xs text-gray-600">Draws every {draw.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[#57b255] font-bold">Rs.{draw.prize}</p>
                    <p className="text-xs text-gray-600">Prize Pool</p>
                  </div>
                </div>
                <button className="w-full bg-[#57b255] text-white text-xs font-semibold py-2 rounded">
                  Enter Draw
                </button>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: 'Winner Status',
      description: 'Track your wins and prizes',
      content: (
        <div className="h-full flex flex-col bg-white p-4">
          {/* Status Bar */}
          <div className="flex justify-between items-center text-xs mb-4">
            <span>9:41</span>
            <div className="flex gap-1">
              <div className="w-1 h-1 bg-black rounded-full"></div>
              <div className="w-1 h-1 bg-black rounded-full"></div>
            </div>
          </div>

          {/* Header */}
          <div className="mb-4">
            <h2 className="text-lg font-bold text-[#57b255]">Your Wins</h2>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="bg-[#f0f0f0] rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-[#57b255]">12</p>
              <p className="text-xs text-gray-600">Total Wins</p>
            </div>
            <div className="bg-[#f0f0f0] rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-[#57b255]">2.4M</p>
              <p className="text-xs text-gray-600">Total Earned</p>
            </div>
          </div>

          {/* Recent Wins */}
          <div className="flex-1">
            <p className="font-semibold text-sm mb-2">Recent Wins</p>
            <div className="space-y-2">
              {[
                { amount: '50,000', date: 'Today' },
                { amount: '100,000', date: 'Yesterday' },
                { amount: '25,000', date: '2 days ago' },
              ].map((win, i) => (
                <div key={i} className="flex justify-between items-center p-2 bg-green-50 rounded border-l-4 border-[#57b255]">
                  <span className="text-xs text-gray-600">{win.date}</span>
                  <span className="font-bold text-[#57b255]">+Rs.{win.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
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
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const phoneVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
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
            Intuitive design, seamless experience. Manage all your draws and wins from your mobile device.
          </p>
        </motion.div>

        {/* Phone Screens Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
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
                className="relative w-full max-w-xs mb-6"
              >
                {/* Phone Border */}
                <div className="bg-black rounded-3xl p-3 shadow-2xl">
                  {/* Screen */}
                  <div className="bg-gray-100 rounded-2xl overflow-hidden h-96 relative">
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
              <h3 className="text-xl font-bold text-gray-900 mb-2">{screen.title}</h3>
              <p className="text-center text-gray-600 text-sm">{screen.description}</p>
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
          <p className="text-gray-600 text-sm mt-4">Available on iOS & Android</p>
        </motion.div>
      </div>
    </section>
  );
};

export default MobileScreens;
