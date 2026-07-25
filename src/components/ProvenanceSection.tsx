import { useState } from 'react';
import { ShieldCheck, MapPin, Plane, Thermometer, Award, Sparkles, CheckCircle, FileText, Search, ChevronRight } from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

// Data for Category Origin Breakdown (Pie Chart)
const ORIGIN_DISTRIBUTION = [
  { name: 'Miyazaki A5 Wagyu', value: 40, color: '#800000', origin: 'Miyazaki, Japan' },
  { name: 'Kagoshima Kuroge Beef', value: 25, color: '#b52a2a', origin: 'Kagoshima, Japan' },
  { name: 'Hokkaido Giant Scallops', value: 20, color: '#d14949', origin: 'Hokkaido, Japan' },
  { name: 'Kyushu Dashi & Kombu', value: 15, color: '#4d0000', origin: 'Nagasaki & Kyushu, Japan' },
];

// Data for Quality & Traceability Radar Metrics
const QUALITY_METRICS = [
  { metric: 'Halal Certification', score: 100, fullMark: 100 },
  { metric: 'Marbling Score (BMS)', score: 96, fullMark: 100 },
  { metric: 'Freshness (Air Freight)', score: 98, fullMark: 100 },
  { metric: 'Cold-Chain Audit', score: 99, fullMark: 100 },
  { metric: 'JAKIM Alignment', score: 100, fullMark: 100 },
];

// Weekly Cold Chain & Import Arrival Log
const LOGISTICS_DATA = [
  { week: 'Wk 1', wagyuKg: 280, seafoodKg: 180, tempAvg: -18.8 },
  { week: 'Wk 2', wagyuKg: 310, seafoodKg: 210, tempAvg: -19.2 },
  { week: 'Wk 3', wagyuKg: 295, seafoodKg: 195, tempAvg: -18.5 },
  { week: 'Wk 4', wagyuKg: 340, seafoodKg: 230, tempAvg: -19.0 },
];

// Origin Cards Data
const ORIGIN_REGIONS = [
  {
    id: 'miyazaki',
    region: 'Miyazaki Prefecture, Japan',
    japaneseName: '宮崎県',
    item: 'Halal A5 Japanese Wagyu Ribeye & Karubi',
    certBody: 'Japan Halal Association (JHA) • JAKIM Recognised',
    marbling: 'BMS 8 – 12 (Prime Grade)',
    tempLog: '-18.5°C Direct Deep Freeze',
    freight: 'Weekly Direct Flight (KIX/NRT → KLIA Cargo)',
    details: 'Harvested from certified Japanese Black (Kuroge Washu) cattle in Miyazaki. Raised with natural spring water and grain feed. Hand-slaughtered strictly according to Islamic Law in Halal-certified abattoirs.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    batchNo: 'MYZ-WAG-2026-08',
  },
  {
    id: 'hokkaido',
    region: 'Hokkaido, Japan',
    japaneseName: '北海道',
    item: 'Giant Hotate Scallops & Miso Butter Ingredients',
    certBody: '100% Natural Halal Seafood & Certified Spices',
    marbling: 'Sashimi Grade A1',
    tempLog: '-22.0°C Ultra-Low Blast Freeze',
    freight: 'Bi-Weekly Ocean Air-Freight',
    details: 'Sourced from the sub-arctic cold ocean currents of Hokkaido. Flash-frozen individually at sea within hours of harvest to preserve pristine texture and natural sea sweetness without additives.',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
    batchNo: 'HKD-SCL-2026-12',
  },
  {
    id: 'kagoshima',
    region: 'Kagoshima Prefecture, Japan',
    japaneseName: '鹿児島県',
    item: 'Halal Kuroge Beef Sukiyaki & Shabu Cuts',
    certBody: 'Kyoto Halal Council & Japan Muslim Association',
    marbling: 'BMS 7 – 10',
    tempLog: '-18.0°C Continuous Cold Chain',
    freight: 'Weekly Direct Air Cargo',
    details: 'Kagoshima Wagyu is celebrated for its rich, tender melt-in-the-mouth texture. Hand-sliced in Malaysia under strict JAKIM-certified food safety protocols.',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80',
    batchNo: 'KGS-SUK-2026-05',
  },
  {
    id: 'kyushu',
    region: 'Nagasaki & Kyushu Coasts, Japan',
    japaneseName: '長崎・九州',
    item: 'Halal Dashi Kombu & Authentic Broth Seasonings',
    certBody: 'Japan Halal Association (JHA)',
    marbling: 'Natural Umami Grade',
    tempLog: 'Ambient Sealed Storage',
    freight: 'Monthly Maritime Shipment',
    details: 'Sun-dried sun-cured sea kelp (Kombu) from Kyushu island waters, creating the deep umami base for Tokyo Sukiyaki & Collagen soups without any non-Halal additives or mirin alcohol.',
    image: 'https://images.unsplash.com/photo-1514944288352-fffac99f0bdf?auto=format&fit=crop&w=800&q=80',
    batchNo: 'KYS-KMB-2026-02',
  },
];

// Sample Batch Tracker Records
const SAMPLE_BATCHES = [
  {
    code: 'MYZ-WAG-2026-08',
    title: 'A5 Miyazaki Wagyu Ribeye Batch #08',
    origin: 'Miyazaki Abattoir #402, Japan',
    certifier: 'Japan Halal Association (JHA-JAKIM-04)',
    maqisPermit: 'MAQIS-KLIA-2026-8812',
    arrivalDate: '2026-07-20',
    temp: '-18.5°C',
    status: 'Verified & Cleared',
  },
  {
    code: 'HKD-SCL-2026-12',
    title: 'Hokkaido Giant Hotate Scallops Batch #12',
    origin: 'Monbetsu Harbor, Hokkaido, Japan',
    certifier: 'Seafood Safety & Halal Compliance Board',
    maqisPermit: 'MAQIS-KLIA-2026-9041',
    arrivalDate: '2026-07-18',
    temp: '-21.8°C',
    status: 'Verified & Cleared',
  },
  {
    code: 'KGS-SUK-2026-05',
    title: 'Kagoshima Kuroge Beef Sukiyaki Cuts #05',
    origin: 'Kagoshima Meat Processing Plant, Japan',
    certifier: 'Kyoto Halal Council (KHC-09)',
    maqisPermit: 'MAQIS-KLIA-2026-8730',
    arrivalDate: '2026-07-22',
    temp: '-18.2°C',
    status: 'Verified & Cleared',
  },
];

export function ProvenanceSection() {
  const [selectedRegion, setSelectedRegion] = useState(ORIGIN_REGIONS[0]);
  const [searchBatch, setSearchBatch] = useState('');
  const [activeBatch, setActiveBatch] = useState(SAMPLE_BATCHES[0]);

  const filteredBatches = SAMPLE_BATCHES.filter(
    (b) =>
      b.code.toLowerCase().includes(searchBatch.toLowerCase()) ||
      b.title.toLowerCase().includes(searchBatch.toLowerCase())
  );

  return (
    <section id="provenance" className="py-20 bg-transparent text-zinc-100 border-t border-zinc-900/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-950/80 text-red-400 border border-red-800 text-xs font-extrabold uppercase tracking-wider shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-red-500" />
            <span>100% Halal Traceability & Provenance</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-jp-serif tracking-tight leading-tight">
            Japanese Ingredient Origins & Quality Analytics
          </h2>
          
          <p className="text-sm sm:text-base text-zinc-300 font-medium leading-relaxed">
            Every slice of A5 Wagyu and seafood served at Nikuya Shomin Cyberjaya originates from audited, Halal-certified Japanese producers with complete cold-chain temperature verification.
          </p>
        </div>

        {/* Top Data Visualizations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Chart 1: Sourcing Volume & Regional Distribution (Pie / Donut Chart) */}
          <div className="lg:col-span-6 bg-zinc-900/90 p-6 sm:p-8 rounded-3xl border border-zinc-800 shadow-2xl flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-red-500 uppercase tracking-wider font-mono">
                  Sourcing Distribution
                </span>
                <span className="text-xs text-zinc-400 font-medium flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-red-500" /> Japan Import Log
                </span>
              </div>
              <h3 className="text-xl font-bold font-jp-serif text-white mt-1">
                Direct Imports by Category & Origin
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                Share of premium items sourced directly from certified Japanese prefectures.
              </p>
            </div>

            {/* Recharts Pie Chart */}
            <div className="h-64 w-full my-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={ORIGIN_DISTRIBUTION}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {ORIGIN_DISTRIBUTION.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="#18181b" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#09090b',
                      borderColor: '#3f3f46',
                      borderRadius: '0.75rem',
                      color: '#ffffff',
                      fontSize: '12px',
                    }}
                    formatter={(val: any) => [`${val}% Sourcing Ratio`, 'Volume']}
                  />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    formatter={(value: string) => (
                      <span className="text-xs text-zinc-300 font-semibold">{value}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-zinc-800/80 text-xs">
              <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                <span className="text-zinc-500 block text-[10px] uppercase font-mono">Top Prefecture</span>
                <span className="text-white font-extrabold text-sm">Miyazaki, JP</span>
              </div>
              <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                <span className="text-zinc-500 block text-[10px] uppercase font-mono">Air Freight Hub</span>
                <span className="text-white font-extrabold text-sm">KLIA Cargo Hub</span>
              </div>
            </div>
          </div>

          {/* Chart 2: Halal & Quality Radar Standards */}
          <div className="lg:col-span-6 bg-zinc-900/90 p-6 sm:p-8 rounded-3xl border border-zinc-800 shadow-2xl flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-red-500 uppercase tracking-wider font-mono">
                  Audit Metrics
                </span>
                <span className="text-xs text-zinc-400 font-medium flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-red-500" /> JAKIM Benchmark
                </span>
              </div>
              <h3 className="text-xl font-bold font-jp-serif text-white mt-1">
                Quality & Halal Compliance Scorecard
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                Standardised evaluation score across all imported meat & seafood batches.
              </p>
            </div>

            {/* Recharts Radar Chart */}
            <div className="h-64 w-full my-2">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={QUALITY_METRICS}>
                  <PolarGrid stroke="#27272a" />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: '#d4d4d8', fontSize: 11, fontWeight: 600 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#3f3f46" tick={false} />
                  <Radar
                    name="Nikuya Shomin Standard"
                    dataKey="score"
                    stroke="#b52a2a"
                    fill="#800000"
                    fillOpacity={0.65}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#09090b',
                      borderColor: '#3f3f46',
                      borderRadius: '0.75rem',
                      color: '#ffffff',
                      fontSize: '12px',
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-red-950/40 p-3.5 rounded-xl border border-red-800/60 text-xs text-zinc-300 flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-red-500 shrink-0" />
              <p className="leading-tight">
                <strong>Certified Halal Body:</strong> Japan Halal Association (JHA) is recognized directly by JAKIM Malaysia under International Halal Accreditation standards.
              </p>
            </div>
          </div>

        </div>

        {/* Cold Chain Logistics Freight Chart Banner */}
        <div className="bg-zinc-900/90 p-6 sm:p-8 rounded-3xl border border-zinc-800 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-extrabold text-red-500 uppercase tracking-wider font-mono">
                <Plane className="w-4 h-4" />
                <span>Weekly Air Freight & Cold Chain Storage Temperature Logs</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-jp-serif text-white mt-1">
                Real-time Cargo Volume & Cold Storage Thermal Monitoring
              </h3>
            </div>
            <div className="flex items-center gap-3 bg-zinc-950 px-4 py-2 rounded-2xl border border-zinc-800 text-xs font-bold text-white shrink-0">
              <Thermometer className="w-4 h-4 text-red-500" />
              <span>Target Storage: -18.0°C to -22.0°C</span>
            </div>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={LOGISTICS_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="week" stroke="#71717a" tick={{ fill: '#a1a1aa', fontSize: 12 }} />
                <YAxis stroke="#71717a" tick={{ fill: '#a1a1aa', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#09090b',
                    borderColor: '#3f3f46',
                    borderRadius: '0.75rem',
                    color: '#ffffff',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="wagyuKg" name="Wagyu Import (Kg)" fill="#800000" radius={[6, 6, 0, 0]} />
                <Bar dataKey="seafoodKg" name="Seafood Import (Kg)" fill="#d14949" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Interactive Prefecture & Region Showcase */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-jp-serif">
              Explore Our Sourcing Regions Across Japan
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto font-medium">
              Click on a prefecture below to view its specific Halal accrediting body, marbling grade specifications, and transport cold-chain protocols.
            </p>
          </div>

          {/* Region Tabs Selector */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {ORIGIN_REGIONS.map((reg) => (
              <button
                key={reg.id}
                onClick={() => setSelectedRegion(reg)}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                  selectedRegion.id === reg.id
                    ? 'bg-red-700 text-white shadow-xl border border-red-500 scale-105'
                    : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white border border-zinc-800'
                }`}
              >
                <span>{reg.region}</span>
                <span className="text-[10px] opacity-75 font-jp-serif">({reg.japaneseName})</span>
              </button>
            ))}
          </div>

          {/* Selected Region Detailed Card */}
          <div className="bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12">
            
            {/* Image & Overlay */}
            <div className="lg:col-span-5 relative min-h-[280px] bg-zinc-950">
              <img
                src={selectedRegion.image}
                alt={selectedRegion.item}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-zinc-900" />
              <div className="absolute bottom-4 left-4 right-4 bg-zinc-950/90 backdrop-blur-md p-4 rounded-2xl border border-zinc-800 text-white space-y-1">
                <span className="text-[10px] text-red-400 font-extrabold uppercase font-mono tracking-wider block">
                  Batch Code: {selectedRegion.batchNo}
                </span>
                <h4 className="font-bold font-jp-serif text-base">{selectedRegion.item}</h4>
              </div>
            </div>

            {/* Information Grid */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                  <div>
                    <span className="text-xs font-jp-serif text-red-500 font-bold block">
                      {selectedRegion.japaneseName}
                    </span>
                    <h3 className="text-2xl font-extrabold text-white font-jp-serif">
                      {selectedRegion.region}
                    </h3>
                  </div>
                  <span className="bg-red-950 text-red-400 text-xs font-bold px-3 py-1 rounded-xl border border-red-800/80">
                    {selectedRegion.marbling}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-zinc-300 mt-4 leading-relaxed font-medium">
                  {selectedRegion.details}
                </p>
              </div>

              {/* Specifications List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="bg-zinc-950 p-3.5 rounded-2xl border border-zinc-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-zinc-500 font-bold block">
                    Halal Certifying Body
                  </span>
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-red-500 shrink-0" />
                    <span>{selectedRegion.certBody}</span>
                  </span>
                </div>

                <div className="bg-zinc-950 p-3.5 rounded-2xl border border-zinc-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-zinc-500 font-bold block">
                    Cold Storage Temperature
                  </span>
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Thermometer className="w-4 h-4 text-red-500 shrink-0" />
                    <span>{selectedRegion.tempLog}</span>
                  </span>
                </div>

                <div className="bg-zinc-950 p-3.5 rounded-2xl border border-zinc-800 space-y-1 sm:col-span-2">
                  <span className="text-[10px] font-mono uppercase text-zinc-500 font-bold block">
                    Logistics & Air-Freight Frequency
                  </span>
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Plane className="w-4 h-4 text-red-500 shrink-0" />
                    <span>{selectedRegion.freight}</span>
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Interactive Batch Lookup Tool */}
        <div className="bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-950 p-6 sm:p-8 rounded-3xl border border-zinc-800 shadow-2xl space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-red-950 text-red-400 font-mono text-[10px] uppercase font-bold border border-red-800/60 mb-2">
                <FileText className="w-3 h-3" />
                <span>Live Import Inspection Lookup</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-jp-serif text-white">
                Simulated Batch Halal Permit Verification
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                Select or search an active shipment batch code to review arrival dates, MAQIS permits, and cold-chain logs.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 absolute left-3.5 top-3 text-zinc-500" />
              <input
                type="text"
                placeholder="Search batch code or item..."
                value={searchBatch}
                onChange={(e) => setSearchBatch(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-700 text-white text-xs rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-all placeholder:text-zinc-500 font-medium"
              />
            </div>
          </div>

          {/* Batch Selector Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {filteredBatches.map((batch) => (
              <button
                key={batch.code}
                onClick={() => setActiveBatch(batch)}
                className={`p-4 rounded-2xl text-left border transition-all cursor-pointer space-y-2 ${
                  activeBatch.code === batch.code
                    ? 'bg-red-950/60 border-red-600 text-white shadow-lg'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:bg-zinc-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-red-400 uppercase">
                    {batch.code}
                  </span>
                  <CheckCircle className="w-3.5 h-3.5 text-red-500" />
                </div>
                <h4 className="text-xs font-bold font-jp-serif line-clamp-1">{batch.title}</h4>
              </button>
            ))}
          </div>

          {/* Active Batch Inspection Receipt */}
          {activeBatch && (
            <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-zinc-800/80 pb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase text-zinc-500 font-bold block">
                    Inspection Batch ID
                  </span>
                  <h4 className="text-lg font-bold font-mono text-white">{activeBatch.code}</h4>
                  <span className="text-xs font-jp-serif text-zinc-300 font-medium">{activeBatch.title}</span>
                </div>
                <div className="bg-red-950 text-red-400 text-xs font-extrabold px-3 py-1.5 rounded-xl border border-red-800/80 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-red-500" />
                  <span>{activeBatch.status}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase font-mono">Origin Plant</span>
                  <span className="text-white font-bold">{activeBatch.origin}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase font-mono">Certifier</span>
                  <span className="text-white font-bold">{activeBatch.certifier}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase font-mono">MAQIS Import Permit</span>
                  <span className="text-white font-bold font-mono">{activeBatch.maqisPermit}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase font-mono">Arrival Temp</span>
                  <span className="text-white font-bold text-red-400">{activeBatch.temp}</span>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
