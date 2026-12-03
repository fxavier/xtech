import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Icon, Reveal } from './ui'

export function Cta() {
  const [sent, setSent] = useState(false) // ponytail: mock; swap for a POST when a backend exists

  return (
    <section id="diagnostico" className="container-x pb-20">
      <Reveal id="contato" className="bg-surface-low border border-outline-variant/60 rounded-lg p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span className="eyebrow">Próximo passo</span>
          <h2 className="display-md">Pronto para tirar seu sistema ou pipeline do papel?</h2>
          <p className="text-base text-on-surface-variant max-w-prose text-pretty">
            Agende um diagnóstico técnico de 45 minutos com um arquiteto sênior ou envie seu escopo para receber uma estimativa estruturada em até 48 horas úteis.
          </p>
        </div>

        <div className="lg:col-span-5 card p-6 flex flex-col gap-4">
          <button type="button" onClick={() => setSent(true)} className="btn-primary w-full">
            <Icon name="calendar_month" className="text-base" />
            Agendar diagnóstico
          </button>
          <button type="button" onClick={() => setSent(true)} className="btn-secondary w-full">Solicitar orçamento</button>
          <AnimatePresence>
            {sent && (
              <motion.p
                role="status"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-sm text-success text-center"
              >
                Solicitação registrada. Nossa equipe técnica entrará em contato em até 4 horas úteis.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  )
}
