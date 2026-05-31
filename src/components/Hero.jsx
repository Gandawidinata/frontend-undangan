import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { Sparkles, Link } from "lucide-react";

export default function Hero({
  mempelai,
  tamu,
}){
  const { scrollY } = useScroll();
  const [focus, setFocus] = useState("pria");

  const camera = {
    scale: useTransform(scrollY, [0, 400], [1.2, 1]),
    y: useTransform(scrollY, [0, 400], [0, -30]),
  };

  useEffect(() => {
    const timeline = [
      { focus: "pria", t: 0 },
      { focus: "wanita", t: 2500 },
      { focus: "tamu", t: 5000 },
    ];

    const timers = timeline.map((f) =>
      setTimeout(() => setFocus(f.focus), f.t)
    );

    return () => timers.forEach(clearTimeout);
  }, []);

  const fx = (key) => ({
    scale: focus === key ? 1 : 0.9,
    opacity: focus === key ? 1 : 0.75,
    filter: focus === key ? "blur(0px)" : "blur(2px)",
    transition: "all 1.2s ease",
  });

  return (
    <section className="relative w-screen h-screen overflow-hidden flex items-center justify-center bg-black">

      {/* 🌌 FULL BACKGROUND FIX */}
      <motion.div
        style={{ scale: camera.scale, y: camera.y }}
        className="absolute inset-0 w-full h-full"
      >
        <img
          src="/bg-batik1.png"
          className="w-full h-full object-cover object-center scale-110"
        />
      </motion.div>

      {/* 🌑 SOFT DARK OVERLAY (lebih ringan biar text kebaca) */}
      <div className="absolute inset-0 bg-black/50" />

      {/* ✨ GOLD INTERSTELLAR GLOW */}
      <motion.div
        animate={{ opacity: [0.08, 0.18, 0.08] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute w-[900px] h-[900px] bg-[#C9A24A] blur-[200px] rounded-full"
      />

      {/* 🎬 CONTENT */}
      <div className="relative z-10 text-center px-6">

        <p className="tracking-[0.5em] text-[#C9A24A] uppercase text-xs mb-6">
          Pawiwahan Adat Jawi
        </p>

        {/* PRIA */}
        {/* 🎭 PRIA CARD MINI */}
<motion.div
  animate={{
    scale: focus === "pria" ? 1 : 0.92,
    opacity: focus === "pria" ? 1 : 0.5,
  }}
  className="flex flex-col items-center"
>
  <img
    src={
      mempelai?.foto_pria
        ? `http://localhost:8000/storage/${mempelai.foto_pria}`
        : "/default-male.jpg"
    }
    className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border border-[#C9A24A]/50 shadow-lg"
  />

  <h2 className="mt-3 text-white text-2xl md:text-3xl font-serif tracking-wide">
    {mempelai?.nama_pria}
  </h2>

 <a
    href="https://instagram.com/widinata08"
    target="_blank"
    className="text-sm text-gray-400 flex items-center gap-2 hover:text-[#C9A24A] transition"
  >
    <svg
      className="w-4 h-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r="1" />
    </svg>
    @widinata08
  </a>
</motion.div>

        {/* 💍 AMPERSAND */}
<motion.div className="text-[#C9A24A] text-3xl my-6">
  &
</motion.div>

        {/* WANITA */}
        {/* 🎭 WANITA CARD MINI */}
<motion.div
  animate={{
    scale: focus === "wanita" ? 1 : 0.92,
    opacity: focus === "wanita" ? 1 : 0.5,
  }}
  className="flex flex-col items-center"
>
  <img
    src={
      mempelai?.foto_wanita
        ? `http://localhost:8000/storage/${mempelai.foto_wanita}`
        : "/default-female.jpg"
    }
    className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border border-[#C9A24A]/50 shadow-lg"
  />

  <h2 className="mt-7 text-white text-2xl md:text-3xl font-serif tracking-wide">
    {mempelai?.nama_wanita}
  </h2>

  <a
    
    href="https://instagram.com/gg_reni"
    target="_blank"
    className="text-sm text-gray-400 flex items-center gap-2 hover:text-[#C9A24A] transition"
  >
    <svg
      className="w-4 h-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r="1" />
    </svg>
    @gg_reni
  </a>
</motion.div>

        {/* TAMU — FIX VISIBILITY */}
        <motion.div
          animate={{
            scale: focus === "tamu" ? 1.05 : 1,
            opacity: focus === "tamu" ? 1 : 0.8,
          }}
          className="mt-12 inline-flex items-center gap-3 px-10 py-4 rounded-full border border-[#C9A24A]/40 bg-black/60 backdrop-blur-xl"
        >
          <Sparkles className="w-4 h-4 text-[#C9A24A] animate-pulse" />

          <span className="text-[#C9A24A] tracking-[0.3em] uppercase text-sm font-semibold">
  {tamu || "Tamu Undangan"}
</span>

          <Sparkles className="w-4 h-4 text-[#C9A24A] animate-pulse" />
        </motion.div>

      </div>
    </section>
  );
}