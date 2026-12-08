// Isometric cube faces: top, left, right
const faces = ['0,0 40,20 0,40 -40,20', '-40,20 0,40 0,80 -40,60', '0,40 40,20 40,60 0,80']

// [top, left, right, ...extra polygons] per block type
const blockColors = {
    grass: ['#9cc484', '#a98467', '#8b6b53', ['-40,20 0,40 0,52 -40,32', '#83ab6d'], ['0,40 40,20 40,32 0,52', '#6d935a']],
    stone: ['#bfc3bd', '#a0a59f', '#858a84'],
    wood: ['#cfae84', '#93745a', '#7a5f49'],
    leaf: ['#86b383', '#6c9a6b', '#588257'],
    chest: ['#ecd291', '#c9a45f', '#ab8848', ['-40,36 0,56 40,36 40,42 0,62 -40,42', '#7a5f49']],
}

// 4 x 4 grass top, laid out back to front
const grassTop = Array.from({ length: 16 }, (_, k) => [((k >> 2) - (k & 3)) * 40, ((k >> 2) + (k & 3)) * 20])

// Drawn in this order so nearer blocks cover farther ones
const blocks = [
    ['stone', [[0, 80], [40, 100], [-40, 100], [0, 120], [40, 140], [-40, 140]]],
    ['grass', grassTop],
    ['wood', [[-40, -20]]],
    ['chest', [[0, 40]]],
    ['wood', [[-40, -60]]],
    ['leaf', [[0, -120], [40, -100], [-40, -100], [0, -80], [-80, -80], [-40, -140]]],
].flatMap(([type, spots]) => spots.map(([x, y]) => [type, x, y]))

/** Floating island of blocks with a tree and a treasure chest. */
export default function FloatingIsland({ className = '' }) {
    return (
        <svg
            viewBox="-170 -150 340 380"
            role="img"
            aria-label="A floating island made of blocks with a tree and a treasure chest"
            className={`animate-float motion-reduce:animate-none ${className}`}
        >
            {blocks.map(([type, x, y], i) => {
                const [top, left, right, ...extra] = blockColors[type]
                return (
                    <g key={i} transform={`translate(${x} ${y})`}>
                        {[top, left, right].map((fill, f) => <polygon key={f} points={faces[f]} fill={fill} />)}
                        {extra.map(([points, fill]) => <polygon key={points} points={points} fill={fill} />)}
                    </g>
                )
            })}
        </svg>
    )
}
