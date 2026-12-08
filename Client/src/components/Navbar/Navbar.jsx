import { Link } from 'react-router-dom'

import Logo from '../Logo/Logo'
import Icon from '../Icon/Icon'
import PixelButton from '../Common/PixelButton'
import { wrap } from '../../constants/layout'

const navLinks = [
    { label: 'Inventory', to: '/#inventory' },
    { label: 'Builds', to: '/#work' },
    { label: 'Experience', to: '/#experience' },
    { label: 'Services', to: '/#services' },
]

// Close the mobile <details> menu once a link is picked
const closeMenu = (e) => e.currentTarget.closest('details')?.removeAttribute('open')

/** Full links from 1024px; name, "Hire me" and a menu button below that. */
export default function Navbar() {
    return (
        <nav className={`${wrap} relative z-10 flex items-center justify-between gap-4 py-5 md:py-6`}>
            <Link to="/"><Logo /></Link>

            <div className="flex items-center gap-3 font-semibold lg:gap-7">
                <div className="hidden gap-7 lg:flex">
                    {navLinks.map(({ label, to }) => <Link key={to} to={to} className="py-2">{label}</Link>)}
                </div>

                <PixelButton to="/hire" variant="gold" small>Hire me</PixelButton>

                <details className="relative lg:hidden">
                    <summary aria-label="Menu" className="bevel-in block cursor-pointer list-none bg-ui-slot p-3 [&::-webkit-details-marker]:hidden">
                        <Icon name="menu" width={20} height={18} />
                    </summary>
                    <div className="panel absolute top-full right-0 mt-3 flex w-48 flex-col px-5 py-3">
                        {navLinks.map(({ label, to }) => <Link key={to} to={to} onClick={closeMenu} className="py-2">{label}</Link>)}
                    </div>
                </details>
            </div>
        </nav>
    )
}
