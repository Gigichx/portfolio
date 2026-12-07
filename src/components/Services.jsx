import { useCallback, useEffect, useRef, useState } from 'react';
import { services, servicesCta } from '../data.js';
import Icon from './Icon.jsx';

const slides = [...services, servicesCta];

const getPerView = () => {
    if (window.matchMedia('(max-width: 680px)').matches) return 1;
    if (window.matchMedia('(max-width: 1024px)').matches) return 2;
    return 3;
};

export default function Services() {
    const sectionRef = useRef(null);
    const trackRef = useRef(null);

    const [perView, setPerView] = useState(getPerView);
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const [visible, setVisible] = useState(false);
    const [withMotion, setWithMotion] = useState(false);

    const maxIndex = Math.max(0, slides.length - perView);

    // valori letti dal DOM dentro i callback: sempre aggiornati, senza dipendenze
    const maxIndexRef = useRef(maxIndex);
    maxIndexRef.current = maxIndex;

    // posizione "normalizzata" (in card, non in pixel): sopravvive ai cambi di layout
    const positionRef = useRef(0);

    useEffect(() => {
        setWithMotion(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }, []);

    // larghezza di una card + gap, letta dal CSS (nessun valore scritto a mano)
    const getStep = useCallback(() => {
        const track = trackRef.current;
        if (!track || !track.children.length) return 0;
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        return track.children[0].getBoundingClientRect().width + gap;
    }, []);

    /**
     * Riallinea indice, scroll e pallini sulla stessa card.
     * Usa la posizione normalizzata salvata prima del cambio di layout,
     * così passando da 3 a 2 a 1 card resta visibile la stessa card.
     */
    const realign = useCallback(() => {
        const track = trackRef.current;
        const step = getStep();
        if (!track || !step) return;

        const stored = positionRef.current;
        const fromDom = track.scrollLeft / step;
        const base = Number.isFinite(stored) && stored > 0 ? stored : fromDom;
        const target = Math.max(0, Math.min(Math.round(base), maxIndexRef.current));

        track.scrollTo({ left: target * step, behavior: 'auto' });
        positionRef.current = target;
        setIndex(target);
    }, [getStep]);

    const goTo = useCallback(
        (target) => {
            const track = trackRef.current;
            const step = getStep();
            if (!track || !step) return;

            const clamped = Math.max(0, Math.min(target, maxIndexRef.current));
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            positionRef.current = clamped;
            track.scrollTo({
                left: clamped * step,
                behavior: reduce ? 'auto' : 'smooth'
            });
            setIndex(clamped);
        },
        [getStep]
    );

    // trascinamento con dito / rotella: l'indice segue la posizione reale
    const handleScroll = () => {
        const track = trackRef.current;
        const step = getStep();
        if (!track || !step) return;

        const raw = track.scrollLeft / step;
        positionRef.current = raw;
        setIndex(Math.max(0, Math.min(Math.round(raw), maxIndexRef.current)));
    };

    /* ---------------------------------------------------------------
       Cambio di breakpoint: le card cambiano larghezza, quindi lo
       scrollLeft in pixel non corrisponde più all'indice. Realign dopo
       il render (maxIndex già aggiornato).
       --------------------------------------------------------------- */
    useEffect(() => {
        realign();
    }, [perView, realign]);

    /* ---------------------------------------------------------------
       Cambio di larghezza dentro lo stesso breakpoint (finestra
       ridimensionata): stessa cosa, appena la misura è stabile.
       --------------------------------------------------------------- */
    useEffect(() => {
        const track = trackRef.current;
        if (!track || typeof ResizeObserver === 'undefined') return;

        let lastStep = getStep();
        let frame = 0;

        const observer = new ResizeObserver(() => {
            const step = getStep();
            if (!step || Math.abs(step - lastStep) < 1) return;
            lastStep = step;
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(realign);
        });

        observer.observe(track);
        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [getStep, realign]);

    // breakpoint seguito con matchMedia
    useEffect(() => {
        const mobile = window.matchMedia('(max-width: 680px)');
        const tablet = window.matchMedia('(max-width: 1024px)');

        const update = () => setPerView(mobile.matches ? 1 : tablet.matches ? 2 : 3);

        mobile.addEventListener('change', update);
        tablet.addEventListener('change', update);
        return () => {
            mobile.removeEventListener('change', update);
            tablet.removeEventListener('change', update);
        };
    }, []);

    // autoplay: solo con motion attivo, solo se la sezione è a schermo, in pausa su hover/focus
    useEffect(() => {
        if (!withMotion || paused || !visible || maxIndex === 0) return;
        const timer = setInterval(() => {
            goTo(index >= maxIndexRef.current ? 0 : index + 1);
        }, 6000);
        return () => clearInterval(timer);
    }, [index, paused, visible, maxIndex, withMotion, goTo]);

    // l'autoplay non deve girare fuori schermo
    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;
        const observer = new IntersectionObserver(
            (entries) => setVisible(entries[0].isIntersecting),
            { threshold: 0.3 }
        );
        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    const handleKeyDown = (event) => {
        if (event.key === 'ArrowRight') {
            event.preventDefault();
            goTo(index + 1);
        }
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            goTo(index - 1);
        }
    };

    const pad = (value) => String(value).padStart(2, '0');

    return (
        <section className="section" id="services" ref={sectionRef}>
            <div className="wrap">
                <div className="section-head" data-reveal>
                    <span className="num">02</span>
                    <h2>Servizi</h2>
                    <p className="sub">
                        Quattro aree di lavoro, un unico interlocutore. Ogni collaborazione parte da un preventivo
                        gratuito.
                    </p>
                </div>

                <div
                    className="carousel"
                    role="group"
                    aria-roledescription="carousel"
                    aria-label="Servizi"
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                    onFocus={() => setPaused(true)}
                    onBlur={() => setPaused(false)}
                >
                    <div className="carousel-controls" data-reveal>
                        <p className="carousel-status">
                            <span className="carousel-status-current">{pad(index + 1)}</span>
                            <span className="carousel-status-sep">/</span>
                            <span>{pad(maxIndex + 1)}</span>
                        </p>

                        <div className="carousel-nav">
                            <button
                                type="button"
                                className="carousel-btn"
                                onClick={() => goTo(index - 1)}
                                disabled={index === 0}
                                aria-label="Servizio precedente"
                            >
                                <Icon name="chevron-left" />
                            </button>
                            <button
                                type="button"
                                className="carousel-btn"
                                onClick={() => goTo(index + 1)}
                                disabled={index >= maxIndex}
                                aria-label="Servizio successivo"
                            >
                                <Icon name="chevron-right" />
                            </button>
                        </div>
                    </div>

                    <div
                        className="carousel-track"
                        ref={trackRef}
                        onScroll={handleScroll}
                        onKeyDown={handleKeyDown}
                        tabIndex={0}
                        role="list"
                        aria-label="Elenco dei servizi, usa le frecce per scorrere"
                    >
                        {slides.map((slide, position) => {
                            const isCta = slide.id === 'cta';
                            return (
                                <article
                                    className={`slide${isCta ? ' slide--cta' : ''}`}
                                    key={slide.id}
                                    role="listitem"
                                    aria-roledescription="slide"
                                    aria-label={`${position + 1} di ${slides.length}`}
                                >
                                    <div className="slide-icon">
                                        <Icon name={isCta ? 'arrow-right' : slide.icon} />
                                    </div>

                                    <h3>{slide.title}</h3>
                                    <p>{slide.text}</p>

                                    {slide.items && (
                                        <ul className="tick">
                                            {slide.items.map((item) => (
                                                <li key={item}>
                                                    <Icon name="check" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    <a className="slide-link" href={isCta ? slide.href : '#contact'}>
                                        {isCta ? slide.label : 'Richiedi info'}
                                        <Icon name="arrow-right" />
                                    </a>
                                </article>
                            );
                        })}
                    </div>

                    <div className="carousel-dots">
                        {Array.from({ length: maxIndex + 1 }, (_, dot) => (
                            <button
                                key={dot}
                                type="button"
                                className={`carousel-dot${dot === index ? ' is-active' : ''}`}
                                onClick={() => goTo(dot)}
                                aria-label={`Vai al servizio ${dot + 1}`}
                                aria-current={dot === index ? 'true' : undefined}
                            />
                        ))}
                    </div>

                    <p className="sr-only" aria-live="polite">
                        {`Servizio ${index + 1} di ${maxIndex + 1}: ${slides[index]?.title ?? ''}`}
                    </p>
                </div>
            </div>
        </section>
    );
}