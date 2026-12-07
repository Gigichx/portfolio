import { credentials, tools, values } from '../data.js';
import Icon from './Icon.jsx';

export default function About() {
    return (
        <section className="section" id="about">
            <div className="wrap">
                <div className="section-head" data-reveal>
                    <span className="num">01</span>
                    <h2>Chi sono</h2>
                    <p className="sub">
                        Full-stack developer e creative: codice, video e design tecnico nello stesso processo.
                    </p>
                </div>

                <div className="about-grid">
                    <div className="about-main" data-reveal>
                        <h3>Luigi — developer &amp; creative</h3>

                        <p>
                            Mi occupo di <strong>sviluppo web</strong>, <strong>automazioni</strong> e{' '}
                            <strong>produzione video</strong> per PMI e professionisti.
                        </p>

                        <p>
                            Il mio approccio unisce competenze tecniche solide con attenzione al design e alla
                            user experience. Ogni progetto è sviluppato su misura, senza template preconfezionati.
                        </p>

                        <ul className="values">
                            {values.map((value) => (
                                <li key={value}>{value}</li>
                            ))}
                        </ul>

                        <a className="btn btn-solid" href="#contact">
                            Avvia un progetto
                            <Icon name="arrow-right" />
                        </a>
                    </div>

                    <aside className="about-side" data-reveal>
                        <div className="side-block">
                            <h4>Competenze</h4>
                            <ul className="cred">
                                {credentials.map((item) => (
                                    <li key={item.title}>
                                        <Icon name={item.icon} />
                                        <div>
                                            <strong>{item.title}</strong>
                                            <span>{item.text}</span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="side-block" data-reveal-chips>
                            <h4>Strumenti</h4>
                            <ul className="tools">
                                {tools.map((tool) => (
                                    <li key={tool}>{tool}</li>
                                ))}
                            </ul>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    );
}