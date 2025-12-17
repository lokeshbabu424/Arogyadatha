
import * as React from "react";

export function KidneysIcon(props: React.SVGProps<SVGSVGElement>) {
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
      <path d="M8.5 10c-1 2.5-1.5 5.5.5 8 2 2.5 5 2.5 7 0 2-2.5 1.5-5.5.5-8-2-2.5-5-2.5-7 0z" />
      <path d="M15.5 10c1 2.5 1.5 5.5-.5 8-2 2.5-5 2.5-7 0-2-2.5-1.5-5.5-.5-8 2-2.5 5-2.5 7 0z" />
      <path d="M12 10V4" />
      <path d="M12 4L8 2" />
      <path d="M12 4l4-2" />
    </svg>
  );
}
