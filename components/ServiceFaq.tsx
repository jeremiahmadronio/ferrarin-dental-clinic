"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { ServiceFaqItem } from "@/data/services";

export default function ServiceFaq({ items }: { items: ServiceFaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-zinc-200 border-y border-zinc-200">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
            >
              <span className="text-[16px] font-bold text-[#14171a] sm:text-[17px]">
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center text-zinc-500"
              >
                {isOpen ? (
                  <Minus className="h-4 w-4 text-[#1d6f42]" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
              </span>
            </button>

            {isOpen && (
              <p className="mt-3 max-w-[760px] text-[15px] leading-[1.7] text-zinc-600">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
