import { TransferForm } from "@/features/transfer/transfer-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export function TransferPage() {
  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Button variant="ghost" size="sm" asChild className="mb-1 -ml-2 gap-1 px-2 text-muted-foreground">
            <Link to="/dashboard">
              <ArrowLeft className="size-4" aria-hidden />
              Voltar ao painel
            </Link>
          </Button>
          <h1 className="font-display text-3xl font-bold tracking-tight">Transferir</h1>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Preencha os dados com atenção. Validação no formulário e verificação de saldo no mock de API.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Nova transferência</CardTitle>
          <CardDescription>
            Campos validados com Zod; saldo insuficiente é bloqueado antes do envio e confirmado no servidor
            simulado.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <TransferForm />
        </CardContent>
      </Card>
    </div>
  );
}
