import { Download, Github, GraduationCap, Linkedin, MapPin } from 'lucide-react'
import { profile } from '../../data/portfolio'
import { Card } from '../ui/Card'
import { TechStack } from './TechStack'

export function IntroGrid() {
  return (
    <div className="bento intro-grid" id="inicio" tabIndex={-1}>
      <Card as="section" className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="availability"><span aria-hidden="true" />{profile.availability}</p>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="action" href="#projetos">Ver projetos</a>
            <a className="action action-secondary" href={profile.resume.src} download={profile.resume.filename}>
              <Download size={16} aria-hidden="true" /> Baixar currículo
            </a>
          </div>
        </div>
        <div className="hero-aside">
          <div className="portrait-frame">
            <img {...profile.portrait} alt={`Retrato de ${profile.name}`} />
          </div>
          <div className="hero-socials">
            <a className="icon-action" href={profile.github.url} aria-label={`GitHub de ${profile.name}`}>
              <Github size={17} aria-hidden="true" />
            </a>
            <a className="icon-action" href={profile.linkedin} aria-label={`LinkedIn de ${profile.name}`}>
              <Linkedin size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </Card>
      <Card as="section" id="sobre" className="about" aria-labelledby="about-title">
        <GraduationCap className="card-icon" size={20} aria-hidden="true" />
        <h2 id="about-title">Sobre mim</h2>
        <p>{profile.about}</p>
        <div className="education">
          <strong>{profile.institution}</strong>
          <span>{profile.education}</span>
        </div>
      </Card>
      <Card as="section" className="location" aria-labelledby="location-title">
        <div className="map-art" aria-hidden="true">
          <span className="map-mainland" /><span className="map-island" />
          <MapPin className="map-pin" size={21} />
        </div>
        <div className="location-content">
          <p className="eyebrow">Localização</p>
          <h2 id="location-title">{profile.city}</h2>
          <p>{profile.region}</p>
        </div>
      </Card>
      <TechStack />
    </div>
  )
}
