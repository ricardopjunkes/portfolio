import { useState } from 'react'
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react'
import { contacts, profile } from '../../data/portfolio'
import { Card } from '../ui/Card'

const icons = { github: Github, linkedin: Linkedin, email: Mail }

function CopyEmail() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  const Icon = status === 'copied' ? Check : Copy

  return (
    <>
      <button type="button" className="icon-action copy-action" onClick={copyEmail} aria-label="Copiar e-mail" title="Copiar e-mail">
        <Icon size={17} aria-hidden="true" />
      </button>
      <span className="copy-status" role="status">
        {status === 'copied' && 'E-mail copiado.'}
        {status === 'failed' && 'Selecione o endereço para copiar manualmente.'}
      </span>
    </>
  )
}

export function Contact() {
  return (
    <section id="contato" className="portfolio-section" aria-labelledby="contact-title">
      <h2 className="section-title" id="contact-title">Contato</h2>
      <div className="bento contact-grid">
        {contacts.map(({ id, label, detail, href }) => {
          const Icon = icons[id]
          return (
            <Card key={id} as="article" className={`contact-card contact-${id}`}>
              <a className="contact-link" href={href}>
                <Icon className="card-icon" size={20} aria-hidden="true" />
                <div>
                  <h3>{label}</h3>
                  <p>{detail}</p>
                </div>
              </a>
              {id === 'email' && <CopyEmail />}
            </Card>
          )
        })}
      </div>
    </section>
  )
}
