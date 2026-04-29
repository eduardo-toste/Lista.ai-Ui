import { useNavigate } from "react-router-dom";
import { ManualListForm } from "@/components/forms/list-form";
import { LoadingModal } from "@/components/ui/loading-modal";
import { SectionHeading } from "@/components/ui/section-heading";
import { useCreateListMutation } from "@/hooks/use-lists";

export function CreateManualPage() {
  const navigate = useNavigate();
  const createList = useCreateListMutation();

  return (
    <>
      <div className="space-y-8">
        <SectionHeading
          eyebrow="Nova lista manual"
          title="Monte a compra do seu jeito"
          description="Um formulário limpo, rápido e doméstico. Nomeie a lista, convide participantes e adicione vários itens com contexto."
        />

        <ManualListForm
          loading={createList.isPending}
          onSubmit={async (values) => {
            const response = await createList.mutateAsync({
              name: values.name.trim(),
              participants: values.participants.filter((participant) =>
                participant.name.trim() && participant.phoneNumber.trim(),
              ),
              items: values.items.map((item) => ({
                name: item.name.trim(),
                quantity: Number(item.quantity),
                unit: item.unit,
              })),
            });

            navigate(`/lists/${response.id}`);
          }}
        />
      </div>

      <LoadingModal
        open={createList.isPending}
        title="Criando sua lista"
        description="Estamos registrando os itens e preparando a tela de detalhe para você continuar sem interrupção."
      />
    </>
  );
}
