import React from 'react';
import { BookingConfirmation } from '../types';
import { CheckCircle2, Calendar, Clock, Users, MapPin, X, Printer, Phone, Share2 } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface ReservationModalProps {
  booking: BookingConfirmation | null;
  onClose: () => void;
}

export function ReservationModal({ booking, onClose }: ReservationModalProps) {
  if (!booking) return null;

  const { details, bookingId, confirmedAt, tableAssigned } = booking;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-200 relative animate-scaleUp my-8">
        
        {/* Modal Top Header */}
        <div className="bg-[#1C1917] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-stone-400 hover:text-white p-2 rounded-full hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center font-bold shadow-md border border-red-500">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-mono text-red-500 font-bold tracking-wider uppercase">
                Reservation Confirmed
              </span>
              <h3 className="text-xl font-bold font-jp-serif text-white">
                Nikuya Shomin Cyberjaya
              </h3>
            </div>
          </div>
        </div>

        {/* Receipt Voucher Body */}
        <div className="p-6 space-y-6 bg-[#FAF7F2]">
          
          {/* Booking ID Banner */}
          <div className="bg-white p-4 rounded-2xl border border-stone-200 flex justify-between items-center shadow-xs">
            <div>
              <span className="text-[10px] text-stone-400 uppercase font-mono tracking-wider font-bold block">
                Booking Reference Code
              </span>
              <span className="text-lg font-black text-stone-900 font-mono tracking-wider">
                {bookingId}
              </span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-stone-400 uppercase font-mono tracking-wider font-bold block">
                Assigned Seating
              </span>
              <span className="text-xs font-bold text-red-700 bg-red-100 px-2.5 py-1 rounded-md inline-block mt-0.5 border border-red-200">
                {tableAssigned}
              </span>
            </div>
          </div>

          {/* Details Table */}
          <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-3 text-xs">
            <div className="flex justify-between items-center py-1.5 border-b border-stone-100">
              <span className="text-stone-500 font-medium flex items-center gap-2">
                <Calendar className="w-4 h-4 text-stone-400" /> Date
              </span>
              <span className="font-bold text-stone-900 text-sm">{details.date}</span>
            </div>

            <div className="flex justify-between items-center py-1.5 border-b border-stone-100">
              <span className="text-stone-500 font-medium flex items-center gap-2">
                <Clock className="w-4 h-4 text-stone-400" /> Time Slot
              </span>
              <span className="font-bold text-stone-900 text-sm">{details.timeSlot}</span>
            </div>

            <div className="flex justify-between items-center py-1.5 border-b border-stone-100">
              <span className="text-stone-500 font-medium flex items-center gap-2">
                <Users className="w-4 h-4 text-stone-400" /> Party Size
              </span>
              <span className="font-bold text-stone-900 text-sm">{details.partySize} Guests</span>
            </div>

            <div className="flex justify-between items-center py-1.5 border-b border-stone-100">
              <span className="text-stone-500 font-medium">Guest Name</span>
              <span className="font-bold text-stone-900">{details.customerName}</span>
            </div>

            <div className="flex justify-between items-center py-1.5 border-b border-stone-100">
              <span className="text-stone-500 font-medium">Phone & Email</span>
              <span className="font-semibold text-stone-800">{details.phone}</span>
            </div>

            {details.specialRequests && (
              <div className="pt-2">
                <span className="text-stone-500 font-medium block">Special Requests:</span>
                <p className="text-stone-700 italic mt-0.5 bg-stone-50 p-2 rounded-lg border border-stone-200">
                  "{details.specialRequests}"
                </p>
              </div>
            )}
          </div>

          {/* Arrival Location & Instructions */}
          <div className="bg-stone-900 text-stone-200 p-4 rounded-2xl text-xs space-y-2">
            <div className="flex items-center gap-2 text-red-500 font-bold">
              <MapPin className="w-4 h-4" />
              <span>Location Instructions</span>
            </div>
            <p className="text-stone-300 leading-relaxed">
              Lot G-18, Street Mall, Shaftsbury Square, Cyberjaya. Please present this reference code or your phone number upon arrival.
            </p>
            <div className="text-[11px] text-stone-400 pt-1 border-t border-stone-800 flex justify-between items-center">
              <span>Hold time: 15 minutes max</span>
              <a href="tel:+60123897120" className="text-red-500 hover:underline flex items-center gap-1 font-semibold">
                <Phone className="w-3 h-3" /> Call Restaurant
              </a>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handlePrint}
              className="flex-1 py-3 bg-stone-200 hover:bg-stone-300 text-stone-800 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Voucher</span>
            </button>

            <button
              onClick={onClose}
              className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md border border-red-500"
            >
              <span>Done & Close</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
