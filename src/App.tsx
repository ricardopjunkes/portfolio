import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { PageShell } from './components/layout/PageShell'
import { Contact } from './components/sections/Contact'
import { IntroGrid } from './components/sections/IntroGrid'
import { Projects } from './components/sections/Projects'
import './styles/portfolio.css'
import './styles/projects.css'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
        <Header />
        <PageShell>
          <IntroGrid />
          <Projects />
          <Contact />
        </PageShell>
        <Footer />
      </LazyMotion>
    </MotionConfig>
  )
}
