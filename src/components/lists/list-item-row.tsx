import { useState } from "react";
import { Check, Pencil, Save, Trash2, X } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  useDeleteItemMutation,
  useTogglePurchaseMutation,
  useUpdateItemMutation,
} from "@/hooks/use-lists";
import type { ApiId, ItemUnit, ListItem } from "@/types/list";

const itemUnits: ItemUnit[] = ["UN", "KG", "G", "L", "ML", "BOX", "PACK"];

interface ListItemRowProps {
  listId: ApiId | string;
  item: ListItem;
  priorityIndex: number;
}

export function ListItemRow({ listId, item, priorityIndex }: ListItemRowProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({
    name: item.name,
    quantity: String(item.quantity),
    unit: item.unit,
  });

  const togglePurchase = useTogglePurchaseMutation(listId, item.id);
  const updateItem = useUpdateItemMutation(listId, item.id);
  const deleteItem = useDeleteItemMutation(listId, item.id);

  const handleSave = async () => {
    await updateItem.mutateAsync({
      name: draft.name.trim(),
      quantity: Number(draft.quantity),
      unit: draft.unit,
    });
    setEditing(false);
  };

  return (
    <motion.div
      layout
      transition={{
        layout: {
          type: "spring",
          stiffness: 520,
          damping: 38,
          mass: 0.7,
          delay: priorityIndex * 0.012,
        },
      }}
      className={cn(
        "rounded-[1.8rem] border p-4 transition",
        item.purchased
          ? "border-sage-100 bg-sage-50/70 text-ink-500"
          : "border-paper-200 bg-white/85",
      )}
    >
      <div className="flex gap-4">
        <button
          type="button"
          className={cn(
            "mt-1 flex size-8 shrink-0 items-center justify-center rounded-full border transition",
            item.purchased
              ? "border-sage-300 bg-sage-600 text-white"
              : "border-sage-200 bg-white text-transparent hover:text-sage-600",
          )}
          onClick={() => togglePurchase.mutate(!item.purchased)}
        >
          <Check className="size-4" />
        </button>

        <div className="min-w-0 flex-1">
          {editing ? (
            <div className="space-y-3">
              <Input
                value={draft.name}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, name: event.target.value }))
                }
              />
              <div className="grid gap-3 md:grid-cols-2">
                <Input
                  value={draft.quantity}
                  placeholder="Quantidade"
                  inputMode="numeric"
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      quantity: event.target.value,
                    }))
                  }
                />
                <select
                  className={selectStyles}
                  value={draft.unit}
                  onChange={(event) =>
                    setDraft((current) => ({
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
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <p
                  className={cn(
                    "text-base font-semibold text-ink-900",
                    item.purchased && "text-ink-500 line-through",
                  )}
                >
                  {item.name}
                </p>
                <span className="rounded-full bg-paper-100 px-2 py-1 text-xs text-ink-600">
                  {item.quantity} {formatUnit(item.unit)}
                </span>
              </div>
            </>
          )}
        </div>

        <div className="flex shrink-0 items-start gap-2">
          {editing ? (
            <>
              <Button
                variant="ghost"
                onClick={handleSave}
                loading={updateItem.isPending}
                disabled={!draft.name.trim() || !/^\d+$/.test(draft.quantity)}
              >
                <Save className="size-4" />
              </Button>
              <Button variant="ghost" onClick={() => setEditing(false)}>
                <X className="size-4" />
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" onClick={() => setEditing(true)}>
                <Pencil className="size-4" />
              </Button>
              <Button
                variant="ghost"
                onClick={() => deleteItem.mutate()}
                loading={deleteItem.isPending}
              >
                <Trash2 className="size-4" />
              </Button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function formatUnit(unit: ItemUnit) {
  const labels: Record<ItemUnit, string> = {
    UN: "un",
    KG: "kg",
    G: "g",
    L: "L",
    ML: "ml",
    BOX: "caixa",
    PACK: "pacote",
  };

  return labels[unit];
}

const selectStyles =
  "flex h-12 w-full rounded-full border border-paper-300 bg-white px-4 text-sm text-ink-900 outline-none transition placeholder:text-ink-400 focus:border-sage-400 focus:ring-4 focus:ring-sage-100";
