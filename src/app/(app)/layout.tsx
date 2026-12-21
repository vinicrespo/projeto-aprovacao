import { Sidebar } from "@/components/Sidebar";
import { getOffers, getArchivedOffers } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const [offers, archived] = await Promise.all([getOffers(), getArchivedOffers()]);
  return (
    <div className="min-h-screen flex">
      <Sidebar offers={offers} archived={archived} />
      <main className="flex-1 min-w-0 page-in">{children}</main>
    </div>
  );
}
