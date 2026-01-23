/**
 * Mock ride data for the ride-hailing app
 * 
 * FARE CALCULATION LOGIC:
 * - Base fare: Fixed amount per vehicle type
 * - Per km rate: Cost per kilometer
 * - Total fare = baseFare + (distance * perKmRate)
 * 
 * LUXURY PRICING:
 * - Luxury vehicles have exactly 2x the fare of standard vehicles
 * - This is achieved by doubling both base fare and per km rate
 */

export type VehicleType = 'bike' | 'auto' | 'mini' | 'sedan' | 'rolls-royce' | 'bmw' | 'ferrari' | 'audi' | 'mercedes' | 'bentley' | 'porsche' | 'lamborghini' | 'maserati' | 'jaguar' | 'lexus' | 'range-rover';

export interface Vehicle {
  id: string;
  name: string;
  type: VehicleType;
  category: 'standard' | 'luxury';
  icon: string;
  description: string;
  capacity: number;
  baseFare: number; // Base fare in currency units (or hourly rate for luxury)
  perKmRate: number; // Rate per kilometer (not used for luxury)
  etaMinutes: number; // Estimated time of arrival in minutes (for standard)
  isPrebooked?: boolean; // Luxury vehicles require pre-booking
  minBookingHours?: number; // Minimum hours in advance for pre-booking
  hourlyRate?: number; // Hourly rate for luxury chauffeur service
  minRentalHours?: number; // Minimum rental duration for luxury
}

// Standard vehicles - affordable, everyday rides
export const standardVehicles: Vehicle[] = [
  {
    id: 'bike',
    name: 'Bike',
    type: 'bike',
    category: 'standard',
    icon: '🏍️',
    description: 'Quick & affordable',
    capacity: 1,
    baseFare: 20,
    perKmRate: 8,
    etaMinutes: 3,
  },
  {
    id: 'auto',
    name: 'Auto',
    type: 'auto',
    category: 'standard',
    icon: '🛺',
    description: 'Economical 3-wheeler',
    capacity: 3,
    baseFare: 30,
    perKmRate: 12,
    etaMinutes: 5,
  },
  {
    id: 'mini',
    name: 'Mini Car',
    type: 'mini',
    category: 'standard',
    icon: '🚗',
    description: 'Compact & comfortable',
    capacity: 4,
    baseFare: 50,
    perKmRate: 15,
    etaMinutes: 7,
  },
  {
    id: 'sedan',
    name: 'Sedan',
    type: 'sedan',
    category: 'standard',
    icon: '🚙',
    description: 'Spacious ride',
    capacity: 4,
    baseFare: 70,
    perKmRate: 18,
    etaMinutes: 8,
  },
];

// Luxury vehicles - premium chauffeur service (your own car experience)
// Hourly rental with personal chauffeur - unlimited pickups and drops
export const luxuryVehicles: Vehicle[] = [
  {
    id: 'rolls-royce',
    name: 'Rolls Royce Phantom',
    type: 'rolls-royce',
    category: 'luxury',
    icon: '👑',
    description: 'Ultimate luxury & elegance',
    capacity: 4,
    baseFare: 1500,
    perKmRate: 0,
    etaMinutes: 0,
    isPrebooked: true,
    minBookingHours: 24,
    hourlyRate: 5000,
    minRentalHours: 4,
  },
  {
    id: 'bmw',
    name: 'BMW 7 Series',
    type: 'bmw',
    category: 'luxury',
    icon: '🔵',
    description: 'Executive class comfort',
    capacity: 4,
    baseFare: 500,
    perKmRate: 0,
    etaMinutes: 0,
    isPrebooked: true,
    minBookingHours: 6,
    hourlyRate: 1500,
    minRentalHours: 2,
  },
  {
    id: 'ferrari',
    name: 'Ferrari Roma',
    type: 'ferrari',
    category: 'luxury',
    icon: '🏎️',
    description: 'Italian supercar experience',
    capacity: 2,
    baseFare: 2000,
    perKmRate: 0,
    etaMinutes: 0,
    isPrebooked: true,
    minBookingHours: 24,
    hourlyRate: 8000,
    minRentalHours: 3,
  },
  {
    id: 'audi',
    name: 'Audi A8 L',
    type: 'audi',
    category: 'luxury',
    icon: '⚫',
    description: 'German engineering excellence',
    capacity: 4,
    baseFare: 400,
    perKmRate: 0,
    etaMinutes: 0,
    isPrebooked: true,
    minBookingHours: 4,
    hourlyRate: 1200,
    minRentalHours: 2,
  },
  {
    id: 'mercedes',
    name: 'Mercedes S-Class',
    type: 'mercedes',
    category: 'luxury',
    icon: '⭐',
    description: 'The best or nothing',
    capacity: 4,
    baseFare: 600,
    perKmRate: 0,
    etaMinutes: 0,
    isPrebooked: true,
    minBookingHours: 6,
    hourlyRate: 1800,
    minRentalHours: 2,
  },
  {
    id: 'bentley',
    name: 'Bentley Continental',
    type: 'bentley',
    category: 'luxury',
    icon: '🅱️',
    description: 'British craftsmanship',
    capacity: 4,
    baseFare: 1200,
    perKmRate: 0,
    etaMinutes: 0,
    isPrebooked: true,
    minBookingHours: 12,
    hourlyRate: 4000,
    minRentalHours: 3,
  },
  {
    id: 'porsche',
    name: 'Porsche Panamera',
    type: 'porsche',
    category: 'luxury',
    icon: '🔴',
    description: 'Sports luxury sedan',
    capacity: 4,
    baseFare: 800,
    perKmRate: 0,
    etaMinutes: 0,
    isPrebooked: true,
    minBookingHours: 6,
    hourlyRate: 2500,
    minRentalHours: 2,
  },
  {
    id: 'lamborghini',
    name: 'Lamborghini Urus',
    type: 'lamborghini',
    category: 'luxury',
    icon: '🟡',
    description: 'Super SUV experience',
    capacity: 4,
    baseFare: 1800,
    perKmRate: 0,
    etaMinutes: 0,
    isPrebooked: true,
    minBookingHours: 24,
    hourlyRate: 6000,
    minRentalHours: 3,
  },
  {
    id: 'maserati',
    name: 'Maserati Quattroporte',
    type: 'maserati',
    category: 'luxury',
    icon: '🔱',
    description: 'Italian grand tourer',
    capacity: 4,
    baseFare: 700,
    perKmRate: 0,
    etaMinutes: 0,
    isPrebooked: true,
    minBookingHours: 6,
    hourlyRate: 2000,
    minRentalHours: 2,
  },
  {
    id: 'jaguar',
    name: 'Jaguar XJ',
    type: 'jaguar',
    category: 'luxury',
    icon: '🐆',
    description: 'British luxury sedan',
    capacity: 4,
    baseFare: 450,
    perKmRate: 0,
    etaMinutes: 0,
    isPrebooked: true,
    minBookingHours: 4,
    hourlyRate: 1400,
    minRentalHours: 2,
  },
  {
    id: 'lexus',
    name: 'Lexus LS',
    type: 'lexus',
    category: 'luxury',
    icon: '🇯🇵',
    description: 'Japanese precision luxury',
    capacity: 4,
    baseFare: 400,
    perKmRate: 0,
    etaMinutes: 0,
    isPrebooked: true,
    minBookingHours: 4,
    hourlyRate: 1300,
    minRentalHours: 2,
  },
  {
    id: 'range-rover',
    name: 'Range Rover Autobiography',
    type: 'range-rover',
    category: 'luxury',
    icon: '🟢',
    description: 'Luxury SUV comfort',
    capacity: 5,
    baseFare: 700,
    perKmRate: 0,
    etaMinutes: 0,
    isPrebooked: true,
    minBookingHours: 6,
    hourlyRate: 2200,
    minRentalHours: 2,
  },
];

/**
 * Calculate fare based on distance (for standard vehicles)
 * @param vehicle - The vehicle object
 * @param distanceKm - Distance in kilometers
 * @returns Total fare rounded to nearest integer
 */
export function calculateFare(vehicle: Vehicle, distanceKm: number): number {
  const totalFare = vehicle.baseFare + (distanceKm * vehicle.perKmRate);
  return Math.round(totalFare);
}

/**
 * Calculate fare for luxury chauffeur service (hourly rental)
 * @param vehicle - The luxury vehicle object
 * @param hours - Rental duration in hours
 * @returns Total fare rounded to nearest integer
 */
export function calculateLuxuryFare(vehicle: Vehicle, hours: number): number {
  if (!vehicle.hourlyRate) return 0;
  const effectiveHours = Math.max(hours, vehicle.minRentalHours || 1);
  const totalFare = vehicle.baseFare + (effectiveHours * vehicle.hourlyRate);
  return Math.round(totalFare);
}

/**
 * Format hourly rate as string
 */
export function formatHourlyRate(rate: number): string {
  return `₹${rate}/hr`;
}

/**
 * Format fare as currency string
 * @param amount - Fare amount
 * @returns Formatted string with currency symbol
 */
export function formatFare(amount: number): string {
  return `₹${amount}`;
}

/**
 * Format ETA as human-readable string
 * @param minutes - ETA in minutes
 * @returns Formatted string
 */
export function formatETA(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
}
