"use client";
import React from "react";

interface TimelineItem {
  id: number;
  period: string;
  title: string;
  subtitle: string;
  description: string;
}

const experienceData: TimelineItem[] = [
  {
    id: 1,
    period: "Feb 2025 - Present",
    title: "Junior Fullstack Web Developer",
    subtitle: "PT. Inti Mega Mandala Ekosistem | Jakarta",
    description:
      "Developed and maintained multiple web-based platforms, including internal SaaS products, using Laravel. Built a Customer Data Platform (CDP) for the Hotel industry with campaign automation (booking, check-in/check-out), audience segmentation, A/B testing, and integrations with Mailchimp, SMTP, and FTP. Implemented caching, queue, and job processing to improve performance.\n\nContributed to the development of the Gemah Ripah Indonesia platform, including secure video streaming, real-time collaborative forms using WebSocket, and insurance proposal generation for agents. Also developed features such as video gallery, product catalog, and income projection tools.\n\nCurrently developing a Customer Loyalty Program web app with point-based rewards, e-commerce features (product & transaction management), multi-role access (admin & vendor), approval workflows, and reporting.",
  },
  {
    id: 2,
    period: "Sep 2023 - Present",
    title: "Freelance Web Developer",
    subtitle: "Self",
    description:
      "Developed and delivered multiple web applications and websites across various industries, including e-commerce, healthcare,  and business automation. Built responsive websites and landing pages using WordPress and Elementor tailored to business needs.\n\nDesigned and developed scalable web applications, including foreign worker management systems (API & UI/UX), healthcare screening platforms for pregnant women (DELISA), and chatbot solutions to improve customer engagement.\n\nMaintained and enhanced existing platforms such as e-commerce applications, ensuring performance, usability, and system reliability.",
  },
  {
    id: 3,
    period: "Aug 2022 - Dec 2022",
    title: "Junior Fullstack Web Developer Intern",
    subtitle: "Self",
    description:
      "At PT Ahza Digital, i became to Front End Web Developer Intern. I managing and Using a API who created By Backend, Creating UI UX Web Application Jurnalku, Creating a Manual Book Or documentation Web Application Patria Maritime Lines",
  },
];

const educationData: TimelineItem[] = [
  {
    id: 1,
    period: "2023 - Present",
    title: "Informathics Engineering",
    subtitle: "Politeknik Negeri Jakarta",
    description:
      "Activities and societies: participating in coding community activities to improve my skills Learn about methods in software development, coding skills in making applications, and also documenting in software development.",
  },
  {
    id: 2,
    period: "Jul 2020 - May 2023",
    title: "Software Engineer",
    subtitle: "SMKN 1 Ciomas",
    description:
      "Learn Programming language and making some simple website",
  },
];

const TimelineList = ({
  title,
  data,
}: {
  title: string;
  data: TimelineItem[];
}) => {
  return (
    <div className="w-full">
      <h3 className="text-xl font-medium text-white mb-10">{title}</h3>

      <div className="space-y-0 border-l border-gray-700/50 ml-3">
        {data.map((item, index) => (
          <div
            key={item.id}
            className="relative pl-12 border-l border-gray-700/50 ml-0"
          >
            <div className="absolute left-[-17px] top-1 w-8 h-8 rounded-full bg-[#ccff00] text-black font-bold flex items-center justify-center text-sm z-10 shadow-lg shadow-[#ccff00]/10">
              {index + 1}
            </div>

            <div className="pt-0 pb-12">
              <p className="text-gray-400 text-sm font-medium mb-2 whitespace-nowrap">
                {item.period}
              </p>

              <h4 className="text-2xl font-semibold text-white mb-2 leading-tight">
                {item.title}
              </h4>

              <div className="px-4 py-1.5 rounded-full bg-slate-900 border border-gray-800 text-gray-300 text-xs inline-flex items-center gap-2 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00]"></span>
                {item.subtitle}
              </div>

              <p className="text-gray-400 text-sm text-justify leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function TimelineSection() {
  return (
    <section className="py-16 md:py-24 bg-black text-white relative">
      <div className=" mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          <TimelineList title="Experiences" data={experienceData} />
          <TimelineList title="Education" data={educationData} />
        </div>
      </div>
    </section>
  );
}
