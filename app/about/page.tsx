import AboutPage from '@/components/user/AboutPage'
import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: "About" }

const page = () => {
    return (
        <>
            <AboutPage />
        </>
    )
}

export default page