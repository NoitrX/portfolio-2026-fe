import React from "react";
import Image from "next/image";
import HireButton from "../HireButton/HireButton";

const HeroSection = () => {
  return (
    <div>
      {" "}
      <div className="absolute top-0 left-1/2 h-full w-full max-w-md -translate-x-1/2 md:max-w-lg lg:max-w-xl">
        <Image
          src="/assets/image_generate.png"
          alt="Naufhal Zakwan"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto text-white px-4 sm:px-6 lg:px-8 pt-40 md:pt-72 pb-20 pointer-events-none">
        <div className="flex flex-col items-start w-full">
          <h1 className="text-5xl sm:text-7xl md:text-[96px] font-semibold leading-none tracking-tight">
            I&apos;m Naufhal
          </h1>
          <h1 className="text-5xl sm:text-7xl md:text-[96px] font-semibold mt-2 md:mt-4 leading-none tracking-tight">
            Zakwan
          </h1>
          <p className="text-start max-w-lg md:max-w-xl w-full text-base sm:text-lg text-gray-300 mt-6 md:mt-8 pointer-events-auto">
            I&apos;ve worked remotely with global teams, consulted with innovative
            startups, and partnered with creative impactful digital solutions
            for diverse business and consumer needs.
          </p>
          <div className="pointer-events-auto">
            <HireButton />
          </div>
        </div>
      </div>
      <div className="absolute bottom-10 md:bottom-16 left-0 right-0 z-10 pointer-events-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-end">
          <div className="flex flex-col items-end">
            <h2 className="text-5xl sm:text-7xl md:text-[96px] font-semibold leading-none tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.8)] md:[-webkit-text-stroke:2px_rgba(255,255,255,0.8)]">
              Fullstack
            </h2>
            <h2 className="text-5xl sm:text-7xl md:text-[96px] font-semibold mt-1 leading-none tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.8)] md:[-webkit-text-stroke:2px_rgba(255,255,255,0.8)]">
              Developer
            </h2>
            <p className="text-xl md:text-3xl font-semibold mt-3 text-white tracking-wide">
              Based in Indonesia
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
