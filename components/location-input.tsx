"use client";

import { MapPin, Navigation } from "lucide-react";
import { Input } from "@/components/ui/input";

interface LocationInputProps {
  type: "pickup" | "drop";
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function LocationInput({
  type,
  value,
  onChange,
  placeholder,
}: LocationInputProps) {
  const isPickup = type === "pickup";

  return (
    <div className="relative flex items-center gap-3">
      {/* Location indicator */}
      <div className="flex flex-col items-center">
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-full ${
            isPickup
              ? "bg-primary text-primary-foreground"
              : "bg-destructive text-destructive-foreground"
          }`}
        >
          {isPickup ? (
            <Navigation className="h-4 w-4" />
          ) : (
            <MapPin className="h-4 w-4" />
          )}
        </div>
      </div>

      {/* Input field */}
      <div className="flex-1">
        <label className="mb-1 block text-xs font-medium text-muted-foreground">
          {isPickup ? "Pickup Location" : "Drop Location"}
        </label>
        <Input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder || (isPickup ? "Enter pickup location" : "Where to?")}
          className="border-0 bg-secondary/50 px-3 py-2 text-sm font-medium placeholder:text-muted-foreground focus-visible:ring-1"
        />
      </div>
    </div>
  );
}
