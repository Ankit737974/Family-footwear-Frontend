import React from 'react'
import { SvgBadgeCheck } from '../icons/icons'

export default function Faq() {
    return (
        <section className='bg-card py-12'>
            <div className='container-page grid grid-cols-2 gap-6 lg:grid-cols-4 bg-primary-foreground'>
                {[1, 2, 3, 4].map((_, index) => {
                    return (
                        <div keys={index}>
                            <FaqCard />
                        </div>
                    )
                })}

            </div>
        </section>

    )
}

const FaqCard = ({ keys }) => {
    return (
        <div key={keys} className="flex flex-col items-start gap-2">
            <span className="grid size-12 place-items-center rounded-xl bg-cream text-primary">
                <SvgBadgeCheck className={`size=5`} />
            </span>

            <p className="font-semibold">
                Quality Footwear
            </p>

            <p className="text-sm text-muted-foreground">
                Every pair quality-checked
            </p>
        </div>
    )
}
