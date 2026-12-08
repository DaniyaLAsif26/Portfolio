import SectionHeading from '../Common/SectionHeading'
import { quests } from '../../constants/services'
import { wrap } from '../../constants/layout'

/** "The quest line": the four steps of a project. */
export default function QuestLine() {
    return (
        <section id="process" className={`${wrap} flex scroll-mt-6 flex-col gap-8 py-24`}>
            <SectionHeading title="The quest line" />
            <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {quests.map((q, i) => (
                    <li key={q.title} className="border-t-12 border-grass bg-paper p-5">
                        <h3 className="text-2xl">{i + 1}. {q.title}</h3>
                        <p className="mt-2.5 leading-relaxed">{q.text}</p>
                    </li>
                ))}
            </ol>
        </section>
    )
}
