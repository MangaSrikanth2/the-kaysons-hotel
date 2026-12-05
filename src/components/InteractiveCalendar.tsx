"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface InteractiveCalendarProps {
  checkIn: string;
  checkOut: string;
  onSelectRange: (checkIn: string, checkOut: string) => void;
  minDateIso: string;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function toIso(year: number, monthIndex: number, day: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(
    2,
    "0"
  )}`;
}

export function InteractiveCalendar({
  checkIn,
  checkOut,
  onSelectRange,
  minDateIso,
}: InteractiveCalendarProps) {
  const initialDate = useMemo(() => {
    const ref = checkIn || minDateIso;
    const [y, m] = ref.split("-").map(Number);
    return { year: y, month: m - 1 };
  }, [checkIn, minDateIso]);

  const [viewYear, setViewYear] = useState(initialDate.year);
  const [viewMonth, setViewMonth] = useState(initialDate.month);
  const [pickingEnd, setPickingEnd] = useState(false);

  const days = useMemo(() => {
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ day: number; iso: string } | null> = [];
    for (let i = 0; i < firstDayOfMonth; i++) cells.push(null);
    for (let d = 1; d <= totalDays; d++) {
      cells.push({ day: d, iso: toIso(viewYear, viewMonth, d) });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleDayClick = (iso: string) => {
    if (iso < minDateIso) return;

    if (!pickingEnd || iso <= checkIn) {
      // Start new check-in; auto-set check-out to next day if needed
      const [y, m, d] = iso.split("-").map(Number);
      const next = new Date(y, m - 1, d + 1);
      const nextIso = toIso(
        next.getFullYear(),
        next.getMonth(),
        next.getDate()
      );
      onSelectRange(iso, nextIso);
      setPickingEnd(true);
    } else {
      onSelectRange(checkIn, iso);
      setPickingEnd(false);
    }
  };

  return (
    <div className="select-none rounded-sm border border-gold/30 bg-ivory p-4 text-charcoal shadow-editorial">
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={goPrevMonth}
          className="flex h-8 w-8 items-center justify-center rounded-sm border border-cream text-forest transition-colors hover:border-gold hover:bg-cream"
          aria-label="Previous month"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="text-center">
          <p className="font-serif text-lg font-semibold text-forest">
            {MONTHS[viewMonth]} {viewYear}
          </p>
          <p className="text-[10px] uppercase tracking-[0.18em] text-charcoal/60">
            {pickingEnd ? "Select check-out date" : "Select check-in date"}
          </p>
        </div>
        <button
          type="button"
          onClick={goNextMonth}
          className="flex h-8 w-8 items-center justify-center rounded-sm border border-cream text-forest transition-colors hover:border-gold hover:bg-cream"
          aria-label="Next month"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold uppercase tracking-wider text-charcoal/55">
        {WEEKDAYS.map((wd) => (
          <div key={wd} className="py-1">
            {wd}
          </div>
        ))}
      </div>

      <div className="mt-1 grid grid-cols-7 gap-1">
        {days.map((cell, idx) => {
          if (!cell) return <div key={`empty-${idx}`} className="h-9" />;
          const disabled = cell.iso < minDateIso;
          const isStart = cell.iso === checkIn;
          const isEnd = cell.iso === checkOut;
          const inRange =
            checkIn && checkOut && cell.iso > checkIn && cell.iso < checkOut;

          return (
            <button
              key={cell.iso}
              type="button"
              disabled={disabled}
              onClick={() => handleDayClick(cell.iso)}
              aria-label={cell.iso}
              aria-pressed={isStart || isEnd}
              className={`h-9 rounded-sm text-xs font-medium transition-all ${
                disabled
                  ? "cursor-not-allowed text-charcoal/25"
                  : isStart || isEnd
                  ? "bg-forest font-semibold text-ivory shadow-sm ring-1 ring-gold"
                  : inRange
                  ? "bg-gold/25 text-forest"
                  : "text-charcoal hover:bg-cream hover:text-forest"
              }`}
            >
              {cell.day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

