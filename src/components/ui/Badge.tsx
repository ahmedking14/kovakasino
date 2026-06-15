import type { Provider, Volatility } from "@/lib/types";

const providerLabels: Record<Provider, string> = {
  pragmatic: "Pragmatic",
  hacksaw: "Hacksaw",
};

const volatilityStyles: Record<Volatility, string> = {
  low: "text-emerald-700 bg-emerald-100 border-emerald-200",
  medium: "text-amber-700 bg-amber-100 border-amber-200",
  high: "text-orange-700 bg-orange-100 border-orange-200",
  extreme: "text-pink-700 bg-pink-100 border-pink-200",
};

export function Badge({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${className}`}
    >
      {children}
    </span>
  );
}

export function ProviderBadge({ provider }: { provider: Provider }) {
  return (
    <Badge
      className={
        provider === "pragmatic"
          ? "border-orange-200 bg-orange-50 text-orange-600"
          : "border-purple-200 bg-purple-50 text-purple-600"
      }
    >
      {providerLabels[provider]}
    </Badge>
  );
}

export function VolatilityBadge({ volatility }: { volatility: Volatility }) {
  return <Badge className={volatilityStyles[volatility]}>{volatility}</Badge>;
}

export function DemoBadge() {
  return (
    <Badge className="border-sky-200 bg-sky-100 text-sky-deep">Demo</Badge>
  );
}

export function LiveBadge() {
  return (
    <Badge className="border-lime-300 bg-lime-100 text-lime-700 gap-1">
      <span className="h-1.5 w-1.5 rounded-full bg-lime-500 animate-pulse-dot" />
      Live
    </Badge>
  );
}
