import HeroSection from './HeroSection'
import Inventory from './Inventory'
import Builds from './Builds'
import Experience from './Experience'
import Services from './Services'
import QuestLine from './QuestLine'
import Footer from '../Footer/Footer'

export default function Home() {
    return (
        <>
            <HeroSection />
            <main>
                <Inventory />
                <Builds />
                <Experience />
                <Services />
                <QuestLine />
            </main>
            <Footer />
        </>
    )
}
