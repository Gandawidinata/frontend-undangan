export default function SectionFade() {
  return (
    <div className="relative h-40 overflow-hidden -mt-20 -mb-20 z-20">
      <div
        className="
          absolute inset-0
          bg-gradient-to-b
          from-transparent
          via-[#0a0a0a]
          to-transparent
        "
      />
    </div>
  );
}