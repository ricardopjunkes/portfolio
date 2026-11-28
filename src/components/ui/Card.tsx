import { useReducedMotion, type HTMLMotionProps } from 'motion/react'
import * as m from 'motion/react-m'

type CardProps = Omit<HTMLMotionProps<'div'>, 'ref'> & {
  as?: 'div' | 'article' | 'section'
}

const elements = { div: m.div, article: m.article, section: m.section }

export function Card({ as = 'div', className, ...props }: CardProps) {
  const Element = elements[as]
  const reducedMotion = useReducedMotion()
  const classes = 'bento-card min-w-0 rounded-panel border border-edge bg-card'

  return (
    <Element
      className={className ? `${classes} ${className}` : classes}
      initial={reducedMotion ? false : { opacity: 0.75, y: 9 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: reducedMotion ? 0 : 0.36, ease: 'easeOut' }}
      {...props}
    />
  )
}
