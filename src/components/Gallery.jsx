import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Pagination,
  EffectFade,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import { motion } from "framer-motion";

const images = [
  {
    image: "/1.jpg",
    title: "Wiwitan Tresna",
    subtitle:
      "Saking pepanggihan, tresna wiwit ngrembaka.",
  },
  {
    image: "/2.jpg",
    title: "Lampahing Tresna",
    subtitle:
      "Ngancik bebrayan kanthi katresnan lan pangajab.",
  },
  {
    image: "/3.jpg",
    title: "Ngukir Janji",
    subtitle:
      "Janji suci tumuju bebrayan langgeng.",
  },
];

export default function Gallery() {
  return (
    <section className="relative bg-[#0a0a0a] py-32 overflow-hidden">

      {/* BATIK TEXTURE */}
      <div className="absolute inset-0 opacity-[0.04] bg-[url('/batik.png')] bg-cover" />

      {/* GOLD GLOW */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#C9A24A] opacity-10 blur-[200px] rounded-full" />

      {/* TITLE */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4 }}
        className="text-center mb-20 relative z-10"
      >
        <p className="tracking-[0.45em] text-[#C9A24A] uppercase text-sm">
          Lampahing Tresna
        </p>

        <h2 className="text-4xl md:text-6xl text-[#f5e6c8] font-serif mt-4">
          Galeri Pawiwahan
        </h2>

        <div className="w-24 h-[1px] bg-[#C9A24A] mx-auto mt-6 opacity-50" />
      </motion.div>

      {/* SLIDER */}
      <div className="max-w-7xl mx-auto px-5 relative z-10">

        <Swiper
          modules={[
            Autoplay,
            Pagination,
            EffectFade,
          ]}
          effect="fade"
          speed={2500}
          autoplay={{
            delay: 5500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          loop={true}
          className="
            rounded-[50px]
            overflow-hidden
            border border-[#C9A24A]/10
            shadow-[0_0_120px_rgba(201,162,74,0.08)]
          "
        >
          {images.map((item, i) => (
            <SwiperSlide key={i}>
              <div className="relative h-[80vh] overflow-hidden group">

                {/* IMAGE CINEMATIC ZOOM */}
                <motion.img
                  src={item.image}
                  alt={item.title}
                  initial={{ scale: 1.15 }}
                  animate={{ scale: 1 }}
                  transition={{
                    duration: 9,
                    ease: "easeOut",
                  }}
                  className="
                    absolute inset-0
                    w-full h-full
                    object-cover
                  "
                />

                {/* CINEMATIC DARK */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />

                {/* GOLD SHADOW */}
                <div className="absolute inset-0 bg-[#C9A24A]/5 mix-blend-overlay" />

                {/* TEXT GLASS */}
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 80,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 1.5,
                  }}
                  className="
                    absolute bottom-10 left-1/2
                    -translate-x-1/2
                    bg-black/20
                    backdrop-blur-2xl
                    border border-white/10
                    rounded-[35px]
                    px-10 py-8
                    max-w-2xl
                    text-center
                  "
                >
                  <p className="tracking-[0.4em] uppercase text-[#C9A24A] text-xs">
                    Kisah Katresnan
                  </p>

                  <h3 className="text-4xl md:text-5xl font-serif text-[#f5e6c8] mt-4">
                    {item.title}
                  </h3>

                  <p className="text-gray-300 mt-4 leading-relaxed text-lg">
                    {item.subtitle}
                  </p>
                </motion.div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}