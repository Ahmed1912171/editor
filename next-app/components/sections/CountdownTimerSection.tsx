"use client";

import { useEffect, useState } from "react";
import type { PageSection } from "@/types/theme";

interface CountdownTimerSectionProps {
  section: PageSection;
  storeId: string;
}

export function CountdownTimerSection({ section }: CountdownTimerSectionProps) {
  const { title, endDate, message } = section.settings;
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    if (!endDate) return;

    const calculateTimeLeft = () => {
      const end = new Date(endDate as string).getTime();
      const now = new Date().getTime();
      const difference = end - now;

      if (difference <= 0) {
        setExpired(true);
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [endDate]);

  if (expired) {
    return message ? (
      <div className="w-full py-12 px-4 text-center">
        <p className="text-xl">{message as string}</p>
      </div>
    ) : null;
  }

  return (
    <div className="w-full py-12 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {title && <h2 className="text-3xl font-bold mb-8">{title as string}</h2>}
        <div className="flex justify-center gap-4">
          <div className="flex flex-col items-center p-4 bg-[var(--color-primary)] text-white rounded-lg min-w-[80px]">
            <span className="text-3xl font-bold">{timeLeft.days}</span>
            <span className="text-sm">Days</span>
          </div>
          <div className="flex flex-col items-center p-4 bg-[var(--color-primary)] text-white rounded-lg min-w-[80px]">
            <span className="text-3xl font-bold">{timeLeft.hours}</span>
            <span className="text-sm">Hours</span>
          </div>
          <div className="flex flex-col items-center p-4 bg-[var(--color-primary)] text-white rounded-lg min-w-[80px]">
            <span className="text-3xl font-bold">{timeLeft.minutes}</span>
            <span className="text-sm">Minutes</span>
          </div>
          <div className="flex flex-col items-center p-4 bg-[var(--color-primary)] text-white rounded-lg min-w-[80px]">
            <span className="text-3xl font-bold">{timeLeft.seconds}</span>
            <span className="text-sm">Seconds</span>
          </div>
        </div>
      </div>
    </div>
  );
}

