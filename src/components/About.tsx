import { BrushCleaning, Zap, Target, Workflow } from "lucide-react";


const About = () => {
  return (
    <section
      id="about"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* About Left Text Details */}
        <div className="lg:col-span-6 space-y-6">
          <span className="text-blue-500 font-semibold tracking-widest text-xs uppercase">
            About Me
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold">
            Full-Stack MERN &amp; Next.js Developer Building for Web, Mobile
            &amp; Desktop
          </h2>

          <p className="text-gray-500 leading-relaxed">
            I&apos;m a <b>Full-Stack Developer</b> helping businesses worldwide
            build fast, scalable applications with the <b>MERN Stack</b> and{" "}
            <b>Next.js</b>. Beyond web development, my core expertise extends to
            building robust, real-world cross-platform mobile apps with{" "}
            <b>React Native</b> and secure, <b>native desktop applications</b>{" "}
            with <b>Electron.js</b> giving clients a single developer who can
            ship across every platform.
          </p>

          <p className="text-gray-500 leading-relaxed">
            Every project is built with pixel-perfect, responsive UI and
            production-ready performance in mind. Available for freelance
            projects and full-time roles worldwide.
          </p>

          {/* Micro Stats Columns */}
          
        </div>

        {/* About Right Layout Detail Grid */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-gray-100 p-6 space-y-3">
            <div className="w-10 h-10 bg-blue-500/10 flex items-center justify-center text-blue-400 font-bold text-lg">
              <BrushCleaning />
            </div>
            <h3 className="text-base font-semibold ">
              Clean Architecture
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Maintainable, scalable code across MERN Stack and Next.js
              projects, built for long-term growth without technical debt.
            </p>
          </div>
          <div className="bg-gray-100 p-6 space-y-3">
            <div className="w-10 h-10 bg-cyan-500/10 flex items-center justify-center text-cyan-400 font-bold text-lg">
              <Zap />
            </div>
            <h3 className="text-base font-semibold">
              Performance Optimization
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Fast page loads, smooth 60+ FPS mobile experiences, and optimized
              backend processing on every build.
            </p>
          </div>
          <div className="bg-gray-100 p-6 space-y-3">
            <div className="w-10 h-10 bg-purple-500/10 flex items-center justify-center text-purple-400 font-bold text-lg">
              <Target />
            </div>
            <h3 className="text-base font-semibold">
              SEO-Optimized Development
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Built with Next.js SSR/SSG, structured data, and clean crawl paths
              so your site is discoverable on Google from launch.
            </p>
          </div>
          <div className="bg-gray-100 p-6 space-y-3">
            <div className="w-10 h-10 bg-green-500/10 flex items-center justify-center text-green-400 font-bold text-lg">
              <Workflow />
            </div>
            <h3 className="text-base font-semibold">
              Cross-Platform Delivery
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              One developer covering your web, React Native mobile app, and
              Electron.js desktop software — no handoffs, no fragmentation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
