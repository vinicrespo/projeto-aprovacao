"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

// Barra fina no topo que aparece no instante do clique num link interno
// e completa quando a nova rota termina de carregar. Dá retorno imediato
// para o clique não parecer "travado".
export function RouteProgress() {
  const pathname = usePathname();
  const search = useSearchParams();
  const [width, setWidth] = useState(0);
  const [visible, setVisible] = useState(false);
  const tick = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const stop = () => { if (tick.current) clearInterval(tick.current); tick.current = null; };
    const start = () => {
      setVisible(true);
      setWidth(10);
      stop();
      tick.current = setInterval(() => {
        setWidth((w) => (w < 90 ? w + Math.max(0.4, (90 - w) * 0.07) : w));
      }, 120);
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement)?.closest?.("a") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || a.target === "_blank") return;
      try {
        const url = new URL(a.href);
        if (url.origin !== location.origin) return;
        if (url.pathname === location.pathname && url.search === location.search) return;
      } catch { return; }
      start();
    };
    document.addEventListener("click", onClick, true);
    return () => { document.removeEventListener("click", onClick, true); stop(); };
  }, []);

  // rota mudou -> completa e some
  useEffect(() => {
    if (tick.current) clearInterval(tick.current);
    setWidth(100);
    const t = setTimeout(() => { setVisible(false); setWidth(0); }, 240);
    return () => clearTimeout(t);
  }, [pathname, search]);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] pointer-events-none"
      style={{ opacity: visible ? 1 : 0, transition: "opacity .25s" }}
    >
      <div
        className="h-full bg-gradient-to-r from-brand to-brand2 shadow-glow"
        style={{ width: `${width}%`, transition: "width .2s ease" }}
      />
    </div>
  );
}
