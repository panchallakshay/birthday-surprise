import { useNavigate } from "react-router-dom";
import character from "../assets/images/birthday-character.png";

export default function FinalPage() {
const navigate = useNavigate();

return (
<div
className="min-h-screen flex justify-center items-center px-4 py-16 relative overflow-hidden"
style={{
background:
"linear-gradient(135deg,#f3ebfa 0%,#f6effb 50%,#efe8f8 100%)",
}}
>
{/* Dotted Background */}
<div
className="absolute inset-0 opacity-20"
style={{
backgroundImage:
"radial-gradient(#d8bfd8 1.5px, transparent 1.5px)",
backgroundSize: "28px 28px",
}}
/>

```
  <div className="relative w-full max-w-[760px] mx-auto">

    {/* Decorative Flowers */}
    <div className="absolute left-0 top-24 text-5xl">
      🌸
    </div>

    <div className="absolute right-0 top-24 text-5xl">
      🌼
    </div>

    <div className="absolute right-6 bottom-8 text-5xl">
      🌷
    </div>

    {/* Main Card */}
    <div
      className="
        bg-white
        rounded-[45px]
        shadow-2xl
        pt-32
        pb-16
        px-8
        text-center
        border
        border-pink-100
      "
    >
      {/* Profile Image */}
      <div
        className="
          absolute
          left-1/2
          top-0
          -translate-x-1/2
          -translate-y-1/2
        "
      >
        <div
          className="
            w-32
            h-32
            rounded-full
            bg-pink-100
            p-2
            shadow-xl
          "
        >
          <img
            src={character}
            alt="Birthday Character"
            className="
              w-full
              h-full
              object-cover
              rounded-full
            "
          />
        </div>
      </div>

      {/* Heading */}
      <h1
        className="
          text-[#4f3b67]
          text-5xl
          md:text-7xl
        "
        style={{
          fontFamily: "Playfair Display",
        }}
      >
        happy birthday ♡
      </h1>

      {/* Message */}
      <p
        className="
          mt-8
          text-[#7b648a]
          text-xl
          md:text-2xl
          leading-loose
          max-w-[600px]
          mx-auto
        "
      >
        thank you for being you — for the patience,
        the late-night talks, the silly inside jokes.
        i hope today feels as gentle and special
        as you've always made my days feel.
      </p>

      {/* Button */}
      <div className="mt-12">
        <button
          onClick={() => navigate("/letter")}
          className="
            px-14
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
          READ MY LETTER →
        </button>
      </div>
    </div>
  </div>
</div>


);
}
