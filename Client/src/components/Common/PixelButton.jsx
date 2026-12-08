import { Link } from 'react-router-dom'

const variants = {
    primary: 'bg-primary text-white border-ui-dark shadow-[inset_3px_3px_0_rgba(255,255,255,.25),inset_-3px_-3px_0_rgba(0,0,0,.25)]',
    gold: 'bg-gold text-ink border-ui-dark shadow-[inset_3px_3px_0_rgba(255,255,255,.45),inset_-3px_-3px_0_rgba(0,0,0,.2)]',
    stone: 'bg-[#c9cbc3] text-ink border-[#4a4a42] shadow-[inset_3px_3px_0_rgba(255,255,255,.55),inset_-3px_-3px_0_rgba(0,0,0,.2)]',
}

// Brighten and lift 2px on hover, unless the visitor prefers reduced motion
const motion = 'transition duration-250 hover:-translate-y-0.5 hover:brightness-108 motion-reduce:transition-none motion-reduce:hover:translate-y-0'

/** Bevelled game-style button. Pass `to` for an app link, `href` for an external one (new tab), otherwise it renders a <button>. */
export default function PixelButton({ to, href, variant = 'primary', small = false, className = '', ...rest }) {
    const size = small ? 'px-4 py-3 text-sm md:px-5.5 md:text-base' : 'px-7 py-4'
    const cls = `inline-block cursor-pointer border-2 text-center font-semibold whitespace-nowrap disabled:cursor-wait disabled:opacity-70 ${motion} ${size} ${variants[variant]} ${className}`

    if (href) return <a href={href} target="_blank" rel="noreferrer" className={cls} {...rest} />
    return to ? <Link to={to} className={cls} {...rest} /> : <button className={cls} {...rest} />
}
