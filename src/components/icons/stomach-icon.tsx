
import * as React from "react";

export function StomachIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M20 12c0 6-4 6-8 6-4.2 0-8-1.5-8-6 0-5.5 3-6 8-6s8 .5 8 6z"/>
      <path d="M12 12V4a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v2"/>
      <path d="M12 18v2a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2v-2"/>
    </svg>
  );
}
