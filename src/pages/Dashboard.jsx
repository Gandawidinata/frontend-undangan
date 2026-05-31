import { useEffect, useState } from "react";
import {
  Users,
  Calendar,
  Image,
  MessageCircle,
  Heart,
  LogOut,
} from "lucide-react";

import api from "../api/axios";

export default function Dashboard() {

  const [stats, setStats] =
    useState({
      tamu: 0,
      hadir: 0,
      ucapan: 0,
      galeri: 0,
    });

  const [profile, setProfile] =
    useState(null);

  const [recentUcapan,
    setRecentUcapan] =
    useState([]);

  useEffect(() => {
    getDashboardData();
  }, []);

  const getDashboardData =
    async () => {

      try {

        const [
          tamu,
          rsvp,
          ucapan,
          galeri,
          user,
        ] = await Promise.all([
          api.get("/tamu"),
          api.get("/rsvp"),
          api.get("/ucapan"),
          api.get("/galeri"),
          api.get("/profile"),
        ]);

        setStats({
          tamu:
            tamu.data.length || 0,

          hadir:
            rsvp.data.filter(
              (item) =>
                item.kehadiran ===
                "Hadir"
            ).length,

          ucapan:
            ucapan.data.length || 0,

          galeri:
            galeri.data.length || 0,
        });

        setProfile(user.data);

        setRecentUcapan(
          ucapan.data.slice(0, 5)
        );

      } catch (error) {
        console.log(error);
      }
    };

  const logout = async () => {

    try {

      await api.post(
        "/logout"
      );

      localStorage.removeItem(
        "token"
      );

      window.location.href =
        "/login";

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50 flex">

      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-rose-100 shadow-lg hidden md:flex flex-col">

        <div className="p-8 border-b border-rose-100">
          <h1 className="text-2xl font-bold text-rose-500">
            EverAfter
          </h1>

          <p className="text-gray-500 text-sm">
            Invitation Admin
          </p>
        </div>

        <nav className="flex-1 p-5 space-y-2">

          <MenuItem
            icon={<Heart size={18} />}
            title="Dashboard"
            active
          />

          <MenuItem
            icon={<Users size={18} />}
            title="Mempelai"
          />

          <MenuItem
            icon={<Calendar size={18} />}
            title="Acara"
          />

          <MenuItem
            icon={<Image size={18} />}
            title="Galeri"
          />

          <MenuItem
            icon={<Users size={18} />}
            title="Tamu"
          />

          <MenuItem
            icon={
              <MessageCircle size={18} />
            }
            title="Ucapan"
          />
        </nav>

        <div className="p-5 border-t border-rose-100">
          <button
            onClick={logout}
            className="flex items-center gap-3 text-red-500 hover:bg-red-50 w-full rounded-xl p-3 transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8">

        <div className="bg-white rounded-3xl p-5 shadow-sm border border-rose-100 flex justify-between items-center">

          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Dashboard
            </h2>

            <p className="text-gray-500">
              Selamat datang,
              {profile?.name}
            </p>
          </div>

          <div className="w-12 h-12 rounded-full bg-rose-400 flex items-center justify-center text-white font-bold">
            {profile?.name?.charAt(
              0
            )}
          </div>
        </div>

        {/* Statistik */}
        <div className="grid md:grid-cols-4 gap-5 mt-8">

          <Card
            title="Total Tamu"
            total={stats.tamu}
          />

          <Card
            title="Konfirmasi Hadir"
            total={stats.hadir}
          />

          <Card
            title="Ucapan"
            total={stats.ucapan}
          />

          <Card
            title="Galeri"
            total={stats.galeri}
          />
        </div>

        {/* Recent Ucapan */}
        <div className="mt-8 bg-white rounded-3xl p-6 shadow-sm border border-rose-100">

          <h3 className="font-bold text-xl mb-5">
            Ucapan Terbaru
          </h3>

          <div className="space-y-4">

            {recentUcapan.map(
              (item, index) => (
                <UcapanCard
                  key={index}
                  name={
                    item.nama
                  }
                  text={
                    item.ucapan
                  }
                />
              )
            )}

          </div>
        </div>
      </main>
    </div>
  );
}

function MenuItem({
  icon,
  title,
  active
}) {
  return (
    <button
      className={`w-full flex items-center gap-3 p-4 rounded-2xl transition
      ${
        active
          ? "bg-rose-500 text-white"
          : "hover:bg-rose-50 text-gray-600"
      }`}
    >
      {icon}
      {title}
    </button>
  );
}

function Card({
  title,
  total
}) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-rose-100">
      <p className="text-gray-500">
        {title}
      </p>

      <h1 className="text-4xl font-bold mt-2">
        {total}
      </h1>
    </div>
  );
}

function UcapanCard({
  name,
  text
}) {
  return (
    <div className="border border-rose-100 rounded-2xl p-4">
      <h4 className="font-semibold">
        {name}
      </h4>

      <p className="text-gray-500 mt-1">
        {text}
      </p>
    </div>
  );
}
