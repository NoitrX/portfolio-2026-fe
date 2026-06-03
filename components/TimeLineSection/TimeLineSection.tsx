"use client";
import React, { useEffect, useState } from "react";

interface TimeLineItem {
  id: number;
  period: string;
  title: string;
  subtitle: string;
  description: string;
}

interface RawTimeLineData {
  id: number,
  role: string
  company_name: string
  location: string
  start_date: string
  end_date: string
  description: string
}

const formatDate = (dateString: string) => {
  if (!dateString || dateString.toLowerCase() === "present") {
    return "Present";
  }
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "long", 
    year: "numeric",
  });
};

const mapToTimeLineItem = (data: RawTimeLineData): TimeLineItem => {
  const formattedStart = formatDate(data.start_date); 
  const formattedEnd = formatDate(data.end_date);
  return {
    id: data.id,
    period : `${formattedStart} - ${formattedEnd}`,
    title: data.role,
    subtitle: `${data.company_name} | ${data.location}`,
    description: data.description,
  }
}




const educationData: TimeLineItem[] = [
  {
    id: 1,
    period: "2023 - Present",
    title: "Informathics Engineering",
    subtitle: "Politeknik Negeri Jakarta",
    description:
      "Activities and societies: participating in coding community activities to improve my skills...",
  },
  {
    id: 2,
    period: "Jul 2020 - May 2023",
    title: "Software Engineer",
    subtitle: "SMKN 1 Ciomas",
    description: "Learn Programming language and making some simple website",
  },
];

const TimelineList = ({
  title,
  data,
  isLoading = false,
}: {
  title: string;
  data: TimeLineItem[];
  isLoading?: boolean;
}) => {
  if (isLoading) {
    return (
      <div className="w-full flex items-center justify-center text-[#ccff00] h-40">
        Loading {title.toLowerCase()}...
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="w-full text-gray-500">
        No {title.toLowerCase()} data available.
      </div>
    );
  }

  return (
    <div className="w-full">
      <h3 className="text-xl font-medium text-white mb-10">{title}</h3>

      <div className="space-y-0 border-l border-gray-700/50 ml-3">
        {data.map((item, index) => (
          <div key={item.id} className="relative pl-12 border-l border-gray-700/50 ml-0">
            <div className="absolute left-[-17px] top-1 w-8 h-8 rounded-full bg-[#ccff00] text-black font-bold flex items-center justify-center text-sm z-10 shadow-lg shadow-[#ccff00]/10">
              {index + 1}
            </div>

            <div className="pt-0 pb-12">
              <div className="flex items-center gap-2">

                <p className="text-gray-400 text-sm font-medium mb-2 whitespace-nowrap">
                  {item.period} 
                </p>
              </div>

              <h4 className="text-2xl font-semibold text-white mb-2 leading-tight">
                {item.title}
              </h4>

              <div className="px-4 py-1.5 rounded-full bg-slate-900 border border-gray-800 text-gray-300 text-xs inline-flex items-center gap-2 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00]"></span>
                {item.subtitle}
              </div>

              <p className="text-gray-400 text-sm text-justify leading-relaxed whitespace-pre-line">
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
  const [experiences, setExperiences] = useState<TimeLineItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/experiences`);
        const result: RawTimeLineData[] = await response.json();
      
        const formattedData = result.map(mapToTimeLineItem);
        setExperiences(formattedData);
      } catch (error) {
        console.error("Failed to fetch experiences:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchExperiences();
  }, []);

  return (
    <section className="py-16 md:py-24 bg-black text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          
          <TimelineList 
            title="Experiences" 
            data={experiences} 
            isLoading={isLoading} 
          />
          
       
          <TimelineList 
            title="Education" 
            data={educationData} 
          />
        </div>
      </div>
    </section>
  );
}