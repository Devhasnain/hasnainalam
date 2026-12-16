import { Circle, CircleCheck } from 'lucide-react';
import { skillsData } from "@/constants/skills";
import { useState } from 'react';


type SkillCategory = 'frontend' | 'backend' | 'mobile-desktop' | 'tools-devops';

const Skills = () => {
  const [activeTab, setActiveTab] = useState<SkillCategory>('frontend');

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Skills Left Summary Content */}
          <div className="lg:col-span-5 space-y-6">
              <span className="text-blue-500 font-semibold tracking-widest text-xs uppercase">Engine Core</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold">
              MERN Stack &amp; Next.js Skills Proficiency
            </h2>
            <p className="text-gray-500 leading-relaxed">
              I work across the <b>Full MERN Stack and Next.js</b> ecosystem{" "}
              <b>React.js</b>, <b>Node.js</b>, <b>MongoDB</b>, and <b>TypeScript</b> along with <b>React
              Native</b> for mobile and <b>Electron.js</b> for desktop applications.
            </p>

            {/* Interactive Dynamic Tabs Button Layout */}
            <div className="flex flex-col space-y-3 pt-4">
              {(['frontend', 'backend', 'mobile-desktop', 'tools-devops'] as SkillCategory[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-5 py-3.5 cursor-pointer text-left font-semibold text-sm transition-all duration-300 border flex items-center justify-between ${
                    activeTab === cat
                      ? 'bg-blue-500/10 border-blue-500/20 text-blue-500 shadow-[0_4px_20px_rgba(59,130,246,0.15)]'
                      : 'bg-gray-100 border-gray-200 text-gray-500 hover:border-blue-500/50'
                  }`}
                >
                  <span className="capitalize">{cat.replace('-', ' & ')}</span>
                  <span>{activeTab === cat ? <CircleCheck/> : <Circle/>}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Skills Right Interactive Level Meter Cards */}
          <div className="lg:col-span-7 bg-gray-100 p-8 space-y-6">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
              <span className="capitalize text-blue-600">{activeTab.replace('-', ' & ')}</span>
              <span className="font-medium text-gray-500">Core Metrics</span>
            </h3>

            <div className="space-y-6">
              {skillsData[activeTab].map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-semibold text-gray-600">{skill.name}</span>
                    <span className="font-bold text-blue-400">{skill.level}%</span>
                  </div>
                  {/* Dynamic Progress Indicator Container */}
                  <div className="w-full h-2.5 bg-gray-300 rounded-full overflow-hidden p-px">
                    <div
                      className="h-full bg-blue-600 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
  )
}

export default Skills