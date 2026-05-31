import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Copy,
  CheckCircle2,
  Wallet,
  Sparkles,
} from "lucide-react";

export default function Gift({ data }) {
  const [copiedId, setCopiedId] =
  useState(null);

const [rippleId, setRippleId] =
  useState(null);

  const copyRekening = (
  rekening,
  id
) => {
  navigator.clipboard.writeText(
    rekening
  );

  setCopiedId(id);
  setRippleId(id);

  setTimeout(() => {
    setCopiedId(null);
  }, 2200);

  setTimeout(() => {
    setRippleId(null);
  }, 700);

  };

  return (
    <section className="relative py-36 overflow-hidden bg-black text-center px-6">

      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <img
          src="/bg-batik1.png"
          className="
            w-full h-full
            object-cover
            opacity-[0.08]
            scale-110
          "
        />
      </div>

      {/* GOLD AURA */}
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.08, 0.16, 0.08],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="
          absolute top-1/2 left-1/2
          w-[900px] h-[900px]
          bg-[#C9A24A]
          blur-[220px]
          rounded-full
          -translate-x-1/2
          -translate-y-1/2
        "
      />

      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10">

        {/* TITLE */}
        <p className="tracking-[0.5em] uppercase text-[#C9A24A] text-sm">
          Tanda Tresna
        </p>

        <h2
          className="
            text-5xl md:text-7xl
            font-serif
            text-[#f5e6c8]
            mt-5
          "
          style={{
            fontFamily: "Cinzel",
          }}
        >
          Kado Digital
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto mt-6 leading-loose">
          Menawi panjenengan
          kersa maringi tanda
          tresna saged lumantar
          transfer digital
          utawi QRIS.
        </p>

        {/* GRID */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 max-w-7xl mx-auto mt-20">

          {/* MULTI BANK */}
          {data?.rekenings?.map(
            (rek, index) => (
              <motion.div
                key={rek.id || index}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="
                  relative overflow-hidden
                  rounded-[40px]
                  border border-[#C9A24A]/20
                  bg-white/[0.04]
                  backdrop-blur-3xl
                  p-10
                "
              >
                {/* glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#C9A24A]/5 to-transparent" />

<AnimatePresence>
  {rippleId === rek.id && (
    <>
      {/* IMAX GOLD RING */}
      <motion.div
        initial={{
          scale: 0,
          opacity: 0.7,
        }}
        animate={{
          scale: 5,
          opacity: 0,
        }}
        exit={{
          opacity: 0,
        }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          absolute
          w-24 h-24
          rounded-full
          border-2 border-[#C9A24A]
          left-1/2 top-1/2
          -translate-x-1/2
          -translate-y-1/2
          pointer-events-none
        "
      />

      {/* GOLD LIGHT BURST */}
      <motion.div
        initial={{
          scale: 0,
          opacity: 0.3,
        }}
        animate={{
          scale: 3,
          opacity: 0,
        }}
        transition={{
          duration: 0.7,
        }}
        className="
          absolute
          w-32 h-32
          rounded-full
          bg-[#C9A24A]
          blur-[60px]
          left-1/2 top-1/2
          -translate-x-1/2
          -translate-y-1/2
          pointer-events-none
        "
      />
    </>
  )}
</AnimatePresence>
                <Wallet
                
                  size={50}
                  className="
                    mx-auto
                    text-[#C9A24A]
                  "
                />

                <p className="mt-5 text-[#C9A24A] text-xl">
                  {rek.nama_bank}
                </p>

                <h3 className="mt-4 text-2xl font-serif text-[#f5e6c8]">
                  {rek.nomor_rekening}
                </h3>

                <p className="mt-3 text-gray-400">
                  a.n {rek.atas_nama}
                </p>

               <motion.button
  whileHover={{
    scale: 1.05,
    boxShadow:
      "0 0 35px rgba(201,162,74,0.45)",
  }}
  whileTap={{
    scale: 0.92,
  }}
  onClick={() =>
    copyRekening(
      rek.nomor_rekening,
      rek.id
    )
  }
  className="
    mt-8 relative overflow-hidden
    inline-flex items-center gap-2
    px-7 py-3 rounded-full
    bg-[#C9A24A]
    text-black font-medium
    shadow-[0_0_30px_rgba(201,162,74,0.35)]
  "
>
  {copiedId === rek.id ? (
    <>
      <CheckCircle2 size={18} />
      Kacopy ✓
    </>
  ) : (
    <>
      <Copy size={18} />
      Salin
    </>
  )}
</motion.button>

                <AnimatePresence>
  {rippleId === rek.id && (
    <>
      {/* SHOCKWAVE RING */}
      <motion.div
        initial={{
          scale: 0,
          opacity: 0.8,
        }}
        animate={{
          scale: 8,
          opacity: 0,
        }}
        transition={{
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          absolute
          w-20 h-20
          rounded-full
          border border-[#C9A24A]
          left-1/2 top-1/2
          -translate-x-1/2
          -translate-y-1/2
          pointer-events-none
        "
      />

      {/* GOLD FLASH */}
      <motion.div
        initial={{
          opacity: 0.7,
          scale: 0,
        }}
        animate={{
          opacity: 0,
          scale: 4,
        }}
        transition={{
          duration: 0.7,
        }}
        className="
          absolute
          inset-0
          bg-[#C9A24A]/20
          blur-[50px]
          pointer-events-none
        "
      />
    </>
  )}
</AnimatePresence>
              </motion.div>
            )
          )}

          {/* QRIS */}
          <motion.div
            whileHover={{
              y: -10,
              scale: 1.02,
            }}
            className="
              relative overflow-hidden
              rounded-[40px]
              border border-[#C9A24A]/20
              bg-white/[0.04]
              backdrop-blur-3xl
              p-10
            "
          >
            <div className="flex justify-center items-center gap-2 text-[#C9A24A]">
              <Sparkles size={20} />
              QRIS Digital
            </div>

            <img
              src={
                data?.qris ||
                "/qris.png"
              }
              className="
                mt-8 w-72 mx-auto
                rounded-[30px]
                border border-[#C9A24A]/20
              "
            />

            <p className="text-gray-400 mt-5">
              Scan QR kangge
              ngirim tanda
              tresna
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}