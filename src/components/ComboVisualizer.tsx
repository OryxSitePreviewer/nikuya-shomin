import { useState } from 'react';
import { Flame, Sparkles, Utensils, CheckCircle2, RotateCcw } from 'lucide-react';

const BROTH_OPTIONS = [
  { id: 'sukiyaki', name: 'Tokyo Sukiyaki', color: 'from-red-950 to-zinc-950', desc: 'Sweet soy mirin glaze' },
  { id: 'miso', name: 'Hokkaido Miso Butter', color: 'from-red-900 to-zinc-900', desc: 'Rich roasted miso' },
  { id: 'collagen', name: 'Collagen Chicken', color: 'from-zinc-800 to-zinc-900', desc: '12-hr rich bone simmer' },
  { id: 'mala', name: 'Spicy Mala Kimchi', color: 'from-red-600 to-red-800', desc: 'Sichuan zesty peppercorn' },
  { id: 'tomato', name: 'Kyoto Tomato', color: 'from-rose-600 to-rose-900', desc: 'Refreshing garlic tomato' },
];

const MEAT_OPTIONS = [
  { id: 'wagyu', name: 'A5 Wagyu Rib Slices', tag: 'Melt-in-mouth' },
  { id: 'angus', name: 'Angus Prime Karubi', tag: 'Yakiniku Classic' },
  { id: 'tenderloin', name: 'Garlic Butter Fillet', tag: 'Savory Marinade' },
  { id: 'duck', name: 'Smoked Duck Breast', tag: 'Rich Aroma' },
  { id: 'chicken', name: 'Honey Teriyaki Chicken', tag: 'Sweet Glaze' },
];

export function ComboVisualizer() {
  const [selectedBroths, setSelectedBroths] = useState<string[]>(['sukiyaki', 'collagen']);
  const [selectedMeats, setSelectedMeats] = useState<string[]>(['wagyu', 'angus', 'duck']);

  const toggleBroth = (id: string) => {
    if (selectedBroths.includes(id)) {
      if (selectedBroths.length > 1) {
        setSelectedBroths(selectedBroths.filter((b) => b !== id));
      }
    } else {
      if (selectedBroths.length < 2) {
        setSelectedBroths([...selectedBroths, id]);
      } else {
        setSelectedBroths([selectedBroths[1], id]);
      }
    }
  };

  const toggleMeat = (id: string) => {
    if (selectedMeats.includes(id)) {
      if (selectedMeats.length > 1) {
        setSelectedMeats(selectedMeats.filter((m) => m !== id));
      }
    } else {
      if (selectedMeats.length < 3) {
        setSelectedMeats([...selectedMeats, id]);
      } else {
        setSelectedMeats([...selectedMeats.slice(1), id]);
      }
    }
  };

  const broth1 = BROTH_OPTIONS.find((b) => b.id === selectedBroths[0]) || BROTH_OPTIONS[0];
  const broth2 = BROTH_OPTIONS.find((b) => b.id === selectedBroths[1]) || BROTH_OPTIONS[1];

  return (
    <section id="visualizer" className="py-16 lg:py-24 bg-transparent text-white relative overflow-hidden border-t border-zinc-900/80">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-700 text-white border border-red-500 text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span>Interactive Table Visualizer</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-jp-serif text-white tracking-tight">
            Customize Your Steamboat & Yakiniku Combo
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-medium">
            Pick 2 dual-broth soup bases and 3 favorite yakiniku meat cuts to see a live preview of your table booth setup!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-5 space-y-6 bg-zinc-900/90 p-6 rounded-3xl border border-zinc-800 shadow-2xl">
            
            {/* Step 1: Broths Selection */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm font-extrabold text-zinc-100 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-red-600 text-white text-xs font-black flex items-center justify-center">1</span>
                  <span>Select 2 Soup Bases (Dual Pot):</span>
                </label>
                <span className="text-xs text-red-500 font-bold">
                  {selectedBroths.length}/2 Selected
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {BROTH_OPTIONS.map((b) => {
                  const isSelected = selectedBroths.includes(b.id);
                  return (
                    <button
                      key={b.id}
                      onClick={() => toggleBroth(b.id)}
                      className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-red-950/80 border-red-600 text-white shadow-md'
                          : 'bg-zinc-950/60 border-zinc-800 text-zinc-300 hover:bg-zinc-800'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${b.color} border border-white/20`} />
                        <div>
                          <div className="text-xs font-bold">{b.name}</div>
                          <div className="text-[10px] text-zinc-400">{b.desc}</div>
                        </div>
                      </div>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-red-500" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Meats Selection */}
            <div className="space-y-3 pt-4 border-t border-zinc-800">
              <div className="flex justify-between items-center">
                <label className="text-sm font-extrabold text-zinc-100 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-red-600 text-white text-xs font-black flex items-center justify-center">2</span>
                  <span>Select 3 Yakiniku Meats:</span>
                </label>
                <span className="text-xs text-red-500 font-bold">
                  {selectedMeats.length}/3 Selected
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {MEAT_OPTIONS.map((m) => {
                  const isSelected = selectedMeats.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      onClick={() => toggleMeat(m.id)}
                      className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-red-950/80 border-red-600 text-white shadow-md'
                          : 'bg-zinc-950/60 border-zinc-800 text-zinc-300 hover:bg-zinc-800'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-bold">{m.name}</div>
                        <div className="text-[10px] text-zinc-400">{m.tag}</div>
                      </div>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-red-500" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedBroths(['sukiyaki', 'collagen']);
                setSelectedMeats(['wagyu', 'angus', 'duck']);
              }}
              className="text-xs text-zinc-400 hover:text-red-500 flex items-center gap-1.5 pt-2 cursor-pointer font-medium"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Selection to Recommended</span>
            </button>

          </div>

          {/* Table Layout Visualizer Display */}
          <div className="lg:col-span-7 bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-zinc-800 shadow-2xl relative">
            <div className="text-center pb-4 border-b border-zinc-800">
              <span className="text-xs font-mono text-red-500 uppercase tracking-wider font-bold">
                Interactive Booth Table Layout
              </span>
              <h3 className="text-xl font-bold font-jp-serif text-white mt-0.5">Your Custom Nikuya Table Setup</h3>
            </div>

            {/* Simulated Table Top Grid */}
            <div className="mt-6 p-6 rounded-2xl bg-zinc-950 border-4 border-zinc-800 shadow-inner space-y-6 relative overflow-hidden">
              
              {/* Steamboat Dual Pot Display */}
              <div className="bg-zinc-900/90 rounded-2xl p-4 border-2 border-red-800/80 shadow-xl text-center space-y-3">
                <div className="flex items-center justify-center gap-2 text-xs font-bold text-red-500">
                  <Flame className="w-4 h-4 text-red-500 animate-bounce" />
                  <span>Dual Broth Steamboat Pot</span>
                </div>

                <div className="grid grid-cols-2 gap-3 h-28">
                  <div className={`rounded-xl p-3 bg-gradient-to-br ${broth1.color} border border-white/20 flex flex-col justify-center items-center text-center shadow-inner`}>
                    <span className="text-[10px] text-white/80 uppercase font-bold">Left Pot</span>
                    <span className="text-xs font-extrabold text-white">{broth1.name}</span>
                    <span className="text-[10px] text-red-400 mt-1 font-semibold">Simmering...</span>
                  </div>

                  <div className={`rounded-xl p-3 bg-gradient-to-br ${broth2.color} border border-white/20 flex flex-col justify-center items-center text-center shadow-inner`}>
                    <span className="text-[10px] text-white/80 uppercase font-bold">Right Pot</span>
                    <span className="text-xs font-extrabold text-white">{broth2.name}</span>
                    <span className="text-[10px] text-red-400 mt-1 font-semibold">Simmering...</span>
                  </div>
                </div>
              </div>

              {/* Yakiniku Tabletop Grill */}
              <div className="bg-zinc-900 rounded-2xl p-4 border-2 border-zinc-700 text-center space-y-2">
                <div className="flex items-center justify-center gap-2 text-xs font-bold text-red-500">
                  <Flame className="w-4 h-4 text-red-500" />
                  <span>Tabletop Smokeless Yakiniku Grill</span>
                </div>

                <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 flex flex-wrap gap-2 justify-center">
                  {selectedMeats.map((meatId) => {
                    const meat = MEAT_OPTIONS.find((m) => m.id === meatId);
                    return (
                      <span
                        key={meatId}
                        className="bg-red-600 text-white font-extrabold text-xs px-3.5 py-1.5 rounded-lg shadow-md animate-pulse border border-red-500"
                      >
                        🥩 {meat?.name}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Dipping Sauces Bar & Side Platters */}
              <div className="flex justify-between items-center text-[11px] text-zinc-300 pt-2 border-t border-zinc-800 font-medium">
                <span>🥣 Free-flow Goma Sesame & Tare Sauces</span>
                <span>🥬 Fresh Kinoko Vegetables Included</span>
              </div>
            </div>

            <div className="mt-6 text-center text-xs text-zinc-400 font-medium">
              Ready to taste this combo? Reserve a booth table and order unlimited refills!
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
