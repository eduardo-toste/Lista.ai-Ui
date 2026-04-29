import { LoaderCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";

interface LoadingModalProps {
  open: boolean;
  title: string;
  description: string;
}

export function LoadingModal({
  open,
  title,
  description,
}: LoadingModalProps) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="loading-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/16 px-4 backdrop-blur-md"
          aria-live="polite"
          aria-busy="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-md"
          >
            <Card className="overflow-hidden border-white/80 bg-white/88 p-0 shadow-[0_28px_80px_rgba(39,39,34,0.18)]">
              <div className="bg-gradient-to-r from-sage-700 via-sage-600 to-terracotta-400 p-5 text-cream-50">
                <div className="flex size-11 items-center justify-center rounded-full bg-white/14">
                  <LoaderCircle className="size-5 animate-spin" />
                </div>
                <p className="mt-4 font-display text-3xl leading-none">{title}</p>
                <p className="mt-3 text-sm leading-7 text-cream-100">
                  {description}
                </p>
              </div>

              <div className="flex items-center gap-3 px-5 py-4 text-sm text-ink-600">
                <span className="size-2 rounded-full bg-sage-500" />
                Atualizando a interface para refletir a operação.
              </div>
            </Card>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
