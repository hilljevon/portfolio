import DataDashboardPost from '@/components/user/DataDashboardPost'
import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: "Call Center Performance Dashboard" }

const page = () => {
    return (
        <div>
            <DataDashboardPost />
        </div>
    )
}

export default page