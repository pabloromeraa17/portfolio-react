import { motion } from "framer-motion"
import { FaLinkedin } from "react-icons/fa"
import { MdEmail } from "react-icons/md"
import { FaPhoneAlt } from "react-icons/fa"

export default function Contact({t}) {
  return (
    <section id="contact" className="contact">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {t.contact.title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        {t.contact.p1}
      </motion.p>

      <motion.div
        className="contact-info"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <a href="mailto:tuemail@email.com">
            <MdEmail size={22} />
            <span>pabloromeraa17@gmail.com</span>
        </a>

        <a href="tel:+34600000000">
            <FaPhoneAlt size={22} />
            <span>+34 662 480 226</span>
        </a>

        <a
          href="https://www.linkedin.com/in/pablo-romera-gonzálvez-01559a329"
          target="_blank"
          rel="noopener noreferrer"
        >
            <FaLinkedin size={22} />
            <span>LinkedIn</span>
        </a>
      </motion.div>
    </section>
  )
}