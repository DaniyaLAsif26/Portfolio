/** Pixel-font section title with an optional intro line - used by every home section. */
export default function SectionHeading({ title, text }) {
    return (
        <div>
            <h2 className="text-[32px] md:text-[42px]">{title}</h2>
            {text && <p className="mt-2 text-lg">{text}</p>}
        </div>
    )
}
