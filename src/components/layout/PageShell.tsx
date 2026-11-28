import type { ReactNode } from 'react'

type PageShellProps = {
  children: ReactNode
}

export function PageShell({ children }: PageShellProps) {
  return (
    <main className="frame page-main" id="conteudo" tabIndex={-1}>
      {children}
    </main>
  )
}
