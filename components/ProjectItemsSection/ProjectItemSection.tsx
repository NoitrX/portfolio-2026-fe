"use client";
import Link from "next/link";

interface ProjectItemProps {
  title: string;
  image: string;
  href: string;
  tags: string[];
}

const projectsData: ProjectItemProps[] = [
  {
    title: "Viola E-Commerce Redesign",
    image: "https://placehold.co/800x600/333/fff?text=Laptop+Mockup+1", 
    href: "/projects/viola",
    tags: ["UI/UX", "Web Application", "Figma"],
  },
  {
    title: "Nhost Cloud Hosting Platform",
    image: "https://placehold.co/800x600/444/fff?text=Laptop+Mockup+2", 
    href: "/projects/nhost",
    tags: ["Frontend", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Portfolio Minimalist",
    image: "https://placehold.co/800x600/555/fff?text=Laptop+Mockup+3", 
    href: "/projects/portfolio",
    tags: ["Web Design", "Framer Motion"],
  },
  {
    title: "Healthcare Dashboard",
    image: "https://placehold.co/800x600/666/fff?text=Laptop+Mockup+4",
    href: "/projects/healthcare",
    tags: ["Dashboard", "React", "PostgreSQL"],
  },
];

export default function ProjectItemSection() {
  return (
    <div className="mt-12 w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {projectsData.map((project, index) => (
          <div key={index} className="flex flex-col group cursor-pointer">
            
            <div className="w-full overflow-hidden rounded-[2rem] bg-[#1a1a1a]">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out aspect-[4/3]"
              />
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <Link href={project.href}>
                <h3 className="text-3xl font-bold text-white group-hover:text-[#ccff00] transition-colors duration-300">
                  {project.title}
                </h3>
              </Link>
              

              <div className="flex flex-wrap gap-2 mt-2">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-4 py-1.5 rounded-full bg-[#111] border border-gray-800 text-gray-300 text-sm font-medium hover:border-gray-600 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}