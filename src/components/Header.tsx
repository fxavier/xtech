import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Icon } from './ui'

const links = [
  ['#solucoes', 'Soluções'],
  ['#processo', 'Processo'],
  ['#stack', 'Stack'],
  ['#cases', 'Cases'],
  ['#contato', 'Contato'],
]

function useTheme() {
  // index.html already applied the class before paint; read it back as initial state
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])
  const toggle = () =>
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark'
      localStorage.setItem('theme', next)
      return next
    })
  return { theme, toggle }
}

export function Header() {
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-surface-lowest/90 backdrop-blur border-b border-outline-variant/50">
      <div className="container-x h-16 lg:h-20 flex items-center justify-between gap-6">
        <a href="#topo" className="flex items-center gap-2 shrink-0 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
          <span className="w-9 h-9 rounded bg-primary text-on-primary flex items-center justify-center font-display font-semibold text-lg">xT</span>
          <span className="font-display font-semibold text-xl tracking-[-0.2px]">xTech</span>
        </a>

        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-8">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="text-[15px] font-semibold text-on-surface-variant hover:text-primary transition-colors duration-150">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            className="btn-secondary !px-0 w-10 h-10 !py-0"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex"
              >
                <Icon name={theme === 'dark' ? 'light_mode' : 'dark_mode'} className="text-lg" />
              </motion.span>
            </AnimatePresence>
          </button>
          <a href="#contato" className="btn-secondary hidden lg:inline-flex">Orçamento</a>
          <a href="#diagnostico" className="btn-primary hidden sm:inline-flex">
            <Icon name="calendar_month" className="text-base" />
            Agendar diagnóstico
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu de navegação'}
            aria-expanded={open}
            className="btn-secondary !px-0 w-10 h-10 !py-0 md:hidden"
          >
            <Icon name={open ? 'close' : 'menu'} className="text-lg" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Menu móvel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            className="md:hidden overflow-hidden border-t border-outline-variant/50 bg-surface-lowest"
          >
            <div className="container-x py-4 flex flex-col gap-1">
              {links.map(([href, label]) => (
                <a key={href} href={href} onClick={() => setOpen(false)} className="py-2 text-[15px] font-semibold">
                  {label}
                </a>
              ))}
              <a href="#diagnostico" onClick={() => setOpen(false)} className="py-2 text-[15px] font-semibold text-primary">
                Agendar diagnóstico
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
