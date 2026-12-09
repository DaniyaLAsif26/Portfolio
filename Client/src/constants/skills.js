// icon = file in public/icons. slot = inventory position: 0-26 main grid (9 per row), 27-35 hotbar.
// This order is also used by the crafting table.
export const skills = [
    { name: 'MongoDB', icon: 'mongodb', slot: 27 },
    { name: 'Express', icon: 'express', slot: 28 },
    { name: 'React', icon: 'react', slot: 29, dark: true },
    { name: 'Node.js', icon: 'nodejs', slot: 30 },
    { name: 'PostgreSQL', icon: 'postgresql', slot: 31 },
    { name: 'JavaScript', icon: 'javascript', slot: 32 },
    { name: 'HTML', icon: 'html5', slot: 0 },
    { name: 'CSS', icon: 'css3', slot: 1 },
    { name: 'Tailwind CSS', icon: 'tailwindcss', slot: 2 },
    { name: 'Redux', icon: 'redux', slot: 3 },
    { name: 'Docker', icon: 'docker', slot: 9 },
    { name: 'Git', icon: 'git', slot: 18 },
]

export const HOTBAR_START = 27

export const skillAt = (slot) => skills.find((s) => s.slot === slot)
