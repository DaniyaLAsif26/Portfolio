import { Link } from 'react-router-dom'

import Icon from '../Icon/Icon'
import SectionHeading from '../Common/SectionHeading'
import { experience } from '../../constants/experience'

// Decorative only - not a skill score
function XpBar() {
    return (
        <div className="flex flex-col items-center gap-1">
            <p
                aria-label="Experience level 0.8"
                className="font-pixel text-[18px] leading-none text-[#80ff20]"
                style={{ textShadow: '2px 0 #000, -2px 0 #000, 0 2px #000, 0 -2px #000' }}
            >
                0.8
            </p>
            <div
                aria-hidden="true"
                className="h-4.5 w-full border-3 border-ui-dark"
                style={{ background: 'repeating-linear-gradient(90deg, transparent 0 30px, #34342f 30px 33px), linear-gradient(90deg, #8fb54f 0 65%, #55554e 65% 100%)' }}
            />
        </div>
    )
}

function ExperienceCard({ job }) {
    return (
        <li className="flex flex-wrap items-start gap-4.5">
            <div aria-hidden="true" className="bevel-in flex size-18 flex-none items-center justify-center bg-ui-slot">
                <Icon name={job.icon} />
            </div>
            <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-2.5 border-3 border-[#8a8a80] bg-ui-dark px-6.5 py-5.5 text-white">
                <h3 className="text-[26px] text-sun">{job.title}</h3>
                <p className="text-lg font-semibold">{job.company}</p>
                <p className="text-[#c8e0bb]">{job.type} · {job.dates}</p>
                {job.link && (
                    <Link to={job.link.to} className="w-fit text-sun underline focus-visible:outline-sun">{job.link.label}</Link>
                )}
            </div>
        </li>
    )
}

export default function Experience() {
    return (
        <section id="experience" className="mx-auto flex w-full max-w-240 scroll-mt-6 flex-col gap-7 px-6 pt-24">
            <SectionHeading title="Experience" />
            <XpBar />
            <ol className="flex flex-col gap-6">
                {experience.map((job) => <ExperienceCard key={job.title} job={job} />)}
            </ol>
        </section>
    )
}
