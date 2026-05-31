import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

export default function ParallaxHero({
  children,
}) {
  const { scrollY } = useScroll();

  // background move
  const yBg = useTransform(
    scrollY,
    [0, 800],
    [0, 180]
  );

  // foreground move
  const yContent = useTransform(
    scrollY,
    [0, 800],
    [0, -90]
  );

  // subtle zoom
  const scaleBg = useTransform(
    scrollY,
    [0, 800],
    [1.1, 1.22]
  );

  // cinematic fade
  const opacityHero = useTransform(
    scrollY,
    [0, 500],
    [1, 0.3]
  );

  return (
    <motion.section
      style={{ opacity: opacityHero }}
      className="
        relative
        h-screen
        overflow-hidden
        bg-black
      "
    >

      {/* BACKGROUND */}
      <motion.div
        style={{
          y: yBg,
          scale: scaleBg,
        }}
        className="absolute inset-0"
      >
        <img
          src="/keraton-bg.jpg"
          alt="Keraton"
          className="
            w-full
            h-full
            object-cover
          "
        />
      </motion.div>

      {/* BATIK TEXTURE */}
      <motion.div
        style={{
          y: useTransform(
            scrollY,
            [0, 800],
            [0, 60]
          ),
        }}
        className="
          absolute inset-0
          opacity-[0.04]
          bg-[url('/batik.png')]
          bg-cover
        "
      />

      {/* VIGNETTE */}
      <div
        className="
          absolute inset-0
          bg-[radial-gradient(circle,transparent_20%,black_95%)]
        "
      />

      {/* CINEMATIC OVERLAY */}
      <div
        className="
          absolute inset-0
          bg-gradient-to-b
          from-black/20
          via-black/35
          to-black/85
        "
      />

      {/* GOLD LIGHT */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.08, 0.14, 0.08],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          top-1/2 left-1/2
          w-[750px]
          h-[750px]
          bg-[#C9A24A]
          blur-[180px]
          rounded-full
          -translate-x-1/2
          -translate-y-1/2
        "
      />

      {/* CONTENT */}
      <motion.div
        style={{ y: yContent }}
        className="
          relative z-10
          h-full
          flex
          items-center
          justify-center
        "
      >
        {children}
      </motion.div>

      {/* BOTTOM SHADOW */}
      <div
        className="
          absolute
          bottom-0
          left-0
          w-full
          h-44
          bg-gradient-to-t
          from-black
          to-transparent
          z-20
        "
      />

    </motion.section>
  );
}