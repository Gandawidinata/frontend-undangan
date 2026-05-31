import { motion, AnimatePresence } from "framer-motion";

export default function Countdown({
  countdown,
}) {
  const items = [
    {
      label: "Dinten",
      value: countdown.days ?? 0,
    },
    {
      label: "Jam",
      value: countdown.hours ?? 0,
    },
    {
      label: "Menit",
      value: countdown.minutes ?? 0,
    },
    {
      label: "Detik",
      value: countdown.seconds ?? 0,
    },
  ];

  return (
    <section className="relative py-36 bg-black overflow-hidden text-white">

      {/* GOLD GLOW */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.08, 0.15, 0.08],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          top-1/2 left-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[800px]
          h-[800px]
          rounded-full
          bg-[#C9A24A]
          blur-[180px]
        "
      />

      {/* BATIK TEXTURE */}
      <div
        className="
          absolute inset-0
          opacity-[0.03]
          bg-[url('/batik.png')]
          bg-cover
        "
      />

      <div className="relative z-10 text-center px-6">

        {/* LABEL */}
        <motion.p
          initial={{
            opacity: 0,
            y: 20,
            filter: "blur(8px)",
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 1,
          }}
          className="
            text-[#C9A24A]
            tracking-[0.45em]
            uppercase
            text-xs
            md:text-sm
          "
        >
          Wanci Pawiwahan
        </motion.p>

        {/* TITLE */}
        <motion.h2
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.2,
            duration: 1,
          }}
          className="
            mt-6
            text-3xl md:text-5xl
            font-serif
            text-[#f5e6c8]
          "
          style={{
            fontFamily: "Cinzel",
          }}
        >
          Ngantos Dinten Bahagia
        </motion.h2>

        {/* COUNTDOWN */}
        <div
          className="
            mt-16
            grid
            grid-cols-2
            md:grid-cols-4
            gap-5
            max-w-5xl
            mx-auto
          "
        >
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{
                opacity: 0,
                y: 60,
                filter: "blur(10px)",
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
              }}
              transition={{
                delay: i * 0.12,
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -5,
                scale: 1.02,
              }}
              className="
                relative
                overflow-hidden
                rounded-[2rem]
                border
                border-white/10
                bg-white/[0.04]
                backdrop-blur-3xl
                shadow-[0_0_40px_rgba(201,162,74,0.08)]
                py-12
              "
            >

              {/* GOLD LINE */}
              <div
                className="
                  absolute
                  top-0
                  left-1/2
                  -translate-x-1/2
                  w-20
                  h-[2px]
                  bg-[#C9A24A]
                "
              />

              {/* NUMBER */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={item.value}
                  initial={{
                    opacity: 0,
                    y: 15,
                    filter: "blur(8px)",
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                  }}
                  exit={{
                    opacity: 0,
                    y: -15,
                  }}
                  transition={{
                    duration: 0.35,
                  }}
                  className="
                    text-5xl md:text-6xl
                    font-serif
                    text-[#C9A24A]
                  "
                >
                  {String(item.value).padStart(2, "0")}
                </motion.p>
              </AnimatePresence>

              {/* LABEL */}
              <p
                className="
                  mt-3
                  text-xs
                  uppercase
                  tracking-[0.35em]
                  text-gray-400
                "
              >
                {item.label}
              </p>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}