import { motion } from "framer-motion";

const quote =
  "Lan ing antawisipun tandha-tandha kakuwasanipun Allah, Panjenenganipun nitahaken pasangan supados dados katentreman.";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.5,
    },
  },
};

const line = {
  hidden: {
    opacity: 0,
    y: 40,
    filter: "blur(12px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function QuoteSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black text-center px-6">

      {/* BACKGROUND DEPTH */}
      <motion.div
        animate={{
          scale: [1, 1.03, 1],
          x: [0, 5, -5, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
        }}
        className="absolute inset-0 bg-[url('/batik.png')] bg-cover opacity-[0.035]"
      />

      {/* DARK CINEMATIC FOG */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black" />

      {/* GOLD GLOW (soft film light) */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.05, 0.12, 0.05],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="
          absolute
          top-1/2 left-1/2
          -translate-x-1/2 -translate-y-1/2
          w-[850px] h-[850px]
          bg-[#C9A24A]
          blur-[200px]
          rounded-full
        "
      />

      {/* CONTENT */}
      <motion.div className="relative z-10 w-full max-w-4xl px-6 text-center">

        {/* LABEL */}
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="uppercase tracking-[0.5em] text-[#C9A24A] text-xs md:text-sm mb-12"
        >
          Pawiwahan Sacred Verse
        </motion.p>

        {/* 🎬 SUBTITLE STYLE TEXT (FIX CORE) */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          className="
            text-xl md:text-4xl lg:text-5xl
            leading-[1.6]
            text-[#f5e6c8]
            font-light
            space-y-6
            drop-shadow-2xl
          "
          style={{
            fontFamily: "Cormorant Garamond",
          }}
        >

          {/* Subtitle line 1 */}
          <motion.p variants={line}>
            Lan ing antawisipun tandha-tandha kakuwasanipun Allah,
          </motion.p>

          {/* Subtitle line 2 */}
          <motion.p variants={line}>
            Panjenenganipun nitahaken pasangan supados dados katentreman.
          </motion.p>

        </motion.div>

        {/* GOLD LINE */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: 140, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2, duration: 1.2 }}
          className="h-[1px] bg-[#C9A24A] mx-auto mt-14 shadow-[0_0_20px_rgba(201,162,74,0.6)]"
        />

        {/* FOOT NOTE */}
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 3, duration: 1.2 }}
          className="
            mt-8
            text-[#E7C87B]
            tracking-[0.4em]
            uppercase
            text-xs
          "
        >
          QS. Ar-Rum : 21
        </motion.p>

      </motion.div>

      {/* FILM VIGNETTE */}
      <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.9)]" />
    </section>
  );
}