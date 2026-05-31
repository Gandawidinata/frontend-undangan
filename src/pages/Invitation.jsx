import { useEffect, useState } from "react";
import api from "../api/axios";
import { motion } from "framer-motion";
import { useParams } from "react-router-dom";
import LoveStory from "../components/LoveStory";
import { useInView } from "react-intersection-observer";
import Scene from "../components/Scene";
import Hero from "../components/Hero";
import Couple from "../components/Couple";
import Countdown from "../components/Countdown";
import MusicButton from "../components/MusicButton";
import WhatsAppButton from "../components/WhatsAppButton";
import CinematicWrapper from "../components/CinematicWrapper";
import Section from "../components/Section";
import RSVP from "../components/RSVP";
import ProtectedRoute from "../components/ProtectedRoute";
import Wishes from "../components/Wishes";
import Gallery from "../components/Gallery";
import flower from "../components/flower"
import ParallaxHero from "../components/ParallaxHero";
import FloatingParticles from "../components/FloatingParticles";
import Venue from "../components/Venue";
import Gift from "../components/Gift";
import QuoteSection from "../components/QuoteSection";
import SectionFade from "../components/SectionFade";


export default function Invitation() {
  const [mempelai, setMempelai] = useState(null);
  const [tamu, setTamu] = useState(null);
  const { slug } = useParams();
  const [intro, setIntro] = useState(true);
  const [music, setMusic] = useState(false);
  const [countdown, setCountdown] = useState({});
  const [flash, setFlash] = useState(false);



  const smokeText = {
  hidden: {
    opacity: 0,
    y: 40,
    filter: "blur(18px)",
    textShadow: "0px 0px 30px rgba(201,162,74,0.8)",
    scale: 0.98,
  },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    scale: 1,
    textShadow: "0px 0px 0px rgba(0,0,0,0)",
    transition: {
      duration: 1.8,
      ease: "easeOut",
    },
  },
};


  useEffect(() => {
  const fetchMempelai = async () => {
    try {
      const res = await api.get("/mempelai");
      setMempelai(res.data[0]); // ambil 1 data
    } catch (err) {
      console.log(err);
    }
  };

  fetchMempelai();
}, []);


useEffect(() => {
  const targetDate = new Date("2026-09-18T00:00:00").getTime();

  const interval = setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    setCountdown({
      days: Math.floor(distance / 86400000),
      hours: Math.floor((distance / 3600000) % 24),
      minutes: Math.floor((distance / 60000) % 60),
      seconds: Math.floor((distance / 1000) % 60),
    });
  }, 1000);

  return () => clearInterval(interval);
}, []);

 const handleOpenInvitation = () => {
  const audio = new Audio("/GONG.mp3");
  audio.volume = 0.7;
  audio.play().catch(() => {});

  setFlash(true);

  setTimeout(() => {
    setIntro(false);
    setMusic(true);
    setFlash(false);
  }, 350);
};
// 🔥 sedikit lebih natural daripada 300

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.4,
    },
  },
};


const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.2, ease: "easeOut" },
  },
};


 useEffect(() => {
  const fetchTamu = async () => {
    if (!slug) {
      setTamu({
        nama_tamu: "Tamu Undangan",
      });
      return;
    }

    try {
      const res = await api.get(
        `/tamu/${slug}`
      );

      setTamu(res.data);
    } catch (err) {
      console.log(err);

      setTamu({
        nama_tamu:
          "Tamu Undangan",
      });
    }
  };

  fetchTamu();
}, [slug]);

  // 1. INTRO SCREEN
if (intro) {
  
  return (
    <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden text-[#f5e6c8]">

<motion.div
  animate={{
    opacity: [0.1, 0.25, 0.1],
    scale: [1, 1.2, 1],
  }}
  transition={{
    duration: 6,
    repeat: Infinity,
  }}
  className="absolute w-[500px] h-[500px] bg-[#C9A24A] blur-[160px] rounded-full"
  style={{
    top: "40%",
    left: "50%",
    transform: "translate(-50%, -50%)",
  }}
  
  animate={{
    x: [0, 20, -20, 0],
    y: [0, -10, 10, 0],
    opacity: [0.08, 0.15, 0.08],
  }}
  transition={{
    duration: 8,
    repeat: Infinity,
  }}
  className="absolute w-[600px] h-[600px] bg-[#C9A24A] blur-[180px] rounded-full"
/>


     {flash && (
  <motion.div
    className="absolute inset-0 z-50 pointer-events-none"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
  >
    {/* GOLD BURST */}
    <motion.div
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 2.2, opacity: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="absolute inset-0 bg-[#C9A24A] blur-[140px]"
    />

    {/* WHITE CORE FLASH */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.9, 0] }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="absolute inset-0 bg-white"
    />
  </motion.div>
)}
      {/* Slow cinematic zoom background */}
      <motion.div
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <div className="w-full h-full bg-[url('/batik-pattern.png')] bg-cover opacity-10" />
      </motion.div>

      {/* Gold aura glow */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.08, 0.16, 0.08],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="absolute w-[700px] h-[700px] bg-[#C9A24A] blur-[220px] rounded-full"
      />

      {/* Dark cinematic overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90" />

      {/* CONTENT */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 text-center px-6"
      >

        {/* Small sacred label */}
       <motion.p
    variants={smokeText}
    className="tracking-[0.6em] uppercase text-[#C9A24A] text-xs md:text-sm">
  Pawiwahan Adat Jawi
</motion.p>

        {/* Main title with letter premium feel */}
       <motion.h1
  variants={smokeText}
  className="text-5xl md:text-8xl font-serif mt-8 text-center"
  style={{ fontFamily: "Cinzel" }}
>
  <span className="block tracking-[0.4em] text-[#C9A24A]">
    Sakral Wedding Invitation
  </span>

  <span className="block text-lg md:text-xl mt-6 text-[#f5e6c8] leading-relaxed">
    “Dua jiwa dipertemukan dalam satu panggilan suci,
    Kehadiran panjenengan dados berkah ing dinten bahagia menika ”
  </span>
</motion.h1>

        {/* Subtitle fade */}
        <motion.p
          variants={smokeText}
          className="text-gray-400 tracking-[0.3em] text-sm"
        >
          Ngaturaken Ulem Pawiwahan
        </motion.p>

        {/* Button premium hover glow */}
        <motion.button
  onClick={handleOpenInvitation}
  whileHover={{
    scale: 1.06,
    boxShadow: "0px 0px 30px rgba(201,162,74,0.4)",
  }}
  whileTap={{ scale: 0.96 }}
  className="
    mt-14 px-10 py-4
    rounded-full
    border border-[#C9A24A]
    text-[#C9A24A]
    backdrop-blur-xl
    bg-white/5
    transition-all duration-700
  "
>
  Bukak Ulem
</motion.button>

<motion.p className="mt-6 text-xs tracking-[0.3em] text-gray-500">
  Klik untuk membuka undangan
</motion.p>

      </motion.div>
    </div>
  );


}

// 2. LOADING
if (!mempelai) {
  return (
    <div className="h-screen flex items-center justify-center bg-black text-[#C9A24A]">
      Nyawisaken Pawiwahan...
    </div>
  );
}

// 3. MAIN PAGE
return (
  <div className="bg-[#0a0a0a] text-white overflow-x-hidden">

    {/* HERO */}
    
    <ParallaxHero>
      <Hero
  mempelai={mempelai}
  tamu={
    tamu?.nama_tamu ||
    "Tamu Undangan"
  }
/>
    </ParallaxHero>
   
   <SectionFade />

   
    {/* QUOTE */}
    <Scene>
    <QuoteSection />
</Scene>

<SectionFade />
    {/* COUPLE */}
    <Scene>
      <Couple data={mempelai} />
    </Scene>

    <SectionFade />

    {/* COUNTDOWN */}
    <Scene>
      <Countdown countdown={countdown} />
    </Scene>

    <SectionFade />

    <SectionFade />

  
    <Scene>
      <LoveStory LoveStory={LoveStory} />
    </Scene>

    <SectionFade />

    <Scene>
  <Venue data={mempelai} />
</Scene>

<SectionFade />

<Scene>
  <Gift data={mempelai} />
</Scene>

<SectionFade />

    {/* GALLERY */}
    <Scene>
      <Gallery />
    </Scene>

<SectionFade />

    {/* RSVP */}
    <Scene>     
      <RSVP tamu={tamu} />
    </Scene>

    <SectionFade />

    {/* WISHES */}
    <Scene>
      <Wishes />
    </Scene>

    <SectionFade />

    {/* FOOTER */}
    <section className="py-32 text-center bg-black border-t border-[#C9A24A]/10">
      <p className="tracking-[0.3em] text-[#C9A24A] uppercase text-sm">
        Matur Nuwun
      </p>

      <h2 className="text-4xl md:text-6xl font-serif mt-6 text-[#f5e6c8]">
        {mempelai?.nama_pria}
      </h2>

      <p className="text-[#C9A24A] text-3xl my-4">
        kaliyan
      </p>

      <h2 className="text-4xl md:text-6xl font-serif text-[#f5e6c8]">
        {mempelai?.nama_wanita}
      </h2>

      <p className="mt-8 text-gray-500">
        Matur nuwun awit saking rawuh saha
        donga pangestu panjenengan.
      </p>
    </section>

    {/* CREDIT */}
    <section className="py-32 text-center bg-black border-t border-[#C9A24A]/10">
<div className="mt-16 flex flex-col items-center gap-3 text-center">
  <p className="text-xs tracking-[0.4em] text-gray-500 uppercase">
    Crafted with cinematic love
  </p>

  <p className="text-[#C9A24A] font-serif text-lg">
    By Ganda Widinata
  </p>

  <a
    href="https://instagram.com/widinata08"
    target="_blank"
    className="text-sm text-gray-400 flex items-center gap-2 hover:text-[#C9A24A] transition"
  >
    <svg
      className="w-4 h-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r="1" />
    </svg>
    @widinata08
  </a>
</div>
</section>

    <FloatingParticles />

    <MusicButton
      music={music}
      setMusic={setMusic}
    />

    <WhatsAppButton data={tamu} />
  </div>
);
}