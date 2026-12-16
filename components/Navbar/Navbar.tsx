import Link from "next/link";
import { useEffect, useState } from "react";
import { FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { RiMenu3Fill } from "react-icons/ri";

interface NavbarProps {
  isOpen: boolean;
  handleToggle: () => void;
}

const socialMedias = [
  {
    link: "https://www.instagram.com/nfhlz._/",
    icon: FaInstagram,
  },
  {
    link: "https://www.linkedin.com/in/naufhal-zakwan/",
    icon: FaLinkedin,
  },
];
const Navbar = ({ isOpen, handleToggle }: NavbarProps) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <div>
      {/* Ini Adalah Overlay */}
      <div
        className={`fixed inset-0 transition-all duration-500 ${isOpen ? "translate-y-0" : "-translate-y-full"} z-10 bg-black text-white flex flex-col`}
      >
        <div className="flex justify-center h-full items-center px-4">
          <div className="flex flex-col justify-center items-center gap-6 md:gap-8 text-center">
            <li className="list-none"  onClick={handleToggle}>
              <Link
                href="/#about"
                className="text-4xl md:text-5xl font-semibold hover:text-[#ccff00] transition-colors"
              >
                About Me
              </Link>
            </li>
            <li className="list-none"  onClick={handleToggle}>
              <Link
                href="/#services"
                className="text-4xl md:text-5xl font-semibold hover:text-[#ccff00] transition-colors"
              >
                My Services
              </Link>
            </li>
            <li className="list-none"  onClick={handleToggle}>
              <Link
                href="/#resume"
                className="text-4xl md:text-5xl font-semibold hover:text-[#ccff00] transition-colors"
              >
                Resume
              </Link>
            </li>
            <li className="list-none"  onClick={handleToggle}>
              <Link
                href="/#works"
                className="text-4xl md:text-5xl font-semibold hover:text-[#ccff00] transition-colors"
              >
                Works
              </Link>
            </li>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center md:justify-evenly gap-6 md:gap-0 mb-8 md:mb-12 px-4">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-sm md:text-base">
            <span className="font-semibold">naufhaltech@gmail.com</span>
            <span className="flex items-center gap-2 font-semibold">
              <FaWhatsapp />
              +6285157292447
            </span>
          </div>
          <div className="flex items-center gap-6 md:gap-8 mt-4 md:mt-0">
            {socialMedias.map((socialMedia) => (
              <Link key={socialMedia.link} href={socialMedia.link}>
                <socialMedia.icon className="text-2xl md:text-3xl hover:text-[#ccff00] transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Navbar */}
      <div className={`fixed top-0 left-0 w-full transition-all duration-300 z-20 ${scrollY > 0 ? "bg-black/70" : "bg-transparent"} `}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="text-white font-bold text-xl md:text-3xl leading-tight">
              ©Naufhal <br />
              Zakwan
            </div>

            <div className="flex items-center gap-2 md:gap-3">
              <div className="border flex items-center gap-2 border-white/30 font-semibold text-white px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-base">
                <span className="bg-[#ccff00] shadow shadow-[#ccff00] rounded-full w-2 h-2"></span>
                <span className="hidden sm:inline">Available for work</span>
                <span className="sm:hidden">Available</span>
              </div>
              <div
                onClick={handleToggle}
                className="relative border border-white/30 rounded-full p-2.5 md:p-3 w-fit cursor-pointer hover:bg-white/10 transition-colors"
              >
                <RiMenu3Fill
                  className={`absolute inset-0 m-auto w-4 h-4 md:w-5 md:h-5 text-white transition-all duration-300 ${
                    isOpen
                      ? "opacity-0 rotate-90 scale-75"
                      : "opacity-100 rotate-0 scale-100"
                  }`}
                />
                <IoMdClose
                  className={`w-4 h-4 md:w-5 md:h-5 text-white transition-all duration-300 ${
                    isOpen
                      ? "opacity-100 rotate-0 scale-100"
                      : "opacity-0 -rotate-90 scale-75"
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
