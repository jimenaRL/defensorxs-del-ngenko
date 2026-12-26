type Props = {
  label: string;
  placeholder: string;
};

export default function MediaPlaceholder({ label, placeholder }: Props) {
  return (
    <div
      role="img"
      aria-label={`${placeholder}: ${label}`}
      className="flex aspect-video w-full flex-col items-center justify-center gap-2 border border-white-to-grey-4 bg-white-to-grey-2 p-4 text-center text-black"
    >
      <span aria-hidden="true" className="text-sm font-bold uppercase tracking-wider">
        {placeholder}
      </span>
      <span aria-hidden="true">{label}</span>
    </div>
  );
}
