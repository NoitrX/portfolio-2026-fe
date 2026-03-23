"use client";
import Link from "next/link";
import { 
  FaDribbble, 
  FaBehance, 
  FaInstagram, 
  FaFacebookF, 
  FaXTwitter, 
  FaArrowUp 
} from "react-icons/fa6";

export default function Footer() {
  

  return (
    <footer className="bg-[#0a0a0a] text-white pt-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-gray-800 pb-12">
          <div className="lg:col-span-5 lg:pr-12 lg:border-r border-gray-800 flex flex-col justify-center mb-10 lg:mb-0">
            <h4 className="text-xl md:text-2xl font-semibold leading-relaxed mb-8">
              "I can help you achieve an impressive website that boosts sales and provides measurable results."
            </h4>
            <div className="flex items-center gap-4">
              <img 
                src="https://placehold.co/100x100/333/fff?text=Profile" 
                alt="Profile" 
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <h5 className="font-bold text-lg">Naufhal Zakwan</h5>
                <p className="text-gray-400 text-sm">Fullstack Developer</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 lg:px-12 lg:border-r border-gray-800 flex flex-col justify-center mb-10 lg:mb-0">
            <div className="mb-8">
              <p className="text-gray-400 text-sm mb-2">Please send me an email to</p>
              <a 
                href="mailto:naufhaltech@gmail.com" 
                className="text-2xl md:text-3xl font-bold border-b-2 border-white pb-1 hover:text-[#ccff00] hover:border-[#ccff00] transition-colors"
              >
                naufhaltech@gmail.com
              </a>
            </div>
            <div>
              <p className="text-gray-400 text-sm mb-2">Let's talk!</p>
              <a 
                href="#" 
                className="text-2xl md:text-3xl font-bold hover:text-[#ccff00] transition-colors"
              >
                (+62) 85157292447
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 lg:pl-12 flex flex-row sm:flex-col justify-between gap-8 sm:gap-0">
            
            <div className="mb-8 w-1/2 sm:w-full">
              <p className="text-gray-400 text-sm mb-4">Quick link</p>
              <ul className="flex flex-col gap-3 font-semibold text-sm">
                <li><Link href="#about" className="hover:text-[#ccff00] transition-colors">About us</Link></li>
                <li><Link href="#experience" className="hover:text-[#ccff00] transition-colors">Experience & Education</Link></li>
                <li><Link href="#services" className="hover:text-[#ccff00] transition-colors">Our Services</Link></li>
                <li><Link href="#work" className="hover:text-[#ccff00] transition-colors">Latest Work</Link></li>
                <li><Link href="#reviews" className="hover:text-[#ccff00] transition-colors">Client Reviews</Link></li>
              </ul>
            </div>

            <div className="w-1/2 sm:w-full">
              <p className="text-gray-400 text-sm mb-4">Social</p>
              <div className="flex flex-wrap gap-3">
                <a href="#" className="w-10 h-10 rounded-full bg-[#1a1a1a] hover:bg-[#ccff00] hover:text-black flex items-center justify-center transition-colors">
                  <FaDribbble />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-[#1a1a1a] hover:bg-[#ccff00] hover:text-black flex items-center justify-center transition-colors">
                  <FaBehance />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-[#1a1a1a] hover:bg-[#ccff00] hover:text-black flex items-center justify-center transition-colors">
                  <FaInstagram />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-[#1a1a1a] hover:bg-[#ccff00] hover:text-black flex items-center justify-center transition-colors">
                  <FaFacebookF />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-[#1a1a1a] hover:bg-[#ccff00] hover:text-black flex items-center justify-center transition-colors">
                  <FaXTwitter />
                </a>
              </div>
            </div>

          </div>
        </div>
        <div className="relative py-16 md:py-24 flex justify-center items-center">
          <div className="absolute top-8 md:top-12 lg:right-[30%] right-[10%] bg-[#ccff00] text-black font-bold px-6 py-2 rounded-full -rotate-12 z-10 shadow-lg text-sm md:text-xl transform hover:scale-110 transition-transform cursor-default">
            Available for work
          </div>
          
          <h1 className="text-[12vw] md:text-[8vw] font-bold leading-none tracking-tighter whitespace-nowrap">
            © Naufhal Zakwan
          </h1>
        </div>

        <div className="border-t border-gray-800 py-6 flex flex-col md:flex-row items-center justify-between text-gray-400 text-xs md:text-sm gap-4">
          <p>© 2026 Naufhal Zakwan. All rights reserved.</p>
          <p>2026 Portfolio - Developer</p>
          <p>Created by Naufhal</p>
        </div>

      </div>


    

    </footer>
  );
}