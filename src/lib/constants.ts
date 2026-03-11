import { accountMenuRoute, route, subscriptionPlan } from "./types";

export const NavRoutes: route[] = [
  {
    title: "How It Works",
    path: "/how-it-works",
  },
  {
    title: "Browse Music",
    path: "/discover/songs",
  },
  {
    title: "Pricing",
    path: "/#pricing",
  },
];

export const LoggedInNavRoutes: route[] = [
  {
    title: "For You",
    path: "",
  },
  {
    title: "Songs",
    path: "",
  },
  {
    title: "Playlists",
    path: "/playlists",
  },
];

export const FooterRoutes: route[] = [
  {
    title: "About Thematic",
    path: "/about-thematic",
  },
  {
    title: "How It Works",
    path: "/how-it-works",
  },
  {
    title: "Blog",
    path: "/blog",
  },
  {
    title: "Help Center",
    path: "/help",
  },
  {
    title: "Affiliate Program",
    path: "/thematic-affiliate-squad/",
  },
  {
    title: "Pricing",
    path: "/#pricing",
  },
];
export const SidebaRoutes: route[] = [
  {
    title: "Discover",
    path: "/discover",
  },
  {
    title: "Songs",
    path: "/discover/songs",
  },
  {
    title: "About Us",
    path: "/about-thematic",
  },
  {
    title: "Core Features",
    path: "/core-features",
  },
  {
    title: "Help Center",
    path: "/help",
  },
  {
    title: "How It Works",
    path: "/how-it-works",
  },
  {
    title: "Privacy and Terms",
    path: "/terms-of-use-privacy-policy/",
  },
  {
    title: "Contact Us",
    path: "/contact-us",
  },
];

export const SubscriptionPlans: subscriptionPlan[] = [
  {
    name: "Free",
    monthlyPrice: 0,
    annualPrice: 0,
    ctaLabel: "Current Plan",
    isCurrentPlan: true,
    features: [
      "Limited songs + SFX",
      "Limited downloads",
      "Safe YouTube + Socials",
      "2 Personal Playlists",
      "Access to our community Discord",
    ],
  },
  {
    name: "Premium",
    monthlyPrice: 8.99,
    annualPrice: 69.99,
    ctaLabel: "Get Started",
    isPopular: true,
    features: [
      "Access to all songs",
      "Unlimited Downloads",
      "Safe for YouTube, Socials + Podcasts",
      "Unlimited personal playlists",
      "100s of curated song collections",
      "Premium SFX + Creator Perks",
      "Premium access to our Discord",
    ],
  },
  {
    name: "Pro",
    monthlyPrice: 24.99,
    annualPrice: 239.99,
    ctaLabel: "Get Started",
    features: [
      "Everything in Premium",
      "Unlimited YouTube Channels",
      "High Quality + Instrumental Versions",
      "Early access to new song drops",
      "Invite team members",
      "Unlimited SFX + SFX Packs",
      "All Creators Perks + Discounts",
    ],
  },
];

export const AccountMenuRoutes: accountMenuRoute[] = [
  { title: "Licenses & Downloads", path: "", section: "primary" },
  { title: "My Playlists", path: "", section: "primary" },
  { title: "Trackfluencer", path: "", section: "primary" },
  { title: "Points", path: "", section: "primary" },
  { title: "View Profile", path: "", section: "primary" },
  { title: "Add Channel", path: "", section: "secondary" },
  { title: "Settings", path: "", section: "secondary" },
  { title: "Sign out", path: "", section: "secondary" },
];
