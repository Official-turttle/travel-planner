"use client";

import { useRouter } from "next/navigation";
import { useTheme } from "@/src/hooks/useTheme";

export default function HomePage() {
  const router = useRouter();
  const { dark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-black dark:text-white">
          🌍 Travel Planner
        </h1>

        <div className="flex gap-3">
          <button
            onClick={toggleTheme}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded"
          >
            {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>

          <button
            onClick={() => router.push("/trips")}
            className="bg-black text-white px-4 py-2 rounded-lg"
          >
            View Trips
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow mb-6">
        <h2 className="text-xl font-semibold mb-2 text-black dark:text-white">
          Plan your next adventure ✈️
        </h2>

        <p className="text-gray-600 dark:text-gray-300">
          Organize trips, map destinations, track budgets, and sync with Google
          Calendar.
        </p>

        <div className="mt-4 flex gap-3">
          <button
            onClick={() => router.push("/trips/new")}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            + Create Trip
          </button>

          <button
            onClick={() => router.push("/map")}
            className="bg-gray-200 dark:bg-gray-700 px-4 py-2 rounded-lg"
          >
            Open Map
          </button>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <h3 className="text-gray-500">Total Trips</h3>
          <p className="text-2xl font-bold text-black dark:text-white">0</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <h3 className="text-gray-500">Active Budget</h3>
          <p className="text-2xl font-bold text-black dark:text-white">RM 0</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <h3 className="text-gray-500">Places Saved</h3>
          <p className="text-2xl font-bold text-black dark:text-white">0</p>
        </div>
      </section>

      {/* Future Section */}
      <section className="mt-8 bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
        <h3 className="font-semibold mb-2 text-black dark:text-white">
          📌 Upcoming Feature
        </h3>
        <p className="text-gray-600 dark:text-gray-300">
          Google Maps route planning + real-time itinerary builder
        </p>
      </section>
    </div>
  );
}
