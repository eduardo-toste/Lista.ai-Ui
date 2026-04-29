import { ArrowUpRight, CheckCheck, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import {
  formatRelativeItems,
  formatRelativeParticipants,
} from "@/lib/utils";
import type { ShoppingList } from "@/types/list";

interface ListCardProps {
  list: ShoppingList;
}

export function ListCard({ list }: ListCardProps) {
  const purchasedItems = list.items.filter((item) => item.purchased).length;

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Link to={`/lists/${list.id}`}>
        <Card className="h-full p-5 transition hover:border-sage-200 hover:bg-white/85">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <p className="font-display text-2xl leading-tight text-ink-900">
                {list.name}
              </p>
              <div className="flex flex-wrap gap-2">
                <Tag>{formatRelativeItems(list.items.length)}</Tag>
                <Tag className="bg-cream-100 text-ink-700">
                  {formatRelativeParticipants(list.participants.length)}
                </Tag>
              </div>
            </div>
            <div className="rounded-full bg-paper-50 p-2 text-sage-700">
              <ArrowUpRight className="size-4" />
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-2 text-sm text-ink-600">
              <CheckCheck className="size-4 text-sage-700" />
              <span>{purchasedItems} comprados</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-ink-600">
              <Users className="size-4 text-terracotta-400" />
              <span>
                {list.participants.map((participant) => participant.name).join(", ") ||
                  "lista pessoal"}
              </span>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}
