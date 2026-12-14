import { ViewTransition } from "react";

/** On a page change, the new page rises over the old one (see globals.css). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <ViewTransition enter="page" exit="page" default="none"><div>{children}</div></ViewTransition>;
}
