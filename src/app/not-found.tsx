import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <Logo size="lg" className="mb-6" />
      <p className="font-display text-8xl font-black text-neon/20">404</p>
      <h1 className="mt-2 font-display text-2xl font-black uppercase">Not Found</h1>
      <Link
        href="/lobby"
        className="btn-cta rounded-xl px-6 py-3 text-sm uppercase"
      >
        Back to Lobby
      </Link>
    </div>
  );
}
