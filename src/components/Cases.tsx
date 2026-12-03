import { Icon, Reveal } from './ui'

const modules = [
  'Compras', 'Fornecedores', 'Inventário & Activos', 'Vendas & POS', 'Contabilidade',
  'Faturação & Tesouraria', 'Recursos Humanos', 'Projectos & Produção', 'Transporte',
  'Suporte & Tickets', 'Plataforma & Analytics',
]

const highlights = [
  { icon: 'apps', title: '11 módulos integrados', body: 'Uma venda no POS emite o documento fiscal, baixa o stock, entra na caixa e lança na contabilidade, sem redigitação.' },
  { icon: 'account_balance', title: 'PGC-NIRF, IVA, INSS e IRPS', body: 'Partidas dobradas segundo o Decreto 70/2009, apuramento mensal do IVA e folha de salários com mapas de INSS e IRPS.' },
  { icon: 'domain', title: 'SaaS multi-tenant', body: 'Empresas isoladas, cinco perfis de acesso, trilho de auditoria e subscrição Básico, Profissional ou Empresarial via Stripe.' },
  { icon: 'verified_user', title: 'Integridade fiscal', body: 'Numeração por série sem lacunas e hash de integridade encadeado em cada Factura e Factura-Recibo.' },
]

// ponytail: static mockup of the GestPro dashboard; swap for a real screenshot when one exists
function GestProMockup() {
  const kpis = [['Vendas do Mês', 'MT 580 492'], ['Valor em Stock', 'MT 5 687 375'], ['Tickets Abertos', '0'], ['Resultado', 'MT 724 106']]
  const rows = [['FAT/2026/000106', 'Paga'], ['FAT/2026/000105', 'Paga'], ['FAT/2026/000104', 'Parcial'], ['FAT/2026/000103', 'Emitida']]
  return (
    <div aria-hidden="true" className="flex h-full min-h-64 rounded-md overflow-hidden border border-outline-variant/60 bg-white dark:bg-[#0b1220] text-[10px] leading-tight shadow-card">
      <div className="hidden sm:flex w-28 shrink-0 flex-col gap-1 bg-[#1d4ed8] dark:bg-[#1e3a8a] p-2 text-white/90">
        <div className="flex items-center gap-1 font-semibold text-white mb-1"><span className="w-4 h-4 rounded bg-white text-[#1d4ed8] grid place-items-center text-[9px] font-bold">G</span>GestPro</div>
        {['Dashboard', 'Fornecedores', 'Inventário', 'Vendas & POS', 'Finanças', 'RH', 'Projectos', 'Transporte'].map((m, i) => (
          <span key={m} className={`px-1.5 py-1 rounded ${i === 0 ? 'bg-white text-[#1d4ed8] font-semibold' : ''}`}>{m}</span>
        ))}
      </div>
      <div className="flex-1 p-3 flex flex-col gap-2 text-[#334155] dark:text-[#e2e8f0]">
        <span className="font-semibold text-xs text-[#0f172a] dark:text-white">Dashboard</span>
        <div className="grid grid-cols-2 gap-1.5">
          {kpis.map(([k, v]) => (
            <div key={k} className="rounded border border-[#e2e8f0] dark:border-[#334155] p-1.5">
              <div className="text-[#64748b] dark:text-[#94a3b8]">{k}</div>
              <div className="font-semibold text-[#0f172a] dark:text-white tabular-nums">{v}</div>
            </div>
          ))}
        </div>
        <div className="rounded border border-[#e2e8f0] dark:border-[#334155] divide-y divide-[#e2e8f0] dark:divide-[#334155]">
          {rows.map(([n, s]) => (
            <div key={n} className="flex justify-between px-1.5 py-1 font-mono">
              <span className="text-[#1d4ed8] dark:text-[#93c5fd]">{n}</span>
              <span className={s === 'Paga' ? 'text-[#15803d] dark:text-[#4ade80]' : 'text-[#64748b] dark:text-[#94a3b8]'}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Cases() {
  return (
    <section id="cases" className="container-x py-12 lg:py-20 flex flex-col gap-8">
      <Reveal className="flex flex-col gap-2 max-w-xl">
        <h2 className="display-md">Cases em produção</h2>
        <p className="text-base text-on-surface-variant text-pretty">Um ERP completo para empresas moçambicanas, desenhado, construído e operado pela XCodevia.</p>
      </Reveal>

      <Reveal className="card overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        <div className="p-6 lg:p-8 flex flex-col gap-5">
          <header className="flex flex-wrap items-center justify-between gap-3">
            <span className="eyebrow">SaaS B2B • ERP • Moçambique</span>
            <span className="font-mono text-xs text-success">Em produção</span>
          </header>
          <div className="flex flex-col gap-2">
            <h3 className="headline-md text-balance">GestPro: gestão empresarial num só sistema</h3>
            <p className="text-base text-on-surface-variant text-pretty">
              Da compra ao fecho do exercício: stock, POS, faturação, caixa, contabilidade, salários, frota e suporte, com cada operação registada uma vez e reflectida em todos os módulos.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {modules.map((m) => (
              <span key={m} className="px-2.5 py-1 rounded-full bg-surface-low border border-outline-variant/60 text-xs font-medium text-on-surface-variant">{m}</span>
            ))}
          </div>
        </div>
        <div className="bg-surface-low p-6 lg:p-8 border-t lg:border-t-0 lg:border-l border-outline-variant/40">
          <GestProMockup />
        </div>
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-outline-variant/40">
          {highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.08} className="p-6 flex flex-col gap-2 border-outline-variant/40 [&:not(:last-child)]:border-b sm:[&:nth-child(odd)]:border-r lg:[&:not(:last-child)]:border-r lg:border-b-0">
              <Icon name={h.icon} className="text-primary text-2xl" />
              <h4 className="text-base font-semibold">{h.title}</h4>
              <p className="text-sm leading-5 text-on-surface-variant text-pretty">{h.body}</p>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
