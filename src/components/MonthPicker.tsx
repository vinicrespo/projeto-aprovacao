"use client";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { saveSelectedMonth } from "@/lib/actions";

export function MonthPicker({ month, path }: { month: string; path: string }) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  return (
    <input
      type="month"
      defaultValue={month}
      aria-label="Mês"
      className="input !w-44"
      onChange={(e) => {
        const m = e.target.value;
        if (!m) return;
        router.push(`${path}?m=${m}`); // navega na hora (mostra skeleton)
        startTransition(() => {
          void saveSelectedMonth(m); // salva no banco em segundo plano
        });
      }}
    />
  );
}
