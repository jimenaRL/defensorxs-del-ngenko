"use client";

import { useId, useState } from "react";
import type { Messages } from "@/lib/messages";

type Topic = Messages["home"]["presentation"]["topics"][number];

function AccordionItem({ topic }: { topic: Topic }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="border-t border-black">
      <h3>
        <button
          type="button"
          className="flex w-full items-center justify-between gap-4 py-4 text-left text-lg font-bold"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          {topic.title}
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
      </h3>
      <div id={id} hidden={!open} className="space-y-3 pb-5">
        {topic.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </div>
  );
}

export default function SchoolAccordion({ topics }: { topics: Topic[] }) {
  return (
    <div className="border-b border-black">
      {topics.map((topic) => <AccordionItem key={topic.title} topic={topic} />)}
    </div>
  );
}
