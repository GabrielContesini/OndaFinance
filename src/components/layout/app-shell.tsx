import { NavLink, Outlet } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useResolvedTheme } from "@/hooks/use-resolved-theme";
import { cn } from "@/lib/cn";
import { useAuthStore } from "@/store/auth-store";
import { type ThemePreference, useUiStore } from "@/store/ui-store";
import { Building2, LayoutDashboard, LogOut, Moon, Send, Sun, Waves } from "lucide-react";
import { useEffect } from "react";

function desktopNavClass({ isActive }: { isActive: boolean }) {
  return cn(
    "relative inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70",
    isActive
      ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
      : "text-muted-foreground hover:bg-muted/80 hover:text-foreground",
  );
}

export function AppShell() {
  const session = useAuthStore((s) => s.session);
  const logout = useAuthStore((s) => s.logout);
  const themePref = useUiStore((s) => s.theme);
  const setTheme = useUiStore((s) => s.setTheme);
  const resolved = useResolvedTheme(themePref);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", resolved === "dark");
  }, [resolved]);

  const initials =
    session?.user.name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join("") || "OF";

  return (
    <TooltipProvider delayDuration={200}>
      <div className="app-surface app-grid-noise min-h-dvh">
        <header className="sticky top-0 z-40 border-b border-border/60 bg-background/75 shadow-sm backdrop-blur-xl supports-[backdrop-filter]:bg-background/65">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="relative grid size-10 place-items-center rounded-xl bg-gradient-to-br from-primary via-primary to-accent p-[1px] shadow-lg shadow-primary/15">
                <div className="grid size-full place-items-center rounded-[0.65rem] bg-card text-primary dark:bg-card">
                  <Waves className="size-5" aria-hidden />
                </div>
              </div>
              <div className="leading-tight">
                <p className="font-display text-sm font-bold tracking-tight text-foreground">Onda Finance</p>
                <p className="text-xs text-muted-foreground">Banco digital · demo</p>
              </div>
            </div>

            <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
              <NavLink to="/dashboard" className={desktopNavClass}>
                <LayoutDashboard className="size-4" aria-hidden />
                Início
              </NavLink>
              <NavLink to="/transfer" className={desktopNavClass}>
                <Send className="size-4" aria-hidden />
                Transferir
              </NavLink>
            </nav>

            <div className="flex items-center gap-2">
              <nav aria-label="Mobile" className="flex gap-1 md:hidden">
                <Button variant="outline" size="sm" asChild className="shadow-sm">
                  <NavLink to="/dashboard">Início</NavLink>
                </Button>
                <Button variant="outline" size="sm" asChild className="shadow-sm">
                  <NavLink to="/transfer">Pix</NavLink>
                </Button>
              </nav>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="border-border/80 bg-background/80 shadow-sm backdrop-blur-sm"
                    aria-label="Alternar tema rápido"
                    onClick={() => setTheme(resolved === "dark" ? "light" : "dark")}
                  >
                    {resolved === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Alternar claro / escuro</TooltipContent>
              </Tooltip>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="h-10 gap-2 rounded-full border-border/80 bg-background/80 pl-1 pr-2 shadow-sm backdrop-blur-sm"
                    aria-label="Menu da conta"
                  >
                    <Avatar className="size-8 ring-2 ring-primary/15">
                      <AvatarFallback className="bg-gradient-to-br from-primary/20 to-accent/20 text-xs font-semibold text-primary">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden max-w-[120px] truncate text-left text-sm font-medium sm:inline">
                      {session?.user.name}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-semibold">{session?.user.name}</span>
                      <span className="text-xs text-muted-foreground">{session?.user.email}</span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>Aparência</DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-44">
                      <DropdownMenuRadioGroup
                        value={themePref}
                        onValueChange={(v) => setTheme(v as ThemePreference)}
                      >
                        <DropdownMenuRadioItem value="light">Claro</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="dark">Escuro</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="system">Sistema</DropdownMenuRadioItem>
                      </DropdownMenuRadioGroup>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onSelect={() => {
                      logout();
                    }}
                    className="gap-2 text-destructive focus:text-destructive"
                  >
                    <LogOut className="size-4" aria-hidden />
                    Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        <Separator className="opacity-50" />

        <main className="relative mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
          <Outlet />
        </main>

        <footer className="relative mx-auto max-w-5xl px-4 pb-10 pt-2 text-center text-xs text-muted-foreground sm:px-6">
          <p className="inline-flex items-center gap-2">
            <Building2 className="size-3.5 opacity-60" aria-hidden />
            Onda Finance — demo técnica. Dados fictícios; operações simuladas localmente.
          </p>
        </footer>
      </div>
    </TooltipProvider>
  );
}
