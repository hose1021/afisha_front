import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { OpenFreeMap } from "@/components/OpenFreeMap";
import React from "react";

const mapEvents = [
  {
    date: "Завтра / пятница",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=220&q=80",
    time: "18:00",
    title: "Tech & Startup Board Games + Poker Night 🎲 | Build Club Sydney",
    host: "Lleyton Tjahjadi, Andrew su...",
    place: "",
    count: "+25",
  },
  {
    date: "18 мая / понедельник",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=220&q=80",
    time: "17:00",
    title: "Building Real AI Agents in Notion @Brisbane",
    host: "Jax Koh, Marie-Pier Rochon...",
    place: "The Precinct",
    count: "+81",
  },
  {
    date: "22 мая / пятница",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=220&q=80",
    time: "18:00",
    title: "CapCut x Design Buddies Design Hackathon powered by Design Studio",
    host: "Design Buddies, Grace Ling,...",
    place: "Pebblebed",
    count: "+151",
  },
  {
    date: "29 мая / пятница",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=220&q=80",
    time: "19:30",
    title:
      "AI.SEA Co-Labs: How does Fine-Tuning Actually Work (and when should you bother?)",
    host: "Brendan Beh и Edward Low",
    place: "",
    count: "+46",
  },
];

function FilterButton({ children }: { children: React.ReactNode }) {
  return (
    <button className="flex h-8 items-center gap-1 rounded-lg bg-white/10 px-3 text-sm text-white/68">
      {children}
      <ChevronDown className="size-4" />
    </button>
  );
}

export function MapExplorerPage() {
  return (
    <main className="grid h-screen overflow-hidden bg-[#111314] text-white md:grid-cols-[392px_1fr]">
      <aside className="flex min-h-0 flex-col border-r border-white/[0.08] bg-[#111314]">
        <div className="border-b border-white/[0.08] p-3">
          <Link href="/baku" className="flex items-center gap-2">
            <span className="grid size-6 place-items-center rounded bg-white text-[8px] leading-none text-[#1950e6]">
              BUILD
            </span>
            <span className="text-lg">Build Club</span>
          </Link>
          <div className="mt-4 flex gap-2 text-sm">
            <FilterButton>Все события</FilterButton>
            <FilterButton>Предстоящие</FilterButton>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto pr-1 [scrollbar-color:#6b7179_transparent] [scrollbar-width:thin]">
          {mapEvents.map((event, index) => (
            <section
              key={`${event.date}-${event.title}`}
              className="border-b border-white/[0.08] px-4 py-4"
            >
              <h2 className="text-lg">
                {event.date.split(" / ")[0]}{" "}
                <span className="text-white/42">
                  / {event.date.split(" / ")[1]}
                </span>
              </h2>
              <article className="mt-3 grid grid-cols-[84px_1fr] gap-3">
                <img
                  src={event.image}
                  alt=""
                  className="h-20 w-20 rounded-lg object-cover"
                />
                <div className="min-w-0">
                  <p className="text-sm text-white/54">{event.time}</p>
                  <h3 className="mt-1 text-lg leading-5 text-white">
                    {event.title}
                  </h3>
                  <p className="mt-2 truncate text-sm text-white/48">
                    🌐 От {event.host}
                  </p>
                  {event.place && (
                    <p className="mt-2 truncate text-sm text-white/45">
                      {event.place}
                    </p>
                  )}
                  <div className="mt-2 flex items-center gap-2">
                    {index < 2 && (
                      <span className="rounded bg-blue-500/18 px-2 py-1 text-xs text-blue-300">
                        Список ожидания
                      </span>
                    )}
                    <span className="text-xs text-white/60">
                      👥 👤 🧑 {event.count}
                    </span>
                  </div>
                </div>
              </article>
            </section>
          ))}
        </div>
      </aside>

      <section className="relative hidden min-h-0 md:block">
        <div className="absolute right-5 top-4 z-10 text-xl font-semibold text-white/42">
          Афиша
        </div>
        <OpenFreeMap variant="world" />
      </section>
    </main>
  );
}
