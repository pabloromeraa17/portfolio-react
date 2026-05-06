import { FaLinkedin, FaGithub } from "react-icons/fa"
import { MdEmail } from "react-icons/md"

export default function Footer({t}) {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <p>{t.footer.p1}</p>
    </footer>
  )
}