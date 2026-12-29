"use client";

import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { localeCookie, locales, type Locale } from "@/lib/locales";

type Props = {
  locale: Locale;
  label: string;
  languages: Record<Locale, string>;
};

export default function LanguageSwitcher({ locale, label, languages }: Props) {
  const router = useRouter();

  function changeLanguage(event: MouseEvent<HTMLButtonElement>) {
    const nextLocale = locales.find((item) => item === event.currentTarget.value);
    if (!nextLocale) throw new Error("Unsupported language selection");
    if (nextLocale === locale) return;
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${localeCookie}=${nextLocale}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    const url = new URL(window.location.href);
    const segments = url.pathname.split("/");
    segments[1] = nextLocale;
    url.pathname = segments.join("/");
    router.push(`${url.pathname}${url.search}${url.hash}`, { scroll: false });
  }

  return (
    <div role="group" aria-label={label} className="inline-flex border border-current">
      {locales.map((item) => (
        <button
          key={item}
          type="button"
          aria-label={languages[item]}
          aria-pressed={item === locale}
          lang={item}
          value={item}
          className={`px-3 py-1 text-xs font-semibold ${item === locale ? "bg-white-to-grey-3 text-black" : "bg-transparent text-inherit"}`}
          onClick={changeLanguage}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
