import {
  useEffect,
  useState,
  useRef,
} from "react";

import api from "../api/axios";
import {
  motion,
  AnimatePresence,
} from "framer-motion";
import echo from "../echo";

import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/id";

dayjs.extend(relativeTime);
dayjs.locale("id");

export default function Wishes() {
  const [wishes, setWishes] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [newWishId, setNewWishId] =
    useState(null);

  const bottomRef = useRef(null);

  const [form, setForm] =
    useState({
      nama: "",
      pesan: "",
    });

  // smooth scroll
  const scrollToBottom = () => {
    setTimeout(() => {
      bottomRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    }, 200);
  };

  // fetch data awal
  const fetchWishes = async () => {
    try {
      const res =
        await api.get("/ucapan");

      setWishes(
        res.data.reverse()
      );
    } catch (err) {
      console.log(err);
    }
  };

  // realtime listener
  useEffect(() => {
    fetchWishes();

    echo
      .channel(
        "ucapan-channel"
      )
      .listen(
        ".ucapan.created",
        (e) => {

          setNewWishId(
            e.ucapan.id
          );

          setWishes(
            (prev) => [
              e.ucapan,
              ...prev,
            ]
          );

          scrollToBottom();

          setTimeout(() => {
            setNewWishId(
              null
            );
          }, 1800);
        }
      );

    return () => {
      echo.leave(
        "ucapan-channel"
      );
    };
  }, []);

  // kirim ucapan
  const sendWish =
    async () => {

      if (
        !form.nama ||
        !form.pesan
      ) {
        alert(
          "Isi nama & ucapan 💌"
        );
        return;
      }

      try {
        setLoading(true);

        // sound paper ink
        const paperSound =
          new Audio(
            "/paper.mp3"
          );

        paperSound.volume =
          0.15;

        paperSound.play();

        await api.post(
          "/ucapan",
          form
        );

        setForm({
          nama: "",
          pesan: "",
        });

      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

  return (
    <section className="relative py-32 bg-gradient-to-b from-black via-[#1a1a1a] to-black overflow-hidden">

      {/* GOLD GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#C9A24A] opacity-10 blur-[180px] rounded-full" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">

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
            duration: 1,
          }}
          className="text-center mb-14"
        >
          <p className="tracking-[0.4em] text-[#C9A24A] text-sm uppercase">
            Wedding Wishes
          </p>

          <h2 className="text-4xl md:text-5xl font-serif text-white mt-4">
            Kirim Doa &
            Ucapan
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* FORM */}
          <motion.div
            initial={{
              opacity: 0,
              x: -50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 1,
            }}
            className="
              bg-white/10
              backdrop-blur-2xl
              border border-white/10
              rounded-[30px]
              p-8
              shadow-[0_0_60px_rgba(201,162,74,0.15)]
            "
          >

            <h3 className="text-[#C9A24A] text-xl mb-6 tracking-widest">
              Leave Your Wishes
            </h3>

            <div className="space-y-4">

              <input
                value={
                  form.nama
                }
                placeholder="Nama Tamu"
                onChange={(e) =>
                  setForm({
                    ...form,
                    nama:
                      e.target
                        .value,
                  })
                }
                className="
                  w-full p-4
                  rounded-2xl
                  bg-white/5
                  border border-[#C9A24A]/20
                  text-white
                "
              />

              <textarea
                value={
                  form.pesan
                }
                placeholder="Tulis doa terbaik..."
                onChange={(e) =>
                  setForm({
                    ...form,
                    pesan:
                      e.target
                        .value,
                  })
                }
                className="
                  w-full h-40
                  p-4 rounded-2xl
                  bg-white/5
                  border border-[#C9A24A]/20
                  text-white
                  resize-none
                "
              />

              {/* COUNTER */}
              <div className="
                flex items-center
                justify-between
                rounded-full
                border border-[#C9A24A]/20
                bg-white/[0.05]
                px-5 py-3
              ">
                <div>
                  <p className="text-[#C9A24A] text-sm uppercase tracking-[0.3em]">
                    Guestbook Live
                  </p>

                  <h3 className="text-white text-lg">
                    {
                      wishes.length
                    }{" "}
                    Doa &
                    Ucapan
                    Terkirim
                  </h3>
                </div>

                <motion.div
                  animate={{
                    scale: [
                      1,
                      1.3,
                      1,
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat:
                      Infinity,
                  }}
                  className="
                    w-3 h-3
                    rounded-full
                    bg-[#C9A24A]
                  "
                />
              </div>

              <motion.button
                whileHover={{
                  scale: 1.02,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                onClick={
                  sendWish
                }
                disabled={
                  loading
                }
                className="
                  w-full py-4
                  rounded-full
                  bg-[#C9A24A]
                  text-black
                  font-semibold
                "
              >
                {loading
                  ? "Mengirim..."
                  : "Kirim Ucapan 💌"}
              </motion.button>
            </div>
          </motion.div>

          {/* GUESTBOOK */}
          <motion.div
            className="
              h-[600px]
              overflow-y-auto
              pr-2
              space-y-4
            "
          >
            <AnimatePresence>
              {wishes.map(
                (wish) => (
                  <motion.div
                    key={
                      wish.id
                    }

                    initial={{
                      opacity: 0,
                      scale: 0.85,
                      y: 80,
                      filter:
                        "blur(12px)",
                    }}

                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: 0,
                      filter:
                        "blur(0px)",
                    }}

                    transition={{
                      duration: 0.8,
                    }}

                    className="
                      relative
                      overflow-hidden
                      bg-white/10
                      backdrop-blur-xl
                      border border-white/10
                      rounded-[28px]
                      p-5
                    "
                  >

                    {/* shimmer */}
                    {newWishId ===
                      wish.id && (
                      <motion.div
                        initial={{
                          x: "-120%",
                        }}
                        animate={{
                          x: "120%",
                        }}
                        transition={{
                          duration: 1.5,
                        }}
                        className="
                          absolute inset-y-0
                          w-40
                          bg-gradient-to-r
                          from-transparent
                          via-[#C9A24A]/30
                          to-transparent
                          blur-xl
                          rotate-12
                        "
                      />
                    )}

                    <div className="flex items-center gap-4">

                      <div className="
                        w-14 h-14
                        rounded-full
                        bg-[#C9A24A]
                        text-black
                        flex items-center
                        justify-center
                        font-bold
                      ">
                        {wish.nama
                          ?.charAt(
                            0
                          )
                          .toUpperCase()}
                      </div>

                      <div>
                        <h3 className="font-semibold text-white">
                          {
                            wish.nama
                          }
                        </h3>

                        <p className="text-xs text-[#C9A24A]/70 italic">
                           ✦ {dayjs(
                               wish.created_at
                                ).format(
                                "DD MMM YYYY • HH:mm"
                                )}
                      </p>
                      </div>
                    </div>

                    <p className="mt-4 text-gray-300">
                      {
                        wish.pesan
                      }
                    </p>
                  </motion.div>
                )
              )}
            </AnimatePresence>

            <div
              ref={
                bottomRef
              }
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}