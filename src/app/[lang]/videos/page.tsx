import { notFound } from "next/navigation";
import { isLocale } from "@/lib/locales";
import { getCurrentMessages } from "@/lib/messages";

export async function generateMetadata() {
  const { videos, metadata } = await getCurrentMessages();
  return { title: `${videos.title} | ${metadata.title}` };
}

export default async function VideosPage({ params }: PageProps<"/[lang]/videos">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return null;
}
