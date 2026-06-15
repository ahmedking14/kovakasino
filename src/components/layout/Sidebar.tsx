"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { routes, youNav, trendingNav, casinoNav, toolsNav, communityNav } from "@/data/navigation";

function isActive(pathname: string, href: string) {
  const base = href.split("?")[0];
  return pathname === base || pathname.startsWith(`${base}/`);
}

function NavBlock({
  title,
  items,
  pathname,
}: {
  title: string;
  items: { label: string; href: string; icon: string }[];
  pathname: string;
}) {
  return (
    <div className="mb-5">
      <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-brand-orange">
        {title}
      </p>
      <ul className="space-y-0.5 px-2">
        {items.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-brand-orange/10 text-brand-orange"
                    : "text-muted hover:bg-surface-hover hover:text-foreground"
                }`}
              >
                <span className="text-base opacity-80">{item.icon}</span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { setChatExpanded, sidebarSearch, setSidebarSearch } = useApp();

  return (
    <aside className="hidden w-[200px] shrink-0 flex-col border-r border-border bg-[#0a0e17] lg:flex xl:w-[210px]">
      <nav className="flex-1 overflow-y-auto py-4 scrollbar-thin">
        <NavBlock title="You" items={youNav} pathname={pathname} />
        <NavBlock title="Trending" items={trendingNav} pathname={pathname} />
        <NavBlock title="Casino" items={casinoNav} pathname={pathname} />
        <NavBlock title="Tools" items={toolsNav} pathname={pathname} />
        <NavBlock title="Community" items={communityNav} pathname={pathname} />
      </nav>

      <div className="border-t border-border p-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            router.push(`${routes.lobby}?search=${encodeURIComponent(sidebarSearch)}`);
          }}
        >
          <input
            value={sidebarSearch}
            onChange={(e) => setSidebarSearch(e.target.value)}
            placeholder="Search games..."
            className="mb-2 w-full rounded-lg border border-border bg-surface-card px-3 py-2 text-xs outline-none focus:border-brand-orange/40"
          />
        </form>
        <div className="grid grid-cols-2 gap-2">
          <Link
            href={routes.tracker}
            className="flex items-center justify-center gap-1 rounded-lg border border-border bg-surface-card py-2 text-[10px] font-bold uppercase text-muted hover:text-brand-orange"
          >
            ⚙ Tools
          </Link>
          <button
            onClick={() => setChatExpanded(true)}
            className="flex items-center justify-center gap-1 rounded-lg border border-border bg-surface-card py-2 text-[10px] font-bold uppercase text-muted hover:text-brand-green"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
            Chat
          </button>
        </div>
      </div>
    </aside>
  );
}
