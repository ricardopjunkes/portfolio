import { profile } from '../../data/portfolio'

const links = [
  ['#inicio', 'Início'],
  ['#sobre', 'Sobre'],
  ['#projetos', 'Projetos'],
  ['#contato', 'Contato'],
] as const

export function Header() {
  return (
    <header className="site-header frame">
      <a className="monogram" href="#inicio" aria-label={`${profile.name}, início`}>RJ<span>.</span></a>
      <nav aria-label="Navegação principal">
        <ul>{links.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
      </nav>
    </header>
  )
}
