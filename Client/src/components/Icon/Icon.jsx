/** Pixel-art icons: [viewBox, ...[path, fill]]. Usage: <Icon name="chest" size={48} /> */
const icons = {
    gem: ['0 0 8 8', ['M2 1h4v1h1v2H6v1H5v1H3V5H2V4H1V2h1z', '#8fd6c4'], ['M2 2h2v1H2z', '#d9f5ee']],
    chest: ['0 0 8 8', ['M2 1h4v2H5V2H3v1H2z', '#55554e'], ['M0 3h8v5H0z', '#8c6d4b'], ['M0 5h8v1H0z', '#6d5439'], ['M3 4h2v3H3z', '#e6c577']],
    pickaxe: ['0 0 8 8', ['M1 0h4v1h2v2h1v4H7V4H6V3H5V2H4V1H1z', '#4f9fb5'], ['M4 3h1v1H4zM3 4h1v1H3zM2 5h1v1H2zM1 6h1v1H1zM0 7h1v1H0z', '#7a5f49']],
    arrow: ['0 0 8 6', ['M0 2h5V0h1v1h1v1h1v2H7v1H6v1H5V4H0z', '#6f6f67']],
    cloud: ['0 0 12 4', ['M3 0h4v1h2v1h3v2H0V2h1V1h2z', '#fff']],
    menu: ['0 0 8 7', ['M0 0h8v1H0zM0 3h8v1H0zM0 6h8v1H0z', 'currentColor']],
}

// Decorative unless given a role (e.g. role="img" with an aria-label)
export default function Icon({ name, size = 48, width = size, height = size, ...rest }) {
    const [viewBox, ...paths] = icons[name]
    return (
        <svg width={width} height={height} viewBox={viewBox} shapeRendering="crispEdges" aria-hidden={!rest.role} {...rest}>
            {paths.map(([d, fill]) => <path key={d} d={d} fill={fill} />)}
        </svg>
    )
}
