import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom'

import RootLayout from '../layouts/RootLayout.jsx'
import Home from '../components/Home/Home.jsx'
import CaseStudy from '../components/CaseStudy/CaseStudy.jsx'
import Hire from '../components/Hire/Hire.jsx'

export const router = createBrowserRouter(
    createRoutesFromElements(
        <Route element={<RootLayout />}>
            <Route path='/' element={<Home />} />
            <Route path='/projects/:slug' element={<CaseStudy />} />
            <Route path='/hire' element={<Hire />} />
            <Route path='*' element={<Home />} />
        </Route>
    )
)
