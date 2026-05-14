// noinspection Annotator

"use client";

import React, { useMemo, useState } from "react";
import {
  Bell,
  CalendarDays,
  ChevronDown,
  CircleDot,
  Clock3,
  Globe2,
  ImagePlus,
  MapPin,
  Pencil,
  Search,
  Shuffle,
  Sparkles,
  Ticket,
  UserRound,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { ru } from "react-day-picker/locale";
import { CreateEventMap, type CreateEventPlace } from "@/components/CreateEventMap";

const places: CreateEventPlace[] = [
  { title: "Баку", subtitle: "Азербайджан", coordinates: [49.8671, 40.4093] },
  { title: "TAPCHAN", subtitle: "9RGV+CXG, Beşir Səfəroğlu, Bakı, Азербайджан", coordinates: [49.8424, 40.3746] },
  { title: "Bakı Sağlamlıq Mərkəzi", subtitle: "Nəsibbəy Yusifbəyli, Баку", coordinates: [49.8366, 40.3978] },
  { title: "Bakı Zooloji Parkı", subtitle: "Баку", coordinates: [49.8618, 40.3988] },
  { title: "Baku Mall", subtitle: "Zərdabi Avenue, Баку", coordinates: [49.8087, 40.4001] },
  { title: "Bakı Beynəlxalq Avtovağzal Kompleksi", subtitle: "Баку", coordinates: [49.7613, 40.4212] },
];

const timezones = [
  ["Тихоокеанское время - Лос-Анджелес", "GMT-07:00"],
  ["Центральная Америка - Чикаго", "GMT-05:00"],
  ["Восточная Америка - Торонто", "GMT-04:00"],
  ["Восточная Америка - Нью-Йорк", "GMT-04:00"],
  ["Бразилия, стандартное время - Сан-Паулу", "GMT-03:00"],
  ["Великобритания - Лондон", "GMT+01:00"],
  ["Центральная Европа - Мадрид", "GMT+02:00"],
  ["Центральная Европа - Париж", "GMT+02:00"],
  ["Персидский залив - Дубай", "GMT+04:00"],
  ["Азербайджан - Баку", "GMT+04:00"],
  ["Индия - Калькутта", "GMT+05:30"],
  ["Сингапур - Сингапур", "GMT+08:00"],
  ["Япония, стандартное время - Токио", "GMT+09:00"],
];

function TopNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-12 bg-[#2b2b2c]">
      <div className="flex h-full items-center justify-between px-5 text-sm font-semibold text-white/58">
        <div className="flex items-center gap-9">
          <Sparkles className="size-5 text-white/70" />
          <nav className="hidden items-center gap-6 md:flex">
            <span className="flex items-center gap-2"><Ticket className="size-4" />События</span>
            <span className="flex items-center gap-2"><CalendarDays className="size-4" />Календари</span>
            <span className="flex items-center gap-2"><CircleDot className="size-4" />Афиша</span>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden md:inline">19:24 GMT+4</span>
          <span className="text-white">Создать событие</span>
          <Search className="size-4" />
          <Bell className="size-4" />
          <span className="grid size-6 place-items-center rounded-full bg-pink-100 text-xs text-black">•</span>
        </div>
      </div>
    </header>
  );
}

function FieldBox({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-lg bg-white/10.5 text-white/82 ${className}`}>{children}</div>;
}

function TimezonePopover({ open, query, onQuery }: { open: boolean; query: string; onQuery: (value: string) => void }) {
  if (!open) return null;

  return (
    <div className="absolute right-0 top-21.5 z-30 w-83 overflow-hidden rounded-lg border border-white/8 bg-[#272728] shadow-2xl shadow-black/40">
      <Input
        value={query}
        onChange={(event) => onQuery(event.target.value)}
        placeholder="Поиск часового пояса"
        className="h-10 rounded-none border-0 bg-white/8 px-3 text-base font-medium placeholder:text-white/36 focus-visible:ring-0"
      />
      <p className="px-3 py-2 text-sm font-semibold text-white/46">Популярные часовые пояса</p>
      <div className="max-h-136.25 overflow-y-auto px-1 pb-2 [scrollbar-color:#8f8f90_transparent] scrollbar-thin">
        {timezones
          .filter(([name, offset]) => `${name} ${offset}`.toLowerCase().includes(query.toLowerCase()))
          .map(([name, offset]) => (
            <button
              key={`${name}-${offset}`}
              className="grid w-full grid-cols-[1fr_92px] rounded-md px-2 py-2 text-left text-base font-semibold leading-5 text-white/86 hover:bg-white/8"
            >
              <span>{name}</span>
              <span className="text-right text-white/46">{offset}</span>
            </button>
          ))}
      </div>
    </div>
  );
}

function PlaceSearch({
  selected,
  onSelect,
}: {
  selected: CreateEventPlace | null;
  onSelect: (place: CreateEventPlace | null) => void;
}) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const matches = useMemo(() => {
    if (!query.trim()) return places.slice(0, 5);
    return places.filter((place) => `${place.title} ${place.subtitle}`.toLowerCase().includes(query.toLowerCase()));
  }, [query]);

  if (selected) {
    return (
      <div>
        <FieldBox className="flex min-h-15 items-center gap-3 px-4 py-3">
          <MapPin className="size-5 shrink-0 text-white/48" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-base font-semibold">{selected.title}</p>
            <p className="truncate text-sm font-medium text-white/62">{selected.subtitle}</p>
          </div>
          <button onClick={() => onSelect(null)} className="text-white/56">
            <X className="size-5" />
          </button>
        </FieldBox>
        <div className="mt-3 h-30 overflow-hidden rounded-lg border border-white/8 bg-[#202225]">
          <CreateEventMap place={selected} />
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <FieldBox className="overflow-hidden">
        <Input
          value={query}
          onFocus={() => setFocused(true)}
          onChange={(event) => {
            setFocused(true);
            setQuery(event.target.value);
          }}
          placeholder="Добавить место"
          className="h-12 border-0 bg-transparent px-4 text-base font-semibold placeholder:text-white/45 focus-visible:ring-0"
        />
      </FieldBox>
      {focused && (
        <div className="absolute inset-x-0 top-12.5 z-20 overflow-hidden rounded-lg border border-white/8 bg-[#252526] shadow-2xl shadow-black/40">
          <div className="border-b border-white/6 bg-white/8 px-4 py-2 text-base font-semibold text-white/86">
            {query || "Bak"}
          </div>
          <div className="max-h-67.5 overflow-y-auto p-1">
            {matches.map((place) => (
              <button
                key={`${place.title}-${place.subtitle}`}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  onSelect(place);
                  setQuery("");
                  setFocused(false);
                }}
                className="flex w-full items-start gap-3 rounded-md px-3 py-2 text-left hover:bg-white/8"
              >
                <MapPin className="mt-0.5 size-4 shrink-0 text-white/42" />
                <span>
                  <span className="block text-base font-semibold text-white/86">{place.title}</span>
                  <span className="block text-sm font-medium text-white/46">{place.subtitle}</span>
                </span>
              </button>
            ))}
            <button className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-base font-semibold text-white/86 hover:bg-white/8">
              <MapPin className="size-4 text-white/42" />
              Use "{query || "Bak"}"
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function CreateEventPage() {
  const [selectedPlace, setSelectedPlace] = useState<CreateEventPlace | null>(places[0]);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date(2026, 4, 14));
  const [timezoneOpen, setTimezoneOpen] = useState(false);
  const [timezoneQuery, setTimezoneQuery] = useState("");
  const [approval, setApproval] = useState(false);

  return (
    <main className="min-h-screen bg-[#2b2b2c] text-white">
      <TopNav />
      <section className="mx-auto grid max-w-234 gap-8 px-5 pb-24 pt-16 lg:grid-cols-[330px_1fr]">
        <aside>
          <div className="relative aspect-square overflow-hidden rounded-xl bg-white text-black">
            <div className="flex h-full flex-col justify-center p-6 font-serif text-[62px] font-black leading-[0.96] tracking-tight">
              <span>You</span>
              <span className="text-right">Are</span>
              <span>Invited</span>
            </div>
            <button className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full border-4 border-[#2b2b2c] bg-white">
              <ImagePlus className="size-5" />
            </button>
          </div>

          <div className="mt-6 flex gap-2">
            <FieldBox className="flex h-14 flex-1 items-center gap-3 px-3">
              <span className="grid size-9 place-items-center rounded bg-white/90 text-black">
                <Sparkles className="size-4 text-black/45" />
              </span>
              <span>
                <span className="block text-xs font-semibold text-white/40">Тема</span>
                <span className="font-semibold">Минимальный</span>
              </span>
              <ChevronDown className="ml-auto size-4 text-white/50" />
            </FieldBox>
            <Button variant="secondary" className="h-14 w-14 rounded-lg bg-white/10.5 text-white/66 hover:bg-white/15">
              <Shuffle className="size-5" />
            </Button>
          </div>
        </aside>

        <section className="relative">
          <div className="mb-7 flex items-center justify-between">
            <Button variant="secondary" className="h-8 rounded-lg bg-white/10.5 px-3 text-white/66 hover:bg-white/15">
              <span className="size-4 rounded-full bg-pink-100" />
              Личный календарь
              <ChevronDown className="size-4" />
            </Button>
            <Button variant="secondary" className="h-8 rounded-lg bg-white/10.5 px-3 text-white/66 hover:bg-white/15">
              <Globe2 className="size-4" />
              Публичное
              <ChevronDown className="size-4" />
            </Button>
          </div>

          <Input
            placeholder="Название события"
            className="h-auto border-0 bg-transparent px-0 py-0 text-[40px] font-semibold leading-none tracking-tight text-white placeholder:text-white/28 focus-visible:ring-0 md:text-[42px]"
          />

          <div className="relative mt-7 grid gap-3 md:grid-cols-[1fr_142px]">
            <FieldBox className="overflow-hidden">
              <div className="grid grid-cols-[190px_1fr_72px] items-center border-b border-black/16">
                <div className="flex items-center gap-3 px-4 text-base font-semibold text-white/70">
                  <span className="size-2 rounded-full bg-white/42" /> Начало
                </div>
                <button onClick={() => setCalendarOpen((value) => !value)} className="h-9 bg-white/8 px-3 text-left font-semibold">
                  чт, 14 мая
                </button>
                <button className="h-9 border-l border-black/18 bg-white/8 px-2 text-right text-lg font-medium">
                  19:30
                </button>
              </div>
              <div className="grid grid-cols-[190px_1fr_72px] items-center">
                <div className="flex items-center gap-3 px-4 text-base font-semibold text-white/70">
                  <span className="size-2 rounded-full border border-white/42" /> Конец
                </div>
                <button onClick={() => setCalendarOpen((value) => !value)} className="h-9 bg-white/8 px-3 text-left font-semibold">
                  чт, 14 мая
                </button>
                <button className="h-9 border-l border-black/18 bg-white/8 px-2 text-right text-lg font-medium">
                  20:30
                </button>
              </div>
            </FieldBox>
            {calendarOpen && (
              <div className="absolute left-0 top-[calc(100%+4px)] z-30 rounded-xl border border-white/8 bg-[#2c2c2d] p-3 shadow-2xl shadow-black/35">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(value) => setSelectedDate(value ?? new Date(2026, 4, 14))}
                  locale={ru}
                  className="w-full"
                />
              </div>
            )}

            <button
              onClick={() => setTimezoneOpen((value) => !value)}
              className="rounded-lg bg-white/10.5 p-3 text-left"
            >
              <Globe2 className="mb-2 size-5 text-white/54" />
              <p className="font-semibold">GMT+04:00</p>
              <p className="text-sm font-semibold text-white/56">Баку</p>
            </button>
            <TimezonePopover open={timezoneOpen} query={timezoneQuery} onQuery={setTimezoneQuery} />
          </div>

          <div className="mt-4">
            <PlaceSearch selected={selectedPlace} onSelect={setSelectedPlace} />
          </div>

          <Button variant="secondary" className="mt-3 h-8 rounded-lg bg-white/10.5 px-3 text-white/58 hover:bg-white/15">
            + Добавить дополнительные инструкции
          </Button>

          <div className="mt-4">
            <Textarea
              placeholder="Добавить описание"
              className="min-h-10 resize-none border-0 bg-white/10.5 text-base font-semibold placeholder:text-white/54 focus-visible:ring-0"
            />
          </div>

          <div className="mt-5">
            <h2 className="mb-2 text-sm font-semibold text-white/68">Параметры события</h2>
            <FieldBox className="overflow-hidden">
              <div className="flex h-10 items-center gap-3 border-b border-black/12 px-4">
                <Ticket className="size-4 text-white/48" />
                <span className="font-semibold">Цена билета</span>
                <span className="ml-auto font-semibold text-white/48">Бесплатно</span>
                <Pencil className="size-4 text-white/42" />
              </div>
              <div className="flex h-10 items-center gap-3 border-b border-black/12 px-4">
                <UserRound className="size-4 text-white/48" />
                <span className="font-semibold">Требуется одобрение</span>
                <Switch checked={approval} onCheckedChange={setApproval} className="ml-auto" />
              </div>
              <div className="flex h-10 items-center gap-3 px-4">
                <Clock3 className="size-4 text-white/48" />
                <span className="font-semibold">Вместимость</span>
                <span className="ml-auto font-semibold text-white/48">Неограниченное</span>
                <Pencil className="size-4 text-white/42" />
              </div>
            </FieldBox>
          </div>

          <Button className="mt-10 h-11 w-full rounded-lg bg-white text-lg font-medium text-black hover:bg-white/90">
            Создать событие
          </Button>
        </section>
      </section>
    </main>
  );
}
