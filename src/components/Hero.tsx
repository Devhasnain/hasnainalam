import Image from "next/image";
import Link from "next/link";

import SocialIcons from "./SocialIcons";


export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-20 px-4 sm:px-6 lg:px-8 z-10 max-w-7xl mx-auto"
    >
      <div className=" grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Hero Left Content Column (6/12 Grid) */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left">
          {/* SEO-rich Main Title */}
          <h1 className="text-4xl sm:text-5xl flex flex-col space-y-2 font-extrabold">
            <span className="text-3xl font-semibold text-blue-600"><span className="text-black">I'm</span> Hasnain Alam</span>
            <span>
            Full-Stack MERN &amp; Next.js Developer
            </span>
          </h1>

          {/* Strategic Definition: What this Website Represents */}
          <p className="text-md text-gray-600 leading-relaxed max-w-2xl">
            I&apos;m a <b>Full-Stack Developer</b> specializing in the{" "}
            <b>MERN Stack, Next.js &amp; TypeScript</b>, helping businesses
            worldwide build fast, scalable, SEO-friendly web applications. 
            I also build <b>cross-platform mobile apps</b> as a{" "}
            <b>React Native developer</b> and <b>native desktop software</b> as
            an <b>Electron.js developer</b> turning ideas into production-ready
            products across every platform. Available for freelance and
            full-time opportunities.
          </p>

          {/* Premium Call-to-Actions */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/contact"
              className="px-10 py-3.5 bg-blue-500 hover:bg-blue-600 text-white font-medium text-sm transition-all border border-blue-500 duration-300 text-center"
            >
              Hire Me
            </Link>
            <Link
              href="/projects"
              className="px-8 py-3.5 bg-gray-200 hover:bg-blue-600 text-black hover:text-white text-sm font-medium border border-gray-100 text-center"
            >
              My Projects
            </Link>
          </div>

          {/* Social Links Panel & Professional Connectivity */}
          <div className="flex items-center space-x-6">
            <SocialIcons />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 border-gray-100">
            <div className="border-r border-gray-100">
              <div className="text-2xl font-bold mb-1">5+</div>
              <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
                Years Active
              </div>
            </div>
            <div className="border-r border-gray-100">
              <div className="text-2xl font-bold mb-1">45+</div>
              <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
                Projects Shipped
              </div>
            </div>
            <div className="border-r border-gray-100">
              <div className="text-2xl font-bold mb-1">80%</div>
              <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
                Happy Clients
              </div>
            </div>
            <div className="">
              <div className="text-2xl font-bold mb-1">20+</div>
              <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
                Active Techs
              </div>
            </div>
          </div>
        </div>

        {/* Hero Right Media Column (5/12 Grid) */}
        <div className="lg:col-span-5 relative flex justify-center md:justify-end">
          <div className="imageBackShape relative w-72 sm:w-85 aspect-3/4 group border border-gray-200 bg-white">
            <div className="absolute inset-0 bg-linear-to-t from-blue-600/25 via-transparent to-transparent z-10" />

            <div className="w-full h-full relative overflow-hidden">
              <Image
                src="/Hasnain-alam.png"
                alt="Hasnain Alam - Full-Stack MERN, React Native and Electron.js Developer"
                className="object-cover object-top scale-100 group-hover:scale-[1.03] transition-transform duration-500 relative z-0"
                fill
                sizes="(max-width: 640px) 288px, 384px"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
