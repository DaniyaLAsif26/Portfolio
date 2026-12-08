import PixelButton from '../Common/PixelButton'
import SectionHeading from '../Common/SectionHeading'
import { GroundStrip } from '../Common/SectionAccents'
import { PROFILE } from '../../constants/profile'

// Dark text and underline on hover: the green link colour is too faint on dirt
const link = 'hover:text-inherit hover:underline'

/** Dirt-coloured closing call to action with contact links. */
export default function Footer() {
    return (
        <>
            <GroundStrip />
            <footer className="flex flex-col items-center gap-6 bg-dirt px-6 pt-12 pb-18 text-center text-[#1f1a16]">
                <SectionHeading title="Got something to build?" />
                <PixelButton to="/hire" variant="gold">Tell me about it</PixelButton>
                <p className="font-medium">
                    <a href={`mailto:${PROFILE.email}`} className={link}>{PROFILE.email}</a>
                    {' · '}<a href={PROFILE.github} className={link}>GitHub</a>
                    {' · '}<a href={PROFILE.linkedin} className={link}>LinkedIn</a>
                </p>
            </footer>
        </>
    )
}
