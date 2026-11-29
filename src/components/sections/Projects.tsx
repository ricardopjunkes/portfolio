import { Boxes, ExternalLink, Github, LayoutDashboard, ZoomIn } from 'lucide-react'
import { featuredProjects, type Project } from '../../data/portfolio'
import { Card } from '../ui/Card'

const projectIcons = { riftlab: null, finantrack: null, zenith: LayoutDashboard, estoque: Boxes }

function ProjectCard({ project }: { project: Project }) {
  const Icon = projectIcons[project.id]
  const { screenshot } = project

  return (
    <Card as="article" className={`project project-${project.id}`} aria-labelledby={`${project.id}-title`}>
      {screenshot && (
        <div className="project-media">
          <img src={screenshot.preview} alt={screenshot.alt} width={screenshot.width} height={screenshot.height} loading="lazy" decoding="async" />
          <a className="project-zoom" href={screenshot.src} target="_blank" rel="noopener"
            aria-label={`Ampliar captura de ${project.title} (nova aba)`}>
            <ZoomIn size={16} aria-hidden="true" /> Ampliar captura
          </a>
        </div>
      )}
      <div className="project-body">
        {Icon && <span className="project-mark" aria-hidden="true"><Icon size={21} strokeWidth={1.6} /></span>}
        <p className="eyebrow">{project.category}</p>
        <h3 id={`${project.id}-title`}>{project.title}</h3>
        <p>{project.description}</p>
        {project.contribution && (
          <p className="project-contribution"><strong>Minha contribuição</strong>{project.contribution}</p>
        )}
        <ul className="project-tags" aria-label="Tecnologias do projeto">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <ul className="project-highlights" aria-label="Diferenciais técnicos">
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
        {(project.repository || project.demo) && (
          <div className="mt-auto flex flex-wrap gap-2">
            {project.repository && (
              <a className="action project-repository" href={project.repository} aria-label={`Repositório de ${project.title} no GitHub`}>
                <Github size={16} aria-hidden="true" /> Ver repositório
              </a>
            )}
            {project.demo && (
              <a className="action action-secondary" href={project.demo}>
                <ExternalLink size={16} aria-hidden="true" /> Acessar demo
              </a>
            )}
          </div>
        )}
      </div>
    </Card>
  )
}

export function Projects() {
  return (
    <section id="projetos" className="portfolio-section" aria-labelledby="projects-title">
      <h2 className="section-title" id="projects-title">Projetos em destaque</h2>
      <div className="bento project-grid">
        {featuredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  )
}
