import HeaderNavigation, { HeaderHomeLink } from "@/components/HeaderNavigation";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import type { Locale } from "@/lib/locales";
import type { Messages } from "@/lib/messages";

export default function Header({ locale, messages }: { locale: Locale; messages: Messages }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white-to-grey-3 bg-white-to-grey-1 text-black">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-4 px-4 py-4 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-x-8">
        <HeaderHomeLink locale={locale} siteName={messages.siteName} />
        <HeaderNavigation locale={locale} messages={messages.navigation} />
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
