import {
  CalendarDays,
  ChevronRight,
  CircleMinus,
  ExternalLink,
  Flag,
  MapPin,
  MessageCircle,
  Music2,
  UserRound,
} from "lucide-react";
import { Header } from "@/components/Header";
import { OpenFreeMap } from "@/components/OpenFreeMap";

const guests = ["EA", "NR", "LM", "SA", "+42"];

export function EventDetailPage() {
  return (
    <main className="min-h-screen text-[var(--primary-color)]">
      <Header transparent />

      <section className="mx-auto grid max-w-[960px] gap-8 px-5 pb-24 pt-20 md:grid-cols-[330px_1fr] md:pt-24">
        <aside className="md:sticky md:top-20 md:self-start">
          <div className="aspect-square overflow-hidden rounded-xl border border-white/[0.08] bg-[#1f2123] shadow-2xl shadow-black/20">
            <div className="relative flex h-full flex-col justify-end overflow-hidden bg-[radial-gradient(circle_at_28%_22%,rgba(234,171,38,.58),transparent_28%),radial-gradient(circle_at_78%_28%,rgba(171,70,221,.45),transparent_34%),linear-gradient(145deg,#111314,#26211b_52%,#121416)] p-7">
              <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/10 to-transparent" />
              <Music2
                className="absolute right-6 top-6 size-10 text-white/36"
                strokeWidth={1.5}
              />
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-white/52">
                Baku Jazz Center
              </p>
              <h2 className="mt-3 text-5xl font-semibold leading-[0.95] tracking-tight text-white">
                Jazz
                <span className="block text-amber-200">Night</span>
              </h2>
              <p className="mt-4 max-w-[230px] text-sm leading-5 text-white/62">
                Etibar Asadli live trio session
              </p>
            </div>
          </div>

          <div className="mt-7 flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white text-black">
                <Music2 className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium text-white/48">
                  Представлено
                </span>
                <span className="flex items-center gap-1 truncate text-sm font-semibold text-white">
                  Baku Jazz Center{" "}
                  <ChevronRight className="size-4 shrink-0 text-white/40" />
                </span>
              </span>
            </div>
            <button className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white/62 transition hover:bg-white/14">
              Подписаться
            </button>
          </div>

          <div className="mt-7 border-t border-white/[0.08] pt-5">
            <p className="text-sm font-semibold text-white/48">Организатор</p>
            <p className="mt-4 flex items-center gap-3 text-sm font-semibold">
              <span className="grid size-7 place-items-center rounded-full bg-white text-black">
                <UserRound className="size-4" />
              </span>
              Etibar Asadli
            </p>
          </div>

          <div className="mt-8 border-t border-white/[0.08] pt-5">
            <p className="text-sm font-semibold text-white/56">46 Идёт</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="flex -space-x-2">
                {guests.map((guest) => (
                  <span
                    key={guest}
                    className="grid size-8 place-items-center rounded-full border-2 border-[#131517] bg-white/[0.12] text-xs font-semibold text-white/74"
                  >
                    {guest}
                  </span>
                ))}
              </div>
              <p className="text-sm font-medium text-white/58">46 going</p>
            </div>
          </div>

          <div className="mt-7 space-y-3 text-sm font-semibold text-white/42">
            <p className="flex items-center gap-2">
              <MessageCircle className="size-4" />
              Связаться с организатором
            </p>
            <p className="flex items-center gap-2">
              <Flag className="size-4" />
              Пожаловаться на событие
            </p>
          </div>
        </aside>

        <article className="min-w-0">
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center rounded-md bg-[var(--pale-yellow)] px-2.5 py-1 text-sm font-semibold text-[var(--yellow-content)]">
              Концерт
            </span>
            <span className="inline-flex items-center rounded-md bg-white/[0.06] px-2.5 py-1 text-sm font-semibold text-white/58">
              Featured in Baku
            </span>
          </div>

          <h1 className="mt-4 max-w-[620px] text-5xl font-semibold leading-[1.03] tracking-tight text-white md:text-[4rem]">
            Jazz Night: Etibar Asadli Live
          </h1>

          <div className="mt-8 space-y-5">
            <div className="flex items-center gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-white/[0.07] text-center ring-1 ring-white/[0.08]">
                <span className="text-[10px] font-semibold uppercase text-white/46">
                  май
                </span>
                <span className="-mt-3 block text-lg font-semibold text-white">
                  18
                </span>
              </span>
              <p className="font-semibold leading-5">
                понедельник, 18 мая
                <span className="block text-sm font-medium text-white/58">
                  20:00 - 22:30 GMT+4
                </span>
              </p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Baku%20Jazz%20Center"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-xl transition hover:text-white"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.04]">
                <MapPin className="size-5" />
              </span>
              <span className="font-semibold leading-5">
                Baku Jazz Center
                <span className="block text-sm font-medium text-white/58">
                  ул. Рашида Бейбутова 19, Баку
                </span>
              </span>
              <ExternalLink className="ml-auto size-4 text-white/32" />
            </a>
          </div>

          <section className="mt-9 overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.045]">
            <div className="border-b border-white/[0.08] bg-white/[0.055] px-4 py-2 text-sm font-semibold text-white/58">
              Регистрация
            </div>
            <div className="p-4">
              <h2 className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
                <CircleMinus className="size-6" />
                Регистрация закрыта
              </h2>
              <p className="mt-3 max-w-[520px] text-base font-medium leading-6 text-white/66">
                Билеты на это событие сейчас недоступны. Вы можете подписаться
                на обновления, чтобы первыми узнать о новых концертах и камерных
                джем-сессиях.
              </p>
            </div>
          </section>

          <section className="mt-8 border-t border-white/[0.08] pt-5">
            <div className="flex items-center justify-between text-sm font-semibold text-white/56">
              <span>О событии</span>
              <CalendarDays className="size-4" />
            </div>
            <div className="mt-5 max-w-[580px] space-y-5 text-base font-medium leading-7 text-white/88">
              <p>
                Вечер живого джаза с пианистом Этибаром Асадли и его трио в
                камерной атмосфере Baku Jazz Center.
              </p>
              <p>
                В программе авторские композиции, современные аранжировки
                джазовых стандартов и импровизации, которые раскрывают бакинскую
                сцену без лишнего шума: близко, тепло и музыкально.
              </p>
              <p>
                Формат рассчитан на спокойный вечер: посадка за столиками,
                напитки, короткое общение с музыкантами после выступления и
                мягкий клубный свет.
              </p>
            </div>
          </section>

          <section className="mt-8 border-t border-white/[0.08] pt-5">
            <p className="text-sm font-semibold text-white/56">
              Место проведения
            </p>
            <h2 className="mt-5 text-xl font-semibold">Baku Jazz Center</h2>
            <p className="mt-1 max-w-[520px] text-sm font-medium text-white/58">
              ул. Рашида Бейбутова 19, Баку, Азербайджан
            </p>
            <div className="mt-4 h-[230px] overflow-hidden rounded-xl border border-white/[0.08] bg-[#202225]">
              <OpenFreeMap />
            </div>
          </section>
        </article>
      </section>
    </main>
  );
}
