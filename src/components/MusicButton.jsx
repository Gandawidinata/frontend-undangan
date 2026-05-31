import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function MusicButton({ music, setMusic }) {
  const audioRef = useRef(null);
  const fadeRef = useRef(null);

  const fadeIn = (audio) => {
    let v = 0;
    audio.volume = 0;

    clearInterval(fadeRef.current);

    fadeRef.current = setInterval(() => {
      if (v < 0.4) {
        v += 0.02;
        audio.volume = v;
      } else {
        clearInterval(fadeRef.current);
      }
    }, 60);
  };

  const fadeOut = (audio) => {
    let v = audio.volume;

    clearInterval(fadeRef.current);

    fadeRef.current = setInterval(() => {
      if (v > 0.02) {
        v -= 0.02;
        audio.volume = v;
      } else {
        clearInterval(fadeRef.current);
        audio.pause();
      }
    }, 60);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (music) {
      audio.play()
        .then(() => fadeIn(audio))
        .catch(() => setMusic(false));
    } else {
      fadeOut(audio);
    }

    return () => clearInterval(fadeRef.current);
  }, [music]);

  return (
    <>
      <audio ref={audioRef} src="/GONG.mp3" loop />

      {/* 🎬 IMAX PROJECTOR CONTROL */}
      <motion.div
        onClick={() => setMusic((p) => !p)}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-5 right-5 z-50 w-20 h-20 cursor-pointer flex items-center justify-center"
      >
        {/* 🌌 OUTER PROJECTOR RING */}
        <motion.div
          animate={{
            rotate: music ? 360 : 0,
            boxShadow: music
              ? "0 0 35px rgba(201,162,74,0.9)"
              : "0 0 10px rgba(201,162,74,0.2)",
          }}
          transition={{
            repeat: music ? Infinity : 0,
            duration: 4,
            ease: "linear",
          }}
          className="
            absolute inset-0
            rounded-full
            border border-[#C9A24A]/50
            bg-black/60
            backdrop-blur-xl
          "
        />

        {/* 🎞 PROJECTOR CORE */}
        <motion.div
          animate={{
            rotate: music ? -360 : 0,
            scale: music ? [1, 1.05, 1] : 1,
          }}
          transition={{
            rotate: { repeat: Infinity, duration: 2.5, ease: "linear" },
            scale: { repeat: Infinity, duration: 1.5 },
          }}
          className="
            w-12 h-12 rounded-full
            bg-gradient-to-br from-[#C9A24A] via-black to-[#C9A24A]
            border border-[#C9A24A]/60
            relative
            flex items-center justify-center
          "
        >
          {/* 🎯 CORE LENS */}
          <div className="w-3 h-3 rounded-full bg-[#C9A24A] shadow-[0_0_15px_rgba(201,162,74,0.8)]" />
        </motion.div>

        {/* 🔊 SOUND WAVES (ONLY WHEN ON) */}
        {music && (
          <>
            <motion.div
              className="absolute w-20 h-20 rounded-full border border-[#C9A24A]/40"
              animate={{ scale: [1, 1.8], opacity: [0.5, 0] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
            />

            <motion.div
              className="absolute w-20 h-20 rounded-full border border-[#C9A24A]/30"
              animate={{ scale: [1, 2.2], opacity: [0.4, 0] }}
              transition={{ repeat: Infinity, duration: 2.2 }}
            />
          </>
        )}
      </motion.div>
    </>
  );
}