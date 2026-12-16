import { serviceArray } from "@/constants/services";

import ServiceCard from "./ServiceCard";


export default function Services() {
  return (
    <section
      id="services"
      className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative"
    >
      <div className="text-start mb-16 space-y-6">
        <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">
          Development Services
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          MERN Stack &amp; Next.js Development Services
        </h2>
        <p className="text-gray-500 text-base max-w-2xl mt-4">
          End-to-end <b>MERN Stack</b>, <b>Next.js</b>, <b>React Native</b>, and{" "}
          <b>Electron.js</b> development for businesses worldwide engineered for
          performance, scalability, and seamless user experience across web,
          mobile, and desktop.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {serviceArray.slice(0, 6).map((svc, idx) => (
          <ServiceCard svc={svc} key={idx} />
        ))}
      </div>
    </section>
  );
}
