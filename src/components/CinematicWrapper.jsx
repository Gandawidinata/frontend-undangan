import { motion } from "framer-motion";

export default function CinematicWrapper({ children }) {
  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">

      {/* 🌑 DARK CINEMATIC BASE */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0b0b0b] to-black" />

      {/* ✨ GOLD LIGHT GLOW (luxury feel) */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#C9A24A] blur-[180px] opacity-20 rounded-full" />

      {/* 🌫️ FOG EFFECT LAYER */}
      <div className="absolute inset-0 opacity-10 bg-[url('/fog.png')] bg-cover animate-pulse" />

      {/* 🌸 SUBTLE PARTICLES LIGHT */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute w-full h-full bg-[radial-gradient(circle,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[length:40px_40px]" />
      </div>

      {/* 🎞️ CINEMATIC ENTER ANIMATION */}
      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10"
      >
        {children}
      </motion.div>

      {/* 🎬 VIGNETTE EDGE (film look) */}
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.9)]" />
    </div>
  );
}