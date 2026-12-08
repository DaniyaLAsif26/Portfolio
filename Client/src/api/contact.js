import api from './api'

// POST /api/contact - resolves only once the server confirms the enquiry was saved
export const sendEnquiry = (enquiry) =>
    api.post('/contact', enquiry)
        .then((res) => res.data.data)
