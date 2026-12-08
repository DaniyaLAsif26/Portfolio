import Navbar from '../Navbar/Navbar'
import Icon from '../Icon/Icon'
import PixelButton from '../Common/PixelButton'
import { GroundStrip } from '../Common/SectionAccents'
import FloatingIsland from './FloatingIsland'
import Hotbar from './Hotbar'
import { PROFILE } from '../../constants/profile'

const cloud = 'absolute hidden animate-drift motion-reduce:animate-none md:block'

/** Sky, sun, clouds, navbar and intro. Below 1024px the island sits above the text; on phones a hotbar shows the stack. */
export default function HeroSection() {
    return (
        <div className="relative overflow-hidden bg-sky">
            <div aria-hidden="true" className="absolute top-27.5 right-[8%] hidden size-18 bg-sun shadow-[0_0_0_14px_rgba(243,224,166,.35)] md:block" />
            <Icon name="cloud" width={192} height={64} className={`${cloud} top-24 left-[6%] opacity-80`} />
            <Icon name="cloud" width={144} height={48} className={`${cloud} top-32.5 left-[48%] opacity-60`} />

            <Navbar />

            <header className="relative mx-auto flex max-w-280 flex-col gap-3.5 px-5 pb-8 lg:flex-row lg:items-center lg:gap-12 md:px-6 md:pt-14 md:pb-16">
                <div className="flex flex-col gap-3.5 lg:flex-[1_1_460px] md:items-start md:gap-6">
                    <div className="hidden items-center gap-3.5 border-3 border-[#8a8a80] bg-ui-dark px-4.5 py-3 text-white md:flex">
                        <Icon name="gem" size={32} />
                        <div>
                            <p className="font-pixel text-lg text-sun">Quest unlocked!</p>
                            <p className="text-sm">Open for freelance projects</p>
                        </div>
                    </div>

                    <h1 className="text-[34px] leading-[1.15] md:text-6xl md:leading-[1.1]">Web apps for your business, built block by block.</h1>
                    <p className="md:hidden">{PROFILE.introShort}</p>
                    <p className="hidden max-w-125 text-lg leading-[1.7] md:block">{PROFILE.intro}</p>

                    <div className="flex flex-col gap-3.5 sm:flex-row sm:gap-4">
                        <PixelButton to="/hire">Start a project</PixelButton>
                        <PixelButton to="#work" variant="stone">See my builds</PixelButton>
                    </div>

                    <Hotbar className="md:hidden" />
                </div>

                <FloatingIsland className="order-first h-57.5 w-full lg:order-none lg:h-auto lg:max-h-117.5 lg:flex-[1_1_400px]" />
            </header>

            <GroundStrip />
        </div>
    )
}
