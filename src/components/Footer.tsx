type FooterText = {
  school: string;
  collective: string;
  year: string;
};

export default function Footer({ text }: { text: FooterText }) {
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
        <span className="text-center">{text.school}</span>
        <span className="justify-self-end">{text.year}</span>
      </div>
    </footer>
  );
}
