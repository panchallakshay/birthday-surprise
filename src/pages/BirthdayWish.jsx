import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import character from "../assets/images/birthday-character.png";
import song from "../assets/music/song.mp3";

export default function BirthdayWish() {
  const audioRef = useRef(null);

  const navigate = useNavigate();
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = 0.6;

    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => {});

    const updateProgress = () => {
      if (!audio.duration) return;

      setCurrentTime(audio.currentTime);
      setDuration(audio.duration);

      setProgress(
        (audio.currentTime / audio.duration) * 100
      );
    };

    audio.addEventListener("timeupdate", updateProgress);

    return () => {
      audio.removeEventListener(
        "timeupdate",
        updateProgress
      );
    };
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play();
      setPlaying(true);
    }
  };

  const formatTime = (time) => {
    if (!time) return "0:00";

    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);

    return `${mins}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div
      className="
        min-h-screen
        w-full
        flex
        justify-center
        items-start
        py-12
        px-4
      "
      style={{
        background:
          "linear-gradient(135deg,#f9e4eb 0%,#f8eff5 50%,#f2e7f8 100%)",
      }}
    >
      <audio
        ref={audioRef}
        src={song}
        loop
      />

      <div
        className="
          w-full
          max-w-[760px]
          bg-white
          rounded-[45px]
          shadow-sm
          p-8
          md:p-12
          relative
          overflow-hidden
        "
      >
        {/* Flowers */}

        <div className="absolute top-8 left-8 text-3xl opacity-60">
          🌷
        </div>

        <div className="absolute top-10 right-8 text-3xl opacity-60">
          🌷
        </div>

        <div className="absolute bottom-10 left-8 text-3xl opacity-60">
          🌷
        </div>

        <div className="absolute bottom-10 right-8 text-3xl opacity-60">
          🌷
        </div>

        {/* Badge */}

        <div className="flex justify-center">
          <div className="px-8 py-3 rounded-full bg-[#f8f0ea] text-[#c07a96] tracking-[6px] uppercase text-sm">
            ♡ A Little Birthday Wish ♡
          </div>
        </div>

        {/* Character */}

        <div className="flex justify-center mt-10">
          <img
            src={character}
            alt="Birthday Character"
            className="w-52 md:w-64"
          />
        </div>

        {/* Heading */}

        <h1
          className="
            text-center
            mt-6
            text-[#4f3b67]
            text-5xl
            md:text-7xl
          "
          style={{
            fontFamily: "Playfair Display",
          }}
        >
          Happy Birthday
        </h1>

        {/* Divider */}

        <div className="flex items-center justify-center gap-4 mt-6">
          <div className="w-24 h-[2px] bg-pink-200" />
          <span className="text-pink-300">🌷</span>
          <div className="w-24 h-[2px] bg-pink-200" />
        </div>

        {/* Message */}

        <p className="text-center mt-8 text-[#7b648a] text-xl md:text-2xl leading-loose">
          Today is all about you. Every smile, every memory,
          every laugh we've shared, and every little moment
          together means more to me than words can say.
          I hope your day is filled with happiness,
          warmth, love, and everything that makes you smile.
        </p>

        {/* Music Card */}

        <div className="mt-20 bg-[#fbf8fb] rounded-3xl p-10 shadow-sm">

          <div className="flex items-center gap-5">

            {/* CSS Album Cover */}

            <div
              className="
                w-28
                h-28
                rounded-full
                bg-gradient-to-br
                from-pink-50
                to-white
                border-4
                border-pink-100
                shadow-md
                flex
                flex-col
                items-center
                justify-center
                shrink-0
              "
            >
              <div
                className="text-center text-xs"
                style={{
                  fontFamily: "Dancing Script",
                }}
              >
                Happy
                <br />
                Birthday
              </div>

              <div className="mt-2 text-pink-300">
                🌷🌷🌷
              </div>
            </div>

            {/* Song Area */}

            <div className="flex-1">

              <h3
                className="text-3xl text-[#4f3b67]"
                style={{
                  fontFamily: "Playfair Display",
                }}
              >
                A Song For You
              </h3>

              <p className="tracking-[4px] text-[#c07a96] mt-1">
                WITH LOVE
              </p>

              {/* Progress */}

              <div className="mt-4 h-2 bg-pink-100 rounded-full overflow-hidden">

                <div
                  className="h-full bg-pink-300 rounded-full transition-all"
                  style={{
                    width: `${progress}%`,
                  }}
                />
              </div>

              {/* Time */}

              <div className="flex justify-between mt-2 text-sm text-[#7b648a]">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Play Button */}

            <button
              onClick={toggleMusic}
              className="
                w-16
                h-16
                rounded-full
                bg-pink-300
                text-white
                text-2xl
                shadow-md
                hover:scale-105
                transition
                shrink-0
              "
            >
              {playing ? "❚❚" : "▶"}
            </button>
          </div>
        </div>

        {/* Note */}

        <div className="mt-10 text-center">
          <p
            className="text-[#c07a96] text-3xl"
            style={{
              fontFamily: "Dancing Script",
            }}
          >
            Made with love, just for you ♡
          </p>
        </div>

        {/* Album Button */}

        <div className="mt-8 flex justify-center">
          <button
            onClick={() => navigate("/album")}
            className="
              px-12
              py-4
              rounded-full
              bg-pink-300
              text-white
              font-semibold 
              shadow-lg
              hover:scale-105
              transition-all
              duration-300
            "
         >
            See Our Album →
          </button>
        </div>
      </div>
    </div>
  );
}