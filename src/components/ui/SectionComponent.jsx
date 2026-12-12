import Link from 'next/link'
import React from 'react'

export default function SectionComponent({ children, title, className }) {
    return (
        <section className='container-page py-10 md:py-14'>
            <div className='mb-6 flex items-end justify-between gap-4'>
                <h2 className='section-title'>{title}</h2>
                <Link href="/" className='shrink-0 text-sm font-semibold text-primary hover:underline'>View all →</Link>
            </div>
            <div className={`-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid  md:px-0 ${className}`} >{children}</div>
        </section>
    )
}
