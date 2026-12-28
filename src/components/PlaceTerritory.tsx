"use client";

import { useRef, useState } from "react";
import MediaPlaceholder from "@/components/MediaPlaceholder";
import type { Messages } from "@/lib/messages";
import styles from "./PlaceTerritory.module.css";

type Props = {
  territory: Messages["home"]["territory"];
  imagePlaceholder: string;
};

export default function PlaceTerritory({ territory, imagePlaceholder }: Props) {
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  function move(direction: number) {
    setSelected((current) => (current + direction + territory.images.length) % territory.images.length);
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {territory.images.map((image, index) => (
          <button
            key={image}
            type="button"
            className={`text-left ${selected === index ? "outline-3 outline-offset-2 outline-black" : ""}`}
            aria-label={`${territory.select} ${index + 1}: ${image}`}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            <MediaPlaceholder label={image} placeholder={imagePlaceholder} />
            <span className="mt-2 block">{image}</span>
          </button>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="button" className="border border-black px-4 py-2" onClick={() => move(-1)}>
          {territory.previous}
        </button>
        <button type="button" className="border border-black px-4 py-2" onClick={() => move(1)}>
          {territory.next}
        </button>
        <button
          type="button"
          className="bg-black px-4 py-2 text-white-to-grey-1"
          onClick={() => dialog.current?.showModal()}
        >
          {territory.open}
        </button>
        <p aria-live="polite" aria-atomic="true">
          {selected + 1} / {territory.images.length}: {territory.images[selected]}
        </p>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="territory-dialog-title"
        className={`${styles.dialog} fixed inset-0 m-auto max-h-[90vh] w-[min(90vw,60rem)] overflow-y-auto border border-black bg-white-to-grey-1 p-4 text-black sm:p-8`}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            dialog.current?.close();
          } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <h3 id="territory-dialog-title" className="text-xl font-bold">{territory.title}</h3>
          <button type="button" className="border border-black px-3 py-2" autoFocus onClick={() => dialog.current?.close()}>
            {territory.close}
          </button>
        </div>
        <MediaPlaceholder label={territory.images[selected]} placeholder={imagePlaceholder} />
        <p className="mt-3" aria-live="polite" aria-atomic="true">
          {selected + 1} / {territory.images.length}: {territory.images[selected]}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className="border border-black px-4 py-2" onClick={() => move(-1)}>
            {territory.previous}
          </button>
          <button type="button" className="border border-black px-4 py-2" onClick={() => move(1)}>
            {territory.next}
          </button>
        </div>
      </dialog>
    </>
  );
}
