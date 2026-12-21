"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/lib/actions";
import type { Offer } from "@/lib/types";

export function Sidebar({ offers, archived }: { offers: Offer[]; archived: Offer[] }) {
  const path = usePathname();
  const cls = (on: boolean) =>
    `block px-3 py-2 rounded-xl border transition ${
      on
        ? "bg-brand/15 text-txt border-brand/50 shadow-glow"
        : "text-mut hover:text-txt hover:bg-panel2/60 border-transparent"
    }`;

  return (
    <aside className="w-60 shrink-0 border-r border-line bg-panel/50 backdrop-blur flex flex-col sticky top-0 h-screen">
      <div className="px-4 py-4 font-semibold border-b border-line flex items-center gap-2">
        <span className="grid place-items-center w-7 h-7 rounded-lg bg-gradient-to-br from-brand to-brand2 text-white text-sm">₢</span>
        Controle DR
      </div>
      <nav className="p-2 space-y-1 flex-1 overflow-y-auto">
        <Link href="/" className={cls(path === "/")}>🧮 Consolidado Geral</Link>

        <div className="px-3 pt-4 pb-1 text-[11px] uppercase tracking-wider text-mut">Ofertas</div>
        {offers.map((o) => (
          <Link key={o.id} href={`/ofertas/${o.id}`} className={cls(path === `/ofertas/${o.id}`)}>
            <span className="truncate">{o.name}</span>
          </Link>
        ))}
        {!offers.length && <div className="px-3 py-1 text-xs text-mut/70">Nenhuma oferta ativa.</div>}
        <Link href="/nova-oferta" className={`mt-1 block px-3 py-2 rounded-xl border border-dashed border-line text-mut hover:text-txt hover:border-brand/60 transition ${path === "/nova-oferta" ? "text-txt border-brand/60" : ""}`}>
          + Nova oferta
        </Link>

        {archived.length > 0 && (
          <details className="pt-3 group">
            <summary className="px-3 py-1 text-[11px] uppercase tracking-wider text-mut cursor-pointer select-none list-none flex items-center gap-1 hover:text-txt">
              <span className="transition group-open:rotate-90">▸</span>
              Arquivadas ({archived.length})
            </summary>
            <div className="mt-1 space-y-1">
              {archived.map((o) => (
                <Link
                  key={o.id}
                  href={`/ofertas/${o.id}`}
                  className={`block px-3 py-2 rounded-xl border text-sm transition ${
                    path === `/ofertas/${o.id}`
                      ? "bg-brand/10 text-txt border-brand/40"
                      : "text-mut/70 hover:text-txt hover:bg-panel2/50 border-transparent"
                  }`}
                >
                  <span className="truncate">{o.name}</span>
                </Link>
              ))}
            </div>
          </details>
        )}

        <div className="pt-4 space-y-1">
          <Link href="/fatura" className={cls(path === "/fatura")}>🏦 Fatura (cartão)</Link>
          <Link href="/despesas" className={cls(path === "/despesas")}>💳 Despesas</Link>
        </div>
      </nav>
      <form action={logout} className="p-2 border-t border-line">
        <button className="btn-ghost w-full text-sm">Sair</button>
      </form>
    </aside>
  );
}
