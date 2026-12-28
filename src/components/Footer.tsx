"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import type { Locale } from "@/lib/locales";

type FooterText = {
  school: string;
  collective: string;
  year: string;
};

export default function Footer({ text, locale }: { text: FooterText; locale: Locale }) {
  const pathname = usePathname();
  const homeHref = `/${locale}`;

  function handleSchoolLinkClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    if (pathname === homeHref) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <footer className="border-t border-white-to-grey-3 bg-white-to-grey-1 px-4 py-6 text-black">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-3 text-xs sm:text-base">
        <a
          className="justify-self-start"
          href="https://surterritoria.org/"
          target="_blank"
          rel="noreferrer"
        >
          {text.collective}
        </a>
        <Link className="text-center" href={homeHref} onClick={handleSchoolLinkClick}>
          {text.school}
        </Link>
        <span className="justify-self-end">{text.year}</span>
      </div>
    </footer>
  );
}
