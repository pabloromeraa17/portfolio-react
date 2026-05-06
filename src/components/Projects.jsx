import { motion } from "framer-motion"
import { projects } from "../data/projects"

export default function Projects({t}) {
  return (
    <section id="projects" className="projects">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {t.projects.title}
      </motion.h2>
      {projects.length === 0 ? (
        <motion.div
          className="coming-soon"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3>{t.projects.soon}🚀</h3>
          <p>
            {t.projects.p1}
          </p>
        </motion.div>
      ) : (
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index}>{project.title}</div>
          ))}
        </div>
      )}

      {/*<div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="project-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ y: -8 }}
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <span className="tech">
              {project.tech.join(" · ")}
            </span>
          </motion.div>
        ))}
        </div>*/}
    </section>
  )
}