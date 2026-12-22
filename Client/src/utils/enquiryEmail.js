import { PROFILE } from '../constants/profile'

// Chrome on Windows silently ignores mailto links longer than about 2,000 characters
const MAILTO_LIMIT = 2000

/** Turns the /hire form into a ready-written email. mailto is null when the message is too long for one. */
export const enquiryEmail = ({ name, email, projectType, budget, message }) => {
    const subject = `Project enquiry: ${projectType} from ${name}`
    const body = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Project: ${projectType}`,
        ...(budget ? [`Budget: ${budget}`] : []),
        '',
        message,
    ].join('\n')

    const su = encodeURIComponent(subject)
    const text = encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))
    const mailto = `mailto:${PROFILE.email}?subject=${su}&body=${text}`

    return {
        mailto: mailto.length <= MAILTO_LIMIT ? mailto : null,
        gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${su}&body=${text}`,
        text: `${subject}\n\n${body}`,
    }
}
