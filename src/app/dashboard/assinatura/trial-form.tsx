"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { withSiteBasePath } from "@/lib/site-paths.mjs";

const errors: Record<number, string> = {
  400: "Confira o DDD e os nove dígitos do celular brasileiro.",
  401: "Sua sessão expirou. Entre novamente com o Google.",
  403: "Entre com o Google para confirmar o celular.",
  409: "Teste indisponível para esta conta ou celular. Se já ativou, entre com a conta original.",
  410: "Código vencido ou limite de tentativas atingido. Peça um novo SMS.",
  422: "Código incorreto ou vencido. Confira o SMS.",
  429: "Aguarde um minuto entre envios. Se atingiu o limite diário, tente amanhã.",
};

export function TrialForm() {
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const code = new FormData(event.currentTarget).get("code");
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(withSiteBasePath("/api/launch-trial"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sent ? { phone, code } : { phone }),
      });
      if (response.status === 204) {
        if (sent) window.location.assign(withSiteBasePath("/dashboard"));
        else setSent(true);
      } else {
        setMessage(errors[response.status] ?? "Não foi possível verificar o celular. Tente mais tarde.");
      }
    } catch {
      setMessage("Falha de conexão. Confira sua internet e tente de novo.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="mb-8 border-b border-[var(--border)] pb-8 text-[var(--text-primary)]">
      <h2 className="font-serif text-4xl">Ative seu mês grátis</h2>
      <p className="mt-3 max-w-xl leading-7">Você já entrou com o Google. Confirme seu celular brasileiro por SMS para começar. Um teste por conta e número, sem cartão nem renovação automática.</p>
      <form method="post" onSubmit={submit} className="mt-5 max-w-lg space-y-4">
        <label className="block font-semibold">Celular com DDD
          <input type="tel" autoComplete="tel" required maxLength={25} readOnly={sent || busy}
            placeholder="(11) 9XXXX-XXXX" value={phone} onChange={e => setPhone(e.target.value)}
            className="mt-2 block w-full rounded-md border border-[var(--border)] bg-[var(--bg-card)] p-3" />
        </label>
        {sent && <label className="block font-semibold">Código de seis dígitos enviado por SMS
          <input name="code" autoComplete="one-time-code" inputMode="numeric" required pattern="[0-9]{6}" maxLength={6}
            className="mt-2 block w-full rounded-md border border-[var(--border)] bg-[var(--bg-card)] p-3" />
        </label>}
        <p className="text-sm"><Link href="/privacidade#degustacao" className="underline">Como usamos seu celular</Link></p>
        <p role="status">{message}</p>
        <button disabled={busy} className="min-h-12 rounded-md bg-[var(--text-primary)] px-5 font-bold text-[var(--bg-primary)] disabled:opacity-60">
          {busy ? "Aguarde…" : sent ? "Confirmar e começar" : "Enviar código por SMS"}
        </button>
        {sent && <button type="button" disabled={busy} className="block min-h-11 underline"
          onClick={() => { setSent(false); setMessage(""); }}>Alterar número ou pedir novo SMS</button>}
      </form>
    </section>
  );
}
