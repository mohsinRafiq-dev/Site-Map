"use client";

import Script from "next/script";
import { SITE_KEY } from "@/lib/site";

// The animated FrameUpNow tool banners (the same ones on frameupnow.com plan
// pages). The drawing, animation and styles come from one shared file hosted on
// the fun-banners Netlify site, so a change there updates every website at once.
//   tool: "fit" (green, Plan Fit Visualizer) | "cost" (blue, estimator)
//   href: where the banner goes; "#id" scrolls to that section of this page
//   newTab: open the link in a new tab (default: only for outside links)
// data-site gives the green "fit" banner this website's look: its colors, its
// name and its heading font (the light card from the concept the client
// approved). The estimate banner keeps the original blue FrameUpNow look.
// The parent should give this a key (e.g. the plan id) so moving to another
// plan builds a fresh banner with that plan's link.
const KIT = "https://fun-banners.netlify.app/fun-banners.js";

export default function FunBanner({ tool, href, newTab, maxWidth, className = "" }) {
  const blank = newTab ?? !href.startsWith("#");
  return (
    <>
      <div
        className={`fun-banner ${className}`}
        data-tool={tool}
        data-site={tool === "fit" ? SITE_KEY : undefined}
        style={tool === "fit" ? { "--sister": "var(--font-display-src), system-ui, sans-serif" } : undefined}
        data-href={href}
        data-blank={blank ? "true" : "false"}
        data-max={maxWidth ? String(maxWidth) : undefined}
      />
      {/* Loads the kit once for the whole site; onReady runs on every mount, so
          banners added by moving between pages get drawn too. */}
      <Script src={KIT} strategy="afterInteractive" onReady={() => window.FUNBanners?.render()} />
    </>
  );
}
