import PixelButton from '../Common/PixelButton'

/** Shown for a bad or out-of-date case study link. */
export default function CaseStudyNotFound() {
    return (
        <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-sky px-6 text-center">
            <h1 className="text-4xl">Build not found</h1>
            <p>The link may be out of date, or this project is no longer listed.</p>
            <PixelButton to="/#work">Back to all builds</PixelButton>
        </main>
    )
}
