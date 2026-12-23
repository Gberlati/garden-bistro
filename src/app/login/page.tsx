import { redirect } from "next/navigation";
import { LockKeyhole, Mail, Settings } from "lucide-react";
import { SubmitButton } from "@/app/_components/submit-button";
import { hasSupabaseEnv } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { signIn } from "@/app/login/actions";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function messageFor(error: string | string[] | undefined) {
  if (error === "config") return "Supabase ainda não foi configurado.";
  if (error === "missing") return "Preencha email e senha.";
  if (error === "auth") return "Email ou senha inválidos.";
  return "";
}

export default async function LoginPage({
  searchParams
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;

  if (!hasSupabaseEnv()) {
    return (
      <main className="auth-screen" id="main-content" tabIndex={-1}>
        <section className="auth-card" aria-labelledby="setup-title">
          <img src="/assets/images/garden-logo.jpg" alt="" />
          <p className="eyebrow">Backoffice</p>
          <h1 id="setup-title">Configuração pendente</h1>
          <p>
            Para habilitar o login do José, conecte o projeto a Supabase e defina
            as variáveis em Vercel.
          </p>
          <div className="setup-note">
            <Settings aria-hidden="true" />
            <span>
              Use <code>NEXT_PUBLIC_SUPABASE_URL</code> e{" "}
              <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code>.
            </span>
          </div>
        </section>
      </main>
    );
  }

  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.auth.getClaims();
  if (data?.claims) redirect("/admin");

  const errorMessage = messageFor(params.error);

  return (
    <main className="auth-screen" id="main-content" tabIndex={-1}>
      <section className="auth-card" aria-labelledby="login-title">
        <img src="/assets/images/garden-logo.jpg" alt="" />
        <p className="eyebrow">Backoffice Garden</p>
        <h1 id="login-title">Entrar</h1>
        <form action={signIn} className="auth-form">
          <label>
            <span>Email</span>
            <div className="input-with-icon">
              <Mail aria-hidden="true" />
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                aria-invalid={Boolean(errorMessage)}
                aria-describedby={errorMessage ? "auth-error" : undefined}
              />
            </div>
          </label>
          <label>
            <span>Senha</span>
            <div className="input-with-icon">
              <LockKeyhole aria-hidden="true" />
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                required
                aria-invalid={Boolean(errorMessage)}
                aria-describedby={errorMessage ? "auth-error" : undefined}
              />
            </div>
          </label>
          {errorMessage ? (
            <p className="form-error" id="auth-error" role="alert">
              {errorMessage}
            </p>
          ) : null}
          {params.signedOut ? (
            <p className="form-success" role="status" aria-live="polite">
              Sessão encerrada.
            </p>
          ) : null}
          <SubmitButton className="button primary full" pendingLabel="Entrando...">
            Entrar
          </SubmitButton>
        </form>
      </section>
    </main>
  );
}
