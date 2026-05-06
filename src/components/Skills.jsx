import { motion } from "framer-motion"

export default function Skills({t}) {
  return (
    <section id="skills" className="skills">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Skills
      </motion.h2>

      <div className="skills-grid">
        <SkillCard
          title={t.skills.p1}
          items={[
            "Java",
            "PHP",
            "Python",
            "JavaScript",
            "HTML",
            "XML",
            "SQL"
          ]}
        />

        <SkillCard
          title={t.skills.p2}
          items={[
            "React",
            "Node.js",
            "Django",
            "Angular",
            "Laravel"
          ]}
        />

        <SkillCard
          title={t.skills.p3}
          items={[
            "MySQL",
            "Oracle"
          ]}
        />

        <SkillCard
          title={t.skills.p4}
          items={[
            "Visual Studio Code",
            "NetBeans",
            "Eclipse"
          ]}
        />

        <SkillCard
          title={t.skills.p5}
          items={[
            "Linux",
            "Ubuntu",
            "Windows"
          ]}
        />

        <SkillCard
          title={t.skills.p6}
          items={[
            "Docker",
            "AWS",
            "Apache"
          ]}
        />
      </div>
    </section>
  )
}

function SkillCard({ title, items }) {
  return (
    <motion.div
      className="skill-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </motion.div>
  )
}