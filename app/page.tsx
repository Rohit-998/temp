"use client";

import { MotionDiv } from "@/components/MotionDiv";
import Navbar from "@/components/Navbar";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-neutral-900 to-black text-white">
      <Navbar />

      {/* HERO */}
      <section className="flex flex-col items-center text-center mt-32 px-6">
        <MotionDiv className="text-6xl font-bold">
          AI-Powered Grievance Redressal
        </MotionDiv>

        <MotionDiv delay={0.2} className="text-gray-300 mt-4 max-w-2xl">
          An intelligent system that automatically classifies, analyzes and
          prioritizes citizen complaints to help authorities respond faster.
        </MotionDiv>

        <Link
          href="/submit"
          className="mt-10 px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-xl flex items-center gap-2 text-lg"
        >
          Submit Grievance <ArrowRight size={20} />
        </Link>
      </section>

      {/* 3D Animated Background */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <iframe
          src="https://my.spline.design/3dscene-url/"
          className="w-full h-full border-none"
        />
      </div>
    </main>
  );
}
