import { FaLongArrowAltRight } from "react-icons/fa";

export default function HireButton() {
  return (
    <a
      href="#"
      className="group relative mt-8 flex w-fit items-center overflow-hidden rounded-full bg-[#ccff00] px-6 py-2.5 text-lg font-semibold text-black transition-colors hover:bg-white md:px-8 md:py-3 md:text-2xl"
    >
   
      <span className="absolute left-6 md:left-8 -translate-x-[150%] opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100">
        <FaLongArrowAltRight />
      </span>

      <span className="transition-all duration-300 ease-out group-hover:translate-x-6 md:group-hover:translate-x-8">
        Hire Me
      </span>
      <span className="ml-2 transition-all duration-300 ease-out group-hover:translate-x-[150%] group-hover:opacity-0">
        <FaLongArrowAltRight />
      </span>
    </a>
  );
}