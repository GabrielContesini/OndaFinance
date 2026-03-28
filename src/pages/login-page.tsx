import { Navigate } from "react-router-dom";

import { LoginForm } from "@/features/auth/login-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuthHydration } from "@/hooks/use-auth-hydration";
import { useAuthStore, selectIsAuthenticated } from "@/store/auth-store";
import { Lock, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

export function LoginPage() {
  const hydrated = useAuthHydration();
  const isAuthed = useAuthStore(selectIsAuthenticated);

  if (!hydrated) {
    return (
      <div className="app-surface min-h-dvh" aria-busy="true">
        <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-4 py-10">
          <Card className="animate-pulse border-dashed border-primary/20 bg-card/50 shadow-none backdrop-blur-sm">
            <CardHeader>
              <div className="h-6 w-40 rounded-md bg-muted" />
              <div className="mt-2 h-4 w-full rounded-md bg-muted" />
            </CardHeader>
          </Card>
        </div>
      </div>
    );
  }

  if (isAuthed) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="app-surface relative min-h-dvh overflow-hidden">
      <div
        className="pointer-events-none absolute -left-32 top-20 size-[420px] rounded-full bg-primary/20 blur-[100px] animate-float-slow"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-10 size-[480px] rounded-full bg-accent/15 blur-[110px] animate-float-slow [animation-delay:-4s]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 size-px -translate-x-1/2 -translate-y-1/2 shadow-[0_0_120px_60px_hsl(var(--accent)/0.12)]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto grid min-h-dvh max-w-6xl gap-10 px-4 py-10 lg:grid-cols-[1fr_420px] lg:items-center lg:gap-16 lg:py-12 lg:pl-8 lg:pr-6">
        <div className="app-grid-noise hidden animate-slide-up lg:block">
          <div className="space-y-8 pr-4">
            <div>
              <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Onda Finance
              </p>
              <h1 className="font-display mt-3 max-w-lg text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl">
                Seu dinheiro com clareza e segurança.
              </h1>
              <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                Interface de demonstração com foco em UX e arquitetura — experimente login, painel e
                transferências simuladas.
              </p>
            </div>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-primary/12 text-primary">
                  <ShieldCheck className="size-4" aria-hidden />
                </span>
                <span>
                  <strong className="font-medium text-foreground">Sessão persistida</strong> — volte sem
                  digitar tudo de novo neste dispositivo.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-accent/12 text-accent">
                  <TrendingUp className="size-4" aria-hidden />
                </span>
                <span>
                  <strong className="font-medium text-foreground">Extrato em tempo real</strong> — saldo e
                  movimentações refletem o mock instantaneamente.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-primary/12 text-primary">
                  <Sparkles className="size-4" aria-hidden />
                </span>
                <span>
                  <strong className="font-medium text-foreground">Validação completa</strong> — formulários
                  com Zod e feedback claro.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-md flex-col justify-center lg:mx-0">
          <div className="mb-6 animate-slide-up space-y-3 text-center lg:hidden">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent p-0.5 shadow-lg shadow-primary/25">
              <div className="grid size-full place-items-center rounded-[0.9rem] bg-card text-primary">
                <Lock className="size-7" aria-hidden />
              </div>
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">Onda Finance</h1>
            <p className="text-sm text-muted-foreground">
              Entre com e-mail válido e senha de 6+ caracteres — modo demonstração.
            </p>
          </div>

          <Card className="glass-panel animate-slide-up border-primary/15 [animation-delay:80ms]">
            <CardHeader className="space-y-1 pb-2">
              <div className="hidden items-center gap-2 lg:flex">
                <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-md">
                  <Lock className="size-5" aria-hidden />
                </div>
                <div>
                  <CardTitle className="text-xl">Acessar conta</CardTitle>
                  <CardDescription className="text-xs">Área segura (simulação)</CardDescription>
                </div>
              </div>
              <div className="lg:hidden">
                <CardTitle className="text-xl">Entrar</CardTitle>
                <CardDescription>Sessão salva neste dispositivo (localStorage).</CardDescription>
              </div>
              <CardDescription className="hidden pt-1 lg:block">
                Use qualquer e-mail válido e senha com pelo menos 6 caracteres.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-2">
              <LoginForm />
              <p className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
                <Lock className="size-3.5 shrink-0 opacity-70" aria-hidden />
                Dados de demonstração — não enviamos nada a servidores reais.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
