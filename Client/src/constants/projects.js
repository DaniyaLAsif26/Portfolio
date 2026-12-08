// Shared case study placeholders. Give each project its own values as they come in.
// image / shots[].src: add a screenshot path (e.g. '/shots/one.png') to replace the placeholder box.
const placeholder = {
    summary: '[Who it was for and the problem it solved]',
    industry: '[Client industry]',
    date: '[Month Year]',
    tagline: '[what it does in one line]',
    role: '[Role]',
    timeline: '[Weeks]',
    stack: 'PERN',
    result: '[Real number]',
    problem: '[What the client was struggling with before you started, in their words if you can. For example: orders tracked by hand, no online presence, or slow manual reports.]',
    built: ['[Feature one and why it mattered]', '[Feature two and why it mattered]', '[Feature three and why it mattered]'],
    shots: [{ label: 'Admin dashboard' }, { label: 'Mobile view' }],
    flow: ['React UI', 'Express + Node API', 'PostgreSQL'],
}

export const projects = [
    { ...placeholder, slug: 'project-one', title: '[Project One]' },
    { ...placeholder, slug: 'project-two', title: '[Project Two]' },
    { ...placeholder, slug: 'project-three', title: '[Project Three]' },
]
