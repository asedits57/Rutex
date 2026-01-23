"use client";

import { useState, useMemo } from "react";
import { Crown, Car, CalendarClock, Sparkles, Search } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { VehicleCard } from "@/components/vehicle-card";
import { standardVehicles, luxuryVehicles, type Vehicle } from "@/lib/ride-data";

interface RideSelectorProps {
  distanceKm: number;
  selectedVehicle: Vehicle | null;
  onSelectVehicle: (vehicle: Vehicle) => void;
}

export function RideSelector({
  distanceKm,
  selectedVehicle,
  onSelectVehicle,
}: RideSelectorProps) {
  const [activeTab, setActiveTab] = useState<"standard" | "luxury">("standard");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter luxury vehicles based on search query
  const filteredLuxuryVehicles = useMemo(() => {
    if (!searchQuery.trim()) return luxuryVehicles;
    const query = searchQuery.toLowerCase();
    return luxuryVehicles.filter(
      (vehicle) =>
        vehicle.name.toLowerCase().includes(query) ||
        vehicle.description.toLowerCase().includes(query) ||
        vehicle.type.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="space-y-4">
      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as "standard" | "luxury")}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-2 bg-secondary">
          <TabsTrigger
            value="standard"
            className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Car className="h-4 w-4" />
            Standard
          </TabsTrigger>
          <TabsTrigger
            value="luxury"
            className="flex items-center gap-2 data-[state=active]:bg-luxury data-[state=active]:text-luxury-foreground"
          >
            <Crown className="h-4 w-4" />
            Luxury
          </TabsTrigger>
        </TabsList>

        <TabsContent value="standard" className="mt-4 space-y-3">
          <div className="mb-2">
            <p className="text-sm text-muted-foreground">
              Common and affordable ride options
            </p>
          </div>
          {standardVehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              distanceKm={distanceKm}
              isSelected={selectedVehicle?.id === vehicle.id}
              onSelect={() => onSelectVehicle(vehicle)}
            />
          ))}
        </TabsContent>

        <TabsContent value="luxury" className="mt-4 space-y-3">
          <div className="mb-2 rounded-lg bg-luxury/10 p-3 border border-luxury/20 space-y-3">
            <div className="flex items-center gap-2 text-luxury-foreground">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">Your Own Car Experience</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Premium chauffeur service with unlimited pickups and drops. The car stays with you for the entire duration.
            </p>
            
            {/* Search input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search BMW, Ferrari, Audi, Mercedes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-10 bg-background/50 border-luxury/20 focus:border-luxury/50"
              />
            </div>
            
            <div className="flex items-center gap-2 text-xs text-muted-foreground pt-1 border-t border-luxury/10">
              <CalendarClock className="h-3 w-3" />
              <span>Pre-booking required | Hourly rental | {luxuryVehicles.length} vehicles available</span>
            </div>
          </div>
          
          {filteredLuxuryVehicles.length > 0 ? (
            filteredLuxuryVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                distanceKm={distanceKm}
                isSelected={selectedVehicle?.id === vehicle.id}
                onSelect={() => onSelectVehicle(vehicle)}
              />
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <p className="text-sm">No vehicles found for "{searchQuery}"</p>
              <p className="text-xs mt-1">Try searching for BMW, Ferrari, Rolls Royce, etc.</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
