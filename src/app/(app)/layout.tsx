import { Sidebar } from "@/components/Sidebar";
import { getOffers } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const offers = await getOffers();
  return (
    <div className="min-h-screen flex">
      <Sidebar offers={offers} />
      <main className="flex-1 min-w-0 page-in">{children}</main>
    </div>
  );
}
