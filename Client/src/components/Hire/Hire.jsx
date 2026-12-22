import { Link } from 'react-router-dom'

import ContactForm from '../Forms/ContactForm'
import { GroundStrip } from '../Common/SectionAccents'
import { tiers } from '../../constants/tiers'
import { wrap } from '../../constants/layout'
import { isFilled } from '../../utils/isFilled'

/** /hire: Wood / Iron / Diamond tiers and the enquiry form. */
export default function Hire() {
    return (
        <div className="bg-sky">
            <main className={`${wrap} flex flex-col gap-10 pt-8 pb-20`}>
                <Link to="/" className="self-start py-3 font-semibold">Back home</Link>

                <div>
                    <h1 className="mb-3 text-4xl md:text-[52px]">Let's craft your project</h1>
                    <p className="text-lg">Pick a starting point, then tell me what you need.</p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {tiers.map((t) => (
                        <div key={t.name} className="border-t-18 bg-paper p-7" style={{ borderColor: t.color }}>
                            <h2 className="text-3xl">{t.name}</h2>
                            <p className="my-2 font-semibold">{isFilled(t.price) ? `${t.label} · ${t.price}` : t.label}</p>
                            <p className="leading-[1.7]">{t.text}</p>
                        </div>
                    ))}
                </div>

                <ContactForm />
            </main>
            <GroundStrip />
        </div>
    )
}
