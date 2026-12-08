// Cards lift 6px on hover, unless the visitor prefers reduced motion
export const lift = 'transition-transform duration-350 hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0'

// Grass-and-dirt band between the sky and the page, and above the footer
export function GroundStrip() {
    return <div aria-hidden="true" className="ground" />
}
