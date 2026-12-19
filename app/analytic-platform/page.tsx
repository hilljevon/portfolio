import AnalyticPlatformPost from '@/components/user/AnalyticPlatformPost'
import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: "Clinical Analytics Platform" }

const page = () => {
    return (
        <>
            <AnalyticPlatformPost />
        </>
    )
}

export default page