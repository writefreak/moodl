import React from "react";
import { BackgroundGradientAnimation } from "../ui/background-gradient-animation";
import Header from "./header";

export function BackgroundGradient() {
  return (
    <div className="relative overflow-x-hidden">
      {/* Header on top */}
      <div className="absolute top-0 left-0 w-full z-50">
        <Header />
      </div>

      {/* Gradient animation behind */}
      <BackgroundGradientAnimation>
        <div className="absolute inset-0 flex items-center justify-center text-white font-bold pointer-events-none text-3xl text-center md:text-4xl lg:text-7xl">
          <div className="bg-clidiv-text text-transparent drop-shadow-2xl bg-linear-to-b from-white/80 to-white/20"></div>
        </div>
      </BackgroundGradientAnimation>
    </div>
  );
}
