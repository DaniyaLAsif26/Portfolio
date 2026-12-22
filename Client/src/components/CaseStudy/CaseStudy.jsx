import { Fragment } from 'react'
import { Link, useParams } from 'react-router-dom'

import PixelButton from '../Common/PixelButton'
import Screenshot from '../Common/Screenshot'
import { GroundStrip } from '../Common/SectionAccents'
import CaseStudyNotFound from './CaseStudyNotFound'
import { projects } from '../../constants/projects'
import { tints } from '../../constants/layout'
import { isFilled } from '../../utils/isFilled'

const page = 'mx-auto flex max-w-267.5 flex-col px-6'

// Title on the left, content on the right; stacks on narrow screens
function Block({ title, children }) {
    return (
        <section className="flex flex-wrap gap-6">
            <h2 className="flex-[0_0_260px] text-[32px]">{title}</h2>
            <div className="min-w-0 flex-[1_1_400px] text-lg leading-[1.8]">{children}</div>
        </section>
    )
}

/** One freelance case study at /projects/:slug. */
export default function CaseStudy() {
    const { slug } = useParams()
    const p = projects.find((x) => x.slug === slug)
    if (!p) return <CaseStudyNotFound />

    const facts = [['My role', p.role], ['Timeline', p.timeline], ['Stack', p.stack], ['Result', p.result]].filter(([, value]) => isFilled(value))
    const shots = p.shots.filter((s) => s.src)

    return (
        <>
            <div className="bg-sky">
                <div className={`${page} gap-5 pt-6 pb-14`}>
                    <Link to="/#work" className="self-start py-3 font-semibold">Back to all builds</Link>
                    <p className="text-sm font-semibold">Freelance case study · {p.industry} · {p.date}</p>
                    <h1 className="text-4xl leading-[1.15] md:text-[56px]">{p.title}: {p.tagline}</h1>
                    {(p.live || p.code) && (
                        <div className="flex flex-wrap gap-3">
                            {p.live && <PixelButton href={p.live} small>Visit site</PixelButton>}
                            {p.code && <PixelButton href={p.code} variant="stone" small>View code</PixelButton>}
                        </div>
                    )}
                    {p.image && <Screenshot src={p.image} label={`${p.title} home page`} className="aspect-16/8 border-8 border-wood bg-paper" />}
                </div>
                <GroundStrip />
            </div>

            <main className={`${page} gap-14 pt-16 pb-24`}>
                <div className={`panel grid gap-1.5 p-3 ${facts.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'}`}>
                    {facts.map(([label, value]) => (
                        <div key={label} className="bg-paper p-5">
                            <p className="text-[13px] font-semibold text-ink-soft">{label}</p>
                            <p className="font-pixel text-2xl">{value}</p>
                        </div>
                    ))}
                </div>

                {isFilled(p.problem) && <Block title="The problem"><p>{p.problem}</p></Block>}
                <Block title="What I built">
                    <ul className="list-disc pl-5 leading-loose">{p.built.map((item) => <li key={item}>{item}</li>)}</ul>
                </Block>

                {shots.length > 0 && (
                    <div className="grid gap-7 md:grid-cols-2">
                        {shots.map((s) => (
                            <Screenshot key={s.label} src={s.src} label={s.label} className="aspect-16/10 border-8 border-wood" />
                        ))}
                    </div>
                )}

                <Block title="Under the hood">
                    <div className="flex flex-wrap items-center gap-3 text-base font-semibold">
                        {p.flow.map((step, i) => (
                            <Fragment key={step}>
                                {i > 0 && <span aria-hidden="true">→</span>}
                                <span className="border-2 border-[#4a4a42] px-4.5 py-3.5" style={{ background: tints[i % tints.length] }}>{step}</span>
                            </Fragment>
                        ))}
                    </div>
                </Block>

                <div className="flex flex-col items-center gap-5.5 border-t-18 border-grass bg-dirt px-6 py-12 text-center text-[#1f1a16]">
                    <h2 className="text-3xl md:text-4xl">Need something like this?</h2>
                    <PixelButton to="/hire" variant="gold">Start a project</PixelButton>
                </div>
            </main>
        </>
    )
}
