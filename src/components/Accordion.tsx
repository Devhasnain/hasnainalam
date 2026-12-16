import { useState } from "react";


type Props = {
    q: string;
    a: string;
}

const Accordion = ({ q, a }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
     return (
            <div
              className="bg-gray-100 transition-all duration-300 overflow-hidden"
            >
              {/* FAQ Accordion Header Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none select-none group"
              >
                <h5 className="text-base font-semibold text-gray-500 group-hover:text-blue-400 transition-colors duration-200 pr-4">
                  {q}
                </h5>
                <span
                  className={`text-xl transform transition-transform duration-300 font-mono ${
                    isOpen
                      ? "rotate-180 text-blue-400"
                      : "text-gray-600 group-hover:text-gray-400"
                  }`}
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {/* FAQ Smooth Collapsible Body Panel */}
              <div
                className={`transition-all duration-300 ease-in-out ${
                  isOpen
                    ? "max-h-60 px-6 border-t border-gray-200 pt-3"
                    : "max-h-0 opacity-0 pointer-events-none"
                }`}
              >
                <p className="text-gray-600 text-base leading-relaxed font-light">
                  {a}
                </p>
              </div>
            </div>
          );
};

export default Accordion;