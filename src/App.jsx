import { useState } from "react"
import { texts } from "./i18n/texts"

import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import About from "./components/About"
import Projects from "./components/Projects"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import Skills from "./components/Skills"



export default function App() {
  const [lang, setLang] = useState("es")
  const t = texts[lang]

  return (
    <>
      <Navbar lang={lang} setLang={setLang} t={t} />
      <Hero t={t} />
      <About t={t} />
      <Skills t={t} />
      <Projects t={t} />
      <Contact t={t} />
      <Footer t={t}/>
    </>
  )
}