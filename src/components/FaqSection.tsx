import { useState } from 'react';
import { FAQS } from '../data/restaurantData';
import { HelpCircle, ChevronDown, ShieldCheck } from 'lucide-react';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 lg:py-24 bg-transparent text-white relative border-t border-zinc-900/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-700 text-white border border-red-500 text-xs font-extrabold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-white" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-jp-serif tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base font-medium">
            Everything you need to know about dining at Nikuya Shomin Cyberjaya.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden transition-all shadow-lg"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-white text-sm sm:text-base hover:text-red-500 transition-colors cursor-pointer"
                >
                  <span className="font-jp-serif flex items-center gap-2.5">
                    {idx === 0 && <ShieldCheck className="w-4 h-4 text-red-500 shrink-0" />}
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-zinc-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-red-500' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-2 text-zinc-300 text-xs sm:text-sm leading-relaxed border-t border-zinc-800 bg-zinc-950/60 font-medium">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
