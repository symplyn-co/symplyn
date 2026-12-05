import { AnimatePresence, motion } from 'framer-motion'
import type { ReactNode } from 'react'
import type { Project } from '../../data/site'

type Props = {
  projects: Project[]
  renderProject: (project: Project) => ReactNode
  reducedMotion: boolean
}

export default function FullMotionGrid({ projects, renderProject, reducedMotion }: Props) {
  return <div className="project-grid">
    <AnimatePresence initial={false} mode="popLayout">
      {projects.map(project => <motion.div key={project.slug} className="project-grid-item" layout initial={{ opacity: 0, scale: reducedMotion ? 1 : .97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: reducedMotion ? 1 : .97 }} transition={{ duration: reducedMotion ? .15 : .32, ease: 'easeOut' }}>
        {renderProject(project)}
      </motion.div>)}
    </AnimatePresence>
  </div>
}
