// This website's public address, and links into the Plan Fit Visualizer that
// say which website they came from. The tool reads ?src= (and ?from=, the page
// the visitor was on) so every lead email shows where the customer started.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://houseplansfree.com";
export const SITE_KEY = "houseplansfree"; // the ?src= value the Plan Fit Visualizer recognises
const TOOL_URL = process.env.NEXT_PUBLIC_TOOL_URL || "http://localhost:5173";

export const planPageUrl = (id) => `${SITE_URL}/plans/${encodeURIComponent(id)}`;

// toolUrl() → the tool's home; toolUrl({ plan: "00184", … }) → deep link.
export function toolUrl(params = {}) {
  const q = new URLSearchParams(params);
  q.set("src", SITE_KEY);
  return `${TOOL_URL}/?${q.toString()}`;
}

// Deep link that opens this plan in the Plan Fit Visualizer. The plan's data
// rides in the URL so the tool doesn't need to re-fetch it from Baserow, and
// "from" is this plan's page, which the lead email links back to.
export function planToolUrl(plan) {
  const q = { plan: plan.id };
  if (plan.lotImage) q.img = plan.lotImage;
  if (plan.width) q.w = String(plan.width);
  if (plan.depth) q.d = String(plan.depth);
  if (plan.sqft) q.sqft = String(plan.sqft);
  if (plan.displayName) q.name = plan.displayName;
  if (plan.jurisdiction) q.series = plan.jurisdiction;
  q.from = planPageUrl(plan.id);
  return toolUrl(q);
}
