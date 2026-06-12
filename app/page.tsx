"use client";

import { motion } from "framer-motion";
import {
  Star,
  MapPin,
  Mountain,
  BedDouble,
  Calendar,
  Users,
} from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070&auto=format&fit=crop')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        {/* Navbar */}
        <nav className="flex items-center justify-between py-6">
          <h1 className="text-2xl font-bold text-white">
            Mountain <span className="text-yellow-500">Nest</span>
          </h1>

          <button className="rounded-full bg-yellow-500 px-5 py-2 font-medium text-black transition hover:bg-yellow-400">
            Book Now
          </button>
        </nav>

        {/* Hero */}
        <section className="flex min-h-[85vh] flex-col items-center justify-center gap-12 lg:flex-row">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <div className="mb-5 inline-flex rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-sm text-yellow-400 backdrop-blur-md">
              Luxury Mountain Hospitality
            </div>

            <h1 className="mb-6 text-5xl font-bold leading-tight text-white md:text-7xl">
              Experience The Beauty Of The Himalayas
            </h1>

            <p className="mb-8 text-lg text-gray-300 md:text-xl">
              Premium hotel and homestay experiences designed for comfort,
              relaxation and unforgettable mountain views.
            </p>

            <div className="mb-10 flex flex-wrap gap-4">
              <button className="rounded-full bg-yellow-500 px-8 py-4 font-semibold text-black transition hover:scale-105">
                Book Your Stay
              </button>

              <button className="rounded-full border border-white/20 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition hover:bg-white/20">
                Explore Rooms
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 gap-4 text-white md:grid-cols-4">
              <div className="flex items-center gap-2">
                <Star size={18} className="text-yellow-500" />
                <span>4.9 Rating</span>
              </div>

              <div className="flex items-center gap-2">
                <Mountain size={18} className="text-yellow-500" />
                <span>Views</span>
              </div>

              <div className="flex items-center gap-2">
                <BedDouble size={18} className="text-yellow-500" />
                <span>Luxury Rooms</span>
              </div>

              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-yellow-500" />
                <span>Shimla</span>
              </div>
            </div>
          </motion.div>

          {/* Booking Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-md"
          >
            <div className="rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
              <h3 className="mb-6 text-2xl font-bold text-white">
                Book Your Stay
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm text-gray-300">
                    <Calendar size={16} />
                    Check In
                  </label>

                  <input
                    type="date"
                    className="w-full rounded-xl border border-white/10 bg-black/20 p-3 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm text-gray-300">
                    <Calendar size={16} />
                    Check Out
                  </label>

                  <input
                    type="date"
                    className="w-full rounded-xl border border-white/10 bg-black/20 p-3 text-white outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm text-gray-300">
                    <Users size={16} />
                    Guests
                  </label>

                  <select className="w-full rounded-xl border border-white/10 bg-black/20 p-3 text-white outline-none">
                    <option>1 Guest</option>
                    <option>2 Guests</option>
                    <option>3 Guests</option>
                    <option>4 Guests</option>
                  </select>
                </div>

                <button className="mt-4 w-full rounded-xl bg-yellow-500 py-4 font-semibold text-black transition hover:bg-yellow-400">
                  Search Availability
                </button>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}