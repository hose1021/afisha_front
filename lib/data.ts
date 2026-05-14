import {
  Activity,
  Building2,
  Castle,
  Cpu,
  CupSoda,
  Dumbbell,
  Landmark,
  Leaf,
  Music,
  Palette,
  Sailboat,
  Sprout,
  TentTree,
  Trees,
  Waves
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Category = {
  title: string;
  count: string;
  color: string;
  icon: LucideIcon;
};

export type Calendar = {
  title: string;
  text: string;
  badge: string;
  accent: string;
};

export type City = {
  name: string;
  count: string;
  color: string;
  icon: LucideIcon;
  slug: string;
};

export type EventItem = {
  time: string;
  date: string;
  title: string;
  host: string;
  place: string;
  price?: string;
  image: string;
  tag?: string;
  slug: string;
};

export const categories: Category[] = [
  { title: "Технологии", count: "320 событий", color: "#ffad05", icon: Cpu },
  { title: "Еда и напитки", count: "180 событий", color: "#f59f00", icon: CupSoda },
  { title: "Музыка", count: "450 событий", color: "#ff6fb1", icon: Music },
  { title: "Искусство и культура", count: "210 событий", color: "#a0b83c", icon: Palette },
  { title: "Спорт", count: "95 событий", color: "#ff5a1f", icon: Dumbbell },
  { title: "Здоровье", count: "130 событий", color: "#72bec5", icon: Sprout },
  { title: "Природа и туризм", count: "75 событий", color: "#54a900", icon: Leaf },
  { title: "Бизнес и стартапы", count: "60 событий", color: "#8758ff", icon: Building2 }
];

export const calendars: Calendar[] = [
  { title: "Baku Tech Meetups", text: "Технические митапы, хакатоны и воркшопы для разработчиков Баку.", badge: "BT", accent: "#ff7a18" },
  { title: "Azerbaijan Food Fest", text: "Фестивали еды, дегустации и кулинарные мастер-классы по всему Азербайджану.", badge: "AF", accent: "#e03131" },
  { title: "Jazz Baku", text: "Джазовые концерты, фестивали и джем-сейшны в столице.", badge: "JB", accent: "#1c7ed6" },
  { title: "Startup Grind Baku", text: "Сообщество предпринимателей: питчи, нетворкинг и менторство.", badge: "SG", accent: "#2b8a3e" },
  { title: "Art Baku Gallery", text: "Выставки современного искусства, арт-туры и встречи с художниками.", badge: "AB", accent: "#ae3ec9" },
  { title: "Caspian Hiking Club", text: "Походы по Кавказу, треккинг в Губе и Исмаиллы, кемпинг у Каспия.", badge: "CH", accent: "#2f9e44" },
  { title: "Formula 1 Baku", text: "Гран-при Азербайджана: фан-зоны, трансляции и городские мероприятия.", badge: "F1", accent: "#e83028" }
];

export const cities: City[] = [
  { name: "Баку", count: "320 событий", color: "#ef4772", icon: Building2, slug: "baku" },
  { name: "Гянджа", count: "45 событий", color: "#307ed1", icon: Castle, slug: "baku" },
  { name: "Сумгаит", count: "32 события", color: "#4db6d6", icon: Landmark, slug: "baku" },
  { name: "Шеки", count: "18 событий", color: "#f2a346", icon: Trees, slug: "baku" },
  { name: "Ленкорань", count: "12 событий", color: "#367ccc", icon: Waves, slug: "baku" },
  { name: "Губа", count: "15 событий", color: "#54a900", icon: TentTree, slug: "baku" },
  { name: "Габала", count: "22 события", color: "#a74ec7", icon: Sailboat, slug: "baku" },
  { name: "Нахчыван", count: "10 событий", color: "#8758ff", icon: Castle, slug: "baku" },
  { name: "Мингечаур", count: "8 событий", color: "#4169ee", icon: Building2, slug: "baku" },
  { name: "Шемаха", count: "9 событий", color: "#df9d6f", icon: Landmark, slug: "baku" },
  { name: "Хачмаз", count: "7 событий", color: "#13a9a4", icon: Trees, slug: "baku" },
  { name: "Ширван", count: "6 событий", color: "#f47f3b", icon: Activity, slug: "baku" },
  { name: "Евлах", count: "14 событий", color: "#7956f6", icon: Landmark, slug: "baku" },
  { name: "Гейчай", count: "11 событий", color: "#ffa64d", icon: Sprout, slug: "baku" },
  { name: "Исмаиллы", count: "9 событий", color: "#5ca4d7", icon: TentTree, slug: "baku" },
  { name: "Загатала", count: "7 событий", color: "#d0ce4a", icon: Leaf, slug: "baku" }
];

export const events: EventItem[] = [
  {
    time: "19:00",
    date: "Сегодня четверг",
    title: "Baku Tech Talks: AI & Machine Learning",
    host: "Farid from Baku Tech Hub",
    place: "INNOLAND, Баку",
    price: "Бесплатно",
    tag: "Технологии",
    slug: "baku-tech-talks",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=400&q=80"
  },
  {
    time: "14:00",
    date: "16 мая суббота",
    title: "Кулинарный мастер-класс: Традиционная азербайджанская кухня",
    host: "Лейла Ахмедова",
    place: "Ресторан Nərgiz, Баку",
    tag: "Мастер-класс",
    slug: "culinary-masterclass",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80"
  },
  {
    time: "15:30",
    date: "18 мая понедельник",
    title: "Jazz Night: Этибар Асадли Live",
    host: "Baku Jazz Center",
    place: "Baku Jazz Center, ул. Рашида Бейбутова 19",
    price: "25 AZN",
    slug: "jazz-night-etibar",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=400&q=80"
  },
  {
    time: "18:15",
    date: "19 мая вторник",
    title: "Startup Grind Baku: Pitch Night",
    host: "Startup Grind Baku",
    place: "Sup VC, ул. Низами 203",
    price: "Бесплатно",
    slug: "startup-grind-pitch",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=400&q=80"
  },
  {
    time: "10:00",
    date: "20 мая среда",
    title: "Выставка современного искусства: Новые горизонты",
    host: "YARAT Contemporary Art Space",
    place: "Музей YARAT, пр. Беюк-Шор",
    price: "10 AZN",
    tag: "Выставка",
    slug: "yarat-exhibition",
    image: "https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?auto=format&fit=crop&w=400&q=80"
  },
  {
    time: "19:30",
    date: "22 мая пятница",
    title: "Вечер мугама в Старом городе",
    host: "Ансамбль İçərişəhər",
    place: "İçərişəhər, Дворец Ширваншахов",
    price: "30 AZN",
    tag: "Мугам",
    slug: "mugham-night",
    image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=400&q=80"
  },
  {
    time: "09:00",
    date: "23 мая суббота",
    title: "Поход в горы: Хыналыг — Губа",
    host: "Caspian Hiking Club",
    place: "Старт от станции метро 20 Января",
    price: "40 AZN",
    tag: "Поход",
    slug: "khinalig-hike",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=400&q=80"
  },
  {
    time: "20:00",
    date: "24 мая воскресенье",
    title: "Кино под звёздами: Азербайджанская классика",
    host: "Nizami Cinema Center",
    place: "Парк Сахиль, Баку",
    price: "Бесплатно",
    tag: "Кино",
    slug: "cinema-under-stars",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=400&q=80"
  }
];

export const regionTabs = ["Кавказ", "Европа", "Азия", "Ближний Восток", "Северная Америка"];
