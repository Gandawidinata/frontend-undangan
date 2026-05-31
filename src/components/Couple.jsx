import { motion } from "framer-motion";

export default function Couple({ data }) {
  const imageBaseURL =
    "http://localhost:8000/storage/";

  return (
    <section className="relative py-32 bg-[#0a0a0a] overflow-hidden text-[#f5e6c8]">

      {/* BATIK OVERLAY */}
      <div className="absolute inset-0 opacity-[0.04] bg-[url('/batik.png')] bg-cover" />

      {/* GLOW EMAS */}
      <div className="absolute top-1/2 left-1/2 w-[900px] h-[900px] bg-[#C9A24A] blur-[220px] opacity-[0.07] rounded-full -translate-x-1/2 -translate-y-1/2" />

      {/* TITLE */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4 }}
        viewport={{ once: true }}
        className="text-center relative z-10"
      >
        <p className="tracking-[0.45em] uppercase text-[#C9A24A] text-sm">
          Pengantin
        </p>

        <h2 className="text-4xl md:text-6xl font-serif mt-4">
          Sang Mempelai
        </h2>

        <div className="w-24 h-[1px] bg-[#C9A24A] mx-auto mt-8" />
      </motion.div>

      {/* CARD */}
      <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto mt-24 px-6 relative z-10">

        {/* PRIA */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.4 }}
          viewport={{ once: true }}
          whileHover={{ y: -10 }}
          className="
            relative
            rounded-[40px]
            overflow-hidden
            border border-[#C9A24A]/20
            bg-white/[0.04]
            backdrop-blur-3xl
            shadow-[0_0_60px_rgba(201,162,74,0.08)]
          "
        >
          {/* GOLD BORDER */}
          <div className="absolute inset-[1px] rounded-[40px] border border-[#C9A24A]/10 pointer-events-none" />

          {/* FOTO */}
          <div className="relative overflow-hidden h-[520px]">
            <img
              src={`${imageBaseURL}${data?.foto_pria}`}
              alt="pria"
              className="
                w-full h-full object-cover
                transition duration-[3000ms]
                hover:scale-110
              "
            />

            {/* DARK CINEMATIC */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
          </div>

          {/* CONTENT */}
          <div className="p-10 text-center">
            <h3 className="text-4xl font-serif text-[#C9A24A]">
              {data?.nama_pria}
            </h3>

            <p className="text-gray-400 mt-4 leading-loose">
              Putra ke-3 saking
              <br />
              {data?.ayah_pria}
              <br />&
              <br />
              {data?.ibu_pria}
            </p>
          </div>
        </motion.div>

        {/* WANITA */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.4 }}
          viewport={{ once: true }}
          whileHover={{ y: -10 }}
          className="
            relative
            rounded-[40px]
            overflow-hidden
            border border-[#C9A24A]/20
            bg-white/[0.04]
            backdrop-blur-3xl
            shadow-[0_0_60px_rgba(201,162,74,0.08)]
          "
        >
          <div className="absolute inset-[1px] rounded-[40px] border border-[#C9A24A]/10 pointer-events-none" />

          <div className="relative overflow-hidden h-[520px]">
            <img
              src={`${imageBaseURL}${data?.foto_wanita}`}
              alt="wanita"
              className="
                w-full h-full object-cover
                transition duration-[3000ms]
                hover:scale-110
              "
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
          </div>

          <div className="p-10 text-center">
            <h3 className="text-4xl font-serif text-[#C9A24A]">
              {data?.nama_wanita}
            </h3>

            <p className="text-gray-400 mt-4 leading-loose">
              Putri ke-1 saking
              <br />
              {data?.ayah_wanita}
              <br />&
              <br />
              {data?.ibu_wanita}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}