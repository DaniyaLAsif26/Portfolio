import { Link } from 'react-router-dom'

import SectionHeading from '../Common/SectionHeading'
import Screenshot from '../Common/Screenshot'
import { lift } from '../Common/SectionAccents'
import { projects } from '../../constants/projects'
import { tints, wrap } from '../../constants/layout'

function ProjectCard({ project, tint }) {
    return (
        <article className={`${lift} flex flex-col border-6 border-wood bg-paper shadow-[0_0_0_2px_#6d5439]`}>
            <Screenshot src={project.image} label={project.image ? `${project.title} home page` : project.tagline} tint={tint} className={`aspect-16/10 ${project.image ? '' : 'px-6 text-center font-pixel text-2xl'}`} />
            <div className="flex grow flex-col gap-2.5 p-5.5">
                <h3 className="text-[26px]">{project.title}</h3>
                <p className="leading-relaxed">{project.summary}</p>
                <div className="mt-auto flex flex-wrap gap-x-6">
                    <Link to={`/projects/${project.slug}`} className="py-3 font-semibold text-link">Open case study</Link>
                    {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="py-3 font-semibold text-link">Visit site</a>}
                </div>
            </div>
        </article>
    )
}

/** Freelance project cards, each linking to its case study. Target of /#work links. */
export default function Builds() {
    return (
        <section id="work" className={`${wrap} flex scroll-mt-6 flex-col gap-8 pt-24`}>
            <SectionHeading title="Freelance builds" text="Client work: what I built and how it fits together." />
            <div className="grid gap-7 md:grid-cols-2">
                {projects.map((p, i) => <ProjectCard key={p.slug} project={p} tint={tints[i % tints.length]} />)}
            </div>
        </section>
    )
}
