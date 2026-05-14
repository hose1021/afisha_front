"use client";

import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import clsx from "clsx";

const eventPoints = [
  {
    title: "INNOLAND, Баку",
    coordinates: [49.8532, 40.3855] as [number, number],
    label: "",
  },
  {
    title: "Baku Jazz Center",
    coordinates: [49.8492, 40.3758] as [number, number],
    label: "",
  },
  {
    title: "Sup VC, ул. Низами",
    coordinates: [49.8356, 40.3745] as [number, number],
    label: "",
  },
  {
    title: "Музей YARAT",
    coordinates: [49.8912, 40.3935] as [number, number],
    label: "",
  },
  {
    title: "İçərişəhər",
    coordinates: [49.8351, 40.3667] as [number, number],
    label: "",
  },
  {
    title: "Парк Сахиль",
    coordinates: [49.8438, 40.3674] as [number, number],
    label: "",
  },
];

const globalPoints = [
  {
    title: "Баку",
    coordinates: [49.8671, 40.4093] as [number, number],
    label: "16",
  },
  {
    title: "Гянджа",
    coordinates: [46.3636, 40.6761] as [number, number],
    label: "4",
  },
  {
    title: "Шеки",
    coordinates: [47.1644, 41.1926] as [number, number],
    label: "2",
  },
  {
    title: "Ленкорань",
    coordinates: [48.8483, 38.7523] as [number, number],
    label: "1",
  },
];

type OpenFreeMapProps = {
  variant?: "baku" | "world";
  className?: string;
};

export function OpenFreeMap({ variant = "baku", className }: OpenFreeMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) {
      return;
    }

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: "https://tiles.openfreemap.org/styles/fiord",
      center: variant === "world" ? [47.55, 40.1] : [49.8532, 40.3855],
      zoom: variant === "world" ? 6.5 : 12.5,
      attributionControl: { compact: true },
      cooperativeGestures: true,
    });

    const points = variant === "world" ? globalPoints : eventPoints;

    points.forEach((point) => {
      const marker = document.createElement("button");
      marker.type = "button";
      marker.title = point.title;
      marker.className = point.label
        ? "grid size-6 place-items-center rounded-full border-2 border-white bg-[#3d7df2] text-xs font-black text-white shadow-[0_0_0_4px_rgba(61,125,242,0.2)]"
        : "size-3 rounded-full border-2 border-white bg-[#39a7ff] shadow-[0_0_0_4px_rgba(57,167,255,0.22)]";
      marker.textContent = point.label;

      new maplibregl.Marker({ element: marker, anchor: "center" })
        .setLngLat(point.coordinates)
        .setPopup(new maplibregl.Popup({ offset: 14 }).setText(point.title))
        .addTo(map);
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [variant]);

  return (
    <div
      ref={containerRef}
      className={clsx("h-full w-full", className)}
      aria-label={
        variant === "world"
          ? "Карта событий по городам Азербайджана"
          : "Карта событий Баку"
      }
    />
  );
}
