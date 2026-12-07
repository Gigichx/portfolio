export default function Icon({ name, className = 'ico' }) {
    return (
        <svg className={className} aria-hidden="true" focusable="false">
            <use href={`#i-${name}`} />
        </svg>
    );
}