import { useState, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, CreditCard, Sparkles, CheckCircle2, Copy, Download, Share2, RefreshCw, QrCode, Heart, Award, ChevronRight, User, Mail, MessageSquare } from 'lucide-react';

interface GiftCardData {
  id: string;
  amount: number;
  senderName: string;
  senderEmail: string;
  recipientName: string;
  recipientEmail: string;
  message: string;
  theme: 'crimson' | 'gold' | 'kuro' | 'sakura';
  createdAt: string;
  expiresAt: string;
}

const PRESET_AMOUNTS = [
  { amount: 50, title: 'Starter Tasting Voucher', desc: 'Perfect for lunch shabu-shabu or solo dining' },
  { amount: 100, title: 'Duo Steamboat & Grill', desc: 'Ideal dual-broth & yakiniku experience for 2' },
  { amount: 200, title: 'Wagyu Feast & Booth Pass', desc: 'Premium Wagyu dining with cozy private booth' },
  { amount: 500, title: 'VIP Group Celebration', desc: 'Grand family feast & celebratory gathering' },
];

const CARD_THEMES = [
  {
    id: 'crimson',
    name: 'Shomin Crimson',
    bgClass: 'bg-gradient-to-br from-red-950 via-zinc-900 to-red-900 border-red-600/60 text-white',
    accentText: 'text-red-400',
    badgeBg: 'bg-red-600/30 text-red-300 border-red-500/50',
    qrBg: '#ffffff',
    qrFg: '#7f1d1d'
  },
  {
    id: 'gold',
    name: 'Imperial Gold',
    bgClass: 'bg-gradient-to-br from-amber-950 via-zinc-900 to-amber-900 border-amber-500/60 text-amber-100',
    accentText: 'text-amber-300',
    badgeBg: 'bg-amber-500/30 text-amber-200 border-amber-400/50',
    qrBg: '#ffffff',
    qrFg: '#78350f'
  },
  {
    id: 'kuro',
    name: 'Kuro Noir VIP',
    bgClass: 'bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 border-zinc-700/80 text-zinc-100',
    accentText: 'text-zinc-300',
    badgeBg: 'bg-zinc-800 text-zinc-200 border-zinc-600',
    qrBg: '#ffffff',
    qrFg: '#18181b'
  },
  {
    id: 'sakura',
    name: 'Sakura Blossom',
    bgClass: 'bg-gradient-to-br from-rose-950 via-zinc-900 to-red-950 border-rose-500/60 text-rose-100',
    accentText: 'text-rose-300',
    badgeBg: 'bg-rose-500/30 text-rose-200 border-rose-400/50',
    qrBg: '#ffffff',
    qrFg: '#881337'
  }
] as const;

export function GiftCardSection() {
  const [selectedAmount, setSelectedAmount] = useState<number>(100);
  const [customAmountInput, setCustomAmountInput] = useState<string>('');
  const [isCustom, setIsCustom] = useState<boolean>(false);

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [message, setMessage] = useState('Enjoy an authentic Wagyu Yakiniku & Shabu-Shabu feast on me at Nikuya Shomin Cyberjaya!');
  const [selectedTheme, setSelectedTheme] = useState<'crimson' | 'gold' | 'kuro' | 'sakura'>('crimson');

  const [generatedCard, setGeneratedCard] = useState<GiftCardData | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const effectiveAmount = isCustom ? (parseInt(customAmountInput) || 0) : selectedAmount;

  const handleSelectPreset = (amt: number) => {
    setIsCustom(false);
    setSelectedAmount(amt);
    setCustomAmountInput('');
  };

  const handleCustomInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsCustom(true);
    setCustomAmountInput(e.target.value);
  };

  const generateGiftCard = (e: React.FormEvent) => {
    e.preventDefault();

    if (effectiveAmount < 30) {
      alert('Minimum gift card amount is RM 30.');
      return;
    }

    const uniqueId = `NS-GC-${Math.random().toString(36).substring(2, 7).toUpperCase()}-${new Date().getFullYear()}`;
    const today = new Date();
    const expiryDate = new Date(today.setFullYear(today.getFullYear() + 1)).toLocaleDateString('en-MY', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });

    const newCard: GiftCardData = {
      id: uniqueId,
      amount: effectiveAmount,
      senderName: senderName.trim() || 'A Generous Friend',
      senderEmail: senderEmail.trim(),
      recipientName: recipientName.trim() || 'Valued Guest',
      recipientEmail: recipientEmail.trim(),
      message: message.trim() || 'Enjoy an authentic dining experience at Nikuya Shomin!',
      theme: selectedTheme,
      createdAt: new Date().toLocaleDateString('en-MY', { year: 'numeric', month: 'short', day: 'numeric' }),
      expiresAt: expiryDate
    };

    setGeneratedCard(newCard);

    // Fire festive celebration confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#dc2626', '#f59e0b', '#fbbf24', '#ffffff']
    });
  };

  const activeThemeObj = CARD_THEMES.find(t => t.id === selectedTheme) || CARD_THEMES[0];

  const copyVoucherCode = () => {
    if (!generatedCard) return;
    navigator.clipboard.writeText(generatedCard.id);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  return (
    <section id="gift-cards" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-zinc-950/70 border-t border-zinc-900">
      {/* Background Subtle Accent Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-950/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/80 border border-red-600/50 text-red-300 text-xs font-bold tracking-wider uppercase">
            <Gift className="w-3.5 h-3.5 text-amber-400" />
            <span>Digital Dining Voucher</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-jp-serif tracking-tight">
            Nikuya Shomin Gift Cards
          </h2>
          <p className="text-zinc-300 text-base sm:text-lg leading-relaxed font-medium">
            Treat family, friends, or colleagues to Cyberjaya’s finest All-You-Can-Eat Dual Broth Shabu-Shabu & Tabletop Yakiniku Grill. Generated instantly with a personalized scannable QR Code.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Customization Form (7 cols) */}
          <div className="lg:col-span-7 bg-zinc-900/90 border border-zinc-800/90 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md space-y-8">
            
            {/* Step 1: Select Denomination */}
            <div className="space-y-4">
              <label className="text-sm font-bold text-white tracking-wide uppercase flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center text-xs font-black">1</span>
                <span>Select Voucher Value (MYR)</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PRESET_AMOUNTS.map((item) => (
                  <button
                    key={item.amount}
                    type="button"
                    onClick={() => handleSelectPreset(item.amount)}
                    className={`p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                      !isCustom && selectedAmount === item.amount
                        ? 'bg-red-950/80 border-red-500 shadow-lg shadow-red-950/50 text-white'
                        : 'bg-zinc-950/60 border-zinc-800 text-zinc-300 hover:bg-zinc-800/80 hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-center justify-between font-extrabold text-lg text-white">
                      <span>RM {item.amount}</span>
                      {!isCustom && selectedAmount === item.amount && (
                        <CheckCircle2 className="w-5 h-5 text-red-400" />
                      )}
                    </div>
                    <div className="text-xs text-zinc-400 font-semibold mt-1">{item.title}</div>
                    <div className="text-[11px] text-zinc-500 line-clamp-1 mt-0.5">{item.desc}</div>
                  </button>
                ))}
              </div>

              {/* Custom Amount Input */}
              <div className="pt-2">
                <div className={`flex items-center gap-3 p-3 rounded-2xl border transition-all ${
                  isCustom ? 'bg-red-950/80 border-red-500' : 'bg-zinc-950/60 border-zinc-800'
                }`}>
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider pl-2">Custom Amount:</span>
                  <div className="relative flex-grow flex items-center">
                    <span className="absolute left-3 text-sm font-bold text-zinc-400">RM</span>
                    <input
                      type="number"
                      min="30"
                      max="1000"
                      placeholder="Enter amount (e.g. 150)"
                      value={customAmountInput}
                      onChange={handleCustomInput}
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-xl py-2 pl-10 pr-4 text-white text-sm font-bold focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Choose Theme */}
            <div className="space-y-4">
              <label className="text-sm font-bold text-white tracking-wide uppercase flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center text-xs font-black">2</span>
                <span>Choose Card Design Theme</span>
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {CARD_THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTheme(t.id as any)}
                    className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                      selectedTheme === t.id
                        ? 'border-red-500 bg-red-950/50 shadow-md'
                        : 'border-zinc-800 bg-zinc-950/40 hover:border-zinc-700'
                    }`}
                  >
                    <div className={`w-full h-8 rounded-lg mb-2 ${t.bgClass} flex items-center justify-center text-xs font-bold border`}>
                      <Sparkles className="w-3.5 h-3.5 opacity-80" />
                    </div>
                    <span className="text-xs font-bold text-white block">{t.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Recipient Details */}
            <form onSubmit={generateGiftCard} className="space-y-4 pt-2">
              <label className="text-sm font-bold text-white tracking-wide uppercase flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center text-xs font-black">3</span>
                <span>Recipient & Greeting Message</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-red-400" />
                    Your Name (Sender)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Faris"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white text-sm focus:outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-amber-400" />
                    Recipient Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white text-sm focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-red-400" />
                  Personal Gift Message
                </label>
                <textarea
                  rows={2}
                  maxLength={180}
                  placeholder="Add a sweet note..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white text-sm focus:outline-none focus:border-red-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-red-700 via-red-600 to-red-700 hover:from-red-600 hover:to-red-500 text-white font-extrabold text-base shadow-xl shadow-red-950/80 border border-red-500/80 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                <QrCode className="w-5 h-5 text-amber-300" />
                <span>Generate Digital Gift Card & QR Code</span>
              </button>
            </form>

          </div>

          {/* Right Column: Live Card Preview & Voucher Display (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="text-center lg:text-left space-y-1">
              <h3 className="text-lg font-bold text-white flex items-center gap-2 justify-center lg:justify-start">
                <CreditCard className="w-5 h-5 text-red-500" />
                <span>Live Card Preview</span>
              </h3>
              <p className="text-xs text-zinc-400">Instantly rendered with scannable QR code upon generation.</p>
            </div>

            {/* Rendered Digital Card */}
            <div
              ref={cardRef}
              className={`relative overflow-hidden rounded-3xl p-6 border-2 shadow-2xl transition-all duration-300 ${activeThemeObj.bgClass}`}
            >
              {/* Background Japanese Watermark Texture */}
              <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 opacity-10 font-jp-serif text-8xl pointer-events-none select-none">
                肉屋
              </div>

              {/* Card Header */}
              <div className="flex items-start justify-between relative z-10 pb-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-black/40 border border-white/20 p-1 flex items-center justify-center overflow-hidden">
                    <img src="/nikuya-shomin-logo.png" alt="Nikuya Shomin" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <span className="font-bold text-sm tracking-tight font-jp-serif block text-white">NIKUYA SHOMIN</span>
                    <span className="text-[10px] opacity-80 uppercase tracking-widest font-mono">GIFT VOUCHER</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] uppercase font-semibold text-white/70 block">Value</span>
                  <span className="text-2xl font-black tracking-tight text-amber-300 font-mono">
                    RM {effectiveAmount || 0}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="py-6 space-y-4 relative z-10">
                <div>
                  <span className="text-[10px] uppercase font-bold text-white/60 block">Prepared For</span>
                  <p className="text-lg font-extrabold tracking-wide text-white font-jp-serif">
                    {recipientName || 'Valued Guest'}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-black/30 border border-white/10 backdrop-blur-sm">
                  <span className="text-[10px] uppercase font-bold text-amber-300/80 block mb-0.5">Personal Message</span>
                  <p className="text-xs italic text-white/90 leading-relaxed font-serif">
                    "{message || 'Enjoy your meal at Nikuya Shomin Cyberjaya!'}"
                  </p>
                </div>
              </div>

              {/* Card Footer with QR or Placeholder */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between relative z-10">
                <div>
                  <span className="text-[10px] uppercase font-bold text-white/60 block">Voucher Code</span>
                  <span className="text-xs font-mono font-bold tracking-wider text-amber-200">
                    {generatedCard ? generatedCard.id : 'NS-GC-XXXXX-2026'}
                  </span>
                  <span className="text-[9px] text-white/50 block mt-0.5">Valid at Street Mall Cyberjaya</span>
                </div>

                <div className="bg-white p-2 rounded-xl shadow-md border border-black/20">
                  <QRCodeSVG
                    value={generatedCard ? `https://nikuyashomin.com/redeem?code=${generatedCard.id}` : 'https://nikuyashomin.com'}
                    size={64}
                    bgColor={activeThemeObj.qrBg}
                    fgColor={activeThemeObj.qrFg}
                    level="M"
                  />
                </div>
              </div>
            </div>

            {/* Actions for Generated Voucher */}
            <AnimatePresence>
              {generatedCard && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-zinc-900 border border-red-600/50 rounded-2xl p-5 shadow-xl space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-green-400 font-extrabold text-sm">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Gift Card Created Successfully!</span>
                    </div>
                    <span className="text-xs font-mono text-zinc-400">Exp: {generatedCard.expiresAt}</span>
                  </div>

                  <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-amber-300 tracking-widest pl-1">{generatedCard.id}</span>
                    <button
                      onClick={copyVoucherCode}
                      className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {copiedCode ? <CheckCircle2 className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
                    </button>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Show this QR code to the cashier at <strong>Lot G-18, Street Mall Cyberjaya</strong> during payment to redeem your RM {generatedCard.amount} discount.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>
      </div>
    </section>
  );
}
