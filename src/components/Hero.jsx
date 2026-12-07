import { useEffect, useRef } from 'react';
import { heroFacts, site } from '../data.js';
import Icon from './Icon.jsx';

const HERO_VIDEO = 'static/video/hero-loop.mp4';

export default function Hero() {
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const connection = navigator.connection || {};
        // solo 2g/3g contano come lente: 4g e oltre devono poter caricare il video
        const slowNetwork = /^(slow-)?[23]g$/.test(connection.effectiveType || '');
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const wideScreen = window.matchMedia('(min-width: 768px)').matches;

        // su mobile o con dati ridotti resta il poster: il video non viene scaricato
        if (!wideScreen || reducedMotion || connection.saveData || slowNetwork) return;

        video.src = HERO_VIDEO;
        video.load();

        const play = () => {
            const promise = video.play();
            if (promise && promise.catch) promise.catch(() => {});
        };

        play();

        // risparmia batteria quando l'hero non è visibile
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) play();
                    else video.pause();
                });
            },
            { threshold: 0.1 }
        );
        observer.observe(video);

        return () => observer.disconnect();
    }, []);

    return (
        <section className="hero" id="home">
            <div className="hero-media" aria-hidden="true">
                <video
                    ref={videoRef}
                    className="hero-video"
                    muted
                    loop
                    playsInline
                    preload="none"
                    tabIndex={-1}
                    poster="static/CSS/IMG/hero-poster.jpg"
                />
            </div>

            <div className="wrap hero-inner">
                <span className="eyebrow" data-hero="eyebrow">
                    Web developer · Automazioni · Video — {site.city}
                </span>

                <h1 className="hero-title" data-hero="title">
                    Trasformo idee in <em>soluzioni digitali</em>
                </h1>

                <p className="hero-lead" data-hero="lead">
                    Sviluppo web, automazioni, design tecnico e video editing.
                    Lavoro con PMI e professionisti che vogliono crescere online.
                </p>

                <div className="hero-actions" data-hero="actions">
                    <a className="btn btn-solid" href="#services">
                        Scopri i servizi
                        <Icon name="arrow-right" />
                    </a>
                    <a
                        className="btn btn-ghost"
                        href={site.whatsappUrl('Ciao! Vorrei info sui tuoi servizi')}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Icon name="whatsapp" />
                        Scrivimi su WhatsApp
                    </a>
                </div>

                <dl className="hero-facts" data-hero="facts">
                    {heroFacts.map((fact) => (
                        <div key={fact.label}>
                            <dt>{fact.label}</dt>
                            <dd>{fact.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}