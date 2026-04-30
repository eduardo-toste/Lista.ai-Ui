import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2, Users2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PhoneInput } from "@/components/ui/phone-input";
import { Textarea } from "@/components/ui/textarea";
import type { ItemUnit } from "@/types/list";

const itemUnits = ["UN", "KG", "G", "L", "ML", "BOX", "PACK"] as const;

const participantSchema = z
  .object({
    name: z.string(),
    phoneNumber: z.string(),
  })
  .superRefine((participant, ctx) => {
    const hasName = participant.name.trim().length > 0;
    const hasPhone = participant.phoneNumber.trim().length > 0;

    if (!hasName && !hasPhone) {
      return;
    }

    if (!hasName) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Informe o nome do participante",
        path: ["name"],
      });
    }

    if (!hasPhone) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Informe o telefone do participante",
        path: ["phoneNumber"],
      });
    } else if (!/^\d{10,11}$/.test(participant.phoneNumber.trim())) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Use 10 ou 11 dígitos, sem espaços ou símbolos",
        path: ["phoneNumber"],
      });
    }
  });

const itemSchema = z.object({
  name: z.string().min(1, "Informe o item"),
  quantity: z
    .string()
    .regex(/^\d+$/, "Use apenas números inteiros")
    .refine((value) => Number(value) > 0, "A quantidade deve ser maior que zero"),
  unit: z.enum(itemUnits, { message: "Selecione a unidade" }),
});

const manualListSchema = z.object({
  name: z.string().min(2, "Escolha um nome para a lista"),
  participants: z.array(participantSchema),
  items: z.array(itemSchema).min(1, "Adicione pelo menos um item"),
});

const smartListSchema = z.object({
  name: z.string().min(2, "Escolha um nome para a lista"),
  participants: z.array(participantSchema),
  recipeMessage: z.string().min(8, "Descreva a receita ou ingredientes"),
});

export type ManualListFormValues = z.infer<typeof manualListSchema>;
export type SmartListFormValues = z.infer<typeof smartListSchema>;

interface ManualListFormProps {
  onSubmit: (values: ManualListFormValues) => Promise<void>;
  loading?: boolean;
}

export function ManualListForm({ onSubmit, loading }: ManualListFormProps) {
  const form = useForm<ManualListFormValues>({
    resolver: zodResolver(manualListSchema),
    defaultValues: {
      name: "",
      participants: [{ name: "", phoneNumber: "" }],
      items: [{ name: "", quantity: "1", unit: "UN" }],
    },
  });

  const participants = useFieldArray({
    control: form.control,
    name: "participants",
  });

  const items = useFieldArray({
    control: form.control,
    name: "items",
  });

  return (
    <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
      <Card className="p-6">
        <div className="space-y-3">
          <label className="text-sm font-semibold text-ink-800">
            Nome da lista
          </label>
          <Input
            placeholder="Ex.: Compras da semana"
            {...form.register("name")}
          />
          <FieldError message={form.formState.errors.name?.message} />
        </div>
      </Card>

      <Card className="p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-ink-900">Participantes</p>
            <p className="text-sm text-ink-600">
              Convide quem compra com você.
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            onClick={() => participants.append({ name: "", phoneNumber: "" })}
          >
            <Users2 className="size-4" />
            Adicionar
          </Button>
        </div>

        <div className="space-y-3">
          {participants.fields.map((field, index) => (
            <div key={field.id} className="rounded-[1.6rem] border border-paper-200 bg-paper-50/75 p-4">
              <div className="grid gap-3 md:grid-cols-[1fr_1fr_auto]">
                <Input
                  placeholder={`Participante ${index + 1}`}
                  {...form.register(`participants.${index}.name`)}
                />
                <PhoneInput
                  inputMode="numeric"
                  placeholder="Telefone com DDD"
                  {...form.register(`participants.${index}.phoneNumber`)}
                />
                <Button
                  type="button"
                  variant="ghost"
                  disabled={participants.fields.length === 1}
                  onClick={() => participants.remove(index)}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
              <FieldError
                message={form.formState.errors.participants?.[index]?.name?.message}
              />
              <FieldError
                message={
                  form.formState.errors.participants?.[index]?.phoneNumber?.message
                }
              />
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-ink-900">Itens</p>
            <p className="text-sm text-ink-600">
              Monte a lista com quantidade e observações quando precisar.
            </p>
          </div>
          <Button
            type="button"
            variant="secondary"
            onClick={() => items.append({ name: "", quantity: "1", unit: "UN" })}
          >
            <Plus className="size-4" />
            Novo item
          </Button>
        </div>

        <div className="space-y-4">
          {items.fields.map((field, index) => (
            <div
              key={field.id}
              className="rounded-[1.6rem] border border-paper-200 bg-paper-50/75 p-4"
            >
              <div className="grid gap-3 md:grid-cols-[1.2fr_0.6fr_0.6fr_auto]">
                <Input
                  placeholder="Nome do item"
                  {...form.register(`items.${index}.name`)}
                />
                <Input
                  placeholder="Quantidade"
                  inputMode="numeric"
                  {...form.register(`items.${index}.quantity`)}
                />
                <select
                  className={selectStyles}
                  {...form.register(`items.${index}.unit`)}
                >
                  {itemUnits.map((unit) => (
                    <option key={unit} value={unit}>
                      {formatUnit(unit)}
                    </option>
                  ))}
                </select>
                <Button
                  type="button"
                  variant="ghost"
                  disabled={items.fields.length === 1}
                  onClick={() => items.remove(index)}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
              <FieldError message={form.formState.errors.items?.[index]?.name?.message} />
              <FieldError
                message={form.formState.errors.items?.[index]?.quantity?.message}
              />
              <FieldError message={form.formState.errors.items?.[index]?.unit?.message} />
            </div>
          ))}
        </div>

        <FieldError message={form.formState.errors.items?.message} />
      </Card>

      <Button type="submit" className="w-full sm:w-auto" loading={loading}>
        Criar lista manual
      </Button>
    </form>
  );
}

interface SmartListFormProps {
  onSubmit: (values: SmartListFormValues) => Promise<void>;
  loading?: boolean;
}

export function SmartListForm({ onSubmit, loading }: SmartListFormProps) {
  const form = useForm<SmartListFormValues>({
    resolver: zodResolver(smartListSchema),
    defaultValues: {
      name: "",
      participants: [{ name: "", phoneNumber: "" }],
      recipeMessage: "",
    },
  });

  const participants = useFieldArray({
    control: form.control,
    name: "participants",
  });

  return (
    <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
      <Card className="overflow-hidden p-0">
        <div className="border-b border-sage-100 bg-gradient-to-br from-sage-700 via-sage-600 to-terracotta-400 p-6 text-cream-50">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cream-100">
            Lista inteligente
          </p>
          <h3 className="mt-3 font-display text-3xl">
            A receita vira uma compra pronta.
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-cream-100">
            Digite um prato, cole ingredientes ou descreva o preparo. Esse fluxo
            foi desenhado para parecer a feature especial do produto.
          </p>
        </div>

        <div className="space-y-5 p-6">
          <div className="space-y-3">
            <label className="text-sm font-semibold text-ink-800">
              Nome da lista
            </label>
            <Input
              placeholder="Ex.: Risoto de sábado"
              {...form.register("name")}
            />
            <FieldError message={form.formState.errors.name?.message} />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-semibold text-ink-800">
              Receita, prato ou ingredientes
            </label>
            <Textarea
              className="min-h-48 bg-cream-50/70"
              placeholder="Ex.: lasanha bolonhesa para 6 pessoas, com molho branco, queijo muçarela, parmesão e salada verde..."
              {...form.register("recipeMessage")}
            />
            <FieldError message={form.formState.errors.recipeMessage?.message} />
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-ink-900">
                  Participantes
                </p>
                <p className="text-sm text-ink-600">
                  Compartilhe a preparação e a compra.
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                onClick={() => participants.append({ name: "", phoneNumber: "" })}
              >
                <Plus className="size-4" />
                Adicionar
              </Button>
            </div>

            <div className="space-y-3">
              {participants.fields.map((field, index) => (
                <div key={field.id} className="rounded-[1.6rem] border border-paper-200 bg-paper-50/75 p-4">
                  <div className="grid gap-3 md:grid-cols-[1fr_1fr_auto]">
                    <Input
                      placeholder={`Participante ${index + 1}`}
                      {...form.register(`participants.${index}.name`)}
                    />
                    <PhoneInput
                      inputMode="numeric"
                      placeholder="Telefone com DDD"
                      {...form.register(`participants.${index}.phoneNumber`)}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      disabled={participants.fields.length === 1}
                      onClick={() => participants.remove(index)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                  <FieldError
                    message={form.formState.errors.participants?.[index]?.name?.message}
                  />
                  <FieldError
                    message={
                      form.formState.errors.participants?.[index]?.phoneNumber?.message
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <Button type="submit" variant="accent" className="w-full sm:w-auto" loading={loading}>
        Gerar lista inteligente
      </Button>
    </form>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;

  return <p className="mt-2 text-sm text-terracotta-500">{message}</p>;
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
