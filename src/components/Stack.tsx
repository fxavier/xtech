import { motion } from 'motion/react'
import { Icon, Reveal } from './ui'

const groups = [
  { icon: 'dns', title: 'Backend', items: ['Java', 'Rust', 'Go', 'Node.js', 'Python'] },
  { icon: 'web', title: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { icon: 'storage', title: 'Dados', items: ['PostgreSQL', 'Kafka', 'dbt', 'BigQuery', 'Snowflake'] },
  { icon: 'psychology', title: 'IA aplicada', items: ['Python', 'Vector DB', 'RAG', 'Guardrails'] },
  { icon: 'cloud', title: 'Infra & DevOps', items: ['Kubernetes', 'Docker', 'Terraform', 'gRPC'] },
]

export function Stack() {
  return (
    <section id="stack" className="container-x py-12 lg:py-20 flex flex-col gap-8">
      <Reveal className="flex flex-col gap-2 max-w-xl">
        <h2 className="display-md">Stack tecnológica</h2>
        <p className="text-base text-on-surface-variant text-pretty">Escolhemos a ferramenta pela carga de produção, não pela moda: Java e Rust onde latência e fiabilidade pesam, TypeScript onde a velocidade de entrega conta.</p>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {groups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.06} className="card p-5 flex flex-col gap-4 h-full">
            <div className="flex items-center gap-2">
              <span className="w-9 h-9 rounded bg-surface-low text-primary grid place-items-center"><Icon name={g.icon} className="text-xl" /></span>
              <h3 className="text-base font-semibold">{g.title}</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {g.items.map((t, j) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 + j * 0.04, duration: 0.25 }}
                  className="px-2.5 py-1 rounded-full font-mono text-xs border border-outline-variant bg-surface-lowest text-on-surface"
                >
                  {t}
                </motion.span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
