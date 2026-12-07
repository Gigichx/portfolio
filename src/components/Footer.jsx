import { site } from '../data.js';
import Icon from './Icon.jsx';

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="wrap footer-inner">
                <p>
                    © {year} {site.name} — {site.owner} · {site.city}
                </p>

                <div className="social">
                    <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                        <Icon name="github" />
                    </a>
                    <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                        <Icon name="instagram" />
                    </a>
                    <a href={`mailto:${site.email}`} aria-label="Scrivi una email">
                        <Icon name="mail" />
                    </a>
                </div>
            </div>
        </footer>
    );
}