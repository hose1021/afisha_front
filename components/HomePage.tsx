import Link from "next/link";
import { Github, Instagram, Mail, Sparkle, X } from "lucide-react";
import { calendars, categories, cities, regionTabs } from "@/lib/data";

export function HomePage() {
  return (
    <main className="min-h-screen pt-24">
      <section className="mx-auto w-full max-w-[850px] px-5 pb-14">
        <div className="max-w-[760px]">
          <h1 className="text-3xl tracking-tight text-white">Афиша событий</h1>
          <p className="mt-5 max-w-[760px] text-base font-semibold leading-7 text-white/88">
            Изучите популярные события рядом с вами, просмотрите по категориям
            или ознакомьтесь с некоторыми отличными общественными календарями.
          </p>
        </div>

        <section className="mt-12">
          <h2 className="text-2xl tracking-tight">Просмотр по категориям</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Link
                  href="/baku"
                  key={category.title}
                  className="group flex min-h-[66px] items-center gap-4 rounded-xl border border-white/[0.07] bg-[#1b1d1f] px-4 transition hover:border-white/15 hover:bg-[#202326]"
                >
                  <Icon
                    className="size-8 shrink-0"
                    color={category.color}
                    strokeWidth={2.1}
                  />
                  <span>
                    <span className="block leading-5 text-white">
                      {category.title}
                    </span>
                    <span className="text-sm font-semibold text-[#a9afb8]">
                      {category.count}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mt-8 border-t border-white/[0.08] pt-8">
          <h2 className="text-2xl tracking-tight">Избранные календари</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {calendars.map((calendar) => (
              <article
                key={calendar.title}
                className="min-h-[158px] rounded-xl border border-white/[0.07] bg-[#1b1d1f] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="grid size-12 place-items-center rounded-lg text-sm text-black"
                    style={{ background: calendar.accent }}
                  >
                    {calendar.badge}
                  </div>
                  <button className="rounded-full bg-white/10 px-3 py-1.5 text-sm text-white/70">
                    Подписаться
                  </button>
                </div>
                <h3 className="mt-4 text-lg">{calendar.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm font-medium leading-5 text-[#aab0ba]">
                  {calendar.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 border-t border-white/[0.08] pt-8">
          <h2 className="text-2xl tracking-tight">
            Исследуйте местные события
          </h2>
          <div className="mt-4 flex flex-wrap gap-2 text-sm text-[#9fa6b0]">
            {regionTabs.map((tab) => (
              <button
                key={tab}
                className={`rounded-lg px-3 py-2 ${tab === "Кавказ" ? "bg-white/12 text-white" : "hover:bg-white/7"}`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {cities.map((city) => {
              const Icon = city.icon;
              return (
                <Link
                  href={`/baku`}
                  key={city.name}
                  className="flex items-center gap-3"
                >
                  <span
                    className="grid size-10 shrink-0 place-items-center rounded-full"
                    style={{ background: city.color }}
                  >
                    <Icon className="size-5 text-white" strokeWidth={2} />
                  </span>
                  <span>
                    <span className="block text-white">{city.name}</span>
                    <span className="text-sm font-semibold text-[#a9afb8]">
                      {city.count}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <footer className="mt-24 flex flex-wrap items-center justify-between gap-5 border-t border-white/[0.08] py-6 text-sm font-semibold text-[#9fa6b0]">
          <div className="flex items-center gap-5">
            <Sparkle className="size-4 text-white/60" />
            <Link href="/">Афиша</Link>
            <Link href="/">Цены</Link>
            <Link href="/">Помощь</Link>
          </div>
          <div className="flex items-center gap-4">
            <Instagram className="size-4" />
            <X className="size-4" />
            <Mail className="size-4" />
            <Github className="size-4" />
            <button className="rounded-full border border-white/25 px-4 py-1.5">
              Скачать приложение
            </button>
          </div>
        </footer>
      </section>
    </main>
  );
}
