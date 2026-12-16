"use client";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import React, { useState, useEffect } from "react";
import { FaExternalLinkAlt, FaArrowUp, FaArrowLeft } from "react-icons/fa";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Markdown from "react-markdown";

interface Features {
  id: number | string;
  feature_name: string;
  description: string;
}

interface Photo {
  id: number | string;
  image: string;
  description?: string;
}

interface Tech {
  id: number | string;
  tech_name: string;
}

interface Project {
  id: number | string;
  project_name: string;
  description: string;
  start_date: string;
  end_date: string;
  thumbnail: string;
  website_link: string;
  project_photos: Photo[];
  project_features: Features[];
  project_teches: Tech[];
}

export default function DetailProject() {
  const params = useParams();
  const id = params.id;

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [data, setData] = useState<Project | null>(null);

  const handleToggle = () => setIsOpen(!isOpen);
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  useEffect(() => {
    let isMounted = true;
    const fetchProjectData = async () => {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/projects/${id}`,
      );
      const result = await response.json();
      if (isMounted) {
        setData(result);
      }
    };

    fetchProjectData();
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      isMounted = false;
      window.removeEventListener("scroll", handleScroll);
    };
  }, [id]);

  if (!data) {
    return (
      <div className="bg-[#0b0b0b] min-h-screen flex items-center justify-center text-[#ccff00]">
        Loading experience...
      </div>
    );
  }

  return (
    <div className="bg-[#0b0b0b] min-h-screen relative text-white font-sans">
      <div className="relative z-50">
        <Navbar isOpen={isOpen} handleToggle={handleToggle} />
      </div>
      <div className="relative w-full h-[60vh] lg:h-[80vh] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={`${process.env.NEXT_PUBLIC_API_URL}/storage/${data.thumbnail}`}
            alt={data.project_name}
            fill
            unoptimized
            className="object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-[#0b0b0b]/60 to-transparent"></div>
        </div>
        <div className="absolute bottom-0 w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            <Link
              href={"/"}
              className="inline-flex items-center gap-2 text-white/70 hover:text-[#ccff00] transition-colors duration-300 mb-8 font-medium text-sm cursor-pointer"
            >
              <FaArrowLeft size={14} />
              Back to Projects
            </Link>
            <p className="text-[#ccff00] text-sm tracking-widest uppercase font-semibold mb-4">
              Archive Collection // {data.start_date.split(" ")}
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8">
              {data.project_name}
            </h1>

            <a
              href={data.website_link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-[#1a1a1a] hover:bg-white hover:text-black border border-white/10 transition-all duration-300 px-6 py-3 rounded-full text-sm font-medium"
            >
              Launch Experience <FaExternalLinkAlt size={12} />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row gap-16 mb-32">
          <div className="w-full lg:w-2/3">
            <div className="border w-fit flex items-center gap-2 border-white/30 font-semibold text-white px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-base mb-6">
              <span className="bg-[#ccff00] shadow shadow-[#ccff00] rounded-full w-2 h-2"></span>
              <span>Naufhal Zakwan</span>
            </div>
            <div className="text-gray-400 text-lg md:text-xl leading-relaxed">
              <Markdown>{data.description}</Markdown>
            </div>
          </div>
          <div className="w-full lg:w-1/3 flex flex-col gap-10">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-gray-500 font-semibold mb-4">
                Core Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {data.project_teches.map((tech, idx) => (
                  <span
                    key={idx}
                    className="bg-[#151515] border border-white/5 text-gray-300 px-3 py-1.5 text-sm rounded-md"
                  >
                    {tech.tech_name}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-12">
              <div>
                <h4 className="text-xs uppercase tracking-widest text-gray-500 font-semibold mb-2">
                  Commenced
                </h4>
                <p className="font-medium">{data.start_date}</p>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-gray-500 font-semibold mb-2">
                  Concluded
                </h4>
                <p className="font-medium">{data.end_date}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mb-32">
          <div className="mb-10">
            <h2 className="text-3xl font-bold mb-3">Functional Artifacts</h2>
            <p className="text-gray-500">
              Detailed features engineered for this project.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.project_features.map((feature, idx) => (
              <div
                key={idx}
                className={`bg-[#121212] border border-white/5 rounded-2xl p-8 hover:bg-[#181818] transition-colors ${idx === 0 ? "md:col-span-2 lg:col-span-2" : ""} ${idx === 3 ? "md:col-span-2 lg:col-span-2" : ""}`}
              >
                <div className="w-10 h-10 bg-[#1a1a1a] rounded-lg flex items-center justify-center mb-6 text-[#ccff00]">
                  ✦
                </div>
                <h3 className="text-xl font-bold mb-3">
                  {feature.feature_name}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="text-center mb-16">
            <p className="text-[#ccff00] text-xs font-semibold tracking-widest uppercase mb-2">
              Visual Evidence
            </p>
            <h2 className="text-4xl font-bold">The Exhibition</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.project_photos.map((photo, idx) => (
              <div key={idx} className="group flex flex-col gap-3">
                <div className="relative overflow-hidden rounded-xl bg-[#121212] h-[300px] md:h-[400px]">
                  <Image
                    src={`${process.env.NEXT_PUBLIC_API_URL}/storage/${photo.image}`}
                    alt={photo.description || data.project_name}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                {photo.description && (
                  <div>
                    <h4 className="font-semibold text-lg">
                      {photo.description}
                    </h4>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
      {isScrolled && (
        <button
          onClick={scrollToTop}
          className="cursor-pointer fixed bottom-6 right-6 w-12 h-12 rounded-full bg-[#ccff00] text-black flex items-center justify-center hover:bg-white transition-colors z-50 group"
        >
          <FaArrowUp className="group-hover:-translate-y-1 transition-transform" />
        </button>
      )}
    </div>
  );
}
