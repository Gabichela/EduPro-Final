// src/pages/Home.tsx (forzar visibilidad)
import React from "react";
import PromoBar from "../components/PromoBar";
import Hero from "../components/layout/Hero";
import { Advantages } from "../components/Advantages";
import CoursesGrid from "../components/CoursesGrid";
import { Testimonials } from "../components/Testimonials";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <PromoBar />
      <Hero />
      <Advantages />
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <CoursesGrid />
      </div>
      <Testimonials />
    </div>

    
  );
}












