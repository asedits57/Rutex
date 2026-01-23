"use client";

import { Clock, Users, Crown, CalendarClock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Vehicle } from "@/lib/ride-data";
import { calculateFare, formatFare, formatETA, formatHourlyRate } from "@/lib/ride-data";
import { cn } from "@/lib/utils";

interface VehicleCardProps {
  vehicle: Vehicle;
  distanceKm: number;
  isSelected: boolean;
  onSelect: () => void;
}

export function VehicleCard({
  vehicle,
  distanceKm,
  isSelected,
  onSelect,
}: VehicleCardProps) {
  const fare = calculateFare(vehicle, distanceKm);
  const isLuxury = vehicle.category === "luxury";

  return (
    <Card
      onClick={onSelect}
      className={cn(
        "relative cursor-pointer p-4 transition-all duration-200 hover:shadow-md",
        isSelected && !isLuxury && "ring-2 ring-primary bg-secondary/30",
        isSelected && isLuxury && "ring-2 ring-luxury bg-luxury-muted",
        !isSelected && "hover:bg-secondary/20",
        isLuxury && "border-luxury/30"
      )}
    >
      {/* Premium badge for luxury vehicles */}
      {isLuxury && (
        <Badge
          variant="secondary"
          className="absolute top-2 right-2 bg-luxury text-luxury-foreground gap-1"
        >
          <Crown className="h-3 w-3" />
          Premium
        </Badge>
      )}

      <div className="flex items-center gap-4">
        {/* Vehicle icon */}
        <div
          className={cn(
            "flex h-14 w-14 items-center justify-center rounded-xl text-2xl",
            isLuxury ? "bg-luxury/20" : "bg-secondary"
          )}
        >
          {vehicle.icon}
        </div>

        {/* Vehicle info */}
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-foreground">{vehicle.name}</h3>
          </div>
          <p className="text-sm text-muted-foreground">{vehicle.description}</p>

          {/* Meta info */}
          <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
            {vehicle.isPrebooked ? (
              <span className="flex items-center gap-1 text-luxury">
                <CalendarClock className="h-3 w-3" />
                Pre-book {vehicle.minBookingHours}h+ advance
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {formatETA(vehicle.etaMinutes)} away
              </span>
            )}
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              {vehicle.capacity}
            </span>
          </div>
        </div>

        {/* Price */}
        <div className="text-right">
          {isLuxury && vehicle.hourlyRate ? (
            <>
              <p className="text-lg font-bold text-luxury-foreground">
                {formatHourlyRate(vehicle.hourlyRate)}
              </p>
              <p className="text-xs text-muted-foreground">
                Min {vehicle.minRentalHours}h
              </p>
            </>
          ) : (
            <>
              <p className="text-lg font-bold text-foreground">
                {formatFare(fare)}
              </p>
              <p className="text-xs text-muted-foreground">{distanceKm} km</p>
            </>
          )}
        </div>
      </div>
    </Card>
  );
}
