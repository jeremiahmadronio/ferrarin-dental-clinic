"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

const VIDEO_ID = "yuGLKU4AkeY";

export default function AboutVideoShowcase() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="relative mx-auto w-full max-w-[640px]">
        <Image
          src="/images/about-collage.png"
          alt="Ferraren Dental Clinic dentists treating patients, with a featured video thumbnail"
          width={2304}
          height={1728}
          sizes="(max-width: 1024px) 100vw, 640px"
          className="h-auto w-full"
        />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Watch our featured video"
          className="absolute top-[58.2%] left-[6.2%] h-[38.4%] w-[48.8%] cursor-pointer rounded-[14px] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d6f42]"
        />
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Featured video"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close video"
              className="absolute -top-11 right-0 flex cursor-pointer items-center gap-1.5 text-[14px] font-medium text-white/80 transition-colors hover:text-white"
            >
              Close <X className="h-5 w-5" />
            </button>
            <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
                title="Ferraren Dental Clinic Featured Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
            <a
              href="https://youtu.be/yuGLKU4AkeY"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-[13px] text-white/60 underline-offset-4 hover:text-white hover:underline"
            >
              Open on YouTube
            </a>
          </div>
        </div>
      )}
    </>
  );
}
