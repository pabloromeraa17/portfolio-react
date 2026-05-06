import { motion } from "framer-motion"
import cv from "../assets/Currículum_Pablo_Romera.pdf"

export default function Hero({ t }) {
  return (
    <section className="hero">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8 }}
      >
        {t.hero.title}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8 }}
      >
        {t.hero.subtitle}
      </motion.p>

      <motion.a
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8 }}
        href={cv}
        download
        className="btn-primary"
      >
        {t.hero.cv}
      </motion.a>
    </section>
  )
}