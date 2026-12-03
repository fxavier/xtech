import { useState, type FormEvent } from 'react'

const cols = [
  { title: 'Soluções', links: [['#solucoes', 'Sistemas SaaS'], ['#solucoes', 'Sob Medida'], ['#solucoes', 'IA Aplicada'], ['#solucoes', 'Engenharia de Dados']] },
  { title: 'Empresa', links: [['#processo', 'Processo'], ['#cases', 'Cases'], ['#diagnostico', 'Diagnóstico'], ['#contato', 'Contato']] },
]

const year = new Date().getFullYear()

export function Footer() {
  const [done, setDone] = useState(false)
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    e.currentTarget.reset()
    setDone(true)
  }

  return (
    <footer className="bg-inverse-surface text-inverse-on-surface border-t border-outline/30">
      <div className="container-x py-12 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="w-9 h-9 rounded bg-primary-container text-on-primary-container flex items-center justify-center font-display font-semibold text-lg">xT</span>
              <span className="font-display font-semibold text-xl">xTech</span>
            </div>
            <p className="text-sm text-inverse-on-surface/80 max-w-xs text-pretty">Engenharia de sistemas SaaS, software sob medida, inteligência artificial e dados em produção.</p>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="md:col-span-2 flex flex-col gap-2">
              <h3 className="text-base font-semibold">{c.title}</h3>
              {c.links.map(([href, label]) => (
                <a key={label} href={href} className="text-sm text-inverse-on-surface/80 hover:text-inverse-on-surface transition-colors">{label}</a>
              ))}
            </div>
          ))}

          <div className="md:col-span-4 flex flex-col gap-2">
            <h3 className="text-base font-semibold">Newsletter técnica</h3>
            <p className="text-sm text-inverse-on-surface/80">Notas de arquitetura, IA e engenharia de dados uma vez por mês.</p>
            <form onSubmit={submit} className="flex items-center gap-2">
              <input
                type="email"
                required
                aria-label="Seu e-mail corporativo"
                placeholder={done ? 'Inscrição confirmada!' : 'nome@empresa.com.br'}
                className="flex-1 min-w-0 bg-surface-lowest text-on-surface border border-outline-variant rounded px-3 py-2 text-sm placeholder:text-on-surface-variant focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              />
              <button type="submit" className="bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary px-4 py-2 rounded text-[13px] font-medium transition-colors duration-150">
                Subscrever
              </button>
            </form>
          </div>
        </div>

        <div className="pt-6 border-t border-outline/30 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-inverse-on-surface/70">© {year} xTech Engenharia Digital. Todos os direitos reservados.</p>
          <span className="font-mono text-xs text-inverse-on-surface/70">São Paulo • Lisboa • Remoto</span>
        </div>
      </div>
    </footer>
  )
}
