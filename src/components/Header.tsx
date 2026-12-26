import Link from "next/link";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { navigation } from "@/data/navigation";
import type { Locale } from "@/lib/locales";
import type { Messages } from "@/lib/messages";

export default function Header({ locale, messages }: { locale: Locale; messages: Messages }) {
  return (
    <header className="border-b border-white-to-grey-3 bg-white-to-grey-1 text-black">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-4 px-4 py-4 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-x-8">
        <Link className="justify-self-start text-xl font-bold hover:underline" href={`/${locale}`}>
          {messages.siteName}
        </Link>
        <nav
          className="col-span-2 row-start-2 justify-self-center md:col-span-1 md:col-start-2 md:row-start-1"
          aria-label={messages.navigation.label}
        >
          <ul className="flex flex-wrap justify-center gap-4">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link className="no-underline" href={`/${locale}${item.href}`}>
                  {messages.navigation[item.label]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="col-start-2 row-start-1 justify-self-end md:col-start-3">
          <LanguageSwitcher
            locale={locale}
            label={messages.navigation.language}
            languages={messages.navigation.languages}
          />
        </div>
      </div>
    </header>
  );
}
