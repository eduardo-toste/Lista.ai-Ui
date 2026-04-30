import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, UserPlus2, Users2, WandSparkles } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { ListItemRow } from "@/components/lists/list-item-row";
import { ParticipantRow } from "@/components/lists/participant-row";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PhoneInput } from "@/components/ui/phone-input";
import { SectionHeading } from "@/components/ui/section-heading";
import { StateMessage } from "@/components/ui/state-message";
import {
  useAddItemMutation,
  useAddParticipantMutation,
  useDeleteListMutation,
  useListDetail,
  useShareListMutation,
  useUpdateListMutation,
} from "@/hooks/use-lists";
import type { ItemUnit } from "@/types/list";

const itemUnits: ItemUnit[] = ["UN", "KG", "G", "L", "ML", "BOX", "PACK"];

export function ListDetailPage() {
  const navigate = useNavigate();
  const { listId = "" } = useParams();
  const listQuery = useListDetail(listId);
  const updateList = useUpdateListMutation(listId);
  const deleteList = useDeleteListMutation();
  const shareList = useShareListMutation(listId);
  const addItem = useAddItemMutation(listId);
  const addParticipant = useAddParticipantMutation(listId);

  const [title, setTitle] = useState("");
  const [newItem, setNewItem] = useState({
    name: "",
    quantity: "1",
    unit: "UN" as ItemUnit,
  });
  const [newParticipant, setNewParticipant] = useState({
    name: "",
    phoneNumber: "",
  });
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const isDeleting = deleteList.isPending;

  const purchasedProgress = useMemo(() => {
    const list = listQuery.data;
    if (!list || list.items.length === 0) return 0;
    return Math.round(
      (list.items.filter((item) => item.purchased).length / list.items.length) *
        100,
    );
  }, [listQuery.data]);

  const sortedItems = useMemo(() => {
    const items = listQuery.data?.items ?? [];

    return [...items].sort((left, right) => {
      if (left.purchased === right.purchased) {
        return left.id - right.id;
      }

      return Number(left.purchased) - Number(right.purchased);
    });
  }, [listQuery.data?.items]);

  useEffect(() => {
    if (listQuery.data?.name) {
      setTitle(listQuery.data.name);
    }
  }, [listQuery.data?.name]);

  const handleDeleteList = (id: number) => {
    deleteList.mutate(id);
    navigate("/", {
      replace: true,
      state: {
        pendingFeedback: {
          kind: "delete-list",
          title: "Excluindo lista",
          description:
            "Estamos removendo a lista e atualizando sua visão geral.",
        },
      },
    });
  };

  if (listQuery.isLoading) {
    return <div className="h-80 animate-pulse rounded-4xl bg-white/60" />;
  }

  if ((listQuery.isError || !listQuery.data) && !isDeleting) {
    return (
      <StateMessage
        title="Não encontramos essa lista"
        description="Pode ser que ela tenha sido removida ou que a conexão com o backend esteja indisponível."
        icon={<WandSparkles className="size-7" />}
      />
    );
  }

  const list = listQuery.data;

  return (
    <>
      {list ? (
        <div className={isDeleting ? "pointer-events-none space-y-8 opacity-60" : "space-y-8"}>
          <Card className="overflow-hidden p-0">
            <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="space-y-6 p-6 sm:p-8">
                <SectionHeading
                  eyebrow="Detalhe da lista"
                  title={list.name}
                  description="Checklist premium, participantes organizados e ações pensadas para uso real no dia a dia."
                />

                <div className="rounded-[1.8rem] bg-paper-50/85 p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Input
                      value={title}
                      onChange={(event) => setTitle(event.target.value)}
                    />
                    <Button
                      variant="secondary"
                      loading={updateList.isPending}
                      disabled={
                        isDeleting || !title.trim() || title.trim() === list.name
                      }
                      onClick={() => updateList.mutate(title)}
                    >
                      Salvar nome
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button
                    variant="accent"
                    loading={shareList.isPending}
                    disabled={isDeleting}
                    onClick={async () => {
                      await shareList.mutateAsync();
                      setShareFeedback("Lista compartilhada com os participantes.");
                    }}
                  >
                    Compartilhar lista
                  </Button>
                  <Button
                    variant="ghost"
                    loading={deleteList.isPending}
                    disabled={isDeleting}
                    onClick={() => handleDeleteList(list.id)}
                  >
                    <Trash2 className="size-4" />
                    Excluir
                  </Button>
                </div>

                {shareFeedback ? (
                  <p className="text-sm text-sage-700">{shareFeedback}</p>
                ) : null}
              </div>

              <div className="border-t border-paper-200 bg-gradient-to-br from-sage-700 via-sage-600 to-sage-500 p-6 text-cream-50 lg:border-l lg:border-t-0 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cream-100">
                  andamento da compra
                </p>
                <p className="mt-4 font-display text-6xl">{purchasedProgress}%</p>
                <p className="mt-2 max-w-sm text-sm leading-7 text-cream-100">
                  Itens comprados ficam discretos e refinados, sem perder leitura.
                </p>
                <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full rounded-full bg-butter-200 transition-all duration-500"
                    style={{ width: `${purchasedProgress}%` }}
                  />
                </div>
              </div>
            </div>
          </Card>

          <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <Card className="p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="font-display text-3xl text-ink-900">Itens</h3>
                  <p className="text-sm text-ink-600">
                    Marcar comprado precisa ser rápido e satisfatório.
                  </p>
                </div>
              </div>

              <motion.div layout className="space-y-4">
                {sortedItems.length > 0 ? (
                  sortedItems.map((item, index) => (
                    <ListItemRow
                      key={item.id}
                      listId={list.id}
                      item={item}
                      priorityIndex={index}
                    />
                  ))
                ) : (
                  <div className="rounded-[1.8rem] border border-dashed border-paper-300 bg-paper-50/60 p-6 text-sm text-ink-600">
                    Nenhum item ainda. Adicione os primeiros produtos logo abaixo.
                  </div>
                )}
              </motion.div>

              <div className="mt-6 rounded-[1.8rem] border border-paper-200 bg-paper-50/80 p-4">
                <p className="mb-3 text-sm font-semibold text-ink-900">
                  Adicionar item
                </p>
                <div className="grid gap-3">
                  <Input
                    placeholder="Nome do item"
                    value={newItem.name}
                    onChange={(event) =>
                      setNewItem((current) => ({ ...current, name: event.target.value }))
                    }
                  />
                  <div className="grid gap-3 md:grid-cols-2">
                    <Input
                      placeholder="Quantidade"
                      inputMode="numeric"
                      value={newItem.quantity}
                      onChange={(event) =>
                        setNewItem((current) => ({
                          ...current,
                          quantity: event.target.value,
                        }))
                      }
                    />
                    <select
                      className={selectStyles}
                      value={newItem.unit}
                      onChange={(event) =>
                        setNewItem((current) => ({
                          ...current,
                          unit: event.target.value as ItemUnit,
                        }))
                      }
                    >
                      {itemUnits.map((unit) => (
                        <option key={unit} value={unit}>
                          {formatUnit(unit)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <Button
                    className="w-full sm:w-auto"
                    loading={addItem.isPending}
                    disabled={
                      isDeleting ||
                      !newItem.name.trim() ||
                      !/^\d+$/.test(newItem.quantity)
                    }
                    onClick={async () => {
                      await addItem.mutateAsync({
                        name: newItem.name.trim(),
                        quantity: Number(newItem.quantity),
                        unit: newItem.unit,
                      });
                      setNewItem({ name: "", quantity: "1", unit: "UN" });
                    }}
                  >
                    <Plus className="size-4" />
                    Adicionar item
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="font-display text-3xl text-ink-900">
                    Participantes
                  </h3>
                  <p className="text-sm text-ink-600">
                    Quem compra junto aparece de forma clara e leve.
                  </p>
                </div>
                <Users2 className="size-5 text-sage-700" />
              </div>

              <div className="space-y-3">
                {list.participants.length > 0 ? (
                  list.participants.map((participant) => (
                    <ParticipantRow
                      key={participant.id}
                      listId={list.id}
                      participant={participant}
                    />
                  ))
                ) : (
                  <div className="rounded-[1.8rem] border border-dashed border-paper-300 bg-paper-50/60 p-6 text-sm text-ink-600">
                    Lista pessoal por enquanto. Convide alguém quando quiser dividir a compra.
                  </div>
                )}
              </div>

              <div className="mt-6 rounded-[1.8rem] border border-paper-200 bg-paper-50/80 p-4">
                <p className="mb-3 text-sm font-semibold text-ink-900">
                  Adicionar participante
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Input
                    placeholder="Nome"
                    value={newParticipant.name}
                    onChange={(event) =>
                      setNewParticipant((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                  />
                  <PhoneInput
                    inputMode="numeric"
                    placeholder="Telefone com DDD"
                    value={newParticipant.phoneNumber}
                    onChange={(event) =>
                      setNewParticipant((current) => ({
                        ...current,
                        phoneNumber: event.target.value,
                      }))
                    }
                  />
                  <Button
                    className="sm:min-w-44"
                    loading={addParticipant.isPending}
                    disabled={
                      isDeleting ||
                      !newParticipant.name.trim() ||
                      !/^\d{10,11}$/.test(newParticipant.phoneNumber.trim())
                    }
                    onClick={async () => {
                      await addParticipant.mutateAsync({
                        name: newParticipant.name.trim(),
                        phoneNumber: newParticipant.phoneNumber.trim(),
                      });
                      setNewParticipant({ name: "", phoneNumber: "" });
                    }}
                  >
                    <UserPlus2 className="size-4" />
                    Adicionar
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      ) : null}

    </>
  );
}

function formatUnit(unit: ItemUnit) {
  const labels: Record<ItemUnit, string> = {
    UN: "Unidade",
    KG: "Kg",
    G: "g",
    L: "L",
    ML: "ml",
    BOX: "Caixa",
    PACK: "Pacote",
  };

  return labels[unit];
}

const selectStyles =
  "flex h-12 w-full rounded-full border border-paper-300 bg-white px-4 text-sm text-ink-900 outline-none transition placeholder:text-ink-400 focus:border-sage-400 focus:ring-4 focus:ring-sage-100";
