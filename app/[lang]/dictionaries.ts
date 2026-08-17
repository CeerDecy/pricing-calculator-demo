import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Dictionary, type Locale } from "@/lib/i18n";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  zh: () => import("./dictionaries/zh.json").then((m) => m.default),
  en: () => import("./dictionaries/en.json").then((m) => m.default),
};

export async function getLocale(): Promise<Locale> {
  const locale = await lang();
  if (!locale || !hasLocale(locale)) notFound();
  return locale;
}

export async function getDictionary(): Promise<Dictionary> {
  return dictionaries[await getLocale()]();
}
