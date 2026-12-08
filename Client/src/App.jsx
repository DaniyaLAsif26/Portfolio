import { RouterProvider } from 'react-router-dom'
import { Toaster } from 'sonner'
import { router } from './routes/router.jsx'

export default function App() {
    return (
        <>
            <RouterProvider router={router} />
            <Toaster
                position="bottom-right"
                toastOptions={{
                    unstyled: true,
                    classNames: {
                        toast: 'flex w-full flex-col gap-1 border-3 bg-paper px-4 py-3 font-semibold shadow-[4px_4px_0_rgba(0,0,0,.2)]',
                        description: 'text-sm font-normal text-ink',
                        success: 'border-primary text-link',
                        error: 'border-[#8b1e1e] text-[#8b1e1e]',
                    },
                }}
            />
        </>
    )
}
