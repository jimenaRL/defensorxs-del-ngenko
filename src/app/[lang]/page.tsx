import CloudinaryVideo from "@/components/CloudinaryVideo";
import MediaPlaceholder from "@/components/MediaPlaceholder";
import PlaceTerritory from "@/components/PlaceTerritory";
import SchoolAccordion from "@/components/SchoolAccordion";
import { getCurrentMessages } from "@/lib/messages";
import { lang } from "next/root-params";
import styles from "./Home.module.css";

const campaignUrl = "https://www.gofundme.com/f/spirit-of-water-school-mapuche-youth-defend-their-rivers";

export async function generateMetadata() {
  const { home, metadata } = await getCurrentMessages();
  return { title: `${home.title} | ${metadata.title}` };
}

export default async function HomePage() {
  const { home } = await getCurrentMessages();
  const locale = await lang();
  return (
    <div className={`${styles.sections} space-y-16 sm:space-y-24`}>
      <section className="grid gap-8">
        <CloudinaryVideo
          label={home.introduction.video}
          src={home.introduction.videoUrl}
          poster={home.introduction.videoPoster}
          captions={home.introduction.videoCaptions}
          locale={locale}
          fallbackText={home.introduction.videoFallback}
        />
        <div className={styles.introductionText}>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{home.title}</h1>
          <p className="mt-4 max-w-2xl text-lg">{home.description}</p>
          <p className="mt-4 max-w-2xl text-lg">{home.introduction.schoolParagraph}</p>
          <h2 className="mt-10 text-3xl font-bold">{home.introduction.placeTitle}</h2>
          {home.introduction.placeParagraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 max-w-2xl text-lg">{paragraph}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="purpose-title">
        <h2 id="purpose-title" className="text-3xl font-bold">{home.purpose.title}</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {home.purpose.goals.map((goal) => (
            <p key={goal} className="border-l-4 border-current pl-5 text-xl">{goal}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="home-videos-title">
        <h2 id="home-videos-title" className="text-3xl font-bold">{home.videos.title}</h2>
        <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {home.videos.items.map((video) => (
            <article key={video.title} className="text-center">
              <MediaPlaceholder label={video.title} placeholder={home.videoPlaceholder} type="video" showLabel={false} />
              <h3 className="mt-4 text-xl font-bold">{video.title}</h3>
              <p className="mt-2">
                {video.lines.map((line) => <span className="block" key={line}>{line}{" "}</span>)}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="context-title">
        <h2 id="context-title" className="text-3xl font-bold">{home.context.title}</h2>
        <p className="mt-4 max-w-3xl text-lg">{home.context.description}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {home.context.images.map((image) => (
            <MediaPlaceholder key={image} label={image} placeholder={home.imagePlaceholder} />
          ))}
        </div>
      </section>

      <section aria-labelledby="importance-title" className="p-6 sm:p-10">
        <h2 id="importance-title" className="text-3xl font-bold sm:text-4xl">{home.importance.title}</h2>
        <p className="mt-4 max-w-3xl text-lg">{home.importance.description}</p>
      </section>

      <section aria-labelledby="presentation-title">
        <h2 id="presentation-title" className="text-3xl font-bold">{home.presentation.title}</h2>
        <p className="mt-4 max-w-3xl text-lg">{home.presentation.introduction}</p>
        <div className="mt-6 grid items-start gap-8 md:grid-cols-2">
          <MediaPlaceholder label={home.presentation.image} placeholder={home.imagePlaceholder} />
          <SchoolAccordion topics={home.presentation.topics} />
        </div>
      </section>

      <section className="grid items-center gap-8 p-6 md:grid-cols-2 sm:p-10">
        <MediaPlaceholder label={home.programme.image} placeholder={home.imagePlaceholder} />
        <div>
          <h2 className="text-3xl font-bold">{home.programme.statement}</h2>
          <a className="mt-6 inline-block border border-current px-5 py-3 font-bold text-font underline" href={campaignUrl}>
            {home.programme.link}
          </a>
        </div>
      </section>

      <section aria-labelledby="territory-title">
        <h2 id="territory-title" className="mb-6 text-3xl font-bold">{home.territory.title}</h2>
        <PlaceTerritory territory={home.territory} imagePlaceholder={home.imagePlaceholder} />
      </section>

    </div>
  );
}
