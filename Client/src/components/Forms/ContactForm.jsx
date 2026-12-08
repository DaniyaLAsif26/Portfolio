import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'

import PixelButton from '../Common/PixelButton'
import { sendEnquiry } from '../../api/contact'
import { contactSchema } from '../../schemas/contactSchema'
import { projectTypes } from '../../constants/tiers'
import { PROFILE } from '../../constants/profile'
import { errorMessage } from '../../utils/errorMessage'

const input = 'bevel-in w-full bg-paper px-3 font-normal aria-invalid:border-[#8b1e1e]'

function Field({ label, error, className = '', children }) {
    return (
        <div className={className}>
            <label className="flex flex-col gap-2 font-semibold">{label}{children}</label>
            {error && <p role="alert" className="mt-1.5 text-sm font-semibold text-[#8b1e1e]">{error.message}</p>}
        </div>
    )
}

/** Enquiry form on /hire. Only reports success once the server confirms it saved the message. */
export default function ContactForm() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(contactSchema),
        mode: 'onBlur'
    })

    const onSubmit = async (data) => {
        try {
            await sendEnquiry(data)
            toast.success('Thanks! Your message is in.', { description: "I'll get back to you soon." })
            reset()
        } catch (err) {
            toast.error("Couldn't send your message", { description: `${errorMessage(err)}. You can also email me at ${PROFILE.email}.` })
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="panel grid gap-5.5 p-5 md:grid-cols-2 md:p-9">
            <Field label="Your name" error={errors.name}>
                <input {...register('name')} autoComplete="name" aria-invalid={!!errors.name} className={`${input} h-12`} />
            </Field>
            <Field label="Email" error={errors.email}>
                <input {...register('email')} type="email" autoComplete="email" aria-invalid={!!errors.email} className={`${input} h-12`} />
            </Field>
            <Field label="What do you need?">
                <select {...register('projectType')} className={`${input} h-12`}>
                    {projectTypes.map((t) => <option key={t}>{t}</option>)}
                </select>
            </Field>
            <Field label="Budget range" error={errors.budget}>
                <input {...register('budget')} aria-invalid={!!errors.budget} className={`${input} h-12`} />
            </Field>
            <Field label="Tell me about your idea" error={errors.message} className="md:col-span-2">
                <textarea {...register('message')} rows={5} aria-invalid={!!errors.message} className={`${input} py-3`} />
            </Field>

            {/* Honeypot: hidden from people, bots tend to fill it in */}
            <div aria-hidden="true" className="absolute -left-[9999px]">
                <input {...register('website')} tabIndex={-1} autoComplete="off" />
            </div>

            <div className="md:col-span-2">
                <PixelButton type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Send message'}</PixelButton>
            </div>
        </form>
    )
}
