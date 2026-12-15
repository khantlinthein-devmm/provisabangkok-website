"use client";

import { site } from "@/lib/site";
import { trackEvent } from "./Analytics";

// Keep the three messaging channels available, with WhatsApp as the primary action.
export default function ChatButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-2 md:flex">
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        onClick={() => trackEvent("click_whatsapp", "desktop_floating", "WhatsApp")}
        className="pulse-ring relative isolate grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition-transform hover:scale-105"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.1 2 11.15c0 2.88 1.48 5.45 3.8 7.12L5 22l4.04-2.22c.94.27 1.94.42 2.96.42 5.52 0 10-4.1 10-9.15S17.52 2 12 2Zm1.01 12.3-2.55-2.72-4.97 2.72 5.47-5.8 2.62 2.72 4.9-2.72-5.47 5.8Z" /></svg>
      </a>
      <a href={site.messenger} target="_blank" rel="noopener noreferrer" aria-label="Message us on Facebook Messenger" onClick={() => trackEvent("click_messenger", "desktop_floating", "Messenger")} className="grid h-12 w-12 place-items-center rounded-full bg-[#0084ff] text-white shadow-lg transition-transform hover:scale-105">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.13 2 11.22c0 2.9 1.43 5.49 3.67 7.17V22l3.36-1.84c.95.27 1.95.41 2.97.41 5.52 0 10-4.13 10-9.22S17.52 2 12 2Zm1.02 12.4-2.55-2.72-4.97 2.72 5.47-5.8 2.62 2.72 4.9-2.72-5.47 5.8Z" /></svg>
      </a>
      <a
        href={site.line}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on LINE"
        onClick={() => trackEvent("click_line", "desktop_floating", "LINE")}
        className="grid h-12 w-12 place-items-center rounded-full bg-[#06c755] text-white shadow-lg transition-transform hover:scale-105"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
          <path d="M12 3C6.48 3 2 6.63 2 11.1c0 4 3.55 7.36 8.35 8 .33.07.77.22.88.5.1.25.07.65.03.9l-.14.86c-.04.25-.2 1 .87.54 1.08-.45 5.8-3.42 7.92-5.85C21.36 14.43 22 12.84 22 11.1 22 6.63 17.52 3 12 3Zm-3.6 10.5H6.42a.53.53 0 0 1-.53-.52V9.02c0-.29.24-.52.53-.52.28 0 .52.23.52.52v3.43H8.4c.29 0 .52.24.52.53 0 .28-.23.52-.52.52Zm2.05-.52a.53.53 0 0 1-1.05 0V9.02a.53.53 0 0 1 1.05 0v3.96Zm4.77 0a.52.52 0 0 1-.95.31l-2.03-2.76v2.45a.53.53 0 0 1-1.05 0V9.02a.52.52 0 0 1 .95-.31l2.03 2.76V9.02a.53.53 0 0 1 1.05 0v3.96Zm3.2-2.5c.29 0 .52.24.52.53 0 .28-.23.52-.52.52H17v.93h1.42c.29 0 .52.24.52.53 0 .28-.23.52-.52.52h-1.95a.53.53 0 0 1-.52-.52V9.02c0-.29.23-.52.52-.52h1.95c.29 0 .52.23.52.52 0 .29-.23.53-.52.53H17v.93h1.42Z" />
        </svg>
      </a>
    </div>
  );
}
