import Link from 'next/link'
import React from 'react'

export default function CategorySection() {
    return (
        <section className='container-page py-10 md:py-14'>
            <div className='mb-6 flex items-end justify-between gap-4'>
                <h2 className='section-title'>Shop by Category</h2>
            </div>
            <div className='grid grid-cols-3 gap-3 md:gap-6'>
                {[1, 2, 3].map((_, index) => {
                    return (
                        <CategorySectionCard
                            key={index}
                            img={`imges/formal-men.jpg`}
                            alt={'mens'}
                            title={`Mens`}
                            desc={`Office to weekend`}
                        />
                    )
                })}
            </div>
        </section>
    )
}




export function CategorySectionCard({ img, alt, title, desc }) {
    return (
        <Link href="/" className="group relative overflow-hidden rounded-2xl bg-cream shadow-black/20 shadow-2xl ">
            <img src={img} alt={alt} className='aspect-5/4 w-full object-cover transition duration-500 group-hover:scale-105' />
            <div className='absolute inset-x-0 bottom-0 bg-linear-to-t from-foreground/80 to-transparent p-3 text-primary-foreground md:p-6'>
                <p className='font-display text-lg font-bold md:text-3xl'>{title}</p>
                <p className='hidden text-sm opacity-90 md:block'>{desc}</p>
            </div>
        </Link>
    )
}
