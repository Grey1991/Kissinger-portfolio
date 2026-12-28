import { CASE_PRESENTATIONS } from "./case-study-presentation";

// Cover photography (Unsplash License)
// SurfGuard — Paul Orford, https://unsplash.com/photos/U3c_dgEQWGc
// HubX — Tech Daily, https://unsplash.com/photos/ztYmIQecyH4

// Three animated sheets per folder, with an optional foreground cover.
const previews = [
  ["slshub", "Member portal", "/studio/sls-checkin-screen.webp", "/studio/sls-patrols-screen.webp", "/studio/sls-awards-screen.webp", "/studio/sls-login-dashboard-angled.webp"],
  ["surfguard", "Member administration", "/surfguard/SG Mobile screenshot.png", "/surfguard/Prototype - Add Member Form.png", "/surfguard/Member Search and Quick View.png", "/studio/surfguard-flag.webp"],
  ["memberjoin", "Club registration & renewal", "/member join slsa/Complete Payment.png", "/member join slsa/Choose fees and add on services (summary).png", "/member join slsa/Logic Flow Step 1. Choose the type of membership.png", "/studio/memberjoin-angled.webp"],
  ["hubx", "Brokerage risk management", "/hubx/MetaTrader 5 after.png", "/studio/hubx-symbols-screen.webp", "/studio/hubx-trade-settings-screen.webp", "/hubx/hubx-trading-desk.webp"],
  ["courtcanva", "Sports court designer", "/studio/courtcanva-v2-templates.webp", "/studio/courtcanva-landing-viewport.webp", "/studio/courtcanva-v2-editor.webp", "/studio/courtcanva-v2-studio.webp"],
];

export const featured = previews.map(([id, productType, back, mid, front, cover]) => ({
  id, productType, cover, sheets: { back, mid, front },
}));

export const moreWork = [
  { id: "surfcom", cover: "/studio/surfcom-dispatch.webp" },
  { id: "nootee", cover: "/studio/nootee-brand.webp" },
  { id: "jrfood", cover: "/studio/jrfood-blush.webp" },
].map(project => ({ ...project, productType: CASE_PRESENTATIONS[project.id].category }));

const homeProjects = [...featured, ...moreWork];

export function nextHomeProject(currentId) {
  const index = homeProjects.findIndex(project => project.id === currentId);
  return index < 0 ? undefined : homeProjects[(index + 1) % homeProjects.length];
}
