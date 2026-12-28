import MediaPlaceholder from "@/components/MediaPlaceholder";
import { getCurrentMessages } from "@/lib/messages";

export async function generateMetadata() {
  const { collective, metadata } = await getCurrentMessages();
  return { title: `${collective.title} | ${metadata.title}` };
}

export default async function SurTerritoriaPage() {
  const { collective, home } = await getCurrentMessages();
  return (
    <section>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{collective.title}</h1>
      <h2 className="mt-4 text-xl font-bold sm:text-2xl">{collective.subtitle}</h2>
      <div className="mt-8 max-w-3xl space-y-4">
        {collective.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <div className="mt-10 grid items-end gap-8 md:grid-cols-[3fr_4fr]">
        <div className="[&>div]:aspect-square">
          <MediaPlaceholder label={collective.image} placeholder={home.imagePlaceholder} shade="medium" />
        </div>
        <div className="bg-black p-6 text-white-to-grey-1 sm:p-8">
          <h3 className="text-xl font-bold">{collective.aboutTitle}</h3>
          <p className="mt-6">{collective.aboutText}</p>
        </div>
      </div>
    </section>
  );
}
