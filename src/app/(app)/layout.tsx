import { Suspense } from "react";
import { Sidebar } from "@/components/Sidebar";
import { RouteProgress } from "@/components/RouteProgress";
import { getOffers, getArchivedOffers } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const [offers, archived] = await Promise.all([getOffers(), getArchivedOffers()]);
  return (
    <div className="min-h-screen md:flex">
      <Suspense fallback={null}>
        <RouteProgress />
      </Suspense>
      <Sidebar offers={offers} archived={archived} />
      <main className="flex-1 min-w-0 page-in">{children}</main>
    </div>
  );
}
