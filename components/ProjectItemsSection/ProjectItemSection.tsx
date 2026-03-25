"use client";
import Link from "next/link";
import { env } from "process";
import { useEffect, useState } from "react";

interface ProjectItemProps {
  title: string;
  image: string;
  href: string;
  tags: string[];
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

export default function ProjectItemSection() {
  const [data, setData] = useState<Project[] | null>([]);
  const fetchData = async () => {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/projects`,
    );
    const result = await response.json();
    setData(result);
  };

  console.log(data);
  useEffect(() => {
    fetchData();
  }, []);

  if (!data) {
    return (
      <div className="bg-[#0b0b0b] min-h-screen flex items-center justify-center text-[#ccff00]">
        Loading experience...
      </div>
    );
  }

  return (
    <div className="mt-12 w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {data.map((project, index) => (
          <Link
            href={`/${project.id}`}
            key={index}
            className="flex flex-col group cursor-pointer"
          >
            <div className="w-full overflow-hidden rounded-[2rem] bg-[#1a1a1a]">
              <img
                src={`${process.env.NEXT_PUBLIC_API_URL}/storage/${project.thumbnail}`}
                alt={project.project_name}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out aspect-[4/3]"
              />
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <h3 className="text-3xl font-bold text-white group-hover:text-[#ccff00] transition-colors duration-300">
                {project.project_name}
              </h3>

              <div className="flex flex-wrap gap-2 mt-2">
                {project.project_teches.map((tech, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-4 py-1.5 rounded-full bg-[#111] border border-gray-800 text-gray-300 text-sm font-medium hover:border-gray-600 transition-colors"
                  >
                    {tech.tech_name}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
