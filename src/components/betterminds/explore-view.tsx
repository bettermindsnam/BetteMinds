"use client";

import { therapists, specialties, locations } from "./data";
import type { Therapist } from "./data";
import { motion } from "framer-motion";
import {
  Search,
  Star,
  Video,
  Phone,
  MapPin,
  Calendar,
  Filter,
  ChevronDown,
  CheckCircle2,
  Clock,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useMemo } from "react";

export function ExploreView() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All Specialties");
  const [selectedLocation, setSelectedLocation] = useState("All Locations");
  const [showFilters, setShowFilters] = useState(false);
  const [bookingTherapist, setBookingTherapist] = useState<Therapist | null>(null);

  const filteredTherapists = useMemo(() => {
    return therapists.filter((t) => {
      const matchesSearch =
        searchQuery === "" ||
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSpecialty =
        selectedSpecialty === "All Specialties" ||
        t.specialty.includes(selectedSpecialty);
      const matchesLocation =
        selectedLocation === "All Locations" ||
        t.location === selectedLocation;
      return matchesSearch && matchesSpecialty && matchesLocation;
    });
  }, [searchQuery, selectedSpecialty, selectedLocation]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="mb-10">
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-sage">
          Find your <span className="terra-underline italic">match.</span>
        </h2>
        <p className="text-ink/50 mt-2 font-light">
          Browse HPCNA-verified mental health professionals across Namibia
        </p>

        {/* Search Bar */}
        <div className="mt-8 flex flex-col md:flex-row gap-4 max-w-4xl">
          <div className="flex-1 relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/30" />
            <Input
              type="text"
              placeholder="Specialty, name, or city..."
              className="w-full bg-white border border-sage/10 rounded-2xl py-6 pl-14 pr-6 focus:ring-sage/20 font-light text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button
            onClick={() => setShowFilters(!showFilters)}
            className="bg-white border border-sage/10 text-ink hover:bg-cream px-6 py-6 rounded-2xl font-medium text-sm gap-2 md:hidden"
          >
            <Filter className="w-4 h-4" />
            Filters
          </Button>
          <Button className="bg-sage hover:bg-sage-dark text-cream px-8 py-6 rounded-2xl font-medium text-sm hidden md:block">
            Search Professionals
          </Button>
        </div>

        {/* Filter Row */}
        <div className={`mt-4 flex flex-col md:flex-row gap-3 ${showFilters ? 'block' : 'hidden md:flex'}`}>
          <div className="relative">
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="appearance-none bg-white border border-sage/10 rounded-xl py-3 pl-4 pr-10 text-sm font-light focus:outline-none focus:ring-1 focus:ring-sage/20 cursor-pointer"
            >
              {specialties.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/30 pointer-events-none" />
          </div>
          <div className="relative">
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="appearance-none bg-white border border-sage/10 rounded-xl py-3 pl-4 pr-10 text-sm font-light focus:outline-none focus:ring-1 focus:ring-sage/20 cursor-pointer"
            >
              {locations.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/30 pointer-events-none" />
          </div>
          <div className="flex items-center gap-2 text-xs text-ink/40 font-light ml-auto">
            <span>{filteredTherapists.length} professionals found</span>
          </div>
        </div>
      </div>

      {/* Therapist Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredTherapists.map((therapist, i) => (
          <TherapistCard
            key={therapist.id}
            therapist={therapist}
            index={i}
            onBook={() => setBookingTherapist(therapist)}
          />
        ))}
      </div>

      {/* No Results */}
      {filteredTherapists.length === 0 && (
        <div className="text-center py-16">
          <Search className="w-12 h-12 text-ink/10 mx-auto mb-4" />
          <h3 className="font-display text-xl font-semibold text-ink/40">
            No professionals found
          </h3>
          <p className="text-sm text-ink/30 font-light mt-2">
            Try adjusting your search or filters
          </p>
          <Button
            variant="ghost"
            onClick={() => {
              setSearchQuery("");
              setSelectedSpecialty("All Specialties");
              setSelectedLocation("All Locations");
            }}
            className="mt-4 text-sage"
          >
            Clear all filters
          </Button>
        </div>
      )}

      {/* Booking Modal */}
      {bookingTherapist && (
        <BookingModal
          therapist={bookingTherapist}
          onClose={() => setBookingTherapist(null)}
        />
      )}
    </motion.div>
  );
}

function TherapistCard({
  therapist,
  index,
  onBook,
}: {
  therapist: Therapist;
  index: number;
  onBook: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="bg-white p-6 md:p-8 rounded-[2rem] border border-sage/5 flex flex-col justify-between hover:shadow-xl hover:shadow-sage/5 transition-all group"
    >
      <div>
        <div className="flex items-start gap-4 mb-6">
          <div className="w-16 h-16 bg-cream rounded-2xl flex items-center justify-center font-display font-semibold text-sage text-2xl border border-sage/10 shrink-0">
            {therapist.initials}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-display font-semibold text-lg md:text-xl">
              {therapist.name}
            </h4>
            <p className="text-xs text-ink/40 font-light mt-0.5 flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {therapist.location} • {therapist.title}
            </p>
            <div className="flex items-center gap-1 mt-1.5">
              <Star className="w-3.5 h-3.5 text-terra fill-terra" />
              <span className="text-xs font-semibold">{therapist.rating}</span>
              <span className="text-[10px] text-ink/30 font-light">
                ({therapist.reviewCount} reviews)
              </span>
            </div>
          </div>
        </div>
        <p className="text-sm text-ink/60 font-light leading-relaxed mb-6">
          {therapist.description}
        </p>

        {/* Session Modes */}
        <div className="flex flex-wrap gap-2 mb-4">
          {therapist.modes.map((mode) => (
            <span
              key={mode}
              className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-sage bg-sage/5 px-3 py-1.5 rounded-full"
            >
              {mode === "Video Call" ? (
                <Video className="w-3 h-3" />
              ) : mode === "In-Person" ? (
                <MapPin className="w-3 h-3" />
              ) : (
                <Phone className="w-3 h-3" />
              )}
              {mode}
            </span>
          ))}
        </div>

        {/* Availability */}
        <div className="flex items-center gap-2 mb-6">
          {therapist.available ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-sage" />
              <span className="text-xs text-sage font-light">
                Next: {therapist.nextAvailable}
              </span>
            </>
          ) : (
            <>
              <Clock className="w-4 h-4 text-terra" />
              <span className="text-xs text-terra font-light">
                Next: {therapist.nextAvailable}
              </span>
            </>
          )}
        </div>
      </div>

      <div className="flex justify-between items-center pt-6 border-t border-sage/5">
        <span className="text-lg font-semibold text-sage italic">
          N$ {therapist.price}
          <span className="text-[10px] font-light text-ink/40 not-italic">
            {" "}
            / sess
          </span>
        </span>
        <Button
          onClick={onBook}
          className="text-[10px] uppercase tracking-widest font-bold text-sage py-3 px-6 border border-sage rounded-full hover:bg-sage hover:text-cream transition-all bg-transparent"
        >
          Book Now
        </Button>
      </div>
    </motion.div>
  );
}

function BookingModal({
  therapist,
  onClose,
}: {
  therapist: Therapist;
  onClose: () => void;
}) {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedMode, setSelectedMode] = useState(therapist.modes[0]);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const timeSlots = [
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "14:00",
    "15:00",
    "16:00",
  ];

  const handleConfirm = () => {
    setBookingConfirmed(true);
    setTimeout(() => {
      onClose();
      setBookingConfirmed(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative bg-cream rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-8 shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-sage/5 transition-colors"
        >
          <X className="w-4 h-4 text-ink/40" />
        </button>

        {bookingConfirmed ? (
          <div className="text-center py-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-20 h-20 bg-sage/10 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle2 className="w-10 h-10 text-sage" />
            </motion.div>
            <h3 className="font-display text-2xl font-semibold text-sage">
              Booking Confirmed!
            </h3>
            <p className="text-sm text-ink/50 font-light mt-2">
              You&apos;ll receive a confirmation email shortly.
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center font-display font-semibold text-sage text-xl border border-sage/10">
                {therapist.initials}
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold">
                  {therapist.name}
                </h3>
                <p className="text-xs text-ink/40 font-light">
                  {therapist.specialty}
                </p>
              </div>
            </div>

            {/* Date Selection */}
            <div className="mb-6">
              <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40 mb-3 block">
                Select Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full bg-white border border-sage/10 rounded-xl py-3 px-4 text-sm font-light focus:outline-none focus:ring-1 focus:ring-sage/20"
              />
            </div>

            {/* Time Selection */}
            <div className="mb-6">
              <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40 mb-3 block">
                Select Time (WAT)
              </label>
              <div className="grid grid-cols-4 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-2.5 rounded-xl text-sm font-medium transition-all ${
                      selectedTime === time
                        ? "bg-sage text-cream"
                        : "bg-white border border-sage/10 text-ink/60 hover:border-sage/30"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Mode Selection */}
            <div className="mb-8">
              <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40 mb-3 block">
                Session Mode
              </label>
              <div className="flex gap-3">
                {therapist.modes.map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setSelectedMode(mode)}
                    className={`flex-1 py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all ${
                      selectedMode === mode
                        ? "bg-sage text-cream"
                        : "bg-white border border-sage/10 text-ink/60 hover:border-sage/30"
                    }`}
                  >
                    {mode === "Video Call" ? (
                      <Video className="w-4 h-4" />
                    ) : mode === "In-Person" ? (
                      <MapPin className="w-4 h-4" />
                    ) : (
                      <Phone className="w-4 h-4" />
                    )}
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Summary */}
            <div className="bg-white rounded-2xl p-5 border border-sage/5 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-sm text-ink/50 font-light">
                  Session fee
                </span>
                <span className="font-display text-xl font-semibold text-sage italic">
                  N$ {therapist.price}
                </span>
              </div>
            </div>

            <Button
              onClick={handleConfirm}
              disabled={!selectedDate || !selectedTime}
              className="w-full bg-sage hover:bg-sage-dark text-cream py-4 rounded-xl font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Confirm Booking
            </Button>
          </>
        )}
      </motion.div>
    </div>
  );
}
