import { portfolioConfig } from "@/lib/portfolio/config";
import { PortfolioLink } from "@/components/portfolio/PortfolioLink";
import { cn } from "@/lib/cn";

export const metadata = {
  title: "Portfolio",
  description:
    portfolioConfig.profile.bio ||
    `${portfolioConfig.profile.name} — links and portfolio`,
};

export default function Home() {
  const { profile, links, theme, accentColor } = portfolioConfig;

  return (
    <div
      className={cn(
        "min-h-screen",
        theme === "minimal" &&
          "bg-[#050708] bg-[radial-gradient(1200px_800px_at_50%_0%,rgba(255,255,255,0.06),transparent_50%)]",
        theme === "glass" &&
          "bg-[#0a0a0f] bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(120,80,255,0.12),transparent)]",
        theme === "gradient" &&
          "bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950",
        theme === "mono" && "bg-neutral-950",
        theme === "warm" &&
          "bg-[#0c0a09] bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(251,191,36,0.15),transparent)]"
      )}
    >
      <div className="mx-auto flex min-h-screen max-w-lg flex-col px-5 py-12 sm:py-16">
        {/* Profile */}
        <header className="flex flex-col items-center text-center">
          <div className="relative">
            <div
              className={cn(
                "absolute -inset-4 rounded-full opacity-60 blur-2xl",
                theme === "minimal" && "bg-white/10",
                theme === "glass" && "bg-violet-500/20",
                theme === "gradient" && "bg-cyan-500/15",
                theme === "mono" && "bg-white/20",
                theme === "warm" && "bg-amber-500/20"
              )}
              style={accentColor ? { background: `${accentColor}30` } : undefined}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.avatar}
              alt={profile.name}
              width={96}
              height={96}
              className="relative h-24 w-24 rounded-full border-2 border-white/10 object-cover shadow-xl"
              style={
                accentColor
                  ? {
                      borderColor: `${accentColor}40`,
                      boxShadow: `0 0 40px ${accentColor}20`,
                    }
                  : undefined
              }
            />
          </div>
          <h1 className="mt-5 text-2xl font-semibold tracking-tight text-white">
            {profile.name}
          </h1>
          {profile.username && (
            <p
              className="mt-1 text-sm opacity-70"
              style={accentColor ? { color: accentColor } : undefined}
            >
              {profile.username}
            </p>
          )}
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
            {profile.bio}
          </p>
        </header>

        {/* Links */}
        <nav className="mt-10 flex w-full flex-col gap-3" aria-label="Links">
          {links.map((item) => (
            <PortfolioLink
              key={item.url + item.title}
              item={item}
              theme={theme}
              accentColor={accentColor}
            />
          ))}
        </nav>

        <footer className="mt-auto pt-12 text-center">
          <p className="text-xs text-white/40">
            One link for everything
          </p>
        </footer>
      </div>
    </div>
  );
}
