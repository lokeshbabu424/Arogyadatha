
import * as React from "react";

export function LiverIcon(props: React.SVGProps<SVGSVGElement>) {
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
        <path d="M21.2 12.3c-1.3-4.4-4.8-8-9.2-8-4.4 0-7.9 3.6-9.2 8-.4 1.3-.4 2.7 0 4 1.3 4.4 4.8 8 9.2 8s7.9-3.6 9.2-8c.4-1.3.4-2.7 0-4z" />
        <path d="M12 11v2" />
        <path d="M12 18v.01" />
    </svg>
  );
}
