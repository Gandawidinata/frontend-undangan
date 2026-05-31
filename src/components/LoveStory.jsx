import { motion } from "framer-motion";
import {
  HeartHandshake,
  Sparkles,
} from "lucide-react";

export default function LoveStory() {
  const stories = [
    {
      title: "Awal Bertemu",
      date: "12 Januari 2021",
      desc:
        "Takdir mempertemukan kami dalam sebuah perjumpaan sederhana yang kemudian tumbuh menjadi kisah penuh makna.",
      image: "/l1.jpeg",
    },
    {
      title: "Menjalin Kisah",
      date: "10 Agustus 2022",
      desc:
        "Hari demi hari terlewati bersama, hingga rasa ini menjadi rumah ternyaman untuk saling pulang.",
      image: "/l2.jpg",
    },
    {
      title: "Lamaran",
      date: "15 Desember 2025",
      desc:
        "Dengan restu keluarga, kami melangkah lebih jauh menuju ikatan yang lebih suci.",
      image: "/l3.jpg",
    },
    {
      title: "Pernikahan",
      date: "18 September 2026",
      desc:
        "Kini kami melangkah menuju perjalanan baru dalam satu ikatan suci pernikahan.",
      image: "/l4.jpg",
    },
  ];

  return (
    <section className="relative py-40 bg-black overflow-hidden text-white">

      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <img
          src="/bg-batik1.png"
          className="
            w-full h-full
            object-cover
            opacity-[0.04]
            scale-110
          "
        />
      </div>

      {/* GOLD CINEMA LIGHT */}
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.05, 0.12, 0.05],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="
          absolute top-1/2 left-1/2
          w-[1100px] h-[1100px]
          rounded-full
          bg-[#C9A24A]
          blur-[240px]
          -translate-x-1/2
          -translate-y-1/2
        "
      />

      {/* FILM GRAIN */}
      <div
        className="
          absolute inset-0
          opacity-[0.05]
          mix-blend-screen
          pointer-events-none
        "
        style={{
          backgroundImage:
            "url('/grain.png')",
        }}
      />

      <div className="relative z-10 px-6">

        {/* TITLE */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1.2,
          }}
          className="text-center"
        >
          <p className="
            tracking-[0.5em]
            uppercase
            text-[#C9A24A]
            text-sm
          ">
            Lelampahan Katresnan
          </p>

          <h2 className="
            text-5xl md:text-7xl
            font-serif
            text-[#f5e6c8]
            mt-5
          ">
            Memory Cinema
          </h2>

          <p className="
            text-gray-400
            max-w-2xl
            mx-auto
            mt-6
            leading-loose
          ">
            Saben perjalanan
            nggadhahi kenangan.
            Saking pepanggihan,
            dumugi janji suci.
          </p>
        </motion.div>

        {/* STORY */}
        <div className="
          mt-28
          max-w-7xl
          mx-auto
          space-y-32
        ">
          {stories.map(
            (story, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 80,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 1.2,
                }}
                className={`
                  grid lg:grid-cols-2
                  gap-12 items-center
                  ${
                    index % 2 !== 0
                      ? "lg:flex-row-reverse"
                      : ""
                  }
                `}
              >

                {/* IMAGE CINEMA */}
                <motion.div
                  whileHover={{
                    scale: 1.03,
                  }}
                  className="
                    relative
                    overflow-hidden
                    rounded-[40px]
                    h-[500px]
                    border border-[#C9A24A]/20
                  "
                >
                  {/* PARALLAX */}
                  <motion.img
                    whileHover={{
                      scale: 1.12,
                    }}
                    transition={{
                      duration: 1.2,
                    }}
                    src={story.image}
                    className="
                      w-full h-full
                      object-cover
                    "
                  />

                  {/* DARK OVERLAY */}
                  <div className="
                    absolute inset-0
                    bg-gradient-to-t
                    from-black
                    via-black/20
                    to-transparent
                  " />

                  {/* GOLD LIGHT */}
                  <div className="
                    absolute inset-0
                    bg-[#C9A24A]/10
                    mix-blend-overlay
                  " />

                  {/* FILM BORDER */}
                  <div className="
                    absolute inset-4
                    border border-white/10
                    rounded-[30px]
                  " />
                </motion.div>

                {/* TEXT */}
                <motion.div
                  whileHover={{
                    x: 8,
                  }}
                >
                  <div className="
                    inline-flex
                    items-center gap-2
                    px-5 py-2
                    rounded-full
                    bg-[#C9A24A]/10
                    border border-[#C9A24A]/20
                    text-[#C9A24A]
                  ">
                    <Sparkles size={16} />
                    {story.date}
                  </div>

                  <h3 className="
                    text-5xl
                    font-serif
                    text-[#f5e6c8]
                    mt-6
                  ">
                    {story.title}
                  </h3>

                  <p className="
                    mt-6
                    text-gray-400
                    leading-loose
                    text-lg
                  ">
                    {story.desc}
                  </p>

                  <div className="
                    mt-8
                    flex items-center gap-3
                    text-[#C9A24A]
                  ">
                    <HeartHandshake />
                    <span>
                      Our Love Journey
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            )
          )}
        </div>
      </div>
    </section>
  );
}