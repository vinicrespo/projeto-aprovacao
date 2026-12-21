"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "./supabase";
import { checkCredentials, makeToken, COOKIE_NAME } from "./auth";

export async function login(formData: FormData) {
  const user = String(formData.get("user") || "");
  const pass = String(formData.get("pass") || "");
  if (!checkCredentials(user, pass)) {
    redirect("/login?e=1");
  }
  cookies().set(COOKIE_NAME, makeToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect("/");
}

export async function logout() {
  cookies().delete(COOKIE_NAME);
  redirect("/login");
}

export async function createOffer(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  if (!name) return;
  const status = String(formData.get("status") || "rodando");
  await db().from("offers").insert({ name, status, started_at: new Date().toISOString().slice(0, 10) });
  revalidatePath("/");
}

export async function deleteOffer(formData: FormData) {
  const id = String(formData.get("id"));
  if (!id) return;
  // apaga os lançamentos da oferta e depois a oferta
  await db().from("daily_entries").delete().eq("offer_id", id);
  await db().from("offers").delete().eq("id", id);
  revalidatePath("/");
  redirect("/");
}

export async function toggleOfferArchived(formData: FormData) {
  const id = String(formData.get("id"));
  const next = String(formData.get("next")) === "true";
  await db().from("offers").update({ archived: next }).eq("id", id);
  revalidatePath("/");
  revalidatePath(`/ofertas/${id}`);
}

export async function saveEntry(formData: FormData) {
  const offer_id = String(formData.get("offer_id"));
  const entry_date = String(formData.get("entry_date"));
  const spend = Number(formData.get("spend") || 0);
  const revenue = Number(formData.get("revenue") || 0);
  // upsert: one row per offer per day
  await db()
    .from("daily_entries")
    .upsert({ offer_id, entry_date, spend, revenue }, { onConflict: "offer_id,entry_date" });
  revalidatePath("/");
  revalidatePath(`/ofertas/${offer_id}`);
}

export async function deleteEntry(formData: FormData) {
  const id = String(formData.get("id"));
  const offer_id = String(formData.get("offer_id"));
  await db().from("daily_entries").delete().eq("id", id);
  revalidatePath("/");
  revalidatePath(`/ofertas/${offer_id}`);
}

export async function saveFixedExpense(formData: FormData) {
  const id = formData.get("id") ? String(formData.get("id")) : null;
  const name = String(formData.get("name") || "").trim();
  const amount = Number(formData.get("amount") || 0);
  const active = formData.get("active") === "on" || formData.get("active") === "true";
  if (id) {
    await db().from("fixed_expenses").update({ name, amount, active }).eq("id", id);
  } else if (name) {
    await db().from("fixed_expenses").insert({ name, amount, active: true });
  }
  revalidatePath("/despesas");
  revalidatePath("/");
}

export async function deleteFixedExpense(formData: FormData) {
  const id = String(formData.get("id"));
  await db().from("fixed_expenses").delete().eq("id", id);
  revalidatePath("/despesas");
  revalidatePath("/");
}

export async function saveGoal(formData: FormData) {
  const month = String(formData.get("month")); // YYYY-MM
  const profit_target = Number(formData.get("profit_target") || 0);
  await db()
    .from("goals")
    .upsert({ month: `${month}-01`, profit_target }, { onConflict: "month" });
  revalidatePath("/");
}

export async function saveRecurring(formData: FormData) {
  const month = String(formData.get("month")); // YYYY-MM
  const amount = Number(formData.get("amount") || 0);
  await db()
    .from("recurring_revenue")
    .upsert({ month: `${month}-01`, amount }, { onConflict: "month" });
  revalidatePath("/");
}

export async function createOfferAndOpen(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  if (!name) redirect("/nova-oferta?e=1");
  const status = String(formData.get("status") || "rodando");
  const { data } = await db()
    .from("offers")
    .insert({ name, status, started_at: new Date().toISOString().slice(0, 10) })
    .select("id")
    .single();
  revalidatePath("/");
  redirect(data ? `/ofertas/${(data as { id: string }).id}` : "/");
}

export async function toggleFixedExpense(formData: FormData) {
  const id = String(formData.get("id"));
  const next = String(formData.get("next")) === "true";
  await db().from("fixed_expenses").update({ active: next }).eq("id", id);
  revalidatePath("/despesas");
  revalidatePath("/");
}

export async function savePayment(formData: FormData) {
  const paid_date = String(formData.get("paid_date"));
  const amount = Number(formData.get("amount") || 0);
  const source = String(formData.get("source") || "Inter");
  const note = String(formData.get("note") || "") || null;
  await db().from("invoice_payments").insert({ paid_date, amount, source, note });
  revalidatePath("/fatura");
}

export async function deletePayment(formData: FormData) {
  const id = String(formData.get("id"));
  await db().from("invoice_payments").delete().eq("id", id);
  revalidatePath("/fatura");
}

export async function saveCardLimit(formData: FormData) {
  const num = Number(formData.get("num") || 0);
  await db().from("app_settings").upsert({ key: "card_limit", num }, { onConflict: "key" });
  revalidatePath("/fatura");
}

async function upsertExpenseMonth(expense_id: string, month: string, patch: Record<string, unknown>) {
  const client = db();
  const { data } = await client
    .from("fixed_expense_months")
    .select("id")
    .eq("expense_id", expense_id)
    .eq("month", `${month}-01`)
    .maybeSingle();
  if (data) {
    await client.from("fixed_expense_months").update(patch).eq("id", (data as { id: string }).id);
  } else {
    await client.from("fixed_expense_months").insert({ expense_id, month: `${month}-01`, ...patch });
  }
}

export async function toggleExpenseMonth(formData: FormData) {
  const id = String(formData.get("id"));
  const month = String(formData.get("month"));
  const next = String(formData.get("next")) === "true";
  await upsertExpenseMonth(id, month, { active: next });
  revalidatePath("/despesas");
  revalidatePath("/");
}

export async function saveExpenseRow(formData: FormData) {
  const id = String(formData.get("id"));
  const month = String(formData.get("month"));
  const name = String(formData.get("name") || "").trim();
  const amount = Number(formData.get("amount") || 0);
  // nome é global (catálogo); valor é por mês
  if (name) await db().from("fixed_expenses").update({ name }).eq("id", id);
  await upsertExpenseMonth(id, month, { amount });
  revalidatePath("/despesas");
  revalidatePath("/");
}

export async function setSelectedMonth(formData: FormData) {
  const m = String(formData.get("m") || "");
  const path = String(formData.get("path") || "/");
  if (m) {
    await db().from("app_settings").upsert({ key: "sel_month", txt: m, num: 0 }, { onConflict: "key" });
  }
  revalidatePath("/");
  revalidatePath("/despesas");
  redirect(m ? `${path}?m=${m}` : path);
}

// Salva o mês selecionado sem redirecionar — a navegação é feita no cliente.
export async function saveSelectedMonth(m: string) {
  if (!m) return;
  await db().from("app_settings").upsert({ key: "sel_month", txt: m, num: 0 }, { onConflict: "key" });
}

export async function saveVariableExpense(formData: FormData) {
  const month = String(formData.get("month"));
  const description = String(formData.get("description") || "").trim();
  const amount = Number(formData.get("amount") || 0);
  const spent_date = String(formData.get("spent_date") || "") || null;
  if (!description) return;
  await db().from("variable_expenses").insert({ month: `${month}-01`, description, amount, spent_date });
  revalidatePath("/despesas");
  revalidatePath("/");
}

export async function deleteVariableExpense(formData: FormData) {
  const id = String(formData.get("id"));
  await db().from("variable_expenses").delete().eq("id", id);
  revalidatePath("/despesas");
  revalidatePath("/");
}
