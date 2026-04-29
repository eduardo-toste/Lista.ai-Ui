import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRelativeItems(count: number) {
  if (count === 0) return "sem itens";
  if (count === 1) return "1 item";
  return `${count} itens`;
}

export function formatRelativeParticipants(count: number) {
  if (count === 0) return "só você";
  if (count === 1) return "1 participante";
  return `${count} participantes`;
}
