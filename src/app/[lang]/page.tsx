import MediaPlaceholder from "@/components/MediaPlaceholder";
import PlaceGallery from "@/components/PlaceGallery";
import SchoolAccordion from "@/components/SchoolAccordion";
import { getCurrentMessages } from "@/lib/messages";
import styles from "./Home.module.css";

const campaignUrl = "https://www.gofundme.com/f/spirit-of-water-school-mapuche-youth-defend-their-rivers";

export async function generateMetadata() {
  const { home, metadata } = await getCurrentMessages();
  return { title: `${home.title} | ${metadata.title}` };
}

export default async function HomePage() {
  const { home } = await getCurrentMessages();
  return (
    <div className={`${styles.sections} space-y-16 sm:space-y-24`}>
      <section className="grid items-center gap-8 md:grid-cols-[1.4fr_2fr]">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{home.title}</h1>
          <p className="mt-4 max-w-2xl text-lg">{home.description}</p>
          <p className="mt-4 max-w-2xl text-lg">{home.introduction.schoolParagraph}</p>
          <h2 className="mt-10 text-3xl font-bold">{home.introduction.placeTitle}</h2>
          {home.introduction.placeParagraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 max-w-2xl text-lg">{paragraph}</p>
          ))}
        </div>
        <div className="grid grid-cols-2 items-center gap-4">
          <MediaPlaceholder label={home.introduction.images.center} placeholder={home.imagePlaceholder} portrait shade="medium" />
          <div className="grid gap-4">
            <MediaPlaceholder label={home.introduction.images.top} placeholder={home.imagePlaceholder} portrait />
            <MediaPlaceholder label={home.introduction.images.bottom} placeholder={home.imagePlaceholder} portrait shade="dark" />
          </div>
        </div>
      </section>

      <section aria-labelledby="purpose-title">
        <h2 id="purpose-title" className="text-3xl font-bold">{home.purpose.title}</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {home.purpose.goals.map((goal) => (
            <p key={goal} className="border-l-4 border-black pl-5 text-xl">{goal}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="home-videos-title">
        <h2 id="home-videos-title" className="text-3xl font-bold">{home.videos.title}</h2>
        <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {home.videos.items.map((video) => (
            <article key={video.title}>
              <MediaPlaceholder label={video.title} placeholder={home.videoPlaceholder} />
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

      <section aria-labelledby="pressures-title" className="grid items-center gap-8 md:grid-cols-2">
        <MediaPlaceholder label={home.pressures.image} placeholder={home.imagePlaceholder} />
        <div>
          <h2 id="pressures-title" className="text-3xl font-bold">{home.pressures.title}</h2>
          <p className="mt-4 text-xl font-bold">{home.pressures.text}</p>
        </div>
      </section>

      <section aria-labelledby="importance-title" className="bg-white-to-grey-2 p-6 sm:p-10">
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

      <section className="grid items-center gap-8 bg-white-to-grey-2 p-6 md:grid-cols-2 sm:p-10">
        <MediaPlaceholder label={home.programme.image} placeholder={home.imagePlaceholder} />
        <div>
          <h2 className="text-3xl font-bold">{home.programme.statement}</h2>
          <a className="mt-6 inline-block bg-black px-5 py-3 font-bold text-white-to-grey-1" href={campaignUrl}>
            {home.programme.link}
          </a>
        </div>
      </section>

      <section aria-labelledby="gallery-title">
        <h2 id="gallery-title" className="mb-6 text-3xl font-bold">{home.gallery.title}</h2>
        <PlaceGallery gallery={home.gallery} imagePlaceholder={home.imagePlaceholder} />
      </section>

      <section aria-labelledby="surterritoria-title">
        <div className="py-10 sm:px-8 sm:py-14">
          <h2 id="surterritoria-title" className="text-3xl font-bold sm:text-4xl">{home.surterritoria.title}</h2>
          <h3 className="mt-4 text-xl font-bold sm:text-2xl">{home.surterritoria.subtitle}</h3>
          <div className="mt-8 max-w-3xl space-y-4">
            {home.surterritoria.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="mt-10 grid items-end gap-8 md:grid-cols-[3fr_4fr]">
            <div className="[&>div]:aspect-square">
              <MediaPlaceholder label={home.surterritoria.image} placeholder={home.imagePlaceholder} shade="medium" />
            </div>
            <div className="bg-black p-6 text-white-to-grey-1 sm:p-8">
              <h3 className="text-xl font-bold">{home.surterritoria.aboutTitle}</h3>
              <p className="mt-6">{home.surterritoria.aboutText}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
