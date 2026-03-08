"use client";

import Link from "next/link";
import {
  Globe,
  Github,
  Twitter,
  Youtube,
  MessageCircle,
  Mail,
  Instagram,
  Linkedin,
  ExternalLink,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";
import type { LinkItem } from "@/lib/portfolio/config";

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Github,
  Twitter,
  Youtube,
  MessageCircle,
  Mail,
  Instagram,
  Linkedin,
};

export function PortfolioLink({
  item,
  theme,
  accentColor,
}: {
  item: LinkItem;
  theme: string;
  accentColor?: string;
}) {
  const Icon = item.icon ? iconMap[item.icon] : ExternalLink;

  return (
    <Link
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group flex w-full items-center justify-between gap-3 rounded-xl px-5 py-4 text-left font-medium transition-all duration-200",
        theme === "minimal" &&
          "border border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10",
        theme === "glass" &&
          "border border-white/15 bg-white/10 backdrop-blur-md hover:bg-white/20 hover:border-white/25",
        theme === "gradient" &&
          "bg-gradient-to-r from-white/10 to-white/5 border border-white/10 hover:from-white/20 hover:to-white/10",
        theme === "mono" && "bg-white text-black hover:bg-white/90",
        theme === "warm" &&
          "border border-amber-500/20 bg-amber-500/10 hover:bg-amber-500/20 hover:border-amber-500/30"
      )}
      style={
        accentColor && theme === "minimal"
          ? {
              borderColor: `${accentColor}40`,
              boxShadow: `0 0 0 1px ${accentColor}15`,
            }
          : undefined
      }
    >
      <span className="flex items-center gap-3">
        {Icon && (
          <Icon
            className="h-5 w-5 shrink-0 opacity-70 group-hover:opacity-100"
            style={accentColor ? { color: accentColor } : undefined}
          />
        )}
        <span className={theme === "mono" ? "text-black" : "text-white"}>
          {item.title}
        </span>
      </span>
      <ExternalLink
        className={cn(
          "h-4 w-4 shrink-0 opacity-50 transition group-hover:opacity-100",
          theme === "mono" ? "text-black" : "text-white"
        )}
      />
    </Link>
  );
}
