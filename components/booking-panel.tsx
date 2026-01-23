"use client";

import { useState } from "react";
import { ArrowRight, Crown, MapPin, Route, CalendarClock, Sparkles, Clock, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { LocationInput } from "@/components/location-input";
import { RideSelector } from "@/components/ride-selector";
import type { Vehicle } from "@/lib/ride-data";
import { calculateFare, calculateLuxuryFare, formatFare, formatHourlyRate } from "@/lib/ride-data";

export function BookingPanel() {
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [showRides, setShowRides] = useState(false);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const [rentalHours, setRentalHours] = useState(2);

  // Mock distance calculation based on input length (simulating distance)
  // In a real app, this would use a maps API
  const mockDistance = pickup && drop ? Math.max(3, (pickup.length + drop.length) % 20 + 5) : 8;

  const handleSearchRides = () => {
    if (pickup && drop) {
      setShowRides(true);
    }
  };

  const handleBookRide = () => {
    if (selectedVehicle) {
      const isLuxury = selectedVehicle.isPrebooked;
      if (isLuxury) {
        const fare = calculateLuxuryFare(selectedVehicle, rentalHours);
        alert(
          `Chauffeur Service Booked!\n\nVehicle: ${selectedVehicle.name}\nPickup Location: ${pickup}\nScheduled: ${bookingDate} at ${bookingTime}\nDuration: ${rentalHours} hours\n\nYour personal chauffeur will arrive with the car and stay with you for the entire duration. Enjoy unlimited pickups and drops!\n\nTotal Fare: ${formatFare(fare)}`
        );
      } else {
        alert(
          `Booking confirmed!\n\nVehicle: ${selectedVehicle.name}\nPickup: ${pickup}\nDrop: ${drop}\nFare: ${formatFare(calculateFare(selectedVehicle, mockDistance))}`
        );
      }
    }
  };

  // Check if pre-booking requirements are met
  const canBookLuxury = selectedVehicle?.isPrebooked ? bookingDate && bookingTime : true;
  
  // Get minimum date (today) and minimum time based on vehicle requirements
  const getMinDateTime = () => {
    const now = new Date();
    const minDate = now.toISOString().split("T")[0];
    return { minDate };
  };
  
  const { minDate } = getMinDateTime();

  return (
    <Card className="w-full max-w-md mx-auto shadow-lg border-0 bg-card">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
            <Route className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Book a Ride</h2>
            <p className="text-sm text-muted-foreground">
              Get where you need to go
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Location inputs */}
        <div className="space-y-3 rounded-xl bg-secondary/30 p-4">
          <LocationInput
            type="pickup"
            value={pickup}
            onChange={setPickup}
            placeholder="Enter pickup location"
          />
          
          {/* Connector line */}
          <div className="ml-4 flex items-center gap-3 py-1">
            <div className="h-6 w-0.5 bg-border" />
          </div>

          <LocationInput
            type="drop"
            value={drop}
            onChange={setDrop}
            placeholder="Where to?"
          />
        </div>

        {/* Search rides button */}
        {!showRides && (
          <Button
            onClick={handleSearchRides}
            disabled={!pickup || !drop}
            className="w-full h-12 text-base font-semibold"
          >
            Search Rides
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}

        {/* Ride options */}
        {showRides && pickup && drop && (
          <>
            <Separator />
            
            {/* Distance info */}
            <div className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Estimated distance</span>
              </div>
              <span className="font-semibold text-foreground">{mockDistance} km</span>
            </div>

            <RideSelector
              distanceKm={mockDistance}
              selectedVehicle={selectedVehicle}
              onSelectVehicle={setSelectedVehicle}
            />

            {/* Book button */}
            {selectedVehicle && (
              <div className="space-y-3 pt-2">
                {/* Chauffeur service booking for luxury vehicles */}
                {selectedVehicle.isPrebooked && (
                  <div className="rounded-lg border border-luxury/30 bg-luxury/5 p-4 space-y-4">
                    <div className="flex items-center gap-2 text-luxury-foreground">
                      <Sparkles className="h-4 w-4" />
                      <span className="text-sm font-medium">Your Own Car Experience</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Personal chauffeur service with unlimited pickups and drops. Book at least {selectedVehicle.minBookingHours}h in advance.
                    </p>
                    
                    {/* Duration selector */}
                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Rental Duration (min {selectedVehicle.minRentalHours}h)
                      </Label>
                      <div className="flex items-center gap-3">
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          className="h-10 w-10 border-luxury/30 bg-transparent"
                          onClick={() => setRentalHours(Math.max(selectedVehicle.minRentalHours || 2, rentalHours - 1))}
                          disabled={rentalHours <= (selectedVehicle.minRentalHours || 2)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <div className="flex-1 text-center">
                          <span className="text-2xl font-bold text-foreground">{rentalHours}</span>
                          <span className="text-sm text-muted-foreground ml-1">hours</span>
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          className="h-10 w-10 border-luxury/30 bg-transparent"
                          onClick={() => setRentalHours(Math.min(24, rentalHours + 1))}
                          disabled={rentalHours >= 24}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label htmlFor="booking-date" className="text-xs text-muted-foreground">
                          Date
                        </Label>
                        <Input
                          id="booking-date"
                          type="date"
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          min={minDate}
                          className="h-10"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="booking-time" className="text-xs text-muted-foreground">
                          Start Time
                        </Label>
                        <Input
                          id="booking-time"
                          type="time"
                          value={bookingTime}
                          onChange={(e) => setBookingTime(e.target.value)}
                          className="h-10"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {selectedVehicle.isPrebooked ? `Total (${rentalHours}h)` : "Total fare"}
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {selectedVehicle.isPrebooked 
                        ? formatFare(calculateLuxuryFare(selectedVehicle, rentalHours))
                        : formatFare(calculateFare(selectedVehicle, mockDistance))
                      }
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">
                      {selectedVehicle.name}
                    </p>
                    {selectedVehicle.category === "luxury" && (
                      <div className="flex items-center gap-1 text-luxury">
                        <Crown className="h-3 w-3" />
                        <span className="text-xs font-medium">Chauffeur Service</span>
                      </div>
                    )}
                  </div>
                </div>

                <Button
                  onClick={handleBookRide}
                  disabled={!canBookLuxury}
                  className={`w-full h-12 text-base font-semibold ${
                    selectedVehicle.category === "luxury"
                      ? "bg-luxury text-luxury-foreground hover:bg-luxury/90 disabled:bg-luxury/50"
                      : ""
                  }`}
                >
                  {selectedVehicle.isPrebooked ? "Schedule" : "Book"} {selectedVehicle.name}
                </Button>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
