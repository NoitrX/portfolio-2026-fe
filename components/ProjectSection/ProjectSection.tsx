"use client";
import Link from "next/link";
import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";

interface ProjectSectionProps {
  title: string;
  href: string;
  image: string;
  tags: string[];
  number: string;
}

export default function ProjectSection({
  title,
  image,
  number,
  tags,
}: ProjectSectionProps) {
  return (
    <div className="bg-black w-full py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative">
          <div className="w-full lg:w-1/2 z-10">
            <div className="flex items-start gap-4">
              <div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                  {title}
                </h2>

                <div className="flex flex-wrap gap-3 mt-8">
                  {tags.map((tag, index) => (
                    <div
                      key={index}
                      className="px-5 py-2 rounded-full bg-[#111] border border-gray-800 text-gray-300 text-sm flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00]"></span>
                      {tag}
                    </div>
                  ))}
                </div>

                <Link
                  href={'#works'}
                  className="mt-16 w-32 h-32 rounded-full border border-gray-800 flex flex-col items-center justify-center text-white cursor-pointer hover:border-[#ccff00] hover:bg-[#111] transition-all group duration-300"
                >
                  <span className="text-sm font-semibold tracking-wider">
                    View
                  </span>
                  <span className="text-sm font-semibold tracking-wider">
                    PROJECTS
                  </span>
                  <FiArrowUpRight className="text-[#ccff00] text-xl mt-1 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
          <div className="hidden lg:block absolute left-[45%] top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0">
            <span
              className="text-[180px] font-bold tracking-tighter"
              style={{
                WebkitTextStroke: "2px #222",
                color: "transparent",
              }}
            >
              {number}
            </span>
          </div>

          <div className="w-full lg:w-1/2 relative z-10 flex justify-end">
            <div className="bg-[#e5e5e5] rounded-[2rem] pt-6 pl-6 overflow-hidden w-full max-w-lg shadow-2xl relative">
              <Image
                src={image}
                alt="Project Preview"
                width={800}
                height={600}
                className="w-full h-auto object-cover rounded-tl-xl rounded-bl-none border-t border-l border-gray-300 shadow-xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
