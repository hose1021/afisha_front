"use client";

import { useEffect, useState } from "react";

function formatLocalTime(date: Date) {
  const time = new Intl.DateTimeFormat("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(date);

  const offsetMinutes = -date.getTimezoneOffset();
  const sign = offsetMinutes >= 0 ? "+" : "-";
  const absoluteMinutes = Math.abs(offsetMinutes);
  const hours = Math.floor(absoluteMinutes / 60);
  const minutes = absoluteMinutes % 60;
  const offset = minutes === 0 ? `${sign}${hours}` : `${sign}${hours}:${String(minutes).padStart(2, "0")}`;

  return `${time} GMT${offset}`;
}

export function LocalTime() {
  const [value, setValue] = useState(() => formatLocalTime(new Date()));

  useEffect(() => {
    const update = () => setValue(formatLocalTime(new Date()));
    update();

    const interval = window.setInterval(update, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return <span className="hidden sm:inline">{value}</span>;
}
