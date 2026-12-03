import { motion } from 'motion/react'
import { Icon, Reveal } from './ui'
import { HeroBackdrop } from './HeroBackdrop'

const tags = ['Plataformas SaaS B2B', 'Sistemas Sob Medida', 'Agentes & RAG Corporativo', 'Lakehouse & ETL Real-Time']
const checks = [
  'Sistemas SaaS multi-tenant com faturamento e SSO corporativo',
  'Engenharia de dados e Lakehouse com latência sub-minuto',
  'Software sob medida integrado a ERPs, CRMs e APIs legadas',
  'Modelos de IA aplicada com auditoria, RAG e controle de custo',
]

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.2, 0, 0, 1] as const } } }

export function Hero() {
  return (
    <>
      <section className="relative bg-inverse-surface overflow-hidden">
        <HeroBackdrop />
        <div className="absolute inset-0 bg-inverse-surface/55 lg:hidden" />
        <div className="absolute inset-0 bg-gradient-to-r from-inverse-surface/90 via-inverse-surface/50 to-inverse-surface/10" />

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="relative z-10 container-x pt-12 lg:pt-20 pb-24 lg:pb-28 flex flex-col gap-8"
        >
          <div className="max-w-2xl flex flex-col gap-6">
            <motion.div variants={item} className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-primary-container/85 border border-inverse-primary/30 text-white">
              <Icon name="verified" className="text-base" />
              <span className="font-mono text-xs tracking-[0.2px]">ENGENHARIA DE PRODUÇÃO • SLA 99,98%</span>
            </motion.div>

            <motion.h1 variants={item} className="font-display font-bold text-white text-balance text-[32px] leading-[38px] tracking-[-0.6px] lg:text-[56px] lg:leading-[62px] lg:tracking-[-1.2px]">
              Sistemas SaaS, IA e Dados. Engenharia sob medida.
            </motion.h1>

            <motion.p variants={item} className="text-base lg:text-lg lg:leading-7 text-white/85 max-w-prose text-pretty">
              Arquitetamos plataformas multi-tenant, software corporativo sob medida, agentes de inteligência artificial e pipelines de dados para operações que não podem parar.
            </motion.p>

            <motion.div variants={item} className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
              <a href="#diagnostico" className="btn-primary focus-visible:outline-inverse-primary">Agendar diagnóstico</a>
              <a href="#solucoes" className="btn border border-white/30 text-white hover:bg-white/10 focus-visible:outline-inverse-primary">Explorar soluções</a>
            </motion.div>
          </div>

          <motion.div variants={item} className="flex flex-wrap items-center gap-2">
            {tags.map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-[13px] font-medium text-white/90">{t}</span>
            ))}
          </motion.div>
        </motion.div>
      </section>

      <section className="relative z-20 -mt-14 container-x">
        <Reveal className="card p-6 lg:p-8 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="headline-md">xTech Engenharia Digital</h2>
            <p className="font-mono text-xs text-primary">Fintechs • Indústria • Varejo • Saúde</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {checks.map((c) => (
              <div key={c} className="flex items-start gap-2">
                <Icon name="check_circle" className="text-primary text-lg shrink-0 mt-0.5" />
                <span className="text-base text-on-surface-variant">{c}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  )
}
