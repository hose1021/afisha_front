import Link from "next/link";
import { LocalTime } from "@/components/LocalTime";

type HeaderProps = {
  transparent?: boolean;
};

export function Header({ transparent = false }: HeaderProps) {
  return (
    <header className={`fixed inset-x-0 top-0 z-50 ${transparent ? "bg-transparent" : "luma-top"}`}>
      <div className="flex h-12 items-center justify-between px-4 text-sm text-white/62 md:px-6">
        <Link href="/" className="text-lg font-semibold tracking-tight text-white/58">
          Афиша
        </Link>
        <nav className="flex items-center gap-5 font-medium">
          <LocalTime />
          <Link href="/" className="text-white/60 transition hover:text-white">
            Афиша событий
          </Link>
          <button className="rounded-full bg-white/10 px-4 py-2 font-semibold text-white/72 transition hover:bg-white/15">
            Войти
          </button>
        </nav>
      </div>
    </header>
  );
}
