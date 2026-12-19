import TransferAutomationPost from '@/components/user/TransferAutomationPost'
import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: "Repatriation Documentation Tool" }

const page = () => {
    return (
        <div>
            <TransferAutomationPost />
        </div>
    )
}

export default page