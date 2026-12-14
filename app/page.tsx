"use client";
import Navbar from "@/components/Navbar/Navbar";
import { useEffect, useState } from "react";

import HeroSection from "@/components/HeroSection/HeroSection";
import ScrollingBanner from "@/components/ScrollingBanner/ScrollingBanner";
import { FaArrowUp, FaDownload, FaLayerGroup } from "react-icons/fa";
import ProjectSection from "@/components/ProjectSection/ProjectSection";
import ProjectItemSection from "@/components/ProjectItemsSection/ProjectItemSection";
import Footer from "@/components/Footer/Footer";
import TimelineSection from "@/components/TimeLineSection/TimeLineSection";


interface CvData {
  id: number;
  title: string;
  file_path: string;
  file_url: string;
  download_url: string;
  file_name: string;
  status: boolean;
}

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [cvData, setCvData] = useState<CvData | null>(null);
  const [cvLoading, setCvLoading] = useState(true);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const fetchCv = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/cv`
        );
        if (!response.ok) {
          setCvData(null);
          return;
        }
        const result = await response.json();
        if (result?.active && result?.data) {
          setCvData(result.data);
        } else {
          setCvData(null);
        }
      } catch {
        setCvData(null);
      } finally {
        setCvLoading(false);
      }
    };

    fetchCv();
  }, []);

  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <div>
      <div className="bg-black min-h-screen relative overflow-hidden">
        <div className="relative z-50">
          <Navbar isOpen={isOpen} handleToggle={handleToggle} />
        </div>
        <HeroSection />

        {/* About Me Section */}
      </div>
      <ScrollingBanner />
      <div className="bg-black ">
        {/* About Me */}
        <div className="max-w-7xl text-white mx-auto px-4 sm:px-6 py-6 sm:py-8 lg:px-8 ">
          <div className="flex lg:flex-row flex-col gap-12" id="about">
            {/* Gambar */}
            <div className="w-full lg:w-1/2 flex">
              <img
                src="/assets/profile_linkedin.png"
                alt="Naufhal Zakwan"
                className="w-full object-cover"
              />
            </div>
            <div className="flex flex-col w-full">
              <div className="border w-fit flex items-center gap-2 border-white/30 font-semibold text-white px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-base">
                <span className="bg-[#ccff00] shadow shadow-[#ccff00] rounded-full w-2 h-2"></span>
                <span className="hidden sm:inline">About Me</span>
                <span className="sm:hidden">About Me</span>
              </div>
              <h4 className="text-7xl mt-3 font-semibold text-white">
                About <span className="text-[#ccff00]">Me</span>
              </h4>
              <div className="mt-4">
                I'am Fullstack Developer Within 2 Years Experience, Passionate
                about building scalable web applications that solve your
                bussiness problems
              </div>

              <div className="text-gray-400 mt-4">
                Based In Bogor, Indonesia. I've Spent over 2 years architecting
                robust systems from the database layer to user interface. My
                approach on performance, accessibility and clean code that
                scales with business growth.
              </div>

              <div className="text-gray-400 mt-4">
                Experienced in delivering business solutions across insurance,
                healthcare, and e-commerce industries. I translate complex
                business requirements into scalable, secure, and
                high-performance web applications.
              </div>

              <div className="flex items-center gap-3 mt-4 text-lg">
                <FaLayerGroup className="text-[#ccff00]" />
                <span className="font-semibold">Core Technologies</span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mt-4">
                <span className="bg-slate-900 px-4 py-2 font-semibold text-center rounded-lg">
                  React
                </span>
                <span className="bg-slate-900 px-4 py-2 font-semibold text-center rounded-lg">
                  Node JS
                </span>
                <span className="bg-slate-900 px-4 py-2 font-semibold text-center rounded-lg">
                  PostgreeSQL
                </span>
                <span className="bg-slate-900 px-4 py-2 font-semibold text-center rounded-lg">
                  Typescript
                </span>
                <span className="bg-slate-900 px-4 py-2 font-semibold text-center rounded-lg">
                  PHP
                </span>
                <span className="bg-slate-900 px-4 py-2 font-semibold text-center rounded-lg">
                  Laravel
                </span>
                <span className="bg-slate-900 px-4 py-2 font-semibold text-center rounded-lg">
                  Flutter
                </span>
                <span className="bg-slate-900 px-4 py-2 font-semibold text-center rounded-lg">
                  Firebase
                </span>
                <span className="bg-slate-900 px-4 py-2 font-semibold text-center rounded-lg">
                  Next JS
                </span>
                <span className="bg-slate-900 px-4 py-2 font-semibold text-center rounded-lg">
                  Mysql
                </span>
                <span className="bg-slate-900 px-4 py-2 font-semibold text-center rounded-lg">
                  Livewire
                </span>
                <span className="bg-slate-900 px-4 py-2 font-semibold text-center rounded-lg">
                  Alpine JS
                </span>
                <span className="bg-slate-900 px-4 py-2 font-semibold text-center rounded-lg">
                  Linux
                </span>
                <span className="bg-slate-900 text-sm px-4 py-2 font-semibold text-center rounded-lg">
                  Websocket (Laravel Echo & Reverb)
                </span>
              </div>

              {!cvLoading && cvData && (
                <div className="flex items-center gap-3">
                  <a
                    href={`${process.env.NEXT_PUBLIC_API_URL}/api/cv/download`}
                    download={cvData.file_name}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md gap-4 mt-8 flex w-fit items-center overflow-hidden  bg-[#ccff00] px-6 py-2.5 text-base font-semibold text-black transition-colors hover:bg-white md:px-8 md:py-3"
                  >
                    <FaDownload />
                    Download CV
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className="mt-12" id="resume">
            <div className="border w-fit flex items-center gap-2 border-white/30 font-semibold text-white px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-base">
              <span className="bg-[#ccff00] shadow shadow-[#ccff00] rounded-full w-2 h-2"></span>
              <span className="hidden sm:inline">Education & Experience</span>
              <span className="sm:hidden">Education & Experience</span>
            </div>
            <TimelineSection />
          </div>

          <div className="mt-12" id="services">
            <div className="border w-fit flex items-center gap-2 border-white/30 font-semibold text-white px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-base">
              <span className="bg-[#ccff00] shadow shadow-[#ccff00] rounded-full w-2 h-2"></span>
              <span className="hidden sm:inline">Our Services</span>
              <span className="sm:hidden">Our Services</span>
            </div>

            <hr className="border border-white/20 w-full mt-6" />
            <div className="flex flex-col gap-4">
              <ProjectSection
                title="UI-UX"
                href="/projects/web-design"
                image="/assets/ui_ux_thumbnail.png"
                tags={["UI/UX", "Figma", "Web-Design", "Mobile App-Design"]}
                number="01"
              />
              <hr className="border border-white/20 w-full mt-6" />
              <ProjectSection
                title="Website-Development"
                href="/projects/website"
                image="/assets/webdev_thumbnail.png"
                tags={["Front-End", "Backend", "Database"]}
                number="02"
              />
              <hr className="border border-white/20 w-full mt-6" />
              {/* <ProjectSection
                title="Mobile-Apps Development"
                href="/projects/mobileapps"
                image="https://placehold.co/800x600/d4d4d4/333?text=Project+Dashboard"
                tags={["Flutter", "React Native", "Firebase"]}
                number="03"
              /> */}
              {/* <hr className="border border-white/20 w-full mt-6" /> */}
            </div>
          </div>

          <div className="mt-12" id="works">
            <div className="border w-fit flex items-center gap-2 border-white/30 font-semibold text-white px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-base">
              <span className="bg-[#ccff00] shadow shadow-[#ccff00] rounded-full w-2 h-2"></span>
              <span className="hidden sm:inline">Our Works</span>
              <span className="sm:hidden">Our Works</span>
            </div>
            <ProjectItemSection />
          </div>
        </div>
        <div className="mt-12">
          <Footer />
        </div>
        {isScrolled && (
          <button
            onClick={scrollToTop}
            className=" cursor-pointer fixed bottom-6 right-6 w-12 h-12 rounded-full border bg-[#ccff00] border-[#ccff00] text-black flex items-center justify-center hover:bg-[#ccff00] hover:text-black transition-colors z-50 group"
          >
            <FaArrowUp className="group-hover:-translate-y-1 transition-transform" />
          </button>
        )}
      </div>
    </div>
  );
}
