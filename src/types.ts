export type CategoryType = 'broths' | 'grill-meats' | 'seafood-veg' | 'appetizers' | 'drinks-desserts';

export interface MenuItem {
  id: string;
  name: string;
  japaneseName: string;
  category: CategoryType;
  price: number; // MYR
  description: string;
  imageUrl: string;
  isPopular?: boolean;
  isPremium?: boolean;
  isSpicy?: boolean;
  tags?: string[];
  dietaryInfo?: string;
}

export interface AyceTier {
  id: string;
  name: string;
  japaneseName: string;
  priceAdult: number;
  priceChild: number;
  timeLimitMinutes: number;
  description: string;
  features: string[];
  isPopular?: boolean;
  badge?: string;
}

export interface ReservationForm {
  date: string;
  timeSlot: string;
  partySize: number;
  seatingPreference: 'booth' | 'standard' | 'window';
  customerName: string;
  email: string;
  phone: string;
  specialRequests: string;
}

export interface BookingConfirmation {
  bookingId: string;
  details: ReservationForm;
  confirmedAt: string;
  tableAssigned: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  favoriteDish: string;
}
