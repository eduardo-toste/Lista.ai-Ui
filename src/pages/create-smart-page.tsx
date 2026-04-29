import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { SmartListForm } from "@/components/forms/list-form";
import { Card } from "@/components/ui/card";
import { LoadingModal } from "@/components/ui/loading-modal";
import { SectionHeading } from "@/components/ui/section-heading";
import { useCreateSmartListMutation } from "@/hooks/use-lists";

export function CreateSmartPage() {
  const navigate = useNavigate();
  const createSmartList = useCreateSmartListMutation();

  return (
    <>
      <div className="space-y-8">
        <SectionHeading
          eyebrow="Fluxo especial"
          title="Transforme uma receita em compras"
          description="Essa é a experiência premium do Lista.ai: menos esforço manual, mais sensação de app útil de verdade."
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <SmartListForm
            loading={createSmartList.isPending}
            onSubmit={async (values) => {
              const response = await createSmartList.mutateAsync({
                name: values.name.trim(),
                recipeMessage: values.recipeMessage.trim(),
                participants: values.participants.filter((participant) =>
                  participant.name.trim() && participant.phoneNumber.trim(),
                ),
              });

              navigate(`/lists/${response.id}`);
            }}
          />

          <Card className="overflow-hidden p-6">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sage-600">
                  processamento elegante
                </p>
                <h3 className="mt-3 font-display text-3xl text-ink-900">
                  Sugestões para o melhor resultado
                </h3>
              </div>

              <div className="space-y-4">
                {[
                  "Descreva o prato e o número de pessoas.",
                  "Inclua ingredientes principais e complementos.",
                  "Use a lista também para dividir a compra com participantes.",
                ].map((tip, index) => (
                  <div
                    key={tip}
                    className="flex items-start gap-3 rounded-[1.6rem] bg-paper-50/80 p-4"
                  >
                    <div className="flex size-8 items-center justify-center rounded-full bg-sage-700 text-sm font-semibold text-cream-50">
                      {index + 1}
                    </div>
                    <p className="text-sm leading-7 text-ink-700">{tip}</p>
                  </div>
                ))}
              </div>

              <motion.div
                animate={
                  createSmartList.isPending ? { opacity: [0.55, 1, 0.55] } : {}
                }
                transition={{ duration: 1.5, repeat: Infinity }}
                className="rounded-[1.8rem] bg-gradient-to-br from-sage-700 via-sage-600 to-terracotta-400 p-5 text-cream-50"
              >
                <p className="text-sm font-semibold">
                  {createSmartList.isPending
                    ? "Organizando ingredientes e preparando sua lista..."
                    : "Quando você enviar a receita, o app retorna uma lista pronta para refinar."}
                </p>
                <p className="mt-2 text-xs leading-6 text-cream-100">
                  Feedback visual contínuo para deixar o fluxo mais vivo e menos
                  mecânico.
                </p>
              </motion.div>
            </div>
          </Card>
        </div>
      </div>

      <LoadingModal
        open={createSmartList.isPending}
        title="Interpretando sua receita"
        description="Estamos extraindo ingredientes, montando a lista e preparando a próxima tela para você continuar sem ruído."
      />
    </>
  );
}
