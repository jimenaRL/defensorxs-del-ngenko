import Link from "next/link";
import { notFound } from "next/navigation";
import { editions } from "@/data/editions";
import { isLocale } from "@/lib/locales";
import { getCurrentMessages } from "@/lib/messages";

export async function generateMetadata() {
  const { navigation, metadata } = await getCurrentMessages();
  return { title: `${navigation.editions} | ${metadata.title}` };
}

export default async function EditionsPage({
  params,
}: PageProps<"/[lang]/ediciones">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { navigation, editions: editionCopy } = await getCurrentMessages();

  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        {navigation.editions}
      </h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {editions.map((slug) => (
          <Link
            key={slug}
            href={`/${lang}/ediciones/${slug}`}
            className="border border-white-to-grey-3 p-5 no-underline hover:border-black"
          >
            <h2 className="text-xl font-bold">{editionCopy[slug].title}</h2>
            <p className="mt-2">{editionCopy[slug].description}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
