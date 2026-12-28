type Props = {
  label: string;
  placeholder: string;
  type?: "image" | "video";
  portrait?: boolean;
  shade?: "light" | "medium" | "dark";
};

const shades = {
  light: "bg-white-to-grey-2 text-black",
  medium: "bg-white-to-grey-5 text-black",
  dark: "bg-black text-white-to-grey-1",
};

export default function MediaPlaceholder({ label, placeholder, type = "image", portrait = false, shade = "light" }: Props) {
  return (
    <div
      role="img"
      aria-label={`${placeholder}: ${label}`}
      className={`w-full gap-2 border border-white-to-grey-4 p-4 text-center ${type === "image" ? "grid grid-rows-[minmax(0,1fr)_auto_minmax(0,1fr)] justify-items-center" : "flex flex-col items-center justify-center"} ${portrait ? "aspect-[4/5]" : "aspect-video"} ${shades[shade]}`}
    >
      {type === "video" && (
        <span aria-hidden="true" className="text-sm font-bold uppercase tracking-wider">
          {placeholder}
        </span>
      )}
      {type === "image" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="1.5"
          stroke="currentColor"
          className="row-start-2 size-6 shrink-0"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" />
        </svg>
      )}
      <span aria-hidden="true" className={type === "image" ? "row-start-3 self-start" : undefined}>{label}</span>
    </div>
  );
}
