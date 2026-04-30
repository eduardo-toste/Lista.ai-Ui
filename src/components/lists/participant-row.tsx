import { useState } from "react";
import { Eye, EyeOff, Pencil, Save, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PhoneInput } from "@/components/ui/phone-input";
import {
  useDeleteParticipantMutation,
  useUpdateParticipantMutation,
} from "@/hooks/use-lists";
import type { ApiId, Participant } from "@/types/list";

interface ParticipantRowProps {
  listId: ApiId | string;
  participant: Participant;
}

export function ParticipantRow({ listId, participant }: ParticipantRowProps) {
  const [editing, setEditing] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [draft, setDraft] = useState({
    name: participant.name,
    phoneNumber: participant.phoneNumber,
  });
  const updateParticipant = useUpdateParticipantMutation(listId, participant.id);
  const deleteParticipant = useDeleteParticipantMutation(listId, participant.id);

  const handleSave = async () => {
    await updateParticipant.mutateAsync({
      name: draft.name.trim(),
      phoneNumber: draft.phoneNumber.trim(),
    });
    setEditing(false);
  };

  return (
    <div className="flex items-center gap-3 rounded-[1.6rem] border border-paper-200 bg-paper-50/85 px-4 py-3">
      {editing ? (
        <div className="grid flex-1 gap-3 sm:grid-cols-2">
          <Input
            value={draft.name}
            onChange={(event) =>
              setDraft((current) => ({ ...current, name: event.target.value }))
            }
          />
          <PhoneInput
            inputMode="numeric"
            value={draft.phoneNumber}
            onChange={(event) =>
              setDraft((current) => ({
                ...current,
                phoneNumber: event.target.value,
              }))
            }
          />
        </div>
      ) : (
        <div className="flex-1">
          <p className="text-sm font-semibold text-ink-900">{participant.name}</p>
          <div className="flex items-center gap-2">
            <p className="text-sm text-ink-600">
              {showPhone ? participant.phoneNumber : maskPhoneNumber(participant.phoneNumber)}
            </p>
            <button
              type="button"
              aria-label={showPhone ? "Ocultar telefone" : "Mostrar telefone"}
              aria-pressed={showPhone}
              className="text-ink-500 transition hover:text-ink-800"
              onClick={() => setShowPhone((current) => !current)}
            >
              {showPhone ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </div>
      )}

      <div className="flex gap-2">
        {editing ? (
          <>
            <Button
              variant="ghost"
              onClick={handleSave}
              loading={updateParticipant.isPending}
              disabled={
                !draft.name.trim() || !/^\d{10,11}$/.test(draft.phoneNumber.trim())
              }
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
              onClick={() => deleteParticipant.mutate()}
              loading={deleteParticipant.isPending}
            >
              <Trash2 className="size-4" />
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

function maskPhoneNumber(phoneNumber: string) {
  return Array.from(phoneNumber, () => "\u2022").join(" ");
}
