"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { useUser } from "@/lib/useUser";

export default function Navbar() {
  const { user, role } = useUser();  // role loads from Firestore

  return (
    <nav className="w-full flex justify-between items-center p-5 backdrop-blur bg-black/30 text-white">
      <Link href="/" className="font-bold text-xl">GovAI</Link>

      <div className="flex items-center gap-6">
        <Link href="/submit">Submit Complaint</Link>

        {role === "admin" && (
          <Link
            href="/dashboard"
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg"
          >
            Admin Dashboard
          </Link>
        )}

        <ThemeToggle />
      </div>
    </nav>
  );
}
