type Props = {
  label: string;
  placeholder: string;
  portrait?: boolean;
  shade?: "light" | "medium" | "dark";
};

const shades = {
  light: "bg-white-to-grey-2 text-black",
  medium: "bg-white-to-grey-5 text-black",
  dark: "bg-black text-white-to-grey-1",
};

export default function MediaPlaceholder({ label, placeholder, portrait = false, shade = "light" }: Props) {
  return (
    <div
      role="img"
      aria-label={`${placeholder}: ${label}`}
      className={`flex w-full flex-col items-center justify-center gap-2 border border-white-to-grey-4 p-4 text-center ${portrait ? "aspect-[4/5]" : "aspect-video"} ${shades[shade]}`}
    >
      <span aria-hidden="true" className="text-sm font-bold uppercase tracking-wider">
        {placeholder}
      </span>
      <span aria-hidden="true">{label}</span>
    </div>
  );
}
