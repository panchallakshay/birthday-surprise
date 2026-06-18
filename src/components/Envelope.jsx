
import { motion } from "framer-motion";
import { useState } from "react";

export default function Envelope({ onOpen }) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;

    setOpened(true);

    setTimeout(() => {
      onOpen();
    }, 2500);
  };

  return (
    <div className="relative w-[420px] h-[280px] md:w-[580px] md:h-[380px]">

      {/* Ground Shadow */}
      <div
        className="
          absolute
          -bottom-10
          left-1/2
          -translate-x-1/2
          w-[72%]
          h-8
          rounded-full
          bg-black/10
          blur-md
        "
      />

      {/* Envelope Body */}
      <div
        className="
          absolute
          inset-0
          rounded-[30px]
          border-[4px]
          border-[#c89d84]
          overflow-hidden
          shadow-[0_15px_40px_rgba(185,120,150,0.25)]
        "
      >
        {/* Bottom */}
        <div className="absolute inset-0 bg-[#f3e6d8]" />

        {/* Left Triangle */}
        <div
          className="absolute inset-0"
          style={{
            background: "#ead5c1",
            clipPath: "polygon(0 0, 50% 50%, 0 100%)",
          }}
        />

        {/* Right Triangle */}
        <div
          className="absolute inset-0"
          style={{
            background: "#ead5c1",
            clipPath: "polygon(100% 0, 50% 50%, 100% 100%)",
          }}
        />
      </div>

      {/* Letter */}
      <motion.div
        animate={{
          y: opened ? -220 : 0,
          scale: opened ? 1.02 : 1,
        }}
        transition={{
          delay: 0.6,
          duration: 1.4,
        }}
        className="
          absolute
          left-1/2
          bottom-10
          -translate-x-1/2
          w-[82%]
          h-[250px]
          bg-white
          rounded-2xl
          shadow-xl
          z-0
        "
      >
        <div className="pt-10 text-center">
          <h3
            className="text-[#c07a96] text-2xl"
            style={{
              fontFamily: "Dancing Script",
            }}
          >
            A Special Letter
          </h3>

          <p className="mt-6 text-[#6c577f]">
            Clicking this letter opens a
            birthday surprise...
          </p>
        </div>
      </motion.div>

      {/* Top Flap */}
      <motion.div
        animate={{
          rotateX: opened ? 180 : 0,
        }}
        transition={{
          duration: 1.2,
        }}
        style={{
          transformOrigin: "top center",
          transformStyle: "preserve-3d",
        }}
        className="
          absolute
          top-0
          left-0
          w-full
          h-[58%]
          z-10
        "
      >
        <div
          className="w-full h-full"
          style={{
            background: "#e8cfb7",
            clipPath: "polygon(0 0,100% 0,50% 100%)",
          }}
        />
      </motion.div>

      {/* Seal */}
      <motion.button
        whileHover={{
          scale: 1.08,
        }}
        whileTap={{
          scale: 0.95,
        }}
        animate={{
          scale: opened ? [1, 1.25, 0] : 1,
          opacity: opened ? 0 : 1,
        }}
        transition={{
          duration: 0.8,
        }}
        onClick={handleOpen}
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
          z-20
          w-20
          h-20
          rounded-full
          bg-[#c95d80]
          border-[5px]
          border-[#a74462]
          text-white
          text-3xl
          shadow-[0_10px_20px_rgba(167,68,98,0.4)]
        "
      >
        ♡
      </motion.button>
    </div>
  );
}

