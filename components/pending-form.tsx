"use client";

import { useState } from "react";
import { site, telHref } from "@/lib/site";

/**
 * Wraps a form that has nowhere to send its data yet. It must never look like it worked:
 * a patient could believe a refill was requested when nobody received it.
 */
export function PendingForm({ className, noticeClassName, children }: { className?: string; noticeClassName?: string; children: React.ReactNode }) {
  const [tried, setTried] = useState(false);
  return (
    <form className={className} onSubmit={(e) => { e.preventDefault(); setTried(true); }}>
      {children}
      <div role="status">
        {tried && (
          <p className={noticeClassName}>
            This form is not connected yet, so nothing was sent. Please call us at <a href={telHref} className="font-semibold underline">{site.phone}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
