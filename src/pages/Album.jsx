import { useState } from "react";
import { useNavigate } from "react-router-dom";
import memory1 from "../assets/images/memory1.png";
import memory2 from "../assets/images/memory2.png";
import memory3 from "../assets/images/memory3.png";

const memories = [
  {
    image: memory1,
    text: "the way you smile in every photo — i hope you know it lights up the room.",
  },
  {
    image: memory2,
    text: "ordinary days with you have always been my favourite ones.",
  },
  {
    image: memory3,
    text: "thank you for showing up — for everything, every time.",
  },
];

export default function Album() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => (prev + 1) % memories.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + memories.length) % memories.length);
  };

  return (
    <div
      className="min-h-screen flex justify-center items-center px-4 py-12"
      style={{
        background:
          "linear-gradient(135deg,#f9e4eb 0%,#f8eff5 50%,#f2e7f8 100%)",
      }}
    >
      <div className="w-full max-w-[760px]">

        {/* Card */}
        <div className="relative bg-white rounded-[45px] p-6 md:p-8 shadow-xl border border-pink-100">

          {/* Decorative Background */}
          <div className="absolute inset-0 opacity-20 rounded-[45px]"
            style={{
              backgroundImage:
                "radial-gradient(#e7cde0 1.5px, transparent 1.5px)",
              backgroundSize: "28px 28px",
            }}
          />

          {/* Flower Decorations */}
          <div className="absolute top-8 left-6 text-4xl">🌸</div>
          <div className="absolute bottom-6 right-6 text-4xl">🌼</div>

          {/* Tape */}
          <div
            className="
              absolute
              top-0
              left-1/2
              -translate-x-1/2
              -translate-y-1/2
              w-40
              h-10
              bg-pink-100
              rounded-md
              opacity-80
              rotate-[-2deg]
              shadow-sm
            "
          />

          {/* Photo Area */}
          <div className="relative z-10">

            <img
              src={memories[index].image}
              alt=""
              className="
                w-full
                h-[520px]
                object-cover
                rounded-[30px]
                bg-[#faf7fa]
              "
            />

            {/* Left Arrow */}
            <button
              onClick={prev}
              className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                w-16
                h-16
                rounded-full
                bg-white
                border
                border-pink-100
                shadow-md
                text-pink-400
                text-2xl
                hover:scale-105
                transition
              "
            >
              ←
            </button>

            {/* Right Arrow */}
            <button
              onClick={next}
              className="
                absolute
                right-4
                top-1/2
                -translate-y-1/2
                w-16
                h-16
                rounded-full
                bg-white
                border
                border-pink-100
                shadow-md
                text-pink-400
                text-2xl
                hover:scale-105
                transition
              "
            >
              →
            </button>
          </div>

          {/* Memory Counter */}
          <div className="relative z-10 text-center mt-8">
            <p className="tracking-[8px] uppercase text-pink-400 text-lg">
              Memory {index + 1} / {memories.length}
            </p>
          </div>

          {/* Quote */}
          <p
            className="
              relative
              z-10
              text-center
              mt-6
              text-[#4f3b67]
              text-2xl
              md:text-4xl
              leading-relaxed
              px-4
            "
            style={{
              fontFamily: "Dancing Script",
            }}
          >
            {memories[index].text}
          </p>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-4 mt-8">
          {memories.map((_, i) => (
            <div
              key={i}
              className={`
                w-5
                h-5
                rounded-full
                transition-all
                ${
                  i === index
                    ? "bg-pink-400 scale-110"
                    : "bg-pink-100"
                }
              `}
            />
          ))}
        </div>

        {/* Pick Wish Button */}
        <div className="flex justify-center mt-10">
          <button
  onClick={() => navigate("/wishes")}
  className="
    px-16
    py-5
    rounded-full
    bg-gradient-to-r
    from-pink-300
    to-pink-200
    text-white
    text-xl
    font-bold
    shadow-xl
    hover:scale-105
    transition
  "
>
  PICK A WISH →
</button>
        </div>
      </div>
    </div>
  );
}