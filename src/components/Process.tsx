import { Icon, Reveal } from './ui'

const steps = [
  { icon: 'explore', when: 'Semana 1–2', title: 'Arquitetura', body: 'Mapeamento de gargalos, desenho de domínio, modelagem de dados e cronograma fechado de entregas.' },
  { icon: 'code_blocks', when: 'Sprints de 14d', title: 'Engenharia', body: 'Desenvolvimento full-stack com código auditável, testes automatizados e demos quinzenais em homologação.' },
  { icon: 'model_training', when: 'Validação', title: 'IA & Dados', body: 'Testes de carga, avaliação de precisão em modelos de IA e contratos de esquema nos pipelines ETL.' },
  { icon: 'monitoring', when: 'Contínuo', title: 'Deploy & SLA', body: 'Infraestrutura como código, alertas de latência, SLA monitorado e evolução contínua do produto.' },
]

export function Process() {
  return (
    <section id="processo" className="bg-surface-low border-y border-outline-variant/50 py-12 lg:py-20">
      <div className="container-x flex flex-col gap-8">
        <Reveal className="flex flex-col gap-2 max-w-xl">
          <h2 className="display-md">Como entregamos em produção</h2>
          <p className="text-base text-on-surface-variant text-pretty">Ciclos curtos com visibilidade técnica desde a primeira semana até a operação assistida.</p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="card p-6 flex flex-col gap-4 h-full">
              <div className="flex items-center justify-between">
                <Icon name={s.icon} className="text-primary text-2xl" />
                <span className="font-mono text-xs text-secondary tabular-nums">{s.when}</span>
              </div>
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="text-sm leading-5 text-on-surface-variant text-pretty">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
