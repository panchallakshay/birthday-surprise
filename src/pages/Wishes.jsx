import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Wishes() {
const navigate = useNavigate();
const [opened, setOpened] = useState([]);

const wishes = [
{
flower: "🌸",
color: "#fdecef",
title: "THE WAY YOU SHOW UP",
message:
"you remember the small things — the worry from a Tuesday, the random text on a hard day. it always feels like being seen, not just heard. wishing you the same softness back this year.",
},
{
flower: "🌼",
color: "#fdf4e6",
title: "THE LITTLE THINGS",
message:
"it's never the grand moments. it's the tiny laughs, the silly conversations and the comfort of knowing you're there. that's what makes you special.",
},
{
flower: "🌷",
color: "#f4f0ff",
title: "THE YEAR AHEAD",
message:
"may this year be kinder than the last. may every new chapter bring you good food, better naps, and people who love you the way you deserve.",
},
];

const handleOpen = (index) => {
if (!opened.includes(index)) {
setOpened([...opened, index]);
}
};

return (
<div
className="min-h-screen py-16 px-4 relative overflow-hidden"
style={{
background:
"linear-gradient(135deg,#fdebf0 0%,#f8eff5 50%,#f3ecff 100%)",
}}
>
<div
className="absolute inset-0 opacity-20"
style={{
backgroundImage:
"radial-gradient(#d8bfd8 1.5px, transparent 1.5px)",
backgroundSize: "28px 28px",
}}
/>

```
  <div className="relative z-10 w-full max-w-[900px] mx-auto">

    <div className="flex justify-center">
      <div className="px-8 py-3 rounded-full bg-white text-[#c07a96] tracking-[6px] uppercase shadow-sm">
        ♡ Three Wishes
      </div>
    </div>

    <h1
      className="text-center mt-8 text-[#4f3b67] text-5xl md:text-7xl leading-none"
      style={{
        fontFamily: "Playfair Display",
      }}
    >
      a tiny bouquet of
      <br />
      birthday wishes
    </h1>

    <p className="text-center mt-5 text-[#7b648a] text-xl">
      pick each flower — there's a little wish inside ♡
    </p>

    <div className="mt-16 space-y-10">

      {wishes.map((wish, index) => (
        <div
          key={index}
          className="
            rounded-[45px]
            overflow-hidden
            shadow-lg
            border
            border-pink-100
          "
        >
          {!opened.includes(index) ? (
            <button
              onClick={() => handleOpen(index)}
              className="
                w-full
                h-[420px]
                flex
                flex-col
                items-center
                justify-center
                hover:scale-[1.01]
                transition
              "
              style={{
                background: wish.color,
              }}
            >
              <div className="text-8xl">
                {wish.flower}
              </div>

              <div className="mt-6 text-[#b87c94] tracking-[8px] text-2xl uppercase">
                Pick Me
              </div>
            </button>
          ) : (
            <div
              className="p-12 text-center"
              style={{
                background: wish.color,
              }}
            >
              <div className="text-6xl mb-5">
                {wish.flower}
              </div>

              <h3 className="text-[#b68763] tracking-[8px] uppercase text-lg">
                ✿ {wish.title} ✿
              </h3>

              <p
                className="mt-8 text-[#4f3b67] text-2xl leading-loose"
                style={{
                  fontFamily: "Dancing Script",
                }}
              >
                {wish.message}
              </p>
            </div>
          )}
        </div>
      ))}

    </div>

    <div className="mt-20 flex justify-center">
      <div className="relative">
        <div
          className="
            w-[280px]
            h-[180px]
            bg-[#eadcc2]
            border-[5px]
            border-[#aa8656]
          "
          style={{
            clipPath:
              "polygon(8% 0%,92% 0%,84% 60%,84% 82%,76% 100%,24% 100%,16% 82%,16% 60%)",
            borderRadius: "25px",
          }}
        />

        <div
          className="
            absolute
            left-14
            top-16
            w-8
            h-16
            bg-white/40
            rounded-full
          "
        />
      </div>
    </div>

    <div className="flex justify-center gap-4 mt-10">
      <div className="w-5 h-5 rounded-full bg-pink-300" />
      <div className="w-5 h-5 rounded-full bg-pink-100" />
      <div className="w-5 h-5 rounded-full bg-pink-100" />
    </div>

    <div className="flex justify-center mt-10">
      <button
        onClick={() => navigate("/final")}
        className="
          px-14
          py-4
          rounded-full
          bg-gradient-to-r
          from-pink-300
          to-pink-200
          text-white
          text-xl
          font-semibold
          shadow-xl
          hover:scale-105
          transition
        "
      >
        NEXT →
      </button>
    </div>

  </div>
</div>


);
}
