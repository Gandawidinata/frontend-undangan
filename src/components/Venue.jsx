import { motion } from "framer-motion";
import {
  MapPin,
  CalendarDays,
  Clock,
  Sparkles,
} from "lucide-react";

export default function Venue({
  data,
}) {
  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date)
      .toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      });
  };

  const venueCard = (
    title,
    lokasi,
    alamat,
    tanggal,
    jam,
    delay
  ) => (
    <motion.div
      initial={{
        opacity: 0,
        y: 100,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 1.3,
        delay,
      }}
      whileHover={{
        y: -12,
        scale: 1.02,
      }}
      className="
        relative overflow-hidden
        rounded-[42px]
        border border-[#C9A24A]/20
        bg-white/[0.04]
        backdrop-blur-3xl
        p-10
        shadow-[0_0_60px_rgba(201,162,74,0.08)]
      "
    >
      {/* GOLD LIGHT */}
      <motion.div
        animate={{
          opacity: [0.05, 0.12, 0.05],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="
          absolute top-0 left-0
          w-full h-full
          bg-gradient-to-br
          from-[#C9A24A]/10
          via-transparent
          to-transparent
        "
      />

      {/* ORNAMENT */}
      <div className="absolute top-5 right-5 text-[#C9A24A]/20">
        <Sparkles size={28} />
      </div>

      <h3
        className="
          text-4xl font-serif
          text-[#C9A24A]
          mb-8
        "
        style={{
          fontFamily: "Cinzel",
        }}
      >
        {title}
      </h3>

      <div className="space-y-6 text-left">

        <div className="flex gap-4">
          <MapPin
            className="
              text-[#C9A24A]
              shrink-0 mt-1
            "
          />
          <div>
            <p className="text-white text-lg">
              {lokasi}
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              {alamat}
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <CalendarDays
            className="
              text-[#C9A24A]
              shrink-0
            "
          />
          <p className="text-[#f5e6c8]">
            {formatDate(tanggal)}
          </p>
        </div>

        <div className="flex gap-4">
          <Clock
            className="
              text-[#C9A24A]
              shrink-0
            "
          />
          <p className="text-[#f5e6c8]">
            {jam?.slice(0, 5)} WIB
          </p>
        </div>
      </div>
    </motion.div>
  );

  return (
    <section className="relative py-36 overflow-hidden bg-black text-center px-6">

      {/* CINEMATIC BACKGROUND */}
      <div className="absolute inset-0">
        <img
          src="/bg-batik1.png"
          className="
            w-full h-full
            object-cover
            opacity-[0.06]
            scale-110
          "
        />
      </div>

      {/* GOLD AURA */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.08, 0.15, 0.08],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="
          absolute top-1/2 left-1/2
          w-[1000px] h-[1000px]
          bg-[#C9A24A]
          blur-[240px]
          rounded-full
          -translate-x-1/2
          -translate-y-1/2
        "
      />

      {/* FILM OVERLAY */}
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10">

        {/* TITLE */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1.2,
          }}
        >
          <p className="tracking-[0.5em] uppercase text-[#C9A24A] text-sm">
            Papan Pawiwahan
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
            Papan Acara
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-6 leading-loose">
            Kanthi andhap asor,
            kula nyuwun rawuhipun
            panjenengan wonten ing
            pahargyan pawiwahan menika.
          </p>
        </motion.div>

        {/* VENUE CARD */}
        <div className="
          grid md:grid-cols-2
          gap-10
          max-w-6xl mx-auto
          mt-20
        ">
          {venueCard(
            "Akad Nikah",
            data?.lokasi_akad,
            data?.alamat_akad,
            data?.tanggal_akad,
            data?.jam_akad,
            0
          )}

          {venueCard(
            "Resepsi",
            data?.lokasi_resepsi,
            data?.alamat_resepsi,
            data?.tanggal_resepsi,
            data?.jam_resepsi,
            0.2
          )}
        </div>

        {/* MAP BUTTON */}
        <motion.a
          href={data?.google_maps}
          target="_blank"
          rel="noreferrer"
          whileHover={{
            scale: 1.06,
            boxShadow:
              "0 0 50px rgba(201,162,74,0.35)",
          }}
          whileTap={{
            scale: 0.96,
          }}
          className="
            mt-16 inline-flex
            items-center gap-3
            px-10 py-5
            rounded-full
            border border-[#C9A24A]/30
            bg-[#C9A24A]
            text-black font-medium
            shadow-[0_0_40px_rgba(201,162,74,0.35)]
          "
        >
          <MapPin size={20} />
          Bukak Google Maps
        </motion.a>
      </div>
    </section>
  );
}