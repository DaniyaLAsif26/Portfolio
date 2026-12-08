import Icon from '../Icon/Icon'
import SkillIcon from '../Common/SkillIcon'
import { skills } from '../../constants/skills'

const slot = 'bevel-in flex aspect-square flex-col items-center justify-center gap-1.5 bg-ui-slot'

// 4 x 3 grid: every skill, then empty slots to fill the last row
const grid = Array.from({ length: Math.max(12, Math.ceil(skills.length / 4) * 4) }, (_, i) => skills[i])

/** Skills in a crafting grid -> "Your web app". */
export default function CraftingTable() {
    return (
        <div className="panel mt-12 flex max-w-full flex-col gap-3.5 self-center px-4 py-6 sm:px-7">
            <h3 className="text-2xl font-medium">Crafting</h3>
            <div className="flex flex-wrap items-center justify-center gap-7">
                <div className="grid w-96 max-w-full grid-cols-4 text-center text-[10px] font-semibold sm:text-xs">
                    {grid.map((skill, i) => (
                        <div key={i} className={slot}>
                            {skill && (
                                <>
                                    <div className="aspect-square w-[46%]"><SkillIcon skill={skill} /></div>
                                    <span>{skill.name}</span>
                                </>
                            )}
                        </div>
                    ))}
                </div>
                <Icon name="arrow" width={64} height={48} role="img" aria-label="makes" />
                <div className="bevel-in flex size-30 items-center justify-center bg-[#a9a9a1] text-center font-pixel text-xl">Your web app</div>
            </div>
        </div>
    )
}
