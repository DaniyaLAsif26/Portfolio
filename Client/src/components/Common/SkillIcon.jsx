/** Skill logo from public/icons. Decorative: the slot or label around it carries the name. */
export default function SkillIcon({ skill }) {
    return (
        <img
            src={`/icons/${skill.icon}.svg`}
            alt=""
            className={`size-full object-contain ${skill.dark ? 'bg-[#2f3640] p-[6%]' : ''}`}
        />
    )
}
