import { useEffect, useMemo } from "react";
import { ClipboardList, Sparkles } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Hero } from "@/components/home/hero";
import { ListCard } from "@/components/lists/list-card";
import { Button, buttonStyles } from "@/components/ui/button";
import { LoadingModal } from "@/components/ui/loading-modal";
import { SectionHeading } from "@/components/ui/section-heading";
import { StateMessage } from "@/components/ui/state-message";
import { useLists } from "@/hooks/use-lists";

export function HomePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const listsQuery = useLists();
  const pendingFeedback = location.state?.pendingFeedback as
    | {
        kind: "delete-list";
        title: string;
        description: string;
      }
    | undefined;

  const showPendingFeedback = useMemo(() => {
    if (!pendingFeedback) {
      return false;
    }

    return listsQuery.isLoading || listsQuery.isFetching;
  }, [listsQuery.isFetching, listsQuery.isLoading, pendingFeedback]);

  useEffect(() => {
    if (!pendingFeedback || showPendingFeedback) {
      return;
    }

    navigate(location.pathname, { replace: true, state: null });
  }, [location.pathname, navigate, pendingFeedback, showPendingFeedback]);

  return (
    <>
      <div className="space-y-10">
        <Hero />

        <section className="space-y-6">
          <SectionHeading
            eyebrow="Suas listas"
            title="Tudo o que você vai comprar, em um só lugar."
            description="Uma coleção leve, escaneável e pronta para abrir no momento da compra."
            action={
              <Link to="/lists/new" className={buttonStyles("secondary")}>
                Nova lista manual
              </Link>
            }
          />

          {listsQuery.isLoading ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="h-52 animate-pulse rounded-4xl border border-white/70 bg-white/60"
                />
              ))}
            </div>
          ) : null}

          {listsQuery.isError ? (
            <StateMessage
              title="Não foi possível carregar suas listas"
              description="Verifique a conexão com o `list-service` e tente novamente."
              icon={<ClipboardList className="size-7" />}
              action={
                <Button variant="secondary" onClick={() => listsQuery.refetch()}>
                  Tentar de novo
                </Button>
              }
            />
          ) : null}

          {!listsQuery.isLoading &&
          !listsQuery.isError &&
          listsQuery.data &&
          listsQuery.data.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {listsQuery.data.map((list) => (
                <ListCard key={list.id} list={list} />
              ))}
            </div>
          ) : null}

          {!listsQuery.isLoading &&
          !listsQuery.isError &&
          listsQuery.data?.length === 0 ? (
            <StateMessage
              title="Sua primeira lista pode nascer de uma receita."
              description="O fluxo inteligente é o centro do produto: descreva um prato e transforme a ideia em compra organizada, bonita e prática."
              icon={<Sparkles className="size-7" />}
              action={
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                  <Link to="/lists/smart" className={buttonStyles("accent")}>
                    Criar lista inteligente
                  </Link>
                  <Link to="/lists/new" className={buttonStyles("secondary")}>
                    Ou montar manualmente
                  </Link>
                </div>
              }
            />
          ) : null}
        </section>
      </div>

      <LoadingModal
        open={showPendingFeedback}
        title={pendingFeedback?.title ?? ""}
        description={pendingFeedback?.description ?? ""}
      />
    </>
  );
}
