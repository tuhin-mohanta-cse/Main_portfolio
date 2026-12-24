import { motion } from 'framer-motion'
import { internships } from '../data/internships'
import { fadeUp, viewportOnce } from '../animations/config'
import { GitHubIcon } from '../components/Icons'
import SectionHeading from '../components/SectionHeading'

export default function Internships() {
  return (
    <section id="internships" className="internships section" aria-labelledby="internships-title">
      <div className="container">
        <SectionHeading id="internships-title" eyebrow="Experience" title="Internships" />
        <div className="intern__grid">
          {internships.map((item) => (
            <motion.article key={item.id} className="intern" variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce}>
              <p className="intern__meta">{item.period} · <strong>{item.status}</strong></p>
              <h3>{item.role}</h3>
              <p className="intern__company">{item.company}</p>

              <h4>{item.project.title}</h4>
              <p>{item.project.description}</p>
              <ul className="intern__list">
                {item.project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <p className="intern__tech">{item.project.tech.join(' · ')}</p>

              <div className="intern__actions">
                <a href={item.project.github} className="btn btn--sm" target="_blank" rel="noopener noreferrer" data-hover>
                  <GitHubIcon size={16} />
                  GitHub
                </a>
                {item.certificate && (
                  <a href={item.certificate.verify} className="btn btn--sm btn--outline" target="_blank" rel="noopener noreferrer" data-hover>
                    Verify certificate
                  </a>
                )}
              </div>
              {item.certificate && <p className="intern__cert">Certificate ID: {item.certificate.id}</p>}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
