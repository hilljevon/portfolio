import CasePriorityPost from '@/components/user/CasePriorityPost'
import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: "Case Prioritization Model & API" }

const page = () => {
    return (
        <div>
            <CasePriorityPost />
        </div>
    )
}

export default page