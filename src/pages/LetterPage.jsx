import { useNavigate } from "react-router-dom";
import character from "../assets/images/birthday-character.png";

export default function LetterPage() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen py-16 px-4 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg,#fdebf0 0%,#f8eff5 50%,#f3ecff 100%)",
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

      <div className="relative z-10 w-full max-w-[760px] mx-auto flex flex-col items-center">

        {/* Badge */}
        <div className="flex justify-center">
          <div className="px-10 py-3 rounded-full bg-white text-[#c07a96] tracking-[8px] uppercase shadow-sm">
            ♡ A Birthday Letter
          </div>
        </div>

        {/* Letter Card */}
        <div
          className="
            mt-10
            bg-[#f9f4ec]
            rounded-[45px]
            overflow-hidden
            border
            border-[#ead9c7]
            shadow-xl
          "
        >
          {/* Notebook Lines */}
          <div
            className="p-10 md:p-14"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, transparent 0px, transparent 71px, rgba(150,150,150,0.12) 72px)",
            }}
          >
            {/* Avatar */}
            <div className="flex justify-center -mt-20">
              <div
                className="
                  w-52
                  h-52
                  rounded-full
                  bg-white
                  p-4
                  shadow-xl
                  border-[8px]
                  border-[#ead9ec]
                "
              >
                <img
                  src={character}
                  alt="Birthday Character"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>

            {/* Subtitle */}
            <p className="text-center mt-8 text-[#c07a96] tracking-[8px] uppercase text-lg">
              ✿ A Letter, Just For You ✿
            </p>

            {/* Title */}
            <h1
              className="
                text-center
                mt-6
                text-[#4f3b67]
                text-4xl
                md:text-5xl
              "
              style={{
                fontFamily: "Dancing Script",
              }}
            >
              Dearest birthday human,
            </h1>

            {/* Divider */}
            <div className="flex items-center justify-center gap-4 mt-10">
              <span className="text-pink-400 text-2xl">🌸</span>

              <div className="w-96 border-t-4 border-dashed border-purple-200" />

              <span className="text-pink-400 text-2xl">🌸</span>
            </div>

            {/* Letter */}
            <div className="mt-12 text-[#5f4d74] text-lg md:text-2xl leading-loose">

              <p>
                there's no card big enough for everything i'd like
                to say, so i made you a little garden — with a
                song, our pictures, and a few of my favourite
                wishes for the year ahead.
              </p>

              <p className="mt-10">
                thank you for the small and unseen things —
                the way you check in, the way you remember,
                the way you somehow make ordinary days feel
                softer.
              </p>

              <p className="mt-10">
                i hope today you feel celebrated. i hope you eat
                something delicious that you didn't have to make,
                and someone tells you you're loved (you are).
              </p>

              <p className="mt-10">
                most of all, i hope this year ahead feels —
                for one whole trip around the sun — exactly
                the way you've always made me feel:
              </p>

              <p className="mt-10 text-center text-4xl md:text-5xl font-semibold">
                completely, completely loved.
              </p>

            </div>

            {/* Bottom Divider */}
            <div className="flex items-center justify-center gap-4 mt-16">
              <span className="text-pink-500 text-4xl">💗</span>

              <div className="w-96 border-t-4 border-dashed border-purple-200" />
            </div>

            {/* Signature */}
            <div className="mt-12 text-center">

              <p
                className="text-[#4f3b67] text-5xl"
                style={{
                  fontFamily: "Dancing Script",
                }}
              >
                with all my love,
              </p>

              <p className="mt-6 tracking-[8px] uppercase text-[#c07a96] text-2xl">
                — YOUR FRIEND
              </p>

            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12">

          <p className="tracking-[8px] uppercase text-[#c07a96] text-xl">
            WITH LOVE · YOUR FRIEND
          </p>

          <button
            onClick={() => navigate("/")}
            className="
              mt-8
              px-16
              py-5
              rounded-full
              border-4
              border-dashed
              border-pink-200
              bg-white
              text-[#c07a96]
              text-2xl
              font-bold
              hover:scale-105
              transition
            "
          >
            ↻ START AGAIN
          </button>

        </div>
      </div>
    </div>
  );
}