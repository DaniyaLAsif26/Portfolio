import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'

import PixelButton from '../Common/PixelButton'
import { contactSchema } from '../../schemas/contactSchema'
import { projectTypes } from '../../constants/tiers'
import { PROFILE } from '../../constants/profile'
import { enquiryEmail } from '../../utils/enquiryEmail'

const input = 'bevel-in w-full bg-paper px-3 font-normal aria-invalid:border-[#8b1e1e]'

function Field({ label, error, className = '', children }) {
    return (
        <div className={className}>
            <label className="flex flex-col gap-2 font-semibold">{label}{children}</label>
            {error && <p role="alert" className="mt-1.5 text-sm font-semibold text-[#8b1e1e]">{error.message}</p>}
        </div>
    )
}

// Shown after submitting. The visitor still has to press send, so this never claims the message was sent.
function EmailReady({ draft }) {
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(draft.text)
            toast.success('Message copied')
        } catch {
            toast.error("Couldn't copy the message", { description: 'Please select the text in the form and copy it.' })
        }
    }

    return (
        <div className="mt-5.5 flex flex-col gap-4 border-3 border-primary bg-paper p-5">
            <p className="font-semibold">
                {draft.mailto ? 'Your email app should now be open. Press send there to reach me.' : 'Your message is too long to open in an email app by itself.'}
            </p>
            <p>
                {draft.mailto ? 'Nothing opened? Use Gmail' : 'Use Gmail'}, or copy the message and email it to{' '}
                <span className="font-semibold break-all">{PROFILE.email}</span>.
            </p>
            <div className="flex flex-wrap gap-3">
                <PixelButton href={draft.gmail} small>Open in Gmail</PixelButton>
                <PixelButton type="button" variant="stone" small onClick={copy}>Copy message</PixelButton>
            </div>
        </div>
    )
}

/** Enquiry form on /hire. Opens the visitor's email app with the message already written. */
export default function ContactForm() {
    const [draft, setDraft] = useState(null)
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(contactSchema),
        mode: 'onBlur'
    })

    const onSubmit = (data) => {
        const email = enquiryEmail(data)
        setDraft(email)
        if (email.mailto) window.location.assign(email.mailto)
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} onChange={() => setDraft(null)} noValidate className="panel grid gap-5.5 p-5 md:grid-cols-2 md:p-9">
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
                <PixelButton type="submit">Write the email</PixelButton>
                <p className="mt-3 text-sm">Opens your email app with this message ready to send.</p>
                <div role="status">{draft && <EmailReady draft={draft} />}</div>
            </div>
        </form>
    )
}
