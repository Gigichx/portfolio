import { useState } from 'react';
import { serviceOptions, site } from '../data.js';
import Icon from './Icon.jsx';

const FORM_ENDPOINT = 'https://formspree.io/f/xkgqgrbv';

export default function Contact() {
    const [sending, setSending] = useState(false);
    const [status, setStatus] = useState('');

    const handleSubmit = async (event) => {
        event.preventDefault();
        const form = event.currentTarget;

        setSending(true);
        setStatus('');

        try {
            const response = await fetch(FORM_ENDPOINT, {
                method: 'POST',
                body: new FormData(form),
                headers: { Accept: 'application/json' }
            });

            if (!response.ok) throw new Error(`Invio fallito (${response.status})`);

            window.location.href = 'success.html';
        } catch {
            setStatus('Invio non riuscito. Riprova o scrivimi su WhatsApp.');
            setSending(false);
        }
    };

    return (
        <section className="section" id="contact">
            <div className="wrap">
                <div className="section-head" data-reveal>
                    <span className="num">04</span>
                    <h2>Contatti</h2>
                    <p className="sub">
                        Raccontami il progetto in due righe: ti rispondo con una proposta e un preventivo entro 24
                        ore.
                    </p>
                </div>

                <div className="contact-grid">
                    <div className="contact-info" data-reveal>
                        <h3>Informazioni di contatto</h3>
                        <p>Disponibile per progetti web in {site.region} e in tutta Italia.</p>

                        <ul className="contact-list">
                            <li>
                                <Icon name="whatsapp" />
                                <div>
                                    <span>WhatsApp</span>
                                    <a href={site.whatsappUrl()} target="_blank" rel="noopener noreferrer">
                                        {site.phoneLabel}
                                    </a>
                                </div>
                            </li>
                            <li>
                                <Icon name="mail" />
                                <div>
                                    <span>Email</span>
                                    <a href={`mailto:${site.email}`}>{site.email}</a>
                                </div>
                            </li>
                            <li>
                                <Icon name="pin" />
                                <div>
                                    <span>Base</span>
                                    <b>
                                        {site.city}, {site.region} — servizi in tutta Italia
                                    </b>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <form
                        className="contact-form"
                        data-reveal
                        action={FORM_ENDPOINT}
                        method="POST"
                        onSubmit={handleSubmit}
                    >
                        <input
                            type="hidden"
                            name="_next"
                            value="https://gigichx.github.io/portfolio/success.html"
                        />

                        <div className="form-row">
                            <div className="field">
                                <label htmlFor="name">Nome</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    placeholder="Mario Rossi"
                                    autoComplete="name"
                                    required
                                />
                            </div>
                            <div className="field">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="mario@azienda.it"
                                    autoComplete="email"
                                    required
                                />
                            </div>
                        </div>

                        <div className="field">
                            <label htmlFor="service">Servizio di interesse</label>
                            <select id="service" name="service" required defaultValue="">
                                <option value="" disabled>
                                    Seleziona un servizio
                                </option>
                                {serviceOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="field">
                            <label htmlFor="message">Messaggio</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="4"
                                placeholder="Descrivi il progetto, gli obiettivi e le tempistiche."
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-solid btn-block" disabled={sending}>
                            {sending ? (
                                <>
                                    <span className="spinner" />
                                    <span>Invio in corso…</span>
                                </>
                            ) : (
                                <>
                                    <span>Invia richiesta</span>
                                    <Icon name="arrow-right" />
                                </>
                            )}
                        </button>

                        <p className="form-note">Rispondo entro 24 ore. Nessuna newsletter, nessuno spam.</p>
                        <p className="form-status" role="status" aria-live="polite">
                            {status}
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
}