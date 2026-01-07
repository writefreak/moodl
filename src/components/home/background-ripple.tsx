"use client";
import React from "react";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
import Header from "./header"; // import your header

export function BackgroundRipple() {
  return (
    <div className="relative flex md:min-h-screen w-full flex-col items-start justify-start overflow-hidden">
      <BackgroundRippleEffect />

      <div className="absolute top-0 left-0 w-full z-50">
        <Header />
      </div>

      <div className="md:pt-60 pt-40 w-full flex flex-col gap-5">
        <h2 className="relative font-arteksBold z-10 mx-auto max-w-4xl text-center text-3xl font-bold text-neutral-800 md:text-4xl lg:text-7xl dark:text-neutral-100">
          Hello, Welcome! <br />
          <span className="text-[#874eb1]"> What's your mood?</span>
        </h2>
        <p className="relative font-beVietnam z-10 mx-auto max-w-xl text-center text-neutral-800 dark:text-neutral-500 text-sm md:text-base">
          Choose a color that reflects how you feel, and let the <br />
          music play tracks that match your mood perfectly.
        </p>
      </div>
    </div>
  );
}
