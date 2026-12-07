/**
 * Tutti i contenuti del sito in un unico posto.
 * Se cambi un testo, un contatto o un progetto, si aggiorna ovunque.
 */

export const site = {
    name: 'GigiCHX',
    owner: 'Luigi Lattanzio',
    role: 'Web developer & creative',
    city: 'Bari',
    region: 'Puglia',
    email: 'lattanzio.luigi.business@gmail.com',
    phoneLabel: '+39 371 477 4763',
    phone: '393714774763',
    github: 'https://github.com/gigichx',
    instagram: 'https://www.instagram.com/_luigi_lattanzio_/',
    whatsappUrl: (text) =>
        `https://wa.me/393714774763${text ? `?text=${encodeURIComponent(text)}` : ''}`
};

export const navLinks = [
    { href: '#about', label: 'Chi sono' },
    { href: '#services', label: 'Servizi' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#contact', label: 'Contatti' }
];

export const heroFacts = [
    { label: 'Base', value: 'Bari, Puglia' },
    { label: 'Risposta', value: 'Entro 24 ore' },
    { label: 'Focus', value: 'Siti web & automazioni' },
    { label: 'Progetti', value: 'Su misura, no template' }
];

export const services = [
    {
        id: 'web',
        icon: 'code',
        title: 'Sviluppo web',
        text: 'Landing page, siti dinamici, e-commerce e web app su misura per il tuo business.',
        items: ['Landing page & portfolio', 'E-commerce custom', 'Web app & dashboard', 'Manutenzione siti']
    },
    {
        id: 'automazioni',
        icon: 'bot',
        title: 'Automazioni & script',
        text: 'Elimina i task ripetitivi e ottimizza i flussi di lavoro con soluzioni automatizzate.',
        items: ['Bot Telegram / Discord', 'Web scraping', 'Automazione Excel / CSV', 'Integrazione API']
    },
    {
        id: 'video',
        icon: 'film',
        title: 'Video editing',
        text: 'Post-produzione professionale per contenuti video di qualità e impatto visivo.',
        items: ['Montaggio professionale', 'Color grading', 'Motion graphics', 'Video promozionali']
    },
    {
        id: 'design',
        icon: 'cube',
        title: 'Design tecnico & 3D',
        text: 'Modellazione e rendering per progetti tecnici, architettonici e industriali.',
        items: ['CAD 2D (ICDL)', 'Modellazione 3D', 'Rendering fotorealistici', 'Planimetrie tecniche']
    }
];

export const servicesCta = {
    id: 'cta',
    title: 'Hai un progetto diverso?',
    text: 'Raccontami cosa ti serve: se posso farlo, ti mando un preventivo entro 24 ore.',
    label: 'Parliamone',
    href: '#contact'
};

export const credentials = [
    {
        icon: 'code',
        title: 'Sviluppo web & automazioni',
        text: 'Siti, e-commerce, bot e script personalizzati'
    },
    {
        icon: 'film',
        title: 'Video production',
        text: 'Editing, color grading, motion graphics'
    },
    {
        icon: 'cube',
        title: 'Design tecnico',
        text: 'CAD 2D (ICDL), modellazione 3D, rendering'
    }
];

export const values = [
    'Comunicazione diretta e trasparente',
    'Soluzioni personalizzate, no template',
    'Supporto post-consegna incluso',
    'Assistenza tecnica gratuita',
    'Garanzia di soddisfazione'
];

export const tools = [
    'HTML5', 'CSS3', 'JavaScript', 'Python', 'PHP', 'MySQL',
    'AutoCAD', 'Blender', 'DaVinci Resolve', 'After Effects', 'Git', 'GitHub'
];

export const projects = [
    {
        id: 'caponio',
        tag: 'Sito vetrina',
        title: 'Caponio Events',
        text: "Sito per un'agenzia di eventi: impaginazione editoriale, sezioni animate e contatti rapidi da mobile.",
        tags: ['HTML', 'CSS', 'JavaScript'],
        url: 'https://gigichx.github.io/sitoCaponioEvents/',
        image: 'static/CSS/IMG/504201617_122131284686668829_8649897990194310644_n.jpg',
        alt: 'Anteprima del sito Caponio Events'
    },
    {
        id: 'vinciconcorsi',
        tag: 'Sito multipagina',
        title: 'Vinciconcorsi',
        text: 'Preparazione ai concorsi per Carabinieri, Polizia e Finanza: quattro percorsi, manuali PDF, caroselli video e recensioni, FAQ e contatto diretto su WhatsApp.',
        tags: ['Multipagina', 'SEO', 'WhatsApp CTA'],
        url: 'https://vinciconcorsi.com',
        image: 'static/CSS/IMG/vinciconcorsi-cover.jpg',
        alt: 'Anteprima della home di vinciconcorsi.com'
    }
];

export const serviceOptions = [
    { value: 'landing', label: 'Landing page' },
    { value: 'ecommerce', label: 'E-commerce' },
    { value: 'automation', label: 'Automazione' },
    { value: 'editing', label: 'Video editing' },
    { value: 'design', label: 'Design tecnico & 3D' },
    { value: 'altro', label: 'Altro' }
];