import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Icon, Reveal } from './ui'

type Pillar = { id: string; eyebrow: string; title: string; icon: string; body: string; stack: string }

const filters = [
  ['todos', 'Todos'],
  ['saas', 'SaaS'],
  ['sob-medida', 'Sob Medida'],
  ['ia', 'IA Aplicada'],
  ['dados', 'Dados'],
]

const pillars: Pillar[] = [
  { id: 'saas', eyebrow: 'Plataformas multi-tenant', title: 'Sistemas SaaS Escaláveis', icon: 'cloud_done', body: 'Produtos digitais B2B completos com isolamento de dados por cliente, controle de permissões RBAC, billing recorrente e telemetria.', stack: 'Next.js • Go/Node • PostgreSQL' },
  { id: 'sob-medida', eyebrow: 'Software corporativo', title: 'Sistemas Sob Medida', icon: 'architecture', body: 'Aplicações web e portais operacionais desenhados para regras de negócio específicas, conectando ERPs, legados e gateways financeiros.', stack: 'APIs REST/gRPC • Kubernetes' },
  { id: 'ia', eyebrow: 'Automação cognitiva', title: 'IA Aplicada & Agentes', icon: 'psychology', body: 'Copilotos internos, pipelines RAG sobre documentos privados e modelos preditivos com avaliação contínua de precisão e latência.', stack: 'Python • Vector DB • Guardrails' },
  { id: 'dados', eyebrow: 'Data Lakehouse & BI', title: 'Engenharia de Dados', icon: 'hub', body: 'Ingestão em streaming, modelagem dimensional com dbt, governança de catálogo e painéis executivos confiáveis em tempo real.', stack: 'Kafka • dbt • BigQuery / Snowflake' },
]

export function Pillars() {
  const [filter, setFilter] = useState('todos')
  const visible = pillars.filter((p) => filter === 'todos' || p.id === filter)

  return (
    <section id="solucoes" className="container-x py-12 lg:py-20 flex flex-col gap-8">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-xl">
          <h2 className="display-md">Quatro pilares de engenharia</h2>
          <p className="text-base text-on-surface-variant text-pretty">Escolha uma frente técnica para explorar escopo, arquitetura e entregáveis típicos de produção.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar soluções por pilar">
          {filters.map(([id, label]) => {
            const active = id === filter
            return (
              <motion.button
                key={id}
                type="button"
                whileTap={{ scale: 0.96 }}
                aria-pressed={active}
                onClick={() => setFilter(id)}
                className={`px-4 py-2 rounded-full text-[13px] font-medium transition-colors duration-150 border ${
                  active ? 'bg-primary text-on-primary border-primary' : 'bg-surface-lowest border-outline-variant hover:border-primary'
                }`}
              >
                {label}
              </motion.button>
            )
          })}
        </div>
      </Reveal>

      <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <motion.article
              key={p.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, delay: i * 0.06, ease: [0.2, 0, 0, 1] } }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
              whileHover={{ y: -4 }}
              className="card hover:shadow-card-hover transition-shadow duration-150 p-6 lg:p-8 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-4">
                <header className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="eyebrow">{p.eyebrow}</span>
                    <h3 className="headline-md">{p.title}</h3>
                  </div>
                  <span className="w-11 h-11 rounded bg-surface-low text-primary flex items-center justify-center shrink-0">
                    <Icon name={p.icon} className="text-2xl" />
                  </span>
                </header>
                <p className="text-base text-on-surface-variant text-pretty">{p.body}</p>
              </div>
              <footer className="pt-4 border-t border-outline-variant/40 flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-on-surface-variant">{p.stack}</span>
                <a href="#diagnostico" className="group inline-flex items-center gap-1 text-[13px] font-medium text-primary hover:underline shrink-0">
                  Solicitar escopo
                  <Icon name="arrow_forward" className="text-base transition-transform duration-150 group-hover:translate-x-0.5" />
                </a>
              </footer>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
