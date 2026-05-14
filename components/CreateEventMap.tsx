"use client";

import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";

export type CreateEventPlace = {
  title: string;
  subtitle: string;
  coordinates: [number, number];
};

export function CreateEventMap({ place }: { place: CreateEventPlace }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markerRef = useRef<maplibregl.Marker | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) {
      return;
    }

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: "https://tiles.openfreemap.org/styles/fiord",
      center: place.coordinates,
      zoom: 14.4,
      attributionControl: { compact: true },
      cooperativeGestures: true,
    });

    const markerElement = document.createElement("div");
    markerElement.className =
      "size-7 rounded-full border-4 border-white bg-red-500 shadow-[0_8px_24px_rgba(0,0,0,.35)]";

    markerRef.current = new maplibregl.Marker({ element: markerElement, anchor: "bottom" })
      .setLngLat(place.coordinates)
      .addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, []);

  useEffect(() => {
    mapRef.current?.flyTo({ center: place.coordinates, zoom: 14.4, duration: 450 });
    markerRef.current?.setLngLat(place.coordinates);
  }, [place]);

  return <div ref={containerRef} className="h-full w-full" aria-label={`Карта: ${place.title}`} />;
}
