import { AlertTriangle, Home, RefreshCcw } from "lucide-react";
import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";
import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function AppErrorPage() {
  const error = useRouteError();

  const title = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : "Algo saiu do esperado";

  const description = isRouteErrorResponse(error)
    ? "A rota não pôde ser carregada corretamente."
    : error instanceof Error
      ? error.message
      : "Ocorreu um erro inesperado na interface.";

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">
      <Card className="max-w-2xl p-8 text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-terracotta-50 text-terracotta-500">
          <AlertTriangle className="size-8" />
        </div>
        <h1 className="mt-6 font-display text-4xl text-ink-900">{title}</h1>
        <p className="mt-3 text-sm leading-7 text-ink-700">{description}</p>
        <p className="mt-2 text-sm leading-7 text-ink-600">
          Se a API não estiver configurada, o app usa `http://localhost:8080`
          como fallback.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className={buttonStyles("primary")}
          >
            <RefreshCcw className="size-4" />
            Recarregar
          </button>
          <Link to="/" className={buttonStyles("secondary")}>
            <Home className="size-4" />
            Voltar ao início
          </Link>
        </div>
      </Card>
    </div>
  );
}
