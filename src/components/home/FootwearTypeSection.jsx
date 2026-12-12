import React from 'react'
import SectionComponent from '../ui/SectionComponent'

export default function FootwearTypeSection() {
    return (
        <SectionComponent
            title={`Shop by Footwear Type`}
            className={`md:grid-cols-4 lg:grid-cols-8`}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((_, index) => {
                return (
                    <FootwearTypeSectionCard
                        key={index}
                        title={`Sneaker`}
                        src={`imges/formal-men.jpg`}
                        alt={`mens`}
                    />
                )
            })}
        </SectionComponent>
    )
}


export function FootwearTypeSectionCard({ index, title, src, alt }) {
    return (
        <button key={index} className='w-28 shrink-0 snap-start text-center md:w-auto'>
            <img src={src} alt={alt} className='aspect-square w-full rounded-full border-4 border-card bg-card object-cover shadow-card transition hover:border-accent' />
            <p className='mt-2 text-sm font-semibold'>{title}</p>
        </button>
    )
}
