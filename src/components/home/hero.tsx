import { ArrowRight, Plus, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";

export function Hero() {
  return (
    <Card className="overflow-hidden p-6 sm:p-8 lg:p-10">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <Tag className="bg-terracotta-50 text-terracotta-500">
            compras organizadas com toque inteligente
          </Tag>
          <div className="space-y-4">
            <h1 className="max-w-3xl font-display text-5xl leading-[1.02] text-ink-900 sm:text-6xl">
              Uma lista de compras que parece feita para a sua casa.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-ink-700 sm:text-lg">
              Crie listas manuais com ritmo e clareza ou transforme uma receita
              em compras prontas com a experiência mais especial do produto.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              to="/lists/smart"
              className={buttonStyles("accent") + " sm:min-w-52"}
            >
              <Sparkles className="size-4" />
              Criar lista inteligente
              <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/lists/new"
              className={buttonStyles("secondary") + " sm:min-w-44"}
            >
              <Plus className="size-4" />
              Criar lista manual
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="relative"
        >
          <div className="absolute -left-4 top-8 h-32 w-32 rounded-full bg-butter-200/70 blur-3xl" />
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-sage-200/70 blur-3xl" />
          <div className="relative rounded-[2rem] border border-white/70 bg-gradient-to-br from-cream-50 via-paper-50 to-sage-50 p-5 shadow-panel">
            <div className="rounded-[1.6rem] border border-white/80 bg-white/90 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-ink-900">
                    Jantar de domingo
                  </p>
                  <p className="text-xs text-ink-500">lista inteligente</p>
                </div>
                <Tag>7 itens</Tag>
              </div>
              <div className="mt-5 space-y-3">
                {[
                  "Tomate italiano",
                  "Massa fresca",
                  "Parmesão",
                  "Manjericão",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl bg-paper-50 px-3 py-3"
                  >
                    <div className="flex size-7 items-center justify-center rounded-full border border-sage-200 bg-white text-xs font-bold text-sage-700">
                      {index + 1}
                    </div>
                    <span className="text-sm text-ink-800">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-3xl bg-sage-700 px-4 py-4 text-cream-50">
                <p className="text-sm font-semibold">
                  Receita detectada e organizada automaticamente
                </p>
                <p className="mt-1 text-xs text-cream-100/90">
                  ingredientes agrupados com a leveza de um app doméstico bem
                  desenhado
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Card>
  );
}
