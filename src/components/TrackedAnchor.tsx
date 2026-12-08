"use client";

import { trackEvent } from "@/components/Analytics";

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  action: string;
  category: string;
  label?: string;
};

/** Anchor element that fires a GA4 event on click while keeping parent Server Components server-rendered. */
export default function TrackedAnchor({ action, category, label, onClick, ...props }: Props) {
  return (
    <a
      {...props}
      onClick={(e) => {
        trackEvent(action, category, label);
        onClick?.(e);
      }}
    />
  );
}
