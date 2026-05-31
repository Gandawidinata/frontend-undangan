import { useEffect, useState } from "react";

export default function FloatingParticles() {
  const [flowers, setFlowers] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setFlowers((prev) => [
        ...prev,
        {
          id: Math.random(),
          left: Math.random() * 100,
          duration: 5 + Math.random() * 5,
        },
      ]);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {flowers.map((f) => (
        <div
          key={f.id}
          className="absolute text-pink-300 text-xl animate-bounce"
          style={{
            left: `${f.left}%`,
            top: "-10%",
            animation: `fall ${f.duration}s linear forwards`,
          }}
        >
          🌸
        </div>
      ))}

      <style>
        {`
          @keyframes fall {
            to {
              transform: translateY(120vh) rotate(360deg);
              opacity: 0;
            }
          }
        `}
      </style>
    </div>
  );
}