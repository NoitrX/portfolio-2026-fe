import React from "react";
import { motion } from "motion/react";

const ScrollingBanner = () => {
  const TextContent = () => (
    <div className="flex items-center gap-10 px-5">
      <span className="text-3xl md:text-5xl font-bold text-black tracking-tight whitespace-nowrap">
        © Naufhal Zakwan
      </span>
      <span className="text-3xl md:text-5xl font-bold text-transparent [-webkit-text-stroke:1px_black] md:[-webkit-text-stroke:2px_black] tracking-tight whitespace-nowrap">
        Fullstack Developer
      </span>
      <span className="text-3xl md:text-5xl font-bold text-black tracking-tight whitespace-nowrap">
        2026 portfolio
      </span>
    </div>
  );
  return (
    <div className="relative flex h-[40vh] min-h-[300px] w-full items-center justify-center overflow-hidden bg-black">
      <div className="absolute left-1/2 w-[110vw] -translate-x-1/2 rotate-3 bg-white py-4 md:py-6 shadow-xl">
        <motion.div
          className="flex w-max"
          initial={{ x: "-50%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        >
          <TextContent />
          <TextContent />
          <TextContent />
          <TextContent />
        </motion.div>
      </div>
      <div className="absolute left-1/2 w-[110vw] -translate-x-1/2 -rotate-2 bg-[#ccff00] py-4 md:py-6 shadow-2xl">
        <motion.div
          className="flex w-max"
          initial={{ x: "0%" }}
          animate={{ x: "-50%" }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        >
          <TextContent />
          <TextContent />
          <TextContent />
          <TextContent />
        </motion.div>
      </div>
    </div>
  );
};

export default ScrollingBanner;
