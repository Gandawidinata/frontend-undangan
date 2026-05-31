import { motion } from "framer-motion";

export default function Scene({ children }) {
  return (
    <section className="relative overflow-hidden">

      {/* fade atas */}
      <div className="
        absolute top-0 left-0 w-full h-24 z-10
        bg-gradient-to-b
        from-black
        to-transparent
        pointer-events-none
      " />

      {children}

      {/* fade bawah */}
      <div className="
        absolute bottom-0 left-0 w-full h-24 z-10
        bg-gradient-to-t
        from-black
        to-transparent
        pointer-events-none
      " />
    </section>
  );
}