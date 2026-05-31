import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../api/axios";
import {
  User,
  MessageCircleHeart,
} from "lucide-react";

export default function RSVP() {
  const [form, setForm] = useState({
    nama: "",
    hadir: true,
    pesan: "",
  });

  const [loading, setLoading] =
    useState(false);

  const [success, setSuccess] =
    useState(false);

  const submit = async () => {
    if (!form.nama || !form.pesan)
      return;

    try {
      setLoading(true);

      await api.post("/rsvp", form);

      setSuccess(true);

      setForm({
        nama: "",
        hadir: true,
        pesan: "",
      });

      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative py-32 overflow-hidden bg-[#0a0a0a] text-center">

      {/* BATIK BACKGROUND */}
      <div className="absolute inset-0 opacity-[0.04] bg-[url('/batik.png')] bg-cover" />

      {/* GOLD GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#C9A24A] opacity-10 blur-[180px] rounded-full" />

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
          duration: 1,
        }}
        className="relative z-10"
      >
        <p className="tracking-[0.5em] uppercase text-[#C9A24A] text-sm">
          RSVP
        </p>

        <h2 className="text-4xl md:text-6xl font-serif text-[#f5e6c8] mt-5">
          Konfirmasi Rawuh
        </h2>

        <p className="text-gray-400 mt-4 max-w-lg mx-auto">
          Panjenengan saged maringi
          konfirmasi rawuh saha
          donga pangestu kangge
          penganten.
        </p>
      </motion.div>

      {/* CARD */}
      <motion.div
        initial={{
          opacity: 0,
          y: 50,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1.2,
        }}
        className="
          relative z-10
          max-w-xl mx-auto
          mt-14
          bg-white/[0.04]
          border border-[#C9A24A]/20
          backdrop-blur-3xl
          rounded-[40px]
          p-8 md:p-10
          shadow-[0_0_80px_rgba(201,162,74,0.08)]
        "
      >

        {/* NAMA */}
        <div className="relative mb-5">

          <User className="absolute left-5 top-1/2 -translate-y-1/2 text-[#C9A24A] w-5 h-5" />

          <input
            id="nama"
            name="nama"
            value={form.nama}
            placeholder="Asma Tamu"
            onChange={(e) =>
              setForm({
                ...form,
                nama: e.target.value,
              })
            }
            className="
              w-full
              pl-14 pr-5 py-5
              rounded-2xl
              bg-white/[0.06]
              border border-white/10
              text-[#f5e6c8]
              placeholder:text-[#bfa46a]
              focus:outline-none
              focus:border-[#C9A24A]
              transition-all
            "
          />
        </div>

        {/* STATUS */}
        <div className="flex gap-4 justify-center mb-5">

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() =>
              setForm({
                ...form,
                hadir: true,
              })
            }
            className={`
              px-6 py-3 rounded-full
              border transition-all duration-500
              ${
                form.hadir
                  ? "bg-[#C9A24A] text-black border-[#C9A24A] shadow-[0_0_30px_rgba(201,162,74,0.4)]"
                  : "border-[#C9A24A]/40 text-[#C9A24A]"
              }
            `}
          >
            ✨ Rawuh
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() =>
              setForm({
                ...form,
                hadir: false,
              })
            }
            className={`
              px-6 py-3 rounded-full
              border transition-all duration-500
              ${
                !form.hadir
                  ? "bg-[#2b1b14] text-[#f5e6c8] border-[#2b1b14]"
                  : "border-white/20 text-gray-300"
              }
            `}
          >
            Tidak Rawuh
          </motion.button>
        </div>

        {/* PESAN */}
        <div className="relative">

          <MessageCircleHeart className="absolute left-5 top-5 text-[#C9A24A] w-5 h-5" />

          <textarea
            id="pesan"
            name="pesan"
            rows={5}
            value={form.pesan}
            placeholder="Donga lan ucapan..."
            onChange={(e) =>
              setForm({
                ...form,
                pesan: e.target.value,
              })
            }
            className="
              w-full
              pl-14 pr-5 py-5
              rounded-2xl
              bg-white/[0.06]
              border border-white/10
              text-[#f5e6c8]
              placeholder:text-[#bfa46a]
              resize-none
              focus:outline-none
              focus:border-[#C9A24A]
              transition-all
            "
          />
        </div>

        {/* BUTTON */}
        <motion.button
          whileHover={{
            scale: 1.02,
          }}
          whileTap={{
            scale: 0.96,
          }}
          onClick={submit}
          disabled={loading}
          className="
            relative overflow-hidden
            mt-8 w-full py-5
            rounded-full
            bg-[#C9A24A]
            text-black
            font-medium
            shadow-[0_0_40px_rgba(201,162,74,0.4)]
            transition-all duration-500
          "
        >
          <span className="relative z-10">
            {loading
              ? "Ngirim..."
              : "Kirim RSVP ✨"}
          </span>

          <div className="absolute inset-0 bg-white/20 opacity-0 hover:opacity-100 transition" />
        </motion.button>

      </motion.div>

      {/* SUCCESS */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: 20,
            }}
            className="
              fixed bottom-8 left-1/2
              -translate-x-1/2
              bg-[#0f0f0f]
              text-[#C9A24A]
              px-7 py-4
              rounded-full
              border border-[#C9A24A]/30
              backdrop-blur-xl
              shadow-2xl
              z-50
            "
          >
            💍 RSVP sampun terkirim
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}