import { PROFILE } from '../../constants/profile'

/** Grass block + owner name. The block hides on small phones to save room. */
export default function Logo() {
    return (
        <span className="flex items-center gap-3 font-pixel whitespace-nowrap text-[22px] font-bold md:text-[26px]">
            <img src="/favicon.svg" alt="" className="hidden size-9 sm:block" />
            {PROFILE.name}
        </span>
    )
}
