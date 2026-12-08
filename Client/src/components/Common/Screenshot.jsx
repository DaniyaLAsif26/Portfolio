/** A project screenshot, or a labelled placeholder box until one is added. */
export default function Screenshot({ src, label, tint, className = '' }) {
    if (src) return <img src={src} alt={label} className={`w-full object-cover object-left-top ${className}`} />

    return (
        <div className={`flex w-full items-center justify-center ${className}`} style={{ background: tint }}>
            {label}
        </div>
    )
}
