"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { logout } from "@/lib/actions";
import type { Offer } from "@/lib/types";

export function Sidebar({ offers, archived }: { offers: Offer[]; archived: Offer[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  // fecha o drawer ao trocar de rota
  useEffect(() => { setOpen(false); }, [path]);

  const cls = (on: boolean) =>
    `block px-3 py-2.5 rounded-xl border transition ${
      on
        ? "bg-brand/15 text-txt border-brand/50 shadow-glow"
        : "text-mut hover:text-txt hover:bg-panel2/60 border-transparent"
    }`;

  const brand = (
    <div className="flex items-center gap-2 font-semibold">
      <span className="grid place-items-center w-7 h-7 rounded-lg bg-gradient-to-br from-brand to-brand2 text-white text-sm">₢</span>
      Controle DR
    </div>
  );

  const nav = (
    <nav className="p-2 space-y-1 flex-1 overflow-y-auto">
      <Link href="/" className={cls(path === "/")}>🧮 Consolidado Geral</Link>

      <div className="px-3 pt-4 pb-1 text-[11px] uppercase tracking-wider text-mut">Ofertas</div>
      {offers.map((o) => (
        <Link key={o.id} href={`/ofertas/${o.id}`} className={cls(path === `/ofertas/${o.id}`)}>
          <span className="truncate">{o.name}</span>
        </Link>
      ))}
      {!offers.length && <div className="px-3 py-1 text-xs text-mut/70">Nenhuma oferta ativa.</div>}
      <Link
        href="/nova-oferta"
        className={`mt-1 block px-3 py-2.5 rounded-xl border border-dashed border-line text-mut hover:text-txt hover:border-brand/60 transition ${
          path === "/nova-oferta" ? "text-txt border-brand/60" : ""
        }`}
      >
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
                className={`block px-3 py-2.5 rounded-xl border text-sm transition ${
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
  );

  const logoutBtn = (
    <form action={logout} className="p-2 border-t border-line">
      <button className="btn-ghost w-full text-sm">Sair</button>
    </form>
  );

  return (
    <>
      {/* Desktop: barra fixa */}
      <aside className="hidden md:flex w-60 shrink-0 border-r border-line bg-panel/50 backdrop-blur flex-col sticky top-0 h-screen">
        <div className="px-4 py-4 border-b border-line">{brand}</div>
        {nav}
        {logoutBtn}
      </aside>

      {/* Mobile: barra superior com menu */}
      <header className="md:hidden sticky top-0 z-30 flex items-center gap-3 px-4 h-14 border-b border-line bg-panel/85 backdrop-blur">
        <button
          onClick={() => setOpen(true)}
          aria-label="Abrir menu"
          className="grid place-items-center w-9 h-9 rounded-xl border border-line text-txt active:scale-95 transition"
        >
          <span className="text-lg leading-none">☰</span>
        </button>
        {brand}
      </header>

      {/* Mobile: drawer */}
      {open && (
        <div className="md:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-72 max-w-[85%] bg-panel border-r border-line flex flex-col shadow-2xl animate-[slideIn_.2s_ease-out]">
            <div className="px-4 py-4 border-b border-line flex items-center justify-between">
              {brand}
              <button
                onClick={() => setOpen(false)}
                aria-label="Fechar menu"
                className="grid place-items-center w-8 h-8 rounded-lg text-mut hover:text-txt"
              >
                ✕
              </button>
            </div>
            {nav}
            {logoutBtn}
          </aside>
        </div>
      )}
    </>
  );
}
