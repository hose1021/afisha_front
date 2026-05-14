import Link from "next/link";
import { Clock, Flame, MapPin, Plus, Radio, Search } from "lucide-react";
import { events } from "@/lib/data";
import { OpenFreeMap } from "@/components/OpenFreeMap";
import { Button } from "./ui/button";

function EventCard({ event }: { event: (typeof events)[number] }) {
  return (
    <Link
      href={`/events/jazz-night-etibar`}
      className="grid min-h-43.5 grid-cols-[1fr_118px] gap-5 rounded-xl border border-white/8 bg-[#1b1d1f] p-4 transition hover:border-white/16 hover:bg-[#202326] sm:grid-cols-[1fr_132px]"
    >
      <div className="min-w-0">
        <p className="text-sm font-semibold text-white/55">{event.time}</p>
        <h3 className="mt-3 max-w-107.5 text-xl font-bold leading-6 text-white">
          {event.title}
        </h3>
        <p className="mt-3 text-sm font-bold text-white/48">
          🌐 От {event.host}
        </p>
        <p className="mt-2 flex items-center gap-1.5 text-sm font-bold text-white/42">
          <MapPin className="size-4" />
          {event.place}
        </p>
        <div className="mt-4 flex items-center gap-2">
          {event.price && (
            <span className="rounded bg-green-500/18 px-2 py-1 text-xs font-black text-green-400">
              {event.price}
            </span>
          )}
          {event.tag && (
            <span className="rounded bg-blue-500/18 px-2 py-1 text-xs font-black text-blue-300">
              {event.tag}
            </span>
          )}
        </div>
      </div>
      <img
        src={event.image}
        alt=""
        className="h-30 w-full self-center rounded-lg object-cover"
      />
    </Link>
  );
}

export function CityPage() {
  const grouped = events.reduce<Record<string, typeof events>>((acc, event) => {
    acc[event.date] = [...(acc[event.date] ?? []), event];
    return acc;
  }, {});

  return (
    <main className="min-h-screen">
      <section
        className="relative min-h-193 overflow-hidden bg-[url('/images/baku.jpg')] bg-center bg-cover
          after:absolute after:inset-0 after:z-1 after:pointer-events-none
          after:backdrop-blur-[18px]
          after:bg-linear-to-r after:from-[rgba(17,19,20,0.78)] after:via-[rgba(17,19,20,0.45)] after:to-transparent
          after:mask-[linear-gradient(90deg,black_0%,black_35%,transparent_58%)]
          after:[-webkit-mask-image:linear-gradient(90deg,black_0%,black_35%,transparent_58%)]"
      >
        <div className="relative z-10 pt-36">
          <div className="mx-auto max-w-240 px-5">
            <div className="max-w-116.25">
              <div className="grid size-14 place-items-center rounded-full bg-white/13 ring-1 ring-white/15">
                <Flame className="size-7 text-white/90" />
              </div>
              <p className="mt-7 text-3xl font-bold text-white/58">
                Что происходит в
              </p>
              <h1 className="mt-1 text-5xl font-bold tracking-tight text-white">
                Баку
              </h1>
              <p className="mt-5 flex items-center gap-2 text-sm font-bold text-white/55">
                <Clock className="size-4" />
                17:30 GMT+4
              </p>
              <div className="mt-7 h-px bg-white/18" />
              <p className="mt-7 text-base font-bold leading-6 text-white/88">
                События в Баку варьируются от джазовых концертов и
                художественных выставок до технологических митапов и
                стартап-питчей. От вечеров мугама в Старом городе до походов по
                Кавказским горам — столица Азербайджана предлагает разнообразные
                возможности для общения, творчества и отдыха.
              </p>
              <form className="mt-8 flex max-w-99.5 gap-2">
                <input
                  aria-label="email"
                  placeholder="me@email.com"
                  className="h-10 min-w-0 flex-1 rounded-full border border-white/10 bg-white/13 px-4 font-bold text-white outline-none placeholder:text-white/38"
                />
                <button className="h-10 rounded-full bg-white px-5 font-bold text-black">
                  Подписаться
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-240 gap-12 px-5 py-10 lg:grid-cols-[1fr_260px]">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold">События</h2>
            <div className="flex items-center gap-1.5">
              <Button
                variant={"secondary"}
                className="flex h-8 items-center gap-1.5 rounded-lg bg-white/10 px-3 text-sm font-bold text-white/65"
              >
                <Plus className="size-4" />
                Отправить событие
              </Button>
              <Button
                variant={"secondary"}
                className="grid size-8 place-items-center rounded-lg bg-white/10 text-white/65"
                aria-label="RSS"
              >
                <Radio className="size-4" />
              </Button>
              <Button
                variant={"secondary"}
                className="grid size-8 place-items-center rounded-lg bg-white/10 text-white/65"
                aria-label="Поиск"
              >
                <Search className="size-4" />
              </Button>
            </div>
          </div>

          <div className="mt-7 space-y-7 border-l border-dashed border-white/13 pl-4">
            {Object.entries(grouped).map(([date, dateEvents]) => (
              <div key={date} className="relative">
                <span className="absolute -left-5.5 top-1 size-2 rounded-full bg-white/35" />
                <h3 className="mb-4 text-base font-bold text-white">
                  {date.split(" ")[0]}{" "}
                  <span className="text-white/42">
                    {date.split(" ").slice(1).join(" ")}
                  </span>
                </h3>
                <div className="space-y-4">
                  {dateEvents.map((event) => (
                    <EventCard event={event} key={event.title} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="lg:sticky lg:top-4 lg:self-start">
          <div className="grid size-12 place-items-center rounded-full bg-[#ef4772]">
            <Flame className="size-7 text-white" />
          </div>
          <h2 className="mt-5 text-xl font-bold">Баку</h2>
          <p className="mt-2 text-sm font-bold leading-5 text-white/65">
            Откройте для себя самые горячие события в Баку и получайте
            уведомления о новых событиях до того, как они распродадутся.
          </p>
          <input
            aria-label="email"
            placeholder="me@email.com"
            className="mt-4 h-10 w-full rounded-full border border-white/8 bg-white/8 px-4 font-bold outline-none placeholder:text-white/35"
          />
          <button className="mt-3 h-10 w-full rounded-full bg-white font-bold text-black">
            Подписаться
          </button>
          <Link
            href="/baku/map"
            aria-label="Открыть карту событий"
            className="relative mt-8 block h-64.5 overflow-hidden rounded-lg border border-white/8 bg-[#202225] transition hover:border-white/18"
          >
            <OpenFreeMap />
            <span className="absolute inset-0 cursor-pointer" />
          </Link>
        </aside>
      </section>
    </main>
  );
}
