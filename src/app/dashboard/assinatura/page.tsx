import { TrialForm } from "./trial-form";
import { launchConfig } from "@/lib/launch-config";
import Link from "next/link";
import { Check, CreditCard, RefreshCw, ShieldCheck, Sparkles, WalletCards } from "lucide-react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { UserEntitlement } from "@/types/database";
import { LAUNCH_MONTHLY_PRICE_LABEL } from "@/lib/payments/launch-price";
import { withSiteBasePath } from "@/lib/site-paths.mjs";
import { PaymentSubmitButton } from "./payment-submit-button";
import { CancelSubscriptionButton } from "./cancel-subscription-button";
import { DashboardPageHero } from "@/components/dashboard/dashboard-page-hero";
import { DashboardBackLink } from "@/components/navigation/dashboard-back-link";

export default async function SubscriptionPage({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  const { checkout } = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const [accessResult, entitlementResult] = await Promise.all([
    supabase.rpc("has_active_content_access"),
    supabase
      .from("user_entitlements")
      .select("provider, provider_subscription_id, status, access_until")
      .eq("user_id", user.id)
      .maybeSingle(),
  ]);

  if (accessResult.error || entitlementResult.error) {
    throw new Error("Não foi possível consultar o estado da assinatura.");
  }

  const hasContentAccess = accessResult.data === true;
  const entitlement = entitlementResult.data as Pick<
    UserEntitlement,
    "provider" | "provider_subscription_id" | "status" | "access_until"
  > | null;
  const isAdmin = user.app_metadata?.role === "admin";
  const trialEnabled = Boolean(launchConfig());
  const trial = !isAdmin && (trialEnabled || hasContentAccess)
    ? await supabase.rpc("launch_trial_end")
    : null;
  const end = typeof trial?.data?.ends_at === "string" ? new Date(trial.data.ends_at) : null;
  if (hasContentAccess && end && trial?.data?.active && !trial.data.paid) {
    return (
      <main className="mx-auto w-full max-w-3xl px-6 py-10">
        <DashboardBackLink />
        <h1 className="mt-8 font-serif text-4xl">Seu mês grátis está ativo</h1>
        <p className="my-5 leading-7">Estude até {end.toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "long", timeStyle: "short" })} (horário de Brasília). O acesso termina sozinho, sem cobrança.</p>
        <Link href="/dashboard" className="inline-flex min-h-11 items-center font-bold underline">Continuar estudando</Link>
      </main>
    );
  }
  const mercadoPagoEnabled = Boolean(
    process.env.MERCADO_PAGO_ACCESS_TOKEN &&
    process.env.MERCADO_PAGO_WEBHOOK_SECRET &&
    (process.env.MERCADO_PAGO_ENVIRONMENT === "production" || (
      process.env.MERCADO_PAGO_ENVIRONMENT === "test" &&
      process.env.MERCADO_PAGO_TEST_PAYER_EMAIL
    )) &&
    process.env.PAYMENTS_APP_URL
  );
  const payPalEnabled = Boolean(
    process.env.PAYPAL_CLIENT_ID &&
    process.env.PAYPAL_CLIENT_SECRET &&
    process.env.PAYPAL_PLAN_ID &&
    process.env.PAYPAL_WEBHOOK_ID &&
    (process.env.PAYPAL_ENVIRONMENT === "sandbox" || process.env.PAYPAL_ENVIRONMENT === "live") &&
    process.env.PAYMENTS_APP_URL
  );
  const checkoutMessage = ({
    retorno: "Recebemos seu retorno do provedor. O acesso será liberado após a confirmação segura do pagamento.",
    cancelado: "O checkout foi cancelado e nenhuma assinatura foi ativada.",
    erro: "Não foi possível iniciar o checkout. Tente novamente ou contate o suporte.",
    "mp-dados": "O Mercado Pago recusou os dados desta tentativa. No ambiente de testes, utilize uma conta compradora e um cartão de teste.",
    "mp-credenciais": "O Mercado Pago recusou a credencial configurada. A equipe técnica precisa conferir o Access Token deste ambiente.",
    "mp-indisponivel": "O Mercado Pago está temporariamente indisponível. Aguarde alguns instantes e tente novamente.",
    "paypal-dados": "O PayPal recusou os dados desta tentativa de assinatura.",
    "paypal-credenciais": "O PayPal recusou as credenciais configuradas para este ambiente.",
    "paypal-indisponivel": "O PayPal está temporariamente indisponível. Aguarde alguns instantes e tente novamente.",
    "ja-ativo": "Esta conta já possui uma assinatura ativa.",
    "cancelamento-concluido": "A renovação foi cancelada. O acesso já pago permanece disponível até a data indicada abaixo.",
    "cancelamento-confirmacao": "Marque a confirmação antes de cancelar a renovação.",
    "cancelamento-indisponivel": "Não foi encontrada uma assinatura cancelável nesta conta.",
    "cancelamento-erro": "O provedor não confirmou o cancelamento. Nenhum estado local foi alterado; tente novamente ou abra uma solicitação de suporte.",
  } as Record<string, string>)[checkout ?? ""];
  const planName = isAdmin
    ? "Acesso administrativo"
    : entitlement?.status === "canceled" && hasContentAccess
      ? "Renovação cancelada"
    : hasContentAccess && entitlement?.status === "trialing"
      ? "Período de teste"
      : hasContentAccess
        ? "Assinatura ativa"
        : "Sem assinatura ativa";
  const providerName = entitlement?.provider
    ? entitlement.provider.replaceAll("_", " ")
    : null;
  const formattedAccessUntil = entitlement?.access_until
    ? new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "America/Sao_Paulo" }).format(new Date(entitlement.access_until))
    : null;
  const canCancel = Boolean(
    entitlement?.provider_subscription_id
    && ["mercado_pago", "paypal"].includes(entitlement.provider)
    && !["canceled", "expired"].includes(entitlement.status),
  );

  const accountName =
    (typeof user.user_metadata?.full_name === "string" && user.user_metadata.full_name.trim()) ||
    (typeof user.user_metadata?.name === "string" && user.user_metadata.name.trim()) ||
    user.email ||
    "Sua conta";

  if (!hasContentAccess && !isAdmin) {
    const benefits = [
      ["Resumos jurídicos estruturados", "Conteúdo organizado para revisar com clareza e ganhar tempo."],
      ["Flashcards, mnemônicos e mapas", "Ferramentas ativas para fixar os pontos mais cobrados."],
      ["Notas e marca-texto pessoais", "Registre seus comentários e destaque o que precisa revisar."],
      ["Progresso sincronizado", "Continue seus estudos do ponto em que parou em qualquer dispositivo."],
    ];

    return (
      <main className="min-h-screen bg-[var(--bg-primary)] px-4 py-6 sm:px-6 md:px-10 md:py-10">
        <div className="mx-auto max-w-5xl">
          {trialEnabled && trial && !trial.error && !end &&
            entitlement?.status !== "pending" && entitlement?.status !== "past_due" && <TrialForm />}
          {end && trial?.data?.active === false && (
            <p className="mb-6 text-lg">Seu mês grátis terminou. Para continuar estudando, escolha uma forma de pagamento.</p>
          )}
          <header className="relative overflow-hidden rounded-3xl border border-[var(--accent)] bg-gradient-to-br from-[var(--accent-soft)] via-[var(--bg-card)] to-[var(--bg-card)] p-6 shadow-xl sm:p-10">
            <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[var(--accent-soft)] blur-3xl" />
            <div className="relative grid items-center gap-8 md:grid-cols-[1fr_19rem]">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-white">
                  <Sparkles size={15} aria-hidden="true" /> Assinatura paga
                </p>
                <h1 className="mt-6 max-w-2xl text-3xl font-black leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl">
                  Plano mensal do PRO Concursos
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--text-secondary)] sm:text-lg">
                  Uma assinatura mensal para estudar com conteúdo organizado, revisão ativa e ferramentas que acompanham sua evolução.
                </p>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-2"><Check size={18} className="text-[var(--accent)]" /> Acesso liberado após a confirmação</span>
                  <span className="inline-flex items-center gap-2"><ShieldCheck size={18} className="text-[var(--accent)]" /> Pagamento processado pelo provedor</span>
                </div>
              </div>

              <div className="rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-6 shadow-lg sm:p-7">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--accent)]">Plano mensal</p>
                <div className="mt-3 flex items-end gap-2 text-[var(--text-primary)]">
                  <strong className="text-5xl font-black tracking-tight">{LAUNCH_MONTHLY_PRICE_LABEL}</strong>
                  <span className="pb-1 text-sm font-semibold text-[var(--text-secondary)]">/mês</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                  Renovação automática mensal. Você autoriza o pagamento apenas uma vez.
                </p>
                {checkoutMessage && (
                  <p className="mt-5 rounded-2xl border border-[var(--callout-warning-border)] bg-[var(--callout-warning-bg)] p-4 text-sm leading-6 text-[var(--callout-warning-text)]" role="alert">
                    {checkoutMessage}
                  </p>
                )}
                <div className="mt-6 space-y-3">
                  {mercadoPagoEnabled && (
                    <form action={withSiteBasePath("/api/payments/checkout/mercado-pago")} method="post">
                      <PaymentSubmitButton provider="mercado-pago" prominent />
                    </form>
                  )}
                  {payPalEnabled && (
                    <form action={withSiteBasePath("/api/payments/checkout/paypal")} method="post">
                      <PaymentSubmitButton provider="paypal" />
                    </form>
                  )}
                  {!mercadoPagoEnabled && !payPalEnabled && (
                    <p className="rounded-2xl border border-[var(--border)] bg-[var(--accent-soft)] p-4 text-sm leading-6 text-[var(--text-secondary)]" role="status">
                      Os provedores de pagamento ainda não foram habilitados neste ambiente.
                    </p>
                  )}
                </div>
                <p className="mt-4 text-center text-xs leading-5 text-[var(--text-muted)]">
                  A assinatura será vinculada à conta {accountName}.
                </p>
              </div>
            </div>
          </header>

          <section className="mt-6 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
            <article className="rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--accent)]">Vantagens da assinatura</p>
              <h2 className="mt-2 text-2xl font-extrabold text-[var(--text-primary)]">Mais recursos para estudar com constância</h2>
              <ol className="mt-7 grid gap-5 sm:grid-cols-2">
                {benefits.map(([title, description], index) => (
                  <li key={title} className="flex gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--accent-soft)] text-sm font-black text-[var(--accent)]">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="font-bold text-[var(--text-primary)]">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-[var(--text-secondary)]">{description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </article>

            <aside className="rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8">
              <RefreshCw size={28} className="text-[var(--accent)]" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-extrabold text-[var(--text-primary)]">Renovação realmente automática</h2>
              <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                Depois da primeira autorização, o Mercado Pago agenda a cobrança de {LAUNCH_MONTHLY_PRICE_LABEL} todos os meses no meio de pagamento escolhido.
              </p>
              <p className="mt-4 rounded-2xl bg-[var(--accent-soft)] p-4 text-xs leading-5 text-[var(--text-secondary)]">
                Você não precisará voltar ao site para fazer um novo pagamento a cada mês.
              </p>
            </aside>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 md:px-10 md:py-10" style={{ background: "var(--bg-primary)" }}>
      <div className="mx-auto max-w-4xl">
        {hasContentAccess && (
          <DashboardBackLink />
        )}

        <DashboardPageHero
          icon={CreditCard}
          eyebrow="Conta e cobrança"
          title="Gerenciamento da assinatura"
          description={`Consulte o plano associado à conta de ${accountName} e acompanhe os próximos recursos de cobrança.`}
        />

        <section className="mt-6 grid gap-6 md:grid-cols-[1.15fr_0.85fr]">
          <article className="rounded-3xl border p-6 sm:p-8" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em]" style={{ color: "var(--text-secondary)" }}>
                  Plano atual
                </p>
                <h2 className="mt-2 text-2xl font-extrabold" style={{ color: "var(--text-primary)" }}>
                  {planName}
                </h2>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  hasContentAccess
                    ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "bg-[var(--callout-warning-bg)] text-[var(--callout-warning-text)]"
                }`}
              >
                {hasContentAccess ? "Ativo" : "Inativo"}
              </span>
            </div>
            <p className="mt-5 text-sm leading-6" style={{ color: "var(--text-secondary)" }}>
              {hasContentAccess
                ? "O backend confirmou o direito de acesso ao acervo para esta conta."
                : "O acervo permanece bloqueado até o backend confirmar uma assinatura paga e vigente."}
            </p>
            {providerName && (
              <p className="mt-3 text-xs capitalize text-[var(--text-muted)]">
                Provedor: {providerName}
                {entitlement?.access_until
                  ? ` · acesso até ${new Date(entitlement.access_until).toLocaleDateString("pt-BR")}`
                  : ""}
              </p>
            )}
            <ul className="mt-6 space-y-3 text-sm" style={{ color: "var(--text-secondary)" }}>
              {["Acesso à sua biblioteca de estudos", "Acompanhamento do progresso", "Notas pessoais de estudo"].map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <Check size={17} style={{ color: "var(--callout-tip-border)" }} />
                  {feature}
                </li>
              ))}
            </ul>
          </article>

          <aside className="rounded-3xl border p-6 sm:p-8" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
            <ShieldCheck size={25} style={{ color: "var(--accent)" }} />
            <h2 className="mt-4 text-lg font-extrabold" style={{ color: "var(--text-primary)" }}>
              Cobrança segura
            </h2>
            <p className="mt-3 text-sm leading-6" style={{ color: "var(--text-secondary)" }}>
              O checkout acontece no ambiente do Mercado Pago ou PayPal. O PRO Concursos não recebe nem armazena o número completo do cartão ou o código de segurança.
            </p>
            <p className="mt-3 text-xs leading-5" style={{ color: "var(--text-muted)" }}>
              O acesso só é liberado depois de validar a assinatura do webhook e consultar novamente o pagamento na API oficial do provedor. Isso impede que uma confirmação enviada apenas pelo navegador conceda acesso.
            </p>
            {checkoutMessage && (
              <p className="mt-5 rounded-2xl border p-4 text-xs leading-5" style={{ background: "var(--accent-soft)", borderColor: "var(--border)", color: "var(--text-secondary)" }} role="status">
                {checkoutMessage}
              </p>
            )}
            {!hasContentAccess && !isAdmin && (
              <div className="mt-5 space-y-3">
                <p className="text-xs leading-5" style={{ color: "var(--text-muted)" }}>
                  A assinatura mensal custa {LAUNCH_MONTHLY_PRICE_LABEL}. A cobrança e os dados completos do cartão ficam no ambiente seguro do provedor escolhido. O PRO Concursos mantém somente a identificação da assinatura e seu estado de acesso.
                </p>
                {mercadoPagoEnabled && (
                  <form action={withSiteBasePath("/api/payments/checkout/mercado-pago")} method="post">
                    <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
                      <CreditCard size={18} /> Assinar com Mercado Pago
                    </button>
                  </form>
                )}
                {payPalEnabled && (
                  <form action={withSiteBasePath("/api/payments/checkout/paypal")} method="post">
                    <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-3 text-sm font-bold text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
                      <WalletCards size={18} /> Assinar com PayPal
                    </button>
                  </form>
                )}
                {!mercadoPagoEnabled && !payPalEnabled && (
                  <p className="rounded-2xl border p-4 text-xs leading-5" style={{ background: "var(--accent-soft)", borderColor: "var(--border)", color: "var(--text-secondary)" }} role="status">
                    Os provedores de pagamento ainda não foram habilitados neste ambiente.
                  </p>
                )}
              </div>
            )}
          </aside>
        </section>

        <section id="cancelamento" className="mt-6 scroll-mt-6 rounded-3xl border p-6 sm:p-8" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
          <p className="text-xs font-bold uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
            Cancelamento
          </p>
          <h2 className="mt-2 text-xl font-extrabold" style={{ color: "var(--text-primary)" }}>
            Interromper a renovação da assinatura
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6" style={{ color: "var(--text-secondary)" }}>
            O cancelamento é enviado diretamente ao provedor e impede novas cobranças. O acesso já pago permanece até {formattedAccessUntil ?? "o fim do período confirmado"}; estorno ou chargeback revoga o acesso.
          </p>
          {canCancel && (
            <form action={withSiteBasePath("/api/payments/cancel")} method="post" className="mt-5 rounded-2xl border border-red-500/25 bg-red-500/5 p-4">
              <label className="flex items-start gap-3 text-sm leading-6 text-[var(--text-secondary)]">
                <input type="checkbox" name="confirmation" value="cancelar-renovacao" required className="mt-1 h-4 w-4 shrink-0 accent-red-600" />
                Confirmo que desejo interromper a renovação automática desta assinatura.
              </label>
              <div className="mt-4"><CancelSubscriptionButton /></div>
            </form>
          )}
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/contato" className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-3 text-sm font-bold text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-soft)]">
              Solicitar suporte ou exercer direitos LGPD
            </Link>
          </div>
          {entitlement?.status === "canceled" && (
            <p className="mt-4 text-sm font-semibold text-[var(--text-primary)]" role="status">
              Renovação cancelada{formattedAccessUntil ? `; acesso disponível até ${formattedAccessUntil}.` : "."}
            </p>
          )}
          {!entitlement && (
            <p className="mt-4 text-xs leading-5" style={{ color: "var(--text-muted)" }}>
              Esta conta não possui uma assinatura identificada para cancelamento.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
