import { CiMail, CiInstagram, CiLinkedin,  } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="px-8 space-y-8">
        <div className="py-8">
            <div id="connect" className="text-red-300 pb-8">
                <h1 className="font-bold text-7xl sm:text-9xl xl:text-[150px] pt-8">LET'S</h1>
                <h1 className="font-bold text-end text-7xl sm:text-9xl xl:text-[150px] pt-8">TALK</h1>
            </div>
            <div className="flex justify-end gap-x-8">
              <a href="mailto:muhammadichsan35341@gmail.com" title="Gmail"><CiMail className="w-10 h-10 sm:w-16 sm:h-16 hover:scale-115 transition-transform duration-300"/></a>
              <a href="https://www.instagram.com/ichsan.frds/" title="Instagram"><CiInstagram className="w-10 h-10 sm:w-16 sm:h-16 hover:scale-115 transition-transform duration-300"/></a>
              <a href="https://www.linkedin.com/in/ichsanfrds/" title="Linkedin"><CiLinkedin className="w-10 h-10 sm:w-16 sm:h-16 hover:scale-115 transition-transform duration-300"/></a>
              <a href="https://github.com/ichsan-frds" title="GitHub"><FaGithub className="w-10 h-10 sm:w-16 sm:h-16 hover:scale-115 transition-transform duration-300"/></a>
            </div>
        </div>
    </footer>
  );
}