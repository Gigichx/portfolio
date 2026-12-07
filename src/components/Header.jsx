import { useEffect, useState } from 'react';
import { navLinks, site } from '../data.js';
import Icon from './Icon.jsx';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('home');

    // un solo handler, throttled con requestAnimationFrame
    useEffect(() => {
        let frame = 0;
        const onScroll = () => {
            if (frame) return;
            frame = requestAnimationFrame(() => {
                setScrolled(window.scrollY > 12);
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

    // sezione attiva
    useEffect(() => {
        const sections = Array.from(document.querySelectorAll('main section[id]'));
        if (!sections.length) return;
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
        );
        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    // menu mobile: blocco scroll e chiusura con Esc
    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
        const onKey = (event) => {
            if (event.key === 'Escape') setOpen(false);
        };
        document.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = '';
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);

    return (
        <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
            <div className="wrap header-inner">
                <a className="brand" href="#home" aria-label={`${site.name} — torna all'inizio`}>
                    <img src="static/CSS/IMG/logo chx.png" alt="" width="26" height="26" />
                    <span>
                        Gigi<b>CHX</b>
                    </span>
                </a>

                <nav className={`nav${open ? ' is-open' : ''}`} aria-label="Principale">
                    <ul id="navMenu">
                        {navLinks.map((link) => {
                            const isActive = link.href === `#${active}`;
                            return (
                                <li key={link.href}>
                                    <a
                                        className={`nav-link${isActive ? ' is-active' : ''}`}
                                        href={link.href}
                                        aria-current={isActive ? 'true' : undefined}
                                        onClick={() => setOpen(false)}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <a className="header-cta" href="#contact">
                    Parliamo
                    <Icon name="arrow-right" />
                </a>

                <button
                    className="nav-toggle"
                    type="button"
                    aria-expanded={open}
                    aria-controls="navMenu"
                    aria-label={open ? 'Chiudi il menu' : 'Apri il menu'}
                    onClick={() => setOpen((value) => !value)}
                >
                    <span />
                    <span />
                </button>
            </div>
        </header>
    );
}