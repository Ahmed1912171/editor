"use client";

import React, { useState, useEffect } from "react";
import type { PageSection } from "@/types/theme";

interface CountdownTimerSectionProps {
  section: PageSection;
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
      const now = new Date().getTime();
      const end = new Date(endDate).getTime();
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
      <section className="py-16 px-4 text-center">
        <p className="text-2xl">{message}</p>
      </section>
    ) : null;
  }

  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {title && (
          <h2 className="text-3xl md:text-4xl font-bold mb-8">{title}</h2>
        )}
        <div className="flex justify-center gap-4 md:gap-8">
          <div className="flex flex-col items-center">
            <div className="text-4xl md:text-6xl font-bold text-accent">
              {timeLeft.days}
            </div>
            <div className="text-sm md:text-base text-secondary mt-2">Days</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-4xl md:text-6xl font-bold text-accent">
              {timeLeft.hours}
            </div>
            <div className="text-sm md:text-base text-secondary mt-2">Hours</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-4xl md:text-6xl font-bold text-accent">
              {timeLeft.minutes}
            </div>
            <div className="text-sm md:text-base text-secondary mt-2">Minutes</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-4xl md:text-6xl font-bold text-accent">
              {timeLeft.seconds}
            </div>
            <div className="text-sm md:text-base text-secondary mt-2">Seconds</div>
          </div>
        </div>
      </div>
    </section>
  );
}

