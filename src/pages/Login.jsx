import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, Heart } from "lucide-react";
import { motion } from "framer-motion";
import api from "../api/axios";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response =
        await api.post(
          "/login",
          {
            email,
            password,
          }
        );

      localStorage.setItem(
        "token",
        response.data.token
      );

      navigate("/dashboard");

    } catch (err) {
      setError(
        err.response?.data
          ?.message ||
          "Login gagal"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-white to-amber-100 flex items-center justify-center p-4">

      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.5,
        }}
        className="bg-white/70 backdrop-blur-xl shadow-2xl rounded-[30px] overflow-hidden grid md:grid-cols-2 w-full max-w-5xl"
      >

        {/* Left Side */}
        <div className="hidden md:flex bg-gradient-to-br from-rose-400 to-pink-500 text-white flex-col justify-center items-center p-12 relative">

          <div className="absolute top-10 left-10 opacity-20">
            <Heart size={120} />
          </div>

          <h1 className="text-5xl font-bold mb-4">
            Wedding Admin
          </h1>

          <p className="text-lg text-center opacity-90">
            Kelola undangan digital
            premium dengan mudah.
          </p>
        </div>

        {/* Right Side */}
        <div className="p-10 md:p-14">

          <h2 className="text-4xl font-bold text-gray-800 mb-2">
            Login Admin
          </h2>

          <p className="text-gray-500 mb-8">
            Masuk untuk mengelola
            undangan digital
          </p>

          {error && (
            <div className="bg-red-100 text-red-600 p-3 rounded-xl mb-5">
              {error}
            </div>
          )}

          <form
            onSubmit={
              handleLogin
            }
            className="space-y-5"
          >

            <div className="relative">
              <Mail
                className="absolute left-4 top-4 text-gray-400"
                size={20}
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full pl-12 p-4 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-rose-300"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
              />
            </div>

            <div className="relative">
              <Lock
                className="absolute left-4 top-4 text-gray-400"
                size={20}
              />

              <input
                type="password"
                placeholder="Password"
                className="w-full pl-12 p-4 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-rose-300"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:scale-[1.02] transition text-white font-semibold py-4 rounded-2xl shadow-lg"
            >
              {loading
                ? "Loading..."
                : "Login"}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}