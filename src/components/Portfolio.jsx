import { projects } from '../data.js';
import Icon from './Icon.jsx';

export default function Portfolio() {
    return (
        <section className="section" id="portfolio">
            <div className="wrap">
                <div className="section-head" data-reveal>
                    <span className="num">03</span>
                    <h2>Portfolio</h2>
                    <p className="sub">
                        Progetti realizzati end-to-end: struttura, design, sviluppo e messa online.
                    </p>
                </div>

                <div className="projects">
                    {projects.map((project) => (
                        <article className="project" key={project.id} data-reveal>
                            <div className="project-media">
                                <img
                                    src={project.image}
                                    alt={project.alt}
                                    width="1200"
                                    height="900"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>

                            <div className="project-body">
                                <p className="project-meta">{project.tag}</p>

                                <h3>
                                    <a href={project.url} target="_blank" rel="noopener noreferrer">
                                        {project.title}
                                    </a>
                                </h3>

                                <p>{project.text}</p>

                                <ul className="tags">
                                    {project.tags.map((tag) => (
                                        <li key={tag}>{tag}</li>
                                    ))}
                                </ul>

                                <a
                                    className="project-link"
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Visita il sito
                                    <Icon name="external" />
                                </a>
                            </div>
                        </article>
                    ))}
                </div>

                <p className="projects-note" data-reveal>
                    Altri progetti disponibili su richiesta — <a href="#contact">contattami</a>.
                </p>
            </div>
        </section>
    );
}