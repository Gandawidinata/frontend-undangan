import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function WhatsAppButton({ mempelai }) {
  const [clicked, setClicked] = useState(false);

  const message = `✨ UNDANGAN PERNIKAHAN ✨

Dengan hormat,

Kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan:

💍 ${mempelai?.nama_pria || "Nama Pria"} & ${mempelai?.nama_wanita || "Nama Wanita"}

Terima kasih atas doa restu 🙏`;

  const handleClick = () => {
    setClicked(true);
    setTimeout(() => setClicked(false), 600);
  };

  return (
    <>
      {/* 🌌 CLICK RIPPLE */}
      <AnimatePresence>
        {clicked && (
          <motion.div
            initial={{ scale: 0, opacity: 0.5 }}
            animate={{ scale: 4, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed bottom-20 right-5 w-16 h-16 bg-[#C9A24A] rounded-full pointer-events-none blur-xl"
          />
        )}
      </AnimatePresence>

      {/* 🌠 HOLOGRAM BUTTON */}
      <motion.a
        href={`https://wa.me/?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        initial={{ opacity: 0, y: 30, scale: 0.8, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="fixed bottom-20 right-5 z-50 w-16 h-16 flex items-center justify-center"
      >
        {/* 🌐 OUTER SCAN RING */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
          className="
            absolute inset-0 rounded-full
            border border-[#C9A24A]/40
            shadow-[0_0_25px_rgba(201,162,74,0.4)]
          "
        />

        {/* 🌌 HOLOGRAM GLOW CORE */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            boxShadow: [
              "0 0 10px rgba(201,162,74,0.3)",
              "0 0 25px rgba(201,162,74,0.7)",
              "0 0 10px rgba(201,162,74,0.3)",
            ],
          }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="
            w-12 h-12 rounded-full
            bg-gradient-to-br from-[#C9A24A] via-black to-[#C9A24A]
            border border-[#C9A24A]/60
            flex items-center justify-center
            relative
          "
        >
          {/* 💬 WHATSAPP ICON */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            fill="currentColor"
            className="w-6 h-6 text-[#C9A24A]"
          >
            <path d="M19.11 17.53c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.12-.41-2.13-1.3-.79-.7-1.32-1.56-1.48-1.83-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.04-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.26 0 1.33.97 2.61 1.1 2.79.14.18 1.92 2.94 4.66 4.12.65.28 1.16.45 1.56.58.65.21 1.24.18 1.7.11.52-.08 1.6-.65 1.83-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32z"/>
          </svg>
        </motion.div>

        {/* 🌊 OUTER HOLOGRAM RINGS */}
        <motion.div
          className="absolute w-20 h-20 rounded-full border border-[#C9A24A]/20"
          animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />

        <motion.div
          className="absolute w-20 h-20 rounded-full border border-[#C9A24A]/10"
          animate={{ scale: [1, 2.2], opacity: [0.4, 0] }}
          transition={{ repeat: Infinity, duration: 2.6 }}
        />
      </motion.a>
    </>
  );
}