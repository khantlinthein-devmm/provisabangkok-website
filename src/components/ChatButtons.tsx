"use client";

import { site } from "@/lib/site";
import { trackEvent } from "./Analytics";

// Keep the three messaging channels available, with WhatsApp as the primary action.
export default function ChatButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-40 hidden w-14 flex-col items-center gap-2 md:flex">
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        onClick={() => trackEvent("click_whatsapp", "desktop_floating", "WhatsApp")}
        className="pulse-ring relative isolate grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition-transform hover:scale-105"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.53 0 .18 5.34.18 11.92c0 2.1.55 4.16 1.6 5.98L.08 24l6.25-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.5-8.43ZM12.1 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.23-.37a9.86 9.86 0 1 1 8.38 4.62Zm5.42-7.39c-.3-.15-1.78-.88-2.05-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.06 1.03-1.06 2.5s1.09 2.9 1.24 3.1c.15.2 2.13 3.24 5.14 4.54.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.57-.09 1.77-.73 2.02-1.43.25-.7.25-1.3.17-1.43-.07-.12-.27-.2-.57-.35Z" /></svg>
      </a>
      <a href={site.messenger} target="_blank" rel="noopener noreferrer" aria-label="Message us on Facebook Messenger" onClick={() => trackEvent("click_messenger", "desktop_floating", "Messenger")} className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#0084ff] text-white shadow-lg transition-transform hover:scale-105">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.13 2 11.22c0 2.9 1.43 5.49 3.67 7.17V22l3.36-1.84c.95.27 1.95.41 2.97.41 5.52 0 10-4.13 10-9.22S17.52 2 12 2Zm1.02 12.4-2.55-2.72-4.97 2.72 5.47-5.8 2.62 2.72 4.9-2.72-5.47 5.8Z" /></svg>
      </a>
      <a
        href={site.line}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on LINE"
        onClick={() => trackEvent("click_line", "desktop_floating", "LINE")}
        className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#06c755] text-white shadow-lg transition-transform hover:scale-105"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
          <path d="M12 3C6.48 3 2 6.63 2 11.1c0 4 3.55 7.36 8.35 8 .33.07.77.22.88.5.1.25.07.65.03.9l-.14.86c-.04.25-.2 1 .87.54 1.08-.45 5.8-3.42 7.92-5.85C21.36 14.43 22 12.84 22 11.1 22 6.63 17.52 3 12 3Zm-3.6 10.5H6.42a.53.53 0 0 1-.53-.52V9.02c0-.29.24-.52.53-.52.28 0 .52.23.52.52v3.43H8.4c.29 0 .52.24.52.53 0 .28-.23.52-.52.52Zm2.05-.52a.53.53 0 0 1-1.05 0V9.02a.53.53 0 0 1 1.05 0v3.96Zm4.77 0a.52.52 0 0 1-.95.31l-2.03-2.76v2.45a.53.53 0 0 1-1.05 0V9.02a.52.52 0 0 1 .95-.31l2.03 2.76V9.02a.53.53 0 0 1 1.05 0v3.96Zm3.2-2.5c.29 0 .52.24.52.53 0 .28-.23.52-.52.52H17v.93h1.42c.29 0 .52.24.52.53 0 .28-.23.52-.52.52h-1.95a.53.53 0 0 1-.52-.52V9.02c0-.29.23-.52.52-.52h1.95c.29 0 .52.23.52.52 0 .29-.23.53-.52.53H17v.93h1.42Z" />
        </svg>
      </a>
    </div>
  );
}
