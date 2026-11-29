import {
  BrainCircuit, Cloud, Columns3, Database, FileText, FlaskConical, GitFork,
  Layers3, LockKeyhole, Network, RefreshCw, Workflow, Zap,
} from 'lucide-react'
import { technologyGroups, type TechnologyGroup } from '../../data/portfolio'
import { Card } from '../ui/Card'

const semanticIcons = {
  network: Network, database: Database, schema: GitFork, cycle: RefreshCw,
  ai: BrainCircuit, workflow: Workflow, cloud: Cloud, document: FileText,
  lock: LockKeyhole, request: Zap, board: Columns3, test: FlaskConical,
}

function StackCategory({ name, technologies, note }: TechnologyGroup) {
  return (
    <div className="stack-group">
      <h3>{name}</h3>
      <ul className="tech-list">
        {technologies.map(({ name, logo, icon }) => {
          const Icon = icon ? semanticIcons[icon] : null

          return (
            <li key={name} className="tech">
              {Icon ? (
                <Icon className="tech-symbol" size={18} aria-hidden="true" />
              ) : (
                <img className={`tech-logo tech-logo-${logo}`} src={`/images/tech/${logo}.svg`} width={18} height={18} alt="" loading="lazy" />
              )}
              <span>{name}</span>
            </li>
          )
        })}
      </ul>
      {note && <p className="mt-3 text-sm text-muted">{note}</p>}
    </div>
  )
}

export function TechStack() {
  return (
    <Card as="section" className="stack" aria-labelledby="stack-title">
      <div className="stack-heading">
        <Layers3 className="card-icon" size={20} aria-hidden="true" />
        <h2 id="stack-title">Stack técnica</h2>
      </div>
      <div className="stack-groups">
        {technologyGroups.map((group) => <StackCategory key={group.name} {...group} />)}
      </div>
    </Card>
  )
}
