import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from './lib/gsap.js';
import { site } from './data.js';
import Sprite from './components/Sprite.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Portfolio from './components/Portfolio.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Icon from './components/Icon.jsx';

export default function App() {
    const rootRef = useRef(null);
    const [showTop, setShowTop] = useState(false);

    // pulsante "torna su"
    useEffect(() => {
        let frame = 0;
        const onScroll = () => {
            if (frame) return;
            frame = requestAnimationFrame(() => {
                setShowTop(window.scrollY > 600);
                frame = 0;
            });
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => {
            window.removeEventListener('scroll', onScroll);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

    // animazioni: intro della hero, reveal allo scroll, filo conduttore del video
    useEffect(() => {
        const context = gsap.context(() => {
            const media = gsap.matchMedia();

            media.add('(prefers-reduced-motion: no-preference)', () => {
                const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });

                intro
                    .from('[data-hero="eyebrow"]', { y: 14, opacity: 0, duration: 0.5 })
                    .from('[data-hero="title"]', { y: 28, opacity: 0, duration: 0.9 }, '-=0.25')
                    .from('[data-hero="lead"]', { y: 20, opacity: 0, duration: 0.7 }, '-=0.6')
                    .from(
                        '[data-hero="actions"] > *',
                        { y: 16, opacity: 0, duration: 0.6, stagger: 0.08 },
                        '-=0.5'
                    )
                    .from(
                        '[data-hero="facts"] > *',
                        { y: 14, opacity: 0, duration: 0.6, stagger: 0.06 },
                        '-=0.45'
                    );

                // reveal delle sezioni
                gsap.utils.toArray('[data-reveal]').forEach((element) => {
                    gsap.from(element, {
                        y: 30,
                        opacity: 0,
                        duration: 0.9,
                        scrollTrigger: { trigger: element, start: 'top 88%', once: true }
                    });
                });

                // chip degli strumenti in sequenza
                const chips = gsap.utils.toArray('[data-reveal-chips] li');
                if (chips.length) {
                    gsap.from(chips, {
                        y: 10,
                        opacity: 0,
                        duration: 0.4,
                        stagger: 0.03,
                        scrollTrigger: {
                            trigger: '[data-reveal-chips]',
                            start: 'top 90%',
                            once: true
                        }
                    });
                }

                // zoom leggerissimo del video mentre si scorre
                gsap.to('.hero-video', {
                    scale: 1.06,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '.hero',
                        start: 'top top',
                        end: 'bottom top',
                        scrub: true
                    }
                });
            });
        }, rootRef);

        const refresh = () => ScrollTrigger.refresh();
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(refresh).catch(() => {});
        }

        return () => context.revert();
    }, []);

    const scrollToTop = () => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    };

    return (
        <div ref={rootRef}>
            <Sprite />

            <a className="skip-link" href="#main">
                Salta al contenuto
            </a>

            <Header />

            <main id="main">
                <Hero />
                <About />
                <Services />
                <Portfolio />
                <Contact />
            </main>

            <Footer />

            <a
                className="wa-float"
                href={site.whatsappUrl('Ciao! Ho visto il tuo portfolio')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Scrivimi su WhatsApp"
            >
                <Icon name="whatsapp" />
            </a>

            <button
                className={`to-top${showTop ? ' is-visible' : ''}`}
                type="button"
                onClick={scrollToTop}
                aria-label="Torna su"
            >
                <Icon name="arrow-up" />
            </button>
        </div>
    );
}