import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import profileImg from "../assets/pablo.jpg"

export default function Navbar({ lang, setLang, t }) {
  const [open, setOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="logo">
        <img src={profileImg} alt="Pablo Romera" />
        <span>Pablo Romera</span>
    </div>
    <button
    className="lang-btn"
    onClick={() => setLang(lang === "es" ? "en" : "es")}
    >
    {lang === "es" ? "EN" : "ES"}
    </button>

      {/* Links desktop */}
      <ul className="nav-links">
        <a href="#about">{t.nav.about}</a>
        <a href="#skills">{t.nav.skills}</a>
        <a href="#projects">{t.nav.projects}</a>
        <a href="#contact">{t.nav.contact}</a>
      </ul>

      {/* Botón hamburguesa */}
      <div
        className={`burger ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
        <span />
      </div>

      {/* Menú móvil */}
      <AnimatePresence>
        {open && (
          <motion.ul
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <li><a onClick={() => setOpen(false)} href="#about">Sobre mí</a></li>
            <li><a onClick={() => setOpen(false)} href="#projects">Proyectos</a></li>
            <li><a onClick={() => setOpen(false)} href="#contact">Contacto</a></li>
          </motion.ul>
        )}
      </AnimatePresence>
    </nav>
  )
}