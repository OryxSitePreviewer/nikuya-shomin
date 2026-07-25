import { MapPin, Clock, Phone, Navigation, Car, ExternalLink, Mail, MessageCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export function LocationSection() {
  return (
    <section id="location" className="py-16 lg:py-24 bg-transparent relative border-t border-zinc-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-700 text-white border border-red-500 text-xs font-extrabold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-white" />
            <span>Cyberjaya Location</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-jp-serif tracking-tight">
            Visit Us at Street Mall Cyberjaya
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-medium">
            Conveniently situated in Cyberjaya’s flagship Street Mall with ample covered parking and accessible ground floor entrance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Location Info Card */}
          <div className="lg:col-span-5 bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-zinc-800 shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              
              {/* Address Block */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-red-700 text-white border border-red-500 shrink-0 mt-1">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-white text-base font-jp-serif">
                    Restaurant Address
                  </h3>
                  <p className="text-xs text-zinc-300 mt-1 leading-relaxed font-medium">
                    {RESTAURANT_INFO.address}
                  </p>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start gap-4 pt-4 border-t border-zinc-800">
                <div className="p-3 rounded-2xl bg-red-950/80 text-red-500 border border-red-800/80 shrink-0 mt-1">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-white text-base font-jp-serif">
                    Operating Hours
                  </h3>
                  <p className="text-xs text-zinc-200 font-bold mt-1">
                    {RESTAURANT_INFO.operatingHours}
                  </p>
                  <p className="text-[11px] text-zinc-400 mt-0.5 font-medium">
                    Open 7 days a week, including public holidays.
                  </p>
                </div>
              </div>

              {/* Contact & Phone */}
              <div className="flex items-start gap-4 pt-4 border-t border-zinc-800">
                <div className="p-3 rounded-2xl bg-zinc-950 text-zinc-300 border border-zinc-800 shrink-0 mt-1">
                  <Phone className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <h3 className="font-extrabold text-white text-base font-jp-serif">
                    Contact & Reservations
                  </h3>
                  <p className="text-xs text-zinc-200 mt-1 font-semibold">
                    Phone: <a href={`tel:${RESTAURANT_INFO.phone}`} className="text-red-500 hover:underline font-bold">{RESTAURANT_INFO.phone}</a>
                  </p>
                  <p className="text-xs text-zinc-300 mt-0.5 font-medium">
                    Email: {RESTAURANT_INFO.email}
                  </p>
                </div>
              </div>

              {/* Driving & Parking Advice */}
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 space-y-1">
                <div className="font-extrabold text-white flex items-center gap-1.5">
                  <Car className="w-4 h-4 text-red-500" />
                  <span>Parking & Arrival Tip:</span>
                </div>
                <p className="text-zinc-400 font-medium leading-relaxed">
                  Park at the Shaftsbury Square Multi-Storey Visitor Car Park. Take the lift to Ground Floor (Street Mall) and head towards the central fountain courtyard.
                </p>
              </div>

            </div>

            {/* Maps CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <a
                href="https://waze.com/ul?q=Shaftsbury+Square+Cyberjaya"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-extrabold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all border border-zinc-700"
              >
                <Navigation className="w-4 h-4 text-red-500" />
                <span>Open in Waze</span>
              </a>

              <a
                href="https://maps.google.com/?q=Shaftsbury+Square+Cyberjaya"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md border border-red-500"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Google Maps</span>
              </a>
            </div>

          </div>

          {/* Map Visual Preview Container */}
          <div className="lg:col-span-7 bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl relative min-h-[380px] flex flex-col justify-between p-6 sm:p-8">
            
            {/* Overlay Map Graphics */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-25 mix-blend-overlay" />

            <div className="relative z-10 space-y-2">
              <span className="bg-red-600 text-white font-black text-[10px] px-3 py-1 rounded-md uppercase tracking-wider shadow-md">
                Street Mall Courtyard • Lot G-18
              </span>
              <h3 className="text-2xl font-bold font-jp-serif text-white">
                Shaftsbury Square, Cyberjaya
              </h3>
              <p className="text-xs text-zinc-300 max-w-md font-medium">
                Located right along Persiaran APEC, opposite Shaftsbury Residence and minutes away from D’Pulze Shopping Centre.
              </p>
            </div>

            {/* Interactive Pin Marker Graphic */}
            <div className="relative z-10 bg-zinc-950/95 backdrop-blur-md p-5 rounded-2xl border border-zinc-800 text-white max-w-md shadow-2xl space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-600 text-white border border-red-500 font-extrabold flex items-center justify-center text-lg">
                  肉
                </div>
                <div>
                  <h4 className="font-extrabold text-sm font-jp-serif text-white">Nikuya Shomin Steamboat & Grill</h4>
                  <p className="text-[11px] text-zinc-400 font-medium">Street Mall, Shaftsbury Square</p>
                </div>
              </div>
              <div className="text-xs text-zinc-300 border-t border-zinc-800 pt-2 flex items-center justify-between font-medium">
                <span>📍 Ground Floor Entrance</span>
                <span className="text-red-500 font-extrabold">Near Main Fountain</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
