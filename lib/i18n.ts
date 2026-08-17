// 客户端安全的 i18n 工具：locale 定义、类型与插值。字典加载在 app/[lang]/dictionaries.ts
import type zh from "@/app/[lang]/dictionaries/zh.json";

export const locales = ["zh", "en"] as const;
export type Locale = (typeof locales)[number];
export const DEFAULT_LOCALE: Locale = "zh";

export const hasLocale = (locale: string): locale is Locale =>
  (locales as readonly string[]).includes(locale);

export type Dictionary = typeof zh;

// 替换模板中的 {name} 占位符
export function interpolate(
  template: string,
  vars: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? ""));
}
