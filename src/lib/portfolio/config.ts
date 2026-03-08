/**
 * Portfolio config — edit this file to customize your page.
 * No other code changes needed.
 */

export type ThemeId = "minimal" | "glass" | "gradient" | "mono" | "warm";

export type LinkItem = {
  title: string;
  url: string;
  icon?: string; // e.g. "Globe", "Github", "Twitter", "Youtube", "Mail", "MessageCircle", "Instagram", "Linkedin"
};

export type PortfolioConfig = {
  profile: {
    name: string;
    username?: string; // e.g. @handle
    bio: string;
    avatar: string; // path in public folder, e.g. "/avatar.png"
  };
  links: LinkItem[];
  theme: ThemeId;
  accentColor?: string; // optional hex, e.g. "#22c55e"
};

export const portfolioConfig: PortfolioConfig = {
  profile: {
    name: "Your Name",
    username: "@yourhandle",
    bio: "Creator · Builder · One link for everything.",
    avatar: "/avatar.svg", // Replace with /avatar.png (put your photo in public/) or any image URL
  },
  links: [
    { title: "Website", url: "https://example.com", icon: "Globe" },
    { title: "GitHub", url: "https://github.com", icon: "Github" },
    { title: "Twitter / X", url: "https://x.com", icon: "Twitter" },
    { title: "YouTube", url: "https://youtube.com", icon: "Youtube" },
    { title: "Discord", url: "https://discord.gg/example", icon: "MessageCircle" },
    { title: "Newsletter", url: "https://example.com/newsletter", icon: "Mail" },
  ],
  theme: "minimal",
  // accentColor: "#22c55e",
};
