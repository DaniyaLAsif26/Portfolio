import SkillIcon from '../Common/SkillIcon'
import { HOTBAR_START, skillAt } from '../../constants/skills'

const items = Array.from({ length: 9 }, (_, k) => skillAt(HOTBAR_START + k))

/** Compact, non-interactive hotbar for the phone hero. */
export default function Hotbar({ className = '' }) {
    return (
        <div
            role="img"
            aria-label={`Hotbar: ${items.filter(Boolean).map((s) => s.name).join(', ')}`}
            className={`grid grid-cols-9 border-3 border-[#3d3d37] bg-ui-panel p-0.75 ${className}`}
        >
            {items.map((skill, k) => (
                <div key={k} className="aspect-square min-w-0 border-2 border-bevel-light bg-ui-slot p-1.25">
                    {skill && <SkillIcon skill={skill} />}
                </div>
            ))}
        </div>
    )
}
