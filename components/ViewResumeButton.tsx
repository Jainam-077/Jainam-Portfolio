"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FileText, X } from "lucide-react";

export default function ViewResumeButton() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const modal =
    open && mounted
      ? createPortal(
          <div
            className="fixed inset-0 z-[9999] flex flex-col bg-base-950"
            role="dialog"
            aria-modal="true"
            aria-label="Resume preview"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
              <h2 className="text-sm sm:text-base font-medium text-white">
                Resume
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-sm text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close resume preview"
              >
                <X size={16} />
                Close
              </button>
            </div>

            <iframe
              src="/resume.pdf#view=FitH"
              className="h-full w-full flex-1 border-0 bg-white"
              title="Jainam Prajapati Resume"
            />
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-full bg-accent-500 hover:bg-accent-600 transition-colors text-white text-sm font-medium px-6 py-3"
      >
        <FileText size={15} />
        View Resume
      </button>
      {modal}
    </>
  );
}
