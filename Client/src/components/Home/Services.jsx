import SectionHeading from '../Common/SectionHeading'
import { lift } from '../Common/SectionAccents'
import CraftingTable from './CraftingTable'
import { services } from '../../constants/services'
import { wrap } from '../../constants/layout'

// [background, top edge] per card, cycled
const colors = [['#dde8d3', '#8fb578'], ['#d6e6e8', '#85aab5'], ['#f1e6c8', '#c9a96a']]

/** "What I can craft for you": service cards, then the crafting table. */
export default function Services() {
    return (
        <section id="services" className={`${wrap} flex scroll-mt-6 flex-col gap-8 pt-24`}>
            <SectionHeading title="What I can craft for you" />
            <div className="grid gap-6 md:grid-cols-3">
                {services.map((s, i) => {
                    const [bg, edge] = colors[i % colors.length]
                    return (
                        <div key={s.title} className={`${lift} border-t-14 p-7`} style={{ background: bg, borderColor: edge }}>
                            <h3 className="mb-3 text-[25px]">{s.title}</h3>
                            <p className="leading-[1.7]">{s.text}</p>
                        </div>
                    )
                })}
            </div>
            <CraftingTable />
        </section>
    )
}
