import { profile } from '../../data/portfolio'

export function Footer() {
  return (
    <footer className="site-footer frame">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <a href="#inicio">Voltar ao início</a>
    </footer>
  )
}
