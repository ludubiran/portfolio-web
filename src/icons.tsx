import type { SVGProps } from "react";

const PATHS: Record<string, string> = {
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  db: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
  code: "M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14",
  grad: "M2 9l10-5 10 5-10 5zM6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5",
  target: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 17a5 5 0 100-10 5 5 0 000 10zM12 13a1 1 0 100-2 1 1 0 000 2z",
  rocket: "M5 15c-1 1-1.5 4-1.5 4s3-.5 4-1.5M9 12l3 3M14 4c3-1 6-1 6-1s0 3-1 6l-6 6-5-5zM9.5 9.5L7 9l-3 3 4 1M14.5 14.5L15 17l-3 3-1-4",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  linkedin: "M4 4h4v16H4zM6 2.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM10 9h4v2c.7-1.3 2-2.3 4-2.3 3.3 0 4 2.2 4 5V20h-4v-5.5c0-1.4-.4-2.3-1.7-2.3s-2.3.9-2.3 2.4V20h-4z",
  github: "M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 015 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0012 2z",
  globe: "M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  link: "M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1",
  download: "M12 3v12M7 11l5 5 5-5M4 20h16",
  arrow: "M5 12h14M13 6l6 6-6 6",
  back: "M19 12H5M11 6l-6 6 6 6",
  up: "M12 19V5M6 11l6-6 6 6",
  close: "M6 6l12 12M18 6L6 18",
  menu: "M4 7h16M4 12h16M4 17h16",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  zoom: "M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5M11 8v6M8 11h6",
  pin: "M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  check: "M5 12l4.5 4.5L19 7",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
  palette: "M12 3a9 9 0 100 18c1.4 0 2-.9 2-1.8 0-1-.8-1.4-.8-2.3 0-1 .8-1.6 1.8-1.6H17a4 4 0 004-4c0-4.4-4-8.3-9-8.3zM7.5 11.5h.01M10 7.5h.01M14.5 7.5h.01",
  image: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M8.5 9.5h.01",
  layers: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5",
};

export function Icon({ name, size = 20, ...rest }: { name: string; size?: number } & SVGProps<SVGSVGElement>) {
  const d = PATHS[name] ?? PATHS.link;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={name === "linkedin" || name === "github" ? 0 : 1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...rest}>
      <path d={d} fill={name === "linkedin" || name === "github" ? "currentColor" : "none"} />
    </svg>
  );
}
