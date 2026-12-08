import { useState } from 'react'

import SkillIcon from '../Common/SkillIcon'
import { HOTBAR_START, skillAt, skills } from '../../constants/skills'

const slot = 'bevel-in flex aspect-square items-center justify-center bg-ui-slot p-[10%]'

/** 9 x 3 grid plus hotbar. Clicking an item moves the white outline and updates the tooltip. */
export default function Inventory() {
    const [active, setActive] = useState(skills.find((s) => s.name === 'React') ?? skills[0])

    // Empty slots are plain boxes, so only real items are focusable
    const slots = (from, to) => Array.from({ length: to - from }, (_, k) => {
        const skill = skillAt(from + k)
        if (!skill) return <div key={k} aria-hidden="true" className={slot} />

        return (
            <button
                key={k}
                type="button"
                title={skill.name}
                aria-label={skill.name}
                aria-pressed={skill === active}
                onClick={() => setActive(skill)}
                className={`${slot} cursor-pointer hover:bg-[#d2d2cb] ${skill === active ? 'shadow-[inset_0_0_0_3px_#fff]' : ''}`}
            >
                <SkillIcon skill={skill} />
            </button>
        )
    })

    return (
        <section id="inventory" className="flex scroll-mt-6 flex-col items-center gap-5 px-4 pt-20">
            <div className="panel w-full max-w-155 p-3 sm:p-4.5">
                <h2 className="mb-3 text-2xl font-medium text-[#3d3d37]">Inventory</h2>
                <div className="grid grid-cols-9">{slots(0, HOTBAR_START)}</div>
                <div className="mt-3.5 grid grid-cols-9">{slots(HOTBAR_START, HOTBAR_START + 9)}</div>
            </div>

            <div aria-live="polite" className="flex items-center gap-3 border-3 border-tooltip-border bg-tooltip-bg px-5 py-3 text-white">
                <span className="size-8 shrink-0"><SkillIcon skill={active} /></span>
                <p className="font-pixel text-xl">{active.name}</p>
            </div>
        </section>
    )
}
