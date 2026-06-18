
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Envelope from "../components/Envelope";
import catImage from "../assets/images/cat.png";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div
      className="
        min-h-screen
        relative
        overflow-hidden
        flex
        flex-col
        items-center
        justify-center
        px-4
      "
      style={{
        background:
          "linear-gradient(135deg,#f7dde6 0%,#f9edf3 50%,#f2e6f8 100%)",
      }}
    >
      {/* Dotted Background */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(#e8d5e3 1.2px, transparent 1.2px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0 }}
          className="
            mb-6
            px-8
            py-3
            rounded-full
            bg-[#f8f0ea]
            text-[#c07a96]
            tracking-[8px]
            uppercase
            text-sm
            shadow-sm
          "
        >
          ♡ Birthday Surprise
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="
            text-center
            text-[#52386e]
            text-5xl
            md:text-7xl
            leading-tight
            font-bold
          "
          style={{
            fontFamily: "Playfair Display",
          }}
        >
          a little something for
          <br />
          you
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 text-[#e78eb1] text-4xl"
          style={{
            fontFamily: "Dancing Script",
          }}
        >
          happy birthday ♡
        </motion.div>

        <motion.img
          src={catImage}
          alt="cat"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5 }}
          className="w-32 md:w-40 mt-4 mix-blend-multiply"
          style={{
            imageRendering: "pixelated",
          }}
        />

        <div className="mt-20">
          <Envelope onOpen={() => navigate("/birthday")} />
        </div>
      </div>
    </div>
  );
}

