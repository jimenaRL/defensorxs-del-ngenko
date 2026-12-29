"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { navigation } from "@/data/navigation";
import type { Locale } from "@/lib/locales";
import type { Messages } from "@/lib/messages";

type Props = {
  locale: Locale;
  messages: Messages["navigation"];
};

export function HeaderHomeLink({ locale, siteName }: { locale: Locale; siteName: string }) {
  const isHome = usePathname() === `/${locale}`;

  return (
    <Link
      className={`justify-self-start text-xl font-bold ${isHome ? "no-underline hover:no-underline" : "hover:underline"}`}
      href={`/${locale}`}
      aria-current={isHome ? "page" : undefined}
    >
      {siteName}
    </Link>
  );
}

export default function HeaderNavigation(props: Props) {
  const pathname = usePathname();
  return <NavigationMenu key={pathname} {...props} pathname={pathname} />;
}

function NavigationMenu({ locale, messages, pathname }: Props & { pathname: string }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  return (
    <nav
      className="col-span-2 row-start-2 w-full md:col-span-1 md:col-start-2 md:row-start-1"
      aria-label={messages.label}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          if (button.current?.getClientRects().length) button.current.focus();
        }
      }}
    >
      <button
        ref={button}
        type="button"
        className="ml-auto block rounded border border-current px-3 py-1 md:hidden"
        aria-expanded={open}
        aria-controls="header-navigation"
        onClick={() => setOpen(!open)}
      >
        {messages.menu}
      </button>
      <ul
        id="header-navigation"
        className={`${open ? "flex" : "hidden"} flex-col gap-4 rounded bg-white-to-grey-1 p-4 text-black md:flex md:flex-row md:flex-wrap md:justify-center md:bg-transparent md:p-0 md:text-inherit`}
      >
        {navigation.map((item) => {
          const href = `/${locale}${item.href}`;
          const current = pathname === href ? "page" : pathname.startsWith(`${href}/`) ? "location" : undefined;
          return (
            <li key={item.href}>
              <Link
                className={current ? "font-bold no-underline hover:no-underline" : "no-underline"}
                href={href}
                aria-current={current}
                onClick={() => setOpen(false)}
              >
                {messages[item.label]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
